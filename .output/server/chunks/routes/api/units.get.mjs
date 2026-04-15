import { d as defineEventHandler } from '../../nitro/nitro.mjs';
import { o as getUnits } from '../../_/db.mjs';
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

const units_get = defineEventHandler(async (event) => {
  return getUnits();
});

export { units_get as default };
//# sourceMappingURL=units.get.mjs.map
