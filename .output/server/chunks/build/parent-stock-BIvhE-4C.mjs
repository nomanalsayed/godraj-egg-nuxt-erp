import { withAsyncContext, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as useAsyncData } from './asyncData-BdXBh3c6.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'perfect-debounce';
import './server.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = {
  __name: "parent-stock",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: parentStock2, pending: loading } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      "parent-stock",
      () => $fetch("/api/parent-stock").then((res) => res.map((item) => ({
        id: item.id,
        date: new Date(item.date).toLocaleDateString(),
        breed: item.breed_name,
        quantity: item.quantity.toLocaleString(),
        location: item.farm_location
      })))
    )), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mx-auto p-4" }, _attrs))} data-v-49745691><h1 class="text-2xl font-bold mb-4" data-v-49745691> Parent Stock Management </h1>`);
      if (unref(loading)) {
        _push(`<div class="text-center" data-v-49745691> Loading parent stock data... </div>`);
      } else {
        _push(`<div data-v-49745691><table class="min-w-full divide-y divide-gray-200" data-v-49745691><thead class="bg-gray-50" data-v-49745691><tr data-v-49745691><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" data-v-49745691> Date </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" data-v-49745691> Breed </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" data-v-49745691> Quantity </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase" data-v-49745691> Location </th></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-49745691><!--[-->`);
        ssrRenderList(unref(parentStock2), (item) => {
          _push(`<tr data-v-49745691><td class="px-6 py-4 whitespace-nowrap" data-v-49745691>${ssrInterpolate(item.date)}</td><td class="px-6 py-4 whitespace-nowrap" data-v-49745691>${ssrInterpolate(item.breed)}</td><td class="px-6 py-4 whitespace-nowrap" data-v-49745691>${ssrInterpolate(item.quantity)}</td><td class="px-6 py-4 whitespace-nowrap" data-v-49745691>${ssrInterpolate(item.location)}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/parent-stock.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const parentStock = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-49745691"]]);

export { parentStock as default };
//# sourceMappingURL=parent-stock-BIvhE-4C.mjs.map
