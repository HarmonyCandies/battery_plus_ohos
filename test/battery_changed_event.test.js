'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  BATTERY_CHANGED_EVENT,
  getSubscribeEvents,
  getSubscribeEventsFromPluginSource,
} = require('./battery_changed_event');

const PLUGIN_PATH = path.join(
  __dirname,
  '..',
  'ohos',
  'src',
  'main',
  'ets',
  'components',
  'plugin',
  'BatteryPlusOhosPlugin.ets',
);

describe('battery changed subscribe events', () => {
  it('uses the published HarmonyOS action, not the Support identifier name', () => {
    const source = fs.readFileSync(PLUGIN_PATH, 'utf8');
    const events = getSubscribeEventsFromPluginSource(source);

    assert.deepEqual(events, getSubscribeEvents());
    assert.deepEqual(events, [BATTERY_CHANGED_EVENT]);
    assert.equal(events[0], 'usual.event.BATTERY_CHANGED');
    assert.notEqual(events[0], 'COMMON_EVENT_BATTERY_CHANGED');
    assert.ok(!events.includes('COMMON_EVENT_BATTERY_CHANGED'));
  });
});
