import { d as defineEventHandler } from '../../nitro/nitro.mjs';
import { i as getStandards } from '../../_/db.mjs';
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

const standards_get = defineEventHandler(async (_event) => {
  try {
    const { data } = getStandards();
    return data;
  } catch (error) {
    console.error("Error fetching standards:", error);
    return { error: "Failed to fetch standards" };
  }
});

export { standards_get as default };
//# sourceMappingURL=standards.get.mjs.map
