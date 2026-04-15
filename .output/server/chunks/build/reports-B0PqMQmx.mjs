import { defineComponent, withAsyncContext, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as useFetch } from './fetch-CCVdxKco.mjs';
import { u as useHead } from './server.mjs';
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
  __name: "reports",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: reportsData, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/reports", "$23wvX-whSF")), __temp = await __temp, __restore(), __temp);
    const reports = computed(() => reportsData.value?.data || []);
    useHead({
      title: "Reports - Godrej Egg",
      meta: [
        { name: "description", content: "Generate and export reports." }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "p-4" }, _attrs))}><h1 class="text-2xl mb-4"> Production Reports </h1>`);
      if (unref(pending)) {
        _push(`<div class="text-center p-8"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div></div>`);
      } else {
        _push(`<div class="overflow-x-auto"><table class="w-full border-collapse"><thead><tr class="bg-gray-100"><th class="p-2 border"> Week Date </th><th class="p-2 border"> Age </th><th class="p-2 border"> Stock Count </th><th class="p-2 border"> Weekly Production </th><th class="p-2 border"> Adjusted Production </th><th class="p-2 border"> Weekly Depletion </th><th class="p-2 border"> Cumulative Depletion </th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(reports), (report) => {
          _push(`<tr class="hover:bg-gray-50"><td class="p-2 border">${ssrInterpolate(report.week_date)}</td><td class="p-2 border">${ssrInterpolate(report.age)}</td><td class="p-2 border">${ssrInterpolate(report.stock_count)}</td><td class="p-2 border">${ssrInterpolate(report.weekly_production?.toFixed(2))}</td><td class="p-2 border">${ssrInterpolate(report.adjusted_production?.toFixed(2))}</td><td class="p-2 border">${ssrInterpolate(report.weekly_depletion?.toFixed(2))}</td><td class="p-2 border">${ssrInterpolate(report.cumulative_depletion?.toFixed(2))}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reports.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=reports-B0PqMQmx.mjs.map
