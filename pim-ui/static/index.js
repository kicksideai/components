import zr from "primevue/config";
import Tr from "primevue/contextmenu";
import Or from "primevue/menu";
import Ir from "primevue/portal";
import { renderSlot as lt, createCommentVNode as T, h as Ar, Teleport as Pr, ref as k, inject as Tt, onMounted as Ke, onUnmounted as Pe, watch as ve, createApp as Nr, reactive as Lr, defineComponent as _e, openBlock as l, createElementBlock as p, createElementVNode as f, normalizeClass as Ce, createVNode as y, unref as c, toDisplayString as $, createTextVNode as M, createBlock as N, createSlots as or, withCtx as L, computed as R, Fragment as P, renderList as q, withDirectives as Rr, vShow as jr, resolveDynamicComponent as fe, withModifiers as ir, resolveComponent as Mr, mergeProps as Te } from "vue";
import { addCollection as Ur, Icon as U } from "@iconify/vue";
import { config as jt, addIcons as Fr, on as Ze, applyThemeMode as tt, host as Ot, hostCss as Br, loadCss as Dr, api as mt, loadByTagName as qr, define as Hr } from "@wippy-fe/proxy";
import { getActivePinia as Wr, createPinia as Jr, setActivePinia as Kr } from "pinia";
import ke from "primevue/inputtext";
import F from "primevue/button";
import Yr from "primevue/drawer";
import Gr from "primevue/dialog";
import Be from "primevue/tag";
import Mt from "primevue/checkbox";
import De from "primevue/select";
import Qr from "primevue/message";
import Zr from "primevue/tabs";
import Xr from "primevue/tablist";
import ea from "primevue/tab";
import ta from "primevue/selectbutton";
import ra from "primevue/autocomplete";
import Ut from "primevue/textarea";
import aa from "primevue/toggleswitch";
import oa from "primevue/multiselect";
const ia = "data-wippy-overlay-layer";
function nr() {
  return typeof window < "u" && typeof window.document < "u";
}
function sr() {
  return nr() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function na() {
  return sr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const sa = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let la = 0;
const ct = /* @__PURE__ */ new WeakMap();
function Ft(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function ca(e, t) {
  if (!sa.test(e.className))
    return;
  const r = e.style.cssText;
  Ft(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!ct.has(e)) {
    const i = new MutationObserver(() => {
      const n = e.style;
      (n.top !== "auto" || n.left !== "auto" || n.margin !== "0px" || n.getPropertyPriority("top") !== "important" || n.getPropertyPriority("left") !== "important" || n.getPropertyPriority("margin") !== "important" || n.getPropertyPriority("min-width") !== "important" || n.maxWidth !== "stretch" || n.getPropertyPriority("max-width") !== "important") && Ft(e, t);
    });
    i.observe(e, { attributes: !0, attributeFilter: ["style"] }), ct.set(e, i);
  }
}
function It(e) {
  const t = ct.get(e);
  t && (t.disconnect(), ct.delete(e));
}
function pa(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function wt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const pt = /* @__PURE__ */ new Set(), At = /* @__PURE__ */ new WeakMap();
let Bt = !1, Ct = !1;
const Dt = ["w-theme-dark", "w-theme-light"], rt = "data-wippy-theme-root", _t = /* @__PURE__ */ new WeakMap();
function da(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function ua(e, t, r) {
  const i = [...da(t), r.host], n = () => {
    let u;
    for (const v of i) {
      if (Dt.some((h) => v.classList.contains(h))) {
        u = v;
        break;
      }
      if (v.hasAttribute(rt))
        break;
    }
    for (const v of Dt)
      e.classList.toggle(v, !!(u && u.classList.contains(v)));
    u ? e.setAttribute(rt, "") : e.removeAttribute(rt);
  };
  n();
  const d = new MutationObserver(n);
  for (const u of i)
    d.observe(u, { attributes: !0, attributeFilter: ["class", rt] });
  _t.set(e, d);
}
function lr(e) {
  _t.get(e)?.disconnect(), _t.delete(e);
}
function ma() {
  Ct = !1;
  for (const e of pt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && It(t);
      pt.delete(e), At.get(e)?.disconnect(), lr(e);
      continue;
    }
    e.childElementCount > 0 && wt(e);
  }
}
function qt() {
  Ct || (Ct = !0, requestAnimationFrame(ma));
}
function va(e) {
  const t = document.createElement("div");
  t.setAttribute(ia, "");
  const r = sr();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  wt(t);
  const i = new MutationObserver((n) => {
    const d = t.__wippyAnchorName;
    for (const u of n) {
      if (d)
        for (const v of Array.from(u.addedNodes))
          v instanceof HTMLElement && ca(v, d);
      for (const v of Array.from(u.removedNodes))
        v instanceof HTMLElement && It(v);
    }
    t.isConnected && t.childElementCount > 0 && wt(t);
  });
  return i.observe(t, { childList: !0 }), At.set(t, i), pt.add(t), Bt || (Bt = !0, window.addEventListener("scroll", qt, { capture: !0, passive: !0 }), window.addEventListener("resize", qt, { passive: !0 })), t;
}
function Ht(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = va(e.hostRoot), ua(e.layer, e.$el, e.hostRoot), na())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++la}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Wt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && It(t);
    pt.delete(e.layer), At.get(e.layer)?.disconnect(), lr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Jt = !1;
function fa() {
  if (Jt)
    return;
  const e = Or;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), n = !(this.target && r.includes(this.target));
      this.overlayVisible && i && n ? this.hide() : !this.popup && i && n && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Jt = !0);
}
let Kt = !1;
function ha() {
  if (Kt)
    return;
  const e = Tr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), n = this.visible ? !(this.target && r.includes(this.target)) : !0;
      i && n && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Kt = !0);
}
let Yt = !1;
function ga() {
  if (Yt)
    return;
  Yt = !0;
  const e = Ir;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    nr() && (this.hostRoot = pa(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Ht(this), this.$watch("inline", (t) => {
      t ? Wt(this) : Ht(this);
    })));
  }, e.render = function() {
    return this.inline ? lt(this.$slots, "default", { key: 0 }) : this.mounted ? Ar(Pr, { key: 1, to: this.resolvedTarget || document.body }, [
      lt(this.$slots, "default")
    ]) : T("", !0);
  }, e.unmounted = function() {
    Wt(this);
  };
}
const xa = {
  install: (e) => {
    fa(), ha(), ga(), e.use(zr, { theme: "none" });
  }
};
var St = "data-wippy-visible";
function Gt(e) {
  const t = e.getAttribute(St);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var ba = Object.defineProperty, cr = (e) => {
  throw TypeError(e);
}, ya = (e, t, r) => t in e ? ba(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, K = (e, t, r) => ya(e, typeof t != "symbol" ? t + "" : t, r), pr = (e, t, r) => t.has(e) || cr("Cannot " + r), ka = (e, t, r) => (pr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), wa = (e, t, r) => t.has(e) ? cr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Ca = (e, t, r, i) => (pr(e, t, "write to private field"), t.set(e, r), r), _a = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], Sa = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Qt(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function $a(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [i, n] of Object.entries(r)) {
        if ((i === "@light" || i === "@dark") && n && typeof n == "object") {
          for (const [u, v] of Object.entries(n)) {
            const h = typeof v == "string" ? Qt(u) : null;
            h && t.add(h);
          }
          continue;
        }
        const d = typeof n == "string" ? Qt(i) : null;
        d && t.add(d);
      }
  return [...t].sort();
}
function Va(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${Sa} {
${t}
}`;
}
function Ea(e, t) {
  const r = Va(t);
  r && dr(e, r, "@wippy-fe/css-variables-bridge");
}
function za(e, t) {
  const i = (t ?? _a).map(async (n) => {
    const d = Br[n];
    if (!d)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${n}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Dr(d);
    } catch (u) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${n}" (${d}):`, u), null;
    }
  });
  return Promise.all(i).then((n) => {
    for (const d of n) {
      if (!d)
        continue;
      const u = document.createElement("style");
      u.textContent = d, u.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(u);
    }
  });
}
function Ta(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function dr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const n = new CSSStyleSheet();
    n.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, n];
    return;
  }
  const i = document.createElement("style");
  i.setAttribute("role", r), i.textContent = t, e.appendChild(i);
}
function Oa(e, t) {
  dr(e, t, "@wippy-fe/custom-css");
}
function ur(e) {
  return e.__wippyHost ?? null;
}
function Ia(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function Aa(e, t, r) {
  switch (r.type) {
    case "string":
      return { value: t };
    case "number": {
      const i = Number.parseFloat(t);
      return Number.isNaN(i) ? { value: void 0, error: `Invalid ${e}: expected a number` } : { value: i };
    }
    case "integer": {
      const i = Number.parseInt(t, 10);
      return Number.isNaN(i) ? { value: void 0, error: `Invalid ${e}: expected an integer` } : { value: i };
    }
    case "boolean":
      return { value: t !== "false" };
    case "array":
    case "object":
      try {
        const i = JSON.parse(t);
        return r.type === "array" && !Array.isArray(i) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: i };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function yt(e, t) {
  const r = {}, i = [];
  for (const [n, d] of Object.entries(t.properties)) {
    const u = e.getAttribute(n), v = Ia(n);
    if (u === null) {
      d.default !== void 0 && (r[v] = d.default);
      continue;
    }
    const h = Aa(n, u, d);
    h.error ? i.push(h.error) : r[v] = h.value;
  }
  return { props: r, errors: i };
}
var Pa = class {
  constructor(e, t) {
    K(this, "_props"), K(this, "_errors"), K(this, "_content"), K(this, "_hostVisibility"), K(this, "_propsListeners", /* @__PURE__ */ new Set()), K(this, "_contentListeners", /* @__PURE__ */ new Set()), K(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), K(this, "_disposed", !1), K(this, "_emitToDom"), K(this, "props"), K(this, "events"), K(this, "content"), K(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(i, n) {
        return r._subscribeProps(i, n);
      }
    }, this.events = {
      emit(i, n) {
        r._disposed || r._emitToDom(i, n);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(i, n) {
        return r._subscribeContent(i, n);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(i, n) {
        return r._subscribeHostVisibility(i, n);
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
}, ot, Na = class extends HTMLElement {
  constructor() {
    super(), K(this, "_internals"), K(this, "_contentObserver", null), K(this, "_initialized", !1), K(this, "_container", null), wa(this, ot, null), K(this, "_attachment", 0), K(this, "_reactive", null), K(this, "_lastProps", null), K(this, "_lastErrors", []), K(this, "_lastContent", null), K(this, "_themeUnsub", null), K(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Gt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, St])];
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
    return ur(this);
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
      let r, i;
      if (this._lastProps !== null)
        r = this._lastProps, i = this._lastErrors;
      else {
        const d = yt(this, e.propsSchema);
        e.validateProps && d.errors.push(...e.validateProps(d.props)), r = d.props, i = d.errors, this._lastProps = r, this._lastErrors = i;
      }
      const n = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = n), this._reactive = new Pa(
        { props: r, errors: i, content: n, hasContent: t, hostVisibility: this._hostVisible },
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
      const t = this.constructor.wippyConfig, r = this._initialized, i = ka(this, ot) ?? Ca(this, ot, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let n;
      if (this._container)
        n = this._container;
      else {
        if (this.onInit(i), e !== this._attachment)
          return;
        t.inlineCss && Ta(i, t.inlineCss);
        try {
          const A = jt?.theming, S = $a(
            A?.global?.cssVariables,
            A?.children?.cssVariables
          );
          Ea(i, S);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const A = jt?.theming, S = [A?.global?.customCSS, A?.children?.customCSS].filter(Boolean).join(`
`);
            S && Oa(i, S);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && za(i, t.hostCssKeys), n = document.createElement("div"), n.setAttribute("data-wippy-theme-root", "");
        const C = t.containerClasses ?? [];
        C.length > 0 && n.classList.add(...C), i.appendChild(n), this._container = n, Fr(Ur);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Ze("@theme", (C) => this._applyTheme(C)));
      const { props: d, errors: u } = yt(this, t.propsSchema);
      t.validateProps && u.push(...t.validateProps(d));
      const v = d;
      this._lastProps = v, this._lastErrors = u;
      let h = null;
      if (t.contentTemplate && (h = this._extractContent(t.contentTemplate), this._lastContent = h, this._contentObserver = new MutationObserver(() => {
        const C = this._extractContent(t.contentTemplate);
        this._lastContent = C, this._reactive?.notifyContent(C), this.onContentChanged(C);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(i, n, v, u, h, r), e !== this._attachment)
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
  _applyTheme(e = Ot.getThemeMode?.()) {
    tt(e, this), this._container && tt(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), tt("auto", this), this._container && tt("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === St) {
      const v = this._hostVisible, h = Gt(this);
      if (h === v)
        return;
      this._hostVisible = h, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(h, v), this.onHostVisibilityChanged(h, v));
      return;
    }
    const i = this.constructor.wippyConfig, { props: n, errors: d } = yt(this, i.propsSchema);
    i.validateProps && d.push(...i.validateProps(n));
    const u = n;
    this._lastProps = u, this._lastErrors = d, this._reactive?.notifyProps(u, d), this.onPropsChanged(u, d);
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
ot = /* @__PURE__ */ new WeakMap();
function La(e) {
  return e.__wippyHostBus ?? null;
}
function Ra(e) {
  return e.dataset.wippyPanelId ?? null;
}
var ja = Object.defineProperty, Ma = (e, t, r) => t in e ? ja(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, ye = (e, t, r) => Ma(e, typeof t != "symbol" ? t + "" : t, r);
function Zt(e, t, r) {
  const i = e.createElement("div"), n = r ? t.failed : t.loading;
  i.dataset.lazyState = r ? "failed" : "loading", i.setAttribute("role", r ? "alert" : "status"), i.setAttribute("aria-label", n), i.style.cssText = "display:grid;place-items:center;text-align:center;";
  const d = t.surface === "page";
  if (i.style.cssText += d ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    i.style.color = "var(--p-danger-500, currentColor)", i.textContent = !d && t.iconOnly ? "⚠" : n, !d && t.iconOnly && (i.title = n);
  else {
    const u = e.createElement("style");
    u.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const v = e.createElement("span");
    v.dataset.wippySpinner = "", v.setAttribute("aria-hidden", "true"), v.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", v.style.fontSize = d ? "2rem" : "1em", i.append(u, v);
  }
  return i;
}
var mr = /* @__PURE__ */ Symbol("wippy:emit"), vr = /* @__PURE__ */ Symbol("wippy:props"), Ua = /* @__PURE__ */ Symbol("wippy:props_error"), Fa = /* @__PURE__ */ Symbol("wippy:content"), Ba = /* @__PURE__ */ Symbol("wippy:panel-id"), Da = /* @__PURE__ */ Symbol("wippy:layout-bus"), qa = /* @__PURE__ */ Symbol("wippy:host"), fr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Ha() {
  const e = Tt(vr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Wa() {
  const e = Tt(mr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Ja() {
  const e = Tt(fr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function vt(e) {
  const t = Ja();
  let r = !1, i = null, n = !1;
  function d() {
    if (i)
      return n = !0, i;
    let u;
    try {
      u = Promise.resolve(e());
    } catch (h) {
      u = Promise.reject(h);
    }
    const v = u.finally(() => {
      if (i === v && (i = null, r && n))
        return n = !1, d();
    });
    return i = v, v;
  }
  return Ke(() => (r = !0, d())), Pe(() => {
    r = !1, n = !1;
  }), ve(t, (u, v) => {
    if (r && v === !1 && u === !0)
      return d();
  }), t;
}
var at = /* @__PURE__ */ new WeakMap();
function Xt(e, t) {
  const r = at.get(e);
  if (r)
    return r;
  const i = Promise.resolve().then(t);
  return at.set(e, i), i.catch(() => {
    at.get(e) === i && at.delete(e);
  }), i;
}
var Ka = class extends Na {
  constructor() {
    super(...arguments), ye(this, "_vueApp", null), ye(this, "_mountingApp", !1), ye(this, "_mountState", "idle"), ye(this, "_feedback", null), ye(this, "_propsRef", k({})), ye(this, "_errorsRef", k([])), ye(this, "_contentRef", k(null)), ye(this, "_hostVisibilityRef", k(null)), ye(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await Xt(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, i, n, d) {
    const u = this.constructor, v = u.vueConfig, h = new AbortController();
    this._bridgeAbort = h;
    const C = () => !h.signal.aborted && this._bridgeAbort === h;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = i, this._contentRef.value = n ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const S of i)
      if (this.emitEvent("invalid", { message: S }), !C())
        return;
    this.reactive.props.subscribe((S, O) => {
      this._propsRef.value = S, this._errorsRef.value = [...O];
      for (const x of O)
        this.emitEvent("invalid", { message: x });
    }, { signal: h.signal }), this.reactive.content && this.reactive.content.subscribe((S) => {
      this._contentRef.value = S;
    }, { signal: h.signal }), this.reactive.hostVisibility.subscribe((S) => {
      this._hostVisibilityRef.value = S;
    }, { signal: h.signal });
    const A = (S) => {
      if (!C())
        return;
      const O = Wr(), x = Nr(S.rootComponent);
      let z = !1, w = !1, V, E;
      this._mountingApp = !0;
      try {
        const J = Jr();
        if (S.piniaPlugins)
          for (const X of S.piniaPlugins)
            J.use(X);
        x.use(J);
        for (const X of S.plugins ?? [])
          x.use(X);
        if (x.provide(vr, this._propsRef), x.provide(Ua, this._errorsRef), x.provide(mr, this.emitEvent.bind(this)), x.provide(Fa, this._contentRef), x.provide(fr, this._hostVisibilityRef), x.provide(Ba, Ra(this)), x.provide(Da, La(this)), x.provide(qa, ur(this)), S.providers?.(x, this), !C())
          return;
        if (E = x.config.errorHandler, v.mountLifecycle && (x.config.errorHandler = (X, I, Q) => {
          w || (V = X), w = !0, E?.(X, I, Q);
        }), x.mount(t), z = !0, w)
          throw V;
        C() && (this._vueApp = x);
      } finally {
        v.mountLifecycle && z && (x.config.errorHandler = E);
        try {
          z && (w || !C()) && x.unmount();
        } finally {
          Kr(O), this._mountingApp = !1;
        }
      }
      v.mountLifecycle && queueMicrotask(() => {
        C() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (v.rootComponent) {
      if (this._mountingApp && v.mountLifecycle) {
        queueMicrotask(() => {
          try {
            A(v);
          } catch (S) {
            C() && (this._mountState = "failed", this.emitEvent("error", { message: S instanceof Error ? S.message : String(S), error: S }));
          }
        });
        return;
      }
      try {
        A(v);
      } catch (S) {
        if (C())
          throw this._mountState = "failed", S;
      }
    } else if (v.lazyConfig) {
      const S = t.ownerDocument, O = v.lazyUi;
      O?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let x = !1, z, w;
      const V = () => {
        clearTimeout(z), clearTimeout(w), this._feedback?.remove(), this._feedback = null;
      };
      h.signal.addEventListener("abort", V, { once: !0 });
      const E = () => {
        if (!C() || x)
          return;
        const Q = O ? Zt(S, O, !1) : S.createElement("wippy-loading");
        Q.setAttribute("no-bg", ""), this._feedback = Q, t.appendChild(Q);
      }, J = (Q) => {
        if (!C())
          return;
        x = !0, V(), this._mountState = "failed";
        const re = O?.failed ?? (Q instanceof Error ? Q.message : String(Q)), te = O ? Zt(S, O, !0) : S.createElement("wippy-error");
        O || (te.setAttribute("title", "Failed to load"), te.setAttribute("message", re)), this._feedback = te, t.appendChild(te), this.emitEvent("error", O ? { message: re, error: Q } : { message: re });
      }, X = O?.delay ?? (O?.surface === "compact" ? 200 : 0);
      X > 0 ? z = setTimeout(E, X) : E(), O && (w = setTimeout(() => J(new Error("The component did not load in time.")), O.timeout ?? 3e4)), (v.mountLifecycle ? Xt(u, v.lazyConfig) : v.lazyConfig()).then((Q) => {
        !C() || x || (x = !0, V(), A(Q));
      }, (Q) => {
        x || J(Q);
      }).catch(J);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Ye extends Error {
  constructor(t, r, i) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = i;
  }
}
function it(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function hr(e, t, r) {
  return new Ye({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: it(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function gr(e, t) {
  if (e instanceof Ye) return e;
  if (it(e) && it(e.response) && it(e.response.data)) {
    const { data: r, status: i } = e.response;
    return hr(r, t, typeof i == "number" ? i : void 0);
  }
  return e instanceof Error ? e : new Ye({ kind: "UNAVAILABLE" }, t);
}
async function xr(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (i) {
    throw gr(i, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? hr(r, t) : new Ye({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const br = "/api/v1/pim/catalogs", Ue = /* @__PURE__ */ new Map();
function Ae(e, t, r) {
  return xr(() => mt.get(e, { params: r }), t);
}
function er(e, t, r) {
  return xr(() => mt.post(e, t), r);
}
function Oe(e) {
  return `${br}/${encodeURIComponent(e)}`;
}
let tr;
function Ya() {
  const e = tr ?? mt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return tr = e, e;
}
const G = {
  administration: Ya,
  catalogSummary: (e) => Ae(`${Oe(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ae(br, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ae(`${Oe(e)}/schema`, "schema"),
  schemaOptions: (e) => Ae(`${Oe(e)}/schema/options`, "schema options"),
  query: (e, t) => er(`${Oe(e)}/query`, t, "query"),
  product: (e, t, r) => Ae(`${Oe(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => er(`${Oe(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const i = JSON.stringify([e, t, r]);
    let n = Ue.get(i);
    return n || (n = Ae(`${Oe(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Ue.set(i, n), n.catch(() => {
      Ue.get(i) === n && Ue.delete(i);
    })), n;
  },
  invalidateTerms: (e) => {
    for (const t of Ue.keys()) JSON.parse(t)[0] === e && Ue.delete(t);
  },
  history: (e, t) => Ae(`${Oe(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, i]) => [r, String(i)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((i) => ({ type: "user", id: i }));
    if (!t.length) return {};
    let r;
    try {
      r = (await mt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (i) {
      throw gr(i, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Ye({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((i) => i.label && i.label !== i.id).map((i) => [i.id, i.label]));
  }
}, $t = Lr({ view: { name: "catalogs" } }), nt = [];
function Ga(e) {
  const t = { navigate: e };
  return nt.push(t), () => {
    const r = nt.indexOf(t);
    r >= 0 && nt.splice(r, 1);
  };
}
function Qa(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function yr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function we(e) {
  $t.view = e, nt.at(-1)?.navigate(Qa(e));
}
function Vt(e) {
  const t = e.detail?.route;
  typeof t == "string" && we(yr(t));
}
function Et(e, t = "overview") {
  Ot.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function kr() {
  const e = k(!1);
  return G.administration().then((t) => {
    e.value = t;
  }), e;
}
const Za = ["role"], Xa = { class: "kx-empty-title" }, eo = {
  key: 0,
  class: "kx-empty-sub"
}, Ge = /* @__PURE__ */ _e({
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
    return (t, r) => (l(), p("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      f("div", {
        class: Ce(["kx-empty-ico", e.tone])
      }, [
        y(c(U), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      f("div", Xa, $(e.title), 1),
      e.hint || t.$slots.hint ? (l(), p("p", eo, [
        lt(t.$slots, "hint", {}, () => [
          M($(e.hint), 1)
        ])
      ])) : T("", !0),
      e.cta ? (l(), N(c(F), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (i) => t.$emit("cta"))
      }, or({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: L(({ class: i }) => [
            y(c(U), {
              icon: e.ctaIcon,
              class: Ce(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : T("", !0)
    ], 8, Za));
  }
});
function Xe() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const to = { class: "kx-head" }, ro = { class: "kx-head-icon" }, ao = { class: "kx-head-actions" }, oo = { class: "muted small" }, io = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, no = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, so = {
  key: 3,
  class: "pim-entity-grid"
}, lo = { class: "pim-card-heading" }, co = { class: "pim-card-icon" }, po = ["title"], uo = ["title"], mo = ["title"], vo = {
  key: 4,
  class: "pim-more"
}, fo = /* @__PURE__ */ _e({
  __name: "Catalogs",
  setup(e) {
    const t = kr(), r = k(""), i = k([]), n = k({}), d = k(!0), u = k(""), v = k(), h = Xe(), C = R(() => i.value.filter((w) => w.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function A(w, V, E = V + "s") {
      return `${w.toLocaleString()} ${w === 1 ? V : E}`;
    }
    function S(w) {
      const V = n.value[w.catalog_id];
      if (V && "error" in V) return "Counts unavailable: " + V.error;
      const E = w.product_count ?? V?.products;
      return [
        E === void 0 ? "" : A(E, "product"),
        V ? A(V.attributes, "field") : "",
        V ? A(V.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function O(w) {
      try {
        const [V, E] = await Promise.all([
          G.schema(w.catalog_id),
          w.product_count === void 0 ? G.query(w.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [w.catalog_id, { attributes: Object.keys(V.attributes).length, families: Object.keys(V.families).filter((J) => J !== "generic").length, products: w.product_count ?? E?.total }];
      } catch (V) {
        return [w.catalog_id, { error: V instanceof Error ? V.message : "the catalog could not be read" }];
      }
    }
    async function x(w) {
      const V = h();
      d.value = !0, u.value = "";
      try {
        const E = await G.listCatalogs(w), J = await Promise.all(E.catalogs.map(O));
        if (!V()) return;
        i.value = w == null ? E.catalogs : [...i.value, ...E.catalogs], v.value = E.after, n.value = { ...w == null ? {} : n.value, ...Object.fromEntries(J) };
      } catch (E) {
        V() && (u.value = E instanceof Error ? E.message : "Could not load catalogs.");
      } finally {
        V() && (d.value = !1);
      }
    }
    const z = Ze("component.meta.changed", () => {
      x();
    });
    return vt(x), Pe(() => {
      z(), h();
    }), (w, V) => (l(), p(P, null, [
      f("header", to, [
        f("div", ro, [
          y(c(U), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        V[3] || (V[3] = f("div", { class: "kx-head-text" }, [
          f("h1", { class: "kx-title" }, "Products"),
          f("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        f("div", ao, [
          f("span", oo, $(A(i.value.length, "catalog")), 1),
          y(c(ke), {
            modelValue: r.value,
            "onUpdate:modelValue": V[0] || (V[0] = (E) => r.value = E),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      d.value && !i.value.length ? (l(), p("div", io, "Loading…")) : u.value ? (l(), p("div", no, [
        M($(u.value) + " ", 1),
        y(c(F), {
          type: "button",
          onClick: V[1] || (V[1] = (E) => x()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            V[4] || (V[4] = M(" Retry", -1))
          ]),
          _: 1
        })
      ])) : i.value.length === 0 ? (l(), N(Ge, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (l(), p("div", so, [
        (l(!0), p(P, null, q(C.value, (E) => (l(), p("article", {
          key: E.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          y(c(F), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (E.title || "Untitled catalog"),
            onClick: (J) => c(we)({ name: "catalog", id: E.catalog_id })
          }, {
            default: L(() => [
              f("span", lo, [
                f("span", co, [
                  y(c(U), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                f("span", {
                  class: "kx-card-name pim-one-line",
                  title: E.title
                }, $(E.title || "Untitled catalog"), 9, po)
              ]),
              E.description ? (l(), p("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: E.description
              }, $(E.description), 9, uo)) : T("", !0),
              f("span", {
                class: "pim-card-meta pim-one-line",
                title: S(E)
              }, $(S(E) || "Counting…"), 9, mo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          E.access.admin && c(t) ? (l(), N(c(F), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (E.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (J) => c(Et)(E.catalog_id)
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : T("", !0)
        ]))), 128)),
        C.value.length ? T("", !0) : (l(), N(Ge, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      v.value != null ? (l(), p("div", vo, [
        y(c(F), {
          type: "button",
          disabled: d.value,
          onClick: V[2] || (V[2] = (E) => x(v.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            V[5] || (V[5] = M(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : T("", !0)
    ], 64));
  }
}), Pt = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function ho(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const i = r.indexOf(".");
    i > 0 && t.add(r.slice(0, i));
  }
  return t;
}
function go(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function wr(e) {
  const t = ho(e), r = e.plugins.filter((n) => n.active && !n.problem).flatMap((n) => n.placements ?? []).filter((n) => e.access[n.access] === !0).filter((n) => !n.aspects?.length || n.aspects.some((d) => t.has(d))).sort(go), i = Pt();
  for (const n of r)
    switch (n.slot) {
      case "panel":
        i.panels.push(n);
        break;
      case "column":
        i.columns.push(n);
        break;
      case "action":
        i.actions.push(n);
        break;
      case "editor":
        n.type_ref && !(n.type_ref in i.editors) && (i.editors[n.type_ref] = n.tag);
        break;
      case "link":
        if (n.kind && (n.target === "picker" || n.target === "detail")) {
          const d = i.links[n.kind] ??= {};
          d[n.target] ??= n.tag;
        }
        break;
    }
  return i;
}
function xo(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const kt = /* @__PURE__ */ new Map();
function qe(e) {
  let t = kt.get(e);
  return t || (t = Promise.resolve().then(() => qr(e)).then(() => !0, () => (kt.delete(e), !1)), kt.set(e, t)), t;
}
const bo = { class: "pim-stack tight" }, yo = ["schema", "config"], ko = {
  key: 1,
  class: "muted small",
  role: "status"
}, wo = /* @__PURE__ */ _e({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, n = k("pending");
    async function d() {
      n.value = "pending", n.value = await qe("wc-schema-form") ? "ready" : "failed";
    }
    Ke(d);
    function u(v) {
      const h = v.detail;
      h && typeof h == "object" && !Array.isArray(h) && i("update:modelValue", h);
    }
    return (v, h) => (l(), p("div", bo, [
      n.value === "ready" ? (l(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: u
      }, null, 40, yo)) : n.value === "pending" ? (l(), p("span", ko, "Filters are loading.")) : (l(), N(c(Qr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: L(() => [
          h[2] || (h[2] = M("Filters could not be loaded. ", -1)),
          y(c(F), {
            type: "button",
            onClick: d,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: L(() => [...h[1] || (h[1] = [
              M("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      y(c(F), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: h[0] || (h[0] = (C) => i("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: L(() => [
          y(c(U), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          h[3] || (h[3] = M(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function Cr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function Co(e, t) {
  if (!e) return "";
  if (!t) return Cr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Nt(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function Qe(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const i = -e.e, n = t.padStart(i + 1, "0");
  return r + n.slice(0, n.length - i) + "." + n.slice(n.length - i);
}
function rr(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function zt(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function _o(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, i = t?.type.endsWith(":money") ?? !1;
  if (!i && r === void 0) return Qe(e);
  const n = Math.max(0, -e.e), d = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !n ? {} : { maximumFractionDigits: Math.max(r ?? 0, n) } }, u = Number(Qe(e)), v = zt(t);
  return v ? /^[A-Za-z]{3}$/.test(v) ? new Intl.NumberFormat(void 0, { style: "currency", currency: v, ...d }).format(u) : new Intl.NumberFormat(void 0, d).format(u) + " " + v : new Intl.NumberFormat(void 0, { ...d, useGrouping: i }).format(u);
}
const So = { active: "Active", draft: "Draft", archived: "Archived" };
function Fe(e) {
  return So[e] ?? Y(e);
}
function _r(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function Y(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
const $o = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/;
function ar(e, t, r) {
  if ((t?.form === "int" || t?.form === "dec") && typeof r == "string" && !$o.test(r)) return "Enter a number.";
  const i = e.message ?? e.code ?? "The catalog did not accept this value.", n = e.attribute && i.startsWith(e.attribute + ": ") ? i.slice(e.attribute.length + 2) : i;
  return n[0].toUpperCase() + n.slice(1);
}
function Lt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function dt(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function Vo(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, i = Object.keys(t);
  return typeof r == "string" && i.includes(r) ? [r, ...i.filter((n) => n !== r)] : i;
}
function Eo(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Sr(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e.declaration.aspects ?? []) {
    t.set(i.namespace, t.size);
    for (const n of i.attributes ?? []) t.set(i.namespace + "." + n.code, t.size);
  }
  const r = (i) => t.get(i) ?? Number.MAX_SAFE_INTEGER;
  return (i, n) => r(i) - r(n) || i.localeCompare(n);
}
function zo(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((i) => t.includes(i))).map((r) => r.id);
}
function st(e) {
  return e.type.endsWith(":date");
}
function Je(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function ut(e, t, r) {
  if (e == null) return "";
  const i = (n) => {
    if (n == null) return "";
    if (typeof n == "object" && "ref" in n) {
      const d = n;
      if (d.ref[0] === "term") {
        const u = Lt(d), v = d.ref[1].slice(0, d.ref[1].indexOf(":")), h = t?.[v]?.find((C) => C.code === u);
        return h ? $r(h) : u;
      }
      return "Linked " + Y(d.ref[0]).toLocaleLowerCase();
    }
    if (typeof n == "object" && "v" in n) {
      const d = n;
      return Qe(d.v) + " " + d.u;
    }
    return typeof n == "object" && "m" in n ? _o(n, r) : typeof n == "boolean" ? n ? "Yes" : "No" : typeof n == "object" ? JSON.stringify(n) : r?.form === "time" ? Co(String(n), st(r)) : Nt(String(n), "Linked record");
  };
  return Array.isArray(e) ? e.map(i).join(", ") : i(e);
}
function $r(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function To(e, t, r, i, n) {
  const d = ut(t, n, i), u = ut(r, n, i);
  return !u && d ? `${e} cleared (was ${d})` : d ? `${e}: ${d} → ${u}` : `${e} set to ${u}`;
}
const Oo = { class: "kx-head pim-head" }, Io = { class: "kx-head-icon" }, Ao = { class: "kx-head-text" }, Po = ["title"], No = ["title"], Lo = { class: "kx-head-actions" }, Ro = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, jo = { class: "pim-toolbar-end" }, Mo = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, Uo = { class: "small muted" }, Fo = {
  key: 0,
  class: "pim-selection"
}, Bo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Do = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, qo = {
  key: 3,
  class: "pim-table"
}, Ho = {
  key: 4,
  class: "pim-table"
}, Wo = { class: "pim-grid" }, Jo = {
  key: 0,
  class: "pim-select-col"
}, Ko = ["aria-sort"], Yo = {
  key: 0,
  class: "pim-select-col"
}, Go = ["title"], Qo = ["title"], Zo = { class: "num muted" }, Xo = { class: "pim-table-foot" }, ei = ["title"], ti = { class: "row pim-foot-pages" }, ri = { class: "pim-stack tight" }, ai = { class: "pim-stack tight" }, oi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ii = { class: "pim-dialog-actions" }, ni = /* @__PURE__ */ _e({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = kr();
    function i(s, o, a = o + "s") {
      return s + " " + (s === 1 ? o : a);
    }
    const n = R(() => [i(Object.keys(t.schema.attributes).length, "field"), i(Object.keys(t.schema.families).filter((s) => s !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), d = k([]), u = k(), v = R(() => u.value === void 0 ? d.value.length + " on this page" : i(u.value, "product") + " · " + d.value.length + " on this page"), h = k(!0), C = k(""), A = k(""), S = k(""), O = k(""), x = k(!1), z = k(!1), w = k(""), V = k(""), E = k(!1), J = k([]), X = k(), I = k(), Q = k(0), re = k([]), te = k([]), Se = k([]), B = k({}), pe = Xe(), $e = R(() => d.value.map((s) => s.product_id)), de = R(() => t.slots.actions.filter((s) => s.target === "selection")), H = R(() => Se.value.filter((s) => t.schema.declaration.scopes?.includes(s.id)));
    function Ie(s) {
      return { type: "object", properties: Object.fromEntries(Object.entries(s.filters).flatMap(([o, a]) => a.ops.map((g) => [o + "." + g, {
        title: Y(o) + " " + g,
        ...g === "in" ? { type: "array", items: { type: a.type === "integer" ? "integer" : "string" } } : { type: a.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function Ne() {
      return H.value.flatMap((s) => {
        const o = {};
        for (const [a, g] of Object.entries(B.value[s.id] ?? {})) {
          if (g === void 0 || g === "") continue;
          const [j, D] = a.split("."), Z = s.filters[j];
          if (!Z || !Z.ops.includes(D)) throw new Error("Unsupported scope filter: " + a);
          const ze = D === "in" ? g : [g];
          if (!Array.isArray(ze) || !ze.length || ze.some((et) => Z.type === "integer" ? !Number.isSafeInteger(et) : typeof et != "string")) throw new Error("Invalid scope filter: " + a);
          (o[j] ??= {})[D] = g;
        }
        return Object.keys(o).length ? [{ id: s.id, where: o }] : [];
      });
    }
    function he(s, o) {
      B.value = { ...B.value, [s]: o }, ae();
    }
    function ae() {
      X.value = void 0, I.value = void 0, re.value = [], se();
    }
    function Le() {
      X.value = I.value, re.value = [], se();
    }
    function ge(s, o) {
      re.value = o ? [...re.value, s] : re.value.filter((a) => a !== s);
    }
    const ue = k(!1), Ve = R(() => Object.keys(t.schema.families).filter((s) => s !== "generic").sort()), ee = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], le = `pim.columns.${t.catalogId}`, ie = R(() => Object.keys(t.schema.attributes).sort(Sr(t.schema))), He = R(() => {
      const s = /* @__PURE__ */ new Map();
      for (const o of ie.value) {
        const a = o.slice(0, o.indexOf("."));
        s.set(a, [...s.get(a) ?? [], o]);
      }
      return [...s.entries()].map(([o, a]) => ({ aspect: o, codes: a }));
    });
    function Re() {
      return ie.value.filter((s) => t.schema.attributes[s].index !== "none").slice(0, 4);
    }
    function je() {
      try {
        const s = localStorage.getItem(le), o = s ? JSON.parse(s) : null;
        return Array.isArray(o) ? o.filter((a) => typeof a == "string" && a in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const ne = k(je() ?? Re()), me = k(!1), xe = k({});
    function be(s, o) {
      const a = ne.value.filter((g) => g !== s);
      o && a.push(s), ne.value = ie.value.filter((g) => a.includes(g)).slice(0, 12), m.value && !ne.value.includes(m.value.field) && (m.value = void 0);
      try {
        localStorage.setItem(le, JSON.stringify(ne.value));
      } catch {
      }
      ae();
    }
    const ce = R(() => Object.fromEntries(t.schema.dimensions.map((s) => [s.name, s.members[0]])));
    function Ee(s) {
      const o = t.schema.attributes[s];
      if (!o || o.cardinality !== "one" || !["key", "number"].includes(o.index)) return !1;
      if (!o.scope.length) return !0;
      const a = t.schema.dimensions.filter((g) => o.scope.includes(g.name)).map((g) => g.name + "=" + ce.value[g.name]).join(";");
      return o.index_contexts.includes(a);
    }
    const m = k();
    function b(s) {
      m.value = m.value?.field !== s ? { field: s, dir: "asc" } : m.value.dir === "asc" ? { field: s, dir: "desc" } : void 0, ae();
    }
    function W(s) {
      const o = t.schema.attributes[s].scope;
      return o.length ? { ctx: Object.fromEntries(o.map((a) => [a, ce.value[a]])) } : {};
    }
    function _(s, o) {
      return ut(s.values?.[o], xe.value, t.schema.attributes[o]);
    }
    async function oe() {
      const s = /* @__PURE__ */ new Set();
      for (const a of ne.value) {
        const g = t.schema.attributes[a]?.vocabulary;
        g && s.add(g);
      }
      const o = await Promise.all([...s].filter((a) => !xe.value[a]).map(async (a) => [a, (await G.termsPage(t.catalogId, a)).terms]));
      o.length && (xe.value = { ...xe.value, ...Object.fromEntries(o) });
    }
    async function se() {
      const s = pe();
      h.value = !0, C.value = "";
      try {
        const o = { limit: 100, count: !0, columns: ne.value, context: ce.value, ...X.value == null ? {} : { after: X.value } };
        A.value.trim() && (o.text = A.value.trim()), S.value && (o.family = S.value), O.value && (o.status = O.value), m.value && (o.sort = { ...m.value, ...W(m.value.field) });
        const a = Ne();
        a.length && (o.scopes = a);
        const g = !!(o.text || o.family || o.status || o.scopes || o.after), [j] = await Promise.all([G.query(t.catalogId, o), oe()]);
        if (!s()) return;
        d.value = j.items, ue.value = g, I.value = j.after, Q.value++, u.value = j.total;
      } catch (o) {
        s() && (C.value = o instanceof Error ? o.message : "Could not load products.");
      } finally {
        s() && (h.value = !1);
      }
    }
    async function Me() {
      const s = w.value.trim();
      if (s) {
        E.value = !0, C.value = "";
        try {
          const a = (await G.apply(t.catalogId, [{ product: { sku: s }, create: V.value ? { family: V.value } : {} }])).outcomes[0];
          if (a?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!a || a.outcome !== "created") throw new Error(a?.findings?.[0]?.message || `product ${a?.outcome ?? "not created"}`);
          z.value = !1, w.value = "", we({ name: "product", id: t.catalogId, product: a.product_id });
        } catch (o) {
          C.value = o instanceof Error ? o.message : "Could not create the product.";
        } finally {
          E.value = !1;
        }
      }
    }
    async function ft() {
      const s = await Promise.all(t.slots.columns.map(async (o) => await qe(o.tag) ? o.tag : null));
      J.value = s.filter((o) => o !== null), te.value = (await Promise.all(de.value.map(async (o) => await qe(o.tag) ? o.tag : null))).filter((o) => o !== null);
    }
    let We;
    ve(A, () => {
      pe(), clearTimeout(We), We = setTimeout(ae, 250);
    }), ve([S, O], ae), ve(() => t.schema.schema_generation, () => {
      m.value && !Ee(m.value.field) && (m.value = void 0), ae();
    }), ve(() => t.schema.access.write, (s) => {
      s || (z.value = !1);
    }), Ke(async () => {
      try {
        Se.value = (await G.schemaOptions(t.catalogId)).scopes;
      } catch (s) {
        C.value = s instanceof Error ? s.message : "Could not load scope filters.";
      }
      ft();
    });
    const ht = Ze(`component.${t.catalogId}`, () => {
      G.invalidateTerms(t.catalogId), xe.value = {}, se();
    });
    return vt(se), Pe(() => {
      ht(), clearTimeout(We), pe();
    }), (s, o) => (l(), p(P, null, [
      f("header", Oo, [
        y(c(F), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: o[0] || (o[0] = (a) => c(we)({ name: "catalogs" }))
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", Io, [
          y(c(U), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", Ao, [
          f("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, $(e.title || "Untitled catalog"), 9, Po),
          f("p", {
            class: "kx-head-sub",
            title: n.value
          }, $(n.value), 9, No)
        ]),
        f("div", Lo, [
          y(c(ke), {
            modelValue: A.value,
            "onUpdate:modelValue": o[1] || (o[1] = (a) => A.value = a),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          lt(s.$slots, "default"),
          e.schema.access.write ? (l(), N(c(F), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: o[2] || (o[2] = (a) => z.value = !0)
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              o[14] || (o[14] = M(" New product", -1))
            ]),
            _: 1
          })) : T("", !0)
        ])
      ]),
      f("div", Ro, [
        y(c(De), {
          modelValue: S.value,
          "onUpdate:modelValue": o[3] || (o[3] = (a) => S.value = a),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...Ve.value.map((a) => ({ value: a, label: c(Y)(a) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        y(c(De), {
          modelValue: O.value,
          "onUpdate:modelValue": o[4] || (o[4] = (a) => O.value = a),
          "aria-label": "Status",
          placeholder: "Any status",
          options: ee,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        y(c(F), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": me.value,
          onClick: o[5] || (o[5] = (a) => me.value = !me.value)
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            o[15] || (o[15] = M(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        H.value.length ? (l(), N(c(F), {
          key: 0,
          type: "button",
          "aria-expanded": x.value,
          "aria-controls": "scope-filters",
          onClick: o[6] || (o[6] = (a) => x.value = !x.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            o[16] || (o[16] = M(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : T("", !0),
        f("span", jo, [
          e.schema.access.admin && c(r) ? (l(), p(P, { key: 0 }, [
            y(c(F), {
              severity: "secondary",
              text: "",
              onClick: o[7] || (o[7] = (a) => c(Et)(e.catalogId))
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                o[17] || (o[17] = M(" Settings", -1))
              ]),
              _: 1
            }),
            y(c(F), {
              severity: "secondary",
              text: "",
              onClick: o[8] || (o[8] = (a) => c(Et)(e.catalogId, "form-layout"))
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                o[18] || (o[18] = M(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : T("", !0)
        ])
      ]),
      y(c(Yr), {
        visible: me.value,
        "onUpdate:visible": o[9] || (o[9] = (a) => me.value = a),
        header: "Columns",
        position: "right"
      }, {
        default: L(() => [
          (l(!0), p(P, null, q(He.value, (a) => (l(), p("section", {
            key: a.aspect,
            class: "pim-column-group"
          }, [
            f("h3", null, $(c(Y)(a.aspect)), 1),
            (l(!0), p(P, null, q(a.codes, (g) => (l(), p("label", {
              key: g,
              class: "pim-column-option"
            }, [
              y(c(Mt), {
                binary: "",
                "model-value": ne.value.includes(g),
                "onUpdate:modelValue": (j) => be(g, j)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              M(" " + $(c(Y)(g)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      Rr(f("div", Mo, [
        (l(!0), p(P, null, q(H.value, (a) => (l(), p("section", {
          key: a.id,
          class: "pim-table pim-scope-filters"
        }, [
          f("h2", Uo, $(c(Nt)(a.title, "Scope")) + " filters", 1),
          y(wo, {
            schema: Ie(a),
            "model-value": B.value[a.id] ?? {},
            "onUpdate:modelValue": (g) => he(a.id, g)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [jr, x.value]
      ]),
      re.value.length ? (l(), p("div", Fo, [
        f("span", null, $(re.value.length) + " selected", 1),
        (l(!0), p(P, null, q(de.value.filter((a) => te.value.includes(a.tag)), (a) => (l(), N(fe(a.tag), {
          key: a.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(re.value.filter((g) => $e.value.includes(g))),
          target: "selection",
          onDone: se
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : T("", !0),
      C.value && !z.value ? (l(), p("div", Bo, $(C.value), 1)) : T("", !0),
      h.value ? (l(), p("div", Do, "Loading…")) : d.value.length === 0 ? (l(), p("div", qo, [
        ue.value ? (l(), N(Ge, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (l(), N(Ge, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (l(), p("div", Ho, [
        f("table", Wo, [
          f("thead", null, [
            f("tr", null, [
              de.value.length ? (l(), p("th", Jo, [...o[19] || (o[19] = [
                f("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : T("", !0),
              o[20] || (o[20] = f("th", null, "SKU", -1)),
              (l(!0), p(P, null, q(ne.value, (a) => (l(), p("th", {
                key: a,
                class: Ce({ num: c(rr)(e.schema.attributes[a]) }),
                "aria-sort": m.value?.field === a ? m.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                Ee(a) ? (l(), N(c(F), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(Y)(a),
                  onClick: (g) => b(a)
                }, {
                  default: L(() => [
                    f("span", null, $(c(Y)(a)), 1),
                    y(c(U), {
                      icon: m.value?.field !== a ? "tabler:arrows-sort" : m.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (l(), p(P, { key: 1 }, [
                  M($(c(Y)(a)), 1)
                ], 64))
              ], 10, Ko))), 128)),
              o[21] || (o[21] = f("th", null, "Family", -1)),
              o[22] || (o[22] = f("th", null, "Status", -1)),
              o[23] || (o[23] = f("th", { class: "num" }, "Version", -1)),
              (l(!0), p(P, null, q(e.slots.columns, (a) => (l(), p("th", {
                key: a.tag,
                class: "num"
              }, $(a.title), 1))), 128))
            ])
          ]),
          f("tbody", null, [
            (l(!0), p(P, null, q(d.value, (a) => (l(), p("tr", {
              key: a.product_id
            }, [
              de.value.length ? (l(), p("td", Yo, [
                y(c(Mt), {
                  "aria-label": "Select " + a.sku,
                  "model-value": re.value.includes(a.product_id),
                  "onUpdate:modelValue": (g) => ge(a.product_id, g),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : T("", !0),
              f("td", null, [
                y(c(F), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: a.sku,
                  title: a.sku,
                  onClick: (g) => c(we)({ name: "product", id: e.catalogId, product: a.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (l(!0), p(P, null, q(ne.value, (g) => (l(), p("td", {
                key: g,
                class: Ce({ muted: !_(a, g), num: c(rr)(e.schema.attributes[g]) }),
                title: _(a, g)
              }, $(_(a, g) || "—"), 11, Go))), 128)),
              f("td", {
                title: c(Y)(a.family)
              }, $(c(Y)(a.family)), 9, Qo),
              f("td", null, [
                y(c(Be), {
                  class: "kx-tag-sm",
                  severity: c(_r)(a.status)
                }, {
                  default: L(() => [
                    M($(c(Fe)(a.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              f("td", Zo, "v" + $(a.version), 1),
              (l(!0), p(P, null, q(e.slots.columns, (g) => (l(), p("td", {
                key: g.tag,
                class: "num"
              }, [
                J.value.includes(g.tag) ? (l(), N(fe(g.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify($e.value),
                  "product-id": a.product_id,
                  revision: Q.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : T("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        f("div", Xo, [
          f("span", {
            class: "pim-foot-count",
            title: v.value
          }, $(v.value), 9, ei),
          f("span", ti, [
            y(c(F), {
              type: "button",
              disabled: h.value || X.value === void 0,
              onClick: ae,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                o[24] || (o[24] = f("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            y(c(F), {
              type: "button",
              disabled: h.value || I.value == null,
              onClick: Le,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: L(() => [
                o[25] || (o[25] = f("span", { class: "pim-foot-label" }, "Next page", -1)),
                y(c(U), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      y(c(Gr), {
        visible: z.value,
        modal: "",
        draggable: !1,
        closable: !E.value,
        "close-on-escape": !E.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": o[13] || (o[13] = (a) => z.value = a)
      }, {
        default: L(() => [
          f("form", {
            class: "pim-stack",
            onSubmit: ir(Me, ["prevent"])
          }, [
            f("label", ri, [
              o[26] || (o[26] = f("span", { class: "small muted" }, "SKU", -1)),
              y(c(ke), {
                modelValue: w.value,
                "onUpdate:modelValue": o[10] || (o[10] = (a) => w.value = a),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            f("label", ai, [
              o[27] || (o[27] = f("span", { class: "small muted" }, "Family", -1)),
              y(c(De), {
                modelValue: V.value,
                "onUpdate:modelValue": o[11] || (o[11] = (a) => V.value = a),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...Ve.value.map((a) => ({ value: a, label: c(Y)(a) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            C.value ? (l(), p("div", oi, $(C.value), 1)) : T("", !0),
            f("div", ii, [
              y(c(F), {
                type: "button",
                disabled: E.value,
                onClick: o[12] || (o[12] = (a) => z.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: L(() => [...o[28] || (o[28] = [
                  M("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              y(c(F), {
                type: "submit",
                disabled: E.value || !w.value.trim()
              }, {
                default: L(() => [...o[29] || (o[29] = [
                  M("Create", -1)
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
}), si = { class: "kx-head" }, li = { class: "kx-head-icon" }, ci = { class: "kx-head-text" }, pi = { class: "kx-title" }, di = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ui = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, mi = /* @__PURE__ */ _e({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = k(null), i = k(Pt()), n = k(""), d = k(""), u = k([]), v = Xe(), h = R(() => i.value.actions.filter((O) => O.target === "catalog"));
    async function C(O) {
      const x = await Promise.all(h.value.map(async (z) => await qe(z.tag) ? z.tag : null));
      O() && (u.value = x.filter((z) => z !== null));
    }
    async function A() {
      const O = v();
      d.value = "";
      try {
        const [x, z] = await Promise.all([G.schema(t.catalogId), G.catalogSummary(t.catalogId)]);
        if (!O()) return;
        r.value = x, i.value = wr(x), n.value = z.title || "Untitled catalog", C(O);
      } catch (x) {
        O() && (d.value = x instanceof Error ? x.message : "Could not load the catalog.");
      }
    }
    const S = Ze(`component.${t.catalogId}`, () => {
      A();
    });
    return vt(A), Pe(() => {
      S(), v();
    }), (O, x) => r.value ? (l(), N(ni, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: i.value,
      title: n.value
    }, {
      default: L(() => [
        (l(!0), p(P, null, q(h.value, (z) => (l(), p(P, {
          key: z.tag
        }, [
          u.value.includes(z.tag) ? (l(), N(fe(z.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: A,
            onNavigate: c(Vt)
          }, null, 40, ["catalog-id", "onNavigate"])) : T("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (l(), p(P, { key: 1 }, [
      f("header", si, [
        y(c(F), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: x[0] || (x[0] = (z) => c(we)({ name: "catalogs" }))
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", li, [
          y(c(U), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", ci, [
          f("h1", pi, $(n.value || "Catalog"), 1),
          x[1] || (x[1] = f("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      d.value ? (l(), p("div", di, [
        M($(d.value) + " ", 1),
        y(c(F), {
          type: "button",
          onClick: A,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            x[2] || (x[2] = M(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (l(), p("div", ui, "Loading…"))
    ], 64));
  }
}), vi = { class: "pim-stack tight" }, fi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, hi = /* @__PURE__ */ _e({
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
    const r = e, i = t, n = k([]), d = k(), u = k(""), v = k(!1), h = Xe(), C = R(() => r.attribute.cardinality !== "one"), A = R(() => Je(r.attribute, r.modelValue).map((x) => typeof x == "string" ? x : Lt(x))), S = R(() => {
      const x = n.value.filter((w) => !w.retired || A.value.includes(w.code)).map((w) => ({ value: w.code, label: $r(w) })), z = new Set(x.map((w) => w.value));
      return [...A.value.filter((w) => !z.has(w)).map((w) => ({ value: w, label: w })), ...x];
    });
    async function O(x) {
      const z = h();
      u.value = "", v.value = !0;
      try {
        const w = await G.termsPage(r.catalogId, r.attribute.vocabulary, x);
        if (!z()) return;
        n.value = x ? [...n.value, ...w.terms] : w.terms, d.value = w.next;
      } catch (w) {
        z() && (u.value = w instanceof Error ? w.message : "Could not load the choices.");
      } finally {
        z() && (v.value = !1);
      }
    }
    return ve(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      O();
    }, { immediate: !0 }), Pe(() => {
      h();
    }), (x, z) => (l(), p("div", vi, [
      e.readonly ? (l(), p("p", {
        key: 0,
        class: Ce(["pim-read", { muted: !A.value.length }])
      }, $(S.value.filter((w) => A.value.includes(w.value)).map((w) => w.label).join(", ") || "Not set"), 3)) : (l(), N(fe(C.value ? c(oa) : c(De)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": C.value ? A.value : A.value[0],
        options: S.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: C.value ? "chip" : void 0,
        placeholder: C.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: v.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": z[1] || (z[1] = (w) => i("update:modelValue", C.value ? w ?? [] : w ?? void 0))
      }, or({ _: 2 }, [
        d.value ? {
          name: "footer",
          fn: L(() => [
            y(c(F), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: v.value,
              onClick: z[0] || (z[0] = ir((w) => O(d.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      u.value ? (l(), p("div", fi, $(u.value), 1)) : T("", !0)
    ]));
  }
});
function gi(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((i) => [i, r[i] ?? "*"])));
}
function xi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const bi = {
  key: 1,
  class: "pim-stack"
}, yi = {
  key: 3,
  class: "row"
}, ki = {
  key: 4,
  class: "pim-money"
}, wi = {
  class: "pim-currency",
  "aria-hidden": "true"
}, Ci = {
  key: 6,
  class: "pim-quantity"
}, _i = {
  key: 9,
  class: "pim-media muted"
}, Si = {
  key: 10,
  class: "pim-picker"
}, $i = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Vi = {
  key: 1,
  class: "pim-chips"
}, Ei = {
  key: 2,
  class: "pim-read muted"
}, zi = ["inert"], Ti = {
  key: 0,
  class: "pim-chips"
}, Oi = ["value"], Ii = {
  key: 2,
  class: "muted small"
}, Ai = ["id"], Pi = /* @__PURE__ */ _e({
  __name: "FieldControl",
  props: {
    catalogId: {},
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
    const r = e, i = t, n = k(!1);
    Ke(async () => {
      dt(r.attribute) === "component" && (n.value = await qe("wc-component-picker"));
    });
    function d(m) {
      const W = m.detail?.thread_id;
      if (!W) {
        H(C.value ? ee.value : void 0);
        return;
      }
      const _ = { ref: ["component", W] };
      H(C.value ? [...ee.value.filter((oe) => oe.ref[1] !== W), _] : _);
    }
    const u = R(() => r.attribute), v = R(() => dt(u.value)), h = R(() => Je(u.value, r.modelValue).map((m) => typeof m == "string" ? m : Lt(m))), C = R(() => u.value.cardinality !== "one"), A = R(() => r.readonly && !r.editorTag && u.value.form !== "ref"), S = R(() => {
      const m = r.modelValue;
      return ut(m, void 0, u.value);
    }), O = R(() => {
      const m = Je(u.value, r.modelValue).length;
      return (m ? m + (m === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), x = R(() => r.inputId ?? "f-" + u.value.id), z = R(() => Array.isArray(r.modelValue) ? r.modelValue : []), w = k([]);
    let V = 0, E = null;
    ve(() => r.modelValue, () => {
      w.value = E?.length === z.value.length ? E : z.value.map((m, b) => w.value[b] ?? V++), E = null;
    }, { immediate: !0 });
    function J(m, b) {
      const W = [...z.value];
      W[m] = b, H(W);
    }
    function X() {
      const m = u.value.form === "record" ? {} : u.value.form === "bool" ? !1 : u.value.form === "int" || u.value.form === "dec" ? 0 : "";
      E = [...w.value, V++], H([...z.value, m]);
    }
    const I = /* @__PURE__ */ new Set();
    function Q(m, b) {
      b ? I.delete(m) : I.add(m), i("validity", I.size === 0);
    }
    function re(m) {
      I.delete(w.value[m]), i("validity", I.size === 0), E = w.value.filter((b, W) => W !== m), H(z.value.filter((b, W) => W !== m));
    }
    const te = k(""), Se = R(() => te.value || r.problem || ""), B = R(() => Se.value ? { "aria-invalid": !0, "aria-describedby": x.value + "-problem" } : {}), pe = k("");
    let $e = "";
    ve(() => r.modelValue, (m) => {
      const b = JSON.stringify(m ?? {}, null, 1);
      b !== $e && ($e = b, pe.value = b, te.value = "", u.value.form === "record" && !C.value && i("validity", !0));
    }, { immediate: !0 });
    function de(m) {
      pe.value = m;
      try {
        const b = xi(m);
        $e = JSON.stringify(b, null, 1), te.value = "", i("validity", !0), H(b);
      } catch (b) {
        te.value = b instanceof Error ? b.message : "Enter a JSON object.", i("validity", !1);
      }
    }
    function H(m) {
      i("update:modelValue", m);
    }
    const Ie = R(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Ne = R(() => {
      const m = r.modelValue;
      return m == null ? "" : typeof m == "string" || typeof m == "number" ? String(m) : Qe(m);
    }), he = R(() => Vo(u.value)), ae = R(() => {
      const m = r.modelValue;
      if (m && typeof m == "object" && "v" in m) {
        const b = m;
        return { amount: Qe(b.v), unit: b.u };
      }
      if (typeof m == "string") {
        const [b, W] = m.split(/\s+/);
        return { amount: b ?? "", unit: W ?? he.value[0] ?? "" };
      }
      return { amount: "", unit: he.value[0] ?? "" };
    });
    function Le(m, b) {
      H(m.trim() === "" ? void 0 : `${m.trim()} ${b}`);
    }
    const ge = k(""), ue = k([]), Ve = k(""), ee = R(() => Je(u.value, r.modelValue).filter((m) => !!m && typeof m == "object" && "ref" in m)), le = k({});
    async function ie() {
      const m = typeof ge.value == "string" ? ge.value.trim() : "";
      if (!m) {
        ue.value = [];
        return;
      }
      try {
        ue.value = (await G.query(r.catalogId, { text: m, limit: 8 })).items;
      } catch (b) {
        Ve.value = b instanceof Error ? b.message : "Could not search products.";
      }
    }
    function He(m) {
      le.value[m.product_id] = m.sku;
      const b = { ref: ["product", m.product_id] };
      H(C.value ? [...ee.value.filter((W) => W.ref[1] !== m.product_id), b] : b), ge.value = "", ue.value = [];
    }
    function Re(m) {
      const b = ee.value.filter((W) => W.ref[1] !== m);
      H(C.value ? b : void 0);
    }
    async function je() {
      for (const m of ee.value)
        if (!le.value[m.ref[1]])
          try {
            le.value[m.ref[1]] = (await G.product(r.catalogId, { id: m.ref[1] })).product.sku;
          } catch {
            le.value[m.ref[1]] = m.ref[1];
          }
    }
    Ke(je), ve(ee, je);
    function ne(m) {
      const b = m.split(",").map((_) => _.trim()).filter(Boolean);
      if (!b.length) return H(void 0);
      const W = b.map((_) => ({ ref: [v.value, _] }));
      H(C.value ? W : W[0]);
    }
    const me = R(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, st(u.value) ? 10 : 16) : "");
    function xe(m) {
      if (!m) return H(void 0);
      H(st(u.value) ? m : m + ":00Z");
    }
    const be = R(() => JSON.stringify(r.modelValue ?? null)), ce = R(() => JSON.stringify(r.attribute.config ?? {}));
    function Ee(m) {
      const b = m.detail;
      H(b && typeof b == "object" && "value" in b ? b.value : b);
    }
    return (m, b) => {
      const W = Mr("FieldControl", !0);
      return l(), p(P, null, [
        A.value ? (l(), p("p", {
          key: 0,
          class: Ce(["pim-read", { muted: !S.value }])
        }, $(S.value || "Not set"), 3)) : C.value && e.attribute.form !== "ref" && !e.editorTag ? (l(), p("div", bi, [
          (l(!0), p(P, null, q(z.value, (_, oe) => (l(), p("div", {
            key: w.value[oe],
            class: "row"
          }, [
            y(W, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": x.value + "-" + oe,
              revision: e.revision,
              "model-value": _,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (se) => J(oe, se),
              onValidity: (se) => Q(w.value[oe], se)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            y(c(F), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (oe + 1),
              onClick: (se) => re(oe),
              severity: "secondary",
              outlined: ""
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                b[12] || (b[12] = M(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          y(c(F), {
            type: "button",
            disabled: e.disabled,
            onClick: X,
            severity: "secondary",
            outlined: ""
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              b[13] || (b[13] = M(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (l(), N(fe(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: be.value,
          config: ce.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Ee
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (l(), p("label", yi, [
          y(c(aa), {
            "input-id": x.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": b[0] || (b[0] = (_) => H(_))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          f("span", null, $(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(zt)(e.attribute) ? (l(), p("div", ki, [
          y(c(ke), Te(B.value, {
            id: x.value,
            type: "text",
            inputmode: "decimal",
            value: Ne.value,
            disabled: e.disabled,
            onInput: b[1] || (b[1] = (_) => H(_.target.value === "" ? void 0 : _.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          f("span", wi, $(c(zt)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (l(), N(c(ke), Te({ key: 5 }, B.value, {
          id: x.value,
          type: "text",
          inputmode: "decimal",
          value: Ne.value,
          disabled: e.disabled,
          onInput: b[2] || (b[2] = (_) => H(_.target.value === "" ? void 0 : _.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (l(), p("div", Ci, [
          y(c(ke), Te(B.value, {
            id: x.value,
            type: "text",
            inputmode: "decimal",
            value: ae.value.amount,
            disabled: e.disabled,
            onInput: b[3] || (b[3] = (_) => Le(_.target.value, ae.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          y(c(De), {
            "model-value": ae.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": b[4] || (b[4] = (_) => Le(ae.value.amount, _)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...he.value.map((_) => ({ value: _, label: String(_) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (l(), N(c(ke), Te({ key: 7 }, B.value, {
          id: x.value,
          type: c(st)(e.attribute) ? "date" : "datetime-local",
          value: me.value,
          disabled: e.disabled,
          onInput: b[5] || (b[5] = (_) => xe(_.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && v.value === "term" ? (l(), N(hi, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": x.value,
          label: e.label,
          "onUpdate:modelValue": H
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && v.value === "asset" ? (l(), p("p", _i, [
          y(c(U), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          f("span", null, $(O.value), 1)
        ])) : e.attribute.form === "ref" && v.value === "product" ? (l(), p("div", Si, [
          Ve.value ? (l(), p("div", $i, $(Ve.value), 1)) : T("", !0),
          ee.value.length ? (l(), p("div", Vi, [
            (l(!0), p(P, null, q(ee.value, (_) => (l(), N(c(Be), {
              key: _.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: L(() => [
                M($(le.value[_.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (l(), N(c(F), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (le.value[_.ref[1]] ?? _.ref[1]),
                  onClick: (oe) => Re(_.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: L(() => [
                    y(c(U), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : T("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          e.readonly && !ee.value.length ? (l(), p("p", Ei, "Not set")) : T("", !0),
          !e.disabled && !e.readonly && (C.value || !ee.value.length) ? (l(), N(c(ra), {
            key: 3,
            "input-id": x.value,
            modelValue: ge.value,
            "onUpdate:modelValue": b[6] || (b[6] = (_) => ge.value = _),
            suggestions: ue.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: ie,
            onItemSelect: b[7] || (b[7] = (_) => He(_.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : T("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (v.value === "component" || e.linkTag) ? (l(), p("p", {
          key: 11,
          class: Ce(["pim-read", { muted: !ee.value.length }])
        }, [
          ee.value.length ? e.detailTag ? (l(!0), p(P, { key: 1 }, q(ee.value, (_) => (l(), N(fe(e.detailTag), {
            key: _.ref[1],
            "catalog-id": e.catalogId,
            kind: v.value,
            target: _.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (l(), p(P, { key: 2 }, [
            M($(S.value), 1)
          ], 64)) : (l(), p(P, { key: 0 }, [
            M("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && v.value === "component" && !e.linkTag ? (l(), p("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          C.value ? (l(), p("div", Ti, [
            (l(!0), p(P, null, q(ee.value, (_) => (l(), N(c(Be), {
              key: _.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: L(() => [
                b[14] || (b[14] = M("Linked component", -1)),
                e.disabled ? T("", !0) : (l(), N(c(F), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (oe) => Re(_.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: L(() => [
                    y(c(U), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          n.value ? (l(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: C.value ? "" : ee.value[0]?.ref[1] ?? "" }),
            onChange: d
          }, null, 40, Oi)) : (l(), p("span", Ii, "Component picker is loading."))
        ], 8, zi)) : e.attribute.form === "ref" && e.linkTag ? (l(), N(fe(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: v.value,
          value: be.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Ee
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (l(), N(c(ke), Te({ key: 14 }, B.value, {
          id: x.value,
          value: h.value.join(", "),
          disabled: e.disabled,
          placeholder: v.value + " id",
          onInput: b[8] || (b[8] = (_) => ne(_.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (l(), N(c(Ut), Te({ key: 15 }, B.value, {
          id: x.value,
          rows: "3",
          value: pe.value,
          disabled: e.disabled,
          onInput: b[9] || (b[9] = (_) => de(_.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && Ie.value.length > 80 ? (l(), N(c(Ut), Te({ key: 16 }, B.value, {
          id: x.value,
          rows: "3",
          value: Ie.value,
          disabled: e.disabled,
          onInput: b[10] || (b[10] = (_) => H(_.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (l(), N(c(ke), Te({ key: 17 }, B.value, {
          id: x.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: Ie.value,
          disabled: e.disabled,
          onInput: b[11] || (b[11] = (_) => H(_.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        Se.value ? (l(), p("span", {
          key: 18,
          id: x.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, $(Se.value), 9, Ai)) : T("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (l(!0), p(P, { key: 19 }, q(c(Je)(e.attribute, e.modelValue), (_) => (l(), N(fe(e.detailTag), {
          key: _.ref[1],
          "catalog-id": e.catalogId,
          kind: v.value,
          target: _.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : T("", !0)
      ], 64);
    };
  }
}), Ni = { class: "kx-head pim-head" }, Li = { class: "kx-head-icon" }, Ri = { class: "kx-head-text" }, ji = { class: "pim-title-line" }, Mi = ["title"], Ui = { class: "mono" }, Fi = { class: "kx-head-sub" }, Bi = { class: "kx-head-actions" }, Di = {
  key: 1,
  class: "muted small",
  role: "status"
}, qi = { class: "pim-status-value" }, Hi = ["data-status"], Wi = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Ji = { class: "small muted" }, Ki = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Yi = {
  key: 2,
  class: "kx-loading"
}, Gi = {
  key: 0,
  class: "pim-lineage small muted"
}, Qi = { key: 0 }, Zi = { class: "form pim-product-form" }, Xi = ["data-aspect"], en = { class: "pim-aspect-head" }, tn = { class: "pim-fields" }, rn = { class: "pim-f-label" }, an = ["for"], on = ["title", "aria-label"], nn = {
  key: 0,
  class: "pim-f-note on"
}, sn = {
  key: 1,
  class: "pim-f-note"
}, ln = {
  key: 0,
  class: "pim-extension-panel"
}, cn = { class: "pim-stack" }, pn = { class: "pim-table" }, dn = { class: "pim-group-head" }, un = { class: "pim-card-body pad pim-stack history" }, mn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, vn = {
  key: 1,
  class: "muted small"
}, fn = {
  key: 2,
  class: "muted small",
  role: "status"
}, hn = ["title"], gn = {
  key: 0,
  class: "muted small"
}, xn = { class: "muted small pim-history-by" }, bn = ["datetime"], yn = { class: "pim-table" }, kn = { class: "pim-group-head" }, wn = { class: "pim-card-body pad pim-stack" }, Cn = {
  key: 0,
  class: "muted small"
}, _n = {
  key: 1,
  class: "muted small"
}, Sn = { class: "muted small" }, $n = {
  key: 2,
  class: "small muted pim-findings"
}, Vn = /* @__PURE__ */ _e({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = k(null), i = k(null), n = k(Pt()), d = k([]), u = k(0), v = k({}), h = k(/* @__PURE__ */ new Map()), C = k(/* @__PURE__ */ new Map()), A = k(""), S = k(!1), O = k(!1), x = k(""), z = k(""), w = k(""), V = k(null), E = Xe(), J = k(/* @__PURE__ */ new Set());
    function X(s, o) {
      o ? J.value.delete(B(s)) : J.value.add(B(s));
    }
    const I = R(() => i.value?.product), Q = R(() => {
      const s = i.value?.values["core.name"]?.value;
      return typeof s == "string" && s.trim() ? s : I.value?.sku || "Untitled product";
    }), re = R(() => r.value && I.value ? r.value.families[I.value.family] : void 0), te = R(() => {
      if (!r.value || !I.value || !i.value) return [];
      const s = I.value.product_id, o = i.value.values, a = /* @__PURE__ */ new Map();
      for (const [j, D] of Object.entries(r.value.attributes)) {
        if (o[j]?.owner !== s) continue;
        const Z = j.split(".")[0];
        a.has(Z) || a.set(Z, []), a.get(Z).push([j, D]);
      }
      const g = Sr(r.value);
      return [...a.entries()].sort(([j], [D]) => g(j, D)).map(([j, D]) => ({ aspect: j, attributes: D.sort(([Z], [ze]) => g(Z, ze)) }));
    }), Se = R(() => r.value?.dimensions ?? []);
    function B(s) {
      return gi(s, r.value?.attributes[s]?.scope ?? [], v.value);
    }
    function pe(s) {
      const o = h.value.get(B(s));
      return o ? o.clear ? void 0 : o.value : i.value?.values[s]?.value;
    }
    function $e(s) {
      const o = i.value?.values[s];
      return !o || h.value.has(B(s)) ? "" : o.state === "inherited" ? "inherited" : o.state === "fallback" ? "falls back" : o.state === "default" ? "default" : o.state === "cleared" ? "intentionally empty" : o.source ? "from " + o.source : "";
    }
    function de(s) {
      const o = i.value?.values[s];
      return !r.value?.access.write || !!o && o.state === "inherited";
    }
    function H(s, o) {
      C.value.delete(B(s)), h.value.size || (V.value = I.value?.version ?? null), o === void 0 || o === "" ? h.value.set(B(s), { clear: !0 }) : h.value.set(B(s), { value: o }), h.value = new Map(h.value);
    }
    function Ie(s) {
      h.value.delete(B(s)), C.value.delete(B(s)), h.value = new Map(h.value), J.value.delete(B(s)), h.value.size || (V.value = null);
    }
    function Ne() {
      h.value = /* @__PURE__ */ new Map(), C.value.clear(), J.value.clear(), V.value = null, ie();
    }
    function he(s) {
      if (!r.value) return [];
      const o = Eo(re.value, s), a = zo(r.value, o);
      return a.length ? a : o;
    }
    function ae(s, o) {
      const a = [], g = $e(s);
      return g && a.push(g), o.cardinality !== "one" && !de(s) && a.push(o.cardinality === "set" ? "several" : "in order"), o.scope.length && a.push("per " + o.scope.join(" and ")), a.join(" · ");
    }
    const Le = ["active", "draft", "archived"].map((s) => ({ value: s, label: Fe(s) })), ge = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function ue(s) {
      if (!I.value || S.value || h.value.size) return !1;
      S.value = !0, A.value = "";
      try {
        const a = (await G.apply(t.catalogId, [{ product: { id: I.value.product_id }, expect_version: I.value.version, ...s }])).outcomes[0];
        if (a?.outcome === "updated" || a?.outcome === "unchanged") return !0;
        if (a?.outcome === "conflict")
          return await ie(), A.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const g = a?.findings?.[0];
        return A.value = g?.code && ge[g.code] || g?.message || "The catalog did not accept the change.", !1;
      } catch (o) {
        return A.value = o instanceof Error ? o.message : "Could not change the product.", !1;
      } finally {
        S.value = !1;
      }
    }
    async function Ve(s) {
      s !== I.value?.status && await ue({ status: s }) && await ie();
    }
    async function ee() {
      if (!I.value) return;
      await Ot.confirm({
        header: "Delete product",
        message: `${I.value.sku} “${Q.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await ue({ delete: !0 }) && we({ name: "catalog", id: t.catalogId });
    }
    async function le() {
      if (!(!I.value || !r.value || J.value.size)) {
        S.value = !0, A.value = "", x.value = "", C.value.clear();
        try {
          const s = [], o = [];
          for (const [D, Z] of h.value) {
            const [ze, et] = D.split("|"), Er = r.value.attributes[ze], gt = { attr: ze }, Rt = JSON.parse(et), xt = {};
            for (const bt of Er.scope) Rt[bt] && (xt[bt] = Rt[bt]);
            Object.keys(xt).length && (gt.ctx = xt), Z.clear ? o.push(gt) : s.push({ ...gt, value: Z.value });
          }
          const a = { product: { id: I.value.product_id }, expect_version: V.value ?? I.value.version };
          s.length && (a.set = s), o.length && (a.clear = o);
          const j = (await G.apply(t.catalogId, [a])).outcomes[0];
          if (j?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!j || j.outcome !== "updated" && j.outcome !== "unchanged") {
            const D = (j?.findings ?? []).filter((Z) => !Z.attribute || !h.value.has(B(Z.attribute)) ? !0 : (C.value.set(B(Z.attribute), ar(Z, r.value?.attributes[Z.attribute], pe(Z.attribute))), !1));
            if (C.value.size && !D.length) return;
            throw new Error(D.map((Z) => (Z.attribute ? Y(Z.attribute) + ": " : "") + ar(Z)).join("; ") || "The catalog did not accept the changes.");
          }
          h.value = /* @__PURE__ */ new Map(), V.value = null, x.value = j.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${j.version}`, setTimeout(() => {
            h.value.size === 0 && (x.value = "");
          }, 4e3), await ie();
        } catch (s) {
          A.value = s instanceof Error ? s.message : "Could not save.";
        } finally {
          S.value = !1;
        }
      }
    }
    async function ie() {
      const s = E();
      O.value = !0;
      const o = { ...v.value };
      A.value = "";
      try {
        const a = await G.schema(t.catalogId);
        if (!s()) return;
        for (const D of a.dimensions) o[D.name] || (o[D.name] = D.members[0]);
        const g = await G.product(t.catalogId, { id: t.productId }, Object.keys(o).length ? o : void 0);
        if (!s()) return;
        v.value = o, r.value = a, i.value = g, n.value = wr(a), ft(), oe(), w.value || (w.value = (await G.catalogSummary(t.catalogId)).title), !z.value && te.value.length && (z.value = te.value[0].aspect);
        const j = await Promise.all(xo(n.value).map(async (D) => await qe(D) ? D : null));
        if (!s()) return;
        d.value = j.filter((D) => D !== null);
      } catch (a) {
        if (!s()) return;
        A.value = a instanceof Error ? a.message : "Could not load the product.";
      } finally {
        s() && (O.value = !1);
      }
    }
    function He(s) {
      const o = n.value.editors[s.type];
      return o && d.value.includes(o) ? o : void 0;
    }
    function Re(s) {
      const o = n.value.links[dt(s)]?.picker;
      return o && d.value.includes(o) ? o : void 0;
    }
    function je(s) {
      const o = n.value.links[dt(s)]?.detail;
      return o && d.value.includes(o) ? o : void 0;
    }
    function ne(s, o) {
      v.value = { ...v.value, [s]: o }, ie();
    }
    const me = k(null);
    function xe(s) {
      z.value = s, me.value?.querySelector(`[data-aspect="${s}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const be = R(() => Object.entries(i.value?.readiness ?? {})), ce = k([]), Ee = k({}), m = k(""), b = k({});
    async function W() {
      const s = new Set(ce.value.flatMap((a) => a.attribute && r.value?.attributes[a.attribute]?.vocabulary || [])), o = await Promise.all([...s].map(async (a) => [a, (await G.termsPage(t.catalogId, a)).terms]));
      b.value = Object.fromEntries(o);
    }
    const _ = k("");
    async function oe() {
      m.value = "", _.value = "";
      try {
        ce.value = (await G.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (s) {
        m.value = s instanceof Error ? s.message : "Could not load history.";
        return;
      }
      try {
        await W();
      } catch {
      }
      try {
        Ee.value = await G.principalLabels(ce.value.map((s) => s.actor));
      } catch (s) {
        _.value = s instanceof Error ? s.message : "Could not load names.";
      }
    }
    function se(s) {
      if (s.kind === "value" || s.attribute)
        return To(s.attribute ? Y(s.attribute) : "value", s.before, s.after, s.attribute ? r.value?.attributes[s.attribute] : void 0, b.value);
      switch (s.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(s.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${Fe(String(s.before ?? ""))} → ${Fe(String(s.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return Y(s.kind);
      }
    }
    const Me = k([]);
    async function ft() {
      const s = [];
      let o = I.value?.parent_id;
      for (; o; )
        try {
          const a = await G.product(t.catalogId, { id: o });
          s.unshift({ product_id: a.product.product_id, sku: a.product.sku }), o = a.product.parent_id;
        } catch {
          break;
        }
      Me.value = s;
    }
    function We(s) {
      const o = s.context ? ` for ${s.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", a = s.attribute ? Y(s.attribute) : "";
      return s.code === "missing" ? `${a} is missing${o}` : s.code === "not_authored" ? `${a} needs its own value${o}, not a fallback` : s.code === "check_unavailable" ? "A check could not run" : s.message ?? `${s.code ?? "finding"} ${a}${o}`;
    }
    const ht = Ze(`component.${t.catalogId}`, () => {
      G.invalidateTerms(t.catalogId), u.value++, h.value.size === 0 && ie();
    });
    return vt(ie), Pe(() => {
      ht(), E();
    }), (s, o) => (l(), p(P, null, [
      f("header", Ni, [
        y(c(F), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (w.value || "catalog"),
          onClick: o[0] || (o[0] = (a) => c(we)({ name: "catalog", id: e.catalogId }))
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        f("div", Li, [
          y(c(U), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        f("div", Ri, [
          f("div", ji, [
            f("h1", {
              class: "kx-title pim-one-line",
              title: Q.value
            }, $(Q.value), 9, Mi),
            I.value ? (l(), p(P, { key: 0 }, [
              f("code", Ui, $(I.value.sku), 1),
              y(c(Be), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(Y)(I.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? T("", !0) : (l(), N(c(Be), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(_r)(I.value.status),
                value: c(Fe)(I.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : T("", !0)
          ]),
          f("p", Fi, $([w.value || "Catalog", I.value ? "Version " + I.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        f("div", Bi, [
          h.value.size ? (l(), N(c(Be), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : x.value ? (l(), p("span", Di, $(x.value), 1)) : T("", !0),
          (l(!0), p(P, null, q(n.value.actions.filter((a) => a.target === "product"), (a) => (l(), p(P, {
            key: a.tag
          }, [
            I.value && d.value.includes(a.tag) ? (l(), N(fe(a.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([I.value.product_id]),
              target: "product",
              onNavigate: c(Vt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : T("", !0)
          ], 64))), 128)),
          I.value && r.value?.access.write ? (l(), p(P, { key: 2 }, [
            y(c(De), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": I.value.status,
              options: c(Le),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: S.value || O.value || h.value.size > 0,
              title: h.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": Ve
            }, {
              value: L(({ value: a }) => [
                f("span", qi, [
                  f("span", {
                    class: "pim-dot",
                    "data-status": a,
                    "aria-hidden": "true"
                  }, null, 8, Hi),
                  M($(c(Fe)(a)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            y(c(F), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: h.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: S.value || O.value || h.value.size > 0,
              onClick: ee
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : T("", !0),
          r.value?.access.write ? (l(), N(c(F), {
            key: 3,
            type: "button",
            disabled: !h.value.size || S.value,
            class: "pim-discard",
            onClick: Ne,
            severity: "secondary",
            outlined: ""
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              o[2] || (o[2] = M(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : T("", !0),
          r.value?.access.write ? (l(), N(c(F), {
            key: 4,
            type: "button",
            disabled: !h.value.size || S.value || O.value || J.value.size > 0,
            class: "pim-primary",
            onClick: le
          }, {
            default: L(() => [...o[3] || (o[3] = [
              M("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : T("", !0)
        ])
      ]),
      I.value && r.value ? (l(), p("div", Wi, [
        y(c(Zr), {
          value: z.value,
          "onUpdate:value": o[1] || (o[1] = (a) => xe(String(a)))
        }, {
          default: L(() => [
            y(c(Xr), null, {
              default: L(() => [
                (l(!0), p(P, null, q(te.value, (a) => (l(), N(c(ea), {
                  key: a.aspect,
                  value: a.aspect
                }, {
                  default: L(() => [
                    M($(c(Y)(a.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (l(!0), p(P, null, q(Se.value, (a) => (l(), p("label", {
          key: a.name,
          class: "row"
        }, [
          f("span", Ji, $(c(Y)(a.name)), 1),
          y(c(ta), {
            "model-value": v.value[a.name],
            options: a.members,
            "allow-empty": !1,
            "aria-label": a.name,
            "onUpdate:modelValue": (g) => ne(a.name, g)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : T("", !0),
      A.value ? (l(), p("div", Ki, $(A.value), 1)) : T("", !0),
      !I.value || !r.value ? (l(), p("div", Yi, "Loading…")) : (l(), p(P, { key: 3 }, [
        Me.value.length ? (l(), p("div", Gi, [
          o[4] || (o[4] = M(" Belongs to ", -1)),
          (l(!0), p(P, null, q(Me.value, (a, g) => (l(), p(P, {
            key: a.product_id
          }, [
            y(c(F), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: a.sku,
              onClick: (j) => c(we)({ name: "product", id: e.catalogId, product: a.product_id })
            }, null, 8, ["label", "onClick"]),
            g < Me.value.length - 1 ? (l(), p("span", Qi, " › ")) : T("", !0)
          ], 64))), 128))
        ])) : T("", !0),
        f("div", {
          ref_key: "editorEl",
          ref: me,
          class: "pim-editor"
        }, [
          f("section", Zi, [
            te.value.length === 0 ? (l(), N(Ge, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : T("", !0),
            (l(!0), p(P, null, q(te.value, (a) => (l(), p("section", {
              key: a.aspect,
              class: "pim-aspect",
              "data-aspect": a.aspect
            }, [
              f("header", en, [
                f("h3", null, $(c(Y)(a.aspect)), 1)
              ]),
              f("div", tn, [
                (l(!0), p(P, null, q(a.attributes, ([g, j]) => (l(), p("div", {
                  key: g,
                  class: Ce(["pim-f", ["pim-w-" + j.width, { dirty: h.value.has(B(g)), locked: de(g), refused: C.value.has(B(g)) }]])
                }, [
                  f("div", rn, [
                    f("label", {
                      for: "f-" + j.id
                    }, [
                      M($(c(Y)(g)), 1),
                      he(g).length && r.value.access.write ? (l(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + he(g).join(", "),
                        "aria-label": "required for " + he(g).join(", ")
                      }, "*", 8, on)) : T("", !0)
                    ], 8, an),
                    h.value.has(B(g)) ? (l(), p("span", nn, "edited")) : ae(g, j) ? (l(), p("span", sn, $(ae(g, j)), 1)) : T("", !0),
                    h.value.has(B(g)) ? (l(), N(c(F), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(Y)(g),
                      title: "Revert",
                      disabled: S.value,
                      onClick: (D) => Ie(g),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: L(() => [
                        y(c(U), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : T("", !0)
                  ]),
                  y(Pi, {
                    "catalog-id": e.catalogId,
                    revision: u.value,
                    attribute: j,
                    "model-value": pe(g),
                    "editor-tag": He(j),
                    "link-tag": Re(j),
                    disabled: S.value || O.value,
                    readonly: de(g),
                    context: v.value,
                    "detail-tag": je(j),
                    label: c(Y)(g),
                    problem: C.value.get(B(g)),
                    onValidity: (D) => X(g, D),
                    "onUpdate:modelValue": (D) => H(g, D)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Xi))), 128)),
            (l(!0), p(P, null, q(n.value.panels, (a) => (l(), p(P, {
              key: a.tag
            }, [
              d.value.includes(a.tag) ? (l(), p("section", ln, [
                (l(), N(fe(a.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": I.value.product_id,
                  family: I.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: c(Vt)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : T("", !0)
            ], 64))), 128))
          ]),
          f("aside", cn, [
            f("div", pn, [
              f("div", dn, [
                y(c(U), { icon: "tabler:history" }),
                o[5] || (o[5] = f("h3", null, "History", -1))
              ]),
              f("div", un, [
                m.value ? (l(), p("div", mn, $(m.value), 1)) : ce.value.length === 0 ? (l(), p("div", vn, "No changes recorded yet.")) : T("", !0),
                _.value ? (l(), p("div", fn, "Names unavailable: " + $(_.value), 1)) : T("", !0),
                (l(!0), p(P, null, q(ce.value, (a) => (l(), p("div", {
                  key: a.seq + ":" + a.n,
                  class: "pim-history-row"
                }, [
                  f("div", {
                    title: se(a) + (a.ctx ? " · " + a.ctx : "")
                  }, [
                    M($(se(a)), 1),
                    a.ctx ? (l(), p("span", gn, " · " + $(a.ctx), 1)) : T("", !0)
                  ], 8, hn),
                  f("div", xn, [
                    f("span", null, [
                      M($(Ee.value[a.actor] ?? c(Nt)(a.actor, "Person")), 1),
                      a.source ? (l(), p(P, { key: 0 }, [
                        M(" via " + $(a.source), 1)
                      ], 64)) : T("", !0)
                    ]),
                    f("time", {
                      datetime: a.at
                    }, $(c(Cr)(a.at)), 9, bn)
                  ])
                ]))), 128))
              ])
            ]),
            f("div", yn, [
              f("div", kn, [
                y(c(U), { icon: "tabler:circle-check" }),
                o[6] || (o[6] = f("h3", null, "Readiness", -1))
              ]),
              f("div", wn, [
                I.value.is_item ? be.value.length === 0 ? (l(), p("div", _n, "No requirement sets.")) : T("", !0) : (l(), p("div", Cn, "Readiness is evaluated on items.")),
                (l(!0), p(P, null, q(be.value, ([a, g]) => (l(), p("div", {
                  key: a,
                  class: "row"
                }, [
                  f("span", {
                    class: Ce(["pim-dot", g.length ? "bad" : "ok"])
                  }, null, 2),
                  f("span", null, $(c(Y)(a)), 1),
                  f("span", Sn, $(g.length ? g.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                be.value.some(([, a]) => a.length) ? (l(), p("ul", $n, [
                  (l(!0), p(P, null, q(be.value, ([a, g]) => (l(), p(P, { key: a }, [
                    (l(!0), p(P, null, q(g, (j, D) => (l(), p("li", {
                      key: a + D
                    }, $(We(j)), 1))), 128))
                  ], 64))), 128))
                ])) : T("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), En = { class: "pim-page" }, zn = /* @__PURE__ */ _e({
  __name: "PimApp",
  setup(e) {
    const t = Ha(), r = Wa();
    function i(u) {
      return String(u ?? "").replace(/^\/+|\/+$/g, "");
    }
    ve(() => t.value?.route, (u) => {
      const v = i(u);
      $t.view = yr(v);
    }, { immediate: !0 });
    const n = Ga((u) => {
      r("navigate", { route: u });
    });
    Pe(n);
    const d = R(() => $t.view);
    return (u, v) => (l(), p("div", En, [
      d.value.name === "catalogs" ? (l(), N(fo, { key: 0 })) : d.value.name === "catalog" ? (l(), N(mi, {
        key: d.value.id,
        "catalog-id": d.value.id
      }, null, 8, ["catalog-id"])) : (l(), N(Vn, {
        key: d.value.id + d.value.product,
        "catalog-id": d.value.id,
        "product-id": d.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), Tn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku.mono .p-button-label{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:color-mix(in srgb,var(--p-danger-500) 62%,var(--p-text-color))}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:6px}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:.55}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){:host{--pim-gutter: var(--kickside-system-surface-gutter, 16px)}.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}.p-togglebutton:not(:disabled){color:var(--p-text-color)}`, On = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, In = {
  wippy: On
};
class Vr extends Ka {
  static get wippyConfig() {
    return {
      propsSchema: In.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Tn
    };
  }
  static get vueConfig() {
    return { rootComponent: zn, plugins: [xa] };
  }
}
async function as() {
  return Vr;
}
Hr(import.meta.url, Vr);
export {
  as as webComponent
};
