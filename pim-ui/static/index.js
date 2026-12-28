import ra from "primevue/config";
import aa from "primevue/contextmenu";
import oa from "primevue/menu";
import ia from "primevue/portal";
import { renderSlot as Ot, createCommentVNode as T, h as na, Teleport as sa, ref as y, inject as Qt, onMounted as pt, onUnmounted as ot, watch as me, createApp as la, reactive as ca, defineComponent as Me, openBlock as s, createElementBlock as u, createElementVNode as b, normalizeClass as ke, createVNode as k, unref as c, toDisplayString as z, createTextVNode as W, createBlock as L, createSlots as Vr, withCtx as U, computed as F, Fragment as j, renderList as Q, withDirectives as Tr, vShow as Ar, resolveDynamicComponent as ye, withModifiers as Or, onBeforeUnmount as pa, resolveComponent as da, mergeProps as qe, onScopeDispose as ua } from "vue";
import { addCollection as ma, Icon as J } from "@iconify/vue";
import { config as nr, addIcons as fa, on as Nt, applyThemeMode as wt, host as jt, hostCss as va, loadCss as ha, api as rt, loadByTagName as ga, define as xa } from "@wippy-fe/proxy";
import { getActivePinia as ba, createPinia as ya, setActivePinia as ka } from "pinia";
import je from "primevue/inputtext";
import q from "primevue/button";
import wa from "primevue/drawer";
import _a from "primevue/dialog";
import at from "primevue/tag";
import Ut from "primevue/checkbox";
import dt from "primevue/select";
import Ca from "primevue/message";
import Sa from "primevue/tabs";
import $a from "primevue/tablist";
import Ea from "primevue/tab";
import za from "primevue/selectbutton";
import Va from "primevue/autocomplete";
import sr from "primevue/textarea";
import Ta from "primevue/toggleswitch";
import Aa from "primevue/fileupload";
import Oa from "primevue/multiselect";
const Ia = "data-wippy-overlay-layer";
function Ir() {
  return typeof window < "u" && typeof window.document < "u";
}
function Pr() {
  return Ir() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function Pa() {
  return Pr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const Ra = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let La = 0;
const It = /* @__PURE__ */ new WeakMap();
function lr(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function Na(e, t) {
  if (!Ra.test(e.className))
    return;
  const r = e.style.cssText;
  lr(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!It.has(e)) {
    const a = new MutationObserver(() => {
      const n = e.style;
      (n.top !== "auto" || n.left !== "auto" || n.margin !== "0px" || n.getPropertyPriority("top") !== "important" || n.getPropertyPriority("left") !== "important" || n.getPropertyPriority("margin") !== "important" || n.getPropertyPriority("min-width") !== "important" || n.maxWidth !== "stretch" || n.getPropertyPriority("max-width") !== "important") && lr(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), It.set(e, a);
  }
}
function Xt(e) {
  const t = It.get(e);
  t && (t.disconnect(), It.delete(e));
}
function ja(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function Dt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const Pt = /* @__PURE__ */ new Set(), Zt = /* @__PURE__ */ new WeakMap();
let cr = !1, Ht = !1;
const pr = ["w-theme-dark", "w-theme-light"], _t = "data-wippy-theme-root", qt = /* @__PURE__ */ new WeakMap();
function Ua(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function Ma(e, t, r) {
  const a = [...Ua(t), r.host], n = () => {
    let d;
    for (const v of a) {
      if (pr.some((x) => v.classList.contains(x))) {
        d = v;
        break;
      }
      if (v.hasAttribute(_t))
        break;
    }
    for (const v of pr)
      e.classList.toggle(v, !!(d && d.classList.contains(v)));
    d ? e.setAttribute(_t, "") : e.removeAttribute(_t);
  };
  n();
  const p = new MutationObserver(n);
  for (const d of a)
    p.observe(d, { attributes: !0, attributeFilter: ["class", _t] });
  qt.set(e, p);
}
function Rr(e) {
  qt.get(e)?.disconnect(), qt.delete(e);
}
function Ba() {
  Ht = !1;
  for (const e of Pt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && Xt(t);
      Pt.delete(e), Zt.get(e)?.disconnect(), Rr(e);
      continue;
    }
    e.childElementCount > 0 && Dt(e);
  }
}
function dr() {
  Ht || (Ht = !0, requestAnimationFrame(Ba));
}
function Fa(e) {
  const t = document.createElement("div");
  t.setAttribute(Ia, "");
  const r = Pr();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  Dt(t);
  const a = new MutationObserver((n) => {
    const p = t.__wippyAnchorName;
    for (const d of n) {
      if (p)
        for (const v of Array.from(d.addedNodes))
          v instanceof HTMLElement && Na(v, p);
      for (const v of Array.from(d.removedNodes))
        v instanceof HTMLElement && Xt(v);
    }
    t.isConnected && t.childElementCount > 0 && Dt(t);
  });
  return a.observe(t, { childList: !0 }), Zt.set(t, a), Pt.add(t), cr || (cr = !0, window.addEventListener("scroll", dr, { capture: !0, passive: !0 }), window.addEventListener("resize", dr, { passive: !0 })), t;
}
function ur(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = Fa(e.hostRoot), Ma(e.layer, e.$el, e.hostRoot), Pa())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++La}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function mr(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && Xt(t);
    Pt.delete(e.layer), Zt.get(e.layer)?.disconnect(), Rr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let fr = !1;
function Da() {
  if (fr)
    return;
  const e = oa;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), n = !(this.target && r.includes(this.target));
      this.overlayVisible && a && n ? this.hide() : !this.popup && a && n && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, fr = !0);
}
let vr = !1;
function Ha() {
  if (vr)
    return;
  const e = aa;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), n = this.visible ? !(this.target && r.includes(this.target)) : !0;
      a && n && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, vr = !0);
}
let hr = !1;
function qa() {
  if (hr)
    return;
  hr = !0;
  const e = ia;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    Ir() && (this.hostRoot = ja(this.$el), this.mounted = !0, this.hostRoot && (this.inline || ur(this), this.$watch("inline", (t) => {
      t ? mr(this) : ur(this);
    })));
  }, e.render = function() {
    return this.inline ? Ot(this.$slots, "default", { key: 0 }) : this.mounted ? na(sa, { key: 1, to: this.resolvedTarget || document.body }, [
      Ot(this.$slots, "default")
    ]) : T("", !0);
  }, e.unmounted = function() {
    mr(this);
  };
}
const Wa = {
  install: (e) => {
    Da(), Ha(), qa(), e.use(ra, { theme: "none" });
  }
};
var Wt = "data-wippy-visible";
function gr(e) {
  const t = e.getAttribute(Wt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var Ja = Object.defineProperty, Lr = (e) => {
  throw TypeError(e);
}, Ka = (e, t, r) => t in e ? Ja(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, re = (e, t, r) => Ka(e, typeof t != "symbol" ? t + "" : t, r), Nr = (e, t, r) => t.has(e) || Lr("Cannot " + r), Ya = (e, t, r) => (Nr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Ga = (e, t, r) => t.has(e) ? Lr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Qa = (e, t, r, a) => (Nr(e, t, "write to private field"), t.set(e, r), r), Xa = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], Za = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function xr(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function eo(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [a, n] of Object.entries(r)) {
        if ((a === "@light" || a === "@dark") && n && typeof n == "object") {
          for (const [d, v] of Object.entries(n)) {
            const x = typeof v == "string" ? xr(d) : null;
            x && t.add(x);
          }
          continue;
        }
        const p = typeof n == "string" ? xr(a) : null;
        p && t.add(p);
      }
  return [...t].sort();
}
function to(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${Za} {
${t}
}`;
}
function ro(e, t) {
  const r = to(t);
  r && jr(e, r, "@wippy-fe/css-variables-bridge");
}
function ao(e, t) {
  const a = (t ?? Xa).map(async (n) => {
    const p = va[n];
    if (!p)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${n}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await ha(p);
    } catch (d) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${n}" (${p}):`, d), null;
    }
  });
  return Promise.all(a).then((n) => {
    for (const p of n) {
      if (!p)
        continue;
      const d = document.createElement("style");
      d.textContent = p, d.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(d);
    }
  });
}
function oo(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function jr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const n = new CSSStyleSheet();
    n.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, n];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function io(e, t) {
  jr(e, t, "@wippy-fe/custom-css");
}
function Ur(e) {
  return e.__wippyHost ?? null;
}
function no(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function so(e, t, r) {
  switch (r.type) {
    case "string":
      return { value: t };
    case "number": {
      const a = Number.parseFloat(t);
      return Number.isNaN(a) ? { value: void 0, error: `Invalid ${e}: expected a number` } : { value: a };
    }
    case "integer": {
      const a = Number.parseInt(t, 10);
      return Number.isNaN(a) ? { value: void 0, error: `Invalid ${e}: expected an integer` } : { value: a };
    }
    case "boolean":
      return { value: t !== "false" };
    case "array":
    case "object":
      try {
        const a = JSON.parse(t);
        return r.type === "array" && !Array.isArray(a) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: a };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function Mt(e, t) {
  const r = {}, a = [];
  for (const [n, p] of Object.entries(t.properties)) {
    const d = e.getAttribute(n), v = no(n);
    if (d === null) {
      p.default !== void 0 && (r[v] = p.default);
      continue;
    }
    const x = so(n, d, p);
    x.error ? a.push(x.error) : r[v] = x.value;
  }
  return { props: r, errors: a };
}
var lo = class {
  constructor(e, t) {
    re(this, "_props"), re(this, "_errors"), re(this, "_content"), re(this, "_hostVisibility"), re(this, "_propsListeners", /* @__PURE__ */ new Set()), re(this, "_contentListeners", /* @__PURE__ */ new Set()), re(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), re(this, "_disposed", !1), re(this, "_emitToDom"), re(this, "props"), re(this, "events"), re(this, "content"), re(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(a, n) {
        return r._subscribeProps(a, n);
      }
    }, this.events = {
      emit(a, n) {
        r._disposed || r._emitToDom(a, n);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(a, n) {
        return r._subscribeContent(a, n);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(a, n) {
        return r._subscribeHostVisibility(a, n);
      }
    };
  }
  /** @internal */
  notifyProps(e, t) {
    if (!this._disposed) {
      this._props = e, this._errors = t;
      for (const r of this._propsListeners)
        r(e, t);
    }
  }
  /** @internal */
  notifyContent(e) {
    if (!this._disposed) {
      this._content = e;
      for (const t of this._contentListeners)
        t(e);
    }
  }
  /** @internal */
  notifyHostVisibility(e, t) {
    if (!(this._disposed || e === t)) {
      this._hostVisibility = e;
      for (const r of this._hostVisibilityListeners)
        r(e, t);
    }
  }
  /** @internal */
  dispose() {
    this._disposed || (this._disposed = !0, this._propsListeners.clear(), this._contentListeners.clear(), this._hostVisibilityListeners.clear());
  }
  _subscribeProps(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._propsListeners.add(e), t?.immediate && e(this._props, this._errors);
    const r = () => {
      this._propsListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
  _subscribeContent(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(e), t?.immediate && e(this._content);
    const r = () => {
      this._contentListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
  _subscribeHostVisibility(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(e), t?.immediate && e(this._hostVisibility, this._hostVisibility);
    const r = () => {
      this._hostVisibilityListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
}, zt, co = class extends HTMLElement {
  constructor() {
    super(), re(this, "_internals"), re(this, "_contentObserver", null), re(this, "_initialized", !1), re(this, "_container", null), Ga(this, zt, null), re(this, "_attachment", 0), re(this, "_reactive", null), re(this, "_lastProps", null), re(this, "_lastErrors", []), re(this, "_lastContent", null), re(this, "_themeUnsub", null), re(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = gr(this);
  }
  /**
   * Override to provide the component's configuration.
   * Must be static because `observedAttributes` reads it before construction.
   *
   * Specify the generic to get typed `validateProps`:
   * ```ts
   * static get wippyConfig(): WippyElementConfig<MyProps> { ... }
   * ```
   */
  static get wippyConfig() {
    return { propsSchema: { properties: {} } };
  }
  /**
   * Derived from the props schema + any `extraObservedAttributes`.
   */
  static get observedAttributes() {
    const e = this.wippyConfig, t = Object.keys(e.propsSchema.properties), r = e.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...t, ...r, Wt])];
  }
  /**
   * Host-owned logical activity. `null` means no host manages this element.
   * It is not CSS visibility or viewport intersection.
   */
  get hostVisible() {
    return this._hostVisible;
  }
  /**
   * Panel-scoped `host` wrapper attached by the managed-layout shell's
   * content resolvers (`ComponentResolver` / `WebComponentPackageLoader`).
   *
   * Inside a managed-layout panel, this is a wrapper around the universal
   * `host` API where context-aware calls (`layout.broadcast / send / on`)
   * are routed through the panel-bound bus — so `sourcePanelId` is
   * attributed correctly without postMessage indirection. Layout
   * mutations and other host methods pass through unchanged.
   *
   * `null` outside a managed-layout context (compat shell, chat sidebar,
   * standalone playground). Subclass code that needs a host in those
   * cases can fall back to `import { host } from '@wippy-fe/proxy'`.
   */
  get host() {
    return Ur(this);
  }
  /**
   * Emit a CustomEvent that bubbles and crosses shadow DOM boundaries.
   */
  emitEvent(e, t) {
    this.dispatchEvent(new CustomEvent(e, {
      bubbles: !0,
      composed: !0,
      detail: t
    }));
  }
  /**
   * Opt-in reactive adapter — framework-agnostic. Subscribe to prop
   * changes, content changes, or emit typed events from a non-Vue
   * consumer without re-rolling reactivity.
   *
   * ```ts
   * class MyEl extends WippyElement<{ count: number }, { tick: { n: number } }> {
   *   protected onMount() {
   *     const ctrl = new AbortController()
   *     this.reactive.props.subscribe(({ count }) => {
   *       this.shadowRoot!.querySelector('.n')!.textContent = String(count)
   *     }, { signal: ctrl.signal, immediate: true })
   *   }
   *   tick(n: number) { this.reactive.events.emit('tick', { n }) }
   * }
   * ```
   *
   * Allocation cost is zero unless this getter is touched. Disposed on
   * `disconnectedCallback`; a fresh adapter is allocated on the next
   * access after reconnect.
   */
  get reactive() {
    if (!this._reactive) {
      const e = this.constructor.wippyConfig, t = !!e.contentTemplate;
      let r, a;
      if (this._lastProps !== null)
        r = this._lastProps, a = this._lastErrors;
      else {
        const p = Mt(this, e.propsSchema);
        e.validateProps && p.errors.push(...e.validateProps(p.props)), r = p.props, a = p.errors, this._lastProps = r, this._lastErrors = a;
      }
      const n = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = n), this._reactive = new lo(
        { props: r, errors: a, content: n, hasContent: t, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    const e = ++this._attachment;
    this._internals.states.add("loading");
    try {
      const t = this.constructor.wippyConfig, r = this._initialized, a = Ya(this, zt) ?? Qa(this, zt, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let n;
      if (this._container)
        n = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && oo(a, t.inlineCss);
        try {
          const O = nr?.theming, S = eo(
            O?.global?.cssVariables,
            O?.children?.cssVariables
          );
          ro(a, S);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const O = nr?.theming, S = [O?.global?.customCSS, O?.children?.customCSS].filter(Boolean).join(`
`);
            S && io(a, S);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && ao(a, t.hostCssKeys), n = document.createElement("div"), n.setAttribute("data-wippy-theme-root", "");
        const _ = t.containerClasses ?? [];
        _.length > 0 && n.classList.add(..._), a.appendChild(n), this._container = n, fa(ma);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Nt("@theme", (_) => this._applyTheme(_)));
      const { props: p, errors: d } = Mt(this, t.propsSchema);
      t.validateProps && d.push(...t.validateProps(p));
      const v = p;
      this._lastProps = v, this._lastErrors = d;
      let x = null;
      if (t.contentTemplate && (x = this._extractContent(t.contentTemplate), this._lastContent = x, this._contentObserver = new MutationObserver(() => {
        const _ = this._extractContent(t.contentTemplate);
        this._lastContent = _, this._reactive?.notifyContent(_), this.onContentChanged(_);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(a, n, v, d, x, r), e !== this._attachment)
        return;
      this._internals.states.delete("loading"), this._internals.states.add("ready"), r || (this._initialized = !0), this.onReady(), e === this._attachment && this.emitEvent("load");
    } catch (t) {
      if (e !== this._attachment || (this.onError(t), e !== this._attachment))
        return;
      this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
        message: t instanceof Error ? t.message : String(t),
        error: t
      });
    }
  }
  /**
   * Applies a forced theme mode to this host element AND the shadow container.
   * The container class drives in-shadow selectors (Tailwind `dark:` utilities,
   * `.w-theme-dark &`); the host-element class drives `:host(.w-theme-*)`
   * selectors. On `@theme` broadcasts the resolved `mode` is passed in directly
   * (don't re-read `getThemeMode()` — the proxy's config-vs-emit order isn't a
   * contract); on the initial connect it defaults to the host's current mode.
   * No-op for an older proxy without `getThemeMode` — `applyThemeMode` clamps
   * `undefined` to 'auto'.
   */
  _applyTheme(e = jt.getThemeMode?.()) {
    wt(e, this), this._container && wt(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), wt("auto", this), this._container && wt("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === Wt) {
      const v = this._hostVisible, x = gr(this);
      if (x === v)
        return;
      this._hostVisible = x, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(x, v), this.onHostVisibilityChanged(x, v));
      return;
    }
    const a = this.constructor.wippyConfig, { props: n, errors: p } = Mt(this, a.propsSchema);
    a.validateProps && p.push(...a.validateProps(n));
    const d = n;
    this._lastProps = d, this._lastErrors = p, this._reactive?.notifyProps(d, p), this.onPropsChanged(d, p);
  }
  // ── Hooks ──────────────────────────────────────────────────
  /** Called right after shadow DOM is attached, before CSS or container. */
  onInit(e) {
  }
  /** Called after internals state is set to ready, before the `load` event. */
  onReady() {
  }
  /** Called when connectedCallback throws. Default logs to console. */
  onError(e) {
    console.error(`${this.constructor.name} initialization failed:`, e);
  }
  /** Called when observed attributes change. Override to update framework state. */
  onPropsChanged(e, t) {
  }
  /**
   * Called when the host changes logical activity. `null` means unmanaged.
   * This does not imply a DOM remount or a CSS/viewport visibility change.
   */
  onHostVisibilityChanged(e, t) {
  }
  /**
   * Extract text from a child `<template data-type="...">` element.
   *
   * A template keeps its children in one of two places. Parsed HTML (page
   * markup, `innerHTML`) puts them in `template.content`, a DocumentFragment.
   * DOM APIs add them as the template element's own child nodes and leave
   * `template.content` empty: that is how a Vue SFC sets
   * `<template data-type="...">{{ text }}</template>`. The content fragment is
   * read first, then the element's own children. Only text is returned, never
   * markup, in both cases.
   */
  _extractContent(e) {
    const t = this.querySelector(`template[data-type="${e}"]`);
    return t ? t.content.textContent?.trim() || t.textContent?.trim() || "" : null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(e) {
  }
};
zt = /* @__PURE__ */ new WeakMap();
function po(e) {
  return e.__wippyHostBus ?? null;
}
function uo(e) {
  return e.dataset.wippyPanelId ?? null;
}
var mo = Object.defineProperty, fo = (e, t, r) => t in e ? mo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Ne = (e, t, r) => fo(e, typeof t != "symbol" ? t + "" : t, r);
function br(e, t, r) {
  const a = e.createElement("div"), n = r ? t.failed : t.loading;
  a.dataset.lazyState = r ? "failed" : "loading", a.setAttribute("role", r ? "alert" : "status"), a.setAttribute("aria-label", n), a.style.cssText = "display:grid;place-items:center;text-align:center;";
  const p = t.surface === "page";
  if (a.style.cssText += p ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !p && t.iconOnly ? "⚠" : n, !p && t.iconOnly && (a.title = n);
  else {
    const d = e.createElement("style");
    d.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const v = e.createElement("span");
    v.dataset.wippySpinner = "", v.setAttribute("aria-hidden", "true"), v.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", v.style.fontSize = p ? "2rem" : "1em", a.append(d, v);
  }
  return a;
}
var Mr = /* @__PURE__ */ Symbol("wippy:emit"), Br = /* @__PURE__ */ Symbol("wippy:props"), vo = /* @__PURE__ */ Symbol("wippy:props_error"), ho = /* @__PURE__ */ Symbol("wippy:content"), go = /* @__PURE__ */ Symbol("wippy:panel-id"), xo = /* @__PURE__ */ Symbol("wippy:layout-bus"), bo = /* @__PURE__ */ Symbol("wippy:host"), Fr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function yo() {
  const e = Qt(Br);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function ko() {
  const e = Qt(Mr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function wo() {
  const e = Qt(Fr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function er(e) {
  const t = wo();
  let r = !1, a = null, n = !1;
  function p() {
    if (a)
      return n = !0, a;
    let d;
    try {
      d = Promise.resolve(e());
    } catch (x) {
      d = Promise.reject(x);
    }
    const v = d.finally(() => {
      if (a === v && (a = null, r && n))
        return n = !1, p();
    });
    return a = v, v;
  }
  return pt(() => (r = !0, p())), ot(() => {
    r = !1, n = !1;
  }), me(t, (d, v) => {
    if (r && v === !1 && d === !0)
      return p();
  }), t;
}
var Ct = /* @__PURE__ */ new WeakMap();
function yr(e, t) {
  const r = Ct.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return Ct.set(e, a), a.catch(() => {
    Ct.get(e) === a && Ct.delete(e);
  }), a;
}
var _o = class extends co {
  constructor() {
    super(...arguments), Ne(this, "_vueApp", null), Ne(this, "_mountingApp", !1), Ne(this, "_mountState", "idle"), Ne(this, "_feedback", null), Ne(this, "_propsRef", y({})), Ne(this, "_errorsRef", y([])), Ne(this, "_contentRef", y(null)), Ne(this, "_hostVisibilityRef", y(null)), Ne(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  /** Prepare the implementation without creating a Vue or Pinia instance. */
  static async preloadImplementation() {
    const e = this.vueConfig;
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await yr(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, a, n, p) {
    const d = this.constructor, v = d.vueConfig, x = new AbortController();
    this._bridgeAbort = x;
    const _ = () => !x.signal.aborted && this._bridgeAbort === x;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = n ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const S of a)
      if (this.emitEvent("invalid", { message: S }), !_())
        return;
    this.reactive.props.subscribe((S, E) => {
      this._propsRef.value = S, this._errorsRef.value = [...E];
      for (const w of E)
        this.emitEvent("invalid", { message: w });
    }, { signal: x.signal }), this.reactive.content && this.reactive.content.subscribe((S) => {
      this._contentRef.value = S;
    }, { signal: x.signal }), this.reactive.hostVisibility.subscribe((S) => {
      this._hostVisibilityRef.value = S;
    }, { signal: x.signal });
    const O = (S) => {
      if (!_())
        return;
      const E = ba(), w = la(S.rootComponent);
      let C = !1, V = !1, I, A;
      this._mountingApp = !0;
      try {
        const P = ya();
        if (S.piniaPlugins)
          for (const Y of S.piniaPlugins)
            P.use(Y);
        w.use(P);
        for (const Y of S.plugins ?? [])
          w.use(Y);
        if (w.provide(Br, this._propsRef), w.provide(vo, this._errorsRef), w.provide(Mr, this.emitEvent.bind(this)), w.provide(ho, this._contentRef), w.provide(Fr, this._hostVisibilityRef), w.provide(go, uo(this)), w.provide(xo, po(this)), w.provide(bo, Ur(this)), S.providers?.(w, this), !_())
          return;
        if (A = w.config.errorHandler, v.mountLifecycle && (w.config.errorHandler = (Y, se, oe) => {
          V || (I = Y), V = !0, A?.(Y, se, oe);
        }), w.mount(t), C = !0, V)
          throw I;
        _() && (this._vueApp = w);
      } finally {
        v.mountLifecycle && C && (w.config.errorHandler = A);
        try {
          C && (V || !_()) && w.unmount();
        } finally {
          ka(E), this._mountingApp = !1;
        }
      }
      v.mountLifecycle && queueMicrotask(() => {
        _() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (v.rootComponent) {
      if (this._mountingApp && v.mountLifecycle) {
        queueMicrotask(() => {
          try {
            O(v);
          } catch (S) {
            _() && (this._mountState = "failed", this.emitEvent("error", { message: S instanceof Error ? S.message : String(S), error: S }));
          }
        });
        return;
      }
      try {
        O(v);
      } catch (S) {
        if (_())
          throw this._mountState = "failed", S;
      }
    } else if (v.lazyConfig) {
      const S = t.ownerDocument, E = v.lazyUi;
      E?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let w = !1, C, V;
      const I = () => {
        clearTimeout(C), clearTimeout(V), this._feedback?.remove(), this._feedback = null;
      };
      x.signal.addEventListener("abort", I, { once: !0 });
      const A = () => {
        if (!_() || w)
          return;
        const oe = E ? br(S, E, !1) : S.createElement("wippy-loading");
        oe.setAttribute("no-bg", ""), this._feedback = oe, t.appendChild(oe);
      }, P = (oe) => {
        if (!_())
          return;
        w = !0, I(), this._mountState = "failed";
        const ee = E?.failed ?? (oe instanceof Error ? oe.message : String(oe)), M = E ? br(S, E, !0) : S.createElement("wippy-error");
        E || (M.setAttribute("title", "Failed to load"), M.setAttribute("message", ee)), this._feedback = M, t.appendChild(M), this.emitEvent("error", E ? { message: ee, error: oe } : { message: ee });
      }, Y = E?.delay ?? (E?.surface === "compact" ? 200 : 0);
      Y > 0 ? C = setTimeout(A, Y) : A(), E && (V = setTimeout(() => P(new Error("The component did not load in time.")), E.timeout ?? 3e4)), (v.mountLifecycle ? yr(d, v.lazyConfig) : v.lazyConfig()).then((oe) => {
        !_() || w || (w = !0, I(), O(oe));
      }, (oe) => {
        w || P(oe);
      }).catch(P);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Ue extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function Vt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Dr(e, t, r) {
  return new Ue({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: Vt(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function gt(e, t) {
  if (e instanceof Ue) return e;
  if (Vt(e) && Vt(e.response) && Vt(e.response.data)) {
    const { data: r, status: a } = e.response;
    return Dr(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new Ue({ kind: "UNAVAILABLE" }, t);
}
async function tr(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw gt(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? Dr(r, t) : new Ue({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const Hr = "/api/v1/pim/catalogs", lt = /* @__PURE__ */ new Map(), ht = /* @__PURE__ */ new Map(), St = /* @__PURE__ */ new Map(), $t = /* @__PURE__ */ new Map();
function We(e, t, r) {
  return tr(() => rt.get(e, { params: r }), t);
}
function kr(e, t, r) {
  return tr(() => rt.post(e, t), r);
}
function Ve(e) {
  return `${Hr}/${encodeURIComponent(e)}`;
}
function wr(e, t) {
  return `${Ve(e)}/assets/${encodeURIComponent(t)}`;
}
function Bt(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  if (!(!t.startsWith("/") || t.startsWith("//") || /[\x00-\x1f\x7f]/.test(t)))
    return t;
}
function Co(e, t, r) {
  const a = Bt(r?.route) ?? Bt(r?.path) ?? Bt(r?.url);
  if (a) return a;
  const n = encodeURIComponent(e), p = typeof t == "string" ? t : "", d = typeof r?.thread_class == "string" ? r.thread_class : "";
  if (p === "kickside.pim.binding:catalog" || d === "pim.catalog") return `/pim/${n}`;
  if (p === "kickside.work.binding:board" || d === "work.board") return `/work-kanban/${n}`;
  if (p.startsWith("kickside.crm.") || d === "crm") return `/crm/${n}`;
  if (p.startsWith("kickside.knowledge.") || d === "knowledge") return `/knowledge/${n}`;
  if (p.startsWith("kickside.agents.")) return `/agents/${n}`;
  if (p.startsWith("kickside.automation.")) return `/automation/${n}`;
  if (p.startsWith("kickside.docscout.")) return `/docscout/${n}`;
  if (p.startsWith("kickside.research.")) return `/research/${n}`;
  if (p.startsWith("kickside.dashboards.")) return `/dashboards/${n}`;
  if (p.startsWith("kickside.channel.") || p.startsWith("kickside.dm.") || p.startsWith("kickside.sessions.")) return `/sessions/${n}`;
}
let _r;
function So() {
  const e = _r ?? rt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return _r = e, e;
}
const D = {
  administration: So,
  catalogSummary: (e) => We(`${Ve(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t, r) => We(Hr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {},
    ...r ? { ui_app: r } : {}
  }),
  schema: (e) => We(`${Ve(e)}/schema`, "schema"),
  schemaOptions: (e) => We(`${Ve(e)}/schema/options`, "schema options"),
  query: (e, t) => kr(`${Ve(e)}/query`, t, "query"),
  product: (e, t, r, a) => We(`${Ve(e)}/product`, "product", {
    ...t.id ? { id: t.id } : { sku: t.sku ?? "" },
    ...r ? { context: JSON.stringify(r) } : {},
    ...a ? { token: a } : {}
  }),
  apply: (e, t, r) => kr(`${Ve(e)}/apply`, {
    items: t,
    ...r ? { idempotency: { namespace: "pim-ui", key: r } } : {}
  }, "apply"),
  uploadAsset: async (e, t, r) => {
    const a = new FormData();
    a.append("file", t, t.name || "file"), r && a.append("attribute", r);
    const n = await tr(
      () => rt.post(`${Ve(e)}/assets`, a, { headers: { "Content-Type": "multipart/form-data" } }),
      "asset upload"
    ), p = {
      asset_id: n.asset_id,
      filename: n.filename,
      media_type: n.media_type,
      size: n.size
    };
    return ht.set(`${e}\0${n.asset_id}`, Promise.resolve(p)), n;
  },
  assetMeta: (e, t) => {
    const r = `${e}\0${t}`;
    let a = ht.get(r);
    return a || (a = We(wr(e, t), "asset", { meta: "true" }), ht.set(r, a), a.catch(() => {
      ht.get(r) === a && ht.delete(r);
    })), a;
  },
  assetBlob: async (e, t) => {
    try {
      const { data: r } = await rt.get(wr(e, t), { responseType: "blob" });
      if (r instanceof Blob) return r;
      throw new Ue({ kind: "INTERNAL", message: "asset: invalid binary response" }, "asset");
    } catch (r) {
      if (r instanceof Ue) throw r;
      const a = r?.response;
      if (a?.data instanceof Blob && a.data.type.includes("application/json"))
        try {
          const n = JSON.parse(await a.data.text());
          throw gt({ response: { data: n, status: a.status } }, "asset");
        } catch (n) {
          if (n instanceof Ue) throw n;
        }
      throw gt(r, "asset");
    }
  },
  componentMeta: (e) => {
    let t = St.get(e);
    return t || (t = (async () => {
      let r;
      try {
        r = (await rt.get(`/api/v1/components/${encodeURIComponent(e)}`)).data;
      } catch (d) {
        throw gt(d, "component");
      }
      if (r?.success !== !0) throw new Ue({ error: r?.error }, "component");
      const a = r.meta && typeof r.meta == "object" ? r.meta : void 0, n = typeof a?.title == "string" ? a.title.trim() : typeof a?.name == "string" ? a.name.trim() : "", p = typeof a?.icon == "string" && a.icon.trim() ? a.icon.trim() : void 0;
      return {
        component_id: r.component_id || e,
        title: n || void 0,
        icon: p,
        impl_id: typeof r.impl_id == "string" ? r.impl_id : void 0,
        route: Co(r.component_id || e, r.impl_id, a)
      };
    })(), St.set(e, t), t.catch(() => {
      St.get(e) === t && St.delete(e);
    })), t;
  },
  productMeta: (e, t) => {
    const r = `${e}\0${t}`;
    let a = $t.get(r);
    return a || (a = D.product(e, { id: t }).then((n) => {
      const p = n.values?.["core.name"]?.value, d = typeof p == "string" && p.trim() ? p.trim() : void 0;
      return { sku: n.product.sku, title: d };
    }), $t.set(r, a), a.catch(() => {
      $t.get(r) === a && $t.delete(r);
    })), a;
  },
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let n = lt.get(a);
    return n || (n = We(`${Ve(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), lt.set(a, n), n.catch(() => {
      lt.get(a) === n && lt.delete(a);
    })), n;
  },
  invalidateTerms: (e) => {
    for (const t of lt.keys()) JSON.parse(t)[0] === e && lt.delete(t);
  },
  history: (e, t) => We(`${Ve(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await rt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw gt(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Ue({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, Jt = ca({ view: { name: "catalogs" } }), Tt = [];
function $o(e) {
  const t = { navigate: e };
  return Tt.push(t), () => {
    const r = Tt.indexOf(t);
    r >= 0 && Tt.splice(r, 1);
  };
}
function Eo(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function qr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function Te(e) {
  Jt.view = e, Tt.at(-1)?.navigate(Eo(e));
}
function Kt(e) {
  const t = e.detail?.route;
  typeof t == "string" && Te(qr(t));
}
function Yt(e, t = "overview") {
  jt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function Wr() {
  const e = y(!1);
  return D.administration().then((t) => {
    e.value = t;
  }), e;
}
const zo = ["role"], Vo = { class: "kx-empty-title" }, To = {
  key: 0,
  class: "kx-empty-sub"
}, bt = /* @__PURE__ */ Me({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, r) => (s(), u("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      b("div", {
        class: ke(["kx-empty-ico", e.tone])
      }, [
        k(c(J), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      b("div", Vo, z(e.title), 1),
      e.hint || t.$slots.hint ? (s(), u("p", To, [
        Ot(t.$slots, "hint", {}, () => [
          W(z(e.hint), 1)
        ])
      ])) : T("", !0),
      e.cta ? (s(), L(c(q), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, Vr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: U(({ class: a }) => [
            k(c(J), {
              icon: e.ctaIcon,
              class: ke(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : T("", !0)
    ], 8, zo));
  }
});
function ut() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const Ao = { class: "kx-head" }, Oo = { class: "kx-head-icon" }, Io = { class: "kx-head-actions" }, Po = { class: "muted small" }, Ro = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Lo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, No = {
  key: 3,
  class: "pim-entity-grid"
}, jo = { class: "pim-card-heading" }, Uo = { class: "pim-card-icon" }, Mo = ["title"], Bo = ["title"], Fo = ["title"], Do = {
  key: 4,
  class: "pim-more"
}, Ho = /* @__PURE__ */ Me({
  __name: "Catalogs",
  setup(e) {
    const t = Wr(), r = y(""), a = y([]), n = y({}), p = y(!0), d = y(""), v = y(), x = ut(), _ = F(() => a.value.filter((I) => I.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function O(I, A, P = A + "s") {
      return `${I.toLocaleString()} ${I === 1 ? A : P}`;
    }
    function S(I) {
      const A = n.value[I.catalog_id];
      if (A && "error" in A) return "Counts unavailable: " + A.error;
      const P = I.product_count ?? A?.products;
      return [
        P === void 0 ? "" : O(P, "product"),
        A ? O(A.attributes, "field") : "",
        A ? O(A.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function E(I) {
      try {
        const [A, P] = await Promise.all([
          D.schema(I.catalog_id),
          I.product_count === void 0 ? D.query(I.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [I.catalog_id, { attributes: Object.keys(A.attributes).length, families: Object.keys(A.families).filter((Y) => Y !== "generic").length, products: I.product_count ?? P?.total }];
      } catch (A) {
        return [I.catalog_id, { error: A instanceof Error ? A.message : "the catalog could not be read" }];
      }
    }
    function w(I) {
      return typeof I.ui_app != "string" || I.ui_app.trim() === "";
    }
    async function C(I) {
      const A = x();
      p.value = !0, d.value = "";
      try {
        const P = [];
        let Y = I, se;
        for (; ; ) {
          const ee = await D.listCatalogs(Y);
          if (!A()) return;
          if (P.push(...ee.catalogs.filter(w)), se = ee.after != null && ee.after !== Y ? ee.after : void 0, P.length > 0 || se == null) break;
          Y = se;
        }
        const oe = await Promise.all(P.map(E));
        if (!A()) return;
        a.value = I == null ? P : [...a.value, ...P], v.value = se, n.value = { ...I == null ? {} : n.value, ...Object.fromEntries(oe) };
      } catch (P) {
        A() && (d.value = P instanceof Error ? P.message : "Could not load catalogs.");
      } finally {
        A() && (p.value = !1);
      }
    }
    const V = Nt("component.meta.changed", () => {
      C();
    });
    return er(C), ot(() => {
      V(), x();
    }), (I, A) => (s(), u(j, null, [
      b("header", Ao, [
        b("div", Oo, [
          k(c(J), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        A[3] || (A[3] = b("div", { class: "kx-head-text" }, [
          b("h1", { class: "kx-title" }, "Products"),
          b("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        b("div", Io, [
          b("span", Po, z(O(a.value.length, "catalog")), 1),
          k(c(je), {
            modelValue: r.value,
            "onUpdate:modelValue": A[0] || (A[0] = (P) => r.value = P),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      p.value && !a.value.length ? (s(), u("div", Ro, "Loading…")) : d.value ? (s(), u("div", Lo, [
        W(z(d.value) + " ", 1),
        k(c(q), {
          type: "button",
          onClick: A[1] || (A[1] = (P) => C()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            A[4] || (A[4] = W(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (s(), L(bt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (s(), u("div", No, [
        (s(!0), u(j, null, Q(_.value, (P) => (s(), u("article", {
          key: P.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          k(c(q), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (P.title || "Untitled catalog"),
            onClick: (Y) => c(Te)({ name: "catalog", id: P.catalog_id })
          }, {
            default: U(() => [
              b("span", jo, [
                b("span", Uo, [
                  k(c(J), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                b("span", {
                  class: "kx-card-name pim-one-line",
                  title: P.title
                }, z(P.title || "Untitled catalog"), 9, Mo)
              ]),
              P.description ? (s(), u("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: P.description
              }, z(P.description), 9, Bo)) : T("", !0),
              b("span", {
                class: "pim-card-meta pim-one-line",
                title: S(P)
              }, z(S(P) || "Counting…"), 9, Fo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          P.access.admin && c(t) ? (s(), L(c(q), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (P.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (Y) => c(Yt)(P.catalog_id)
          }, {
            default: U(() => [
              k(c(J), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : T("", !0)
        ]))), 128)),
        _.value.length ? T("", !0) : (s(), L(bt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      v.value != null ? (s(), u("div", Do, [
        k(c(q), {
          type: "button",
          disabled: p.value,
          onClick: A[2] || (A[2] = (P) => C(v.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            A[5] || (A[5] = W(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : T("", !0)
    ], 64));
  }
}), rr = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function qo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const a = r.indexOf(".");
    a > 0 && t.add(r.slice(0, a));
  }
  return t;
}
function Wo(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function Jr(e) {
  const t = qo(e), r = e.plugins.filter((n) => n.active && !n.problem).flatMap((n) => n.placements ?? []).filter((n) => e.access[n.access] === !0).filter((n) => !n.aspects?.length || n.aspects.some((p) => t.has(p))).sort(Wo), a = rr();
  for (const n of r)
    switch (n.slot) {
      case "panel":
        a.panels.push(n);
        break;
      case "column":
        a.columns.push(n);
        break;
      case "action":
        a.actions.push(n);
        break;
      case "editor":
        n.type_ref && !(n.type_ref in a.editors) && (a.editors[n.type_ref] = n.tag);
        break;
      case "link":
        if (n.kind && (n.target === "picker" || n.target === "detail")) {
          const p = a.links[n.kind] ??= {};
          p[n.target] ??= n.tag;
        }
        break;
    }
  return a;
}
function Jo(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const Ft = /* @__PURE__ */ new Map();
function kt(e) {
  let t = Ft.get(e);
  return t || (t = Promise.resolve().then(() => ga(e)).then(() => !0, () => (Ft.delete(e), !1)), Ft.set(e, t)), t;
}
const Ko = { class: "pim-stack tight" }, Yo = ["schema", "config"], Go = {
  key: 1,
  class: "muted small",
  role: "status"
}, Qo = /* @__PURE__ */ Me({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, n = y("pending");
    async function p() {
      n.value = "pending", n.value = await kt("wc-schema-form") ? "ready" : "failed";
    }
    pt(p);
    function d(v) {
      const x = v.detail;
      x && typeof x == "object" && !Array.isArray(x) && a("update:modelValue", x);
    }
    return (v, x) => (s(), u("div", Ko, [
      n.value === "ready" ? (s(), u("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: d
      }, null, 40, Yo)) : n.value === "pending" ? (s(), u("span", Go, "Filters are loading.")) : (s(), L(c(Ca), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: U(() => [
          x[2] || (x[2] = W("Filters could not be loaded. ", -1)),
          k(c(q), {
            type: "button",
            onClick: p,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: U(() => [...x[1] || (x[1] = [
              W("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      k(c(q), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: x[0] || (x[0] = (_) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: U(() => [
          k(c(J), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          x[3] || (x[3] = W(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
}), Xo = /* @__PURE__ */ new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif"
]);
function Cr(e) {
  return e ? Xo.has(e.split(";")[0].trim().toLowerCase()) : !1;
}
function Sr(e) {
  return !Number.isFinite(e) || e < 0 ? "" : e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
function Kr(e) {
  return e ? e.title && e.title !== e.sku ? `${e.sku} · ${e.title}` : e.sku : "";
}
function Yr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function Zo(e, t) {
  if (!e) return "";
  if (!t) return Yr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function ar(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function yt(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, n = t.padStart(a + 1, "0");
  return r + n.slice(0, n.length - a) + "." + n.slice(n.length - a);
}
function $r(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function Gt(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function ei(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, a = t?.type.endsWith(":money") ?? !1;
  if (!a && r === void 0) return yt(e);
  const n = Math.max(0, -e.e), p = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !n ? {} : { maximumFractionDigits: Math.max(r ?? 0, n) } }, d = Number(yt(e)), v = Gt(t);
  return v ? /^[A-Za-z]{3}$/.test(v) ? new Intl.NumberFormat(void 0, { style: "currency", currency: v, ...p }).format(d) : new Intl.NumberFormat(void 0, p).format(d) + " " + v : new Intl.NumberFormat(void 0, { ...p, useGrouping: a }).format(d);
}
const ti = { active: "Active", draft: "Draft", archived: "Archived" };
function ct(e) {
  return ti[e] ?? ae(e);
}
function Gr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function ae(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
const ri = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/;
function Er(e, t, r) {
  if ((t?.form === "int" || t?.form === "dec") && typeof r == "string" && !ri.test(r)) return "Enter a number.";
  const a = e.message ?? e.code ?? "The catalog did not accept this value.", n = e.attribute && a.startsWith(e.attribute + ": ") ? a.slice(e.attribute.length + 2) : a;
  return n[0].toUpperCase() + n.slice(1);
}
function or(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function Rt(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function ai(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, a = Object.keys(t);
  return typeof r == "string" && a.includes(r) ? [r, ...a.filter((n) => n !== r)] : a;
}
function oi(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Qr(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e.declaration.aspects ?? []) {
    t.set(a.namespace, t.size);
    for (const n of a.attributes ?? []) t.set(a.namespace + "." + n.code, t.size);
  }
  const r = (a) => t.get(a) ?? Number.MAX_SAFE_INTEGER;
  return (a, n) => r(a) - r(n) || a.localeCompare(n);
}
function ii(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((a) => t.includes(a))).map((r) => r.id);
}
function At(e) {
  return e.type.endsWith(":date");
}
function xt(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function Lt(e, t, r, a) {
  if (e == null) return "";
  const n = (d) => !!d && typeof d == "object" && "ref" in d && Array.isArray(d.ref) && d.ref[0] === "asset";
  if (Array.isArray(e) && e.length > 0 && e.every(n)) {
    const d = e.map((v) => a?.assets?.[v.ref[1]]?.filename).filter((v) => !!v);
    return d.length === e.length ? d.join(", ") : d.length > 0 ? `${d.join(", ")} (+${e.length - d.length})` : e.length === 1 ? "1 file" : `${e.length} files`;
  }
  const p = (d) => {
    if (d == null) return "";
    if (typeof d == "object" && "ref" in d) {
      const v = d, [x, _] = v.ref;
      if (x === "term") {
        const O = or(v), S = _.slice(0, _.indexOf(":")), E = t?.[S]?.find((w) => w.code === O);
        return E ? Xr(E) : O;
      }
      return x === "asset" ? a?.assets?.[_]?.filename || "1 file" : x === "product" ? Kr(a?.products?.[_]) || "Linked product" : x === "component" ? a?.components?.[_]?.title || "Linked component" : "Linked " + ae(x).toLocaleLowerCase();
    }
    if (typeof d == "object" && "v" in d) {
      const v = d;
      return yt(v.v) + " " + v.u;
    }
    return typeof d == "object" && "m" in d ? ei(d, r) : typeof d == "boolean" ? d ? "Yes" : "No" : typeof d == "object" ? JSON.stringify(d) : r?.form === "time" ? Zo(String(d), At(r)) : ar(String(d), "Linked record");
  };
  return Array.isArray(e) ? e.map(p).join(", ") : p(e);
}
function Xr(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function ni(e, t, r, a, n) {
  const p = Lt(t, n, a), d = Lt(r, n, a);
  return !d && p ? `${e} cleared (was ${p})` : p ? `${e}: ${p} → ${d}` : `${e} set to ${d}`;
}
const si = { class: "kx-head pim-head" }, li = { class: "kx-head-icon" }, ci = { class: "kx-head-text" }, pi = ["title"], di = ["title"], ui = { class: "kx-head-actions" }, mi = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, fi = { class: "pim-toolbar-end" }, vi = { class: "pim-column-group" }, hi = { class: "pim-column-option" }, gi = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, xi = { class: "small muted" }, bi = {
  key: 0,
  class: "pim-selection"
}, yi = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ki = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, wi = {
  key: 3,
  class: "pim-table"
}, _i = {
  key: 4,
  class: "pim-table"
}, Ci = { class: "pim-grid" }, Si = {
  key: 0,
  class: "pim-select-col"
}, $i = ["aria-sort"], Ei = {
  key: 1,
  class: "num"
}, zi = {
  key: 0,
  class: "pim-select-col"
}, Vi = ["title"], Ti = ["title"], Ai = {
  key: 1,
  class: "num muted"
}, Oi = { class: "pim-table-foot" }, Ii = ["title"], Pi = { class: "row pim-foot-pages" }, Ri = { class: "pim-stack tight" }, Li = { class: "pim-stack tight" }, Ni = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ji = { class: "pim-dialog-actions" }, Et = "version", Ui = /* @__PURE__ */ Me({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = Wr();
    function a(l, i, o = i + "s") {
      return l + " " + (l === 1 ? i : o);
    }
    const n = F(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((l) => l !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), p = y([]), d = y(), v = F(() => d.value === void 0 ? p.value.length + " on this page" : a(d.value, "product") + " · " + p.value.length + " on this page"), x = y(!0), _ = y(""), O = y(""), S = y(""), E = y(""), w = y(!1), C = y(!1), V = y(""), I = y(""), A = y(!1), P = y([]), Y = y(), se = y(), oe = y(0), ee = y([]), M = y([]), pe = y([]), we = y({}), fe = ut(), Je = F(() => p.value.map((l) => l.product_id)), B = F(() => t.slots.actions.filter((l) => l.target === "selection")), _e = F(() => pe.value.filter((l) => t.schema.declaration.scopes?.includes(l.id)));
    function it(l) {
      return { type: "object", properties: Object.fromEntries(Object.entries(l.filters).flatMap(([i, o]) => o.ops.map((h) => [i + "." + h, {
        title: ae(i) + " " + h,
        ...h === "in" ? { type: "array", items: { type: o.type === "integer" ? "integer" : "string" } } : { type: o.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function Ae() {
      return _e.value.flatMap((l) => {
        const i = {};
        for (const [o, h] of Object.entries(we.value[l.id] ?? {})) {
          if (h === void 0 || h === "") continue;
          const [R, H] = o.split("."), ie = l.filters[R];
          if (!ie || !ie.ops.includes(H)) throw new Error("Unsupported scope filter: " + o);
          const G = H === "in" ? h : [h];
          if (!Array.isArray(G) || !G.length || G.some((ze) => ie.type === "integer" ? !Number.isSafeInteger(ze) : typeof ze != "string")) throw new Error("Invalid scope filter: " + o);
          (i[R] ??= {})[H] = h;
        }
        return Object.keys(i).length ? [{ id: l.id, where: i }] : [];
      });
    }
    function Be(l, i) {
      we.value = { ...we.value, [l]: i }, he();
    }
    function he() {
      Y.value = void 0, se.value = void 0, ee.value = [], Re();
    }
    function Oe() {
      Y.value = se.value, ee.value = [], Re();
    }
    function Ce(l, i) {
      ee.value = i ? [...ee.value, l] : ee.value.filter((o) => o !== l);
    }
    const Ie = y(!1), K = F(() => Object.keys(t.schema.families).filter((l) => l !== "generic").sort()), Se = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], Ke = `pim.columns.${t.catalogId}`, Ye = F(() => Object.keys(t.schema.attributes).sort(Qr(t.schema))), Ge = F(() => {
      const l = /* @__PURE__ */ new Map();
      for (const i of Ye.value) {
        const o = i.slice(0, i.indexOf("."));
        l.set(o, [...l.get(o) ?? [], i]);
      }
      return [...l.entries()].map(([i, o]) => ({ aspect: i, codes: o }));
    });
    function mt() {
      const l = new Set((t.schema.declaration.aspects ?? []).flatMap((i) => (i.attributes ?? []).map((o) => i.namespace + "." + o.code)));
      return Ye.value.filter((i) => l.has(i) && t.schema.attributes[i].index !== "none").slice(0, 4);
    }
    function de() {
      try {
        const l = localStorage.getItem(Ke), i = l ? JSON.parse(l) : null;
        return Array.isArray(i) ? i.filter((o) => typeof o == "string" && (o === Et || o in t.schema.attributes)) : null;
      } catch {
        return null;
      }
    }
    const ge = de(), te = y(ge?.filter((l) => l !== Et) ?? mt()), xe = y(!!ge?.includes(Et)), be = y(!1), ue = y({}), ne = y({ assets: {}, products: {}, components: {} });
    function Fe(l, i) {
      const o = te.value.filter((h) => h !== l);
      i && o.push(l), te.value = Ye.value.filter((h) => o.includes(h)).slice(0, 12), Z.value && !te.value.includes(Z.value.field) && (Z.value = void 0), Qe(), he();
    }
    function ve(l) {
      xe.value = l, Qe();
    }
    function Qe() {
      try {
        localStorage.setItem(Ke, JSON.stringify([...te.value, ...xe.value ? [Et] : []]));
      } catch {
      }
    }
    const $e = F(() => Object.fromEntries(t.schema.dimensions.map((l) => [l.name, l.members[0]])));
    function le(l) {
      const i = t.schema.attributes[l];
      if (!i || i.cardinality !== "one" || !["key", "number"].includes(i.index)) return !1;
      if (!i.scope.length) return !0;
      const o = t.schema.dimensions.filter((h) => i.scope.includes(h.name)).map((h) => h.name + "=" + $e.value[h.name]).join(";");
      return i.index_contexts.includes(o);
    }
    const Z = y();
    function Pe(l) {
      Z.value = Z.value?.field !== l ? { field: l, dir: "asc" } : Z.value.dir === "asc" ? { field: l, dir: "desc" } : void 0, he();
    }
    function Ee(l) {
      const i = t.schema.attributes[l].scope;
      return i.length ? { ctx: Object.fromEntries(i.map((o) => [o, $e.value[o]])) } : {};
    }
    function Xe(l, i) {
      return Lt(l.values?.[i], ue.value, t.schema.attributes[i], ne.value);
    }
    async function De(l, i) {
      const o = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
      for (const X of l)
        for (const m of te.value) {
          const f = t.schema.attributes[m];
          if (!(!f || f.form !== "ref"))
            for (const $ of xt(f, X.values?.[m])) {
              if (!$ || typeof $ != "object" || !("ref" in $)) continue;
              const [g, N] = $.ref;
              g === "asset" && !ne.value.assets?.[N] ? o.add(N) : g === "product" && !ne.value.products?.[N] ? h.add(N) : g === "component" && !ne.value.components?.[N] && R.add(N);
            }
        }
      if (!o.size && !h.size && !R.size) return;
      const [H, ie, G] = await Promise.all([
        typeof D.assetMeta == "function" ? Promise.all([...o].map(async (X) => {
          try {
            return [X, await D.assetMeta(t.catalogId, X)];
          } catch {
            return null;
          }
        })) : Promise.resolve([]),
        typeof D.productMeta == "function" ? Promise.all([...h].map(async (X) => {
          try {
            return [X, await D.productMeta(t.catalogId, X)];
          } catch {
            return null;
          }
        })) : Promise.resolve([]),
        typeof D.componentMeta == "function" ? Promise.all([...R].map(async (X) => {
          try {
            return [X, await D.componentMeta(X)];
          } catch {
            return null;
          }
        })) : Promise.resolve([])
      ]);
      if (!i()) return;
      const ze = { ...ne.value.assets ?? {} };
      for (const X of H) X && (ze[X[0]] = X[1]);
      const tt = { ...ne.value.products ?? {} };
      for (const X of ie) X && (tt[X[0]] = X[1]);
      const nt = { ...ne.value.components ?? {} };
      for (const X of G) X && (nt[X[0]] = X[1]);
      ne.value = { assets: ze, products: tt, components: nt };
    }
    async function ft() {
      const l = /* @__PURE__ */ new Set();
      for (const o of te.value) {
        const h = t.schema.attributes[o]?.vocabulary;
        h && l.add(h);
      }
      const i = await Promise.all([...l].filter((o) => !ue.value[o]).map(async (o) => [o, (await D.termsPage(t.catalogId, o)).terms]));
      i.length && (ue.value = { ...ue.value, ...Object.fromEntries(i) });
    }
    async function Re() {
      const l = fe();
      x.value = !0, _.value = "";
      try {
        const i = { limit: 100, count: !0, columns: te.value, context: $e.value, ...Y.value == null ? {} : { after: Y.value } };
        O.value.trim() && (i.text = O.value.trim()), S.value && (i.family = S.value), E.value && (i.status = E.value), Z.value && (i.sort = { ...Z.value, ...Ee(Z.value.field) });
        const o = Ae();
        o.length && (i.scopes = o);
        const h = !!(i.text || i.family || i.status || i.scopes || i.after), [R] = await Promise.all([D.query(t.catalogId, i), ft()]);
        if (!l()) return;
        p.value = R.items, Ie.value = h, se.value = R.after, oe.value++, d.value = R.total, De(R.items, l);
      } catch (i) {
        l() && (_.value = i instanceof Error ? i.message : "Could not load products.");
      } finally {
        l() && (x.value = !1);
      }
    }
    async function He() {
      const l = V.value.trim();
      if (l) {
        A.value = !0, _.value = "";
        try {
          const o = (await D.apply(t.catalogId, [{ product: { sku: l }, create: I.value ? { family: I.value } : {} }])).outcomes[0];
          if (o?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!o || o.outcome !== "created") throw new Error(o?.findings?.[0]?.message || `product ${o?.outcome ?? "not created"}`);
          C.value = !1, V.value = "", Te({ name: "product", id: t.catalogId, product: o.product_id });
        } catch (i) {
          _.value = i instanceof Error ? i.message : "Could not create the product.";
        } finally {
          A.value = !1;
        }
      }
    }
    const Ze = ut();
    async function vt() {
      const l = Ze(), i = async (R) => (await Promise.all(R.map(async (H) => await kt(H.tag) ? H.tag : null))).filter((H) => H !== null), [o, h] = await Promise.all([i(t.slots.columns), i(B.value)]);
      l() && (P.value = o, M.value = h);
    }
    let et;
    return me(O, () => {
      fe(), clearTimeout(et), et = setTimeout(he, 250);
    }), me([S, E], he), me(() => t.schema, (l, i) => {
      if (D.invalidateTerms(t.catalogId), ue.value = {}, !i || l.schema_generation === i.schema_generation) {
        Re();
        return;
      }
      Z.value && !le(Z.value.field) && (Z.value = void 0), he();
    }, { immediate: !0 }), me(() => t.schema.access.write, (l) => {
      l || (C.value = !1);
    }), pt(async () => {
      try {
        pe.value = (await D.schemaOptions(t.catalogId)).scopes;
      } catch (l) {
        _.value = l instanceof Error ? l.message : "Could not load scope filters.";
      }
    }), me(() => t.slots, () => {
      vt();
    }, { immediate: !0 }), ot(() => {
      clearTimeout(et), fe(), Ze();
    }), (l, i) => (s(), u(j, null, [
      b("header", si, [
        k(c(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: i[0] || (i[0] = (o) => c(Te)({ name: "catalogs" }))
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        b("div", li, [
          k(c(J), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        b("div", ci, [
          b("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, z(e.title || "Untitled catalog"), 9, pi),
          b("p", {
            class: "kx-head-sub",
            title: n.value
          }, z(n.value), 9, di)
        ]),
        b("div", ui, [
          k(c(je), {
            modelValue: O.value,
            "onUpdate:modelValue": i[1] || (i[1] = (o) => O.value = o),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          Ot(l.$slots, "default"),
          e.schema.access.write ? (s(), L(c(q), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: i[2] || (i[2] = (o) => C.value = !0)
          }, {
            default: U(() => [
              k(c(J), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              i[15] || (i[15] = W(" New product", -1))
            ]),
            _: 1
          })) : T("", !0)
        ])
      ]),
      b("div", mi, [
        k(c(dt), {
          modelValue: S.value,
          "onUpdate:modelValue": i[3] || (i[3] = (o) => S.value = o),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...K.value.map((o) => ({ value: o, label: c(ae)(o) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        k(c(dt), {
          modelValue: E.value,
          "onUpdate:modelValue": i[4] || (i[4] = (o) => E.value = o),
          "aria-label": "Status",
          placeholder: "Any status",
          options: Se,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        k(c(q), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": be.value,
          onClick: i[5] || (i[5] = (o) => be.value = !be.value)
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            i[16] || (i[16] = W(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        _e.value.length ? (s(), L(c(q), {
          key: 0,
          type: "button",
          "aria-expanded": w.value,
          "aria-controls": "scope-filters",
          onClick: i[6] || (i[6] = (o) => w.value = !w.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            i[17] || (i[17] = W(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : T("", !0),
        b("span", fi, [
          e.schema.access.admin && c(r) ? (s(), u(j, { key: 0 }, [
            k(c(q), {
              severity: "secondary",
              text: "",
              onClick: i[7] || (i[7] = (o) => c(Yt)(e.catalogId))
            }, {
              default: U(() => [
                k(c(J), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                i[18] || (i[18] = W(" Settings", -1))
              ]),
              _: 1
            }),
            k(c(q), {
              severity: "secondary",
              text: "",
              onClick: i[8] || (i[8] = (o) => c(Yt)(e.catalogId, "form-layout"))
            }, {
              default: U(() => [
                k(c(J), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                i[19] || (i[19] = W(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : T("", !0)
        ])
      ]),
      k(c(wa), {
        visible: be.value,
        "onUpdate:visible": i[10] || (i[10] = (o) => be.value = o),
        header: "Columns",
        position: "right"
      }, {
        default: U(() => [
          (s(!0), u(j, null, Q(Ge.value, (o) => (s(), u("section", {
            key: o.aspect,
            class: "pim-column-group"
          }, [
            b("h3", null, z(c(ae)(o.aspect)), 1),
            (s(!0), u(j, null, Q(o.codes, (h) => (s(), u("label", {
              key: h,
              class: "pim-column-option"
            }, [
              k(c(Ut), {
                binary: "",
                "model-value": te.value.includes(h),
                "onUpdate:modelValue": (R) => Fe(h, R)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              W(" " + z(c(ae)(h)), 1)
            ]))), 128))
          ]))), 128)),
          b("section", vi, [
            i[21] || (i[21] = b("h3", null, "Product", -1)),
            b("label", hi, [
              k(c(Ut), {
                binary: "",
                "model-value": xe.value,
                "onUpdate:modelValue": i[9] || (i[9] = (o) => ve(o))
              }, null, 8, ["model-value"]),
              i[20] || (i[20] = W(" Version", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      Tr(b("div", gi, [
        (s(!0), u(j, null, Q(_e.value, (o) => (s(), u("section", {
          key: o.id,
          class: "pim-table pim-scope-filters"
        }, [
          b("h2", xi, z(c(ar)(o.title, "Scope")) + " filters", 1),
          k(Qo, {
            schema: it(o),
            "model-value": we.value[o.id] ?? {},
            "onUpdate:modelValue": (h) => Be(o.id, h)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [Ar, w.value]
      ]),
      ee.value.length ? (s(), u("div", bi, [
        b("span", null, z(ee.value.length) + " selected", 1),
        (s(!0), u(j, null, Q(B.value.filter((o) => M.value.includes(o.tag)), (o) => (s(), L(ye(o.tag), {
          key: o.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(ee.value.filter((h) => Je.value.includes(h))),
          target: "selection",
          onDone: Re
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : T("", !0),
      _.value && !C.value ? (s(), u("div", yi, z(_.value), 1)) : T("", !0),
      x.value ? (s(), u("div", ki, "Loading…")) : p.value.length === 0 ? (s(), u("div", wi, [
        Ie.value ? (s(), L(bt, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (s(), L(bt, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (s(), u("div", _i, [
        b("table", Ci, [
          b("thead", null, [
            b("tr", null, [
              B.value.length ? (s(), u("th", Si, [...i[22] || (i[22] = [
                b("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : T("", !0),
              i[23] || (i[23] = b("th", null, "SKU", -1)),
              (s(!0), u(j, null, Q(te.value, (o) => (s(), u("th", {
                key: o,
                class: ke({ num: c($r)(e.schema.attributes[o]) }),
                "aria-sort": Z.value?.field === o ? Z.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                le(o) ? (s(), L(c(q), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(ae)(o),
                  onClick: (h) => Pe(o)
                }, {
                  default: U(() => [
                    b("span", null, z(c(ae)(o)), 1),
                    k(c(J), {
                      icon: Z.value?.field !== o ? "tabler:arrows-sort" : Z.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (s(), u(j, { key: 1 }, [
                  W(z(c(ae)(o)), 1)
                ], 64))
              ], 10, $i))), 128)),
              i[24] || (i[24] = b("th", null, "Family", -1)),
              i[25] || (i[25] = b("th", null, "Status", -1)),
              xe.value ? (s(), u("th", Ei, "Version")) : T("", !0),
              (s(!0), u(j, null, Q(e.slots.columns, (o) => (s(), u("th", {
                key: o.tag,
                class: "num"
              }, z(o.title), 1))), 128))
            ])
          ]),
          b("tbody", null, [
            (s(!0), u(j, null, Q(p.value, (o) => (s(), u("tr", {
              key: o.product_id
            }, [
              B.value.length ? (s(), u("td", zi, [
                k(c(Ut), {
                  "aria-label": "Select " + o.sku,
                  "model-value": ee.value.includes(o.product_id),
                  "onUpdate:modelValue": (h) => Ce(o.product_id, h),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : T("", !0),
              b("td", null, [
                k(c(q), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: o.sku,
                  title: o.sku,
                  onClick: (h) => c(Te)({ name: "product", id: e.catalogId, product: o.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (s(!0), u(j, null, Q(te.value, (h) => (s(), u("td", {
                key: h,
                class: ke({ muted: !Xe(o, h), num: c($r)(e.schema.attributes[h]) }),
                title: Xe(o, h)
              }, z(Xe(o, h) || "—"), 11, Vi))), 128)),
              b("td", {
                title: c(ae)(o.family)
              }, z(c(ae)(o.family)), 9, Ti),
              b("td", null, [
                k(c(at), {
                  class: "kx-tag-sm",
                  severity: c(Gr)(o.status)
                }, {
                  default: U(() => [
                    W(z(c(ct)(o.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              xe.value ? (s(), u("td", Ai, z(o.version), 1)) : T("", !0),
              (s(!0), u(j, null, Q(e.slots.columns, (h) => (s(), u("td", {
                key: h.tag,
                class: "num"
              }, [
                P.value.includes(h.tag) ? (s(), L(ye(h.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(Je.value),
                  "product-id": o.product_id,
                  revision: oe.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : T("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        b("div", Oi, [
          b("span", {
            class: "pim-foot-count",
            title: v.value
          }, z(v.value), 9, Ii),
          b("span", Pi, [
            k(c(q), {
              type: "button",
              disabled: x.value || Y.value === void 0,
              onClick: he,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: U(() => [
                k(c(J), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                i[26] || (i[26] = b("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            k(c(q), {
              type: "button",
              disabled: x.value || se.value == null,
              onClick: Oe,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: U(() => [
                i[27] || (i[27] = b("span", { class: "pim-foot-label" }, "Next page", -1)),
                k(c(J), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      k(c(_a), {
        visible: C.value,
        modal: "",
        draggable: !1,
        closable: !A.value,
        "close-on-escape": !A.value,
        header: "New product",
        class: "pim-dialog pim-dialog-open",
        "onUpdate:visible": i[14] || (i[14] = (o) => C.value = o)
      }, {
        default: U(() => [
          b("form", {
            class: "pim-stack",
            onSubmit: Or(He, ["prevent"])
          }, [
            b("label", Ri, [
              i[28] || (i[28] = b("span", { class: "small muted" }, "SKU", -1)),
              k(c(je), {
                modelValue: V.value,
                "onUpdate:modelValue": i[11] || (i[11] = (o) => V.value = o),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            b("label", Li, [
              i[29] || (i[29] = b("span", { class: "small muted" }, "Family", -1)),
              k(c(dt), {
                modelValue: I.value,
                "onUpdate:modelValue": i[12] || (i[12] = (o) => I.value = o),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...K.value.map((o) => ({ value: o, label: c(ae)(o) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            _.value ? (s(), u("div", Ni, z(_.value), 1)) : T("", !0),
            b("div", ji, [
              k(c(q), {
                type: "button",
                disabled: A.value,
                onClick: i[13] || (i[13] = (o) => C.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: U(() => [...i[30] || (i[30] = [
                  W("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              k(c(q), {
                type: "submit",
                disabled: A.value || !V.value.trim()
              }, {
                default: U(() => [...i[31] || (i[31] = [
                  W("Create", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible", "closable", "close-on-escape"])
    ], 64));
  }
}), Mi = { class: "kx-head" }, Bi = { class: "kx-head-icon" }, Fi = { class: "kx-head-text" }, Di = { class: "kx-title" }, Hi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, qi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Wi = /* @__PURE__ */ Me({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = y(null), a = y(rr()), n = y(""), p = y(""), d = y([]), v = ut(), x = F(() => a.value.actions.filter((E) => E.target === "catalog"));
    async function _(E) {
      const w = await Promise.all(x.value.map(async (C) => await kt(C.tag) ? C.tag : null));
      E() && (d.value = w.filter((C) => C !== null));
    }
    async function O() {
      const E = v();
      p.value = "";
      try {
        const [w, C] = await Promise.all([D.schema(t.catalogId), D.catalogSummary(t.catalogId)]);
        if (!E()) return;
        r.value = w, a.value = Jr(w), n.value = C.title || "Untitled catalog", _(E);
      } catch (w) {
        E() && (p.value = w instanceof Error ? w.message : "Could not load the catalog.");
      }
    }
    const S = Nt(`component.${t.catalogId}`, () => {
      O();
    });
    return er(O), ot(() => {
      S(), v();
    }), (E, w) => r.value ? (s(), L(Ui, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: n.value
    }, {
      default: U(() => [
        (s(!0), u(j, null, Q(x.value, (C) => (s(), u(j, {
          key: C.tag
        }, [
          d.value.includes(C.tag) ? (s(), L(ye(C.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: O,
            onNavigate: c(Kt)
          }, null, 40, ["catalog-id", "onNavigate"])) : T("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (s(), u(j, { key: 1 }, [
      b("header", Mi, [
        k(c(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: w[0] || (w[0] = (C) => c(Te)({ name: "catalogs" }))
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        b("div", Bi, [
          k(c(J), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        b("div", Fi, [
          b("h1", Di, z(n.value || "Catalog"), 1),
          w[1] || (w[1] = b("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      p.value ? (s(), u("div", Hi, [
        W(z(p.value) + " ", 1),
        k(c(q), {
          type: "button",
          onClick: O,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            w[2] || (w[2] = W(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (s(), u("div", qi, "Loading…"))
    ], 64));
  }
}), Ji = { class: "pim-stack tight" }, Ki = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, Yi = /* @__PURE__ */ Me({
  __name: "TermPicker",
  props: {
    catalogId: {},
    attribute: {},
    modelValue: {},
    disabled: { type: Boolean },
    revision: {},
    inputId: {},
    label: {},
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, n = y([]), p = y(), d = y(""), v = y(!1), x = ut(), _ = F(() => r.attribute.cardinality !== "one"), O = F(() => xt(r.attribute, r.modelValue).map((w) => typeof w == "string" ? w : or(w))), S = F(() => {
      const w = n.value.filter((V) => !V.retired || O.value.includes(V.code)).map((V) => ({ value: V.code, label: Xr(V) })), C = new Set(w.map((V) => V.value));
      return [...O.value.filter((V) => !C.has(V)).map((V) => ({ value: V, label: V })), ...w];
    });
    async function E(w) {
      const C = x();
      d.value = "", v.value = !0;
      try {
        const V = await D.termsPage(r.catalogId, r.attribute.vocabulary, w);
        if (!C()) return;
        n.value = w ? [...n.value, ...V.terms] : V.terms, p.value = V.next;
      } catch (V) {
        C() && (d.value = V instanceof Error ? V.message : "Could not load the choices.");
      } finally {
        C() && (v.value = !1);
      }
    }
    return me(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      E();
    }, { immediate: !0 }), ot(() => {
      x();
    }), (w, C) => (s(), u("div", Ji, [
      e.readonly ? (s(), u("p", {
        key: 0,
        class: ke(["pim-read", { muted: !O.value.length }])
      }, z(S.value.filter((V) => O.value.includes(V.value)).map((V) => V.label).join(", ") || "Not set"), 3)) : (s(), L(ye(_.value ? c(Oa) : c(dt)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": _.value ? O.value : O.value[0],
        options: S.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: _.value ? "chip" : void 0,
        placeholder: _.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: v.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": C[1] || (C[1] = (V) => a("update:modelValue", _.value ? V ?? [] : V ?? void 0))
      }, Vr({ _: 2 }, [
        p.value ? {
          name: "footer",
          fn: U(() => [
            k(c(q), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: v.value,
              onClick: C[0] || (C[0] = Or((V) => E(p.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      d.value ? (s(), u("div", Ki, z(d.value), 1)) : T("", !0)
    ]));
  }
});
function Gi(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((a) => [a, r[a] ?? "*"])));
}
function Qi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const Xi = {
  key: 1,
  class: "pim-stack"
}, Zi = {
  key: 3,
  class: "row"
}, en = {
  key: 4,
  class: "pim-money"
}, tn = {
  class: "pim-currency",
  "aria-hidden": "true"
}, rn = {
  key: 6,
  class: "pim-quantity"
}, an = {
  key: 9,
  class: "pim-assets"
}, on = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, nn = {
  key: 1,
  class: "pim-asset-list"
}, sn = ["src", "alt"], ln = { class: "pim-asset-meta" }, cn = { class: "pim-asset-name" }, pn = {
  key: 0,
  class: "muted small"
}, dn = {
  key: 2,
  class: "pim-read muted"
}, un = {
  key: 3,
  class: "pim-asset-upload"
}, mn = {
  key: 10,
  class: "pim-picker"
}, fn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, vn = {
  key: 1,
  class: "pim-chips"
}, hn = {
  key: 2,
  class: "pim-read muted"
}, gn = {
  key: 2,
  class: "pim-chips"
}, xn = { key: 2 }, bn = ["inert"], yn = {
  key: 0,
  class: "pim-chips"
}, kn = { key: 2 }, wn = ["value"], _n = {
  key: 2,
  class: "muted small"
}, Cn = ["id"], zr = 25 * 1024 * 1024, Sn = /* @__PURE__ */ Me({
  __name: "FieldControl",
  props: {
    catalogId: {},
    attributeCode: {},
    revision: {},
    attribute: {},
    modelValue: {},
    editorTag: {},
    linkTag: {},
    detailTag: {},
    context: {},
    inputId: {},
    label: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    problem: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: t }) {
    const r = e, a = t, n = y(!1);
    pt(async () => {
      Rt(r.attribute) === "component" && (n.value = await kt("wc-component-picker"));
    });
    function p(m) {
      const $ = m.detail?.thread_id;
      if (!$) {
        B(_.value ? K.value : void 0);
        return;
      }
      const g = { ref: ["component", $] };
      B(_.value ? [...K.value.filter((N) => N.ref[1] !== $), g] : g);
    }
    const d = F(() => r.attribute), v = F(() => Rt(d.value)), x = F(() => xt(d.value, r.modelValue).map((m) => typeof m == "string" ? m : or(m))), _ = F(() => d.value.cardinality !== "one"), O = F(() => r.readonly && !r.editorTag && d.value.form !== "ref"), S = F(() => {
      const m = r.modelValue;
      return Lt(m, void 0, d.value);
    }), E = F(() => r.inputId ?? "f-" + d.value.id), w = F(() => Array.isArray(r.modelValue) ? r.modelValue : []), C = y([]);
    let V = 0, I = null;
    me(() => r.modelValue, () => {
      C.value = I?.length === w.value.length ? I : w.value.map((m, f) => C.value[f] ?? V++), I = null;
    }, { immediate: !0 });
    function A(m, f) {
      const $ = [...w.value];
      $[m] = f, B($);
    }
    function P() {
      const m = d.value.form === "record" ? {} : d.value.form === "bool" ? !1 : d.value.form === "int" || d.value.form === "dec" ? 0 : "";
      I = [...C.value, V++], B([...w.value, m]);
    }
    const Y = /* @__PURE__ */ new Set();
    function se(m, f) {
      f ? Y.delete(m) : Y.add(m), a("validity", Y.size === 0);
    }
    function oe(m) {
      Y.delete(C.value[m]), a("validity", Y.size === 0), I = C.value.filter((f, $) => $ !== m), B(w.value.filter((f, $) => $ !== m));
    }
    const ee = y(""), M = F(() => ee.value || r.problem || ""), pe = F(() => M.value ? { "aria-invalid": !0, "aria-describedby": E.value + "-problem" } : {}), we = y("");
    let fe = "";
    me(() => r.modelValue, (m) => {
      const f = JSON.stringify(m ?? {}, null, 1);
      f !== fe && (fe = f, we.value = f, ee.value = "", d.value.form === "record" && !_.value && a("validity", !0));
    }, { immediate: !0 });
    function Je(m) {
      we.value = m;
      try {
        const f = Qi(m);
        fe = JSON.stringify(f, null, 1), ee.value = "", a("validity", !0), B(f);
      } catch (f) {
        ee.value = f instanceof Error ? f.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function B(m) {
      a("update:modelValue", m);
    }
    const _e = F(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), it = F(() => {
      const m = r.modelValue;
      return m == null ? "" : typeof m == "string" || typeof m == "number" ? String(m) : yt(m);
    }), Ae = F(() => ai(d.value)), Be = F(() => {
      const m = r.modelValue;
      if (m && typeof m == "object" && "v" in m) {
        const f = m;
        return { amount: yt(f.v), unit: f.u };
      }
      if (typeof m == "string") {
        const [f, $] = m.split(/\s+/);
        return { amount: f ?? "", unit: $ ?? Ae.value[0] ?? "" };
      }
      return { amount: "", unit: Ae.value[0] ?? "" };
    });
    function he(m, f) {
      B(m.trim() === "" ? void 0 : `${m.trim()} ${f}`);
    }
    const Oe = y(""), Ce = y([]), Ie = y(""), K = F(() => xt(d.value, r.modelValue).filter((m) => !!m && typeof m == "object" && "ref" in m)), Se = y({});
    async function Ke() {
      const m = typeof Oe.value == "string" ? Oe.value.trim() : "";
      if (!m) {
        Ce.value = [];
        return;
      }
      try {
        Ce.value = (await D.query(r.catalogId, { text: m, limit: 8 })).items;
      } catch (f) {
        Ie.value = f instanceof Error ? f.message : "Could not search products.";
      }
    }
    function Ye(m) {
      const f = m.values?.["core.name"], $ = typeof f == "string" && f.trim() ? f.trim() : void 0;
      Se.value[m.product_id] = { sku: m.sku, title: $ };
      const g = { ref: ["product", m.product_id] };
      B(_.value ? [...K.value.filter((N) => N.ref[1] !== m.product_id), g] : g), Oe.value = "", Ce.value = [];
    }
    function Ge(m) {
      const f = K.value.filter(($) => $.ref[1] !== m);
      B(_.value ? f : void 0);
    }
    function mt(m) {
      Te({ name: "product", id: r.catalogId, product: m });
    }
    async function de() {
      if (v.value === "product")
        for (const m of K.value) {
          const f = m.ref[1];
          if (!Se.value[f])
            try {
              const $ = await D.product(r.catalogId, { id: f }), g = $.values?.["core.name"]?.value, N = typeof g == "string" && g.trim() ? g.trim() : void 0;
              Se.value[f] = { sku: $.product.sku, title: N };
            } catch {
              Se.value[f] = { sku: "Linked product" };
            }
        }
    }
    pt(de), me(K, de);
    const ge = y({}), te = y({}), xe = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Map(), ue = y(null), ne = y(""), Fe = y(!1);
    let ve = !1;
    const Qe = F(() => {
      const m = d.value.config?.max_bytes;
      return typeof m == "number" && m > 0 ? Math.min(m, zr) : zr;
    }), $e = F(() => {
      const m = d.value.config?.media_types;
      return Array.isArray(m) && m.length ? m.filter((f) => typeof f == "string").join(",") : void 0;
    });
    function le(m, f) {
      return `${m}\0${f}`;
    }
    function Z(m) {
      return ge.value[le(r.catalogId, m)];
    }
    function Pe(m) {
      return te.value[le(r.catalogId, m)];
    }
    function Ee() {
      return v.value !== "asset" ? /* @__PURE__ */ new Set() : new Set(K.value.map((m) => le(r.catalogId, m.ref[1])));
    }
    function Xe(m) {
      const f = te.value[m];
      if (!f) return;
      const $ = { ...te.value };
      delete $[m], te.value = $, URL.revokeObjectURL(f);
    }
    function De() {
      const m = Ee();
      for (const f of Object.keys(te.value))
        m.has(f) || Xe(f);
    }
    async function ft(m, f) {
      if (typeof D.assetBlob != "function") return;
      const $ = le(m, f);
      if (!(te.value[$] || xe.has($))) {
        xe.add($);
        try {
          const g = await D.assetBlob(m, f);
          if (ve || !Ee().has($)) return;
          const N = URL.createObjectURL(g);
          if (ve || !Ee().has($)) {
            URL.revokeObjectURL(N);
            return;
          }
          const ce = te.value[$];
          te.value = { ...te.value, [$]: N }, ce && ce !== N && URL.revokeObjectURL(ce);
        } catch {
        } finally {
          xe.delete($);
        }
      }
    }
    async function Re(m, f) {
      const $ = le(m, f);
      let g = ge.value[$];
      if (!g && typeof D.assetMeta == "function")
        try {
          const N = await D.assetMeta(m, f);
          if (ve || !Ee().has($)) return;
          N && (g = N, ge.value = { ...ge.value, [$]: N });
        } catch {
        }
      ve || !Ee().has($) || Cr(g?.media_type) && await ft(m, f);
    }
    function He() {
      if (De(), v.value !== "asset") return;
      const m = r.catalogId;
      for (const f of K.value)
        Re(m, f.ref[1]);
    }
    me([() => r.catalogId, v, K], He, { immediate: !0 }), pa(() => {
      ve = !0;
      for (const m of Object.values(te.value)) URL.revokeObjectURL(m);
      te.value = {}, xe.clear();
      for (const [m, f] of be)
        clearTimeout(f), URL.revokeObjectURL(m);
      be.clear();
    });
    function Ze(m, f) {
      const $ = document.createElement("a");
      $.href = m, $.download = f, document.body.appendChild($), $.click(), $.remove();
    }
    async function vt(m) {
      if (ue.value === m) return;
      const f = r.catalogId, $ = le(f, m), g = ge.value[$]?.filename || "asset";
      ne.value = "";
      const N = te.value[$];
      if (N) {
        Ze(N, g);
        return;
      }
      if (typeof D.assetBlob == "function") {
        ue.value = m;
        try {
          const ce = await D.assetBlob(f, m);
          if (ve) return;
          const st = URL.createObjectURL(ce);
          Ze(st, g);
          const Le = setTimeout(() => {
            be.delete(st), URL.revokeObjectURL(st);
          }, 1e4);
          be.set(st, Le);
        } catch (ce) {
          ve || (ne.value = ce instanceof Error ? ce.message : "Could not download file.");
        } finally {
          ue.value === m && (ue.value = null);
        }
      }
    }
    async function et(m) {
      const f = m.files, $ = Array.isArray(f) ? f : f ? [f] : [];
      if (!$.length || typeof D.uploadAsset != "function") return;
      ne.value = "";
      const g = _.value ? $ : [$[0]];
      for (const N of g) {
        if (N.size <= 0) {
          ne.value = `${N.name || "File"} is empty.`;
          return;
        }
        if (N.size > Qe.value) {
          ne.value = `${N.name || "File"} exceeds the ${Sr(Qe.value)} limit.`;
          return;
        }
      }
      Fe.value = !0;
      try {
        let N = [...K.value];
        const ce = r.catalogId;
        for (const st of g) {
          const Le = await D.uploadAsset(ce, st, r.attributeCode), ea = le(ce, Le.asset_id);
          ge.value = {
            ...ge.value,
            [ea]: {
              asset_id: Le.asset_id,
              filename: Le.filename,
              media_type: Le.media_type,
              size: Le.size
            }
          };
          const ir = { ref: ["asset", Le.asset_id] };
          N = _.value ? [...N.filter((ta) => ta.ref[1] !== Le.asset_id), ir] : [ir];
        }
        B(_.value ? N : N[0]);
      } catch (N) {
        ne.value = N instanceof Error ? N.message : "Could not upload file.";
      } finally {
        Fe.value = !1;
      }
    }
    const l = y({});
    async function i() {
      if (!(v.value !== "component" || typeof D.componentMeta != "function"))
        for (const m of K.value) {
          const f = m.ref[1];
          if (!l.value[f])
            try {
              const $ = await D.componentMeta(f);
              $ && (l.value[f] = $);
            } catch {
            }
        }
    }
    pt(i), me(K, i);
    function o(m) {
      return l.value[m]?.title || "Linked component";
    }
    function h(m) {
      return l.value[m]?.icon;
    }
    function R(m) {
      return l.value[m]?.route;
    }
    function H(m) {
      const f = R(m);
      f && jt.navigate(f);
    }
    function ie(m) {
      const f = m.split(",").map((g) => g.trim()).filter(Boolean);
      if (!f.length) return B(void 0);
      const $ = f.map((g) => ({ ref: [v.value, g] }));
      B(_.value ? $ : $[0]);
    }
    const G = F(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, At(d.value) ? 10 : 16) : "");
    function ze(m) {
      if (!m) return B(void 0);
      B(At(d.value) ? m : m + ":00Z");
    }
    const tt = F(() => JSON.stringify(r.modelValue ?? null)), nt = F(() => JSON.stringify(r.attribute.config ?? {}));
    function X(m) {
      const f = m.detail;
      B(f && typeof f == "object" && "value" in f ? f.value : f);
    }
    return (m, f) => {
      const $ = da("FieldControl", !0);
      return s(), u(j, null, [
        O.value ? (s(), u("p", {
          key: 0,
          class: ke(["pim-read", { muted: !S.value }])
        }, z(S.value || "Not set"), 3)) : _.value && e.attribute.form !== "ref" && !e.editorTag ? (s(), u("div", Xi, [
          (s(!0), u(j, null, Q(w.value, (g, N) => (s(), u("div", {
            key: C.value[N],
            class: "row"
          }, [
            k($, {
              "catalog-id": e.catalogId,
              "attribute-code": e.attributeCode,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": E.value + "-" + N,
              revision: e.revision,
              "model-value": g,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (ce) => A(N, ce),
              onValidity: (ce) => se(C.value[N], ce)
            }, null, 8, ["catalog-id", "attribute-code", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            k(c(q), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (N + 1),
              onClick: (ce) => oe(N),
              severity: "secondary",
              outlined: ""
            }, {
              default: U(() => [
                k(c(J), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                f[12] || (f[12] = W(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          k(c(q), {
            type: "button",
            disabled: e.disabled,
            onClick: P,
            severity: "secondary",
            outlined: ""
          }, {
            default: U(() => [
              k(c(J), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              f[13] || (f[13] = W(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (s(), L(ye(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: tt.value,
          config: nt.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: X
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (s(), u("label", Zi, [
          k(c(Ta), {
            "input-id": E.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": f[0] || (f[0] = (g) => B(g))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          b("span", null, z(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(Gt)(e.attribute) ? (s(), u("div", en, [
          k(c(je), qe(pe.value, {
            id: E.value,
            type: "text",
            inputmode: "decimal",
            value: it.value,
            disabled: e.disabled,
            onInput: f[1] || (f[1] = (g) => B(g.target.value === "" ? void 0 : g.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          b("span", tn, z(c(Gt)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (s(), L(c(je), qe({ key: 5 }, pe.value, {
          id: E.value,
          type: "text",
          inputmode: "decimal",
          value: it.value,
          disabled: e.disabled,
          onInput: f[2] || (f[2] = (g) => B(g.target.value === "" ? void 0 : g.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (s(), u("div", rn, [
          k(c(je), qe(pe.value, {
            id: E.value,
            type: "text",
            inputmode: "decimal",
            value: Be.value.amount,
            disabled: e.disabled,
            onInput: f[3] || (f[3] = (g) => he(g.target.value, Be.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          k(c(dt), {
            "model-value": Be.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": f[4] || (f[4] = (g) => he(Be.value.amount, g)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...Ae.value.map((g) => ({ value: g, label: String(g) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (s(), L(c(je), qe({ key: 7 }, pe.value, {
          id: E.value,
          type: c(At)(e.attribute) ? "date" : "datetime-local",
          value: G.value,
          disabled: e.disabled,
          onInput: f[5] || (f[5] = (g) => ze(g.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && v.value === "term" ? (s(), L(Yi, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": E.value,
          label: e.label,
          "onUpdate:modelValue": B
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && v.value === "asset" ? (s(), u("div", an, [
          ne.value ? (s(), u("div", on, z(ne.value), 1)) : T("", !0),
          K.value.length ? (s(), u("div", nn, [
            (s(!0), u(j, null, Q(K.value, (g) => (s(), u("div", {
              key: g.ref[1],
              class: "pim-asset-item"
            }, [
              k(c(q), {
                unstyled: "",
                type: "button",
                class: "pim-asset-link kx-focus-outline",
                disabled: ue.value === g.ref[1],
                "aria-label": "Download " + (Z(g.ref[1])?.filename || "Attached file"),
                onClick: (N) => vt(g.ref[1])
              }, {
                default: U(() => [
                  c(Cr)(Z(g.ref[1])?.media_type) && Pe(g.ref[1]) ? (s(), u("img", {
                    key: 0,
                    class: "pim-asset-thumb",
                    src: Pe(g.ref[1]),
                    alt: Z(g.ref[1])?.filename || "Image preview"
                  }, null, 8, sn)) : (s(), L(c(J), {
                    key: 1,
                    icon: "tabler:file",
                    class: "pim-asset-icon",
                    "aria-hidden": "true"
                  })),
                  b("span", ln, [
                    b("span", cn, z(Z(g.ref[1])?.filename || "Attached file"), 1),
                    Z(g.ref[1])?.size != null ? (s(), u("span", pn, z(c(Sr)(Z(g.ref[1]).size)), 1)) : T("", !0)
                  ])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "onClick"]),
              !e.disabled && !e.readonly ? (s(), L(c(q), {
                key: 0,
                type: "button",
                "aria-label": "Remove " + (Z(g.ref[1])?.filename || "file"),
                onClick: (N) => Ge(g.ref[1]),
                size: "small",
                text: "",
                severity: "secondary"
              }, {
                default: U(() => [
                  k(c(J), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])) : T("", !0)
            ]))), 128))
          ])) : T("", !0),
          e.readonly && !K.value.length ? (s(), u("p", dn, "Not set")) : T("", !0),
          !e.disabled && !e.readonly && (_.value || !K.value.length) ? (s(), u("div", un, [
            k(c(Aa), {
              mode: "basic",
              "custom-upload": "",
              auto: "",
              accept: $e.value,
              multiple: _.value,
              disabled: e.disabled || Fe.value,
              "choose-label": Fe.value ? "Uploading…" : _.value ? "Upload files" : "Upload file",
              "choose-button-props": { severity: "secondary", outlined: !0, size: "small" },
              onUploader: et
            }, null, 8, ["accept", "multiple", "disabled", "choose-label"])
          ])) : T("", !0)
        ])) : e.attribute.form === "ref" && v.value === "product" ? (s(), u("div", mn, [
          Ie.value ? (s(), u("div", fn, z(Ie.value), 1)) : T("", !0),
          K.value.length ? (s(), u("div", vn, [
            (s(!0), u(j, null, Q(K.value, (g) => (s(), L(c(at), {
              key: g.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: U(() => [
                k(c(q), {
                  unstyled: "",
                  type: "button",
                  class: "pim-chip-link kx-focus-outline mono",
                  onClick: (N) => mt(g.ref[1])
                }, {
                  default: U(() => [
                    W(z(c(Kr)(Se.value[g.ref[1]]) || "…"), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"]),
                !e.disabled && !e.readonly ? (s(), L(c(q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (Se.value[g.ref[1]]?.sku ?? g.ref[1]),
                  onClick: (N) => Ge(g.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: U(() => [
                    k(c(J), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : T("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          e.readonly && !K.value.length ? (s(), u("p", hn, "Not set")) : T("", !0),
          !e.disabled && !e.readonly ? Tr((s(), L(c(Va), {
            key: 3,
            "input-id": E.value,
            modelValue: Oe.value,
            "onUpdate:modelValue": f[6] || (f[6] = (g) => Oe.value = g),
            suggestions: Ce.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Ke,
            onItemSelect: f[7] || (f[7] = (g) => Ye(g.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])), [
            [Ar, _.value || !K.value.length]
          ]) : T("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && v.value === "component" && !e.linkTag ? (s(), u("div", {
          key: 11,
          class: ke(["pim-read", { muted: !K.value.length }])
        }, [
          K.value.length ? e.detailTag ? (s(!0), u(j, { key: 1 }, Q(K.value, (g) => (s(), L(ye(e.detailTag), {
            key: g.ref[1],
            "catalog-id": e.catalogId,
            kind: v.value,
            target: g.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (s(), u("div", gn, [
            (s(!0), u(j, null, Q(K.value, (g) => (s(), L(c(at), {
              key: g.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: U(() => [
                h(g.ref[1]) ? (s(), L(c(J), {
                  key: 0,
                  icon: h(g.ref[1]),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : T("", !0),
                R(g.ref[1]) ? (s(), L(c(q), {
                  key: 1,
                  unstyled: "",
                  type: "button",
                  class: "pim-chip-link kx-focus-outline",
                  onClick: (N) => H(g.ref[1])
                }, {
                  default: U(() => [
                    W(z(o(g.ref[1])), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"])) : (s(), u("span", xn, z(o(g.ref[1])), 1))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : (s(), u(j, { key: 0 }, [
            W("Not set")
          ], 64))
        ], 2)) : e.readonly && e.attribute.form === "ref" && e.linkTag ? (s(), u("p", {
          key: 12,
          class: ke(["pim-read", { muted: !K.value.length }])
        }, [
          K.value.length ? e.detailTag ? (s(!0), u(j, { key: 1 }, Q(K.value, (g) => (s(), L(ye(e.detailTag), {
            key: g.ref[1],
            "catalog-id": e.catalogId,
            kind: v.value,
            target: g.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (s(), u(j, { key: 2 }, [
            W(z(S.value), 1)
          ], 64)) : (s(), u(j, { key: 0 }, [
            W("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && v.value === "component" && !e.linkTag ? (s(), u("div", {
          key: 13,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          K.value.length ? (s(), u("div", yn, [
            (s(!0), u(j, null, Q(K.value, (g) => (s(), L(c(at), {
              key: g.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: U(() => [
                h(g.ref[1]) ? (s(), L(c(J), {
                  key: 0,
                  icon: h(g.ref[1]),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : T("", !0),
                R(g.ref[1]) ? (s(), L(c(q), {
                  key: 1,
                  unstyled: "",
                  type: "button",
                  class: "pim-chip-link kx-focus-outline",
                  onClick: (N) => H(g.ref[1])
                }, {
                  default: U(() => [
                    W(z(o(g.ref[1])), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"])) : (s(), u("span", kn, z(o(g.ref[1])), 1)),
                e.disabled ? T("", !0) : (s(), L(c(q), {
                  key: 3,
                  type: "button",
                  "aria-label": l.value[g.ref[1]]?.title ? "Remove " + l.value[g.ref[1]].title : "Remove component",
                  onClick: (N) => Ge(g.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: U(() => [
                    k(c(J), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          n.value ? (s(), u("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: _.value ? "" : K.value[0]?.ref[1] ?? "" }),
            onChange: p
          }, null, 40, wn)) : (s(), u("span", _n, "Component picker is loading."))
        ], 8, bn)) : e.attribute.form === "ref" && e.linkTag ? (s(), L(ye(e.linkTag), {
          key: 14,
          "catalog-id": e.catalogId,
          kind: v.value,
          value: tt.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: X
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (s(), L(c(je), qe({ key: 15 }, pe.value, {
          id: E.value,
          value: x.value.join(", "),
          disabled: e.disabled,
          placeholder: v.value + " id",
          onInput: f[8] || (f[8] = (g) => ie(g.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (s(), L(c(sr), qe({ key: 16 }, pe.value, {
          id: E.value,
          rows: "3",
          value: we.value,
          disabled: e.disabled,
          onInput: f[9] || (f[9] = (g) => Je(g.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && _e.value.length > 80 ? (s(), L(c(sr), qe({ key: 17 }, pe.value, {
          id: E.value,
          rows: "3",
          value: _e.value,
          disabled: e.disabled,
          onInput: f[10] || (f[10] = (g) => B(g.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (s(), L(c(je), qe({ key: 18 }, pe.value, {
          id: E.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: _e.value,
          disabled: e.disabled,
          onInput: f[11] || (f[11] = (g) => B(g.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        M.value ? (s(), u("span", {
          key: 19,
          id: E.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, z(M.value), 9, Cn)) : T("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (s(!0), u(j, { key: 20 }, Q(c(xt)(e.attribute, e.modelValue), (g) => (s(), L(ye(e.detailTag), {
          key: g.ref[1],
          "catalog-id": e.catalogId,
          kind: v.value,
          target: g.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : T("", !0)
      ], 64);
    };
  }
});
function $n(e, t, r) {
  if (r) return e.length - 1;
  let a = 0;
  return e.forEach((n, p) => {
    n <= t && (a = p);
  }), a;
}
function En(e, t) {
  const r = y(""), a = y(!1);
  let n = !1, p = null;
  const d = () => Array.from(e.value?.querySelectorAll("[data-aspect]") ?? []);
  function v() {
    if (!p || n) return;
    const C = d();
    if (!C.length) return;
    const V = p.getBoundingClientRect().top + (t.value?.offsetHeight ?? 0) + 24, I = p.scrollTop > 0 && p.scrollTop + p.clientHeight >= p.scrollHeight - 2;
    r.value = C[$n(C.map((A) => A.getBoundingClientRect().top), V, I)].dataset.aspect ?? "";
  }
  function x() {
    if (!p) return;
    const C = a.value ? t.value?.offsetHeight ?? 0 : 0;
    a.value = p.scrollHeight - C > p.clientHeight + 1, v();
  }
  function _(C) {
    const V = d().find((A) => A.dataset.aspect === C);
    if (!V) return;
    n = !0, r.value = C;
    const I = V.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches;
    V.scrollIntoView({ behavior: I ? "auto" : "smooth", block: "start" });
  }
  const O = () => {
    n = !1;
  };
  let S;
  const E = ["wheel", "touchmove", "keydown", "pointerdown"];
  function w() {
    S?.disconnect(), p?.removeEventListener("scroll", v);
    for (const C of E) p?.removeEventListener(C, O);
    p = null;
  }
  return me(e, (C) => {
    if (w(), p = C?.closest(".pim-page") ?? null, !(!C || !p)) {
      p.addEventListener("scroll", v, { passive: !0 });
      for (const V of E) p.addEventListener(V, O, { passive: !0 });
      S = new ResizeObserver(x), S.observe(p), S.observe(C);
    }
  }, { flush: "post" }), ua(w), { current: r, scrolls: a, jump: _ };
}
const zn = { class: "kx-head pim-head" }, Vn = { class: "kx-head-icon" }, Tn = { class: "kx-head-text" }, An = { class: "pim-title-line" }, On = ["title"], In = { class: "mono" }, Pn = { class: "kx-head-sub" }, Rn = { class: "kx-head-actions" }, Ln = {
  key: 1,
  class: "muted small",
  role: "status"
}, Nn = { class: "pim-status-value" }, jn = ["data-status"], Un = { class: "small muted" }, Mn = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Bn = {
  key: 2,
  class: "kx-loading"
}, Fn = {
  key: 0,
  class: "pim-lineage small muted"
}, Dn = { key: 0 }, Hn = { class: "form pim-product-form" }, qn = ["data-aspect"], Wn = { class: "pim-aspect-head" }, Jn = { class: "pim-fields" }, Kn = { class: "pim-f-label" }, Yn = ["for"], Gn = ["title", "aria-label"], Qn = {
  key: 0,
  class: "pim-f-note on"
}, Xn = {
  key: 1,
  class: "pim-f-note"
}, Zn = {
  key: 0,
  class: "pim-extension-panel"
}, es = { class: "pim-stack" }, ts = { class: "pim-table" }, rs = { class: "pim-group-head" }, as = { class: "pim-card-body pad pim-stack history" }, os = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, is = {
  key: 1,
  class: "muted small"
}, ns = {
  key: 2,
  class: "muted small",
  role: "status"
}, ss = ["title"], ls = {
  key: 0,
  class: "muted small"
}, cs = { class: "muted small pim-history-by" }, ps = ["datetime"], ds = { class: "pim-table" }, us = { class: "pim-group-head" }, ms = { class: "pim-card-body pad pim-stack" }, fs = {
  key: 0,
  class: "muted small"
}, vs = {
  key: 1,
  class: "muted small"
}, hs = { class: "muted small" }, gs = {
  key: 2,
  class: "small muted pim-findings"
}, xs = /* @__PURE__ */ Me({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = y(null), a = y(null), n = y(rr()), p = y([]), d = y(0), v = y({}), x = y(/* @__PURE__ */ new Map()), _ = y(/* @__PURE__ */ new Map()), O = y(""), S = y(!1), E = y(!1), w = y(""), C = y(""), V = y(null), I = y(null), A = ut(), P = y(/* @__PURE__ */ new Set());
    let Y;
    function se() {
      return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    }
    function oe(l) {
      if (!l || typeof l != "object") return !1;
      const i = l;
      if (i.status === 400 || i.status === 403 || i.status === 404) return !0;
      const o = typeof i.details?.code == "string" ? i.details.code : "";
      return ["idempotency_conflict", "schema_generation_conflict", "version_conflict", "invalid_request"].includes(o);
    }
    function ee(l, i) {
      i ? P.value.delete(B(l)) : P.value.add(B(l));
    }
    const M = F(() => a.value?.product), pe = F(() => {
      const l = a.value?.values["core.name"]?.value;
      return typeof l == "string" && l.trim() ? l : M.value?.sku || "Untitled product";
    }), we = F(() => r.value && M.value ? r.value.families[M.value.family] : void 0), fe = F(() => {
      if (!r.value || !M.value || !a.value) return [];
      const l = M.value.product_id, i = a.value.values, o = /* @__PURE__ */ new Map();
      for (const [R, H] of Object.entries(r.value.attributes)) {
        if (i[R]?.owner !== l) continue;
        const ie = R.split(".")[0];
        o.has(ie) || o.set(ie, []), o.get(ie).push([R, H]);
      }
      const h = Qr(r.value);
      return [...o.entries()].sort(([R], [H]) => h(R, H)).map(([R, H]) => ({ aspect: R, attributes: H.sort(([ie], [G]) => h(ie, G)) }));
    }), Je = F(() => r.value?.dimensions ?? []);
    function B(l) {
      return Gi(l, r.value?.attributes[l]?.scope ?? [], v.value);
    }
    function _e(l) {
      const i = x.value.get(B(l));
      return i ? i.clear ? void 0 : i.value : a.value?.values[l]?.value;
    }
    function it(l) {
      const i = a.value?.values[l];
      return !i || x.value.has(B(l)) ? "" : i.state === "inherited" ? "inherited" : i.state === "fallback" ? "falls back" : i.state === "default" ? "default" : i.state === "cleared" ? "intentionally empty" : i.source ? "from " + i.source : "";
    }
    function Ae(l) {
      const i = a.value?.values[l];
      return !r.value?.access.write || !!i && i.state === "inherited";
    }
    function Be(l, i) {
      _.value.delete(B(l)), I.value = null, x.value.size || (V.value = M.value?.version ?? null), i === void 0 || i === "" ? x.value.set(B(l), { clear: !0 }) : x.value.set(B(l), { value: i }), x.value = new Map(x.value);
    }
    function he(l) {
      x.value.delete(B(l)), _.value.delete(B(l)), I.value = null, x.value = new Map(x.value), P.value.delete(B(l)), x.value.size || (V.value = null);
    }
    function Oe() {
      x.value = /* @__PURE__ */ new Map(), _.value.clear(), P.value.clear(), V.value = null, I.value = null, de();
    }
    function Ce(l) {
      if (!r.value) return [];
      const i = oi(we.value, l), o = ii(r.value, i);
      return o.length ? o : i;
    }
    function Ie(l, i) {
      const o = [], h = it(l);
      return h && o.push(h), i.cardinality !== "one" && !Ae(l) && o.push(i.cardinality === "set" ? "several" : "in order"), i.scope.length && o.push("per " + i.scope.join(" and ")), o.join(" · ");
    }
    const K = ["active", "draft", "archived"].map((l) => ({ value: l, label: ct(l) })), Se = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function Ke(l) {
      if (!M.value || S.value || x.value.size) return !1;
      S.value = !0, O.value = "";
      try {
        const o = (await D.apply(t.catalogId, [{ product: { id: M.value.product_id }, expect_version: M.value.version, ...l }])).outcomes[0];
        if (o?.outcome === "updated" || o?.outcome === "unchanged") return !0;
        if (o?.outcome === "conflict")
          return await de(), O.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const h = o?.findings?.[0];
        return O.value = h?.code && Se[h.code] || h?.message || "The catalog did not accept the change.", !1;
      } catch (i) {
        return O.value = i instanceof Error ? i.message : "Could not change the product.", !1;
      } finally {
        S.value = !1;
      }
    }
    async function Ye(l) {
      l !== M.value?.status && await Ke({ status: l }) && await de();
    }
    async function Ge() {
      if (!M.value) return;
      await jt.confirm({
        header: "Delete product",
        message: `${M.value.sku} “${pe.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await Ke({ delete: !0 }) && Te({ name: "catalog", id: t.catalogId });
    }
    async function mt() {
      if (!M.value || !r.value || P.value.size) return;
      S.value = !0, O.value = "", w.value = "", _.value.clear(), clearTimeout(Y);
      const l = I.value ?? se();
      I.value = l;
      try {
        const i = [], o = [];
        for (const [ie, G] of x.value) {
          const [ze, tt] = ie.split("|"), nt = r.value.attributes[ze], X = { attr: ze }, m = JSON.parse(tt), f = {};
          for (const $ of nt.scope) m[$] && (f[$] = m[$]);
          Object.keys(f).length && (X.ctx = f), G.clear ? o.push(X) : i.push({ ...X, value: G.value });
        }
        const h = { product: { id: M.value.product_id }, expect_version: V.value ?? M.value.version };
        i.length && (h.set = i), o.length && (h.clear = o);
        const R = await D.apply(t.catalogId, [h], l), H = R.outcomes[0];
        if (H?.outcome === "conflict")
          throw I.value = null, new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
        if (!H || H.outcome !== "updated" && H.outcome !== "unchanged") {
          I.value = null;
          const ie = (H?.findings ?? []).filter((G) => !G.attribute || !x.value.has(B(G.attribute)) ? !0 : (_.value.set(B(G.attribute), Er(G, r.value?.attributes[G.attribute], _e(G.attribute))), !1));
          if (_.value.size && !ie.length) return;
          throw new Error(ie.map((G) => (G.attribute ? ae(G.attribute) + ": " : "") + Er(G)).join("; ") || "The catalog did not accept the changes.");
        }
        if (I.value = null, x.value = /* @__PURE__ */ new Map(), V.value = null, R.projection_pending) {
          w.value = H.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${H.version} (syncing…)`, await de(R.token, !0) ? (w.value = H.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${H.version}`, setTimeout(() => {
            x.value.size === 0 && (w.value = "");
          }, 4e3)) : Y = setTimeout(() => {
            x.value.size === 0 && de(R.token, !0);
          }, 1500);
          return;
        }
        w.value = H.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${H.version}`, setTimeout(() => {
          x.value.size === 0 && (w.value = "");
        }, 4e3), await de(R.token);
      } catch (i) {
        oe(i) && (I.value = null), O.value = i instanceof Error ? i.message : "Could not save.";
      } finally {
        S.value = !1;
      }
    }
    async function de(l, i = !1) {
      const o = A();
      E.value = !0;
      const h = { ...v.value };
      i || (O.value = "");
      try {
        const R = await D.schema(t.catalogId);
        if (!o()) return !1;
        for (const G of R.dimensions) h[G.name] || (h[G.name] = G.members[0]);
        const H = await D.product(t.catalogId, { id: t.productId }, Object.keys(h).length ? h : void 0, l);
        if (!o()) return !1;
        v.value = h, r.value = R, a.value = H, n.value = Jr(R), Ze(), ft(), C.value || (C.value = (await D.catalogSummary(t.catalogId)).title);
        const ie = await Promise.all(Jo(n.value).map(async (G) => await kt(G) ? G : null));
        return o() ? (p.value = ie.filter((G) => G !== null), !0) : !1;
      } catch (R) {
        return o() && (i || (O.value = R instanceof Error ? R.message : "Could not load the product.")), !1;
      } finally {
        o() && (E.value = !1);
      }
    }
    function ge(l) {
      const i = n.value.editors[l.type];
      return i && p.value.includes(i) ? i : void 0;
    }
    function te(l) {
      const i = n.value.links[Rt(l)]?.picker;
      return i && p.value.includes(i) ? i : void 0;
    }
    function xe(l) {
      const i = n.value.links[Rt(l)]?.detail;
      return i && p.value.includes(i) ? i : void 0;
    }
    function be(l, i) {
      v.value = { ...v.value, [l]: i }, de();
    }
    const ue = y(null), ne = y(null), { current: Fe, scrolls: ve, jump: Qe } = En(ue, ne), $e = F(() => Object.entries(a.value?.readiness ?? {})), le = y([]), Z = y({}), Pe = y(""), Ee = y({});
    async function Xe() {
      const l = new Set(le.value.flatMap((o) => o.attribute && r.value?.attributes[o.attribute]?.vocabulary || [])), i = await Promise.all([...l].map(async (o) => [o, (await D.termsPage(t.catalogId, o)).terms]));
      Ee.value = Object.fromEntries(i);
    }
    const De = y("");
    async function ft() {
      Pe.value = "", De.value = "";
      try {
        le.value = (await D.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (l) {
        Pe.value = l instanceof Error ? l.message : "Could not load history.";
        return;
      }
      try {
        await Xe();
      } catch {
      }
      try {
        Z.value = await D.principalLabels(le.value.map((l) => l.actor));
      } catch (l) {
        De.value = l instanceof Error ? l.message : "Could not load names.";
      }
    }
    function Re(l) {
      if (l.kind === "value" || l.attribute)
        return ni(l.attribute ? ae(l.attribute) : "value", l.before, l.after, l.attribute ? r.value?.attributes[l.attribute] : void 0, Ee.value);
      switch (l.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(l.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${ct(String(l.before ?? ""))} → ${ct(String(l.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return ae(l.kind);
      }
    }
    const He = y([]);
    async function Ze() {
      const l = [];
      let i = M.value?.parent_id;
      for (; i; )
        try {
          const o = await D.product(t.catalogId, { id: i });
          l.unshift({ product_id: o.product.product_id, sku: o.product.sku }), i = o.product.parent_id;
        } catch {
          break;
        }
      He.value = l;
    }
    function vt(l) {
      const i = l.context ? ` for ${l.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", o = l.attribute ? ae(l.attribute) : "";
      return l.code === "missing" ? `${o} is missing${i}` : l.code === "not_authored" ? `${o} needs its own value${i}, not a fallback` : l.code === "check_unavailable" ? "A check could not run" : l.message ?? `${l.code ?? "finding"} ${o}${i}`;
    }
    const et = Nt(`component.${t.catalogId}`, () => {
      D.invalidateTerms(t.catalogId), d.value++, x.value.size === 0 && de();
    });
    return er(() => de().then(() => {
    })), ot(() => {
      clearTimeout(Y), et(), A();
    }), (l, i) => (s(), u(j, null, [
      b("header", zn, [
        k(c(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (C.value || "catalog"),
          onClick: i[0] || (i[0] = (o) => c(Te)({ name: "catalog", id: e.catalogId }))
        }, {
          default: U(() => [
            k(c(J), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        b("div", Vn, [
          k(c(J), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        b("div", Tn, [
          b("div", An, [
            b("h1", {
              class: "kx-title pim-one-line",
              title: pe.value
            }, z(pe.value), 9, On),
            M.value ? (s(), u(j, { key: 0 }, [
              b("code", In, z(M.value.sku), 1),
              k(c(at), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(ae)(M.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? T("", !0) : (s(), L(c(at), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(Gr)(M.value.status),
                value: c(ct)(M.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : T("", !0)
          ]),
          b("p", Pn, z([C.value || "Catalog", M.value ? "Version " + M.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        b("div", Rn, [
          x.value.size ? (s(), L(c(at), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : w.value ? (s(), u("span", Ln, z(w.value), 1)) : T("", !0),
          (s(!0), u(j, null, Q(n.value.actions.filter((o) => o.target === "product"), (o) => (s(), u(j, {
            key: o.tag
          }, [
            M.value && p.value.includes(o.tag) ? (s(), L(ye(o.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([M.value.product_id]),
              target: "product",
              onNavigate: c(Kt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : T("", !0)
          ], 64))), 128)),
          M.value && r.value?.access.write ? (s(), u(j, { key: 2 }, [
            k(c(dt), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": M.value.status,
              options: c(K),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: S.value || E.value || x.value.size > 0,
              title: x.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": Ye
            }, {
              value: U(({ value: o }) => [
                b("span", Nn, [
                  b("span", {
                    class: "pim-dot",
                    "data-status": o,
                    "aria-hidden": "true"
                  }, null, 8, jn),
                  W(z(c(ct)(o)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            k(c(q), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: x.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: S.value || E.value || x.value.size > 0,
              onClick: Ge
            }, {
              default: U(() => [
                k(c(J), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : T("", !0),
          r.value?.access.write ? (s(), L(c(q), {
            key: 3,
            type: "button",
            disabled: !x.value.size || S.value,
            class: "pim-discard",
            onClick: Oe,
            severity: "secondary",
            outlined: ""
          }, {
            default: U(() => [
              k(c(J), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              i[2] || (i[2] = W(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : T("", !0),
          r.value?.access.write ? (s(), L(c(q), {
            key: 4,
            type: "button",
            disabled: !x.value.size || S.value || E.value || P.value.size > 0,
            class: "pim-primary",
            onClick: mt
          }, {
            default: U(() => [...i[3] || (i[3] = [
              W("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : T("", !0)
        ])
      ]),
      M.value && r.value && (c(ve) && fe.value.length > 1 || Je.value.length) ? (s(), u("div", {
        key: 0,
        ref_key: "barEl",
        ref: ne,
        class: ke(["pim-toolbar", { "pim-sections": c(ve) }])
      }, [
        c(ve) && fe.value.length > 1 ? (s(), L(c(Sa), {
          key: 0,
          value: c(Fe),
          "onUpdate:value": i[1] || (i[1] = (o) => c(Qe)(String(o)))
        }, {
          default: U(() => [
            k(c($a), { pt: { tabList: { "aria-label": "Product sections" } } }, {
              default: U(() => [
                (s(!0), u(j, null, Q(fe.value, (o) => (s(), L(c(Ea), {
                  key: o.aspect,
                  value: o.aspect
                }, {
                  default: U(() => [
                    W(z(c(ae)(o.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : T("", !0),
        (s(!0), u(j, null, Q(Je.value, (o) => (s(), u("label", {
          key: o.name,
          class: "row"
        }, [
          b("span", Un, z(c(ae)(o.name)), 1),
          k(c(za), {
            "model-value": v.value[o.name],
            options: o.members,
            "allow-empty": !1,
            "aria-label": o.name,
            "onUpdate:modelValue": (h) => be(o.name, h)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ], 2)) : T("", !0),
      O.value ? (s(), u("div", Mn, z(O.value), 1)) : T("", !0),
      !M.value || !r.value ? (s(), u("div", Bn, "Loading…")) : (s(), u(j, { key: 3 }, [
        He.value.length ? (s(), u("div", Fn, [
          i[4] || (i[4] = W(" Belongs to ", -1)),
          (s(!0), u(j, null, Q(He.value, (o, h) => (s(), u(j, {
            key: o.product_id
          }, [
            k(c(q), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: o.sku,
              onClick: (R) => c(Te)({ name: "product", id: e.catalogId, product: o.product_id })
            }, null, 8, ["label", "onClick"]),
            h < He.value.length - 1 ? (s(), u("span", Dn, " › ")) : T("", !0)
          ], 64))), 128))
        ])) : T("", !0),
        b("div", {
          ref_key: "editorEl",
          ref: ue,
          class: "pim-editor"
        }, [
          b("section", Hn, [
            fe.value.length === 0 ? (s(), L(bt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : T("", !0),
            (s(!0), u(j, null, Q(fe.value, (o) => (s(), u("section", {
              key: o.aspect,
              class: "pim-aspect",
              "data-aspect": o.aspect
            }, [
              b("header", Wn, [
                b("h3", null, z(c(ae)(o.aspect)), 1)
              ]),
              b("div", Jn, [
                (s(!0), u(j, null, Q(o.attributes, ([h, R]) => (s(), u("div", {
                  key: h,
                  class: ke(["pim-f", ["pim-w-" + R.width, { dirty: x.value.has(B(h)), locked: Ae(h), refused: _.value.has(B(h)) }]])
                }, [
                  b("div", Kn, [
                    b("label", {
                      for: "f-" + R.id
                    }, [
                      W(z(c(ae)(h)), 1),
                      Ce(h).length && r.value.access.write ? (s(), u("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + Ce(h).join(", "),
                        "aria-label": "required for " + Ce(h).join(", ")
                      }, "*", 8, Gn)) : T("", !0)
                    ], 8, Yn),
                    x.value.has(B(h)) ? (s(), u("span", Qn, "edited")) : Ie(h, R) ? (s(), u("span", Xn, z(Ie(h, R)), 1)) : T("", !0),
                    x.value.has(B(h)) ? (s(), L(c(q), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(ae)(h),
                      title: "Revert",
                      disabled: S.value,
                      onClick: (H) => he(h),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: U(() => [
                        k(c(J), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : T("", !0)
                  ]),
                  k(Sn, {
                    "catalog-id": e.catalogId,
                    "attribute-code": h,
                    revision: d.value,
                    attribute: R,
                    "model-value": _e(h),
                    "editor-tag": ge(R),
                    "link-tag": te(R),
                    disabled: S.value || E.value,
                    readonly: Ae(h),
                    context: v.value,
                    "detail-tag": xe(R),
                    label: c(ae)(h),
                    problem: _.value.get(B(h)),
                    onValidity: (H) => ee(h, H),
                    "onUpdate:modelValue": (H) => Be(h, H)
                  }, null, 8, ["catalog-id", "attribute-code", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, qn))), 128)),
            (s(!0), u(j, null, Q(n.value.panels, (o) => (s(), u(j, {
              key: o.tag
            }, [
              p.value.includes(o.tag) ? (s(), u("section", Zn, [
                (s(), L(ye(o.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": M.value.product_id,
                  family: M.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: c(Kt)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : T("", !0)
            ], 64))), 128))
          ]),
          b("aside", es, [
            b("div", ts, [
              b("div", rs, [
                k(c(J), { icon: "tabler:history" }),
                i[5] || (i[5] = b("h3", null, "History", -1))
              ]),
              b("div", as, [
                Pe.value ? (s(), u("div", os, z(Pe.value), 1)) : le.value.length === 0 ? (s(), u("div", is, "No changes recorded yet.")) : T("", !0),
                De.value ? (s(), u("div", ns, "Names unavailable: " + z(De.value), 1)) : T("", !0),
                (s(!0), u(j, null, Q(le.value, (o) => (s(), u("div", {
                  key: o.seq + ":" + o.n,
                  class: "pim-history-row"
                }, [
                  b("div", {
                    title: Re(o) + (o.ctx ? " · " + o.ctx : "")
                  }, [
                    W(z(Re(o)), 1),
                    o.ctx ? (s(), u("span", ls, " · " + z(o.ctx), 1)) : T("", !0)
                  ], 8, ss),
                  b("div", cs, [
                    b("span", null, [
                      W(z(Z.value[o.actor] ?? c(ar)(o.actor, "Person")), 1),
                      o.source ? (s(), u(j, { key: 0 }, [
                        W(" via " + z(o.source), 1)
                      ], 64)) : T("", !0)
                    ]),
                    b("time", {
                      datetime: o.at
                    }, z(c(Yr)(o.at)), 9, ps)
                  ])
                ]))), 128))
              ])
            ]),
            b("div", ds, [
              b("div", us, [
                k(c(J), { icon: "tabler:circle-check" }),
                i[6] || (i[6] = b("h3", null, "Readiness", -1))
              ]),
              b("div", ms, [
                M.value.is_item ? $e.value.length === 0 ? (s(), u("div", vs, "No requirement sets.")) : T("", !0) : (s(), u("div", fs, "Readiness is evaluated on items.")),
                (s(!0), u(j, null, Q($e.value, ([o, h]) => (s(), u("div", {
                  key: o,
                  class: "row"
                }, [
                  b("span", {
                    class: ke(["pim-dot", h.length ? "bad" : "ok"])
                  }, null, 2),
                  b("span", null, z(c(ae)(o)), 1),
                  b("span", hs, z(h.length ? h.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                $e.value.some(([, o]) => o.length) ? (s(), u("ul", gs, [
                  (s(!0), u(j, null, Q($e.value, ([o, h]) => (s(), u(j, { key: o }, [
                    (s(!0), u(j, null, Q(h, (R, H) => (s(), u("li", {
                      key: o + H
                    }, z(vt(R)), 1))), 128))
                  ], 64))), 128))
                ])) : T("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), bs = { class: "pim-page" }, ys = /* @__PURE__ */ Me({
  __name: "PimApp",
  setup(e) {
    const t = yo(), r = ko();
    function a(d) {
      return String(d ?? "").replace(/^\/+|\/+$/g, "");
    }
    me(() => t.value?.route, (d) => {
      const v = a(d);
      Jt.view = qr(v);
    }, { immediate: !0 });
    const n = $o((d) => {
      r("navigate", { route: d });
    });
    ot(n);
    const p = F(() => Jt.view);
    return (d, v) => (s(), u("div", bs, [
      p.value.name === "catalogs" ? (s(), L(Ho, { key: 0 })) : p.value.name === "catalog" ? (s(), L(Wi, {
        key: p.value.id,
        "catalog-id": p.value.id
      }, null, 8, ["catalog-id"])) : (s(), L(xs, {
        key: p.value.id + p.value.product,
        "catalog-id": p.value.id,
        "product-id": p.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), ks = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color));background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}:is(.kx-drawer-mask,.kx-modal-mask):focus{outline:none;box-shadow:none}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:var(--kx-ink-danger)}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku.mono .p-button-label{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar.pim-sections{position:sticky;top:0;z-index:2;background:var(--p-content-background)}.pim-aspect{scroll-margin-top:56px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.pim-dialog-open>.p-dialog-content{overflow:visible}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--kx-ink-warn);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:var(--kx-ink-danger)}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-assets{display:grid;gap:8px}.pim-asset-list{display:flex;flex-wrap:wrap;gap:8px}.pim-asset-item{display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:4px 6px 4px 8px;border:1px solid var(--p-content-border-color);border-radius:8px;background:var(--p-content-background)}.pim-asset-link{appearance:none;display:inline-flex;align-items:center;gap:8px;min-width:0;padding:0;margin:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer}.pim-asset-link:hover .pim-asset-name{text-decoration:underline}.pim-asset-thumb{flex:none;width:40px;height:40px;border-radius:6px;object-fit:cover;border:1px solid var(--p-content-border-color)}.pim-asset-icon{flex:none;width:18px;height:18px;color:var(--p-text-muted-color)}.pim-asset-meta{display:grid;min-width:0}.pim-asset-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}.pim-asset-upload{display:flex;align-items:center;gap:8px}.pim-chip-link{appearance:none;border:0;padding:0;margin:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:2px}.pim-chip-link:hover{color:var(--p-primary-color)}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:.3em}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;vertical-align:top;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:0}.pim-sort:is(:hover,:focus-visible) svg{opacity:.55}@media(hover:none){.pim-sort svg{opacity:.55}}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){:host{--pim-gutter: var(--kickside-system-surface-gutter, 16px)}.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}.p-togglebutton:not(:disabled){color:var(--p-text-color)}`, ws = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, _s = {
  wippy: ws
};
class Zr extends _o {
  static get wippyConfig() {
    return {
      propsSchema: _s.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: ks
    };
  }
  static get vueConfig() {
    return { rootComponent: ys, plugins: [Wa] };
  }
}
async function Ys() {
  return Zr;
}
xa(import.meta.url, Zr);
export {
  Ys as webComponent
};
