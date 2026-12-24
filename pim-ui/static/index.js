import Pr from "primevue/config";
import Lr from "primevue/contextmenu";
import Nr from "primevue/menu";
import Rr from "primevue/portal";
import { renderSlot as ut, createCommentVNode as A, h as jr, Teleport as Mr, ref as k, inject as Pt, onMounted as Ze, onUnmounted as Le, watch as pe, createApp as Ur, reactive as Fr, defineComponent as _e, openBlock as s, createElementBlock as d, createElementVNode as f, normalizeClass as fe, createVNode as C, unref as c, toDisplayString as O, createTextVNode as U, createBlock as R, createSlots as lr, withCtx as j, computed as M, Fragment as N, renderList as W, withDirectives as cr, vShow as pr, resolveDynamicComponent as ve, withModifiers as dr, resolveComponent as Br, mergeProps as ze, onScopeDispose as Dr } from "vue";
import { addCollection as Hr, Icon as F } from "@iconify/vue";
import { config as Dt, addIcons as qr, on as gt, applyThemeMode as ot, host as Lt, hostCss as Wr, loadCss as Jr, api as xt, loadByTagName as Kr, define as Yr } from "@wippy-fe/proxy";
import { getActivePinia as Gr, createPinia as Qr, setActivePinia as Zr } from "pinia";
import we from "primevue/inputtext";
import B from "primevue/button";
import Xr from "primevue/drawer";
import ea from "primevue/dialog";
import qe from "primevue/tag";
import Ct from "primevue/checkbox";
import We from "primevue/select";
import ta from "primevue/message";
import ra from "primevue/tabs";
import aa from "primevue/tablist";
import oa from "primevue/tab";
import ia from "primevue/selectbutton";
import na from "primevue/autocomplete";
import Ht from "primevue/textarea";
import sa from "primevue/toggleswitch";
import la from "primevue/multiselect";
const ca = "data-wippy-overlay-layer";
function ur() {
  return typeof window < "u" && typeof window.document < "u";
}
function mr() {
  return ur() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function pa() {
  return mr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const da = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let ua = 0;
const mt = /* @__PURE__ */ new WeakMap();
function qt(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function ma(e, t) {
  if (!da.test(e.className))
    return;
  const r = e.style.cssText;
  qt(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!mt.has(e)) {
    const a = new MutationObserver(() => {
      const o = e.style;
      (o.top !== "auto" || o.left !== "auto" || o.margin !== "0px" || o.getPropertyPriority("top") !== "important" || o.getPropertyPriority("left") !== "important" || o.getPropertyPriority("margin") !== "important" || o.getPropertyPriority("min-width") !== "important" || o.maxWidth !== "stretch" || o.getPropertyPriority("max-width") !== "important") && qt(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), mt.set(e, a);
  }
}
function Nt(e) {
  const t = mt.get(e);
  t && (t.disconnect(), mt.delete(e));
}
function va(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function $t(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const vt = /* @__PURE__ */ new Set(), Rt = /* @__PURE__ */ new WeakMap();
let Wt = !1, Et = !1;
const Jt = ["w-theme-dark", "w-theme-light"], it = "data-wippy-theme-root", Vt = /* @__PURE__ */ new WeakMap();
function fa(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function ha(e, t, r) {
  const a = [...fa(t), r.host], o = () => {
    let v;
    for (const m of a) {
      if (Jt.some((h) => m.classList.contains(h))) {
        v = m;
        break;
      }
      if (m.hasAttribute(it))
        break;
    }
    for (const m of Jt)
      e.classList.toggle(m, !!(v && v.classList.contains(m)));
    v ? e.setAttribute(it, "") : e.removeAttribute(it);
  };
  o();
  const p = new MutationObserver(o);
  for (const v of a)
    p.observe(v, { attributes: !0, attributeFilter: ["class", it] });
  Vt.set(e, p);
}
function vr(e) {
  Vt.get(e)?.disconnect(), Vt.delete(e);
}
function ga() {
  Et = !1;
  for (const e of vt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && Nt(t);
      vt.delete(e), Rt.get(e)?.disconnect(), vr(e);
      continue;
    }
    e.childElementCount > 0 && $t(e);
  }
}
function Kt() {
  Et || (Et = !0, requestAnimationFrame(ga));
}
function xa(e) {
  const t = document.createElement("div");
  t.setAttribute(ca, "");
  const r = mr();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  $t(t);
  const a = new MutationObserver((o) => {
    const p = t.__wippyAnchorName;
    for (const v of o) {
      if (p)
        for (const m of Array.from(v.addedNodes))
          m instanceof HTMLElement && ma(m, p);
      for (const m of Array.from(v.removedNodes))
        m instanceof HTMLElement && Nt(m);
    }
    t.isConnected && t.childElementCount > 0 && $t(t);
  });
  return a.observe(t, { childList: !0 }), Rt.set(t, a), vt.add(t), Wt || (Wt = !0, window.addEventListener("scroll", Kt, { capture: !0, passive: !0 }), window.addEventListener("resize", Kt, { passive: !0 })), t;
}
function Yt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = xa(e.hostRoot), ha(e.layer, e.$el, e.hostRoot), pa())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++ua}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Gt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && Nt(t);
    vt.delete(e.layer), Rt.get(e.layer)?.disconnect(), vr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Qt = !1;
function ba() {
  if (Qt)
    return;
  const e = Nr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), o = !(this.target && r.includes(this.target));
      this.overlayVisible && a && o ? this.hide() : !this.popup && a && o && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Qt = !0);
}
let Zt = !1;
function ya() {
  if (Zt)
    return;
  const e = Lr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), o = this.visible ? !(this.target && r.includes(this.target)) : !0;
      a && o && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Zt = !0);
}
let Xt = !1;
function ka() {
  if (Xt)
    return;
  Xt = !0;
  const e = Rr;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    ur() && (this.hostRoot = va(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Yt(this), this.$watch("inline", (t) => {
      t ? Gt(this) : Yt(this);
    })));
  }, e.render = function() {
    return this.inline ? ut(this.$slots, "default", { key: 0 }) : this.mounted ? jr(Mr, { key: 1, to: this.resolvedTarget || document.body }, [
      ut(this.$slots, "default")
    ]) : A("", !0);
  }, e.unmounted = function() {
    Gt(this);
  };
}
const wa = {
  install: (e) => {
    ba(), ya(), ka(), e.use(Pr, { theme: "none" });
  }
};
var zt = "data-wippy-visible";
function er(e) {
  const t = e.getAttribute(zt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var Ca = Object.defineProperty, fr = (e) => {
  throw TypeError(e);
}, _a = (e, t, r) => t in e ? Ca(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Y = (e, t, r) => _a(e, typeof t != "symbol" ? t + "" : t, r), hr = (e, t, r) => t.has(e) || fr("Cannot " + r), Sa = (e, t, r) => (hr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), $a = (e, t, r) => t.has(e) ? fr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Ea = (e, t, r, a) => (hr(e, t, "write to private field"), t.set(e, r), r), Va = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], za = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function tr(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function Ta(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [a, o] of Object.entries(r)) {
        if ((a === "@light" || a === "@dark") && o && typeof o == "object") {
          for (const [v, m] of Object.entries(o)) {
            const h = typeof m == "string" ? tr(v) : null;
            h && t.add(h);
          }
          continue;
        }
        const p = typeof o == "string" ? tr(a) : null;
        p && t.add(p);
      }
  return [...t].sort();
}
function Oa(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${za} {
${t}
}`;
}
function Aa(e, t) {
  const r = Oa(t);
  r && gr(e, r, "@wippy-fe/css-variables-bridge");
}
function Ia(e, t) {
  const a = (t ?? Va).map(async (o) => {
    const p = Wr[o];
    if (!p)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${o}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Jr(p);
    } catch (v) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${o}" (${p}):`, v), null;
    }
  });
  return Promise.all(a).then((o) => {
    for (const p of o) {
      if (!p)
        continue;
      const v = document.createElement("style");
      v.textContent = p, v.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(v);
    }
  });
}
function Pa(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function gr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const o = new CSSStyleSheet();
    o.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, o];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function La(e, t) {
  gr(e, t, "@wippy-fe/custom-css");
}
function xr(e) {
  return e.__wippyHost ?? null;
}
function Na(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function Ra(e, t, r) {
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
function _t(e, t) {
  const r = {}, a = [];
  for (const [o, p] of Object.entries(t.properties)) {
    const v = e.getAttribute(o), m = Na(o);
    if (v === null) {
      p.default !== void 0 && (r[m] = p.default);
      continue;
    }
    const h = Ra(o, v, p);
    h.error ? a.push(h.error) : r[m] = h.value;
  }
  return { props: r, errors: a };
}
var ja = class {
  constructor(e, t) {
    Y(this, "_props"), Y(this, "_errors"), Y(this, "_content"), Y(this, "_hostVisibility"), Y(this, "_propsListeners", /* @__PURE__ */ new Set()), Y(this, "_contentListeners", /* @__PURE__ */ new Set()), Y(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), Y(this, "_disposed", !1), Y(this, "_emitToDom"), Y(this, "props"), Y(this, "events"), Y(this, "content"), Y(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(a, o) {
        return r._subscribeProps(a, o);
      }
    }, this.events = {
      emit(a, o) {
        r._disposed || r._emitToDom(a, o);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(a, o) {
        return r._subscribeContent(a, o);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(a, o) {
        return r._subscribeHostVisibility(a, o);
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
}, lt, Ma = class extends HTMLElement {
  constructor() {
    super(), Y(this, "_internals"), Y(this, "_contentObserver", null), Y(this, "_initialized", !1), Y(this, "_container", null), $a(this, lt, null), Y(this, "_attachment", 0), Y(this, "_reactive", null), Y(this, "_lastProps", null), Y(this, "_lastErrors", []), Y(this, "_lastContent", null), Y(this, "_themeUnsub", null), Y(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = er(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, zt])];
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
    return xr(this);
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
        const p = _t(this, e.propsSchema);
        e.validateProps && p.errors.push(...e.validateProps(p.props)), r = p.props, a = p.errors, this._lastProps = r, this._lastErrors = a;
      }
      const o = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = o), this._reactive = new ja(
        { props: r, errors: a, content: o, hasContent: t, hostVisibility: this._hostVisible },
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
      const t = this.constructor.wippyConfig, r = this._initialized, a = Sa(this, lt) ?? Ea(this, lt, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let o;
      if (this._container)
        o = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && Pa(a, t.inlineCss);
        try {
          const L = Dt?.theming, E = Ta(
            L?.global?.cssVariables,
            L?.children?.cssVariables
          );
          Aa(a, E);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const L = Dt?.theming, E = [L?.global?.customCSS, L?.children?.customCSS].filter(Boolean).join(`
`);
            E && La(a, E);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Ia(a, t.hostCssKeys), o = document.createElement("div"), o.setAttribute("data-wippy-theme-root", "");
        const S = t.containerClasses ?? [];
        S.length > 0 && o.classList.add(...S), a.appendChild(o), this._container = o, qr(Hr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = gt("@theme", (S) => this._applyTheme(S)));
      const { props: p, errors: v } = _t(this, t.propsSchema);
      t.validateProps && v.push(...t.validateProps(p));
      const m = p;
      this._lastProps = m, this._lastErrors = v;
      let h = null;
      if (t.contentTemplate && (h = this._extractContent(t.contentTemplate), this._lastContent = h, this._contentObserver = new MutationObserver(() => {
        const S = this._extractContent(t.contentTemplate);
        this._lastContent = S, this._reactive?.notifyContent(S), this.onContentChanged(S);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(a, o, m, v, h, r), e !== this._attachment)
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
  _applyTheme(e = Lt.getThemeMode?.()) {
    ot(e, this), this._container && ot(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), ot("auto", this), this._container && ot("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === zt) {
      const m = this._hostVisible, h = er(this);
      if (h === m)
        return;
      this._hostVisible = h, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(h, m), this.onHostVisibilityChanged(h, m));
      return;
    }
    const a = this.constructor.wippyConfig, { props: o, errors: p } = _t(this, a.propsSchema);
    a.validateProps && p.push(...a.validateProps(o));
    const v = o;
    this._lastProps = v, this._lastErrors = p, this._reactive?.notifyProps(v, p), this.onPropsChanged(v, p);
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
lt = /* @__PURE__ */ new WeakMap();
function Ua(e) {
  return e.__wippyHostBus ?? null;
}
function Fa(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Ba = Object.defineProperty, Da = (e, t, r) => t in e ? Ba(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, ke = (e, t, r) => Da(e, typeof t != "symbol" ? t + "" : t, r);
function rr(e, t, r) {
  const a = e.createElement("div"), o = r ? t.failed : t.loading;
  a.dataset.lazyState = r ? "failed" : "loading", a.setAttribute("role", r ? "alert" : "status"), a.setAttribute("aria-label", o), a.style.cssText = "display:grid;place-items:center;text-align:center;";
  const p = t.surface === "page";
  if (a.style.cssText += p ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !p && t.iconOnly ? "⚠" : o, !p && t.iconOnly && (a.title = o);
  else {
    const v = e.createElement("style");
    v.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const m = e.createElement("span");
    m.dataset.wippySpinner = "", m.setAttribute("aria-hidden", "true"), m.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", m.style.fontSize = p ? "2rem" : "1em", a.append(v, m);
  }
  return a;
}
var br = /* @__PURE__ */ Symbol("wippy:emit"), yr = /* @__PURE__ */ Symbol("wippy:props"), Ha = /* @__PURE__ */ Symbol("wippy:props_error"), qa = /* @__PURE__ */ Symbol("wippy:content"), Wa = /* @__PURE__ */ Symbol("wippy:panel-id"), Ja = /* @__PURE__ */ Symbol("wippy:layout-bus"), Ka = /* @__PURE__ */ Symbol("wippy:host"), kr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Ya() {
  const e = Pt(yr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Ga() {
  const e = Pt(br);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Qa() {
  const e = Pt(kr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function jt(e) {
  const t = Qa();
  let r = !1, a = null, o = !1;
  function p() {
    if (a)
      return o = !0, a;
    let v;
    try {
      v = Promise.resolve(e());
    } catch (h) {
      v = Promise.reject(h);
    }
    const m = v.finally(() => {
      if (a === m && (a = null, r && o))
        return o = !1, p();
    });
    return a = m, m;
  }
  return Ze(() => (r = !0, p())), Le(() => {
    r = !1, o = !1;
  }), pe(t, (v, m) => {
    if (r && m === !1 && v === !0)
      return p();
  }), t;
}
var nt = /* @__PURE__ */ new WeakMap();
function ar(e, t) {
  const r = nt.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return nt.set(e, a), a.catch(() => {
    nt.get(e) === a && nt.delete(e);
  }), a;
}
var Za = class extends Ma {
  constructor() {
    super(...arguments), ke(this, "_vueApp", null), ke(this, "_mountingApp", !1), ke(this, "_mountState", "idle"), ke(this, "_feedback", null), ke(this, "_propsRef", k({})), ke(this, "_errorsRef", k([])), ke(this, "_contentRef", k(null)), ke(this, "_hostVisibilityRef", k(null)), ke(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await ar(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, a, o, p) {
    const v = this.constructor, m = v.vueConfig, h = new AbortController();
    this._bridgeAbort = h;
    const S = () => !h.signal.aborted && this._bridgeAbort === h;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = o ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const E of a)
      if (this.emitEvent("invalid", { message: E }), !S())
        return;
    this.reactive.props.subscribe((E, P) => {
      this._propsRef.value = E, this._errorsRef.value = [...P];
      for (const x of P)
        this.emitEvent("invalid", { message: x });
    }, { signal: h.signal }), this.reactive.content && this.reactive.content.subscribe((E) => {
      this._contentRef.value = E;
    }, { signal: h.signal }), this.reactive.hostVisibility.subscribe((E) => {
      this._hostVisibilityRef.value = E;
    }, { signal: h.signal });
    const L = (E) => {
      if (!S())
        return;
      const P = Gr(), x = Ur(E.rootComponent);
      let $ = !1, b = !1, T, V;
      this._mountingApp = !0;
      try {
        const ee = Qr();
        if (E.piniaPlugins)
          for (const I of E.piniaPlugins)
            ee.use(I);
        x.use(ee);
        for (const I of E.plugins ?? [])
          x.use(I);
        if (x.provide(yr, this._propsRef), x.provide(Ha, this._errorsRef), x.provide(br, this.emitEvent.bind(this)), x.provide(qa, this._contentRef), x.provide(kr, this._hostVisibilityRef), x.provide(Wa, Fa(this)), x.provide(Ja, Ua(this)), x.provide(Ka, xr(this)), E.providers?.(x, this), !S())
          return;
        if (V = x.config.errorHandler, m.mountLifecycle && (x.config.errorHandler = (I, re, Z) => {
          b || (T = I), b = !0, V?.(I, re, Z);
        }), x.mount(t), $ = !0, b)
          throw T;
        S() && (this._vueApp = x);
      } finally {
        m.mountLifecycle && $ && (x.config.errorHandler = V);
        try {
          $ && (b || !S()) && x.unmount();
        } finally {
          Zr(P), this._mountingApp = !1;
        }
      }
      m.mountLifecycle && queueMicrotask(() => {
        S() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (m.rootComponent) {
      if (this._mountingApp && m.mountLifecycle) {
        queueMicrotask(() => {
          try {
            L(m);
          } catch (E) {
            S() && (this._mountState = "failed", this.emitEvent("error", { message: E instanceof Error ? E.message : String(E), error: E }));
          }
        });
        return;
      }
      try {
        L(m);
      } catch (E) {
        if (S())
          throw this._mountState = "failed", E;
      }
    } else if (m.lazyConfig) {
      const E = t.ownerDocument, P = m.lazyUi;
      P?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let x = !1, $, b;
      const T = () => {
        clearTimeout($), clearTimeout(b), this._feedback?.remove(), this._feedback = null;
      };
      h.signal.addEventListener("abort", T, { once: !0 });
      const V = () => {
        if (!S() || x)
          return;
        const Z = P ? rr(E, P, !1) : E.createElement("wippy-loading");
        Z.setAttribute("no-bg", ""), this._feedback = Z, t.appendChild(Z);
      }, ee = (Z) => {
        if (!S())
          return;
        x = !0, T(), this._mountState = "failed";
        const X = P?.failed ?? (Z instanceof Error ? Z.message : String(Z)), ie = P ? rr(E, P, !0) : E.createElement("wippy-error");
        P || (ie.setAttribute("title", "Failed to load"), ie.setAttribute("message", X)), this._feedback = ie, t.appendChild(ie), this.emitEvent("error", P ? { message: X, error: Z } : { message: X });
      }, I = P?.delay ?? (P?.surface === "compact" ? 200 : 0);
      I > 0 ? $ = setTimeout(V, I) : V(), P && (b = setTimeout(() => ee(new Error("The component did not load in time.")), P.timeout ?? 3e4)), (m.mountLifecycle ? ar(v, m.lazyConfig) : m.lazyConfig()).then((Z) => {
        !S() || x || (x = !0, T(), L(Z));
      }, (Z) => {
        x || ee(Z);
      }).catch(ee);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Xe extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function ct(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function wr(e, t, r) {
  return new Xe({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: ct(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function Cr(e, t) {
  if (e instanceof Xe) return e;
  if (ct(e) && ct(e.response) && ct(e.response.data)) {
    const { data: r, status: a } = e.response;
    return wr(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new Xe({ kind: "UNAVAILABLE" }, t);
}
async function _r(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw Cr(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? wr(r, t) : new Xe({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const Sr = "/api/v1/pim/catalogs", De = /* @__PURE__ */ new Map();
function Pe(e, t, r) {
  return _r(() => xt.get(e, { params: r }), t);
}
function or(e, t, r) {
  return _r(() => xt.post(e, t), r);
}
function Te(e) {
  return `${Sr}/${encodeURIComponent(e)}`;
}
let ir;
function Xa() {
  const e = ir ?? xt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return ir = e, e;
}
const Q = {
  administration: Xa,
  catalogSummary: (e) => Pe(`${Te(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Pe(Sr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Pe(`${Te(e)}/schema`, "schema"),
  schemaOptions: (e) => Pe(`${Te(e)}/schema/options`, "schema options"),
  query: (e, t) => or(`${Te(e)}/query`, t, "query"),
  product: (e, t, r) => Pe(`${Te(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => or(`${Te(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let o = De.get(a);
    return o || (o = Pe(`${Te(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), De.set(a, o), o.catch(() => {
      De.get(a) === o && De.delete(a);
    })), o;
  },
  invalidateTerms: (e) => {
    for (const t of De.keys()) JSON.parse(t)[0] === e && De.delete(t);
  },
  history: (e, t) => Pe(`${Te(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await xt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw Cr(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Xe({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, Tt = Fr({ view: { name: "catalogs" } }), pt = [];
function eo(e) {
  const t = { navigate: e };
  return pt.push(t), () => {
    const r = pt.indexOf(t);
    r >= 0 && pt.splice(r, 1);
  };
}
function to(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function $r(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function Ce(e) {
  Tt.view = e, pt.at(-1)?.navigate(to(e));
}
function Ot(e) {
  const t = e.detail?.route;
  typeof t == "string" && Ce($r(t));
}
function At(e, t = "overview") {
  Lt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function Er() {
  const e = k(!1);
  return Q.administration().then((t) => {
    e.value = t;
  }), e;
}
const ro = ["role"], ao = { class: "kx-empty-title" }, oo = {
  key: 0,
  class: "kx-empty-sub"
}, et = /* @__PURE__ */ _e({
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
    return (t, r) => (s(), d("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      f("div", {
        class: fe(["kx-empty-ico", e.tone])
      }, [
        C(c(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      f("div", ao, O(e.title), 1),
      e.hint || t.$slots.hint ? (s(), d("p", oo, [
        ut(t.$slots, "hint", {}, () => [
          U(O(e.hint), 1)
        ])
      ])) : A("", !0),
      e.cta ? (s(), R(c(B), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, lr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: j(({ class: a }) => [
            C(c(F), {
              icon: e.ctaIcon,
              class: fe(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : A("", !0)
    ], 8, ro));
  }
});
function Je() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const io = { class: "kx-head" }, no = { class: "kx-head-icon" }, so = { class: "kx-head-actions" }, lo = { class: "muted small" }, co = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, po = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, uo = {
  key: 3,
  class: "pim-entity-grid"
}, mo = { class: "pim-card-heading" }, vo = { class: "pim-card-icon" }, fo = ["title"], ho = ["title"], go = ["title"], xo = {
  key: 4,
  class: "pim-more"
}, bo = /* @__PURE__ */ _e({
  __name: "Catalogs",
  setup(e) {
    const t = Er(), r = k(""), a = k([]), o = k({}), p = k(!0), v = k(""), m = k(), h = Je(), S = M(() => a.value.filter((b) => b.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function L(b, T, V = T + "s") {
      return `${b.toLocaleString()} ${b === 1 ? T : V}`;
    }
    function E(b) {
      const T = o.value[b.catalog_id];
      if (T && "error" in T) return "Counts unavailable: " + T.error;
      const V = b.product_count ?? T?.products;
      return [
        V === void 0 ? "" : L(V, "product"),
        T ? L(T.attributes, "field") : "",
        T ? L(T.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function P(b) {
      try {
        const [T, V] = await Promise.all([
          Q.schema(b.catalog_id),
          b.product_count === void 0 ? Q.query(b.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [b.catalog_id, { attributes: Object.keys(T.attributes).length, families: Object.keys(T.families).filter((ee) => ee !== "generic").length, products: b.product_count ?? V?.total }];
      } catch (T) {
        return [b.catalog_id, { error: T instanceof Error ? T.message : "the catalog could not be read" }];
      }
    }
    async function x(b) {
      const T = h();
      p.value = !0, v.value = "";
      try {
        const V = await Q.listCatalogs(b), ee = await Promise.all(V.catalogs.map(P));
        if (!T()) return;
        a.value = b == null ? V.catalogs : [...a.value, ...V.catalogs], m.value = V.after, o.value = { ...b == null ? {} : o.value, ...Object.fromEntries(ee) };
      } catch (V) {
        T() && (v.value = V instanceof Error ? V.message : "Could not load catalogs.");
      } finally {
        T() && (p.value = !1);
      }
    }
    const $ = gt("component.meta.changed", () => {
      x();
    });
    return jt(x), Le(() => {
      $(), h();
    }), (b, T) => (s(), d(N, null, [
      f("header", io, [
        f("div", no, [
          C(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        T[3] || (T[3] = f("div", { class: "kx-head-text" }, [
          f("h1", { class: "kx-title" }, "Products"),
          f("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        f("div", so, [
          f("span", lo, O(L(a.value.length, "catalog")), 1),
          C(c(we), {
            modelValue: r.value,
            "onUpdate:modelValue": T[0] || (T[0] = (V) => r.value = V),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      p.value && !a.value.length ? (s(), d("div", co, "Loading…")) : v.value ? (s(), d("div", po, [
        U(O(v.value) + " ", 1),
        C(c(B), {
          type: "button",
          onClick: T[1] || (T[1] = (V) => x()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            T[4] || (T[4] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (s(), R(et, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (s(), d("div", uo, [
        (s(!0), d(N, null, W(S.value, (V) => (s(), d("article", {
          key: V.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          C(c(B), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (V.title || "Untitled catalog"),
            onClick: (ee) => c(Ce)({ name: "catalog", id: V.catalog_id })
          }, {
            default: j(() => [
              f("span", mo, [
                f("span", vo, [
                  C(c(F), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                f("span", {
                  class: "kx-card-name pim-one-line",
                  title: V.title
                }, O(V.title || "Untitled catalog"), 9, fo)
              ]),
              V.description ? (s(), d("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: V.description
              }, O(V.description), 9, ho)) : A("", !0),
              f("span", {
                class: "pim-card-meta pim-one-line",
                title: E(V)
              }, O(E(V) || "Counting…"), 9, go)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          V.access.admin && c(t) ? (s(), R(c(B), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (V.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (ee) => c(At)(V.catalog_id)
          }, {
            default: j(() => [
              C(c(F), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : A("", !0)
        ]))), 128)),
        S.value.length ? A("", !0) : (s(), R(et, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      m.value != null ? (s(), d("div", xo, [
        C(c(B), {
          type: "button",
          disabled: p.value,
          onClick: T[2] || (T[2] = (V) => x(m.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            T[5] || (T[5] = U(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : A("", !0)
    ], 64));
  }
}), Mt = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function yo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const a = r.indexOf(".");
    a > 0 && t.add(r.slice(0, a));
  }
  return t;
}
function ko(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function Vr(e) {
  const t = yo(e), r = e.plugins.filter((o) => o.active && !o.problem).flatMap((o) => o.placements ?? []).filter((o) => e.access[o.access] === !0).filter((o) => !o.aspects?.length || o.aspects.some((p) => t.has(p))).sort(ko), a = Mt();
  for (const o of r)
    switch (o.slot) {
      case "panel":
        a.panels.push(o);
        break;
      case "column":
        a.columns.push(o);
        break;
      case "action":
        a.actions.push(o);
        break;
      case "editor":
        o.type_ref && !(o.type_ref in a.editors) && (a.editors[o.type_ref] = o.tag);
        break;
      case "link":
        if (o.kind && (o.target === "picker" || o.target === "detail")) {
          const p = a.links[o.kind] ??= {};
          p[o.target] ??= o.tag;
        }
        break;
    }
  return a;
}
function wo(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const St = /* @__PURE__ */ new Map();
function rt(e) {
  let t = St.get(e);
  return t || (t = Promise.resolve().then(() => Kr(e)).then(() => !0, () => (St.delete(e), !1)), St.set(e, t)), t;
}
const Co = { class: "pim-stack tight" }, _o = ["schema", "config"], So = {
  key: 1,
  class: "muted small",
  role: "status"
}, $o = /* @__PURE__ */ _e({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, o = k("pending");
    async function p() {
      o.value = "pending", o.value = await rt("wc-schema-form") ? "ready" : "failed";
    }
    Ze(p);
    function v(m) {
      const h = m.detail;
      h && typeof h == "object" && !Array.isArray(h) && a("update:modelValue", h);
    }
    return (m, h) => (s(), d("div", Co, [
      o.value === "ready" ? (s(), d("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: v
      }, null, 40, _o)) : o.value === "pending" ? (s(), d("span", So, "Filters are loading.")) : (s(), R(c(ta), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: j(() => [
          h[2] || (h[2] = U("Filters could not be loaded. ", -1)),
          C(c(B), {
            type: "button",
            onClick: p,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: j(() => [...h[1] || (h[1] = [
              U("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      C(c(B), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: h[0] || (h[0] = (S) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: j(() => [
          C(c(F), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          h[3] || (h[3] = U(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function zr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function Eo(e, t) {
  if (!e) return "";
  if (!t) return zr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Ut(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function tt(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, o = t.padStart(a + 1, "0");
  return r + o.slice(0, o.length - a) + "." + o.slice(o.length - a);
}
function nr(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function It(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function Vo(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, a = t?.type.endsWith(":money") ?? !1;
  if (!a && r === void 0) return tt(e);
  const o = Math.max(0, -e.e), p = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !o ? {} : { maximumFractionDigits: Math.max(r ?? 0, o) } }, v = Number(tt(e)), m = It(t);
  return m ? /^[A-Za-z]{3}$/.test(m) ? new Intl.NumberFormat(void 0, { style: "currency", currency: m, ...p }).format(v) : new Intl.NumberFormat(void 0, p).format(v) + " " + m : new Intl.NumberFormat(void 0, { ...p, useGrouping: a }).format(v);
}
const zo = { active: "Active", draft: "Draft", archived: "Archived" };
function He(e) {
  return zo[e] ?? G(e);
}
function Tr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function G(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
const To = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/;
function sr(e, t, r) {
  if ((t?.form === "int" || t?.form === "dec") && typeof r == "string" && !To.test(r)) return "Enter a number.";
  const a = e.message ?? e.code ?? "The catalog did not accept this value.", o = e.attribute && a.startsWith(e.attribute + ": ") ? a.slice(e.attribute.length + 2) : a;
  return o[0].toUpperCase() + o.slice(1);
}
function Ft(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function ft(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function Oo(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, a = Object.keys(t);
  return typeof r == "string" && a.includes(r) ? [r, ...a.filter((o) => o !== r)] : a;
}
function Ao(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Or(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e.declaration.aspects ?? []) {
    t.set(a.namespace, t.size);
    for (const o of a.attributes ?? []) t.set(a.namespace + "." + o.code, t.size);
  }
  const r = (a) => t.get(a) ?? Number.MAX_SAFE_INTEGER;
  return (a, o) => r(a) - r(o) || a.localeCompare(o);
}
function Io(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((a) => t.includes(a))).map((r) => r.id);
}
function dt(e) {
  return e.type.endsWith(":date");
}
function Qe(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function ht(e, t, r) {
  if (e == null) return "";
  const a = (o) => {
    if (o == null) return "";
    if (typeof o == "object" && "ref" in o) {
      const p = o;
      if (p.ref[0] === "term") {
        const v = Ft(p), m = p.ref[1].slice(0, p.ref[1].indexOf(":")), h = t?.[m]?.find((S) => S.code === v);
        return h ? Ar(h) : v;
      }
      return "Linked " + G(p.ref[0]).toLocaleLowerCase();
    }
    if (typeof o == "object" && "v" in o) {
      const p = o;
      return tt(p.v) + " " + p.u;
    }
    return typeof o == "object" && "m" in o ? Vo(o, r) : typeof o == "boolean" ? o ? "Yes" : "No" : typeof o == "object" ? JSON.stringify(o) : r?.form === "time" ? Eo(String(o), dt(r)) : Ut(String(o), "Linked record");
  };
  return Array.isArray(e) ? e.map(a).join(", ") : a(e);
}
function Ar(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function Po(e, t, r, a, o) {
  const p = ht(t, o, a), v = ht(r, o, a);
  return !v && p ? `${e} cleared (was ${p})` : p ? `${e}: ${p} → ${v}` : `${e} set to ${v}`;
}
const Lo = { class: "kx-head pim-head" }, No = { class: "kx-head-icon" }, Ro = { class: "kx-head-text" }, jo = ["title"], Mo = ["title"], Uo = { class: "kx-head-actions" }, Fo = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, Bo = { class: "pim-toolbar-end" }, Do = { class: "pim-column-group" }, Ho = { class: "pim-column-option" }, qo = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, Wo = { class: "small muted" }, Jo = {
  key: 0,
  class: "pim-selection"
}, Ko = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Yo = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Go = {
  key: 3,
  class: "pim-table"
}, Qo = {
  key: 4,
  class: "pim-table"
}, Zo = { class: "pim-grid" }, Xo = {
  key: 0,
  class: "pim-select-col"
}, ei = ["aria-sort"], ti = {
  key: 1,
  class: "num"
}, ri = {
  key: 0,
  class: "pim-select-col"
}, ai = ["title"], oi = ["title"], ii = {
  key: 1,
  class: "num muted"
}, ni = { class: "pim-table-foot" }, si = ["title"], li = { class: "row pim-foot-pages" }, ci = { class: "pim-stack tight" }, pi = { class: "pim-stack tight" }, di = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ui = { class: "pim-dialog-actions" }, st = "version", mi = /* @__PURE__ */ _e({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = Er();
    function a(n, i, l = i + "s") {
      return n + " " + (n === 1 ? i : l);
    }
    const o = M(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((n) => n !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), p = k([]), v = k(), m = M(() => v.value === void 0 ? p.value.length + " on this page" : a(v.value, "product") + " · " + p.value.length + " on this page"), h = k(!0), S = k(""), L = k(""), E = k(""), P = k(""), x = k(!1), $ = k(!1), b = k(""), T = k(""), V = k(!1), ee = k([]), I = k(), re = k(), Z = k(0), X = k([]), ie = k([]), K = k([]), oe = k({}), he = Je(), ue = M(() => p.value.map((n) => n.product_id)), Se = M(() => t.slots.actions.filter((n) => n.target === "selection")), J = M(() => K.value.filter((n) => t.schema.declaration.scopes?.includes(n.id)));
    function Oe(n) {
      return { type: "object", properties: Object.fromEntries(Object.entries(n.filters).flatMap(([i, l]) => l.ops.map((_) => [i + "." + _, {
        title: G(i) + " " + _,
        ..._ === "in" ? { type: "array", items: { type: l.type === "integer" ? "integer" : "string" } } : { type: l.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function $e() {
      return J.value.flatMap((n) => {
        const i = {};
        for (const [l, _] of Object.entries(oe.value[n.id] ?? {})) {
          if (_ === void 0 || _ === "") continue;
          const [H, le] = l.split("."), Ye = n.filters[H];
          if (!Ye || !Ye.ops.includes(le)) throw new Error("Unsupported scope filter: " + l);
          const Ge = le === "in" ? _ : [_];
          if (!Array.isArray(Ge) || !Ge.length || Ge.some((Be) => Ye.type === "integer" ? !Number.isSafeInteger(Be) : typeof Be != "string")) throw new Error("Invalid scope filter: " + l);
          (i[H] ??= {})[le] = _;
        }
        return Object.keys(i).length ? [{ id: n.id, where: i }] : [];
      });
    }
    function Ee(n, i) {
      oe.value = { ...oe.value, [n]: i }, ne();
    }
    function ne() {
      I.value = void 0, re.value = void 0, X.value = [], Fe();
    }
    function Ne() {
      I.value = re.value, X.value = [], Fe();
    }
    function me(n, i) {
      X.value = i ? [...X.value, n] : X.value.filter((l) => l !== n);
    }
    const ge = k(!1), Ve = M(() => Object.keys(t.schema.families).filter((n) => n !== "generic").sort()), te = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], ae = `pim.columns.${t.catalogId}`, Ae = M(() => Object.keys(t.schema.attributes).sort(Or(t.schema))), Ke = M(() => {
      const n = /* @__PURE__ */ new Map();
      for (const i of Ae.value) {
        const l = i.slice(0, i.indexOf("."));
        n.set(l, [...n.get(l) ?? [], i]);
      }
      return [...n.entries()].map(([i, l]) => ({ aspect: i, codes: l }));
    });
    function Re() {
      const n = new Set((t.schema.declaration.aspects ?? []).flatMap((i) => (i.attributes ?? []).map((l) => i.namespace + "." + l.code)));
      return Ae.value.filter((i) => n.has(i) && t.schema.attributes[i].index !== "none").slice(0, 4);
    }
    function je() {
      try {
        const n = localStorage.getItem(ae), i = n ? JSON.parse(n) : null;
        return Array.isArray(i) ? i.filter((l) => typeof l == "string" && (l === st || l in t.schema.attributes)) : null;
      } catch {
        return null;
      }
    }
    const Ie = je(), se = k(Ie?.filter((n) => n !== st) ?? Re()), xe = k(!!Ie?.includes(st)), ce = k(!1), be = k({});
    function ye(n, i) {
      const l = se.value.filter((_) => _ !== n);
      i && l.push(n), se.value = Ae.value.filter((_) => l.includes(_)).slice(0, 12), q.value && !se.value.includes(q.value.field) && (q.value = void 0), w(), ne();
    }
    function y(n) {
      xe.value = n, w();
    }
    function w() {
      try {
        localStorage.setItem(ae, JSON.stringify([...se.value, ...xe.value ? [st] : []]));
      } catch {
      }
    }
    const D = M(() => Object.fromEntries(t.schema.dimensions.map((n) => [n.name, n.members[0]])));
    function z(n) {
      const i = t.schema.attributes[n];
      if (!i || i.cardinality !== "one" || !["key", "number"].includes(i.index)) return !1;
      if (!i.scope.length) return !0;
      const l = t.schema.dimensions.filter((_) => i.scope.includes(_.name)).map((_) => _.name + "=" + D.value[_.name]).join(";");
      return i.index_contexts.includes(l);
    }
    const q = k();
    function de(n) {
      q.value = q.value?.field !== n ? { field: n, dir: "asc" } : q.value.dir === "asc" ? { field: n, dir: "desc" } : void 0, ne();
    }
    function bt(n) {
      const i = t.schema.attributes[n].scope;
      return i.length ? { ctx: Object.fromEntries(i.map((l) => [l, D.value[l]])) } : {};
    }
    function Me(n, i) {
      return ht(n.values?.[i], be.value, t.schema.attributes[i]);
    }
    async function Ue() {
      const n = /* @__PURE__ */ new Set();
      for (const l of se.value) {
        const _ = t.schema.attributes[l]?.vocabulary;
        _ && n.add(_);
      }
      const i = await Promise.all([...n].filter((l) => !be.value[l]).map(async (l) => [l, (await Q.termsPage(t.catalogId, l)).terms]));
      i.length && (be.value = { ...be.value, ...Object.fromEntries(i) });
    }
    async function Fe() {
      const n = he();
      h.value = !0, S.value = "";
      try {
        const i = { limit: 100, count: !0, columns: se.value, context: D.value, ...I.value == null ? {} : { after: I.value } };
        L.value.trim() && (i.text = L.value.trim()), E.value && (i.family = E.value), P.value && (i.status = P.value), q.value && (i.sort = { ...q.value, ...bt(q.value.field) });
        const l = $e();
        l.length && (i.scopes = l);
        const _ = !!(i.text || i.family || i.status || i.scopes || i.after), [H] = await Promise.all([Q.query(t.catalogId, i), Ue()]);
        if (!n()) return;
        p.value = H.items, ge.value = _, re.value = H.after, Z.value++, v.value = H.total;
      } catch (i) {
        n() && (S.value = i instanceof Error ? i.message : "Could not load products.");
      } finally {
        n() && (h.value = !1);
      }
    }
    async function yt() {
      const n = b.value.trim();
      if (n) {
        V.value = !0, S.value = "";
        try {
          const l = (await Q.apply(t.catalogId, [{ product: { sku: n }, create: T.value ? { family: T.value } : {} }])).outcomes[0];
          if (l?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!l || l.outcome !== "created") throw new Error(l?.findings?.[0]?.message || `product ${l?.outcome ?? "not created"}`);
          $.value = !1, b.value = "", Ce({ name: "product", id: t.catalogId, product: l.product_id });
        } catch (i) {
          S.value = i instanceof Error ? i.message : "Could not create the product.";
        } finally {
          V.value = !1;
        }
      }
    }
    const at = Je();
    async function u() {
      const n = at(), i = async (H) => (await Promise.all(H.map(async (le) => await rt(le.tag) ? le.tag : null))).filter((le) => le !== null), [l, _] = await Promise.all([i(t.slots.columns), i(Se.value)]);
      n() && (ee.value = l, ie.value = _);
    }
    let g;
    return pe(L, () => {
      he(), clearTimeout(g), g = setTimeout(ne, 250);
    }), pe([E, P], ne), pe(() => t.schema, (n, i) => {
      if (Q.invalidateTerms(t.catalogId), be.value = {}, !i || n.schema_generation === i.schema_generation) {
        Fe();
        return;
      }
      q.value && !z(q.value.field) && (q.value = void 0), ne();
    }, { immediate: !0 }), pe(() => t.schema.access.write, (n) => {
      n || ($.value = !1);
    }), Ze(async () => {
      try {
        K.value = (await Q.schemaOptions(t.catalogId)).scopes;
      } catch (n) {
        S.value = n instanceof Error ? n.message : "Could not load scope filters.";
      }
    }), pe(() => t.slots, () => {
      u();
    }, { immediate: !0 }), Le(() => {
      clearTimeout(g), he(), at();
    }), (n, i) => (s(), d(N, null, [
      f("header", Lo, [
        C(c(B), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: i[0] || (i[0] = (l) => c(Ce)({ name: "catalogs" }))
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", No, [
          C(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", Ro, [
          f("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, O(e.title || "Untitled catalog"), 9, jo),
          f("p", {
            class: "kx-head-sub",
            title: o.value
          }, O(o.value), 9, Mo)
        ]),
        f("div", Uo, [
          C(c(we), {
            modelValue: L.value,
            "onUpdate:modelValue": i[1] || (i[1] = (l) => L.value = l),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          ut(n.$slots, "default"),
          e.schema.access.write ? (s(), R(c(B), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: i[2] || (i[2] = (l) => $.value = !0)
          }, {
            default: j(() => [
              C(c(F), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              i[15] || (i[15] = U(" New product", -1))
            ]),
            _: 1
          })) : A("", !0)
        ])
      ]),
      f("div", Fo, [
        C(c(We), {
          modelValue: E.value,
          "onUpdate:modelValue": i[3] || (i[3] = (l) => E.value = l),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...Ve.value.map((l) => ({ value: l, label: c(G)(l) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        C(c(We), {
          modelValue: P.value,
          "onUpdate:modelValue": i[4] || (i[4] = (l) => P.value = l),
          "aria-label": "Status",
          placeholder: "Any status",
          options: te,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        C(c(B), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ce.value,
          onClick: i[5] || (i[5] = (l) => ce.value = !ce.value)
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            i[16] || (i[16] = U(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        J.value.length ? (s(), R(c(B), {
          key: 0,
          type: "button",
          "aria-expanded": x.value,
          "aria-controls": "scope-filters",
          onClick: i[6] || (i[6] = (l) => x.value = !x.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            i[17] || (i[17] = U(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : A("", !0),
        f("span", Bo, [
          e.schema.access.admin && c(r) ? (s(), d(N, { key: 0 }, [
            C(c(B), {
              severity: "secondary",
              text: "",
              onClick: i[7] || (i[7] = (l) => c(At)(e.catalogId))
            }, {
              default: j(() => [
                C(c(F), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                i[18] || (i[18] = U(" Settings", -1))
              ]),
              _: 1
            }),
            C(c(B), {
              severity: "secondary",
              text: "",
              onClick: i[8] || (i[8] = (l) => c(At)(e.catalogId, "form-layout"))
            }, {
              default: j(() => [
                C(c(F), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                i[19] || (i[19] = U(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : A("", !0)
        ])
      ]),
      C(c(Xr), {
        visible: ce.value,
        "onUpdate:visible": i[10] || (i[10] = (l) => ce.value = l),
        header: "Columns",
        position: "right"
      }, {
        default: j(() => [
          (s(!0), d(N, null, W(Ke.value, (l) => (s(), d("section", {
            key: l.aspect,
            class: "pim-column-group"
          }, [
            f("h3", null, O(c(G)(l.aspect)), 1),
            (s(!0), d(N, null, W(l.codes, (_) => (s(), d("label", {
              key: _,
              class: "pim-column-option"
            }, [
              C(c(Ct), {
                binary: "",
                "model-value": se.value.includes(_),
                "onUpdate:modelValue": (H) => ye(_, H)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              U(" " + O(c(G)(_)), 1)
            ]))), 128))
          ]))), 128)),
          f("section", Do, [
            i[21] || (i[21] = f("h3", null, "Product", -1)),
            f("label", Ho, [
              C(c(Ct), {
                binary: "",
                "model-value": xe.value,
                "onUpdate:modelValue": i[9] || (i[9] = (l) => y(l))
              }, null, 8, ["model-value"]),
              i[20] || (i[20] = U(" Version", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      cr(f("div", qo, [
        (s(!0), d(N, null, W(J.value, (l) => (s(), d("section", {
          key: l.id,
          class: "pim-table pim-scope-filters"
        }, [
          f("h2", Wo, O(c(Ut)(l.title, "Scope")) + " filters", 1),
          C($o, {
            schema: Oe(l),
            "model-value": oe.value[l.id] ?? {},
            "onUpdate:modelValue": (_) => Ee(l.id, _)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [pr, x.value]
      ]),
      X.value.length ? (s(), d("div", Jo, [
        f("span", null, O(X.value.length) + " selected", 1),
        (s(!0), d(N, null, W(Se.value.filter((l) => ie.value.includes(l.tag)), (l) => (s(), R(ve(l.tag), {
          key: l.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(X.value.filter((_) => ue.value.includes(_))),
          target: "selection",
          onDone: Fe
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : A("", !0),
      S.value && !$.value ? (s(), d("div", Ko, O(S.value), 1)) : A("", !0),
      h.value ? (s(), d("div", Yo, "Loading…")) : p.value.length === 0 ? (s(), d("div", Go, [
        ge.value ? (s(), R(et, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (s(), R(et, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (s(), d("div", Qo, [
        f("table", Zo, [
          f("thead", null, [
            f("tr", null, [
              Se.value.length ? (s(), d("th", Xo, [...i[22] || (i[22] = [
                f("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : A("", !0),
              i[23] || (i[23] = f("th", null, "SKU", -1)),
              (s(!0), d(N, null, W(se.value, (l) => (s(), d("th", {
                key: l,
                class: fe({ num: c(nr)(e.schema.attributes[l]) }),
                "aria-sort": q.value?.field === l ? q.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                z(l) ? (s(), R(c(B), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(G)(l),
                  onClick: (_) => de(l)
                }, {
                  default: j(() => [
                    f("span", null, O(c(G)(l)), 1),
                    C(c(F), {
                      icon: q.value?.field !== l ? "tabler:arrows-sort" : q.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (s(), d(N, { key: 1 }, [
                  U(O(c(G)(l)), 1)
                ], 64))
              ], 10, ei))), 128)),
              i[24] || (i[24] = f("th", null, "Family", -1)),
              i[25] || (i[25] = f("th", null, "Status", -1)),
              xe.value ? (s(), d("th", ti, "Version")) : A("", !0),
              (s(!0), d(N, null, W(e.slots.columns, (l) => (s(), d("th", {
                key: l.tag,
                class: "num"
              }, O(l.title), 1))), 128))
            ])
          ]),
          f("tbody", null, [
            (s(!0), d(N, null, W(p.value, (l) => (s(), d("tr", {
              key: l.product_id
            }, [
              Se.value.length ? (s(), d("td", ri, [
                C(c(Ct), {
                  "aria-label": "Select " + l.sku,
                  "model-value": X.value.includes(l.product_id),
                  "onUpdate:modelValue": (_) => me(l.product_id, _),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : A("", !0),
              f("td", null, [
                C(c(B), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: l.sku,
                  title: l.sku,
                  onClick: (_) => c(Ce)({ name: "product", id: e.catalogId, product: l.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (s(!0), d(N, null, W(se.value, (_) => (s(), d("td", {
                key: _,
                class: fe({ muted: !Me(l, _), num: c(nr)(e.schema.attributes[_]) }),
                title: Me(l, _)
              }, O(Me(l, _) || "—"), 11, ai))), 128)),
              f("td", {
                title: c(G)(l.family)
              }, O(c(G)(l.family)), 9, oi),
              f("td", null, [
                C(c(qe), {
                  class: "kx-tag-sm",
                  severity: c(Tr)(l.status)
                }, {
                  default: j(() => [
                    U(O(c(He)(l.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              xe.value ? (s(), d("td", ii, O(l.version), 1)) : A("", !0),
              (s(!0), d(N, null, W(e.slots.columns, (_) => (s(), d("td", {
                key: _.tag,
                class: "num"
              }, [
                ee.value.includes(_.tag) ? (s(), R(ve(_.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(ue.value),
                  "product-id": l.product_id,
                  revision: Z.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : A("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        f("div", ni, [
          f("span", {
            class: "pim-foot-count",
            title: m.value
          }, O(m.value), 9, si),
          f("span", li, [
            C(c(B), {
              type: "button",
              disabled: h.value || I.value === void 0,
              onClick: ne,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: j(() => [
                C(c(F), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                i[26] || (i[26] = f("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            C(c(B), {
              type: "button",
              disabled: h.value || re.value == null,
              onClick: Ne,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: j(() => [
                i[27] || (i[27] = f("span", { class: "pim-foot-label" }, "Next page", -1)),
                C(c(F), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      C(c(ea), {
        visible: $.value,
        modal: "",
        draggable: !1,
        closable: !V.value,
        "close-on-escape": !V.value,
        header: "New product",
        class: "pim-dialog pim-dialog-open",
        "onUpdate:visible": i[14] || (i[14] = (l) => $.value = l)
      }, {
        default: j(() => [
          f("form", {
            class: "pim-stack",
            onSubmit: dr(yt, ["prevent"])
          }, [
            f("label", ci, [
              i[28] || (i[28] = f("span", { class: "small muted" }, "SKU", -1)),
              C(c(we), {
                modelValue: b.value,
                "onUpdate:modelValue": i[11] || (i[11] = (l) => b.value = l),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            f("label", pi, [
              i[29] || (i[29] = f("span", { class: "small muted" }, "Family", -1)),
              C(c(We), {
                modelValue: T.value,
                "onUpdate:modelValue": i[12] || (i[12] = (l) => T.value = l),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...Ve.value.map((l) => ({ value: l, label: c(G)(l) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            S.value ? (s(), d("div", di, O(S.value), 1)) : A("", !0),
            f("div", ui, [
              C(c(B), {
                type: "button",
                disabled: V.value,
                onClick: i[13] || (i[13] = (l) => $.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: j(() => [...i[30] || (i[30] = [
                  U("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              C(c(B), {
                type: "submit",
                disabled: V.value || !b.value.trim()
              }, {
                default: j(() => [...i[31] || (i[31] = [
                  U("Create", -1)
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
}), vi = { class: "kx-head" }, fi = { class: "kx-head-icon" }, hi = { class: "kx-head-text" }, gi = { class: "kx-title" }, xi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, bi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, yi = /* @__PURE__ */ _e({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = k(null), a = k(Mt()), o = k(""), p = k(""), v = k([]), m = Je(), h = M(() => a.value.actions.filter((P) => P.target === "catalog"));
    async function S(P) {
      const x = await Promise.all(h.value.map(async ($) => await rt($.tag) ? $.tag : null));
      P() && (v.value = x.filter(($) => $ !== null));
    }
    async function L() {
      const P = m();
      p.value = "";
      try {
        const [x, $] = await Promise.all([Q.schema(t.catalogId), Q.catalogSummary(t.catalogId)]);
        if (!P()) return;
        r.value = x, a.value = Vr(x), o.value = $.title || "Untitled catalog", S(P);
      } catch (x) {
        P() && (p.value = x instanceof Error ? x.message : "Could not load the catalog.");
      }
    }
    const E = gt(`component.${t.catalogId}`, () => {
      L();
    });
    return jt(L), Le(() => {
      E(), m();
    }), (P, x) => r.value ? (s(), R(mi, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: o.value
    }, {
      default: j(() => [
        (s(!0), d(N, null, W(h.value, ($) => (s(), d(N, {
          key: $.tag
        }, [
          v.value.includes($.tag) ? (s(), R(ve($.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: L,
            onNavigate: c(Ot)
          }, null, 40, ["catalog-id", "onNavigate"])) : A("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (s(), d(N, { key: 1 }, [
      f("header", vi, [
        C(c(B), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: x[0] || (x[0] = ($) => c(Ce)({ name: "catalogs" }))
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", fi, [
          C(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", hi, [
          f("h1", gi, O(o.value || "Catalog"), 1),
          x[1] || (x[1] = f("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      p.value ? (s(), d("div", xi, [
        U(O(p.value) + " ", 1),
        C(c(B), {
          type: "button",
          onClick: L,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            x[2] || (x[2] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (s(), d("div", bi, "Loading…"))
    ], 64));
  }
}), ki = { class: "pim-stack tight" }, wi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, Ci = /* @__PURE__ */ _e({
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
    const r = e, a = t, o = k([]), p = k(), v = k(""), m = k(!1), h = Je(), S = M(() => r.attribute.cardinality !== "one"), L = M(() => Qe(r.attribute, r.modelValue).map((x) => typeof x == "string" ? x : Ft(x))), E = M(() => {
      const x = o.value.filter((b) => !b.retired || L.value.includes(b.code)).map((b) => ({ value: b.code, label: Ar(b) })), $ = new Set(x.map((b) => b.value));
      return [...L.value.filter((b) => !$.has(b)).map((b) => ({ value: b, label: b })), ...x];
    });
    async function P(x) {
      const $ = h();
      v.value = "", m.value = !0;
      try {
        const b = await Q.termsPage(r.catalogId, r.attribute.vocabulary, x);
        if (!$()) return;
        o.value = x ? [...o.value, ...b.terms] : b.terms, p.value = b.next;
      } catch (b) {
        $() && (v.value = b instanceof Error ? b.message : "Could not load the choices.");
      } finally {
        $() && (m.value = !1);
      }
    }
    return pe(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      P();
    }, { immediate: !0 }), Le(() => {
      h();
    }), (x, $) => (s(), d("div", ki, [
      e.readonly ? (s(), d("p", {
        key: 0,
        class: fe(["pim-read", { muted: !L.value.length }])
      }, O(E.value.filter((b) => L.value.includes(b.value)).map((b) => b.label).join(", ") || "Not set"), 3)) : (s(), R(ve(S.value ? c(la) : c(We)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": S.value ? L.value : L.value[0],
        options: E.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: S.value ? "chip" : void 0,
        placeholder: S.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: m.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": $[1] || ($[1] = (b) => a("update:modelValue", S.value ? b ?? [] : b ?? void 0))
      }, lr({ _: 2 }, [
        p.value ? {
          name: "footer",
          fn: j(() => [
            C(c(B), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: m.value,
              onClick: $[0] || ($[0] = dr((b) => P(p.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      v.value ? (s(), d("div", wi, O(v.value), 1)) : A("", !0)
    ]));
  }
});
function _i(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((a) => [a, r[a] ?? "*"])));
}
function Si(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const $i = {
  key: 1,
  class: "pim-stack"
}, Ei = {
  key: 3,
  class: "row"
}, Vi = {
  key: 4,
  class: "pim-money"
}, zi = {
  class: "pim-currency",
  "aria-hidden": "true"
}, Ti = {
  key: 6,
  class: "pim-quantity"
}, Oi = {
  key: 9,
  class: "pim-media muted"
}, Ai = {
  key: 10,
  class: "pim-picker"
}, Ii = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Pi = {
  key: 1,
  class: "pim-chips"
}, Li = {
  key: 2,
  class: "pim-read muted"
}, Ni = ["inert"], Ri = {
  key: 0,
  class: "pim-chips"
}, ji = ["value"], Mi = {
  key: 2,
  class: "muted small"
}, Ui = ["id"], Fi = /* @__PURE__ */ _e({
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
    const r = e, a = t, o = k(!1);
    Ze(async () => {
      ft(r.attribute) === "component" && (o.value = await rt("wc-component-picker"));
    });
    function p(y) {
      const D = y.detail?.thread_id;
      if (!D) {
        J(S.value ? te.value : void 0);
        return;
      }
      const z = { ref: ["component", D] };
      J(S.value ? [...te.value.filter((q) => q.ref[1] !== D), z] : z);
    }
    const v = M(() => r.attribute), m = M(() => ft(v.value)), h = M(() => Qe(v.value, r.modelValue).map((y) => typeof y == "string" ? y : Ft(y))), S = M(() => v.value.cardinality !== "one"), L = M(() => r.readonly && !r.editorTag && v.value.form !== "ref"), E = M(() => {
      const y = r.modelValue;
      return ht(y, void 0, v.value);
    }), P = M(() => {
      const y = Qe(v.value, r.modelValue).length;
      return (y ? y + (y === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), x = M(() => r.inputId ?? "f-" + v.value.id), $ = M(() => Array.isArray(r.modelValue) ? r.modelValue : []), b = k([]);
    let T = 0, V = null;
    pe(() => r.modelValue, () => {
      b.value = V?.length === $.value.length ? V : $.value.map((y, w) => b.value[w] ?? T++), V = null;
    }, { immediate: !0 });
    function ee(y, w) {
      const D = [...$.value];
      D[y] = w, J(D);
    }
    function I() {
      const y = v.value.form === "record" ? {} : v.value.form === "bool" ? !1 : v.value.form === "int" || v.value.form === "dec" ? 0 : "";
      V = [...b.value, T++], J([...$.value, y]);
    }
    const re = /* @__PURE__ */ new Set();
    function Z(y, w) {
      w ? re.delete(y) : re.add(y), a("validity", re.size === 0);
    }
    function X(y) {
      re.delete(b.value[y]), a("validity", re.size === 0), V = b.value.filter((w, D) => D !== y), J($.value.filter((w, D) => D !== y));
    }
    const ie = k(""), K = M(() => ie.value || r.problem || ""), oe = M(() => K.value ? { "aria-invalid": !0, "aria-describedby": x.value + "-problem" } : {}), he = k("");
    let ue = "";
    pe(() => r.modelValue, (y) => {
      const w = JSON.stringify(y ?? {}, null, 1);
      w !== ue && (ue = w, he.value = w, ie.value = "", v.value.form === "record" && !S.value && a("validity", !0));
    }, { immediate: !0 });
    function Se(y) {
      he.value = y;
      try {
        const w = Si(y);
        ue = JSON.stringify(w, null, 1), ie.value = "", a("validity", !0), J(w);
      } catch (w) {
        ie.value = w instanceof Error ? w.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function J(y) {
      a("update:modelValue", y);
    }
    const Oe = M(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), $e = M(() => {
      const y = r.modelValue;
      return y == null ? "" : typeof y == "string" || typeof y == "number" ? String(y) : tt(y);
    }), Ee = M(() => Oo(v.value)), ne = M(() => {
      const y = r.modelValue;
      if (y && typeof y == "object" && "v" in y) {
        const w = y;
        return { amount: tt(w.v), unit: w.u };
      }
      if (typeof y == "string") {
        const [w, D] = y.split(/\s+/);
        return { amount: w ?? "", unit: D ?? Ee.value[0] ?? "" };
      }
      return { amount: "", unit: Ee.value[0] ?? "" };
    });
    function Ne(y, w) {
      J(y.trim() === "" ? void 0 : `${y.trim()} ${w}`);
    }
    const me = k(""), ge = k([]), Ve = k(""), te = M(() => Qe(v.value, r.modelValue).filter((y) => !!y && typeof y == "object" && "ref" in y)), ae = k({});
    async function Ae() {
      const y = typeof me.value == "string" ? me.value.trim() : "";
      if (!y) {
        ge.value = [];
        return;
      }
      try {
        ge.value = (await Q.query(r.catalogId, { text: y, limit: 8 })).items;
      } catch (w) {
        Ve.value = w instanceof Error ? w.message : "Could not search products.";
      }
    }
    function Ke(y) {
      ae.value[y.product_id] = y.sku;
      const w = { ref: ["product", y.product_id] };
      J(S.value ? [...te.value.filter((D) => D.ref[1] !== y.product_id), w] : w), me.value = "", ge.value = [];
    }
    function Re(y) {
      const w = te.value.filter((D) => D.ref[1] !== y);
      J(S.value ? w : void 0);
    }
    async function je() {
      if (m.value === "product") {
        for (const y of te.value)
          if (!ae.value[y.ref[1]])
            try {
              ae.value[y.ref[1]] = (await Q.product(r.catalogId, { id: y.ref[1] })).product.sku;
            } catch {
              ae.value[y.ref[1]] = y.ref[1];
            }
      }
    }
    Ze(je), pe(te, je);
    function Ie(y) {
      const w = y.split(",").map((z) => z.trim()).filter(Boolean);
      if (!w.length) return J(void 0);
      const D = w.map((z) => ({ ref: [m.value, z] }));
      J(S.value ? D : D[0]);
    }
    const se = M(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, dt(v.value) ? 10 : 16) : "");
    function xe(y) {
      if (!y) return J(void 0);
      J(dt(v.value) ? y : y + ":00Z");
    }
    const ce = M(() => JSON.stringify(r.modelValue ?? null)), be = M(() => JSON.stringify(r.attribute.config ?? {}));
    function ye(y) {
      const w = y.detail;
      J(w && typeof w == "object" && "value" in w ? w.value : w);
    }
    return (y, w) => {
      const D = Br("FieldControl", !0);
      return s(), d(N, null, [
        L.value ? (s(), d("p", {
          key: 0,
          class: fe(["pim-read", { muted: !E.value }])
        }, O(E.value || "Not set"), 3)) : S.value && e.attribute.form !== "ref" && !e.editorTag ? (s(), d("div", $i, [
          (s(!0), d(N, null, W($.value, (z, q) => (s(), d("div", {
            key: b.value[q],
            class: "row"
          }, [
            C(D, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": x.value + "-" + q,
              revision: e.revision,
              "model-value": z,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (de) => ee(q, de),
              onValidity: (de) => Z(b.value[q], de)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            C(c(B), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (q + 1),
              onClick: (de) => X(q),
              severity: "secondary",
              outlined: ""
            }, {
              default: j(() => [
                C(c(F), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                w[12] || (w[12] = U(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          C(c(B), {
            type: "button",
            disabled: e.disabled,
            onClick: I,
            severity: "secondary",
            outlined: ""
          }, {
            default: j(() => [
              C(c(F), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              w[13] || (w[13] = U(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (s(), R(ve(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: ce.value,
          config: be.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: ye
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (s(), d("label", Ei, [
          C(c(sa), {
            "input-id": x.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": w[0] || (w[0] = (z) => J(z))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          f("span", null, O(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(It)(e.attribute) ? (s(), d("div", Vi, [
          C(c(we), ze(oe.value, {
            id: x.value,
            type: "text",
            inputmode: "decimal",
            value: $e.value,
            disabled: e.disabled,
            onInput: w[1] || (w[1] = (z) => J(z.target.value === "" ? void 0 : z.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          f("span", zi, O(c(It)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (s(), R(c(we), ze({ key: 5 }, oe.value, {
          id: x.value,
          type: "text",
          inputmode: "decimal",
          value: $e.value,
          disabled: e.disabled,
          onInput: w[2] || (w[2] = (z) => J(z.target.value === "" ? void 0 : z.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (s(), d("div", Ti, [
          C(c(we), ze(oe.value, {
            id: x.value,
            type: "text",
            inputmode: "decimal",
            value: ne.value.amount,
            disabled: e.disabled,
            onInput: w[3] || (w[3] = (z) => Ne(z.target.value, ne.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          C(c(We), {
            "model-value": ne.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": w[4] || (w[4] = (z) => Ne(ne.value.amount, z)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...Ee.value.map((z) => ({ value: z, label: String(z) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (s(), R(c(we), ze({ key: 7 }, oe.value, {
          id: x.value,
          type: c(dt)(e.attribute) ? "date" : "datetime-local",
          value: se.value,
          disabled: e.disabled,
          onInput: w[5] || (w[5] = (z) => xe(z.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && m.value === "term" ? (s(), R(Ci, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": x.value,
          label: e.label,
          "onUpdate:modelValue": J
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && m.value === "asset" ? (s(), d("p", Oi, [
          C(c(F), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          f("span", null, O(P.value), 1)
        ])) : e.attribute.form === "ref" && m.value === "product" ? (s(), d("div", Ai, [
          Ve.value ? (s(), d("div", Ii, O(Ve.value), 1)) : A("", !0),
          te.value.length ? (s(), d("div", Pi, [
            (s(!0), d(N, null, W(te.value, (z) => (s(), R(c(qe), {
              key: z.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: j(() => [
                U(O(ae.value[z.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (s(), R(c(B), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ae.value[z.ref[1]] ?? z.ref[1]),
                  onClick: (q) => Re(z.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    C(c(F), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : A("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : A("", !0),
          e.readonly && !te.value.length ? (s(), d("p", Li, "Not set")) : A("", !0),
          !e.disabled && !e.readonly ? cr((s(), R(c(na), {
            key: 3,
            "input-id": x.value,
            modelValue: me.value,
            "onUpdate:modelValue": w[6] || (w[6] = (z) => me.value = z),
            suggestions: ge.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Ae,
            onItemSelect: w[7] || (w[7] = (z) => Ke(z.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])), [
            [pr, S.value || !te.value.length]
          ]) : A("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (m.value === "component" || e.linkTag) ? (s(), d("p", {
          key: 11,
          class: fe(["pim-read", { muted: !te.value.length }])
        }, [
          te.value.length ? e.detailTag ? (s(!0), d(N, { key: 1 }, W(te.value, (z) => (s(), R(ve(e.detailTag), {
            key: z.ref[1],
            "catalog-id": e.catalogId,
            kind: m.value,
            target: z.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (s(), d(N, { key: 2 }, [
            U(O(E.value), 1)
          ], 64)) : (s(), d(N, { key: 0 }, [
            U("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && m.value === "component" && !e.linkTag ? (s(), d("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          S.value ? (s(), d("div", Ri, [
            (s(!0), d(N, null, W(te.value, (z) => (s(), R(c(qe), {
              key: z.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: j(() => [
                w[14] || (w[14] = U("Linked component", -1)),
                e.disabled ? A("", !0) : (s(), R(c(B), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (q) => Re(z.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: j(() => [
                    C(c(F), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : A("", !0),
          o.value ? (s(), d("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: S.value ? "" : te.value[0]?.ref[1] ?? "" }),
            onChange: p
          }, null, 40, ji)) : (s(), d("span", Mi, "Component picker is loading."))
        ], 8, Ni)) : e.attribute.form === "ref" && e.linkTag ? (s(), R(ve(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: m.value,
          value: ce.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: ye
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (s(), R(c(we), ze({ key: 14 }, oe.value, {
          id: x.value,
          value: h.value.join(", "),
          disabled: e.disabled,
          placeholder: m.value + " id",
          onInput: w[8] || (w[8] = (z) => Ie(z.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (s(), R(c(Ht), ze({ key: 15 }, oe.value, {
          id: x.value,
          rows: "3",
          value: he.value,
          disabled: e.disabled,
          onInput: w[9] || (w[9] = (z) => Se(z.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && Oe.value.length > 80 ? (s(), R(c(Ht), ze({ key: 16 }, oe.value, {
          id: x.value,
          rows: "3",
          value: Oe.value,
          disabled: e.disabled,
          onInput: w[10] || (w[10] = (z) => J(z.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (s(), R(c(we), ze({ key: 17 }, oe.value, {
          id: x.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: Oe.value,
          disabled: e.disabled,
          onInput: w[11] || (w[11] = (z) => J(z.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        K.value ? (s(), d("span", {
          key: 18,
          id: x.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, O(K.value), 9, Ui)) : A("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (s(!0), d(N, { key: 19 }, W(c(Qe)(e.attribute, e.modelValue), (z) => (s(), R(ve(e.detailTag), {
          key: z.ref[1],
          "catalog-id": e.catalogId,
          kind: m.value,
          target: z.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : A("", !0)
      ], 64);
    };
  }
});
function Bi(e, t, r) {
  if (r) return e.length - 1;
  let a = 0;
  return e.forEach((o, p) => {
    o <= t && (a = p);
  }), a;
}
function Di(e, t) {
  const r = k(""), a = k(!1);
  let o = !1, p = null;
  const v = () => Array.from(e.value?.querySelectorAll("[data-aspect]") ?? []);
  function m() {
    if (!p || o) return;
    const $ = v();
    if (!$.length) return;
    const b = p.getBoundingClientRect().top + (t.value?.offsetHeight ?? 0) + 24, T = p.scrollTop > 0 && p.scrollTop + p.clientHeight >= p.scrollHeight - 2;
    r.value = $[Bi($.map((V) => V.getBoundingClientRect().top), b, T)].dataset.aspect ?? "";
  }
  function h() {
    if (!p) return;
    const $ = a.value ? t.value?.offsetHeight ?? 0 : 0;
    a.value = p.scrollHeight - $ > p.clientHeight + 1, m();
  }
  function S($) {
    const b = v().find((V) => V.dataset.aspect === $);
    if (!b) return;
    o = !0, r.value = $;
    const T = b.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches;
    b.scrollIntoView({ behavior: T ? "auto" : "smooth", block: "start" });
  }
  const L = () => {
    o = !1;
  };
  let E;
  const P = ["wheel", "touchmove", "keydown", "pointerdown"];
  function x() {
    E?.disconnect(), p?.removeEventListener("scroll", m);
    for (const $ of P) p?.removeEventListener($, L);
    p = null;
  }
  return pe(e, ($) => {
    if (x(), p = $?.closest(".pim-page") ?? null, !(!$ || !p)) {
      p.addEventListener("scroll", m, { passive: !0 });
      for (const b of P) p.addEventListener(b, L, { passive: !0 });
      E = new ResizeObserver(h), E.observe(p), E.observe($);
    }
  }, { flush: "post" }), Dr(x), { current: r, scrolls: a, jump: S };
}
const Hi = { class: "kx-head pim-head" }, qi = { class: "kx-head-icon" }, Wi = { class: "kx-head-text" }, Ji = { class: "pim-title-line" }, Ki = ["title"], Yi = { class: "mono" }, Gi = { class: "kx-head-sub" }, Qi = { class: "kx-head-actions" }, Zi = {
  key: 1,
  class: "muted small",
  role: "status"
}, Xi = { class: "pim-status-value" }, en = ["data-status"], tn = { class: "small muted" }, rn = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, an = {
  key: 2,
  class: "kx-loading"
}, on = {
  key: 0,
  class: "pim-lineage small muted"
}, nn = { key: 0 }, sn = { class: "form pim-product-form" }, ln = ["data-aspect"], cn = { class: "pim-aspect-head" }, pn = { class: "pim-fields" }, dn = { class: "pim-f-label" }, un = ["for"], mn = ["title", "aria-label"], vn = {
  key: 0,
  class: "pim-f-note on"
}, fn = {
  key: 1,
  class: "pim-f-note"
}, hn = {
  key: 0,
  class: "pim-extension-panel"
}, gn = { class: "pim-stack" }, xn = { class: "pim-table" }, bn = { class: "pim-group-head" }, yn = { class: "pim-card-body pad pim-stack history" }, kn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, wn = {
  key: 1,
  class: "muted small"
}, Cn = {
  key: 2,
  class: "muted small",
  role: "status"
}, _n = ["title"], Sn = {
  key: 0,
  class: "muted small"
}, $n = { class: "muted small pim-history-by" }, En = ["datetime"], Vn = { class: "pim-table" }, zn = { class: "pim-group-head" }, Tn = { class: "pim-card-body pad pim-stack" }, On = {
  key: 0,
  class: "muted small"
}, An = {
  key: 1,
  class: "muted small"
}, In = { class: "muted small" }, Pn = {
  key: 2,
  class: "small muted pim-findings"
}, Ln = /* @__PURE__ */ _e({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = k(null), a = k(null), o = k(Mt()), p = k([]), v = k(0), m = k({}), h = k(/* @__PURE__ */ new Map()), S = k(/* @__PURE__ */ new Map()), L = k(""), E = k(!1), P = k(!1), x = k(""), $ = k(""), b = k(null), T = Je(), V = k(/* @__PURE__ */ new Set());
    function ee(u, g) {
      g ? V.value.delete(K(u)) : V.value.add(K(u));
    }
    const I = M(() => a.value?.product), re = M(() => {
      const u = a.value?.values["core.name"]?.value;
      return typeof u == "string" && u.trim() ? u : I.value?.sku || "Untitled product";
    }), Z = M(() => r.value && I.value ? r.value.families[I.value.family] : void 0), X = M(() => {
      if (!r.value || !I.value || !a.value) return [];
      const u = I.value.product_id, g = a.value.values, n = /* @__PURE__ */ new Map();
      for (const [l, _] of Object.entries(r.value.attributes)) {
        if (g[l]?.owner !== u) continue;
        const H = l.split(".")[0];
        n.has(H) || n.set(H, []), n.get(H).push([l, _]);
      }
      const i = Or(r.value);
      return [...n.entries()].sort(([l], [_]) => i(l, _)).map(([l, _]) => ({ aspect: l, attributes: _.sort(([H], [le]) => i(H, le)) }));
    }), ie = M(() => r.value?.dimensions ?? []);
    function K(u) {
      return _i(u, r.value?.attributes[u]?.scope ?? [], m.value);
    }
    function oe(u) {
      const g = h.value.get(K(u));
      return g ? g.clear ? void 0 : g.value : a.value?.values[u]?.value;
    }
    function he(u) {
      const g = a.value?.values[u];
      return !g || h.value.has(K(u)) ? "" : g.state === "inherited" ? "inherited" : g.state === "fallback" ? "falls back" : g.state === "default" ? "default" : g.state === "cleared" ? "intentionally empty" : g.source ? "from " + g.source : "";
    }
    function ue(u) {
      const g = a.value?.values[u];
      return !r.value?.access.write || !!g && g.state === "inherited";
    }
    function Se(u, g) {
      S.value.delete(K(u)), h.value.size || (b.value = I.value?.version ?? null), g === void 0 || g === "" ? h.value.set(K(u), { clear: !0 }) : h.value.set(K(u), { value: g }), h.value = new Map(h.value);
    }
    function J(u) {
      h.value.delete(K(u)), S.value.delete(K(u)), h.value = new Map(h.value), V.value.delete(K(u)), h.value.size || (b.value = null);
    }
    function Oe() {
      h.value = /* @__PURE__ */ new Map(), S.value.clear(), V.value.clear(), b.value = null, ae();
    }
    function $e(u) {
      if (!r.value) return [];
      const g = Ao(Z.value, u), n = Io(r.value, g);
      return n.length ? n : g;
    }
    function Ee(u, g) {
      const n = [], i = he(u);
      return i && n.push(i), g.cardinality !== "one" && !ue(u) && n.push(g.cardinality === "set" ? "several" : "in order"), g.scope.length && n.push("per " + g.scope.join(" and ")), n.join(" · ");
    }
    const ne = ["active", "draft", "archived"].map((u) => ({ value: u, label: He(u) })), Ne = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function me(u) {
      if (!I.value || E.value || h.value.size) return !1;
      E.value = !0, L.value = "";
      try {
        const n = (await Q.apply(t.catalogId, [{ product: { id: I.value.product_id }, expect_version: I.value.version, ...u }])).outcomes[0];
        if (n?.outcome === "updated" || n?.outcome === "unchanged") return !0;
        if (n?.outcome === "conflict")
          return await ae(), L.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const i = n?.findings?.[0];
        return L.value = i?.code && Ne[i.code] || i?.message || "The catalog did not accept the change.", !1;
      } catch (g) {
        return L.value = g instanceof Error ? g.message : "Could not change the product.", !1;
      } finally {
        E.value = !1;
      }
    }
    async function ge(u) {
      u !== I.value?.status && await me({ status: u }) && await ae();
    }
    async function Ve() {
      if (!I.value) return;
      await Lt.confirm({
        header: "Delete product",
        message: `${I.value.sku} “${re.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await me({ delete: !0 }) && Ce({ name: "catalog", id: t.catalogId });
    }
    async function te() {
      if (!(!I.value || !r.value || V.value.size)) {
        E.value = !0, L.value = "", x.value = "", S.value.clear();
        try {
          const u = [], g = [];
          for (const [_, H] of h.value) {
            const [le, Ye] = _.split("|"), Ge = r.value.attributes[le], Be = { attr: le }, Bt = JSON.parse(Ye), kt = {};
            for (const wt of Ge.scope) Bt[wt] && (kt[wt] = Bt[wt]);
            Object.keys(kt).length && (Be.ctx = kt), H.clear ? g.push(Be) : u.push({ ...Be, value: H.value });
          }
          const n = { product: { id: I.value.product_id }, expect_version: b.value ?? I.value.version };
          u.length && (n.set = u), g.length && (n.clear = g);
          const l = (await Q.apply(t.catalogId, [n])).outcomes[0];
          if (l?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!l || l.outcome !== "updated" && l.outcome !== "unchanged") {
            const _ = (l?.findings ?? []).filter((H) => !H.attribute || !h.value.has(K(H.attribute)) ? !0 : (S.value.set(K(H.attribute), sr(H, r.value?.attributes[H.attribute], oe(H.attribute))), !1));
            if (S.value.size && !_.length) return;
            throw new Error(_.map((H) => (H.attribute ? G(H.attribute) + ": " : "") + sr(H)).join("; ") || "The catalog did not accept the changes.");
          }
          h.value = /* @__PURE__ */ new Map(), b.value = null, x.value = l.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${l.version}`, setTimeout(() => {
            h.value.size === 0 && (x.value = "");
          }, 4e3), await ae();
        } catch (u) {
          L.value = u instanceof Error ? u.message : "Could not save.";
        } finally {
          E.value = !1;
        }
      }
    }
    async function ae() {
      const u = T();
      P.value = !0;
      const g = { ...m.value };
      L.value = "";
      try {
        const n = await Q.schema(t.catalogId);
        if (!u()) return;
        for (const _ of n.dimensions) g[_.name] || (g[_.name] = _.members[0]);
        const i = await Q.product(t.catalogId, { id: t.productId }, Object.keys(g).length ? g : void 0);
        if (!u()) return;
        m.value = g, r.value = n, a.value = i, o.value = Vr(n), Fe(), bt(), $.value || ($.value = (await Q.catalogSummary(t.catalogId)).title);
        const l = await Promise.all(wo(o.value).map(async (_) => await rt(_) ? _ : null));
        if (!u()) return;
        p.value = l.filter((_) => _ !== null);
      } catch (n) {
        if (!u()) return;
        L.value = n instanceof Error ? n.message : "Could not load the product.";
      } finally {
        u() && (P.value = !1);
      }
    }
    function Ae(u) {
      const g = o.value.editors[u.type];
      return g && p.value.includes(g) ? g : void 0;
    }
    function Ke(u) {
      const g = o.value.links[ft(u)]?.picker;
      return g && p.value.includes(g) ? g : void 0;
    }
    function Re(u) {
      const g = o.value.links[ft(u)]?.detail;
      return g && p.value.includes(g) ? g : void 0;
    }
    function je(u, g) {
      m.value = { ...m.value, [u]: g }, ae();
    }
    const Ie = k(null), se = k(null), { current: xe, scrolls: ce, jump: be } = Di(Ie, se), ye = M(() => Object.entries(a.value?.readiness ?? {})), y = k([]), w = k({}), D = k(""), z = k({});
    async function q() {
      const u = new Set(y.value.flatMap((n) => n.attribute && r.value?.attributes[n.attribute]?.vocabulary || [])), g = await Promise.all([...u].map(async (n) => [n, (await Q.termsPage(t.catalogId, n)).terms]));
      z.value = Object.fromEntries(g);
    }
    const de = k("");
    async function bt() {
      D.value = "", de.value = "";
      try {
        y.value = (await Q.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (u) {
        D.value = u instanceof Error ? u.message : "Could not load history.";
        return;
      }
      try {
        await q();
      } catch {
      }
      try {
        w.value = await Q.principalLabels(y.value.map((u) => u.actor));
      } catch (u) {
        de.value = u instanceof Error ? u.message : "Could not load names.";
      }
    }
    function Me(u) {
      if (u.kind === "value" || u.attribute)
        return Po(u.attribute ? G(u.attribute) : "value", u.before, u.after, u.attribute ? r.value?.attributes[u.attribute] : void 0, z.value);
      switch (u.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(u.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${He(String(u.before ?? ""))} → ${He(String(u.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return G(u.kind);
      }
    }
    const Ue = k([]);
    async function Fe() {
      const u = [];
      let g = I.value?.parent_id;
      for (; g; )
        try {
          const n = await Q.product(t.catalogId, { id: g });
          u.unshift({ product_id: n.product.product_id, sku: n.product.sku }), g = n.product.parent_id;
        } catch {
          break;
        }
      Ue.value = u;
    }
    function yt(u) {
      const g = u.context ? ` for ${u.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", n = u.attribute ? G(u.attribute) : "";
      return u.code === "missing" ? `${n} is missing${g}` : u.code === "not_authored" ? `${n} needs its own value${g}, not a fallback` : u.code === "check_unavailable" ? "A check could not run" : u.message ?? `${u.code ?? "finding"} ${n}${g}`;
    }
    const at = gt(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), v.value++, h.value.size === 0 && ae();
    });
    return jt(ae), Le(() => {
      at(), T();
    }), (u, g) => (s(), d(N, null, [
      f("header", Hi, [
        C(c(B), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + ($.value || "catalog"),
          onClick: g[0] || (g[0] = (n) => c(Ce)({ name: "catalog", id: e.catalogId }))
        }, {
          default: j(() => [
            C(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        f("div", qi, [
          C(c(F), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        f("div", Wi, [
          f("div", Ji, [
            f("h1", {
              class: "kx-title pim-one-line",
              title: re.value
            }, O(re.value), 9, Ki),
            I.value ? (s(), d(N, { key: 0 }, [
              f("code", Yi, O(I.value.sku), 1),
              C(c(qe), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(G)(I.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? A("", !0) : (s(), R(c(qe), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(Tr)(I.value.status),
                value: c(He)(I.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : A("", !0)
          ]),
          f("p", Gi, O([$.value || "Catalog", I.value ? "Version " + I.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        f("div", Qi, [
          h.value.size ? (s(), R(c(qe), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : x.value ? (s(), d("span", Zi, O(x.value), 1)) : A("", !0),
          (s(!0), d(N, null, W(o.value.actions.filter((n) => n.target === "product"), (n) => (s(), d(N, {
            key: n.tag
          }, [
            I.value && p.value.includes(n.tag) ? (s(), R(ve(n.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([I.value.product_id]),
              target: "product",
              onNavigate: c(Ot)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : A("", !0)
          ], 64))), 128)),
          I.value && r.value?.access.write ? (s(), d(N, { key: 2 }, [
            C(c(We), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": I.value.status,
              options: c(ne),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: E.value || P.value || h.value.size > 0,
              title: h.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": ge
            }, {
              value: j(({ value: n }) => [
                f("span", Xi, [
                  f("span", {
                    class: "pim-dot",
                    "data-status": n,
                    "aria-hidden": "true"
                  }, null, 8, en),
                  U(O(c(He)(n)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            C(c(B), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: h.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: E.value || P.value || h.value.size > 0,
              onClick: Ve
            }, {
              default: j(() => [
                C(c(F), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : A("", !0),
          r.value?.access.write ? (s(), R(c(B), {
            key: 3,
            type: "button",
            disabled: !h.value.size || E.value,
            class: "pim-discard",
            onClick: Oe,
            severity: "secondary",
            outlined: ""
          }, {
            default: j(() => [
              C(c(F), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              g[2] || (g[2] = U(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : A("", !0),
          r.value?.access.write ? (s(), R(c(B), {
            key: 4,
            type: "button",
            disabled: !h.value.size || E.value || P.value || V.value.size > 0,
            class: "pim-primary",
            onClick: te
          }, {
            default: j(() => [...g[3] || (g[3] = [
              U("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : A("", !0)
        ])
      ]),
      I.value && r.value && (c(ce) && X.value.length > 1 || ie.value.length) ? (s(), d("div", {
        key: 0,
        ref_key: "barEl",
        ref: se,
        class: fe(["pim-toolbar", { "pim-sections": c(ce) }])
      }, [
        c(ce) && X.value.length > 1 ? (s(), R(c(ra), {
          key: 0,
          value: c(xe),
          "onUpdate:value": g[1] || (g[1] = (n) => c(be)(String(n)))
        }, {
          default: j(() => [
            C(c(aa), { pt: { tabList: { "aria-label": "Product sections" } } }, {
              default: j(() => [
                (s(!0), d(N, null, W(X.value, (n) => (s(), R(c(oa), {
                  key: n.aspect,
                  value: n.aspect
                }, {
                  default: j(() => [
                    U(O(c(G)(n.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : A("", !0),
        (s(!0), d(N, null, W(ie.value, (n) => (s(), d("label", {
          key: n.name,
          class: "row"
        }, [
          f("span", tn, O(c(G)(n.name)), 1),
          C(c(ia), {
            "model-value": m.value[n.name],
            options: n.members,
            "allow-empty": !1,
            "aria-label": n.name,
            "onUpdate:modelValue": (i) => je(n.name, i)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ], 2)) : A("", !0),
      L.value ? (s(), d("div", rn, O(L.value), 1)) : A("", !0),
      !I.value || !r.value ? (s(), d("div", an, "Loading…")) : (s(), d(N, { key: 3 }, [
        Ue.value.length ? (s(), d("div", on, [
          g[4] || (g[4] = U(" Belongs to ", -1)),
          (s(!0), d(N, null, W(Ue.value, (n, i) => (s(), d(N, {
            key: n.product_id
          }, [
            C(c(B), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: n.sku,
              onClick: (l) => c(Ce)({ name: "product", id: e.catalogId, product: n.product_id })
            }, null, 8, ["label", "onClick"]),
            i < Ue.value.length - 1 ? (s(), d("span", nn, " › ")) : A("", !0)
          ], 64))), 128))
        ])) : A("", !0),
        f("div", {
          ref_key: "editorEl",
          ref: Ie,
          class: "pim-editor"
        }, [
          f("section", sn, [
            X.value.length === 0 ? (s(), R(et, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : A("", !0),
            (s(!0), d(N, null, W(X.value, (n) => (s(), d("section", {
              key: n.aspect,
              class: "pim-aspect",
              "data-aspect": n.aspect
            }, [
              f("header", cn, [
                f("h3", null, O(c(G)(n.aspect)), 1)
              ]),
              f("div", pn, [
                (s(!0), d(N, null, W(n.attributes, ([i, l]) => (s(), d("div", {
                  key: i,
                  class: fe(["pim-f", ["pim-w-" + l.width, { dirty: h.value.has(K(i)), locked: ue(i), refused: S.value.has(K(i)) }]])
                }, [
                  f("div", dn, [
                    f("label", {
                      for: "f-" + l.id
                    }, [
                      U(O(c(G)(i)), 1),
                      $e(i).length && r.value.access.write ? (s(), d("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + $e(i).join(", "),
                        "aria-label": "required for " + $e(i).join(", ")
                      }, "*", 8, mn)) : A("", !0)
                    ], 8, un),
                    h.value.has(K(i)) ? (s(), d("span", vn, "edited")) : Ee(i, l) ? (s(), d("span", fn, O(Ee(i, l)), 1)) : A("", !0),
                    h.value.has(K(i)) ? (s(), R(c(B), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(G)(i),
                      title: "Revert",
                      disabled: E.value,
                      onClick: (_) => J(i),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: j(() => [
                        C(c(F), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : A("", !0)
                  ]),
                  C(Fi, {
                    "catalog-id": e.catalogId,
                    revision: v.value,
                    attribute: l,
                    "model-value": oe(i),
                    "editor-tag": Ae(l),
                    "link-tag": Ke(l),
                    disabled: E.value || P.value,
                    readonly: ue(i),
                    context: m.value,
                    "detail-tag": Re(l),
                    label: c(G)(i),
                    problem: S.value.get(K(i)),
                    onValidity: (_) => ee(i, _),
                    "onUpdate:modelValue": (_) => Se(i, _)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, ln))), 128)),
            (s(!0), d(N, null, W(o.value.panels, (n) => (s(), d(N, {
              key: n.tag
            }, [
              p.value.includes(n.tag) ? (s(), d("section", hn, [
                (s(), R(ve(n.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": I.value.product_id,
                  family: I.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: c(Ot)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : A("", !0)
            ], 64))), 128))
          ]),
          f("aside", gn, [
            f("div", xn, [
              f("div", bn, [
                C(c(F), { icon: "tabler:history" }),
                g[5] || (g[5] = f("h3", null, "History", -1))
              ]),
              f("div", yn, [
                D.value ? (s(), d("div", kn, O(D.value), 1)) : y.value.length === 0 ? (s(), d("div", wn, "No changes recorded yet.")) : A("", !0),
                de.value ? (s(), d("div", Cn, "Names unavailable: " + O(de.value), 1)) : A("", !0),
                (s(!0), d(N, null, W(y.value, (n) => (s(), d("div", {
                  key: n.seq + ":" + n.n,
                  class: "pim-history-row"
                }, [
                  f("div", {
                    title: Me(n) + (n.ctx ? " · " + n.ctx : "")
                  }, [
                    U(O(Me(n)), 1),
                    n.ctx ? (s(), d("span", Sn, " · " + O(n.ctx), 1)) : A("", !0)
                  ], 8, _n),
                  f("div", $n, [
                    f("span", null, [
                      U(O(w.value[n.actor] ?? c(Ut)(n.actor, "Person")), 1),
                      n.source ? (s(), d(N, { key: 0 }, [
                        U(" via " + O(n.source), 1)
                      ], 64)) : A("", !0)
                    ]),
                    f("time", {
                      datetime: n.at
                    }, O(c(zr)(n.at)), 9, En)
                  ])
                ]))), 128))
              ])
            ]),
            f("div", Vn, [
              f("div", zn, [
                C(c(F), { icon: "tabler:circle-check" }),
                g[6] || (g[6] = f("h3", null, "Readiness", -1))
              ]),
              f("div", Tn, [
                I.value.is_item ? ye.value.length === 0 ? (s(), d("div", An, "No requirement sets.")) : A("", !0) : (s(), d("div", On, "Readiness is evaluated on items.")),
                (s(!0), d(N, null, W(ye.value, ([n, i]) => (s(), d("div", {
                  key: n,
                  class: "row"
                }, [
                  f("span", {
                    class: fe(["pim-dot", i.length ? "bad" : "ok"])
                  }, null, 2),
                  f("span", null, O(c(G)(n)), 1),
                  f("span", In, O(i.length ? i.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                ye.value.some(([, n]) => n.length) ? (s(), d("ul", Pn, [
                  (s(!0), d(N, null, W(ye.value, ([n, i]) => (s(), d(N, { key: n }, [
                    (s(!0), d(N, null, W(i, (l, _) => (s(), d("li", {
                      key: n + _
                    }, O(yt(l)), 1))), 128))
                  ], 64))), 128))
                ])) : A("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), Nn = { class: "pim-page" }, Rn = /* @__PURE__ */ _e({
  __name: "PimApp",
  setup(e) {
    const t = Ya(), r = Ga();
    function a(v) {
      return String(v ?? "").replace(/^\/+|\/+$/g, "");
    }
    pe(() => t.value?.route, (v) => {
      const m = a(v);
      Tt.view = $r(m);
    }, { immediate: !0 });
    const o = eo((v) => {
      r("navigate", { route: v });
    });
    Le(o);
    const p = M(() => Tt.view);
    return (v, m) => (s(), d("div", Nn, [
      p.value.name === "catalogs" ? (s(), R(bo, { key: 0 })) : p.value.name === "catalog" ? (s(), R(yi, {
        key: p.value.id,
        "catalog-id": p.value.id
      }, null, 8, ["catalog-id"])) : (s(), R(Ln, {
        key: p.value.id + p.value.product,
        "catalog-id": p.value.id,
        "product-id": p.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), jn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color));background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}:is(.kx-drawer-mask,.kx-modal-mask):focus{outline:none;box-shadow:none}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:var(--kx-ink-danger)}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku.mono .p-button-label{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar.pim-sections{position:sticky;top:0;z-index:2;background:var(--p-content-background)}.pim-aspect{scroll-margin-top:56px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.pim-dialog-open>.p-dialog-content{overflow:visible}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--kx-ink-warn);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:var(--kx-ink-danger)}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:.3em}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;vertical-align:top;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:0}.pim-sort:is(:hover,:focus-visible) svg{opacity:.55}@media(hover:none){.pim-sort svg{opacity:.55}}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){:host{--pim-gutter: var(--kickside-system-surface-gutter, 16px)}.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}.p-togglebutton:not(:disabled){color:var(--p-text-color)}`, Mn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, Un = {
  wippy: Mn
};
class Ir extends Za {
  static get wippyConfig() {
    return {
      propsSchema: Un.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: jn
    };
  }
  static get vueConfig() {
    return { rootComponent: Rn, plugins: [wa] };
  }
}
async function ds() {
  return Ir;
}
Yr(import.meta.url, Ir);
export {
  ds as webComponent
};
