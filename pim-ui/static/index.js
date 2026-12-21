import Tr from "primevue/config";
import Or from "primevue/contextmenu";
import Ir from "primevue/menu";
import Ar from "primevue/portal";
import { renderSlot as ft, createCommentVNode as I, h as Pr, Teleport as Nr, ref as C, inject as Pt, onMounted as tt, onUnmounted as je, watch as ve, createApp as Lr, reactive as Rr, defineComponent as Ve, openBlock as i, createElementBlock as c, createElementVNode as h, normalizeClass as $e, createVNode as w, unref as s, toDisplayString as E, createTextVNode as B, createBlock as M, createSlots as nr, withCtx as U, computed as F, Fragment as j, renderList as Y, withDirectives as jr, vShow as Mr, resolveDynamicComponent as xe, withModifiers as sr, resolveComponent as Ur, mergeProps as Oe } from "vue";
import { addCollection as Fr, Icon as D } from "@iconify/vue";
import { config as Ft, addIcons as Br, on as it, applyThemeMode as st, host as Nt, hostCss as Dr, loadCss as qr, api as yt, loadByTagName as Hr, define as Wr } from "@wippy-fe/proxy";
import { getActivePinia as Jr, createPinia as Kr, setActivePinia as Yr } from "pinia";
import _e from "primevue/inputtext";
import q from "primevue/button";
import Gr from "primevue/drawer";
import Qr from "primevue/dialog";
import Ye from "primevue/tag";
import Ct from "primevue/checkbox";
import Ge from "primevue/select";
import Zr from "primevue/message";
import Xr from "primevue/tabs";
import ea from "primevue/tablist";
import ta from "primevue/tab";
import ra from "primevue/selectbutton";
import aa from "primevue/autocomplete";
import Bt from "primevue/textarea";
import oa from "primevue/toggleswitch";
import ia from "primevue/multiselect";
const na = "data-wippy-overlay-layer";
function lr() {
  return typeof window < "u" && typeof window.document < "u";
}
function cr() {
  return lr() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function sa() {
  return cr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const la = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let ca = 0;
const ht = /* @__PURE__ */ new WeakMap();
function Dt(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function pa(e, t) {
  if (!la.test(e.className))
    return;
  const r = e.style.cssText;
  Dt(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!ht.has(e)) {
    const a = new MutationObserver(() => {
      const o = e.style;
      (o.top !== "auto" || o.left !== "auto" || o.margin !== "0px" || o.getPropertyPriority("top") !== "important" || o.getPropertyPriority("left") !== "important" || o.getPropertyPriority("margin") !== "important" || o.getPropertyPriority("min-width") !== "important" || o.maxWidth !== "stretch" || o.getPropertyPriority("max-width") !== "important") && Dt(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), ht.set(e, a);
  }
}
function Lt(e) {
  const t = ht.get(e);
  t && (t.disconnect(), ht.delete(e));
}
function da(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function $t(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const gt = /* @__PURE__ */ new Set(), Rt = /* @__PURE__ */ new WeakMap();
let qt = !1, Vt = !1;
const Ht = ["w-theme-dark", "w-theme-light"], lt = "data-wippy-theme-root", Et = /* @__PURE__ */ new WeakMap();
function ua(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function ma(e, t, r) {
  const a = [...ua(t), r.host], o = () => {
    let v;
    for (const f of a) {
      if (Ht.some((g) => f.classList.contains(g))) {
        v = f;
        break;
      }
      if (f.hasAttribute(lt))
        break;
    }
    for (const f of Ht)
      e.classList.toggle(f, !!(v && v.classList.contains(f)));
    v ? e.setAttribute(lt, "") : e.removeAttribute(lt);
  };
  o();
  const p = new MutationObserver(o);
  for (const v of a)
    p.observe(v, { attributes: !0, attributeFilter: ["class", lt] });
  Et.set(e, p);
}
function pr(e) {
  Et.get(e)?.disconnect(), Et.delete(e);
}
function va() {
  Vt = !1;
  for (const e of gt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && Lt(t);
      gt.delete(e), Rt.get(e)?.disconnect(), pr(e);
      continue;
    }
    e.childElementCount > 0 && $t(e);
  }
}
function Wt() {
  Vt || (Vt = !0, requestAnimationFrame(va));
}
function fa(e) {
  const t = document.createElement("div");
  t.setAttribute(na, "");
  const r = cr();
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
        for (const f of Array.from(v.addedNodes))
          f instanceof HTMLElement && pa(f, p);
      for (const f of Array.from(v.removedNodes))
        f instanceof HTMLElement && Lt(f);
    }
    t.isConnected && t.childElementCount > 0 && $t(t);
  });
  return a.observe(t, { childList: !0 }), Rt.set(t, a), gt.add(t), qt || (qt = !0, window.addEventListener("scroll", Wt, { capture: !0, passive: !0 }), window.addEventListener("resize", Wt, { passive: !0 })), t;
}
function Jt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = fa(e.hostRoot), ma(e.layer, e.$el, e.hostRoot), sa())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++ca}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Kt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && Lt(t);
    gt.delete(e.layer), Rt.get(e.layer)?.disconnect(), pr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Yt = !1;
function ha() {
  if (Yt)
    return;
  const e = Ir;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), o = !(this.target && r.includes(this.target));
      this.overlayVisible && a && o ? this.hide() : !this.popup && a && o && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Yt = !0);
}
let Gt = !1;
function ga() {
  if (Gt)
    return;
  const e = Or;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), o = this.visible ? !(this.target && r.includes(this.target)) : !0;
      a && o && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Gt = !0);
}
let Qt = !1;
function xa() {
  if (Qt)
    return;
  Qt = !0;
  const e = Ar;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    lr() && (this.hostRoot = da(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Jt(this), this.$watch("inline", (t) => {
      t ? Kt(this) : Jt(this);
    })));
  }, e.render = function() {
    return this.inline ? ft(this.$slots, "default", { key: 0 }) : this.mounted ? Pr(Nr, { key: 1, to: this.resolvedTarget || document.body }, [
      ft(this.$slots, "default")
    ]) : I("", !0);
  }, e.unmounted = function() {
    Kt(this);
  };
}
const ba = {
  install: (e) => {
    ha(), ga(), xa(), e.use(Tr, { theme: "none" });
  }
};
var zt = "data-wippy-visible";
function Zt(e) {
  const t = e.getAttribute(zt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var ya = Object.defineProperty, dr = (e) => {
  throw TypeError(e);
}, ka = (e, t, r) => t in e ? ya(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Z = (e, t, r) => ka(e, typeof t != "symbol" ? t + "" : t, r), ur = (e, t, r) => t.has(e) || dr("Cannot " + r), wa = (e, t, r) => (ur(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Ca = (e, t, r) => t.has(e) ? dr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), _a = (e, t, r, a) => (ur(e, t, "write to private field"), t.set(e, r), r), Sa = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], $a = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Xt(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function Va(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [a, o] of Object.entries(r)) {
        if ((a === "@light" || a === "@dark") && o && typeof o == "object") {
          for (const [v, f] of Object.entries(o)) {
            const g = typeof f == "string" ? Xt(v) : null;
            g && t.add(g);
          }
          continue;
        }
        const p = typeof o == "string" ? Xt(a) : null;
        p && t.add(p);
      }
  return [...t].sort();
}
function Ea(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${$a} {
${t}
}`;
}
function za(e, t) {
  const r = Ea(t);
  r && mr(e, r, "@wippy-fe/css-variables-bridge");
}
function Ta(e, t) {
  const a = (t ?? Sa).map(async (o) => {
    const p = Dr[o];
    if (!p)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${o}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await qr(p);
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
function Oa(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function mr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const o = new CSSStyleSheet();
    o.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, o];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function Ia(e, t) {
  mr(e, t, "@wippy-fe/custom-css");
}
function vr(e) {
  return e.__wippyHost ?? null;
}
function Aa(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function Pa(e, t, r) {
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
    const v = e.getAttribute(o), f = Aa(o);
    if (v === null) {
      p.default !== void 0 && (r[f] = p.default);
      continue;
    }
    const g = Pa(o, v, p);
    g.error ? a.push(g.error) : r[f] = g.value;
  }
  return { props: r, errors: a };
}
var Na = class {
  constructor(e, t) {
    Z(this, "_props"), Z(this, "_errors"), Z(this, "_content"), Z(this, "_hostVisibility"), Z(this, "_propsListeners", /* @__PURE__ */ new Set()), Z(this, "_contentListeners", /* @__PURE__ */ new Set()), Z(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), Z(this, "_disposed", !1), Z(this, "_emitToDom"), Z(this, "props"), Z(this, "events"), Z(this, "content"), Z(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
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
}, dt, La = class extends HTMLElement {
  constructor() {
    super(), Z(this, "_internals"), Z(this, "_contentObserver", null), Z(this, "_initialized", !1), Z(this, "_container", null), Ca(this, dt, null), Z(this, "_attachment", 0), Z(this, "_reactive", null), Z(this, "_lastProps", null), Z(this, "_lastErrors", []), Z(this, "_lastContent", null), Z(this, "_themeUnsub", null), Z(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Zt(this);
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
    return vr(this);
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
      t && this._lastContent === null && (this._lastContent = o), this._reactive = new Na(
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
      const t = this.constructor.wippyConfig, r = this._initialized, a = wa(this, dt) ?? _a(this, dt, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let o;
      if (this._container)
        o = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && Oa(a, t.inlineCss);
        try {
          const R = Ft?.theming, $ = Va(
            R?.global?.cssVariables,
            R?.children?.cssVariables
          );
          za(a, $);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const R = Ft?.theming, $ = [R?.global?.customCSS, R?.children?.customCSS].filter(Boolean).join(`
`);
            $ && Ia(a, $);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Ta(a, t.hostCssKeys), o = document.createElement("div"), o.setAttribute("data-wippy-theme-root", "");
        const S = t.containerClasses ?? [];
        S.length > 0 && o.classList.add(...S), a.appendChild(o), this._container = o, Br(Fr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = it("@theme", (S) => this._applyTheme(S)));
      const { props: p, errors: v } = _t(this, t.propsSchema);
      t.validateProps && v.push(...t.validateProps(p));
      const f = p;
      this._lastProps = f, this._lastErrors = v;
      let g = null;
      if (t.contentTemplate && (g = this._extractContent(t.contentTemplate), this._lastContent = g, this._contentObserver = new MutationObserver(() => {
        const S = this._extractContent(t.contentTemplate);
        this._lastContent = S, this._reactive?.notifyContent(S), this.onContentChanged(S);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(a, o, f, v, g, r), e !== this._attachment)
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
  _applyTheme(e = Nt.getThemeMode?.()) {
    st(e, this), this._container && st(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), st("auto", this), this._container && st("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === zt) {
      const f = this._hostVisible, g = Zt(this);
      if (g === f)
        return;
      this._hostVisible = g, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(g, f), this.onHostVisibilityChanged(g, f));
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
dt = /* @__PURE__ */ new WeakMap();
function Ra(e) {
  return e.__wippyHostBus ?? null;
}
function ja(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Ma = Object.defineProperty, Ua = (e, t, r) => t in e ? Ma(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Ce = (e, t, r) => Ua(e, typeof t != "symbol" ? t + "" : t, r);
function er(e, t, r) {
  const a = e.createElement("div"), o = r ? t.failed : t.loading;
  a.dataset.lazyState = r ? "failed" : "loading", a.setAttribute("role", r ? "alert" : "status"), a.setAttribute("aria-label", o), a.style.cssText = "display:grid;place-items:center;text-align:center;";
  const p = t.surface === "page";
  if (a.style.cssText += p ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !p && t.iconOnly ? "⚠" : o, !p && t.iconOnly && (a.title = o);
  else {
    const v = e.createElement("style");
    v.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const f = e.createElement("span");
    f.dataset.wippySpinner = "", f.setAttribute("aria-hidden", "true"), f.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", f.style.fontSize = p ? "2rem" : "1em", a.append(v, f);
  }
  return a;
}
var fr = /* @__PURE__ */ Symbol("wippy:emit"), hr = /* @__PURE__ */ Symbol("wippy:props"), Fa = /* @__PURE__ */ Symbol("wippy:props_error"), Ba = /* @__PURE__ */ Symbol("wippy:content"), Da = /* @__PURE__ */ Symbol("wippy:panel-id"), qa = /* @__PURE__ */ Symbol("wippy:layout-bus"), Ha = /* @__PURE__ */ Symbol("wippy:host"), gr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Wa() {
  const e = Pt(hr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Ja() {
  const e = Pt(fr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Ka() {
  const e = Pt(gr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function kt(e) {
  const t = Ka();
  let r = !1, a = null, o = !1;
  function p() {
    if (a)
      return o = !0, a;
    let v;
    try {
      v = Promise.resolve(e());
    } catch (g) {
      v = Promise.reject(g);
    }
    const f = v.finally(() => {
      if (a === f && (a = null, r && o))
        return o = !1, p();
    });
    return a = f, f;
  }
  return tt(() => (r = !0, p())), je(() => {
    r = !1, o = !1;
  }), ve(t, (v, f) => {
    if (r && f === !1 && v === !0)
      return p();
  }), t;
}
var ct = /* @__PURE__ */ new WeakMap();
function tr(e, t) {
  const r = ct.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return ct.set(e, a), a.catch(() => {
    ct.get(e) === a && ct.delete(e);
  }), a;
}
var Ya = class extends La {
  constructor() {
    super(...arguments), Ce(this, "_vueApp", null), Ce(this, "_mountingApp", !1), Ce(this, "_mountState", "idle"), Ce(this, "_feedback", null), Ce(this, "_propsRef", C({})), Ce(this, "_errorsRef", C([])), Ce(this, "_contentRef", C(null)), Ce(this, "_hostVisibilityRef", C(null)), Ce(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await tr(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, a, o, p) {
    const v = this.constructor, f = v.vueConfig, g = new AbortController();
    this._bridgeAbort = g;
    const S = () => !g.signal.aborted && this._bridgeAbort === g;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = o ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const $ of a)
      if (this.emitEvent("invalid", { message: $ }), !S())
        return;
    this.reactive.props.subscribe(($, N) => {
      this._propsRef.value = $, this._errorsRef.value = [...N];
      for (const b of N)
        this.emitEvent("invalid", { message: b });
    }, { signal: g.signal }), this.reactive.content && this.reactive.content.subscribe(($) => {
      this._contentRef.value = $;
    }, { signal: g.signal }), this.reactive.hostVisibility.subscribe(($) => {
      this._hostVisibilityRef.value = $;
    }, { signal: g.signal });
    const R = ($) => {
      if (!S())
        return;
      const N = Jr(), b = Lr($.rootComponent);
      let O = !1, _ = !1, z, T;
      this._mountingApp = !0;
      try {
        const Q = Kr();
        if ($.piniaPlugins)
          for (const re of $.piniaPlugins)
            Q.use(re);
        b.use(Q);
        for (const re of $.plugins ?? [])
          b.use(re);
        if (b.provide(hr, this._propsRef), b.provide(Fa, this._errorsRef), b.provide(fr, this.emitEvent.bind(this)), b.provide(Ba, this._contentRef), b.provide(gr, this._hostVisibilityRef), b.provide(Da, ja(this)), b.provide(qa, Ra(this)), b.provide(Ha, vr(this)), $.providers?.(b, this), !S())
          return;
        if (T = b.config.errorHandler, f.mountLifecycle && (b.config.errorHandler = (re, L, te) => {
          _ || (z = re), _ = !0, T?.(re, L, te);
        }), b.mount(t), O = !0, _)
          throw z;
        S() && (this._vueApp = b);
      } finally {
        f.mountLifecycle && O && (b.config.errorHandler = T);
        try {
          O && (_ || !S()) && b.unmount();
        } finally {
          Yr(N), this._mountingApp = !1;
        }
      }
      f.mountLifecycle && queueMicrotask(() => {
        S() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (f.rootComponent) {
      if (this._mountingApp && f.mountLifecycle) {
        queueMicrotask(() => {
          try {
            R(f);
          } catch ($) {
            S() && (this._mountState = "failed", this.emitEvent("error", { message: $ instanceof Error ? $.message : String($), error: $ }));
          }
        });
        return;
      }
      try {
        R(f);
      } catch ($) {
        if (S())
          throw this._mountState = "failed", $;
      }
    } else if (f.lazyConfig) {
      const $ = t.ownerDocument, N = f.lazyUi;
      N?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let b = !1, O, _;
      const z = () => {
        clearTimeout(O), clearTimeout(_), this._feedback?.remove(), this._feedback = null;
      };
      g.signal.addEventListener("abort", z, { once: !0 });
      const T = () => {
        if (!S() || b)
          return;
        const te = N ? er($, N, !1) : $.createElement("wippy-loading");
        te.setAttribute("no-bg", ""), this._feedback = te, t.appendChild(te);
      }, Q = (te) => {
        if (!S())
          return;
        b = !0, z(), this._mountState = "failed";
        const ie = N?.failed ?? (te instanceof Error ? te.message : String(te)), oe = N ? er($, N, !0) : $.createElement("wippy-error");
        N || (oe.setAttribute("title", "Failed to load"), oe.setAttribute("message", ie)), this._feedback = oe, t.appendChild(oe), this.emitEvent("error", N ? { message: ie, error: te } : { message: ie });
      }, re = N?.delay ?? (N?.surface === "compact" ? 200 : 0);
      re > 0 ? O = setTimeout(T, re) : T(), N && (_ = setTimeout(() => Q(new Error("The component did not load in time.")), N.timeout ?? 3e4)), (f.mountLifecycle ? tr(v, f.lazyConfig) : f.lazyConfig()).then((te) => {
        !S() || b || (b = !0, z(), R(te));
      }, (te) => {
        b || Q(te);
      }).catch(Q);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class rt extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function ut(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function xr(e, t, r) {
  return new rt({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: ut(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function br(e, t) {
  if (e instanceof rt) return e;
  if (ut(e) && ut(e.response) && ut(e.response.data)) {
    const { data: r, status: a } = e.response;
    return xr(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new rt({ kind: "UNAVAILABLE" }, t);
}
async function yr(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw br(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? xr(r, t) : new rt({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const kr = "/api/v1/pim/catalogs", Je = /* @__PURE__ */ new Map();
function Re(e, t, r) {
  return yr(() => yt.get(e, { params: r }), t);
}
function rr(e, t, r) {
  return yr(() => yt.post(e, t), r);
}
function Ie(e) {
  return `${kr}/${encodeURIComponent(e)}`;
}
let ar;
function Ga() {
  const e = ar ?? yt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return ar = e, e;
}
const ee = {
  administration: Ga,
  catalogSummary: (e) => Re(`${Ie(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Re(kr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Re(`${Ie(e)}/schema`, "schema"),
  schemaOptions: (e) => Re(`${Ie(e)}/schema/options`, "schema options"),
  query: (e, t) => rr(`${Ie(e)}/query`, t, "query"),
  product: (e, t, r) => Re(`${Ie(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => rr(`${Ie(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let o = Je.get(a);
    return o || (o = Re(`${Ie(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Je.set(a, o), o.catch(() => {
      Je.get(a) === o && Je.delete(a);
    })), o;
  },
  invalidateTerms: (e) => {
    for (const t of Je.keys()) JSON.parse(t)[0] === e && Je.delete(t);
  },
  history: (e, t) => Re(`${Ie(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await yt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw br(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new rt({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, Tt = Rr({ view: { name: "catalogs" } }), mt = [];
function Qa(e) {
  const t = { navigate: e };
  return mt.push(t), () => {
    const r = mt.indexOf(t);
    r >= 0 && mt.splice(r, 1);
  };
}
function Za(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function wr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function Se(e) {
  Tt.view = e, mt.at(-1)?.navigate(Za(e));
}
function Ot(e) {
  const t = e.detail?.route;
  typeof t == "string" && Se(wr(t));
}
function It(e, t = "overview") {
  Nt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function Cr() {
  const e = C(!1);
  return ee.administration().then((t) => {
    e.value = t;
  }), e;
}
const Xa = ["role"], eo = { class: "kx-empty-title" }, to = {
  key: 0,
  class: "kx-empty-sub"
}, at = /* @__PURE__ */ Ve({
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
    return (t, r) => (i(), c("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      h("div", {
        class: $e(["kx-empty-ico", e.tone])
      }, [
        w(s(D), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      h("div", eo, E(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", to, [
        ft(t.$slots, "hint", {}, () => [
          B(E(e.hint), 1)
        ])
      ])) : I("", !0),
      e.cta ? (i(), M(s(q), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, nr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: U(({ class: a }) => [
            w(s(D), {
              icon: e.ctaIcon,
              class: $e(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : I("", !0)
    ], 8, Xa));
  }
});
function Qe() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const ro = { class: "kx-head" }, ao = { class: "kx-head-icon" }, oo = { class: "kx-head-actions" }, io = { class: "muted small" }, no = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, so = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, lo = {
  key: 3,
  class: "pim-entity-grid"
}, co = { class: "pim-card-heading" }, po = { class: "pim-card-icon" }, uo = ["title"], mo = ["title"], vo = ["title"], fo = {
  key: 4,
  class: "pim-more"
}, ho = /* @__PURE__ */ Ve({
  __name: "Catalogs",
  setup(e) {
    const t = Cr(), r = C(""), a = C([]), o = C({}), p = C(!0), v = C(""), f = C(), g = Qe(), S = F(() => a.value.filter((_) => _.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function R(_, z, T = z + "s") {
      return `${_.toLocaleString()} ${_ === 1 ? z : T}`;
    }
    function $(_) {
      const z = o.value[_.catalog_id];
      if (z && "error" in z) return "Counts unavailable: " + z.error;
      const T = _.product_count ?? z?.products;
      return [
        T === void 0 ? "" : R(T, "product"),
        z ? R(z.attributes, "field") : "",
        z ? R(z.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function N(_) {
      try {
        const [z, T] = await Promise.all([
          ee.schema(_.catalog_id),
          _.product_count === void 0 ? ee.query(_.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [_.catalog_id, { attributes: Object.keys(z.attributes).length, families: Object.keys(z.families).filter((Q) => Q !== "generic").length, products: _.product_count ?? T?.total }];
      } catch (z) {
        return [_.catalog_id, { error: z instanceof Error ? z.message : "the catalog could not be read" }];
      }
    }
    async function b(_) {
      const z = g();
      p.value = !0, v.value = "";
      try {
        const T = await ee.listCatalogs(_), Q = await Promise.all(T.catalogs.map(N));
        if (!z()) return;
        a.value = _ == null ? T.catalogs : [...a.value, ...T.catalogs], f.value = T.after, o.value = { ..._ == null ? {} : o.value, ...Object.fromEntries(Q) };
      } catch (T) {
        z() && (v.value = T instanceof Error ? T.message : "Could not load catalogs.");
      } finally {
        z() && (p.value = !1);
      }
    }
    const O = it("component.meta.changed", () => {
      b();
    });
    return kt(b), je(() => {
      O(), g();
    }), (_, z) => (i(), c(j, null, [
      h("header", ro, [
        h("div", ao, [
          w(s(D), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        z[3] || (z[3] = h("div", { class: "kx-head-text" }, [
          h("h1", { class: "kx-title" }, "Products"),
          h("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        h("div", oo, [
          h("span", io, E(R(a.value.length, "catalog")), 1),
          w(s(_e), {
            modelValue: r.value,
            "onUpdate:modelValue": z[0] || (z[0] = (T) => r.value = T),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      p.value && !a.value.length ? (i(), c("div", no, "Loading…")) : v.value ? (i(), c("div", so, [
        B(E(v.value) + " ", 1),
        w(s(q), {
          type: "button",
          onClick: z[1] || (z[1] = (T) => b()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            z[4] || (z[4] = B(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (i(), M(at, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (i(), c("div", lo, [
        (i(!0), c(j, null, Y(S.value, (T) => (i(), c("article", {
          key: T.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          w(s(q), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (T.title || "Untitled catalog"),
            onClick: (Q) => s(Se)({ name: "catalog", id: T.catalog_id })
          }, {
            default: U(() => [
              h("span", co, [
                h("span", po, [
                  w(s(D), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                h("span", {
                  class: "kx-card-name pim-one-line",
                  title: T.title
                }, E(T.title || "Untitled catalog"), 9, uo)
              ]),
              T.description ? (i(), c("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: T.description
              }, E(T.description), 9, mo)) : I("", !0),
              h("span", {
                class: "pim-card-meta pim-one-line",
                title: $(T)
              }, E($(T) || "Counting…"), 9, vo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          T.access.admin && s(t) ? (i(), M(s(q), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (T.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (Q) => s(It)(T.catalog_id)
          }, {
            default: U(() => [
              w(s(D), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : I("", !0)
        ]))), 128)),
        S.value.length ? I("", !0) : (i(), M(at, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      f.value != null ? (i(), c("div", fo, [
        w(s(q), {
          type: "button",
          disabled: p.value,
          onClick: z[2] || (z[2] = (T) => b(f.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            z[5] || (z[5] = B(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : I("", !0)
    ], 64));
  }
}), jt = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function go(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const a = r.indexOf(".");
    a > 0 && t.add(r.slice(0, a));
  }
  return t;
}
function xo(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function _r(e) {
  const t = go(e), r = e.plugins.filter((o) => o.active && !o.problem).flatMap((o) => o.placements ?? []).filter((o) => e.access[o.access] === !0).filter((o) => !o.aspects?.length || o.aspects.some((p) => t.has(p))).sort(xo), a = jt();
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
function bo(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const St = /* @__PURE__ */ new Map();
function nt(e) {
  let t = St.get(e);
  return t || (t = Promise.resolve().then(() => Hr(e)).then(() => !0, () => (St.delete(e), !1)), St.set(e, t)), t;
}
const yo = { class: "pim-stack tight" }, ko = ["schema", "config"], wo = {
  key: 1,
  class: "muted small",
  role: "status"
}, Co = /* @__PURE__ */ Ve({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, o = C("pending");
    async function p() {
      o.value = "pending", o.value = await nt("wc-schema-form") ? "ready" : "failed";
    }
    tt(p);
    function v(f) {
      const g = f.detail;
      g && typeof g == "object" && !Array.isArray(g) && a("update:modelValue", g);
    }
    return (f, g) => (i(), c("div", yo, [
      o.value === "ready" ? (i(), c("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: v
      }, null, 40, ko)) : o.value === "pending" ? (i(), c("span", wo, "Filters are loading.")) : (i(), M(s(Zr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: U(() => [
          g[2] || (g[2] = B("Filters could not be loaded. ", -1)),
          w(s(q), {
            type: "button",
            onClick: p,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: U(() => [...g[1] || (g[1] = [
              B("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      w(s(q), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: g[0] || (g[0] = (S) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: U(() => [
          w(s(D), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          g[3] || (g[3] = B(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function Sr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function _o(e, t) {
  if (!e) return "";
  if (!t) return Sr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Mt(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function ot(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, o = t.padStart(a + 1, "0");
  return r + o.slice(0, o.length - a) + "." + o.slice(o.length - a);
}
function or(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function At(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function So(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, a = t?.type.endsWith(":money") ?? !1;
  if (!a && r === void 0) return ot(e);
  const o = Math.max(0, -e.e), p = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !o ? {} : { maximumFractionDigits: Math.max(r ?? 0, o) } }, v = Number(ot(e)), f = At(t);
  return f ? /^[A-Za-z]{3}$/.test(f) ? new Intl.NumberFormat(void 0, { style: "currency", currency: f, ...p }).format(v) : new Intl.NumberFormat(void 0, p).format(v) + " " + f : new Intl.NumberFormat(void 0, { ...p, useGrouping: a }).format(v);
}
const $o = { active: "Active", draft: "Draft", archived: "Archived" };
function Ke(e) {
  return $o[e] ?? X(e);
}
function $r(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function X(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
const Vo = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/;
function ir(e, t, r) {
  if ((t?.form === "int" || t?.form === "dec") && typeof r == "string" && !Vo.test(r)) return "Enter a number.";
  const a = e.message ?? e.code ?? "The catalog did not accept this value.", o = e.attribute && a.startsWith(e.attribute + ": ") ? a.slice(e.attribute.length + 2) : a;
  return o[0].toUpperCase() + o.slice(1);
}
function Ut(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function xt(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function Eo(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, a = Object.keys(t);
  return typeof r == "string" && a.includes(r) ? [r, ...a.filter((o) => o !== r)] : a;
}
function zo(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Vr(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e.declaration.aspects ?? []) {
    t.set(a.namespace, t.size);
    for (const o of a.attributes ?? []) t.set(a.namespace + "." + o.code, t.size);
  }
  const r = (a) => t.get(a) ?? Number.MAX_SAFE_INTEGER;
  return (a, o) => r(a) - r(o) || a.localeCompare(o);
}
function To(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((a) => t.includes(a))).map((r) => r.id);
}
function vt(e) {
  return e.type.endsWith(":date");
}
function et(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function bt(e, t, r) {
  if (e == null) return "";
  const a = (o) => {
    if (o == null) return "";
    if (typeof o == "object" && "ref" in o) {
      const p = o;
      if (p.ref[0] === "term") {
        const v = Ut(p), f = p.ref[1].slice(0, p.ref[1].indexOf(":")), g = t?.[f]?.find((S) => S.code === v);
        return g ? Er(g) : v;
      }
      return "Linked " + X(p.ref[0]).toLocaleLowerCase();
    }
    if (typeof o == "object" && "v" in o) {
      const p = o;
      return ot(p.v) + " " + p.u;
    }
    return typeof o == "object" && "m" in o ? So(o, r) : typeof o == "boolean" ? o ? "Yes" : "No" : typeof o == "object" ? JSON.stringify(o) : r?.form === "time" ? _o(String(o), vt(r)) : Mt(String(o), "Linked record");
  };
  return Array.isArray(e) ? e.map(a).join(", ") : a(e);
}
function Er(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function Oo(e, t, r, a, o) {
  const p = bt(t, o, a), v = bt(r, o, a);
  return !v && p ? `${e} cleared (was ${p})` : p ? `${e}: ${p} → ${v}` : `${e} set to ${v}`;
}
const Io = { class: "kx-head pim-head" }, Ao = { class: "kx-head-icon" }, Po = { class: "kx-head-text" }, No = ["title"], Lo = ["title"], Ro = { class: "kx-head-actions" }, jo = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, Mo = { class: "pim-toolbar-end" }, Uo = { class: "pim-column-group" }, Fo = { class: "pim-column-option" }, Bo = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, Do = { class: "small muted" }, qo = {
  key: 0,
  class: "pim-selection"
}, Ho = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Wo = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Jo = {
  key: 3,
  class: "pim-table"
}, Ko = {
  key: 4,
  class: "pim-table"
}, Yo = { class: "pim-grid" }, Go = {
  key: 0,
  class: "pim-select-col"
}, Qo = ["aria-sort"], Zo = {
  key: 1,
  class: "num"
}, Xo = {
  key: 0,
  class: "pim-select-col"
}, ei = ["title"], ti = ["title"], ri = {
  key: 1,
  class: "num muted"
}, ai = { class: "pim-table-foot" }, oi = ["title"], ii = { class: "row pim-foot-pages" }, ni = { class: "pim-stack tight" }, si = { class: "pim-stack tight" }, li = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ci = { class: "pim-dialog-actions" }, pt = "version", pi = /* @__PURE__ */ Ve({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = Cr();
    function a(m, n, l = n + "s") {
      return m + " " + (m === 1 ? n : l);
    }
    const o = F(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((m) => m !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), p = C([]), v = C(), f = F(() => v.value === void 0 ? p.value.length + " on this page" : a(v.value, "product") + " · " + p.value.length + " on this page"), g = C(!0), S = C(""), R = C(""), $ = C(""), N = C(""), b = C(!1), O = C(!1), _ = C(""), z = C(""), T = C(!1), Q = C([]), re = C(), L = C(), te = C(0), ie = C([]), oe = C([]), Ee = C([]), H = C({}), fe = Qe(), ze = F(() => p.value.map((m) => m.product_id)), he = F(() => t.slots.actions.filter((m) => m.target === "selection")), G = F(() => Ee.value.filter((m) => t.schema.declaration.scopes?.includes(m.id)));
    function Ae(m) {
      return { type: "object", properties: Object.fromEntries(Object.entries(m.filters).flatMap(([n, l]) => l.ops.map((A) => [n + "." + A, {
        title: X(n) + " " + A,
        ...A === "in" ? { type: "array", items: { type: l.type === "integer" ? "integer" : "string" } } : { type: l.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function Me() {
      return G.value.flatMap((m) => {
        const n = {};
        for (const [l, A] of Object.entries(H.value[m.id] ?? {})) {
          if (A === void 0 || A === "") continue;
          const [de, ue] = l.split("."), He = m.filters[de];
          if (!He || !He.ops.includes(ue)) throw new Error("Unsupported scope filter: " + l);
          const Le = ue === "in" ? A : [A];
          if (!Array.isArray(Le) || !Le.length || Le.some((We) => He.type === "integer" ? !Number.isSafeInteger(We) : typeof We != "string")) throw new Error("Invalid scope filter: " + l);
          (n[de] ??= {})[ue] = A;
        }
        return Object.keys(n).length ? [{ id: m.id, where: n }] : [];
      });
    }
    function be(m, n) {
      H.value = { ...H.value, [m]: n }, ne();
    }
    function ne() {
      re.value = void 0, L.value = void 0, ie.value = [], Ne();
    }
    function Ue() {
      re.value = L.value, ie.value = [], Ne();
    }
    function ye(m, n) {
      ie.value = n ? [...ie.value, m] : ie.value.filter((l) => l !== m);
    }
    const ge = C(!1), Te = F(() => Object.keys(t.schema.families).filter((m) => m !== "generic").sort()), ae = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], me = `pim.columns.${t.catalogId}`, le = F(() => Object.keys(t.schema.attributes).sort(Vr(t.schema))), Ze = F(() => {
      const m = /* @__PURE__ */ new Map();
      for (const n of le.value) {
        const l = n.slice(0, n.indexOf("."));
        m.set(l, [...m.get(l) ?? [], n]);
      }
      return [...m.entries()].map(([n, l]) => ({ aspect: n, codes: l }));
    });
    function Fe() {
      const m = new Set((t.schema.declaration.aspects ?? []).flatMap((n) => (n.attributes ?? []).map((l) => n.namespace + "." + l.code)));
      return le.value.filter((n) => m.has(n) && t.schema.attributes[n].index !== "none").slice(0, 4);
    }
    function Be() {
      try {
        const m = localStorage.getItem(me), n = m ? JSON.parse(m) : null;
        return Array.isArray(n) ? n.filter((l) => typeof l == "string" && (l === pt || l in t.schema.attributes)) : null;
      } catch {
        return null;
      }
    }
    const De = Be(), se = C(De?.filter((m) => m !== pt) ?? Fe()), ke = C(!!De?.includes(pt)), ce = C(!1), pe = C({});
    function Pe(m, n) {
      const l = se.value.filter((A) => A !== m);
      n && l.push(m), se.value = le.value.filter((A) => l.includes(A)).slice(0, 12), J.value && !se.value.includes(J.value.field) && (J.value = void 0), k(), ne();
    }
    function y(m) {
      ke.value = m, k();
    }
    function k() {
      try {
        localStorage.setItem(me, JSON.stringify([...se.value, ...ke.value ? [pt] : []]));
      } catch {
      }
    }
    const K = F(() => Object.fromEntries(t.schema.dimensions.map((m) => [m.name, m.members[0]])));
    function V(m) {
      const n = t.schema.attributes[m];
      if (!n || n.cardinality !== "one" || !["key", "number"].includes(n.index)) return !1;
      if (!n.scope.length) return !0;
      const l = t.schema.dimensions.filter((A) => n.scope.includes(A.name)).map((A) => A.name + "=" + K.value[A.name]).join(";");
      return n.index_contexts.includes(l);
    }
    const J = C();
    function we(m) {
      J.value = J.value?.field !== m ? { field: m, dir: "asc" } : J.value.dir === "asc" ? { field: m, dir: "desc" } : void 0, ne();
    }
    function qe(m) {
      const n = t.schema.attributes[m].scope;
      return n.length ? { ctx: Object.fromEntries(n.map((l) => [l, K.value[l]])) } : {};
    }
    function Xe(m, n) {
      return bt(m.values?.[n], pe.value, t.schema.attributes[n]);
    }
    async function wt() {
      const m = /* @__PURE__ */ new Set();
      for (const l of se.value) {
        const A = t.schema.attributes[l]?.vocabulary;
        A && m.add(A);
      }
      const n = await Promise.all([...m].filter((l) => !pe.value[l]).map(async (l) => [l, (await ee.termsPage(t.catalogId, l)).terms]));
      n.length && (pe.value = { ...pe.value, ...Object.fromEntries(n) });
    }
    async function Ne() {
      const m = fe();
      g.value = !0, S.value = "";
      try {
        const n = { limit: 100, count: !0, columns: se.value, context: K.value, ...re.value == null ? {} : { after: re.value } };
        R.value.trim() && (n.text = R.value.trim()), $.value && (n.family = $.value), N.value && (n.status = N.value), J.value && (n.sort = { ...J.value, ...qe(J.value.field) });
        const l = Me();
        l.length && (n.scopes = l);
        const A = !!(n.text || n.family || n.status || n.scopes || n.after), [de] = await Promise.all([ee.query(t.catalogId, n), wt()]);
        if (!m()) return;
        p.value = de.items, ge.value = A, L.value = de.after, te.value++, v.value = de.total;
      } catch (n) {
        m() && (S.value = n instanceof Error ? n.message : "Could not load products.");
      } finally {
        m() && (g.value = !1);
      }
    }
    async function d() {
      const m = _.value.trim();
      if (m) {
        T.value = !0, S.value = "";
        try {
          const l = (await ee.apply(t.catalogId, [{ product: { sku: m }, create: z.value ? { family: z.value } : {} }])).outcomes[0];
          if (l?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!l || l.outcome !== "created") throw new Error(l?.findings?.[0]?.message || `product ${l?.outcome ?? "not created"}`);
          O.value = !1, _.value = "", Se({ name: "product", id: t.catalogId, product: l.product_id });
        } catch (n) {
          S.value = n instanceof Error ? n.message : "Could not create the product.";
        } finally {
          T.value = !1;
        }
      }
    }
    const x = Qe();
    async function u() {
      const m = x(), n = async (de) => (await Promise.all(de.map(async (ue) => await nt(ue.tag) ? ue.tag : null))).filter((ue) => ue !== null), [l, A] = await Promise.all([n(t.slots.columns), n(he.value)]);
      m() && (Q.value = l, oe.value = A);
    }
    let P;
    ve(R, () => {
      fe(), clearTimeout(P), P = setTimeout(ne, 250);
    }), ve([$, N], ne), ve(() => t.schema.schema_generation, () => {
      J.value && !V(J.value.field) && (J.value = void 0), ne();
    }), ve(() => t.schema.access.write, (m) => {
      m || (O.value = !1);
    }), tt(async () => {
      try {
        Ee.value = (await ee.schemaOptions(t.catalogId)).scopes;
      } catch (m) {
        S.value = m instanceof Error ? m.message : "Could not load scope filters.";
      }
    }), ve(() => t.slots, () => {
      u();
    }, { immediate: !0 });
    const W = it(`component.${t.catalogId}`, () => {
      ee.invalidateTerms(t.catalogId), pe.value = {}, Ne();
    });
    return kt(Ne), je(() => {
      W(), clearTimeout(P), fe(), x();
    }), (m, n) => (i(), c(j, null, [
      h("header", Io, [
        w(s(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: n[0] || (n[0] = (l) => s(Se)({ name: "catalogs" }))
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", Ao, [
          w(s(D), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", Po, [
          h("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, E(e.title || "Untitled catalog"), 9, No),
          h("p", {
            class: "kx-head-sub",
            title: o.value
          }, E(o.value), 9, Lo)
        ]),
        h("div", Ro, [
          w(s(_e), {
            modelValue: R.value,
            "onUpdate:modelValue": n[1] || (n[1] = (l) => R.value = l),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          ft(m.$slots, "default"),
          e.schema.access.write ? (i(), M(s(q), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: n[2] || (n[2] = (l) => O.value = !0)
          }, {
            default: U(() => [
              w(s(D), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              n[15] || (n[15] = B(" New product", -1))
            ]),
            _: 1
          })) : I("", !0)
        ])
      ]),
      h("div", jo, [
        w(s(Ge), {
          modelValue: $.value,
          "onUpdate:modelValue": n[3] || (n[3] = (l) => $.value = l),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...Te.value.map((l) => ({ value: l, label: s(X)(l) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        w(s(Ge), {
          modelValue: N.value,
          "onUpdate:modelValue": n[4] || (n[4] = (l) => N.value = l),
          "aria-label": "Status",
          placeholder: "Any status",
          options: ae,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        w(s(q), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ce.value,
          onClick: n[5] || (n[5] = (l) => ce.value = !ce.value)
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            n[16] || (n[16] = B(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        G.value.length ? (i(), M(s(q), {
          key: 0,
          type: "button",
          "aria-expanded": b.value,
          "aria-controls": "scope-filters",
          onClick: n[6] || (n[6] = (l) => b.value = !b.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            n[17] || (n[17] = B(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        h("span", Mo, [
          e.schema.access.admin && s(r) ? (i(), c(j, { key: 0 }, [
            w(s(q), {
              severity: "secondary",
              text: "",
              onClick: n[7] || (n[7] = (l) => s(It)(e.catalogId))
            }, {
              default: U(() => [
                w(s(D), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                n[18] || (n[18] = B(" Settings", -1))
              ]),
              _: 1
            }),
            w(s(q), {
              severity: "secondary",
              text: "",
              onClick: n[8] || (n[8] = (l) => s(It)(e.catalogId, "form-layout"))
            }, {
              default: U(() => [
                w(s(D), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                n[19] || (n[19] = B(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : I("", !0)
        ])
      ]),
      w(s(Gr), {
        visible: ce.value,
        "onUpdate:visible": n[10] || (n[10] = (l) => ce.value = l),
        header: "Columns",
        position: "right"
      }, {
        default: U(() => [
          (i(!0), c(j, null, Y(Ze.value, (l) => (i(), c("section", {
            key: l.aspect,
            class: "pim-column-group"
          }, [
            h("h3", null, E(s(X)(l.aspect)), 1),
            (i(!0), c(j, null, Y(l.codes, (A) => (i(), c("label", {
              key: A,
              class: "pim-column-option"
            }, [
              w(s(Ct), {
                binary: "",
                "model-value": se.value.includes(A),
                "onUpdate:modelValue": (de) => Pe(A, de)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              B(" " + E(s(X)(A)), 1)
            ]))), 128))
          ]))), 128)),
          h("section", Uo, [
            n[21] || (n[21] = h("h3", null, "Product", -1)),
            h("label", Fo, [
              w(s(Ct), {
                binary: "",
                "model-value": ke.value,
                "onUpdate:modelValue": n[9] || (n[9] = (l) => y(l))
              }, null, 8, ["model-value"]),
              n[20] || (n[20] = B(" Version", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      jr(h("div", Bo, [
        (i(!0), c(j, null, Y(G.value, (l) => (i(), c("section", {
          key: l.id,
          class: "pim-table pim-scope-filters"
        }, [
          h("h2", Do, E(s(Mt)(l.title, "Scope")) + " filters", 1),
          w(Co, {
            schema: Ae(l),
            "model-value": H.value[l.id] ?? {},
            "onUpdate:modelValue": (A) => be(l.id, A)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [Mr, b.value]
      ]),
      ie.value.length ? (i(), c("div", qo, [
        h("span", null, E(ie.value.length) + " selected", 1),
        (i(!0), c(j, null, Y(he.value.filter((l) => oe.value.includes(l.tag)), (l) => (i(), M(xe(l.tag), {
          key: l.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(ie.value.filter((A) => ze.value.includes(A))),
          target: "selection",
          onDone: Ne
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : I("", !0),
      S.value && !O.value ? (i(), c("div", Ho, E(S.value), 1)) : I("", !0),
      g.value ? (i(), c("div", Wo, "Loading…")) : p.value.length === 0 ? (i(), c("div", Jo, [
        ge.value ? (i(), M(at, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (i(), M(at, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (i(), c("div", Ko, [
        h("table", Yo, [
          h("thead", null, [
            h("tr", null, [
              he.value.length ? (i(), c("th", Go, [...n[22] || (n[22] = [
                h("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : I("", !0),
              n[23] || (n[23] = h("th", null, "SKU", -1)),
              (i(!0), c(j, null, Y(se.value, (l) => (i(), c("th", {
                key: l,
                class: $e({ num: s(or)(e.schema.attributes[l]) }),
                "aria-sort": J.value?.field === l ? J.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                V(l) ? (i(), M(s(q), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + s(X)(l),
                  onClick: (A) => we(l)
                }, {
                  default: U(() => [
                    h("span", null, E(s(X)(l)), 1),
                    w(s(D), {
                      icon: J.value?.field !== l ? "tabler:arrows-sort" : J.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (i(), c(j, { key: 1 }, [
                  B(E(s(X)(l)), 1)
                ], 64))
              ], 10, Qo))), 128)),
              n[24] || (n[24] = h("th", null, "Family", -1)),
              n[25] || (n[25] = h("th", null, "Status", -1)),
              ke.value ? (i(), c("th", Zo, "Version")) : I("", !0),
              (i(!0), c(j, null, Y(e.slots.columns, (l) => (i(), c("th", {
                key: l.tag,
                class: "num"
              }, E(l.title), 1))), 128))
            ])
          ]),
          h("tbody", null, [
            (i(!0), c(j, null, Y(p.value, (l) => (i(), c("tr", {
              key: l.product_id
            }, [
              he.value.length ? (i(), c("td", Xo, [
                w(s(Ct), {
                  "aria-label": "Select " + l.sku,
                  "model-value": ie.value.includes(l.product_id),
                  "onUpdate:modelValue": (A) => ye(l.product_id, A),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : I("", !0),
              h("td", null, [
                w(s(q), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: l.sku,
                  title: l.sku,
                  onClick: (A) => s(Se)({ name: "product", id: e.catalogId, product: l.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (i(!0), c(j, null, Y(se.value, (A) => (i(), c("td", {
                key: A,
                class: $e({ muted: !Xe(l, A), num: s(or)(e.schema.attributes[A]) }),
                title: Xe(l, A)
              }, E(Xe(l, A) || "—"), 11, ei))), 128)),
              h("td", {
                title: s(X)(l.family)
              }, E(s(X)(l.family)), 9, ti),
              h("td", null, [
                w(s(Ye), {
                  class: "kx-tag-sm",
                  severity: s($r)(l.status)
                }, {
                  default: U(() => [
                    B(E(s(Ke)(l.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              ke.value ? (i(), c("td", ri, E(l.version), 1)) : I("", !0),
              (i(!0), c(j, null, Y(e.slots.columns, (A) => (i(), c("td", {
                key: A.tag,
                class: "num"
              }, [
                Q.value.includes(A.tag) ? (i(), M(xe(A.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(ze.value),
                  "product-id": l.product_id,
                  revision: te.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : I("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        h("div", ai, [
          h("span", {
            class: "pim-foot-count",
            title: f.value
          }, E(f.value), 9, oi),
          h("span", ii, [
            w(s(q), {
              type: "button",
              disabled: g.value || re.value === void 0,
              onClick: ne,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: U(() => [
                w(s(D), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                n[26] || (n[26] = h("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            w(s(q), {
              type: "button",
              disabled: g.value || L.value == null,
              onClick: Ue,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: U(() => [
                n[27] || (n[27] = h("span", { class: "pim-foot-label" }, "Next page", -1)),
                w(s(D), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      w(s(Qr), {
        visible: O.value,
        modal: "",
        draggable: !1,
        closable: !T.value,
        "close-on-escape": !T.value,
        header: "New product",
        class: "pim-dialog pim-dialog-open",
        "append-to": "self",
        "onUpdate:visible": n[14] || (n[14] = (l) => O.value = l)
      }, {
        default: U(() => [
          h("form", {
            class: "pim-stack",
            onSubmit: sr(d, ["prevent"])
          }, [
            h("label", ni, [
              n[28] || (n[28] = h("span", { class: "small muted" }, "SKU", -1)),
              w(s(_e), {
                modelValue: _.value,
                "onUpdate:modelValue": n[11] || (n[11] = (l) => _.value = l),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            h("label", si, [
              n[29] || (n[29] = h("span", { class: "small muted" }, "Family", -1)),
              w(s(Ge), {
                modelValue: z.value,
                "onUpdate:modelValue": n[12] || (n[12] = (l) => z.value = l),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...Te.value.map((l) => ({ value: l, label: s(X)(l) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            S.value ? (i(), c("div", li, E(S.value), 1)) : I("", !0),
            h("div", ci, [
              w(s(q), {
                type: "button",
                disabled: T.value,
                onClick: n[13] || (n[13] = (l) => O.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: U(() => [...n[30] || (n[30] = [
                  B("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              w(s(q), {
                type: "submit",
                disabled: T.value || !_.value.trim()
              }, {
                default: U(() => [...n[31] || (n[31] = [
                  B("Create", -1)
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
}), di = { class: "kx-head" }, ui = { class: "kx-head-icon" }, mi = { class: "kx-head-text" }, vi = { class: "kx-title" }, fi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, hi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, gi = /* @__PURE__ */ Ve({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = C(null), a = C(jt()), o = C(""), p = C(""), v = C([]), f = Qe(), g = F(() => a.value.actions.filter((N) => N.target === "catalog"));
    async function S(N) {
      const b = await Promise.all(g.value.map(async (O) => await nt(O.tag) ? O.tag : null));
      N() && (v.value = b.filter((O) => O !== null));
    }
    async function R() {
      const N = f();
      p.value = "";
      try {
        const [b, O] = await Promise.all([ee.schema(t.catalogId), ee.catalogSummary(t.catalogId)]);
        if (!N()) return;
        r.value = b, a.value = _r(b), o.value = O.title || "Untitled catalog", S(N);
      } catch (b) {
        N() && (p.value = b instanceof Error ? b.message : "Could not load the catalog.");
      }
    }
    const $ = it(`component.${t.catalogId}`, () => {
      R();
    });
    return kt(R), je(() => {
      $(), f();
    }), (N, b) => r.value ? (i(), M(pi, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: o.value
    }, {
      default: U(() => [
        (i(!0), c(j, null, Y(g.value, (O) => (i(), c(j, {
          key: O.tag
        }, [
          v.value.includes(O.tag) ? (i(), M(xe(O.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: R,
            onNavigate: s(Ot)
          }, null, 40, ["catalog-id", "onNavigate"])) : I("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (i(), c(j, { key: 1 }, [
      h("header", di, [
        w(s(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: b[0] || (b[0] = (O) => s(Se)({ name: "catalogs" }))
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", ui, [
          w(s(D), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", mi, [
          h("h1", vi, E(o.value || "Catalog"), 1),
          b[1] || (b[1] = h("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      p.value ? (i(), c("div", fi, [
        B(E(p.value) + " ", 1),
        w(s(q), {
          type: "button",
          onClick: R,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            b[2] || (b[2] = B(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (i(), c("div", hi, "Loading…"))
    ], 64));
  }
}), xi = { class: "pim-stack tight" }, bi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, yi = /* @__PURE__ */ Ve({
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
    const r = e, a = t, o = C([]), p = C(), v = C(""), f = C(!1), g = Qe(), S = F(() => r.attribute.cardinality !== "one"), R = F(() => et(r.attribute, r.modelValue).map((b) => typeof b == "string" ? b : Ut(b))), $ = F(() => {
      const b = o.value.filter((_) => !_.retired || R.value.includes(_.code)).map((_) => ({ value: _.code, label: Er(_) })), O = new Set(b.map((_) => _.value));
      return [...R.value.filter((_) => !O.has(_)).map((_) => ({ value: _, label: _ })), ...b];
    });
    async function N(b) {
      const O = g();
      v.value = "", f.value = !0;
      try {
        const _ = await ee.termsPage(r.catalogId, r.attribute.vocabulary, b);
        if (!O()) return;
        o.value = b ? [...o.value, ..._.terms] : _.terms, p.value = _.next;
      } catch (_) {
        O() && (v.value = _ instanceof Error ? _.message : "Could not load the choices.");
      } finally {
        O() && (f.value = !1);
      }
    }
    return ve(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      N();
    }, { immediate: !0 }), je(() => {
      g();
    }), (b, O) => (i(), c("div", xi, [
      e.readonly ? (i(), c("p", {
        key: 0,
        class: $e(["pim-read", { muted: !R.value.length }])
      }, E($.value.filter((_) => R.value.includes(_.value)).map((_) => _.label).join(", ") || "Not set"), 3)) : (i(), M(xe(S.value ? s(ia) : s(Ge)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": S.value ? R.value : R.value[0],
        options: $.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: S.value ? "chip" : void 0,
        placeholder: S.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: f.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": O[1] || (O[1] = (_) => a("update:modelValue", S.value ? _ ?? [] : _ ?? void 0))
      }, nr({ _: 2 }, [
        p.value ? {
          name: "footer",
          fn: U(() => [
            w(s(q), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: f.value,
              onClick: O[0] || (O[0] = sr((_) => N(p.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      v.value ? (i(), c("div", bi, E(v.value), 1)) : I("", !0)
    ]));
  }
});
function ki(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((a) => [a, r[a] ?? "*"])));
}
function wi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const Ci = {
  key: 1,
  class: "pim-stack"
}, _i = {
  key: 3,
  class: "row"
}, Si = {
  key: 4,
  class: "pim-money"
}, $i = {
  class: "pim-currency",
  "aria-hidden": "true"
}, Vi = {
  key: 6,
  class: "pim-quantity"
}, Ei = {
  key: 9,
  class: "pim-media muted"
}, zi = {
  key: 10,
  class: "pim-picker"
}, Ti = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Oi = {
  key: 1,
  class: "pim-chips"
}, Ii = {
  key: 2,
  class: "pim-read muted"
}, Ai = ["inert"], Pi = {
  key: 0,
  class: "pim-chips"
}, Ni = ["value"], Li = {
  key: 2,
  class: "muted small"
}, Ri = ["id"], ji = /* @__PURE__ */ Ve({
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
    const r = e, a = t, o = C(!1);
    tt(async () => {
      xt(r.attribute) === "component" && (o.value = await nt("wc-component-picker"));
    });
    function p(y) {
      const K = y.detail?.thread_id;
      if (!K) {
        G(S.value ? ae.value : void 0);
        return;
      }
      const V = { ref: ["component", K] };
      G(S.value ? [...ae.value.filter((J) => J.ref[1] !== K), V] : V);
    }
    const v = F(() => r.attribute), f = F(() => xt(v.value)), g = F(() => et(v.value, r.modelValue).map((y) => typeof y == "string" ? y : Ut(y))), S = F(() => v.value.cardinality !== "one"), R = F(() => r.readonly && !r.editorTag && v.value.form !== "ref"), $ = F(() => {
      const y = r.modelValue;
      return bt(y, void 0, v.value);
    }), N = F(() => {
      const y = et(v.value, r.modelValue).length;
      return (y ? y + (y === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), b = F(() => r.inputId ?? "f-" + v.value.id), O = F(() => Array.isArray(r.modelValue) ? r.modelValue : []), _ = C([]);
    let z = 0, T = null;
    ve(() => r.modelValue, () => {
      _.value = T?.length === O.value.length ? T : O.value.map((y, k) => _.value[k] ?? z++), T = null;
    }, { immediate: !0 });
    function Q(y, k) {
      const K = [...O.value];
      K[y] = k, G(K);
    }
    function re() {
      const y = v.value.form === "record" ? {} : v.value.form === "bool" ? !1 : v.value.form === "int" || v.value.form === "dec" ? 0 : "";
      T = [..._.value, z++], G([...O.value, y]);
    }
    const L = /* @__PURE__ */ new Set();
    function te(y, k) {
      k ? L.delete(y) : L.add(y), a("validity", L.size === 0);
    }
    function ie(y) {
      L.delete(_.value[y]), a("validity", L.size === 0), T = _.value.filter((k, K) => K !== y), G(O.value.filter((k, K) => K !== y));
    }
    const oe = C(""), Ee = F(() => oe.value || r.problem || ""), H = F(() => Ee.value ? { "aria-invalid": !0, "aria-describedby": b.value + "-problem" } : {}), fe = C("");
    let ze = "";
    ve(() => r.modelValue, (y) => {
      const k = JSON.stringify(y ?? {}, null, 1);
      k !== ze && (ze = k, fe.value = k, oe.value = "", v.value.form === "record" && !S.value && a("validity", !0));
    }, { immediate: !0 });
    function he(y) {
      fe.value = y;
      try {
        const k = wi(y);
        ze = JSON.stringify(k, null, 1), oe.value = "", a("validity", !0), G(k);
      } catch (k) {
        oe.value = k instanceof Error ? k.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function G(y) {
      a("update:modelValue", y);
    }
    const Ae = F(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Me = F(() => {
      const y = r.modelValue;
      return y == null ? "" : typeof y == "string" || typeof y == "number" ? String(y) : ot(y);
    }), be = F(() => Eo(v.value)), ne = F(() => {
      const y = r.modelValue;
      if (y && typeof y == "object" && "v" in y) {
        const k = y;
        return { amount: ot(k.v), unit: k.u };
      }
      if (typeof y == "string") {
        const [k, K] = y.split(/\s+/);
        return { amount: k ?? "", unit: K ?? be.value[0] ?? "" };
      }
      return { amount: "", unit: be.value[0] ?? "" };
    });
    function Ue(y, k) {
      G(y.trim() === "" ? void 0 : `${y.trim()} ${k}`);
    }
    const ye = C(""), ge = C([]), Te = C(""), ae = F(() => et(v.value, r.modelValue).filter((y) => !!y && typeof y == "object" && "ref" in y)), me = C({});
    async function le() {
      const y = typeof ye.value == "string" ? ye.value.trim() : "";
      if (!y) {
        ge.value = [];
        return;
      }
      try {
        ge.value = (await ee.query(r.catalogId, { text: y, limit: 8 })).items;
      } catch (k) {
        Te.value = k instanceof Error ? k.message : "Could not search products.";
      }
    }
    function Ze(y) {
      me.value[y.product_id] = y.sku;
      const k = { ref: ["product", y.product_id] };
      G(S.value ? [...ae.value.filter((K) => K.ref[1] !== y.product_id), k] : k), ye.value = "", ge.value = [];
    }
    function Fe(y) {
      const k = ae.value.filter((K) => K.ref[1] !== y);
      G(S.value ? k : void 0);
    }
    async function Be() {
      for (const y of ae.value)
        if (!me.value[y.ref[1]])
          try {
            me.value[y.ref[1]] = (await ee.product(r.catalogId, { id: y.ref[1] })).product.sku;
          } catch {
            me.value[y.ref[1]] = y.ref[1];
          }
    }
    tt(Be), ve(ae, Be);
    function De(y) {
      const k = y.split(",").map((V) => V.trim()).filter(Boolean);
      if (!k.length) return G(void 0);
      const K = k.map((V) => ({ ref: [f.value, V] }));
      G(S.value ? K : K[0]);
    }
    const se = F(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, vt(v.value) ? 10 : 16) : "");
    function ke(y) {
      if (!y) return G(void 0);
      G(vt(v.value) ? y : y + ":00Z");
    }
    const ce = F(() => JSON.stringify(r.modelValue ?? null)), pe = F(() => JSON.stringify(r.attribute.config ?? {}));
    function Pe(y) {
      const k = y.detail;
      G(k && typeof k == "object" && "value" in k ? k.value : k);
    }
    return (y, k) => {
      const K = Ur("FieldControl", !0);
      return i(), c(j, null, [
        R.value ? (i(), c("p", {
          key: 0,
          class: $e(["pim-read", { muted: !$.value }])
        }, E($.value || "Not set"), 3)) : S.value && e.attribute.form !== "ref" && !e.editorTag ? (i(), c("div", Ci, [
          (i(!0), c(j, null, Y(O.value, (V, J) => (i(), c("div", {
            key: _.value[J],
            class: "row"
          }, [
            w(K, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": b.value + "-" + J,
              revision: e.revision,
              "model-value": V,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (we) => Q(J, we),
              onValidity: (we) => te(_.value[J], we)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            w(s(q), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (J + 1),
              onClick: (we) => ie(J),
              severity: "secondary",
              outlined: ""
            }, {
              default: U(() => [
                w(s(D), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                k[12] || (k[12] = B(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          w(s(q), {
            type: "button",
            disabled: e.disabled,
            onClick: re,
            severity: "secondary",
            outlined: ""
          }, {
            default: U(() => [
              w(s(D), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              k[13] || (k[13] = B(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (i(), M(xe(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: ce.value,
          config: pe.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Pe
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (i(), c("label", _i, [
          w(s(oa), {
            "input-id": b.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": k[0] || (k[0] = (V) => G(V))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          h("span", null, E(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : s(At)(e.attribute) ? (i(), c("div", Si, [
          w(s(_e), Oe(H.value, {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: Me.value,
            disabled: e.disabled,
            onInput: k[1] || (k[1] = (V) => G(V.target.value === "" ? void 0 : V.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          h("span", $i, E(s(At)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (i(), M(s(_e), Oe({ key: 5 }, H.value, {
          id: b.value,
          type: "text",
          inputmode: "decimal",
          value: Me.value,
          disabled: e.disabled,
          onInput: k[2] || (k[2] = (V) => G(V.target.value === "" ? void 0 : V.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (i(), c("div", Vi, [
          w(s(_e), Oe(H.value, {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: ne.value.amount,
            disabled: e.disabled,
            onInput: k[3] || (k[3] = (V) => Ue(V.target.value, ne.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          w(s(Ge), {
            "model-value": ne.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": k[4] || (k[4] = (V) => Ue(ne.value.amount, V)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...be.value.map((V) => ({ value: V, label: String(V) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (i(), M(s(_e), Oe({ key: 7 }, H.value, {
          id: b.value,
          type: s(vt)(e.attribute) ? "date" : "datetime-local",
          value: se.value,
          disabled: e.disabled,
          onInput: k[5] || (k[5] = (V) => ke(V.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && f.value === "term" ? (i(), M(yi, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": b.value,
          label: e.label,
          "onUpdate:modelValue": G
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && f.value === "asset" ? (i(), c("p", Ei, [
          w(s(D), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          h("span", null, E(N.value), 1)
        ])) : e.attribute.form === "ref" && f.value === "product" ? (i(), c("div", zi, [
          Te.value ? (i(), c("div", Ti, E(Te.value), 1)) : I("", !0),
          ae.value.length ? (i(), c("div", Oi, [
            (i(!0), c(j, null, Y(ae.value, (V) => (i(), M(s(Ye), {
              key: V.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: U(() => [
                B(E(me.value[V.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (i(), M(s(q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (me.value[V.ref[1]] ?? V.ref[1]),
                  onClick: (J) => Fe(V.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: U(() => [
                    w(s(D), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : I("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          e.readonly && !ae.value.length ? (i(), c("p", Ii, "Not set")) : I("", !0),
          !e.disabled && !e.readonly && (S.value || !ae.value.length) ? (i(), M(s(aa), {
            key: 3,
            "input-id": b.value,
            modelValue: ye.value,
            "onUpdate:modelValue": k[6] || (k[6] = (V) => ye.value = V),
            suggestions: ge.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: le,
            onItemSelect: k[7] || (k[7] = (V) => Ze(V.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : I("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (f.value === "component" || e.linkTag) ? (i(), c("p", {
          key: 11,
          class: $e(["pim-read", { muted: !ae.value.length }])
        }, [
          ae.value.length ? e.detailTag ? (i(!0), c(j, { key: 1 }, Y(ae.value, (V) => (i(), M(xe(e.detailTag), {
            key: V.ref[1],
            "catalog-id": e.catalogId,
            kind: f.value,
            target: V.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (i(), c(j, { key: 2 }, [
            B(E($.value), 1)
          ], 64)) : (i(), c(j, { key: 0 }, [
            B("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && f.value === "component" && !e.linkTag ? (i(), c("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          S.value ? (i(), c("div", Pi, [
            (i(!0), c(j, null, Y(ae.value, (V) => (i(), M(s(Ye), {
              key: V.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: U(() => [
                k[14] || (k[14] = B("Linked component", -1)),
                e.disabled ? I("", !0) : (i(), M(s(q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (J) => Fe(V.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: U(() => [
                    w(s(D), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          o.value ? (i(), c("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: S.value ? "" : ae.value[0]?.ref[1] ?? "" }),
            onChange: p
          }, null, 40, Ni)) : (i(), c("span", Li, "Component picker is loading."))
        ], 8, Ai)) : e.attribute.form === "ref" && e.linkTag ? (i(), M(xe(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: f.value,
          value: ce.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Pe
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (i(), M(s(_e), Oe({ key: 14 }, H.value, {
          id: b.value,
          value: g.value.join(", "),
          disabled: e.disabled,
          placeholder: f.value + " id",
          onInput: k[8] || (k[8] = (V) => De(V.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (i(), M(s(Bt), Oe({ key: 15 }, H.value, {
          id: b.value,
          rows: "3",
          value: fe.value,
          disabled: e.disabled,
          onInput: k[9] || (k[9] = (V) => he(V.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && Ae.value.length > 80 ? (i(), M(s(Bt), Oe({ key: 16 }, H.value, {
          id: b.value,
          rows: "3",
          value: Ae.value,
          disabled: e.disabled,
          onInput: k[10] || (k[10] = (V) => G(V.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (i(), M(s(_e), Oe({ key: 17 }, H.value, {
          id: b.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: Ae.value,
          disabled: e.disabled,
          onInput: k[11] || (k[11] = (V) => G(V.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        Ee.value ? (i(), c("span", {
          key: 18,
          id: b.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, E(Ee.value), 9, Ri)) : I("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (i(!0), c(j, { key: 19 }, Y(s(et)(e.attribute, e.modelValue), (V) => (i(), M(xe(e.detailTag), {
          key: V.ref[1],
          "catalog-id": e.catalogId,
          kind: f.value,
          target: V.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : I("", !0)
      ], 64);
    };
  }
}), Mi = { class: "kx-head pim-head" }, Ui = { class: "kx-head-icon" }, Fi = { class: "kx-head-text" }, Bi = { class: "pim-title-line" }, Di = ["title"], qi = { class: "mono" }, Hi = { class: "kx-head-sub" }, Wi = { class: "kx-head-actions" }, Ji = {
  key: 1,
  class: "muted small",
  role: "status"
}, Ki = { class: "pim-status-value" }, Yi = ["data-status"], Gi = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Qi = { class: "small muted" }, Zi = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Xi = {
  key: 2,
  class: "kx-loading"
}, en = {
  key: 0,
  class: "pim-lineage small muted"
}, tn = { key: 0 }, rn = { class: "form pim-product-form" }, an = ["data-aspect"], on = { class: "pim-aspect-head" }, nn = { class: "pim-fields" }, sn = { class: "pim-f-label" }, ln = ["for"], cn = ["title", "aria-label"], pn = {
  key: 0,
  class: "pim-f-note on"
}, dn = {
  key: 1,
  class: "pim-f-note"
}, un = {
  key: 0,
  class: "pim-extension-panel"
}, mn = { class: "pim-stack" }, vn = { class: "pim-table" }, fn = { class: "pim-group-head" }, hn = { class: "pim-card-body pad pim-stack history" }, gn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, xn = {
  key: 1,
  class: "muted small"
}, bn = {
  key: 2,
  class: "muted small",
  role: "status"
}, yn = ["title"], kn = {
  key: 0,
  class: "muted small"
}, wn = { class: "muted small pim-history-by" }, Cn = ["datetime"], _n = { class: "pim-table" }, Sn = { class: "pim-group-head" }, $n = { class: "pim-card-body pad pim-stack" }, Vn = {
  key: 0,
  class: "muted small"
}, En = {
  key: 1,
  class: "muted small"
}, zn = { class: "muted small" }, Tn = {
  key: 2,
  class: "small muted pim-findings"
}, On = /* @__PURE__ */ Ve({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = C(null), a = C(null), o = C(jt()), p = C([]), v = C(0), f = C({}), g = C(/* @__PURE__ */ new Map()), S = C(/* @__PURE__ */ new Map()), R = C(""), $ = C(!1), N = C(!1), b = C(""), O = C(""), _ = C(""), z = C(null), T = Qe(), Q = C(/* @__PURE__ */ new Set());
    function re(d, x) {
      x ? Q.value.delete(H(d)) : Q.value.add(H(d));
    }
    const L = F(() => a.value?.product), te = F(() => {
      const d = a.value?.values["core.name"]?.value;
      return typeof d == "string" && d.trim() ? d : L.value?.sku || "Untitled product";
    }), ie = F(() => r.value && L.value ? r.value.families[L.value.family] : void 0), oe = F(() => {
      if (!r.value || !L.value || !a.value) return [];
      const d = L.value.product_id, x = a.value.values, u = /* @__PURE__ */ new Map();
      for (const [W, m] of Object.entries(r.value.attributes)) {
        if (x[W]?.owner !== d) continue;
        const n = W.split(".")[0];
        u.has(n) || u.set(n, []), u.get(n).push([W, m]);
      }
      const P = Vr(r.value);
      return [...u.entries()].sort(([W], [m]) => P(W, m)).map(([W, m]) => ({ aspect: W, attributes: m.sort(([n], [l]) => P(n, l)) }));
    }), Ee = F(() => r.value?.dimensions ?? []);
    function H(d) {
      return ki(d, r.value?.attributes[d]?.scope ?? [], f.value);
    }
    function fe(d) {
      const x = g.value.get(H(d));
      return x ? x.clear ? void 0 : x.value : a.value?.values[d]?.value;
    }
    function ze(d) {
      const x = a.value?.values[d];
      return !x || g.value.has(H(d)) ? "" : x.state === "inherited" ? "inherited" : x.state === "fallback" ? "falls back" : x.state === "default" ? "default" : x.state === "cleared" ? "intentionally empty" : x.source ? "from " + x.source : "";
    }
    function he(d) {
      const x = a.value?.values[d];
      return !r.value?.access.write || !!x && x.state === "inherited";
    }
    function G(d, x) {
      S.value.delete(H(d)), g.value.size || (z.value = L.value?.version ?? null), x === void 0 || x === "" ? g.value.set(H(d), { clear: !0 }) : g.value.set(H(d), { value: x }), g.value = new Map(g.value);
    }
    function Ae(d) {
      g.value.delete(H(d)), S.value.delete(H(d)), g.value = new Map(g.value), Q.value.delete(H(d)), g.value.size || (z.value = null);
    }
    function Me() {
      g.value = /* @__PURE__ */ new Map(), S.value.clear(), Q.value.clear(), z.value = null, le();
    }
    function be(d) {
      if (!r.value) return [];
      const x = zo(ie.value, d), u = To(r.value, x);
      return u.length ? u : x;
    }
    function ne(d, x) {
      const u = [], P = ze(d);
      return P && u.push(P), x.cardinality !== "one" && !he(d) && u.push(x.cardinality === "set" ? "several" : "in order"), x.scope.length && u.push("per " + x.scope.join(" and ")), u.join(" · ");
    }
    const Ue = ["active", "draft", "archived"].map((d) => ({ value: d, label: Ke(d) })), ye = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function ge(d) {
      if (!L.value || $.value || g.value.size) return !1;
      $.value = !0, R.value = "";
      try {
        const u = (await ee.apply(t.catalogId, [{ product: { id: L.value.product_id }, expect_version: L.value.version, ...d }])).outcomes[0];
        if (u?.outcome === "updated" || u?.outcome === "unchanged") return !0;
        if (u?.outcome === "conflict")
          return await le(), R.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const P = u?.findings?.[0];
        return R.value = P?.code && ye[P.code] || P?.message || "The catalog did not accept the change.", !1;
      } catch (x) {
        return R.value = x instanceof Error ? x.message : "Could not change the product.", !1;
      } finally {
        $.value = !1;
      }
    }
    async function Te(d) {
      d !== L.value?.status && await ge({ status: d }) && await le();
    }
    async function ae() {
      if (!L.value) return;
      await Nt.confirm({
        header: "Delete product",
        message: `${L.value.sku} “${te.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await ge({ delete: !0 }) && Se({ name: "catalog", id: t.catalogId });
    }
    async function me() {
      if (!(!L.value || !r.value || Q.value.size)) {
        $.value = !0, R.value = "", b.value = "", S.value.clear();
        try {
          const d = [], x = [];
          for (const [m, n] of g.value) {
            const [l, A] = m.split("|"), de = r.value.attributes[l], ue = { attr: l }, He = JSON.parse(A), Le = {};
            for (const We of de.scope) He[We] && (Le[We] = He[We]);
            Object.keys(Le).length && (ue.ctx = Le), n.clear ? x.push(ue) : d.push({ ...ue, value: n.value });
          }
          const u = { product: { id: L.value.product_id }, expect_version: z.value ?? L.value.version };
          d.length && (u.set = d), x.length && (u.clear = x);
          const W = (await ee.apply(t.catalogId, [u])).outcomes[0];
          if (W?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!W || W.outcome !== "updated" && W.outcome !== "unchanged") {
            const m = (W?.findings ?? []).filter((n) => !n.attribute || !g.value.has(H(n.attribute)) ? !0 : (S.value.set(H(n.attribute), ir(n, r.value?.attributes[n.attribute], fe(n.attribute))), !1));
            if (S.value.size && !m.length) return;
            throw new Error(m.map((n) => (n.attribute ? X(n.attribute) + ": " : "") + ir(n)).join("; ") || "The catalog did not accept the changes.");
          }
          g.value = /* @__PURE__ */ new Map(), z.value = null, b.value = W.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${W.version}`, setTimeout(() => {
            g.value.size === 0 && (b.value = "");
          }, 4e3), await le();
        } catch (d) {
          R.value = d instanceof Error ? d.message : "Could not save.";
        } finally {
          $.value = !1;
        }
      }
    }
    async function le() {
      const d = T();
      N.value = !0;
      const x = { ...f.value };
      R.value = "";
      try {
        const u = await ee.schema(t.catalogId);
        if (!d()) return;
        for (const m of u.dimensions) x[m.name] || (x[m.name] = m.members[0]);
        const P = await ee.product(t.catalogId, { id: t.productId }, Object.keys(x).length ? x : void 0);
        if (!d()) return;
        f.value = x, r.value = u, a.value = P, o.value = _r(u), Xe(), J(), _.value || (_.value = (await ee.catalogSummary(t.catalogId)).title), !O.value && oe.value.length && (O.value = oe.value[0].aspect);
        const W = await Promise.all(bo(o.value).map(async (m) => await nt(m) ? m : null));
        if (!d()) return;
        p.value = W.filter((m) => m !== null);
      } catch (u) {
        if (!d()) return;
        R.value = u instanceof Error ? u.message : "Could not load the product.";
      } finally {
        d() && (N.value = !1);
      }
    }
    function Ze(d) {
      const x = o.value.editors[d.type];
      return x && p.value.includes(x) ? x : void 0;
    }
    function Fe(d) {
      const x = o.value.links[xt(d)]?.picker;
      return x && p.value.includes(x) ? x : void 0;
    }
    function Be(d) {
      const x = o.value.links[xt(d)]?.detail;
      return x && p.value.includes(x) ? x : void 0;
    }
    function De(d, x) {
      f.value = { ...f.value, [d]: x }, le();
    }
    const se = C(null);
    function ke(d) {
      O.value = d, se.value?.querySelector(`[data-aspect="${d}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const ce = F(() => Object.entries(a.value?.readiness ?? {})), pe = C([]), Pe = C({}), y = C(""), k = C({});
    async function K() {
      const d = new Set(pe.value.flatMap((u) => u.attribute && r.value?.attributes[u.attribute]?.vocabulary || [])), x = await Promise.all([...d].map(async (u) => [u, (await ee.termsPage(t.catalogId, u)).terms]));
      k.value = Object.fromEntries(x);
    }
    const V = C("");
    async function J() {
      y.value = "", V.value = "";
      try {
        pe.value = (await ee.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (d) {
        y.value = d instanceof Error ? d.message : "Could not load history.";
        return;
      }
      try {
        await K();
      } catch {
      }
      try {
        Pe.value = await ee.principalLabels(pe.value.map((d) => d.actor));
      } catch (d) {
        V.value = d instanceof Error ? d.message : "Could not load names.";
      }
    }
    function we(d) {
      if (d.kind === "value" || d.attribute)
        return Oo(d.attribute ? X(d.attribute) : "value", d.before, d.after, d.attribute ? r.value?.attributes[d.attribute] : void 0, k.value);
      switch (d.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(d.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${Ke(String(d.before ?? ""))} → ${Ke(String(d.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return X(d.kind);
      }
    }
    const qe = C([]);
    async function Xe() {
      const d = [];
      let x = L.value?.parent_id;
      for (; x; )
        try {
          const u = await ee.product(t.catalogId, { id: x });
          d.unshift({ product_id: u.product.product_id, sku: u.product.sku }), x = u.product.parent_id;
        } catch {
          break;
        }
      qe.value = d;
    }
    function wt(d) {
      const x = d.context ? ` for ${d.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", u = d.attribute ? X(d.attribute) : "";
      return d.code === "missing" ? `${u} is missing${x}` : d.code === "not_authored" ? `${u} needs its own value${x}, not a fallback` : d.code === "check_unavailable" ? "A check could not run" : d.message ?? `${d.code ?? "finding"} ${u}${x}`;
    }
    const Ne = it(`component.${t.catalogId}`, () => {
      ee.invalidateTerms(t.catalogId), v.value++, g.value.size === 0 && le();
    });
    return kt(le), je(() => {
      Ne(), T();
    }), (d, x) => (i(), c(j, null, [
      h("header", Mi, [
        w(s(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (_.value || "catalog"),
          onClick: x[0] || (x[0] = (u) => s(Se)({ name: "catalog", id: e.catalogId }))
        }, {
          default: U(() => [
            w(s(D), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        h("div", Ui, [
          w(s(D), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        h("div", Fi, [
          h("div", Bi, [
            h("h1", {
              class: "kx-title pim-one-line",
              title: te.value
            }, E(te.value), 9, Di),
            L.value ? (i(), c(j, { key: 0 }, [
              h("code", qi, E(L.value.sku), 1),
              w(s(Ye), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: s(X)(L.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? I("", !0) : (i(), M(s(Ye), {
                key: 0,
                class: "kx-tag-sm",
                severity: s($r)(L.value.status),
                value: s(Ke)(L.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : I("", !0)
          ]),
          h("p", Hi, E([_.value || "Catalog", L.value ? "Version " + L.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        h("div", Wi, [
          g.value.size ? (i(), M(s(Ye), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : b.value ? (i(), c("span", Ji, E(b.value), 1)) : I("", !0),
          (i(!0), c(j, null, Y(o.value.actions.filter((u) => u.target === "product"), (u) => (i(), c(j, {
            key: u.tag
          }, [
            L.value && p.value.includes(u.tag) ? (i(), M(xe(u.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([L.value.product_id]),
              target: "product",
              onNavigate: s(Ot)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : I("", !0)
          ], 64))), 128)),
          L.value && r.value?.access.write ? (i(), c(j, { key: 2 }, [
            w(s(Ge), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": L.value.status,
              options: s(Ue),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: $.value || N.value || g.value.size > 0,
              title: g.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": Te
            }, {
              value: U(({ value: u }) => [
                h("span", Ki, [
                  h("span", {
                    class: "pim-dot",
                    "data-status": u,
                    "aria-hidden": "true"
                  }, null, 8, Yi),
                  B(E(s(Ke)(u)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            w(s(q), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: g.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: $.value || N.value || g.value.size > 0,
              onClick: ae
            }, {
              default: U(() => [
                w(s(D), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : I("", !0),
          r.value?.access.write ? (i(), M(s(q), {
            key: 3,
            type: "button",
            disabled: !g.value.size || $.value,
            class: "pim-discard",
            onClick: Me,
            severity: "secondary",
            outlined: ""
          }, {
            default: U(() => [
              w(s(D), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              x[2] || (x[2] = B(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0),
          r.value?.access.write ? (i(), M(s(q), {
            key: 4,
            type: "button",
            disabled: !g.value.size || $.value || N.value || Q.value.size > 0,
            class: "pim-primary",
            onClick: me
          }, {
            default: U(() => [...x[3] || (x[3] = [
              B("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ])
      ]),
      L.value && r.value ? (i(), c("div", Gi, [
        w(s(Xr), {
          value: O.value,
          "onUpdate:value": x[1] || (x[1] = (u) => ke(String(u)))
        }, {
          default: U(() => [
            w(s(ea), null, {
              default: U(() => [
                (i(!0), c(j, null, Y(oe.value, (u) => (i(), M(s(ta), {
                  key: u.aspect,
                  value: u.aspect
                }, {
                  default: U(() => [
                    B(E(s(X)(u.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (i(!0), c(j, null, Y(Ee.value, (u) => (i(), c("label", {
          key: u.name,
          class: "row"
        }, [
          h("span", Qi, E(s(X)(u.name)), 1),
          w(s(ra), {
            "model-value": f.value[u.name],
            options: u.members,
            "allow-empty": !1,
            "aria-label": u.name,
            "onUpdate:modelValue": (P) => De(u.name, P)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : I("", !0),
      R.value ? (i(), c("div", Zi, E(R.value), 1)) : I("", !0),
      !L.value || !r.value ? (i(), c("div", Xi, "Loading…")) : (i(), c(j, { key: 3 }, [
        qe.value.length ? (i(), c("div", en, [
          x[4] || (x[4] = B(" Belongs to ", -1)),
          (i(!0), c(j, null, Y(qe.value, (u, P) => (i(), c(j, {
            key: u.product_id
          }, [
            w(s(q), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: u.sku,
              onClick: (W) => s(Se)({ name: "product", id: e.catalogId, product: u.product_id })
            }, null, 8, ["label", "onClick"]),
            P < qe.value.length - 1 ? (i(), c("span", tn, " › ")) : I("", !0)
          ], 64))), 128))
        ])) : I("", !0),
        h("div", {
          ref_key: "editorEl",
          ref: se,
          class: "pim-editor"
        }, [
          h("section", rn, [
            oe.value.length === 0 ? (i(), M(at, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : I("", !0),
            (i(!0), c(j, null, Y(oe.value, (u) => (i(), c("section", {
              key: u.aspect,
              class: "pim-aspect",
              "data-aspect": u.aspect
            }, [
              h("header", on, [
                h("h3", null, E(s(X)(u.aspect)), 1)
              ]),
              h("div", nn, [
                (i(!0), c(j, null, Y(u.attributes, ([P, W]) => (i(), c("div", {
                  key: P,
                  class: $e(["pim-f", ["pim-w-" + W.width, { dirty: g.value.has(H(P)), locked: he(P), refused: S.value.has(H(P)) }]])
                }, [
                  h("div", sn, [
                    h("label", {
                      for: "f-" + W.id
                    }, [
                      B(E(s(X)(P)), 1),
                      be(P).length && r.value.access.write ? (i(), c("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + be(P).join(", "),
                        "aria-label": "required for " + be(P).join(", ")
                      }, "*", 8, cn)) : I("", !0)
                    ], 8, ln),
                    g.value.has(H(P)) ? (i(), c("span", pn, "edited")) : ne(P, W) ? (i(), c("span", dn, E(ne(P, W)), 1)) : I("", !0),
                    g.value.has(H(P)) ? (i(), M(s(q), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + s(X)(P),
                      title: "Revert",
                      disabled: $.value,
                      onClick: (m) => Ae(P),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: U(() => [
                        w(s(D), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : I("", !0)
                  ]),
                  w(ji, {
                    "catalog-id": e.catalogId,
                    revision: v.value,
                    attribute: W,
                    "model-value": fe(P),
                    "editor-tag": Ze(W),
                    "link-tag": Fe(W),
                    disabled: $.value || N.value,
                    readonly: he(P),
                    context: f.value,
                    "detail-tag": Be(W),
                    label: s(X)(P),
                    problem: S.value.get(H(P)),
                    onValidity: (m) => re(P, m),
                    "onUpdate:modelValue": (m) => G(P, m)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, an))), 128)),
            (i(!0), c(j, null, Y(o.value.panels, (u) => (i(), c(j, {
              key: u.tag
            }, [
              p.value.includes(u.tag) ? (i(), c("section", un, [
                (i(), M(xe(u.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": L.value.product_id,
                  family: L.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: s(Ot)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : I("", !0)
            ], 64))), 128))
          ]),
          h("aside", mn, [
            h("div", vn, [
              h("div", fn, [
                w(s(D), { icon: "tabler:history" }),
                x[5] || (x[5] = h("h3", null, "History", -1))
              ]),
              h("div", hn, [
                y.value ? (i(), c("div", gn, E(y.value), 1)) : pe.value.length === 0 ? (i(), c("div", xn, "No changes recorded yet.")) : I("", !0),
                V.value ? (i(), c("div", bn, "Names unavailable: " + E(V.value), 1)) : I("", !0),
                (i(!0), c(j, null, Y(pe.value, (u) => (i(), c("div", {
                  key: u.seq + ":" + u.n,
                  class: "pim-history-row"
                }, [
                  h("div", {
                    title: we(u) + (u.ctx ? " · " + u.ctx : "")
                  }, [
                    B(E(we(u)), 1),
                    u.ctx ? (i(), c("span", kn, " · " + E(u.ctx), 1)) : I("", !0)
                  ], 8, yn),
                  h("div", wn, [
                    h("span", null, [
                      B(E(Pe.value[u.actor] ?? s(Mt)(u.actor, "Person")), 1),
                      u.source ? (i(), c(j, { key: 0 }, [
                        B(" via " + E(u.source), 1)
                      ], 64)) : I("", !0)
                    ]),
                    h("time", {
                      datetime: u.at
                    }, E(s(Sr)(u.at)), 9, Cn)
                  ])
                ]))), 128))
              ])
            ]),
            h("div", _n, [
              h("div", Sn, [
                w(s(D), { icon: "tabler:circle-check" }),
                x[6] || (x[6] = h("h3", null, "Readiness", -1))
              ]),
              h("div", $n, [
                L.value.is_item ? ce.value.length === 0 ? (i(), c("div", En, "No requirement sets.")) : I("", !0) : (i(), c("div", Vn, "Readiness is evaluated on items.")),
                (i(!0), c(j, null, Y(ce.value, ([u, P]) => (i(), c("div", {
                  key: u,
                  class: "row"
                }, [
                  h("span", {
                    class: $e(["pim-dot", P.length ? "bad" : "ok"])
                  }, null, 2),
                  h("span", null, E(s(X)(u)), 1),
                  h("span", zn, E(P.length ? P.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                ce.value.some(([, u]) => u.length) ? (i(), c("ul", Tn, [
                  (i(!0), c(j, null, Y(ce.value, ([u, P]) => (i(), c(j, { key: u }, [
                    (i(!0), c(j, null, Y(P, (W, m) => (i(), c("li", {
                      key: u + m
                    }, E(wt(W)), 1))), 128))
                  ], 64))), 128))
                ])) : I("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), In = { class: "pim-page" }, An = /* @__PURE__ */ Ve({
  __name: "PimApp",
  setup(e) {
    const t = Wa(), r = Ja();
    function a(v) {
      return String(v ?? "").replace(/^\/+|\/+$/g, "");
    }
    ve(() => t.value?.route, (v) => {
      const f = a(v);
      Tt.view = wr(f);
    }, { immediate: !0 });
    const o = Qa((v) => {
      r("navigate", { route: v });
    });
    je(o);
    const p = F(() => Tt.view);
    return (v, f) => (i(), c("div", In, [
      p.value.name === "catalogs" ? (i(), M(ho, { key: 0 })) : p.value.name === "catalog" ? (i(), M(gi, {
        key: p.value.id,
        "catalog-id": p.value.id
      }, null, 8, ["catalog-id"])) : (i(), M(On, {
        key: p.value.id + p.value.product,
        "catalog-id": p.value.id,
        "product-id": p.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), Pn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku.mono .p-button-label{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.pim-dialog-open>.p-dialog-content{overflow:visible}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:color-mix(in srgb,var(--p-danger-500) 62%,var(--p-text-color))}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:.3em}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;vertical-align:top;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:.55}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){:host{--pim-gutter: var(--kickside-system-surface-gutter, 16px)}.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}.p-togglebutton:not(:disabled){color:var(--p-text-color)}`, Nn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, Ln = {
  wippy: Nn
};
class zr extends Ya {
  static get wippyConfig() {
    return {
      propsSchema: Ln.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Pn
    };
  }
  static get vueConfig() {
    return { rootComponent: An, plugins: [ba] };
  }
}
async function ss() {
  return zr;
}
Wr(import.meta.url, zr);
export {
  ss as webComponent
};
