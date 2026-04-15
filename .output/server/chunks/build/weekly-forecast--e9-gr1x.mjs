import { defineComponent, withAsyncContext, computed, ref, watch, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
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
  __name: "weekly-forecast",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: forecastApiData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/weekly-forecast", "$NTTeOKLzO5")), __temp = await __temp, __restore(), __temp);
    const weekHeaders = computed(() => forecastApiData.value?.weekHeaders || []);
    const parentStockData = computed(() => forecastApiData.value?.parentStockData || {});
    const startWeek = ref(1);
    const numWeeks = ref(52);
    const displayedWeeks = ref([]);
    const displayedData = ref({});
    const totals = ref([]);
    const updateDisplay = () => {
      const startIndex = startWeek.value - 1;
      const endIndex = Math.min(startIndex + numWeeks.value, weekHeaders.value.length);
      displayedWeeks.value = weekHeaders.value.slice(startIndex, endIndex);
      const newDisplayedData = {};
      const ages = Object.keys(parentStockData.value).sort((a, b) => parseInt(a) - parseInt(b));
      ages.forEach((age) => {
        const rowData = parentStockData.value[age].slice(startIndex, endIndex);
        newDisplayedData[age] = rowData;
      });
      displayedData.value = newDisplayedData;
      const newTotals = [];
      for (let i = 0; i < displayedWeeks.value.length; i++) {
        let total = 0;
        ages.forEach((age) => {
          const weekData = parentStockData.value[age];
          if (weekData && weekData[startIndex + i]) {
            total += weekData[startIndex + i];
          }
        });
        newTotals.push(total);
      }
      totals.value = newTotals;
    };
    watch([startWeek, numWeeks], () => {
      updateDisplay();
    });
    useHead({
      title: "Weekly Forecast - Godrej Egg",
      meta: [
        { name: "description", content: "Weekly parent stock and egg production forecast" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-4f6b517f><h1 class="text-3xl font-bold mb-6" data-v-4f6b517f> Weekly DOC Forecast </h1><div class="bg-white p-6 rounded-lg shadow mb-6" data-v-4f6b517f><div class="grid grid-cols-1 md:grid-cols-3 gap-4" data-v-4f6b517f><div data-v-4f6b517f><label class="block text-sm font-medium text-gray-700 mb-2" data-v-4f6b517f>Start Week</label><input${ssrRenderAttr("value", unref(startWeek))} type="number" min="1"${ssrRenderAttr("max", unref(weekHeaders).length)} class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" data-v-4f6b517f></div><div data-v-4f6b517f><label class="block text-sm font-medium text-gray-700 mb-2" data-v-4f6b517f>Number of Weeks</label><input${ssrRenderAttr("value", unref(numWeeks))} type="number" min="1"${ssrRenderAttr("max", unref(weekHeaders).length)} class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" data-v-4f6b517f></div><div class="flex items-end" data-v-4f6b517f><button class="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" data-v-4f6b517f> Update Display </button></div></div></div><div class="overflow-x-auto bg-white p-6 rounded-lg shadow" data-v-4f6b517f><table class="min-w-full divide-y divide-gray-200 text-xs" data-v-4f6b517f><thead class="bg-gray-50" data-v-4f6b517f><tr data-v-4f6b517f><th class="px-2 py-2 text-left font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10" data-v-4f6b517f> Age (Weeks) </th><!--[-->`);
      ssrRenderList(unref(displayedWeeks), (week) => {
        _push(`<th class="px-2 py-2 text-center font-medium text-gray-500 uppercase tracking-wider" data-v-4f6b517f>${ssrInterpolate(week)}</th>`);
      });
      _push(`<!--]--></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-4f6b517f><!--[-->`);
      ssrRenderList(unref(displayedData), (rowData, age) => {
        _push(`<tr data-v-4f6b517f><td class="px-2 py-2 whitespace-nowrap font-medium text-gray-900 sticky left-0 bg-white z-10" data-v-4f6b517f>${ssrInterpolate(age)}</td><!--[-->`);
        ssrRenderList(rowData, (value, index) => {
          _push(`<td class="${ssrRenderClass([value > 0 ? "text-green-600 font-semibold" : "text-gray-500", "px-2 py-2 whitespace-nowrap text-center"])}" data-v-4f6b517f>${ssrInterpolate(value === 0 ? "-" : value.toLocaleString())}</td>`);
        });
        _push(`<!--]--></tr>`);
      });
      _push(`<!--]--></tbody><tfoot class="bg-gray-100 font-bold" data-v-4f6b517f><tr class="total-row" data-v-4f6b517f><td class="px-2 py-2 whitespace-nowrap sticky left-0 bg-gray-100 z-10" data-v-4f6b517f> TOTAL </td><!--[-->`);
      ssrRenderList(unref(totals), (total, index) => {
        _push(`<td class="px-2 py-2 whitespace-nowrap text-center" data-v-4f6b517f>${ssrInterpolate(total > 0 ? total.toLocaleString() : "-")}</td>`);
      });
      _push(`<!--]--></tr></tfoot></table></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/weekly-forecast.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const weeklyForecast = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4f6b517f"]]);

export { weeklyForecast as default };
//# sourceMappingURL=weekly-forecast--e9-gr1x.mjs.map
