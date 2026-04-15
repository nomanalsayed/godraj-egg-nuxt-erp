import { d as defineEventHandler, r as readBody } from '../../nitro/nitro.mjs';
import { j as upsertWeekStandards } from '../../_/db.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'better-sqlite3';
import 'crypto';
import 'path';

const standards_put = defineEventHandler(async (event) => {
  const standards = await readBody(event);
  if (!Array.isArray(standards)) {
    return { error: "Invalid input, expected an array of standards" };
  }
  const errors = validateStandards(standards);
  if (errors.length > 0) {
    return { errors };
  }
  try {
    await upsertWeekStandards(standards);
    return { success: true };
  } catch (error) {
    console.error("Error updating standards:", error);
    return { error: "Failed to update standards" };
  }
});
function validateStandards(standards) {
  const errors = [];
  for (const standard of standards) {
    if (standard.male === void 0 || isNaN(standard.male)) {
      errors.push("Male must be a number");
    }
    if (standard.female === void 0 || isNaN(standard.female)) {
      errors.push("Female must be a number");
    }
    if (standard.depletion === void 0 || isNaN(standard.depletion) || standard.depletion < 0 || standard.depletion > 10) {
      errors.push("Depletion must be between 0 and 10");
    }
    if (standard.livability === void 0 || isNaN(standard.livability) || standard.livability < 0 || standard.livability > 100) {
      errors.push("Livability must be between 0 and 100");
    }
    if (standard.hand_wk_he === void 0 || isNaN(standard.hand_wk_he)) {
      errors.push("Hand Wk HE must be a number");
    }
    if (standard.he_w_b === void 0 || isNaN(standard.he_w_b) || standard.he_w_b < 0 || standard.he_w_b > 10) {
      errors.push("HE / W / B must be between 0 and 10");
    }
    if (standard.hhhe_cumm === void 0 || isNaN(standard.hhhe_cumm)) {
      errors.push("HHHE Cumulative must be a number");
    }
  }
  return errors;
}

export { standards_put as default };
//# sourceMappingURL=standards.put.mjs.map
