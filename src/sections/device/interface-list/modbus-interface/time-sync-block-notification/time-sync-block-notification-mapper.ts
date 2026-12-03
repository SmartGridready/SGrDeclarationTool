import { TimeSyncBlockNotification, RegisterType } from "@/models/product/modbus-types";
import { getStringValue, Xml2JsObject, getRequiredNumberValue, getRequiredTypedValue } from "@/utils/mapper-utils";

/**
 * Maps XML timeSyncBlockNotification to TimeSyncBlockNotification model
 */
export function mapTimeSyncBlockNotification(
  timeSyncBlockNotificationXml: Xml2JsObject | undefined
): TimeSyncBlockNotification {
  if (!timeSyncBlockNotificationXml) {
    throw new Error("timeSyncBlockNotification is required");
  }

  return {
    blockCacheIdentification: getStringValue(timeSyncBlockNotificationXml, "blockCacheIdentification"),
    firstAddress: getRequiredNumberValue(timeSyncBlockNotificationXml, "firstAddress"),
    size: getRequiredNumberValue(timeSyncBlockNotificationXml, "size"),
    registerType: getRequiredTypedValue<RegisterType>(timeSyncBlockNotificationXml, "registerType"),
    timeToLiveMs: getRequiredNumberValue(timeSyncBlockNotificationXml, "timeToLiveMs"),
  };
}
