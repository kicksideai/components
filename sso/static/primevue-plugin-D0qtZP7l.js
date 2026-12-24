import { a as i, P as v, s as V } from "./index-DdMsjUUS.js";
import { reactive as G, ref as Q, watch as g, renderSlot as D, createCommentVNode as $, h as Z, Teleport as K } from "vue";
import { H as X, N as Y, S as E, B as d } from "./index-D5D5TPBV.js";
function m(e) {
  "@babel/helpers - typeof";
  return m = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, m(e);
}
function _(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), o.push.apply(o, r);
  }
  return o;
}
function b(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _(Object(o), !0).forEach(function(r) {
      ee(e, r, o[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : _(Object(o)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(o, r));
    });
  }
  return e;
}
function ee(e, t, o) {
  return (t = te(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function te(e) {
  var t = oe(e, "string");
  return m(t) == "symbol" ? t : t + "";
}
function oe(e, t) {
  if (m(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var r = o.call(e, t);
    if (m(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var re = {
  ripple: !1,
  inputStyle: null,
  inputVariant: null,
  locale: {
    startsWith: "Starts with",
    contains: "Contains",
    notContains: "Not contains",
    endsWith: "Ends with",
    equals: "Equals",
    notEquals: "Not equals",
    noFilter: "No Filter",
    lt: "Less than",
    lte: "Less than or equal to",
    gt: "Greater than",
    gte: "Greater than or equal to",
    dateIs: "Date is",
    dateIsNot: "Date is not",
    dateBefore: "Date is before",
    dateAfter: "Date is after",
    clear: "Clear",
    apply: "Apply",
    matchAll: "Match All",
    matchAny: "Match Any",
    addRule: "Add Rule",
    removeRule: "Remove Rule",
    accept: "Yes",
    reject: "No",
    choose: "Choose",
    upload: "Upload",
    cancel: "Cancel",
    completed: "Completed",
    pending: "Pending",
    fileSizeTypes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
    dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    dayNamesShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    dayNamesMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthNamesShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    chooseYear: "Choose Year",
    chooseMonth: "Choose Month",
    chooseDate: "Choose Date",
    prevDecade: "Previous Decade",
    nextDecade: "Next Decade",
    prevYear: "Previous Year",
    nextYear: "Next Year",
    prevMonth: "Previous Month",
    nextMonth: "Next Month",
    prevHour: "Previous Hour",
    nextHour: "Next Hour",
    prevMinute: "Previous Minute",
    nextMinute: "Next Minute",
    prevSecond: "Previous Second",
    nextSecond: "Next Second",
    am: "am",
    pm: "pm",
    today: "Today",
    weekHeader: "Wk",
    firstDayOfWeek: 0,
    showMonthAfterYear: !1,
    dateFormat: "mm/dd/yy",
    weak: "Weak",
    medium: "Medium",
    strong: "Strong",
    passwordPrompt: "Enter a password",
    emptyFilterMessage: "No results found",
    searchMessage: "{0} results are available",
    selectionMessage: "{0} items selected",
    emptySelectionMessage: "No selected item",
    emptySearchMessage: "No results found",
    fileChosenMessage: "{0} files",
    noFileChosenMessage: "No file chosen",
    emptyMessage: "No available options",
    aria: {
      trueLabel: "True",
      falseLabel: "False",
      nullLabel: "Not Selected",
      star: "1 star",
      stars: "{star} stars",
      selectAll: "All items selected",
      unselectAll: "All items unselected",
      close: "Close",
      previous: "Previous",
      next: "Next",
      navigation: "Navigation",
      scrollTop: "Scroll Top",
      moveTop: "Move Top",
      moveUp: "Move Up",
      moveDown: "Move Down",
      moveBottom: "Move Bottom",
      moveToTarget: "Move to Target",
      moveToSource: "Move to Source",
      moveAllToTarget: "Move All to Target",
      moveAllToSource: "Move All to Source",
      pageLabel: "Page {page}",
      firstPageLabel: "First Page",
      lastPageLabel: "Last Page",
      nextPageLabel: "Next Page",
      prevPageLabel: "Previous Page",
      rowsPerPageLabel: "Rows per page",
      jumpToPageDropdownLabel: "Jump to Page Dropdown",
      jumpToPageInputLabel: "Jump to Page Input",
      selectRow: "Row Selected",
      unselectRow: "Row Unselected",
      expandRow: "Row Expanded",
      collapseRow: "Row Collapsed",
      showFilterMenu: "Show Filter Menu",
      hideFilterMenu: "Hide Filter Menu",
      filterOperator: "Filter Operator",
      filterConstraint: "Filter Constraint",
      editRow: "Row Edit",
      saveEdit: "Save Edit",
      cancelEdit: "Cancel Edit",
      listView: "List View",
      gridView: "Grid View",
      slide: "Slide",
      slideNumber: "{slideNumber}",
      zoomImage: "Zoom Image",
      zoomIn: "Zoom In",
      zoomOut: "Zoom Out",
      rotateRight: "Rotate Right",
      rotateLeft: "Rotate Left",
      listLabel: "Option List"
    }
  },
  filterMatchModeOptions: {
    text: [i.STARTS_WITH, i.CONTAINS, i.NOT_CONTAINS, i.ENDS_WITH, i.EQUALS, i.NOT_EQUALS],
    numeric: [i.EQUALS, i.NOT_EQUALS, i.LESS_THAN, i.LESS_THAN_OR_EQUAL_TO, i.GREATER_THAN, i.GREATER_THAN_OR_EQUAL_TO],
    date: [i.DATE_IS, i.DATE_IS_NOT, i.DATE_BEFORE, i.DATE_AFTER]
  },
  zIndex: {
    modal: 1100,
    overlay: 1e3,
    menu: 1e3,
    tooltip: 1100
  },
  theme: void 0,
  unstyled: !1,
  pt: void 0,
  ptOptions: {
    mergeSections: !0,
    mergeProps: !1
  },
  csp: {
    nonce: void 0
  }
}, ne = Symbol();
function ie(e, t) {
  var o = {
    config: G(t)
  };
  return e.config.globalProperties.$primevue = o, e.provide(ne, o), ae(), se(e, o), o;
}
var f = [];
function ae() {
  Y.clear(), f.forEach(function(e) {
    return e?.();
  }), f = [];
}
function se(e, t) {
  var o = Q(!1), r = function() {
    var c;
    if (((c = t.config) === null || c === void 0 ? void 0 : c.theme) !== "none" && !E.isStyleNameLoaded("common")) {
      var A, p, h = ((A = d.getCommonTheme) === null || A === void 0 ? void 0 : A.call(d)) || {}, M = h.primitive, N = h.semantic, P = h.global, J = h.style, y = {
        nonce: (p = t.config) === null || p === void 0 || (p = p.csp) === null || p === void 0 ? void 0 : p.nonce
      };
      d.load(M?.css, b({
        name: "primitive-variables"
      }, y)), d.load(N?.css, b({
        name: "semantic-variables"
      }, y)), d.load(P?.css, b({
        name: "global-variables"
      }, y)), d.loadStyle(b({
        name: "global-style"
      }, y), J), E.setLoadedStyleName("common");
    }
  };
  Y.on("theme:change", function(s) {
    o.value || (e.config.globalProperties.$primevue.config.theme = s, o.value = !0);
  });
  var n = g(t.config, function(s, c) {
    v.emit("config:change", {
      newValue: s,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !0
  }), u = g(function() {
    return t.config.ripple;
  }, function(s, c) {
    v.emit("config:ripple:change", {
      newValue: s,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !0
  }), l = g(function() {
    return t.config.theme;
  }, function(s, c) {
    o.value || E.setTheme(s), t.config.unstyled || r(), o.value = !1, v.emit("config:theme:change", {
      newValue: s,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !1
  }), a = g(function() {
    return t.config.unstyled;
  }, function(s, c) {
    !s && t.config.theme && r(), v.emit("config:unstyled:change", {
      newValue: s,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !0
  });
  f.push(n), f.push(u), f.push(l), f.push(a);
}
var le = {
  install: function(t, o) {
    var r = X(re, o);
    ie(t, r);
  }
};
const ce = "data-wippy-overlay-layer";
function U() {
  return typeof window < "u" && typeof window.document < "u";
}
function q() {
  return U() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function ue() {
  return q() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const pe = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let de = 0;
const S = /* @__PURE__ */ new WeakMap();
function F(e, t) {
  const o = e.style;
  o.setProperty("position", "fixed", "important"), o.setProperty("inset", "auto", "important"), o.setProperty("margin", "0", "important"), o.setProperty("position-anchor", t), o.setProperty("position-area", "bottom span-right"), o.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), o.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), o.setProperty("max-width", "stretch", "important");
}
function fe(e, t) {
  if (!pe.test(e.className))
    return;
  const o = e.style.cssText;
  F(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = o;
    return;
  }
  if (!S.has(e)) {
    const r = new MutationObserver(() => {
      const n = e.style;
      (n.top !== "auto" || n.left !== "auto" || n.margin !== "0px" || n.getPropertyPriority("top") !== "important" || n.getPropertyPriority("left") !== "important" || n.getPropertyPriority("margin") !== "important" || n.getPropertyPriority("min-width") !== "important" || n.maxWidth !== "stretch" || n.getPropertyPriority("max-width") !== "important") && F(e, t);
    });
    r.observe(e, { attributes: !0, attributeFilter: ["style"] }), S.set(e, r);
  }
}
function C(e) {
  const t = S.get(e);
  t && (t.disconnect(), S.delete(e));
}
function me(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function L(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const T = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new WeakMap();
let H = !1, O = !1;
const k = ["w-theme-dark", "w-theme-light"], w = "data-wippy-theme-root", R = /* @__PURE__ */ new WeakMap();
function he(e) {
  const t = [];
  let o = e ? e.parentNode : null;
  for (; o && o.nodeType === 1; )
    t.push(o), o = o.parentNode;
  return t;
}
function ye(e, t, o) {
  const r = [...he(t), o.host], n = () => {
    let l;
    for (const a of r) {
      if (k.some((s) => a.classList.contains(s))) {
        l = a;
        break;
      }
      if (a.hasAttribute(w))
        break;
    }
    for (const a of k)
      e.classList.toggle(a, !!(l && l.classList.contains(a)));
    l ? e.setAttribute(w, "") : e.removeAttribute(w);
  };
  n();
  const u = new MutationObserver(n);
  for (const l of r)
    u.observe(l, { attributes: !0, attributeFilter: ["class", w] });
  R.set(e, u);
}
function z(e) {
  R.get(e)?.disconnect(), R.delete(e);
}
function ve() {
  O = !1;
  for (const e of T) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && C(t);
      T.delete(e), x.get(e)?.disconnect(), z(e);
      continue;
    }
    e.childElementCount > 0 && L(e);
  }
}
function W() {
  O || (O = !0, requestAnimationFrame(ve));
}
function ge(e) {
  const t = document.createElement("div");
  t.setAttribute(ce, "");
  const o = q();
  if (t.style.cssText = o ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", o && t.setAttribute("popover", "manual"), e.appendChild(t), o) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  L(t);
  const r = new MutationObserver((n) => {
    const u = t.__wippyAnchorName;
    for (const l of n) {
      if (u)
        for (const a of Array.from(l.addedNodes))
          a instanceof HTMLElement && fe(a, u);
      for (const a of Array.from(l.removedNodes))
        a instanceof HTMLElement && C(a);
    }
    t.isConnected && t.childElementCount > 0 && L(t);
  });
  return r.observe(t, { childList: !0 }), x.set(t, r), T.add(t), H || (H = !0, window.addEventListener("scroll", W, { capture: !0, passive: !0 }), window.addEventListener("resize", W, { passive: !0 })), t;
}
function j(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = ge(e.hostRoot), ye(e.layer, e.$el, e.hostRoot), ue())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++de}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function B(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && C(t);
    T.delete(e.layer), x.get(e.layer)?.disconnect(), z(e.layer), e.layer.remove(), e.layer = null;
  }
}
let I = !1;
function be() {
  if (I)
    return;
  I = !0;
  const e = V;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    U() && (this.hostRoot = me(this.$el), this.mounted = !0, this.hostRoot && (this.inline || j(this), this.$watch("inline", (t) => {
      t ? B(this) : j(this);
    })));
  }, e.render = function() {
    return this.inline ? D(this.$slots, "default", { key: 0 }) : this.mounted ? Z(K, { key: 1, to: this.resolvedTarget || document.body }, [
      D(this.$slots, "default")
    ]) : $("", !0);
  }, e.unmounted = function() {
    B(this);
  };
}
const Ae = {
  install: (e) => {
    be(), e.use(le, { theme: "none" });
  }
};
export {
  Ae as PrimeVuePlugin,
  Ae as default,
  be as patchOverlayPortal
};
//# sourceMappingURL=primevue-plugin-D0qtZP7l.js.map
