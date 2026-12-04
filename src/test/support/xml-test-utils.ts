import * as fs from "fs";
import * as path from "path";
import { validateXML, XMLFileInfo } from "xmllint-wasm";

/**
 * Helpers for tests that work on XML: reading the synthetic fixtures, validating against the vendored SGr XSDs,
 * comparing documents, and deriving variants of a fixture.
 *
 * Tests that validate against the XSD run xmllint as WebAssembly and need the node test environment
 * (`/** @jest-environment node *\/` at the top of the test file).
 */

const TEST_DIR = path.join(process.cwd(), "src", "test");
export const FIXTURE_DIR = path.join(TEST_DIR, "fixtures");
export const XSD_DIR = path.join(TEST_DIR, "xsd", "SGr");

/** Reads a fixture, e.g. `readFixture("device/rest-api.xml")`. */
export function readFixture(relativePath: string): string {
  return fs.readFileSync(path.join(FIXTURE_DIR, relativePath), "utf-8");
}

/** Lists the fixtures in a folder of the fixture directory, as paths relative to it. */
export function listFixtures(folder: string): string[] {
  return fs
    .readdirSync(path.join(FIXTURE_DIR, folder))
    .filter((name) => name.endsWith(".xml"))
    .sort()
    .map((name) => `${folder}/${name}`);
}

function listFiles(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => (entry.isDirectory() ? listFiles(path.join(dir, entry.name)) : [path.join(dir, entry.name)]));
}

let schemaFiles: XMLFileInfo[] | undefined;

/** All vendored XSD files, named by their path relative to the SGr folder, as the includes refer to them. */
export function loadSchemaFiles(): XMLFileInfo[] {
  schemaFiles ??= listFiles(XSD_DIR)
    .filter((file) => file.endsWith(".xsd"))
    .map((file) => ({
      fileName: path.relative(XSD_DIR, file).split(path.sep).join("/"),
      contents: fs.readFileSync(file, "utf-8"),
    }));
  return schemaFiles;
}

/** Validates a document against the SGr XSD. Returns the error messages; empty when the document is valid. */
export async function validateAgainstXsd(xml: string): Promise<string[]> {
  const files = loadSchemaFiles();
  const result = await validateXML({
    xml: { fileName: "document.xml", contents: xml },
    schema: files.find((file) => file.fileName === "SGrIncluder.xsd")!,
    preload: files.filter((file) => file.fileName !== "SGrIncluder.xsd"),
  });
  return result.errors.map((error) => error.message.trim());
}

function escapeText(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Normalizes a document for comparison: drops the XML declaration, processing instructions (the stylesheet line)
 * and comments, writes CDATA sections as escaped text, writes `<a></a>` as `<a/>` and removes the whitespace
 * between tags. Element names, order, attributes and text content are kept, so two documents that normalize to
 * the same string carry the same data. The result has one tag per line, so that test diffs are readable.
 */
export function normalizeXml(xml: string): string {
  return xml
    .replace(/<\?[\s\S]*?\?>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, text: string) => escapeText(text))
    .replace(/>\s+</g, "><")
    .replace(/<([\w:.-]+)((?:\s[^<>]*?)?)><\/\1>/g, "<$1$2/>")
    .trim()
    .replace(/></g, ">\n<");
}

function findElement(xml: string, tag: string, after?: string): { start: number; end: number } {
  const from = after === undefined ? 0 : xml.indexOf(after);
  if (from === -1) throw new Error(`"${after}" not found`);
  const open = new RegExp(`<${tag}(?=[\\s/>])`, "g");
  open.lastIndex = from;
  const match = open.exec(xml);
  if (!match) throw new Error(`<${tag}> not found${after === undefined ? "" : ` after "${after}"`}`);
  const start = match.index;
  const tagEnd = xml.indexOf(">", start);
  if (xml[tagEnd - 1] === "/") return { start, end: tagEnd + 1 };

  // Find the matching end tag, allowing nested elements of the same name
  const tags = new RegExp(`<${tag}(?=[\\s>])|</${tag}>|<${tag}\\s*/>`, "g");
  tags.lastIndex = start;
  let depth = 0;
  for (let next = tags.exec(xml); next; next = tags.exec(xml)) {
    if (next[0].startsWith("</")) depth--;
    else if (!next[0].endsWith("/>")) depth++;
    if (depth === 0) return { start, end: next.index + next[0].length };
  }
  throw new Error(`</${tag}> not found`);
}

/** Returns the first `<tag>…</tag>` (or `<tag/>`), searching after the first occurrence of `after` when given. */
export function getElement(xml: string, tag: string, after?: string): string {
  const { start, end } = findElement(xml, tag, after);
  return xml.slice(start, end);
}

/** Replaces the first `<tag>…</tag>` (or `<tag/>`), searching after the first occurrence of `after` when given. */
export function replaceElement(xml: string, tag: string, replacement: string, after?: string): string {
  const { start, end } = findElement(xml, tag, after);
  return xml.slice(0, start) + replacement + xml.slice(end);
}

/** Removes the first `<tag>…</tag>` (or `<tag/>`), searching after the first occurrence of `after` when given. */
export function removeElement(xml: string, tag: string, after?: string): string {
  return replaceElement(xml, tag, "", after);
}
