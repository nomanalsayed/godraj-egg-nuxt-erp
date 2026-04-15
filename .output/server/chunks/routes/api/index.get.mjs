import { d as defineEventHandler, g as getQuery } from '../../nitro/nitro.mjs';
import { c as getPlacements } from '../../_/db.mjs';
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

const index_get = defineEventHandler(async (event) => {
  const query = getQuery(event);
  return getPlacements(query);
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
