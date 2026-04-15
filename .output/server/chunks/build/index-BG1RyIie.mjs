import { _ as __nuxt_component_0 } from './nuxt-link-BSgiNfGP.mjs';
import { defineComponent, withAsyncContext, ref, computed, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderComponent } from 'vue/server-renderer';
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

const pageSize = 20;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: stockData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/parent-stock", "$77hSeXQoip")), __temp = await __temp, __restore(), __temp);
    const currentPage = ref(1);
    const parentStock = computed(() => stockData.value?.data || []);
    const totalParentStock = computed(() => {
      return parentStock.value.reduce((sum, item) => sum + (item.birds || 0), 0);
    });
    const activeFlocks = computed(() => {
      const uniqueAges = new Set(parentStock.value.map((item) => item.age));
      return uniqueAges.size;
    });
    const latestWeek = computed(() => {
      if (parentStock.value.length === 0) {
        return "N/A";
      }
      const dates = parentStock.value.map((item) => item.week_date).filter(Boolean);
      return dates.length > 0 ? dates[dates.length - 1] : "N/A";
    });
    const displayedStock = computed(() => {
      return parentStock.value.slice(0, currentPage.value * pageSize);
    });
    const totalRecords = computed(() => parentStock.value.length);
    const hasMore = computed(() => {
      return displayedStock.value.length < totalRecords.value;
    });
    useHead({
      title: "Godrej Egg Production Forecasting",
      meta: [
        { name: "description", content: "Egg production forecasting and analytics dashboard" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"><div class="bg-white p-4 rounded-lg shadow"><h3 class="text-lg font-semibold mb-2"> Total Parent Stock </h3><p class="text-3xl font-bold text-blue-600">${ssrInterpolate(unref(totalParentStock))}</p></div><div class="bg-white p-4 rounded-lg shadow"><h3 class="text-lg font-semibold mb-2"> Active Flocks </h3><p class="text-3xl font-bold text-green-600">${ssrInterpolate(unref(activeFlocks))}</p></div><div class="bg-white p-4 rounded-lg shadow"><h3 class="text-lg font-semibold mb-2"> Latest Week </h3><p class="text-3xl font-bold text-purple-600">${ssrInterpolate(unref(latestWeek))}</p></div></div><div class="bg-white p-6 rounded-lg shadow mb-6"><h2 class="text-2xl font-bold mb-4"> Parent Stock by Age </h2><div class="overflow-x-auto"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Age (weeks) </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Week Date </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Birds </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Type </th></tr></thead><tbody class="bg-white divide-y divide-gray-200"><!--[-->`);
      ssrRenderList(unref(displayedStock), (stock) => {
        _push(`<tr><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${ssrInterpolate(stock.age)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${ssrInterpolate(stock.week_date)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${ssrInterpolate(stock.birds?.toLocaleString() || 0)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${ssrInterpolate(stock.stock_type)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div class="mt-4 flex justify-between items-center">`);
      if (unref(hasMore)) {
        _push(`<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> Load More </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span class="text-sm text-gray-600">Showing ${ssrInterpolate(unref(displayedStock).length)} of ${ssrInterpolate(unref(totalRecords))} records</span></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/forecast",
        class: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-lg shadow-lg text-center transition-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-xl font-bold mb-2"${_scopeId}> 📊 Production Forecast </h3><p class="text-sm opacity-90"${_scopeId}> View and analyze egg production forecasts </p>`);
          } else {
            return [
              createVNode("h3", { class: "text-xl font-bold mb-2" }, " 📊 Production Forecast "),
              createVNode("p", { class: "text-sm opacity-90" }, " View and analyze egg production forecasts ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/analytics",
        class: "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-lg shadow-lg text-center transition-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-xl font-bold mb-2"${_scopeId}> 📈 Analytics Dashboard </h3><p class="text-sm opacity-90"${_scopeId}> Detailed analytics and insights </p>`);
          } else {
            return [
              createVNode("h3", { class: "text-xl font-bold mb-2" }, " 📈 Analytics Dashboard "),
              createVNode("p", { class: "text-sm opacity-90" }, " Detailed analytics and insights ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BG1RyIie.mjs.map
