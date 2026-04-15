import { d as defineEventHandler, r as readBody } from '../../nitro/nitro.mjs';
import { e as createPlacement } from '../../_/db.mjs';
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

const index_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  return createPlacement(body);
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
