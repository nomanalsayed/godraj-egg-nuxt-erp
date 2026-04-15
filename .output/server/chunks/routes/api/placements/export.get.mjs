import { c as createError, d as defineEventHandler, g as getQuery, s as setResponseStatus, a as setResponseHeaders } from '../../../nitro/nitro.mjs';
import { c as getPlacements } from '../../../_/db.mjs';
import pkg from 'papaparse';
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

async function checkRole(event, allowedRoles) {
  var _a;
  const user = event.context.user;
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized",
      message: "Authentication required"
    });
  }
  if (!((_a = user.roles) == null ? void 0 : _a.some((role) => allowedRoles.includes(role)))) {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden",
      message: "Insufficient permissions"
    });
  }
}

const { unparse } = pkg;
const export_get = defineEventHandler(async (event) => {
  await checkRole(event, ["Admin", "Planner", "Viewer"]);
  try {
    const query = getQuery(event);
    const fy = query.fy;
    if (!fy) {
      throw new Error("Fiscal year (fy) query parameter is required for export.");
    }
    const { data } = getPlacements({ fy, pageSize: -1 });
    if (!data || data.length === 0) {
      setResponseStatus(event, 204);
      return "No data found for the specified fiscal year.";
    }
    const csvHeaders = [
      "unit_name",
      "house_name",
      "ps_quantity_planned",
      "ps_quantity_actual",
      "date_in",
      "date_lay",
      "date_cull",
      "date_ready_next",
      "gap_weeks",
      "remarks",
      "source_batch",
      "origin",
      "fiscal_year"
    ];
    const csv = unparse(data, { columns: csvHeaders });
    setResponseHeaders(event, {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="placements_${fy}.csv"`
    });
    return csv;
  } catch (error) {
    console.error("Error exporting placements:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to export placements",
      message: error.message
    });
  }
});

export { export_get as default };
//# sourceMappingURL=export.get.mjs.map
