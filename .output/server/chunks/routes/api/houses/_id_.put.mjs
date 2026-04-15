import { d as defineEventHandler, r as readBody } from '../../../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const _id__put = defineEventHandler(async (event) => {
  var _a;
  const houseId = (_a = event.context.params) == null ? void 0 : _a.id;
  const body = await readBody(event);
  console.log(`Updating house ${houseId}:`, body);
  return { success: true };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
