import assert from "node:assert/strict";
import test from "node:test";

import { migrateWorkflowWidgets } from "../web/widget_layout.mjs";

const prefix = ["output", "", "folder", "image", "png", 95, "increment", "save_only", "auto", true];
const variables = '{"version":1,"items":[]}';

test("existing workflows retain their original widget positions", () => {
  const saved = [...prefix, 3, 4, variables];
  assert.equal(migrateWorkflowWidgets(saved), saved);
});

test("workflows saved with the misplaced toggle recover their variable configuration", () => {
  const saved = [...prefix, 3, 4, variables, variables];
  assert.deepEqual(migrateWorkflowWidgets(saved), [...prefix, 3, 4, variables, false]);
  assert.equal(saved[13], variables);
});

test("valid new layouts are left unchanged", () => {
  const saved = [...prefix, 3, 4, variables, true];
  assert.equal(migrateWorkflowWidgets(saved), saved);
});
