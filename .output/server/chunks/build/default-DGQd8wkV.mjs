import { _ as __nuxt_component_0 } from './nuxt-link-BSgiNfGP.mjs';
import { defineComponent, useSSRContext, ref, computed, mergeProps, unref, withCtx, createBlock, createVNode, openBlock } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';
import { b as useRoute } from './server.mjs';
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
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const sidebarOpen = ref(false);
    const isActive = (path) => {
      return route.path === path;
    };
    const closeSidebarOnMobile = () => {
      sidebarOpen.value = false;
    };
    const pageTitle = computed(() => {
      const titles = {
        "/": "Dashboard",
        "/forecast": "Production Forecast",
        "/analytics": "Analytics Dashboard",
        "/placement": "Placement Schedule",
        "/weekly-forecast": "Weekly Forecast",
        "/production-summary": "Production Summary",
        "/budget": "Budget & Variance",
        "/standards": "Standards (LIRM)",
        "/reports": "Reports",
        "/units": "Farm Units",
        "/houses": "All Houses"
      };
      return titles[route.path] || "Godrej Egg Forecasting";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex h-screen bg-gray-100" }, _attrs))} data-v-b7bc55bb><aside class="${ssrRenderClass([unref(sidebarOpen) ? "translate-x-0" : "-translate-x-full lg:translate-x-0", "fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white transform transition-transform duration-300 ease-in-out"])}" data-v-b7bc55bb><div class="flex items-center justify-between h-16 px-6 bg-blue-950 border-b border-blue-700" data-v-b7bc55bb><div class="flex items-center space-x-3" data-v-b7bc55bb><span class="text-3xl" data-v-b7bc55bb>🥚</span><h1 class="text-lg font-bold" data-v-b7bc55bb> Godrej Egg </h1></div><button class="lg:hidden text-white hover:text-gray-300" data-v-b7bc55bb><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-v-b7bc55bb></path></svg></button></div><nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto" data-v-b7bc55bb><div class="mb-6" data-v-b7bc55bb><h3 class="px-3 mb-2 text-xs font-semibold text-blue-300 uppercase tracking-wider" data-v-b7bc55bb> Main </h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Dashboard</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Dashboard")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mb-6" data-v-b7bc55bb><h3 class="px-3 mb-2 text-xs font-semibold text-blue-300 uppercase tracking-wider" data-v-b7bc55bb> Production </h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/forecast",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/forecast") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Forecast</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Forecast")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/analytics",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/analytics") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Analytics</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Analytics")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/placement",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/placement") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Placement</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Placement")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/weekly-forecast",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/weekly-forecast") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Weekly Forecast</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M4 6h16M4 12h16M4 18h7"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Weekly Forecast")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/production-summary",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/production-summary") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1-4h1" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Production Summary</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1-4h1"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Production Summary")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/units",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/units") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Units</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M4 6h16M4 12h16M4 18h7"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Units")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/houses",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/houses") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Houses</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Houses")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mb-6" data-v-b7bc55bb><h3 class="px-3 mb-2 text-xs font-semibold text-blue-300 uppercase tracking-wider" data-v-b7bc55bb> Financials </h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/budget",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/budget") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Budget &amp; Variance</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Budget & Variance")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mb-6" data-v-b7bc55bb><h3 class="px-3 mb-2 text-xs font-semibold text-blue-300 uppercase tracking-wider" data-v-b7bc55bb> Reports </h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/reports",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/reports") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Reports</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Reports")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div data-v-b7bc55bb><h3 class="px-3 mb-2 text-xs font-semibold text-blue-300 uppercase tracking-wider" data-v-b7bc55bb> Settings </h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/standards",
        class: ["flex items-center px-3 py-2.5 rounded-lg transition-all duration-200", isActive("/standards") ? "bg-blue-700 text-white shadow-lg" : "text-blue-100 hover:bg-blue-800 hover:text-white"],
        onClick: closeSidebarOnMobile
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" data-v-b7bc55bb${_scopeId}></path></svg><span class="font-medium" data-v-b7bc55bb${_scopeId}>Standards (LIRM)</span>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5 mr-3",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                })
              ])),
              createVNode("span", { class: "font-medium" }, "Standards (LIRM)")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button class="w-full flex items-center px-3 py-2.5 rounded-lg text-blue-100 hover:bg-blue-800 hover:text-white transition-all duration-200" data-v-b7bc55bb><svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" data-v-b7bc55bb></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" data-v-b7bc55bb></path></svg><span class="font-medium" data-v-b7bc55bb>Settings</span></button></div></nav><div class="p-4 border-t border-blue-700" data-v-b7bc55bb><div class="flex items-center space-x-3 px-3 py-2" data-v-b7bc55bb><div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center" data-v-b7bc55bb><span class="text-sm font-bold" data-v-b7bc55bb>GE</span></div><div class="flex-1 min-w-0" data-v-b7bc55bb><p class="text-sm font-medium truncate" data-v-b7bc55bb> Godrej Egg </p><p class="text-xs text-blue-300 truncate" data-v-b7bc55bb> Production System </p></div></div></div></aside><div class="flex-1 flex flex-col lg:ml-64" data-v-b7bc55bb><header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40" data-v-b7bc55bb><div class="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8" data-v-b7bc55bb><div class="flex items-center" data-v-b7bc55bb><button class="lg:hidden mr-4 text-gray-600 hover:text-gray-900" data-v-b7bc55bb><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" data-v-b7bc55bb></path></svg></button><h2 class="text-xl font-semibold text-gray-800" data-v-b7bc55bb>${ssrInterpolate(unref(pageTitle))}</h2></div><div class="flex items-center space-x-4" data-v-b7bc55bb><button class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg" data-v-b7bc55bb><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b7bc55bb><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" data-v-b7bc55bb></path></svg></button><div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold" data-v-b7bc55bb> U </div></div></div></header><main class="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6 lg:p-8" data-v-b7bc55bb>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="bg-white border-t border-gray-200 py-4 px-4 sm:px-6 lg:px-8" data-v-b7bc55bb><p class="text-center text-sm text-gray-500" data-v-b7bc55bb> © 2025 Godrej Egg Production Forecasting System </p></footer></div>`);
      if (unref(sidebarOpen)) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" data-v-b7bc55bb></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b7bc55bb"]]);

export { _default as default };
//# sourceMappingURL=default-DGQd8wkV.mjs.map
