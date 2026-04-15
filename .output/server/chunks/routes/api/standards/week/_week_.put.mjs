import { d as defineEventHandler, c as createError, r as readBody } from '../../../../nitro/nitro.mjs';
import { k as getSingleWeekStandard, n as updateSingleWeekStandard } from '../../../../_/db.mjs';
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

const _week__put = defineEventHandler(async (event) => {
  var _a;
  const weekParam = (_a = event.context.params) == null ? void 0 : _a.week;
  if (!weekParam) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Week parameter is required"
    });
  }
  const week = parseInt(weekParam);
  if (isNaN(week) || week < 1 || week > 71) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid week number"
    });
  }
  const body = await readBody(event);
  if (body.week !== void 0 && body.week !== week) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: JSON.stringify({ code: "WEEK_MISMATCH" })
    });
  }
  const existing = await getSingleWeekStandard(week);
  if (!existing) {
    throw createError({
      statusCode: 404,
      statusMessage: "Not Found",
      message: JSON.stringify({ code: "NOT_FOUND" })
    });
  }
  const errors = validateStandard(body);
  if (errors.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      data: { errors }
    });
  }
  try {
    await updateSingleWeekStandard(week, body);
    return { success: true };
  } catch (error) {
    console.error(`Error updating standard for week ${week}:`, error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      message: "Failed to update standard"
    });
  }
});
function validateStandard(standard) {
  const errors = [];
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
  return errors;
}

export { _week__put as default };
//# sourceMappingURL=_week_.put.mjs.map
