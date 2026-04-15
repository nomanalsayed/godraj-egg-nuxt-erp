import { d as defineEventHandler, r as readBody } from '../../nitro/nitro.mjs';
import { p as createUnit } from '../../_/db.mjs';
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

const units_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  console.log("request body:", body);
  return createUnit(body);
});

export { units_post as default };
//# sourceMappingURL=units.post.mjs.map
