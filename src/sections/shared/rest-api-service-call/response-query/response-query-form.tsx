"use client";

import { FormSection } from "@/components/forms/form-section";
import { SelectField } from "@/components/forms/select-field";
import { TextareaField } from "@/components/forms/textarea-field";
import { ResponseQuery, RESPONSE_QUERY_TYPE_VALUES } from "@/models/generic";
import { createFormOptions } from "@/utils/form-options-utils";
import { ResponseQuerySlice } from "./response-query-slice";
import { JmesPathMappingForm } from "./jmespath/jmespath-mapping-form";

const RESPONSE_QUERY_TYPE_OPTIONS = createFormOptions(RESPONSE_QUERY_TYPE_VALUES);

interface ResponseQueryFormProps {
  responseQuery: ResponseQuery | undefined;
  actions: ResponseQuerySlice;
  fieldPathPrefix: string;
  getError: (fieldPath: string) => string | undefined;
}

export function ResponseQueryForm({ responseQuery, actions, fieldPathPrefix, getError }: ResponseQueryFormProps) {
  // The query expression belongs to every type except JMESPathMapping. The field must not depend on whether
  // a query is already set: a new response query, or one whose type was just changed, has none yet.
  const showQueryField = responseQuery !== undefined && responseQuery.queryType !== "JMESPathMapping";

  return (
    <FormSection
      title="Response Query"
      description="Query expression to extract data from the response"
      required={false}
      isAdded={!!responseQuery}
      onAdd={() => actions.addResponseQuery()}
      onRemove={() => actions.removeResponseQuery()}
      nested={true}
    >
      {responseQuery && (
        <div className="space-y-4">
          <SelectField
            label="Query Type"
            name={`${fieldPathPrefix}-responseQueryType`}
            required={true}
            options={RESPONSE_QUERY_TYPE_OPTIONS}
            value={responseQuery.queryType}
            onChange={(value) => actions.updateResponseQueryType(value as ResponseQuery["queryType"])}
            placeholder="Select query type"
            error={getError(`${fieldPathPrefix}.responseQuery.queryType`)}
          />

          {showQueryField && (
            <TextareaField
              label="Query Expression"
              name={`${fieldPathPrefix}-responseQueryQuery`}
              required={false}
              value={"query" in responseQuery ? responseQuery.query : ""}
              onChange={(value) => actions.updateResponseQueryQuery(value || undefined)}
              placeholder="Enter query expression"
              rows={4}
              error={getError(`${fieldPathPrefix}.responseQuery.query`)}
            />
          )}

          {/* Show JMESPath Mapping for JMESPathMapping type */}
          {responseQuery.queryType === "JMESPathMapping" && (
            <JmesPathMappingForm
              responseQuery={responseQuery}
              actions={actions}
              fieldPathPrefix={`${fieldPathPrefix}.responseQuery`}
              getError={getError}
            />
          )}
        </div>
      )}
    </FormSection>
  );
}
