import { parseStringPromise } from "xml2js";
import { loadSchemaFiles } from "./xml-test-utils";

/**
 * A minimal reader for the element structure of the SGr XSDs: which child elements each type declares, and their
 * types. It understands what the SGr schemas use (named and anonymous complex types, sequence, choice, all, group
 * references and complexContent extensions); facets and attributes are ignored.
 *
 * Types are identified by name (`sgr:DeviceFrame`), anonymous types by the path of the element that declares them
 * (`FunctionalProfileFrame>functionalProfile`). Simple and built-in types have no child elements.
 */

interface XsdNode {
  "#name": string;
  $?: Record<string, string>;
  $$?: XsdNode[];
}

interface ChildDeclaration {
  /** The type of the child element; undefined for simple and built-in types */
  typeId?: string;
}

export interface XsdStructure {
  /** The child element declarations of a type, by element name */
  children(typeId: string): Map<string, ChildDeclaration>;
  /** All `typeId/elementName` declarations reachable from the given global elements */
  reachableDeclarations(rootElements: string[]): Set<string>;
  /** The type of a global element */
  rootType(element: string): string;
}

const stripPrefix = (name: string) => name.replace(/^\w+:/, "");

export async function loadXsdStructure(): Promise<XsdStructure> {
  const complexTypes = new Map<string, XsdNode>();
  const groups = new Map<string, XsdNode>();
  const globalElements = new Map<string, XsdNode>();
  const anonymousTypes = new Map<string, XsdNode>();

  for (const file of loadSchemaFiles()) {
    const parsed = await parseStringPromise(file.contents as string, {
      explicitChildren: true,
      preserveChildrenOrder: true,
      tagNameProcessors: [stripPrefix],
    });
    const schema = parsed.schema as XsdNode;
    for (const node of schema.$$ ?? []) {
      const name = node.$?.name;
      if (!name) continue;
      if (node["#name"] === "complexType") complexTypes.set(`sgr:${name}`, node);
      if (node["#name"] === "group") groups.set(`sgr:${name}`, node);
      if (node["#name"] === "element") globalElements.set(name, node);
    }
  }

  /** The type of an element declaration; anonymous types are registered under `ownerId>elementName` */
  function elementTypeId(element: XsdNode, ownerId: string): string | undefined {
    const type = element.$?.type;
    if (type) return complexTypes.has(type) ? type : undefined;
    const inline = element.$$?.find((child) => child["#name"] === "complexType");
    if (!inline) return undefined;
    const id = ownerId ? `${ownerId}>${element.$!.name}` : element.$!.name;
    anonymousTypes.set(id, inline);
    return id;
  }

  function collect(node: XsdNode, ownerId: string, result: Map<string, ChildDeclaration>) {
    for (const child of node.$$ ?? []) {
      switch (child["#name"]) {
        case "element":
          result.set(child.$!.name, { typeId: elementTypeId(child, ownerId) });
          break;
        case "group": {
          const group = groups.get(child.$!.ref);
          if (!group) throw new Error(`Unknown group ${child.$!.ref}`);
          collect(group, ownerId, result);
          break;
        }
        case "extension": {
          const base = child.$!.base;
          if (complexTypes.has(base)) children(base).forEach((declaration, name) => result.set(name, declaration));
          collect(child, ownerId, result);
          break;
        }
        case "sequence":
        case "choice":
        case "all":
        case "complexContent":
          collect(child, ownerId, result);
          break;
      }
    }
  }

  const cache = new Map<string, Map<string, ChildDeclaration>>();

  function children(typeId: string): Map<string, ChildDeclaration> {
    let result = cache.get(typeId);
    if (!result) {
      const node = complexTypes.get(typeId) ?? anonymousTypes.get(typeId);
      if (!node) throw new Error(`Unknown type ${typeId}`);
      result = new Map();
      cache.set(typeId, result);
      collect(node, typeId, result);
    }
    return result;
  }

  function rootType(element: string): string {
    const node = globalElements.get(element);
    if (!node) throw new Error(`Unknown global element ${element}`);
    const typeId = elementTypeId(node, "");
    if (!typeId) throw new Error(`${element} has no complex type`);
    return typeId;
  }

  function reachableDeclarations(rootElements: string[]): Set<string> {
    const declarations = new Set<string>();
    const visited = new Set<string>();
    const pending = rootElements.map(rootType);
    while (pending.length > 0) {
      const typeId = pending.pop()!;
      if (visited.has(typeId)) continue;
      visited.add(typeId);
      children(typeId).forEach((declaration, name) => {
        declarations.add(`${typeId}/${name}`);
        if (declaration.typeId) pending.push(declaration.typeId);
      });
    }
    return declarations;
  }

  return { children, reachableDeclarations, rootType };
}

interface InstanceNode {
  "#name": string;
  $$?: InstanceNode[];
}

/** The `typeId/elementName` declarations used by a document that is valid against the XSD. */
export async function usedDeclarations(structure: XsdStructure, xml: string): Promise<Set<string>> {
  const parsed = await parseStringPromise(xml, {
    explicitChildren: true,
    preserveChildrenOrder: true,
    tagNameProcessors: [stripPrefix],
  });
  const [rootName] = Object.keys(parsed);
  const used = new Set<string>();

  function visit(node: InstanceNode, typeId: string) {
    const declarations = structure.children(typeId);
    for (const child of node.$$ ?? []) {
      const declaration = declarations.get(child["#name"]);
      if (!declaration) throw new Error(`${child["#name"]} is not declared in ${typeId}`);
      used.add(`${typeId}/${child["#name"]}`);
      if (declaration.typeId) visit(child, declaration.typeId);
    }
  }

  visit(parsed[rootName] as InstanceNode, structure.rootType(rootName));
  return used;
}
