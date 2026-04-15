import { defineComponent, withAsyncContext, computed, ref, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useFetch } from './fetch-CCVdxKco.mjs';
import { u as useHead } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '@vue/shared';
import './asyncData-BdXBh3c6.mjs';
import 'perfect-debounce';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "production-summary",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: apiData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/production-summary", "$i30GWOXnD6")), __temp = await __temp, __restore(), __temp);
    const summaryData = computed(() => apiData.value?.data || []);
    const years = ["FY26", "FY27", "FY28", "FY29", "FY30"];
    const selectedYear = ref("FY26");
    useHead({
      title: "Production Summary - Godrej Egg",
      meta: [
        { name: "description", content: "Summary of egg and DOC production." }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-4fb08223><h1 class="text-3xl font-bold mb-6" data-v-4fb08223> Production Summary </h1><div class="bg-white p-6 rounded-lg shadow mb-6" data-v-4fb08223><div class="flex justify-between items-center mb-4" data-v-4fb08223><h2 class="text-2xl font-bold" data-v-4fb08223> Production Summary for Existing KBF </h2><div class="flex items-center gap-4" data-v-4fb08223><label data-v-4fb08223>Year:</label><select class="form-select" data-v-4fb08223><!--[-->`);
      ssrRenderList(years, (year) => {
        _push(`<option${ssrRenderAttr("value", year)} data-v-4fb08223${ssrIncludeBooleanAttr(Array.isArray(unref(selectedYear)) ? ssrLooseContain(unref(selectedYear), year) : ssrLooseEqual(unref(selectedYear), year)) ? " selected" : ""}>${ssrInterpolate(year)}</option>`);
      });
      _push(`<!--]--></select></div></div><div class="overflow-x-auto" data-v-4fb08223><table class="min-w-full divide-y divide-gray-200" data-v-4fb08223><thead class="bg-gray-50" data-v-4fb08223><tr data-v-4fb08223><th rowspan="2" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-4fb08223> Month </th><th colspan="5" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-4fb08223> No of HE in Lac </th><th rowspan="2" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-4fb08223> Hatchability % </th><th colspan="5" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-4fb08223> No of DOC in Lac </th></tr><tr data-v-4fb08223><!--[-->`);
      ssrRenderList(years, (year) => {
        _push(`<th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-4fb08223>${ssrInterpolate(year)}</th>`);
      });
      _push(`<!--]--><!--[-->`);
      ssrRenderList(years, (year) => {
        _push(`<th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-4fb08223>${ssrInterpolate(year)}</th>`);
      });
      _push(`<!--]--></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-4fb08223><!--[-->`);
      ssrRenderList(unref(summaryData), (row) => {
        _push(`<tr data-v-4fb08223><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" data-v-4fb08223>${ssrInterpolate(row.month)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500" data-v-4fb08223>${ssrInterpolate(row.fy26_he)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500" data-v-4fb08223>${ssrInterpolate(row.fy27_he)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500" data-v-4fb08223>${ssrInterpolate(row.fy28_he)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500" data-v-4fb08223>${ssrInterpolate(row.fy29_he)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500" data-v-4fb08223>${ssrInterpolate(row.fy30_he)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-blue-600 font-semibold" data-v-4fb08223>${ssrInterpolate(row.hatchability)}% </td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-semibold" data-v-4fb08223>${ssrInterpolate(row.fy26_doc)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-semibold" data-v-4fb08223>${ssrInterpolate(row.fy27_doc)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-semibold" data-v-4fb08223>${ssrInterpolate(row.fy28_doc)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-semibold" data-v-4fb08223>${ssrInterpolate(row.fy29_doc)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-semibold" data-v-4fb08223>${ssrInterpolate(row.fy30_doc)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/production-summary.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const productionSummary = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4fb08223"]]);

export { productionSummary as default };
//# sourceMappingURL=production-summary-jUBphsPU.mjs.map
