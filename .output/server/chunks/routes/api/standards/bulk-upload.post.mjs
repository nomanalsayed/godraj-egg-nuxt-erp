import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { j as upsertWeekStandards } from '../../../_/db.mjs';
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

function validateStandards(standards) {
  const errors = [];
  for (const standard of standards) {
    if (standard.week === void 0 || isNaN(standard.week) || standard.week < 1 || standard.week > 71) {
      errors.push("Invalid week number");
    }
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
const bulkUpload_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  if (!body.data || !Array.isArray(body.data)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid request body. Expected { data: [...] }"
    });
  }
  const errors = validateStandards(body.data);
  if (errors.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: errors.join(", ")
    });
  }
  try {
    await upsertWeekStandards(body.data);
    return { success: true, message: `${body.data.length} records processed.` };
  } catch (error) {
    console.error("Error during bulk upload:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      message: error.message || "Failed to process CSV file."
    });
  }
});

export { bulkUpload_post as default };
//# sourceMappingURL=bulk-upload.post.mjs.map
