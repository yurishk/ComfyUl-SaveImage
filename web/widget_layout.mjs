function isVariableConfig(value) {
  if (typeof value !== "string") return false;
  try {
    const parsed = JSON.parse(value);
    return parsed?.version === 1 && Array.isArray(parsed.items);
  } catch {
    return false;
  }
}

export function migrateWorkflowWidgets(values) {
  if (!Array.isArray(values) || values.length < 14) return values;
  // A short-lived layout inserted the new toggle before counter_digits.
  if (!isVariableConfig(values[12]) || !isVariableConfig(values[13])) return values;
  const migrated = values.slice();
  migrated.splice(10, 4,
    Number.isInteger(values[10]) ? values[10] : 3,
    Number.isInteger(values[11]) ? values[11] : 4,
    values[12],
    false);
  return migrated;
}
