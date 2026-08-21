'use strict';

/**
 * Published action for @ohos.commonEventManager.Support.COMMON_EVENT_BATTERY_CHANGED.
 * The system publishes this string, not the identifier name COMMON_EVENT_BATTERY_CHANGED.
 */
const BATTERY_CHANGED_EVENT = 'usual.event.BATTERY_CHANGED';

const SUPPORT_EVENT_ACTIONS = {
  'commonEventManager.Support.COMMON_EVENT_BATTERY_CHANGED': BATTERY_CHANGED_EVENT,
};

function getSubscribeEvents() {
  return [BATTERY_CHANGED_EVENT];
}

function getSubscribeEventsFromPluginSource(source) {
  const match = source.match(/private subscribeInfo[\s\S]*?events:\s*\[([^\]]*)\]/);
  if (!match) {
    throw new Error('Could not find subscribeInfo.events in plugin source');
  }

  return match[1]
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const quoted = item.match(/^["'](.+)["']$/);
      if (quoted) {
        return quoted[1];
      }
      if (Object.prototype.hasOwnProperty.call(SUPPORT_EVENT_ACTIONS, item)) {
        return SUPPORT_EVENT_ACTIONS[item];
      }
      return item;
    });
}

module.exports = {
  BATTERY_CHANGED_EVENT,
  getSubscribeEvents,
  getSubscribeEventsFromPluginSource,
};
