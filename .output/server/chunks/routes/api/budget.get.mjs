import { d as defineEventHandler } from '../../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const budget_get = defineEventHandler(() => {
  return {
    data: [
      { category: "Feed Cost", budget: 12e5, actual: 115e4 },
      { category: "Medicine Cost", budget: 8e4, actual: 9e4 },
      { category: "Hatchery Cost", budget: 25e4, actual: 24e4 },
      { category: "Overhead Cost", budget: 3e5, actual: 31e4 },
      { category: "DOC Sale", budget: 25e5, actual: 26e5 },
      { category: "Other Income", budget: 5e4, actual: 45e3 }
    ]
  };
});

export { budget_get as default };
//# sourceMappingURL=budget.get.mjs.map
