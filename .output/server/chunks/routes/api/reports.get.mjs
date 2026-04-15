import { d as defineEventHandler, c as createError } from '../../nitro/nitro.mjs';
import { h as calculateReports } from '../../_/db.mjs';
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

const reports_get = defineEventHandler(async () => {
  try {
    if (typeof calculateReports !== "function") {
      throw createError({
        statusCode: 501,
        statusMessage: "Not Implemented",
        data: "calculateReports is not a function"
      });
    }
    return calculateReports();
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to calculate reports",
      data: error.message
    });
  }
});

export { reports_get as default };
//# sourceMappingURL=reports.get.mjs.map
