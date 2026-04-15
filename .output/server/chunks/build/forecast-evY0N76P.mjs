import { _ as __nuxt_component_0 } from './nuxt-link-BSgiNfGP.mjs';
import { defineComponent, ref, withAsyncContext, computed, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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
  __name: "forecast",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const startWeek = ref("");
    const forecastWeeks = ref(12);
    const forecastData = ref([]);
    const { data: stockData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/parent-stock", "$Cqr7UDYXLd")), __temp = await __temp, __restore(), __temp);
    const totalForecast = computed(() => {
      return forecastData.value.reduce((sum, item) => sum + item.forecast_eggs, 0);
    });
    const avgWeekly = computed(() => {
      return forecastData.value.length > 0 ? totalForecast.value / forecastData.value.length : 0;
    });
    const peakWeek = computed(() => {
      if (forecastData.value.length === 0) {
        return 0;
      }
      return Math.max(...forecastData.value.map((item) => item.forecast_eggs));
    });
    const activeBirds = computed(() => {
      if (forecastData.value.length === 0) {
        return 0;
      }
      return forecastData.value[0]?.total_birds || 0;
    });
    useHead({
      title: "Production Forecast - Godrej Egg",
      meta: [
        { name: "description", content: "Egg production forecasting tool" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "text-blue-600 hover:text-blue-800 flex items-center gap-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` ← Back to Dashboard `);
          } else {
            return [
              createTextVNode(" ← Back to Dashboard ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><h1 class="text-3xl font-bold mb-6"> Egg Production Forecast </h1><div class="bg-white p-6 rounded-lg shadow mb-6"><h2 class="text-2xl font-bold mb-4"> Forecast Parameters </h2><div class="grid grid-cols-1 md:grid-cols-3 gap-4"><div><label class="block text-sm font-medium text-gray-700 mb-2">Start Week</label><input${ssrRenderAttr("value", unref(startWeek))} type="date" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></div><div><label class="block text-sm font-medium text-gray-700 mb-2">Forecast Weeks</label><input${ssrRenderAttr("value", unref(forecastWeeks))} type="number" min="1" max="52" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></div><div class="flex items-end"><button class="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> Generate Forecast </button></div></div></div>`);
      if (unref(forecastData).length > 0) {
        _push(`<div class="bg-white p-6 rounded-lg shadow mb-6"><h2 class="text-2xl font-bold mb-4"> Forecast Results </h2><div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6"><div class="bg-blue-50 p-4 rounded-lg"><h3 class="text-sm font-semibold text-gray-600 mb-1"> Total Forecast </h3><p class="text-2xl font-bold text-blue-600">${ssrInterpolate(unref(totalForecast).toLocaleString())}</p><p class="text-xs text-gray-500"> eggs </p></div><div class="bg-green-50 p-4 rounded-lg"><h3 class="text-sm font-semibold text-gray-600 mb-1"> Avg Weekly </h3><p class="text-2xl font-bold text-green-600">${ssrInterpolate(unref(avgWeekly).toLocaleString())}</p><p class="text-xs text-gray-500"> eggs/week </p></div><div class="bg-purple-50 p-4 rounded-lg"><h3 class="text-sm font-semibold text-gray-600 mb-1"> Peak Week </h3><p class="text-2xl font-bold text-purple-600">${ssrInterpolate(unref(peakWeek).toLocaleString())}</p><p class="text-xs text-gray-500"> eggs </p></div><div class="bg-orange-50 p-4 rounded-lg"><h3 class="text-sm font-semibold text-gray-600 mb-1"> Active Birds </h3><p class="text-2xl font-bold text-orange-600">${ssrInterpolate(unref(activeBirds).toLocaleString())}</p><p class="text-xs text-gray-500"> birds </p></div></div><div class="overflow-x-auto"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Week </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Date </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Birds </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Avg Age </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Production Rate </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Forecast Eggs </th></tr></thead><tbody class="bg-white divide-y divide-gray-200"><!--[-->`);
        ssrRenderList(unref(forecastData), (item, index) => {
          _push(`<tr><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${ssrInterpolate(index + 1)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${ssrInterpolate(item.week_date)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${ssrInterpolate(item.total_birds.toLocaleString())}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${ssrInterpolate(item.avg_age.toFixed(1))}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${ssrInterpolate((item.production_rate * 100).toFixed(1))}% </td><td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600">${ssrInterpolate(item.forecast_eggs.toLocaleString())}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div>`);
      } else {
        _push(`<div class="bg-gray-50 p-12 rounded-lg text-center"><p class="text-gray-500 text-lg"> Set parameters and click &quot;Generate Forecast&quot; to see predictions </p></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/forecast.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=forecast-evY0N76P.mjs.map
