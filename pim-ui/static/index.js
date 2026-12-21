import Ar from "primevue/config";
import Ir from "primevue/contextmenu";
import Pr from "primevue/menu";
import Lr from "primevue/portal";
import { renderSlot as vt, createCommentVNode as I, h as Nr, Teleport as Rr, ref as w, inject as Nt, onMounted as Xe, onUnmounted as je, watch as pe, createApp as jr, reactive as Mr, defineComponent as Se, openBlock as i, createElementBlock as p, createElementVNode as h, normalizeClass as he, createVNode as _, unref as s, toDisplayString as A, createTextVNode as F, createBlock as j, createSlots as lr, withCtx as M, computed as U, Fragment as R, renderList as W, withDirectives as Ur, vShow as Fr, resolveDynamicComponent as fe, withModifiers as cr, resolveComponent as Br, mergeProps as Te, onScopeDispose as Dr } from "vue";
import { addCollection as Hr, Icon as B } from "@iconify/vue";
import { config as Dt, addIcons as qr, on as at, applyThemeMode as nt, host as Rt, hostCss as Wr, loadCss as Jr, api as bt, loadByTagName as Kr, define as Yr } from "@wippy-fe/proxy";
import { getActivePinia as Gr, createPinia as Qr, setActivePinia as Zr } from "pinia";
import Ce from "primevue/inputtext";
import D from "primevue/button";
import Xr from "primevue/drawer";
import ea from "primevue/dialog";
import We from "primevue/tag";
import St from "primevue/checkbox";
import Je from "primevue/select";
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
function pr() {
  return typeof window < "u" && typeof window.document < "u";
}
function dr() {
  return pr() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function pa() {
  return dr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const da = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let ua = 0;
const ft = /* @__PURE__ */ new WeakMap();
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
  if (!ft.has(e)) {
    const a = new MutationObserver(() => {
      const o = e.style;
      (o.top !== "auto" || o.left !== "auto" || o.margin !== "0px" || o.getPropertyPriority("top") !== "important" || o.getPropertyPriority("left") !== "important" || o.getPropertyPriority("margin") !== "important" || o.getPropertyPriority("min-width") !== "important" || o.maxWidth !== "stretch" || o.getPropertyPriority("max-width") !== "important") && qt(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), ft.set(e, a);
  }
}
function jt(e) {
  const t = ft.get(e);
  t && (t.disconnect(), ft.delete(e));
}
function va(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function Vt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const ht = /* @__PURE__ */ new Set(), Mt = /* @__PURE__ */ new WeakMap();
let Wt = !1, zt = !1;
const Jt = ["w-theme-dark", "w-theme-light"], st = "data-wippy-theme-root", Tt = /* @__PURE__ */ new WeakMap();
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
    for (const f of a) {
      if (Jt.some((g) => f.classList.contains(g))) {
        v = f;
        break;
      }
      if (f.hasAttribute(st))
        break;
    }
    for (const f of Jt)
      e.classList.toggle(f, !!(v && v.classList.contains(f)));
    v ? e.setAttribute(st, "") : e.removeAttribute(st);
  };
  o();
  const c = new MutationObserver(o);
  for (const v of a)
    c.observe(v, { attributes: !0, attributeFilter: ["class", st] });
  Tt.set(e, c);
}
function ur(e) {
  Tt.get(e)?.disconnect(), Tt.delete(e);
}
function ga() {
  zt = !1;
  for (const e of ht) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && jt(t);
      ht.delete(e), Mt.get(e)?.disconnect(), ur(e);
      continue;
    }
    e.childElementCount > 0 && Vt(e);
  }
}
function Kt() {
  zt || (zt = !0, requestAnimationFrame(ga));
}
function xa(e) {
  const t = document.createElement("div");
  t.setAttribute(ca, "");
  const r = dr();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  Vt(t);
  const a = new MutationObserver((o) => {
    const c = t.__wippyAnchorName;
    for (const v of o) {
      if (c)
        for (const f of Array.from(v.addedNodes))
          f instanceof HTMLElement && ma(f, c);
      for (const f of Array.from(v.removedNodes))
        f instanceof HTMLElement && jt(f);
    }
    t.isConnected && t.childElementCount > 0 && Vt(t);
  });
  return a.observe(t, { childList: !0 }), Mt.set(t, a), ht.add(t), Wt || (Wt = !0, window.addEventListener("scroll", Kt, { capture: !0, passive: !0 }), window.addEventListener("resize", Kt, { passive: !0 })), t;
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
      t instanceof HTMLElement && jt(t);
    ht.delete(e.layer), Mt.get(e.layer)?.disconnect(), ur(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Qt = !1;
function ba() {
  if (Qt)
    return;
  const e = Pr;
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
  const e = Ir;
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
  const e = Lr;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    pr() && (this.hostRoot = va(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Yt(this), this.$watch("inline", (t) => {
      t ? Gt(this) : Yt(this);
    })));
  }, e.render = function() {
    return this.inline ? vt(this.$slots, "default", { key: 0 }) : this.mounted ? Nr(Rr, { key: 1, to: this.resolvedTarget || document.body }, [
      vt(this.$slots, "default")
    ]) : I("", !0);
  }, e.unmounted = function() {
    Gt(this);
  };
}
const wa = {
  install: (e) => {
    ba(), ya(), ka(), e.use(Ar, { theme: "none" });
  }
};
var Ot = "data-wippy-visible";
function er(e) {
  const t = e.getAttribute(Ot);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var Ca = Object.defineProperty, mr = (e) => {
  throw TypeError(e);
}, _a = (e, t, r) => t in e ? Ca(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Y = (e, t, r) => _a(e, typeof t != "symbol" ? t + "" : t, r), vr = (e, t, r) => t.has(e) || mr("Cannot " + r), Sa = (e, t, r) => (vr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), $a = (e, t, r) => t.has(e) ? mr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Ea = (e, t, r, a) => (vr(e, t, "write to private field"), t.set(e, r), r), Va = [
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
          for (const [v, f] of Object.entries(o)) {
            const g = typeof f == "string" ? tr(v) : null;
            g && t.add(g);
          }
          continue;
        }
        const c = typeof o == "string" ? tr(a) : null;
        c && t.add(c);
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
  r && fr(e, r, "@wippy-fe/css-variables-bridge");
}
function Ia(e, t) {
  const a = (t ?? Va).map(async (o) => {
    const c = Wr[o];
    if (!c)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${o}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Jr(c);
    } catch (v) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${o}" (${c}):`, v), null;
    }
  });
  return Promise.all(a).then((o) => {
    for (const c of o) {
      if (!c)
        continue;
      const v = document.createElement("style");
      v.textContent = c, v.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(v);
    }
  });
}
function Pa(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function fr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const o = new CSSStyleSheet();
    o.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, o];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function La(e, t) {
  fr(e, t, "@wippy-fe/custom-css");
}
function hr(e) {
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
function $t(e, t) {
  const r = {}, a = [];
  for (const [o, c] of Object.entries(t.properties)) {
    const v = e.getAttribute(o), f = Na(o);
    if (v === null) {
      c.default !== void 0 && (r[f] = c.default);
      continue;
    }
    const g = Ra(o, v, c);
    g.error ? a.push(g.error) : r[f] = g.value;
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
}, pt, Ma = class extends HTMLElement {
  constructor() {
    super(), Y(this, "_internals"), Y(this, "_contentObserver", null), Y(this, "_initialized", !1), Y(this, "_container", null), $a(this, pt, null), Y(this, "_attachment", 0), Y(this, "_reactive", null), Y(this, "_lastProps", null), Y(this, "_lastErrors", []), Y(this, "_lastContent", null), Y(this, "_themeUnsub", null), Y(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = er(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, Ot])];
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
    return hr(this);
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
        const c = $t(this, e.propsSchema);
        e.validateProps && c.errors.push(...e.validateProps(c.props)), r = c.props, a = c.errors, this._lastProps = r, this._lastErrors = a;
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
      const t = this.constructor.wippyConfig, r = this._initialized, a = Sa(this, pt) ?? Ea(this, pt, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let o;
      if (this._container)
        o = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && Pa(a, t.inlineCss);
        try {
          const N = Dt?.theming, V = Ta(
            N?.global?.cssVariables,
            N?.children?.cssVariables
          );
          Aa(a, V);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const N = Dt?.theming, V = [N?.global?.customCSS, N?.children?.customCSS].filter(Boolean).join(`
`);
            V && La(a, V);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Ia(a, t.hostCssKeys), o = document.createElement("div"), o.setAttribute("data-wippy-theme-root", "");
        const $ = t.containerClasses ?? [];
        $.length > 0 && o.classList.add(...$), a.appendChild(o), this._container = o, qr(Hr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = at("@theme", ($) => this._applyTheme($)));
      const { props: c, errors: v } = $t(this, t.propsSchema);
      t.validateProps && v.push(...t.validateProps(c));
      const f = c;
      this._lastProps = f, this._lastErrors = v;
      let g = null;
      if (t.contentTemplate && (g = this._extractContent(t.contentTemplate), this._lastContent = g, this._contentObserver = new MutationObserver(() => {
        const $ = this._extractContent(t.contentTemplate);
        this._lastContent = $, this._reactive?.notifyContent($), this.onContentChanged($);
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
  _applyTheme(e = Rt.getThemeMode?.()) {
    nt(e, this), this._container && nt(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), nt("auto", this), this._container && nt("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === Ot) {
      const f = this._hostVisible, g = er(this);
      if (g === f)
        return;
      this._hostVisible = g, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(g, f), this.onHostVisibilityChanged(g, f));
      return;
    }
    const a = this.constructor.wippyConfig, { props: o, errors: c } = $t(this, a.propsSchema);
    a.validateProps && c.push(...a.validateProps(o));
    const v = o;
    this._lastProps = v, this._lastErrors = c, this._reactive?.notifyProps(v, c), this.onPropsChanged(v, c);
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
pt = /* @__PURE__ */ new WeakMap();
function Ua(e) {
  return e.__wippyHostBus ?? null;
}
function Fa(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Ba = Object.defineProperty, Da = (e, t, r) => t in e ? Ba(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, we = (e, t, r) => Da(e, typeof t != "symbol" ? t + "" : t, r);
function rr(e, t, r) {
  const a = e.createElement("div"), o = r ? t.failed : t.loading;
  a.dataset.lazyState = r ? "failed" : "loading", a.setAttribute("role", r ? "alert" : "status"), a.setAttribute("aria-label", o), a.style.cssText = "display:grid;place-items:center;text-align:center;";
  const c = t.surface === "page";
  if (a.style.cssText += c ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !c && t.iconOnly ? "⚠" : o, !c && t.iconOnly && (a.title = o);
  else {
    const v = e.createElement("style");
    v.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const f = e.createElement("span");
    f.dataset.wippySpinner = "", f.setAttribute("aria-hidden", "true"), f.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", f.style.fontSize = c ? "2rem" : "1em", a.append(v, f);
  }
  return a;
}
var gr = /* @__PURE__ */ Symbol("wippy:emit"), xr = /* @__PURE__ */ Symbol("wippy:props"), Ha = /* @__PURE__ */ Symbol("wippy:props_error"), qa = /* @__PURE__ */ Symbol("wippy:content"), Wa = /* @__PURE__ */ Symbol("wippy:panel-id"), Ja = /* @__PURE__ */ Symbol("wippy:layout-bus"), Ka = /* @__PURE__ */ Symbol("wippy:host"), br = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Ya() {
  const e = Nt(xr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Ga() {
  const e = Nt(gr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Qa() {
  const e = Nt(br);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function yt(e) {
  const t = Qa();
  let r = !1, a = null, o = !1;
  function c() {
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
        return o = !1, c();
    });
    return a = f, f;
  }
  return Xe(() => (r = !0, c())), je(() => {
    r = !1, o = !1;
  }), pe(t, (v, f) => {
    if (r && f === !1 && v === !0)
      return c();
  }), t;
}
var lt = /* @__PURE__ */ new WeakMap();
function ar(e, t) {
  const r = lt.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return lt.set(e, a), a.catch(() => {
    lt.get(e) === a && lt.delete(e);
  }), a;
}
var Za = class extends Ma {
  constructor() {
    super(...arguments), we(this, "_vueApp", null), we(this, "_mountingApp", !1), we(this, "_mountState", "idle"), we(this, "_feedback", null), we(this, "_propsRef", w({})), we(this, "_errorsRef", w([])), we(this, "_contentRef", w(null)), we(this, "_hostVisibilityRef", w(null)), we(this, "_bridgeAbort", null);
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
  onMount(e, t, r, a, o, c) {
    const v = this.constructor, f = v.vueConfig, g = new AbortController();
    this._bridgeAbort = g;
    const $ = () => !g.signal.aborted && this._bridgeAbort === g;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = o ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const V of a)
      if (this.emitEvent("invalid", { message: V }), !$())
        return;
    this.reactive.props.subscribe((V, L) => {
      this._propsRef.value = V, this._errorsRef.value = [...L];
      for (const b of L)
        this.emitEvent("invalid", { message: b });
    }, { signal: g.signal }), this.reactive.content && this.reactive.content.subscribe((V) => {
      this._contentRef.value = V;
    }, { signal: g.signal }), this.reactive.hostVisibility.subscribe((V) => {
      this._hostVisibilityRef.value = V;
    }, { signal: g.signal });
    const N = (V) => {
      if (!$())
        return;
      const L = Gr(), b = jr(V.rootComponent);
      let E = !1, y = !1, O, z;
      this._mountingApp = !0;
      try {
        const ee = Qr();
        if (V.piniaPlugins)
          for (const P of V.piniaPlugins)
            ee.use(P);
        b.use(ee);
        for (const P of V.plugins ?? [])
          b.use(P);
        if (b.provide(xr, this._propsRef), b.provide(Ha, this._errorsRef), b.provide(gr, this.emitEvent.bind(this)), b.provide(qa, this._contentRef), b.provide(br, this._hostVisibilityRef), b.provide(Wa, Fa(this)), b.provide(Ja, Ua(this)), b.provide(Ka, hr(this)), V.providers?.(b, this), !$())
          return;
        if (z = b.config.errorHandler, f.mountLifecycle && (b.config.errorHandler = (P, re, Z) => {
          y || (O = P), y = !0, z?.(P, re, Z);
        }), b.mount(t), E = !0, y)
          throw O;
        $() && (this._vueApp = b);
      } finally {
        f.mountLifecycle && E && (b.config.errorHandler = z);
        try {
          E && (y || !$()) && b.unmount();
        } finally {
          Zr(L), this._mountingApp = !1;
        }
      }
      f.mountLifecycle && queueMicrotask(() => {
        $() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (f.rootComponent) {
      if (this._mountingApp && f.mountLifecycle) {
        queueMicrotask(() => {
          try {
            N(f);
          } catch (V) {
            $() && (this._mountState = "failed", this.emitEvent("error", { message: V instanceof Error ? V.message : String(V), error: V }));
          }
        });
        return;
      }
      try {
        N(f);
      } catch (V) {
        if ($())
          throw this._mountState = "failed", V;
      }
    } else if (f.lazyConfig) {
      const V = t.ownerDocument, L = f.lazyUi;
      L?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let b = !1, E, y;
      const O = () => {
        clearTimeout(E), clearTimeout(y), this._feedback?.remove(), this._feedback = null;
      };
      g.signal.addEventListener("abort", O, { once: !0 });
      const z = () => {
        if (!$() || b)
          return;
        const Z = L ? rr(V, L, !1) : V.createElement("wippy-loading");
        Z.setAttribute("no-bg", ""), this._feedback = Z, t.appendChild(Z);
      }, ee = (Z) => {
        if (!$())
          return;
        b = !0, O(), this._mountState = "failed";
        const X = L?.failed ?? (Z instanceof Error ? Z.message : String(Z)), ie = L ? rr(V, L, !0) : V.createElement("wippy-error");
        L || (ie.setAttribute("title", "Failed to load"), ie.setAttribute("message", X)), this._feedback = ie, t.appendChild(ie), this.emitEvent("error", L ? { message: X, error: Z } : { message: X });
      }, P = L?.delay ?? (L?.surface === "compact" ? 200 : 0);
      P > 0 ? E = setTimeout(z, P) : z(), L && (y = setTimeout(() => ee(new Error("The component did not load in time.")), L.timeout ?? 3e4)), (f.mountLifecycle ? ar(v, f.lazyConfig) : f.lazyConfig()).then((Z) => {
        !$() || b || (b = !0, O(), N(Z));
      }, (Z) => {
        b || ee(Z);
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
class et extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function dt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function yr(e, t, r) {
  return new et({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: dt(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function kr(e, t) {
  if (e instanceof et) return e;
  if (dt(e) && dt(e.response) && dt(e.response.data)) {
    const { data: r, status: a } = e.response;
    return yr(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new et({ kind: "UNAVAILABLE" }, t);
}
async function wr(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw kr(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? yr(r, t) : new et({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const Cr = "/api/v1/pim/catalogs", He = /* @__PURE__ */ new Map();
function Re(e, t, r) {
  return wr(() => bt.get(e, { params: r }), t);
}
function or(e, t, r) {
  return wr(() => bt.post(e, t), r);
}
function Oe(e) {
  return `${Cr}/${encodeURIComponent(e)}`;
}
let ir;
function Xa() {
  const e = ir ?? bt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return ir = e, e;
}
const Q = {
  administration: Xa,
  catalogSummary: (e) => Re(`${Oe(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Re(Cr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Re(`${Oe(e)}/schema`, "schema"),
  schemaOptions: (e) => Re(`${Oe(e)}/schema/options`, "schema options"),
  query: (e, t) => or(`${Oe(e)}/query`, t, "query"),
  product: (e, t, r) => Re(`${Oe(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => or(`${Oe(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let o = He.get(a);
    return o || (o = Re(`${Oe(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), He.set(a, o), o.catch(() => {
      He.get(a) === o && He.delete(a);
    })), o;
  },
  invalidateTerms: (e) => {
    for (const t of He.keys()) JSON.parse(t)[0] === e && He.delete(t);
  },
  history: (e, t) => Re(`${Oe(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await bt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw kr(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new et({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, At = Mr({ view: { name: "catalogs" } }), ut = [];
function eo(e) {
  const t = { navigate: e };
  return ut.push(t), () => {
    const r = ut.indexOf(t);
    r >= 0 && ut.splice(r, 1);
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
function _r(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function _e(e) {
  At.view = e, ut.at(-1)?.navigate(to(e));
}
function It(e) {
  const t = e.detail?.route;
  typeof t == "string" && _e(_r(t));
}
function Pt(e, t = "overview") {
  Rt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function Sr() {
  const e = w(!1);
  return Q.administration().then((t) => {
    e.value = t;
  }), e;
}
const ro = ["role"], ao = { class: "kx-empty-title" }, oo = {
  key: 0,
  class: "kx-empty-sub"
}, tt = /* @__PURE__ */ Se({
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
    return (t, r) => (i(), p("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      h("div", {
        class: he(["kx-empty-ico", e.tone])
      }, [
        _(s(B), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      h("div", ao, A(e.title), 1),
      e.hint || t.$slots.hint ? (i(), p("p", oo, [
        vt(t.$slots, "hint", {}, () => [
          F(A(e.hint), 1)
        ])
      ])) : I("", !0),
      e.cta ? (i(), j(s(D), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, lr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: M(({ class: a }) => [
            _(s(B), {
              icon: e.ctaIcon,
              class: he(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : I("", !0)
    ], 8, ro));
  }
});
function Ke() {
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
}, bo = /* @__PURE__ */ Se({
  __name: "Catalogs",
  setup(e) {
    const t = Sr(), r = w(""), a = w([]), o = w({}), c = w(!0), v = w(""), f = w(), g = Ke(), $ = U(() => a.value.filter((y) => y.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function N(y, O, z = O + "s") {
      return `${y.toLocaleString()} ${y === 1 ? O : z}`;
    }
    function V(y) {
      const O = o.value[y.catalog_id];
      if (O && "error" in O) return "Counts unavailable: " + O.error;
      const z = y.product_count ?? O?.products;
      return [
        z === void 0 ? "" : N(z, "product"),
        O ? N(O.attributes, "field") : "",
        O ? N(O.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function L(y) {
      try {
        const [O, z] = await Promise.all([
          Q.schema(y.catalog_id),
          y.product_count === void 0 ? Q.query(y.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [y.catalog_id, { attributes: Object.keys(O.attributes).length, families: Object.keys(O.families).filter((ee) => ee !== "generic").length, products: y.product_count ?? z?.total }];
      } catch (O) {
        return [y.catalog_id, { error: O instanceof Error ? O.message : "the catalog could not be read" }];
      }
    }
    async function b(y) {
      const O = g();
      c.value = !0, v.value = "";
      try {
        const z = await Q.listCatalogs(y), ee = await Promise.all(z.catalogs.map(L));
        if (!O()) return;
        a.value = y == null ? z.catalogs : [...a.value, ...z.catalogs], f.value = z.after, o.value = { ...y == null ? {} : o.value, ...Object.fromEntries(ee) };
      } catch (z) {
        O() && (v.value = z instanceof Error ? z.message : "Could not load catalogs.");
      } finally {
        O() && (c.value = !1);
      }
    }
    const E = at("component.meta.changed", () => {
      b();
    });
    return yt(b), je(() => {
      E(), g();
    }), (y, O) => (i(), p(R, null, [
      h("header", io, [
        h("div", no, [
          _(s(B), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        O[3] || (O[3] = h("div", { class: "kx-head-text" }, [
          h("h1", { class: "kx-title" }, "Products"),
          h("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        h("div", so, [
          h("span", lo, A(N(a.value.length, "catalog")), 1),
          _(s(Ce), {
            modelValue: r.value,
            "onUpdate:modelValue": O[0] || (O[0] = (z) => r.value = z),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      c.value && !a.value.length ? (i(), p("div", co, "Loading…")) : v.value ? (i(), p("div", po, [
        F(A(v.value) + " ", 1),
        _(s(D), {
          type: "button",
          onClick: O[1] || (O[1] = (z) => b()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            O[4] || (O[4] = F(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (i(), j(tt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (i(), p("div", uo, [
        (i(!0), p(R, null, W($.value, (z) => (i(), p("article", {
          key: z.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          _(s(D), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (z.title || "Untitled catalog"),
            onClick: (ee) => s(_e)({ name: "catalog", id: z.catalog_id })
          }, {
            default: M(() => [
              h("span", mo, [
                h("span", vo, [
                  _(s(B), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                h("span", {
                  class: "kx-card-name pim-one-line",
                  title: z.title
                }, A(z.title || "Untitled catalog"), 9, fo)
              ]),
              z.description ? (i(), p("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: z.description
              }, A(z.description), 9, ho)) : I("", !0),
              h("span", {
                class: "pim-card-meta pim-one-line",
                title: V(z)
              }, A(V(z) || "Counting…"), 9, go)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          z.access.admin && s(t) ? (i(), j(s(D), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (z.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (ee) => s(Pt)(z.catalog_id)
          }, {
            default: M(() => [
              _(s(B), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : I("", !0)
        ]))), 128)),
        $.value.length ? I("", !0) : (i(), j(tt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      f.value != null ? (i(), p("div", xo, [
        _(s(D), {
          type: "button",
          disabled: c.value,
          onClick: O[2] || (O[2] = (z) => b(f.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            O[5] || (O[5] = F(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : I("", !0)
    ], 64));
  }
}), Ut = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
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
function $r(e) {
  const t = yo(e), r = e.plugins.filter((o) => o.active && !o.problem).flatMap((o) => o.placements ?? []).filter((o) => e.access[o.access] === !0).filter((o) => !o.aspects?.length || o.aspects.some((c) => t.has(c))).sort(ko), a = Ut();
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
          const c = a.links[o.kind] ??= {};
          c[o.target] ??= o.tag;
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
const Et = /* @__PURE__ */ new Map();
function ot(e) {
  let t = Et.get(e);
  return t || (t = Promise.resolve().then(() => Kr(e)).then(() => !0, () => (Et.delete(e), !1)), Et.set(e, t)), t;
}
const Co = { class: "pim-stack tight" }, _o = ["schema", "config"], So = {
  key: 1,
  class: "muted small",
  role: "status"
}, $o = /* @__PURE__ */ Se({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, o = w("pending");
    async function c() {
      o.value = "pending", o.value = await ot("wc-schema-form") ? "ready" : "failed";
    }
    Xe(c);
    function v(f) {
      const g = f.detail;
      g && typeof g == "object" && !Array.isArray(g) && a("update:modelValue", g);
    }
    return (f, g) => (i(), p("div", Co, [
      o.value === "ready" ? (i(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: v
      }, null, 40, _o)) : o.value === "pending" ? (i(), p("span", So, "Filters are loading.")) : (i(), j(s(ta), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: M(() => [
          g[2] || (g[2] = F("Filters could not be loaded. ", -1)),
          _(s(D), {
            type: "button",
            onClick: c,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: M(() => [...g[1] || (g[1] = [
              F("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      _(s(D), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: g[0] || (g[0] = ($) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: M(() => [
          _(s(B), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          g[3] || (g[3] = F(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function Er(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function Eo(e, t) {
  if (!e) return "";
  if (!t) return Er(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Ft(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function rt(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, o = t.padStart(a + 1, "0");
  return r + o.slice(0, o.length - a) + "." + o.slice(o.length - a);
}
function nr(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function Lt(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function Vo(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, a = t?.type.endsWith(":money") ?? !1;
  if (!a && r === void 0) return rt(e);
  const o = Math.max(0, -e.e), c = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !o ? {} : { maximumFractionDigits: Math.max(r ?? 0, o) } }, v = Number(rt(e)), f = Lt(t);
  return f ? /^[A-Za-z]{3}$/.test(f) ? new Intl.NumberFormat(void 0, { style: "currency", currency: f, ...c }).format(v) : new Intl.NumberFormat(void 0, c).format(v) + " " + f : new Intl.NumberFormat(void 0, { ...c, useGrouping: a }).format(v);
}
const zo = { active: "Active", draft: "Draft", archived: "Archived" };
function qe(e) {
  return zo[e] ?? G(e);
}
function Vr(e) {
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
function Bt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function gt(e) {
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
function zr(e) {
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
function mt(e) {
  return e.type.endsWith(":date");
}
function Ze(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function xt(e, t, r) {
  if (e == null) return "";
  const a = (o) => {
    if (o == null) return "";
    if (typeof o == "object" && "ref" in o) {
      const c = o;
      if (c.ref[0] === "term") {
        const v = Bt(c), f = c.ref[1].slice(0, c.ref[1].indexOf(":")), g = t?.[f]?.find(($) => $.code === v);
        return g ? Tr(g) : v;
      }
      return "Linked " + G(c.ref[0]).toLocaleLowerCase();
    }
    if (typeof o == "object" && "v" in o) {
      const c = o;
      return rt(c.v) + " " + c.u;
    }
    return typeof o == "object" && "m" in o ? Vo(o, r) : typeof o == "boolean" ? o ? "Yes" : "No" : typeof o == "object" ? JSON.stringify(o) : r?.form === "time" ? Eo(String(o), mt(r)) : Ft(String(o), "Linked record");
  };
  return Array.isArray(e) ? e.map(a).join(", ") : a(e);
}
function Tr(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function Po(e, t, r, a, o) {
  const c = xt(t, o, a), v = xt(r, o, a);
  return !v && c ? `${e} cleared (was ${c})` : c ? `${e}: ${c} → ${v}` : `${e} set to ${v}`;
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
}, ui = { class: "pim-dialog-actions" }, ct = "version", mi = /* @__PURE__ */ Se({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = Sr();
    function a(d, n, l = n + "s") {
      return d + " " + (d === 1 ? n : l);
    }
    const o = U(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((d) => d !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), c = w([]), v = w(), f = U(() => v.value === void 0 ? c.value.length + " on this page" : a(v.value, "product") + " · " + c.value.length + " on this page"), g = w(!0), $ = w(""), N = w(""), V = w(""), L = w(""), b = w(!1), E = w(!1), y = w(""), O = w(""), z = w(!1), ee = w([]), P = w(), re = w(), Z = w(0), X = w([]), ie = w([]), K = w([]), oe = w({}), ge = Ke(), ue = U(() => c.value.map((d) => d.product_id)), $e = U(() => t.slots.actions.filter((d) => d.target === "selection")), J = U(() => K.value.filter((d) => t.schema.declaration.scopes?.includes(d.id)));
    function Ae(d) {
      return { type: "object", properties: Object.fromEntries(Object.entries(d.filters).flatMap(([n, l]) => l.ops.map((S) => [n + "." + S, {
        title: G(n) + " " + S,
        ...S === "in" ? { type: "array", items: { type: l.type === "integer" ? "integer" : "string" } } : { type: l.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function Ee() {
      return J.value.flatMap((d) => {
        const n = {};
        for (const [l, S] of Object.entries(oe.value[d.id] ?? {})) {
          if (S === void 0 || S === "") continue;
          const [ne, ve] = l.split("."), Ge = d.filters[ne];
          if (!Ge || !Ge.ops.includes(ve)) throw new Error("Unsupported scope filter: " + l);
          const Ne = ve === "in" ? S : [S];
          if (!Array.isArray(Ne) || !Ne.length || Ne.some((Qe) => Ge.type === "integer" ? !Number.isSafeInteger(Qe) : typeof Qe != "string")) throw new Error("Invalid scope filter: " + l);
          (n[ne] ??= {})[ve] = S;
        }
        return Object.keys(n).length ? [{ id: d.id, where: n }] : [];
      });
    }
    function Ve(d, n) {
      oe.value = { ...oe.value, [d]: n }, se();
    }
    function se() {
      P.value = void 0, re.value = void 0, X.value = [], Le();
    }
    function Me() {
      P.value = re.value, X.value = [], Le();
    }
    function me(d, n) {
      X.value = n ? [...X.value, d] : X.value.filter((l) => l !== d);
    }
    const xe = w(!1), ze = U(() => Object.keys(t.schema.families).filter((d) => d !== "generic").sort()), te = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], ae = `pim.columns.${t.catalogId}`, Ie = U(() => Object.keys(t.schema.attributes).sort(zr(t.schema))), Ye = U(() => {
      const d = /* @__PURE__ */ new Map();
      for (const n of Ie.value) {
        const l = n.slice(0, n.indexOf("."));
        d.set(l, [...d.get(l) ?? [], n]);
      }
      return [...d.entries()].map(([n, l]) => ({ aspect: n, codes: l }));
    });
    function Ue() {
      const d = new Set((t.schema.declaration.aspects ?? []).flatMap((n) => (n.attributes ?? []).map((l) => n.namespace + "." + l.code)));
      return Ie.value.filter((n) => d.has(n) && t.schema.attributes[n].index !== "none").slice(0, 4);
    }
    function Fe() {
      try {
        const d = localStorage.getItem(ae), n = d ? JSON.parse(d) : null;
        return Array.isArray(n) ? n.filter((l) => typeof l == "string" && (l === ct || l in t.schema.attributes)) : null;
      } catch {
        return null;
      }
    }
    const Pe = Fe(), le = w(Pe?.filter((d) => d !== ct) ?? Ue()), be = w(!!Pe?.includes(ct)), ce = w(!1), ye = w({});
    function ke(d, n) {
      const l = le.value.filter((S) => S !== d);
      n && l.push(d), le.value = Ie.value.filter((S) => l.includes(S)).slice(0, 12), q.value && !le.value.includes(q.value.field) && (q.value = void 0), C(), se();
    }
    function k(d) {
      be.value = d, C();
    }
    function C() {
      try {
        localStorage.setItem(ae, JSON.stringify([...le.value, ...be.value ? [ct] : []]));
      } catch {
      }
    }
    const H = U(() => Object.fromEntries(t.schema.dimensions.map((d) => [d.name, d.members[0]])));
    function T(d) {
      const n = t.schema.attributes[d];
      if (!n || n.cardinality !== "one" || !["key", "number"].includes(n.index)) return !1;
      if (!n.scope.length) return !0;
      const l = t.schema.dimensions.filter((S) => n.scope.includes(S.name)).map((S) => S.name + "=" + H.value[S.name]).join(";");
      return n.index_contexts.includes(l);
    }
    const q = w();
    function de(d) {
      q.value = q.value?.field !== d ? { field: d, dir: "asc" } : q.value.dir === "asc" ? { field: d, dir: "desc" } : void 0, se();
    }
    function kt(d) {
      const n = t.schema.attributes[d].scope;
      return n.length ? { ctx: Object.fromEntries(n.map((l) => [l, H.value[l]])) } : {};
    }
    function Be(d, n) {
      return xt(d.values?.[n], ye.value, t.schema.attributes[n]);
    }
    async function De() {
      const d = /* @__PURE__ */ new Set();
      for (const l of le.value) {
        const S = t.schema.attributes[l]?.vocabulary;
        S && d.add(S);
      }
      const n = await Promise.all([...d].filter((l) => !ye.value[l]).map(async (l) => [l, (await Q.termsPage(t.catalogId, l)).terms]));
      n.length && (ye.value = { ...ye.value, ...Object.fromEntries(n) });
    }
    async function Le() {
      const d = ge();
      g.value = !0, $.value = "";
      try {
        const n = { limit: 100, count: !0, columns: le.value, context: H.value, ...P.value == null ? {} : { after: P.value } };
        N.value.trim() && (n.text = N.value.trim()), V.value && (n.family = V.value), L.value && (n.status = L.value), q.value && (n.sort = { ...q.value, ...kt(q.value.field) });
        const l = Ee();
        l.length && (n.scopes = l);
        const S = !!(n.text || n.family || n.status || n.scopes || n.after), [ne] = await Promise.all([Q.query(t.catalogId, n), De()]);
        if (!d()) return;
        c.value = ne.items, xe.value = S, re.value = ne.after, Z.value++, v.value = ne.total;
      } catch (n) {
        d() && ($.value = n instanceof Error ? n.message : "Could not load products.");
      } finally {
        d() && (g.value = !1);
      }
    }
    async function wt() {
      const d = y.value.trim();
      if (d) {
        z.value = !0, $.value = "";
        try {
          const l = (await Q.apply(t.catalogId, [{ product: { sku: d }, create: O.value ? { family: O.value } : {} }])).outcomes[0];
          if (l?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!l || l.outcome !== "created") throw new Error(l?.findings?.[0]?.message || `product ${l?.outcome ?? "not created"}`);
          E.value = !1, y.value = "", _e({ name: "product", id: t.catalogId, product: l.product_id });
        } catch (n) {
          $.value = n instanceof Error ? n.message : "Could not create the product.";
        } finally {
          z.value = !1;
        }
      }
    }
    const it = Ke();
    async function m() {
      const d = it(), n = async (ne) => (await Promise.all(ne.map(async (ve) => await ot(ve.tag) ? ve.tag : null))).filter((ve) => ve !== null), [l, S] = await Promise.all([n(t.slots.columns), n($e.value)]);
      d() && (ee.value = l, ie.value = S);
    }
    let x;
    pe(N, () => {
      ge(), clearTimeout(x), x = setTimeout(se, 250);
    }), pe([V, L], se), pe(() => t.schema.schema_generation, () => {
      q.value && !T(q.value.field) && (q.value = void 0), se();
    }), pe(() => t.schema.access.write, (d) => {
      d || (E.value = !1);
    }), Xe(async () => {
      try {
        K.value = (await Q.schemaOptions(t.catalogId)).scopes;
      } catch (d) {
        $.value = d instanceof Error ? d.message : "Could not load scope filters.";
      }
    }), pe(() => t.slots, () => {
      m();
    }, { immediate: !0 });
    const u = at(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), ye.value = {}, Le();
    });
    return yt(Le), je(() => {
      u(), clearTimeout(x), ge(), it();
    }), (d, n) => (i(), p(R, null, [
      h("header", Lo, [
        _(s(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: n[0] || (n[0] = (l) => s(_e)({ name: "catalogs" }))
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", No, [
          _(s(B), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", Ro, [
          h("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, A(e.title || "Untitled catalog"), 9, jo),
          h("p", {
            class: "kx-head-sub",
            title: o.value
          }, A(o.value), 9, Mo)
        ]),
        h("div", Uo, [
          _(s(Ce), {
            modelValue: N.value,
            "onUpdate:modelValue": n[1] || (n[1] = (l) => N.value = l),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          vt(d.$slots, "default"),
          e.schema.access.write ? (i(), j(s(D), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: n[2] || (n[2] = (l) => E.value = !0)
          }, {
            default: M(() => [
              _(s(B), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              n[15] || (n[15] = F(" New product", -1))
            ]),
            _: 1
          })) : I("", !0)
        ])
      ]),
      h("div", Fo, [
        _(s(Je), {
          modelValue: V.value,
          "onUpdate:modelValue": n[3] || (n[3] = (l) => V.value = l),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...ze.value.map((l) => ({ value: l, label: s(G)(l) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        _(s(Je), {
          modelValue: L.value,
          "onUpdate:modelValue": n[4] || (n[4] = (l) => L.value = l),
          "aria-label": "Status",
          placeholder: "Any status",
          options: te,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        _(s(D), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ce.value,
          onClick: n[5] || (n[5] = (l) => ce.value = !ce.value)
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            n[16] || (n[16] = F(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        J.value.length ? (i(), j(s(D), {
          key: 0,
          type: "button",
          "aria-expanded": b.value,
          "aria-controls": "scope-filters",
          onClick: n[6] || (n[6] = (l) => b.value = !b.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            n[17] || (n[17] = F(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        h("span", Bo, [
          e.schema.access.admin && s(r) ? (i(), p(R, { key: 0 }, [
            _(s(D), {
              severity: "secondary",
              text: "",
              onClick: n[7] || (n[7] = (l) => s(Pt)(e.catalogId))
            }, {
              default: M(() => [
                _(s(B), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                n[18] || (n[18] = F(" Settings", -1))
              ]),
              _: 1
            }),
            _(s(D), {
              severity: "secondary",
              text: "",
              onClick: n[8] || (n[8] = (l) => s(Pt)(e.catalogId, "form-layout"))
            }, {
              default: M(() => [
                _(s(B), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                n[19] || (n[19] = F(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : I("", !0)
        ])
      ]),
      _(s(Xr), {
        visible: ce.value,
        "onUpdate:visible": n[10] || (n[10] = (l) => ce.value = l),
        header: "Columns",
        position: "right"
      }, {
        default: M(() => [
          (i(!0), p(R, null, W(Ye.value, (l) => (i(), p("section", {
            key: l.aspect,
            class: "pim-column-group"
          }, [
            h("h3", null, A(s(G)(l.aspect)), 1),
            (i(!0), p(R, null, W(l.codes, (S) => (i(), p("label", {
              key: S,
              class: "pim-column-option"
            }, [
              _(s(St), {
                binary: "",
                "model-value": le.value.includes(S),
                "onUpdate:modelValue": (ne) => ke(S, ne)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              F(" " + A(s(G)(S)), 1)
            ]))), 128))
          ]))), 128)),
          h("section", Do, [
            n[21] || (n[21] = h("h3", null, "Product", -1)),
            h("label", Ho, [
              _(s(St), {
                binary: "",
                "model-value": be.value,
                "onUpdate:modelValue": n[9] || (n[9] = (l) => k(l))
              }, null, 8, ["model-value"]),
              n[20] || (n[20] = F(" Version", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      Ur(h("div", qo, [
        (i(!0), p(R, null, W(J.value, (l) => (i(), p("section", {
          key: l.id,
          class: "pim-table pim-scope-filters"
        }, [
          h("h2", Wo, A(s(Ft)(l.title, "Scope")) + " filters", 1),
          _($o, {
            schema: Ae(l),
            "model-value": oe.value[l.id] ?? {},
            "onUpdate:modelValue": (S) => Ve(l.id, S)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [Fr, b.value]
      ]),
      X.value.length ? (i(), p("div", Jo, [
        h("span", null, A(X.value.length) + " selected", 1),
        (i(!0), p(R, null, W($e.value.filter((l) => ie.value.includes(l.tag)), (l) => (i(), j(fe(l.tag), {
          key: l.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(X.value.filter((S) => ue.value.includes(S))),
          target: "selection",
          onDone: Le
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : I("", !0),
      $.value && !E.value ? (i(), p("div", Ko, A($.value), 1)) : I("", !0),
      g.value ? (i(), p("div", Yo, "Loading…")) : c.value.length === 0 ? (i(), p("div", Go, [
        xe.value ? (i(), j(tt, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (i(), j(tt, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (i(), p("div", Qo, [
        h("table", Zo, [
          h("thead", null, [
            h("tr", null, [
              $e.value.length ? (i(), p("th", Xo, [...n[22] || (n[22] = [
                h("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : I("", !0),
              n[23] || (n[23] = h("th", null, "SKU", -1)),
              (i(!0), p(R, null, W(le.value, (l) => (i(), p("th", {
                key: l,
                class: he({ num: s(nr)(e.schema.attributes[l]) }),
                "aria-sort": q.value?.field === l ? q.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                T(l) ? (i(), j(s(D), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + s(G)(l),
                  onClick: (S) => de(l)
                }, {
                  default: M(() => [
                    h("span", null, A(s(G)(l)), 1),
                    _(s(B), {
                      icon: q.value?.field !== l ? "tabler:arrows-sort" : q.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (i(), p(R, { key: 1 }, [
                  F(A(s(G)(l)), 1)
                ], 64))
              ], 10, ei))), 128)),
              n[24] || (n[24] = h("th", null, "Family", -1)),
              n[25] || (n[25] = h("th", null, "Status", -1)),
              be.value ? (i(), p("th", ti, "Version")) : I("", !0),
              (i(!0), p(R, null, W(e.slots.columns, (l) => (i(), p("th", {
                key: l.tag,
                class: "num"
              }, A(l.title), 1))), 128))
            ])
          ]),
          h("tbody", null, [
            (i(!0), p(R, null, W(c.value, (l) => (i(), p("tr", {
              key: l.product_id
            }, [
              $e.value.length ? (i(), p("td", ri, [
                _(s(St), {
                  "aria-label": "Select " + l.sku,
                  "model-value": X.value.includes(l.product_id),
                  "onUpdate:modelValue": (S) => me(l.product_id, S),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : I("", !0),
              h("td", null, [
                _(s(D), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: l.sku,
                  title: l.sku,
                  onClick: (S) => s(_e)({ name: "product", id: e.catalogId, product: l.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (i(!0), p(R, null, W(le.value, (S) => (i(), p("td", {
                key: S,
                class: he({ muted: !Be(l, S), num: s(nr)(e.schema.attributes[S]) }),
                title: Be(l, S)
              }, A(Be(l, S) || "—"), 11, ai))), 128)),
              h("td", {
                title: s(G)(l.family)
              }, A(s(G)(l.family)), 9, oi),
              h("td", null, [
                _(s(We), {
                  class: "kx-tag-sm",
                  severity: s(Vr)(l.status)
                }, {
                  default: M(() => [
                    F(A(s(qe)(l.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              be.value ? (i(), p("td", ii, A(l.version), 1)) : I("", !0),
              (i(!0), p(R, null, W(e.slots.columns, (S) => (i(), p("td", {
                key: S.tag,
                class: "num"
              }, [
                ee.value.includes(S.tag) ? (i(), j(fe(S.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(ue.value),
                  "product-id": l.product_id,
                  revision: Z.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : I("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        h("div", ni, [
          h("span", {
            class: "pim-foot-count",
            title: f.value
          }, A(f.value), 9, si),
          h("span", li, [
            _(s(D), {
              type: "button",
              disabled: g.value || P.value === void 0,
              onClick: se,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: M(() => [
                _(s(B), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                n[26] || (n[26] = h("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            _(s(D), {
              type: "button",
              disabled: g.value || re.value == null,
              onClick: Me,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: M(() => [
                n[27] || (n[27] = h("span", { class: "pim-foot-label" }, "Next page", -1)),
                _(s(B), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      _(s(ea), {
        visible: E.value,
        modal: "",
        draggable: !1,
        closable: !z.value,
        "close-on-escape": !z.value,
        header: "New product",
        class: "pim-dialog pim-dialog-open",
        "onUpdate:visible": n[14] || (n[14] = (l) => E.value = l)
      }, {
        default: M(() => [
          h("form", {
            class: "pim-stack",
            onSubmit: cr(wt, ["prevent"])
          }, [
            h("label", ci, [
              n[28] || (n[28] = h("span", { class: "small muted" }, "SKU", -1)),
              _(s(Ce), {
                modelValue: y.value,
                "onUpdate:modelValue": n[11] || (n[11] = (l) => y.value = l),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            h("label", pi, [
              n[29] || (n[29] = h("span", { class: "small muted" }, "Family", -1)),
              _(s(Je), {
                modelValue: O.value,
                "onUpdate:modelValue": n[12] || (n[12] = (l) => O.value = l),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...ze.value.map((l) => ({ value: l, label: s(G)(l) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            $.value ? (i(), p("div", di, A($.value), 1)) : I("", !0),
            h("div", ui, [
              _(s(D), {
                type: "button",
                disabled: z.value,
                onClick: n[13] || (n[13] = (l) => E.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: M(() => [...n[30] || (n[30] = [
                  F("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              _(s(D), {
                type: "submit",
                disabled: z.value || !y.value.trim()
              }, {
                default: M(() => [...n[31] || (n[31] = [
                  F("Create", -1)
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
}, yi = /* @__PURE__ */ Se({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = w(null), a = w(Ut()), o = w(""), c = w(""), v = w([]), f = Ke(), g = U(() => a.value.actions.filter((L) => L.target === "catalog"));
    async function $(L) {
      const b = await Promise.all(g.value.map(async (E) => await ot(E.tag) ? E.tag : null));
      L() && (v.value = b.filter((E) => E !== null));
    }
    async function N() {
      const L = f();
      c.value = "";
      try {
        const [b, E] = await Promise.all([Q.schema(t.catalogId), Q.catalogSummary(t.catalogId)]);
        if (!L()) return;
        r.value = b, a.value = $r(b), o.value = E.title || "Untitled catalog", $(L);
      } catch (b) {
        L() && (c.value = b instanceof Error ? b.message : "Could not load the catalog.");
      }
    }
    const V = at(`component.${t.catalogId}`, () => {
      N();
    });
    return yt(N), je(() => {
      V(), f();
    }), (L, b) => r.value ? (i(), j(mi, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: o.value
    }, {
      default: M(() => [
        (i(!0), p(R, null, W(g.value, (E) => (i(), p(R, {
          key: E.tag
        }, [
          v.value.includes(E.tag) ? (i(), j(fe(E.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: N,
            onNavigate: s(It)
          }, null, 40, ["catalog-id", "onNavigate"])) : I("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (i(), p(R, { key: 1 }, [
      h("header", vi, [
        _(s(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: b[0] || (b[0] = (E) => s(_e)({ name: "catalogs" }))
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", fi, [
          _(s(B), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", hi, [
          h("h1", gi, A(o.value || "Catalog"), 1),
          b[1] || (b[1] = h("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      c.value ? (i(), p("div", xi, [
        F(A(c.value) + " ", 1),
        _(s(D), {
          type: "button",
          onClick: N,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            b[2] || (b[2] = F(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (i(), p("div", bi, "Loading…"))
    ], 64));
  }
}), ki = { class: "pim-stack tight" }, wi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, Ci = /* @__PURE__ */ Se({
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
    const r = e, a = t, o = w([]), c = w(), v = w(""), f = w(!1), g = Ke(), $ = U(() => r.attribute.cardinality !== "one"), N = U(() => Ze(r.attribute, r.modelValue).map((b) => typeof b == "string" ? b : Bt(b))), V = U(() => {
      const b = o.value.filter((y) => !y.retired || N.value.includes(y.code)).map((y) => ({ value: y.code, label: Tr(y) })), E = new Set(b.map((y) => y.value));
      return [...N.value.filter((y) => !E.has(y)).map((y) => ({ value: y, label: y })), ...b];
    });
    async function L(b) {
      const E = g();
      v.value = "", f.value = !0;
      try {
        const y = await Q.termsPage(r.catalogId, r.attribute.vocabulary, b);
        if (!E()) return;
        o.value = b ? [...o.value, ...y.terms] : y.terms, c.value = y.next;
      } catch (y) {
        E() && (v.value = y instanceof Error ? y.message : "Could not load the choices.");
      } finally {
        E() && (f.value = !1);
      }
    }
    return pe(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      L();
    }, { immediate: !0 }), je(() => {
      g();
    }), (b, E) => (i(), p("div", ki, [
      e.readonly ? (i(), p("p", {
        key: 0,
        class: he(["pim-read", { muted: !N.value.length }])
      }, A(V.value.filter((y) => N.value.includes(y.value)).map((y) => y.label).join(", ") || "Not set"), 3)) : (i(), j(fe($.value ? s(la) : s(Je)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": $.value ? N.value : N.value[0],
        options: V.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: $.value ? "chip" : void 0,
        placeholder: $.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: f.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": E[1] || (E[1] = (y) => a("update:modelValue", $.value ? y ?? [] : y ?? void 0))
      }, lr({ _: 2 }, [
        c.value ? {
          name: "footer",
          fn: M(() => [
            _(s(D), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: f.value,
              onClick: E[0] || (E[0] = cr((y) => L(c.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      v.value ? (i(), p("div", wi, A(v.value), 1)) : I("", !0)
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
}, Ui = ["id"], Fi = /* @__PURE__ */ Se({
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
    const r = e, a = t, o = w(!1);
    Xe(async () => {
      gt(r.attribute) === "component" && (o.value = await ot("wc-component-picker"));
    });
    function c(k) {
      const H = k.detail?.thread_id;
      if (!H) {
        J($.value ? te.value : void 0);
        return;
      }
      const T = { ref: ["component", H] };
      J($.value ? [...te.value.filter((q) => q.ref[1] !== H), T] : T);
    }
    const v = U(() => r.attribute), f = U(() => gt(v.value)), g = U(() => Ze(v.value, r.modelValue).map((k) => typeof k == "string" ? k : Bt(k))), $ = U(() => v.value.cardinality !== "one"), N = U(() => r.readonly && !r.editorTag && v.value.form !== "ref"), V = U(() => {
      const k = r.modelValue;
      return xt(k, void 0, v.value);
    }), L = U(() => {
      const k = Ze(v.value, r.modelValue).length;
      return (k ? k + (k === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), b = U(() => r.inputId ?? "f-" + v.value.id), E = U(() => Array.isArray(r.modelValue) ? r.modelValue : []), y = w([]);
    let O = 0, z = null;
    pe(() => r.modelValue, () => {
      y.value = z?.length === E.value.length ? z : E.value.map((k, C) => y.value[C] ?? O++), z = null;
    }, { immediate: !0 });
    function ee(k, C) {
      const H = [...E.value];
      H[k] = C, J(H);
    }
    function P() {
      const k = v.value.form === "record" ? {} : v.value.form === "bool" ? !1 : v.value.form === "int" || v.value.form === "dec" ? 0 : "";
      z = [...y.value, O++], J([...E.value, k]);
    }
    const re = /* @__PURE__ */ new Set();
    function Z(k, C) {
      C ? re.delete(k) : re.add(k), a("validity", re.size === 0);
    }
    function X(k) {
      re.delete(y.value[k]), a("validity", re.size === 0), z = y.value.filter((C, H) => H !== k), J(E.value.filter((C, H) => H !== k));
    }
    const ie = w(""), K = U(() => ie.value || r.problem || ""), oe = U(() => K.value ? { "aria-invalid": !0, "aria-describedby": b.value + "-problem" } : {}), ge = w("");
    let ue = "";
    pe(() => r.modelValue, (k) => {
      const C = JSON.stringify(k ?? {}, null, 1);
      C !== ue && (ue = C, ge.value = C, ie.value = "", v.value.form === "record" && !$.value && a("validity", !0));
    }, { immediate: !0 });
    function $e(k) {
      ge.value = k;
      try {
        const C = Si(k);
        ue = JSON.stringify(C, null, 1), ie.value = "", a("validity", !0), J(C);
      } catch (C) {
        ie.value = C instanceof Error ? C.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function J(k) {
      a("update:modelValue", k);
    }
    const Ae = U(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Ee = U(() => {
      const k = r.modelValue;
      return k == null ? "" : typeof k == "string" || typeof k == "number" ? String(k) : rt(k);
    }), Ve = U(() => Oo(v.value)), se = U(() => {
      const k = r.modelValue;
      if (k && typeof k == "object" && "v" in k) {
        const C = k;
        return { amount: rt(C.v), unit: C.u };
      }
      if (typeof k == "string") {
        const [C, H] = k.split(/\s+/);
        return { amount: C ?? "", unit: H ?? Ve.value[0] ?? "" };
      }
      return { amount: "", unit: Ve.value[0] ?? "" };
    });
    function Me(k, C) {
      J(k.trim() === "" ? void 0 : `${k.trim()} ${C}`);
    }
    const me = w(""), xe = w([]), ze = w(""), te = U(() => Ze(v.value, r.modelValue).filter((k) => !!k && typeof k == "object" && "ref" in k)), ae = w({});
    async function Ie() {
      const k = typeof me.value == "string" ? me.value.trim() : "";
      if (!k) {
        xe.value = [];
        return;
      }
      try {
        xe.value = (await Q.query(r.catalogId, { text: k, limit: 8 })).items;
      } catch (C) {
        ze.value = C instanceof Error ? C.message : "Could not search products.";
      }
    }
    function Ye(k) {
      ae.value[k.product_id] = k.sku;
      const C = { ref: ["product", k.product_id] };
      J($.value ? [...te.value.filter((H) => H.ref[1] !== k.product_id), C] : C), me.value = "", xe.value = [];
    }
    function Ue(k) {
      const C = te.value.filter((H) => H.ref[1] !== k);
      J($.value ? C : void 0);
    }
    async function Fe() {
      for (const k of te.value)
        if (!ae.value[k.ref[1]])
          try {
            ae.value[k.ref[1]] = (await Q.product(r.catalogId, { id: k.ref[1] })).product.sku;
          } catch {
            ae.value[k.ref[1]] = k.ref[1];
          }
    }
    Xe(Fe), pe(te, Fe);
    function Pe(k) {
      const C = k.split(",").map((T) => T.trim()).filter(Boolean);
      if (!C.length) return J(void 0);
      const H = C.map((T) => ({ ref: [f.value, T] }));
      J($.value ? H : H[0]);
    }
    const le = U(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, mt(v.value) ? 10 : 16) : "");
    function be(k) {
      if (!k) return J(void 0);
      J(mt(v.value) ? k : k + ":00Z");
    }
    const ce = U(() => JSON.stringify(r.modelValue ?? null)), ye = U(() => JSON.stringify(r.attribute.config ?? {}));
    function ke(k) {
      const C = k.detail;
      J(C && typeof C == "object" && "value" in C ? C.value : C);
    }
    return (k, C) => {
      const H = Br("FieldControl", !0);
      return i(), p(R, null, [
        N.value ? (i(), p("p", {
          key: 0,
          class: he(["pim-read", { muted: !V.value }])
        }, A(V.value || "Not set"), 3)) : $.value && e.attribute.form !== "ref" && !e.editorTag ? (i(), p("div", $i, [
          (i(!0), p(R, null, W(E.value, (T, q) => (i(), p("div", {
            key: y.value[q],
            class: "row"
          }, [
            _(H, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": b.value + "-" + q,
              revision: e.revision,
              "model-value": T,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (de) => ee(q, de),
              onValidity: (de) => Z(y.value[q], de)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            _(s(D), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (q + 1),
              onClick: (de) => X(q),
              severity: "secondary",
              outlined: ""
            }, {
              default: M(() => [
                _(s(B), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                C[12] || (C[12] = F(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          _(s(D), {
            type: "button",
            disabled: e.disabled,
            onClick: P,
            severity: "secondary",
            outlined: ""
          }, {
            default: M(() => [
              _(s(B), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              C[13] || (C[13] = F(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (i(), j(fe(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: ce.value,
          config: ye.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: ke
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (i(), p("label", Ei, [
          _(s(sa), {
            "input-id": b.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": C[0] || (C[0] = (T) => J(T))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          h("span", null, A(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : s(Lt)(e.attribute) ? (i(), p("div", Vi, [
          _(s(Ce), Te(oe.value, {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: Ee.value,
            disabled: e.disabled,
            onInput: C[1] || (C[1] = (T) => J(T.target.value === "" ? void 0 : T.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          h("span", zi, A(s(Lt)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (i(), j(s(Ce), Te({ key: 5 }, oe.value, {
          id: b.value,
          type: "text",
          inputmode: "decimal",
          value: Ee.value,
          disabled: e.disabled,
          onInput: C[2] || (C[2] = (T) => J(T.target.value === "" ? void 0 : T.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (i(), p("div", Ti, [
          _(s(Ce), Te(oe.value, {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: se.value.amount,
            disabled: e.disabled,
            onInput: C[3] || (C[3] = (T) => Me(T.target.value, se.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          _(s(Je), {
            "model-value": se.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": C[4] || (C[4] = (T) => Me(se.value.amount, T)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...Ve.value.map((T) => ({ value: T, label: String(T) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (i(), j(s(Ce), Te({ key: 7 }, oe.value, {
          id: b.value,
          type: s(mt)(e.attribute) ? "date" : "datetime-local",
          value: le.value,
          disabled: e.disabled,
          onInput: C[5] || (C[5] = (T) => be(T.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && f.value === "term" ? (i(), j(Ci, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": b.value,
          label: e.label,
          "onUpdate:modelValue": J
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && f.value === "asset" ? (i(), p("p", Oi, [
          _(s(B), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          h("span", null, A(L.value), 1)
        ])) : e.attribute.form === "ref" && f.value === "product" ? (i(), p("div", Ai, [
          ze.value ? (i(), p("div", Ii, A(ze.value), 1)) : I("", !0),
          te.value.length ? (i(), p("div", Pi, [
            (i(!0), p(R, null, W(te.value, (T) => (i(), j(s(We), {
              key: T.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: M(() => [
                F(A(ae.value[T.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (i(), j(s(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ae.value[T.ref[1]] ?? T.ref[1]),
                  onClick: (q) => Ue(T.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: M(() => [
                    _(s(B), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : I("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          e.readonly && !te.value.length ? (i(), p("p", Li, "Not set")) : I("", !0),
          !e.disabled && !e.readonly && ($.value || !te.value.length) ? (i(), j(s(na), {
            key: 3,
            "input-id": b.value,
            modelValue: me.value,
            "onUpdate:modelValue": C[6] || (C[6] = (T) => me.value = T),
            suggestions: xe.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Ie,
            onItemSelect: C[7] || (C[7] = (T) => Ye(T.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : I("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (f.value === "component" || e.linkTag) ? (i(), p("p", {
          key: 11,
          class: he(["pim-read", { muted: !te.value.length }])
        }, [
          te.value.length ? e.detailTag ? (i(!0), p(R, { key: 1 }, W(te.value, (T) => (i(), j(fe(e.detailTag), {
            key: T.ref[1],
            "catalog-id": e.catalogId,
            kind: f.value,
            target: T.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (i(), p(R, { key: 2 }, [
            F(A(V.value), 1)
          ], 64)) : (i(), p(R, { key: 0 }, [
            F("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && f.value === "component" && !e.linkTag ? (i(), p("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          $.value ? (i(), p("div", Ri, [
            (i(!0), p(R, null, W(te.value, (T) => (i(), j(s(We), {
              key: T.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: M(() => [
                C[14] || (C[14] = F("Linked component", -1)),
                e.disabled ? I("", !0) : (i(), j(s(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (q) => Ue(T.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: M(() => [
                    _(s(B), {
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
          o.value ? (i(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: $.value ? "" : te.value[0]?.ref[1] ?? "" }),
            onChange: c
          }, null, 40, ji)) : (i(), p("span", Mi, "Component picker is loading."))
        ], 8, Ni)) : e.attribute.form === "ref" && e.linkTag ? (i(), j(fe(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: f.value,
          value: ce.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: ke
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (i(), j(s(Ce), Te({ key: 14 }, oe.value, {
          id: b.value,
          value: g.value.join(", "),
          disabled: e.disabled,
          placeholder: f.value + " id",
          onInput: C[8] || (C[8] = (T) => Pe(T.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (i(), j(s(Ht), Te({ key: 15 }, oe.value, {
          id: b.value,
          rows: "3",
          value: ge.value,
          disabled: e.disabled,
          onInput: C[9] || (C[9] = (T) => $e(T.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && Ae.value.length > 80 ? (i(), j(s(Ht), Te({ key: 16 }, oe.value, {
          id: b.value,
          rows: "3",
          value: Ae.value,
          disabled: e.disabled,
          onInput: C[10] || (C[10] = (T) => J(T.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (i(), j(s(Ce), Te({ key: 17 }, oe.value, {
          id: b.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: Ae.value,
          disabled: e.disabled,
          onInput: C[11] || (C[11] = (T) => J(T.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        K.value ? (i(), p("span", {
          key: 18,
          id: b.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, A(K.value), 9, Ui)) : I("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (i(!0), p(R, { key: 19 }, W(s(Ze)(e.attribute, e.modelValue), (T) => (i(), j(fe(e.detailTag), {
          key: T.ref[1],
          "catalog-id": e.catalogId,
          kind: f.value,
          target: T.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : I("", !0)
      ], 64);
    };
  }
});
function Bi(e, t, r) {
  if (r) return e.length - 1;
  let a = 0;
  return e.forEach((o, c) => {
    o <= t && (a = c);
  }), a;
}
function Di(e, t) {
  const r = w(""), a = w(!1);
  let o = !1, c = null;
  const v = () => Array.from(e.value?.querySelectorAll("[data-aspect]") ?? []);
  function f() {
    if (!c || o) return;
    const E = v();
    if (!E.length) return;
    const y = c.getBoundingClientRect().top + (t.value?.offsetHeight ?? 0) + 24, O = c.scrollTop > 0 && c.scrollTop + c.clientHeight >= c.scrollHeight - 2;
    r.value = E[Bi(E.map((z) => z.getBoundingClientRect().top), y, O)].dataset.aspect ?? "";
  }
  function g() {
    if (!c) return;
    const E = a.value ? t.value?.offsetHeight ?? 0 : 0;
    a.value = c.scrollHeight - E > c.clientHeight + 1, f();
  }
  function $(E) {
    const y = v().find((z) => z.dataset.aspect === E);
    if (!y) return;
    o = !0, r.value = E;
    const O = y.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches;
    y.scrollIntoView({ behavior: O ? "auto" : "smooth", block: "start" });
  }
  const N = () => {
    o = !1;
  };
  let V;
  const L = ["wheel", "touchmove", "keydown", "pointerdown"];
  function b() {
    V?.disconnect(), c?.removeEventListener("scroll", f);
    for (const E of L) c?.removeEventListener(E, N);
    c = null;
  }
  return pe(e, (E) => {
    if (b(), c = E?.closest(".pim-page") ?? null, !(!E || !c)) {
      c.addEventListener("scroll", f, { passive: !0 });
      for (const y of L) c.addEventListener(y, N, { passive: !0 });
      V = new ResizeObserver(g), V.observe(c), V.observe(E);
    }
  }, { flush: "post" }), Dr(b), { current: r, scrolls: a, jump: $ };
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
}, Ln = /* @__PURE__ */ Se({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = w(null), a = w(null), o = w(Ut()), c = w([]), v = w(0), f = w({}), g = w(/* @__PURE__ */ new Map()), $ = w(/* @__PURE__ */ new Map()), N = w(""), V = w(!1), L = w(!1), b = w(""), E = w(""), y = w(null), O = Ke(), z = w(/* @__PURE__ */ new Set());
    function ee(m, x) {
      x ? z.value.delete(K(m)) : z.value.add(K(m));
    }
    const P = U(() => a.value?.product), re = U(() => {
      const m = a.value?.values["core.name"]?.value;
      return typeof m == "string" && m.trim() ? m : P.value?.sku || "Untitled product";
    }), Z = U(() => r.value && P.value ? r.value.families[P.value.family] : void 0), X = U(() => {
      if (!r.value || !P.value || !a.value) return [];
      const m = P.value.product_id, x = a.value.values, u = /* @__PURE__ */ new Map();
      for (const [n, l] of Object.entries(r.value.attributes)) {
        if (x[n]?.owner !== m) continue;
        const S = n.split(".")[0];
        u.has(S) || u.set(S, []), u.get(S).push([n, l]);
      }
      const d = zr(r.value);
      return [...u.entries()].sort(([n], [l]) => d(n, l)).map(([n, l]) => ({ aspect: n, attributes: l.sort(([S], [ne]) => d(S, ne)) }));
    }), ie = U(() => r.value?.dimensions ?? []);
    function K(m) {
      return _i(m, r.value?.attributes[m]?.scope ?? [], f.value);
    }
    function oe(m) {
      const x = g.value.get(K(m));
      return x ? x.clear ? void 0 : x.value : a.value?.values[m]?.value;
    }
    function ge(m) {
      const x = a.value?.values[m];
      return !x || g.value.has(K(m)) ? "" : x.state === "inherited" ? "inherited" : x.state === "fallback" ? "falls back" : x.state === "default" ? "default" : x.state === "cleared" ? "intentionally empty" : x.source ? "from " + x.source : "";
    }
    function ue(m) {
      const x = a.value?.values[m];
      return !r.value?.access.write || !!x && x.state === "inherited";
    }
    function $e(m, x) {
      $.value.delete(K(m)), g.value.size || (y.value = P.value?.version ?? null), x === void 0 || x === "" ? g.value.set(K(m), { clear: !0 }) : g.value.set(K(m), { value: x }), g.value = new Map(g.value);
    }
    function J(m) {
      g.value.delete(K(m)), $.value.delete(K(m)), g.value = new Map(g.value), z.value.delete(K(m)), g.value.size || (y.value = null);
    }
    function Ae() {
      g.value = /* @__PURE__ */ new Map(), $.value.clear(), z.value.clear(), y.value = null, ae();
    }
    function Ee(m) {
      if (!r.value) return [];
      const x = Ao(Z.value, m), u = Io(r.value, x);
      return u.length ? u : x;
    }
    function Ve(m, x) {
      const u = [], d = ge(m);
      return d && u.push(d), x.cardinality !== "one" && !ue(m) && u.push(x.cardinality === "set" ? "several" : "in order"), x.scope.length && u.push("per " + x.scope.join(" and ")), u.join(" · ");
    }
    const se = ["active", "draft", "archived"].map((m) => ({ value: m, label: qe(m) })), Me = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function me(m) {
      if (!P.value || V.value || g.value.size) return !1;
      V.value = !0, N.value = "";
      try {
        const u = (await Q.apply(t.catalogId, [{ product: { id: P.value.product_id }, expect_version: P.value.version, ...m }])).outcomes[0];
        if (u?.outcome === "updated" || u?.outcome === "unchanged") return !0;
        if (u?.outcome === "conflict")
          return await ae(), N.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const d = u?.findings?.[0];
        return N.value = d?.code && Me[d.code] || d?.message || "The catalog did not accept the change.", !1;
      } catch (x) {
        return N.value = x instanceof Error ? x.message : "Could not change the product.", !1;
      } finally {
        V.value = !1;
      }
    }
    async function xe(m) {
      m !== P.value?.status && await me({ status: m }) && await ae();
    }
    async function ze() {
      if (!P.value) return;
      await Rt.confirm({
        header: "Delete product",
        message: `${P.value.sku} “${re.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await me({ delete: !0 }) && _e({ name: "catalog", id: t.catalogId });
    }
    async function te() {
      if (!(!P.value || !r.value || z.value.size)) {
        V.value = !0, N.value = "", b.value = "", $.value.clear();
        try {
          const m = [], x = [];
          for (const [l, S] of g.value) {
            const [ne, ve] = l.split("|"), Ge = r.value.attributes[ne], Ne = { attr: ne }, Qe = JSON.parse(ve), Ct = {};
            for (const _t of Ge.scope) Qe[_t] && (Ct[_t] = Qe[_t]);
            Object.keys(Ct).length && (Ne.ctx = Ct), S.clear ? x.push(Ne) : m.push({ ...Ne, value: S.value });
          }
          const u = { product: { id: P.value.product_id }, expect_version: y.value ?? P.value.version };
          m.length && (u.set = m), x.length && (u.clear = x);
          const n = (await Q.apply(t.catalogId, [u])).outcomes[0];
          if (n?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!n || n.outcome !== "updated" && n.outcome !== "unchanged") {
            const l = (n?.findings ?? []).filter((S) => !S.attribute || !g.value.has(K(S.attribute)) ? !0 : ($.value.set(K(S.attribute), sr(S, r.value?.attributes[S.attribute], oe(S.attribute))), !1));
            if ($.value.size && !l.length) return;
            throw new Error(l.map((S) => (S.attribute ? G(S.attribute) + ": " : "") + sr(S)).join("; ") || "The catalog did not accept the changes.");
          }
          g.value = /* @__PURE__ */ new Map(), y.value = null, b.value = n.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${n.version}`, setTimeout(() => {
            g.value.size === 0 && (b.value = "");
          }, 4e3), await ae();
        } catch (m) {
          N.value = m instanceof Error ? m.message : "Could not save.";
        } finally {
          V.value = !1;
        }
      }
    }
    async function ae() {
      const m = O();
      L.value = !0;
      const x = { ...f.value };
      N.value = "";
      try {
        const u = await Q.schema(t.catalogId);
        if (!m()) return;
        for (const l of u.dimensions) x[l.name] || (x[l.name] = l.members[0]);
        const d = await Q.product(t.catalogId, { id: t.productId }, Object.keys(x).length ? x : void 0);
        if (!m()) return;
        f.value = x, r.value = u, a.value = d, o.value = $r(u), Le(), kt(), E.value || (E.value = (await Q.catalogSummary(t.catalogId)).title);
        const n = await Promise.all(wo(o.value).map(async (l) => await ot(l) ? l : null));
        if (!m()) return;
        c.value = n.filter((l) => l !== null);
      } catch (u) {
        if (!m()) return;
        N.value = u instanceof Error ? u.message : "Could not load the product.";
      } finally {
        m() && (L.value = !1);
      }
    }
    function Ie(m) {
      const x = o.value.editors[m.type];
      return x && c.value.includes(x) ? x : void 0;
    }
    function Ye(m) {
      const x = o.value.links[gt(m)]?.picker;
      return x && c.value.includes(x) ? x : void 0;
    }
    function Ue(m) {
      const x = o.value.links[gt(m)]?.detail;
      return x && c.value.includes(x) ? x : void 0;
    }
    function Fe(m, x) {
      f.value = { ...f.value, [m]: x }, ae();
    }
    const Pe = w(null), le = w(null), { current: be, scrolls: ce, jump: ye } = Di(Pe, le), ke = U(() => Object.entries(a.value?.readiness ?? {})), k = w([]), C = w({}), H = w(""), T = w({});
    async function q() {
      const m = new Set(k.value.flatMap((u) => u.attribute && r.value?.attributes[u.attribute]?.vocabulary || [])), x = await Promise.all([...m].map(async (u) => [u, (await Q.termsPage(t.catalogId, u)).terms]));
      T.value = Object.fromEntries(x);
    }
    const de = w("");
    async function kt() {
      H.value = "", de.value = "";
      try {
        k.value = (await Q.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (m) {
        H.value = m instanceof Error ? m.message : "Could not load history.";
        return;
      }
      try {
        await q();
      } catch {
      }
      try {
        C.value = await Q.principalLabels(k.value.map((m) => m.actor));
      } catch (m) {
        de.value = m instanceof Error ? m.message : "Could not load names.";
      }
    }
    function Be(m) {
      if (m.kind === "value" || m.attribute)
        return Po(m.attribute ? G(m.attribute) : "value", m.before, m.after, m.attribute ? r.value?.attributes[m.attribute] : void 0, T.value);
      switch (m.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(m.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${qe(String(m.before ?? ""))} → ${qe(String(m.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return G(m.kind);
      }
    }
    const De = w([]);
    async function Le() {
      const m = [];
      let x = P.value?.parent_id;
      for (; x; )
        try {
          const u = await Q.product(t.catalogId, { id: x });
          m.unshift({ product_id: u.product.product_id, sku: u.product.sku }), x = u.product.parent_id;
        } catch {
          break;
        }
      De.value = m;
    }
    function wt(m) {
      const x = m.context ? ` for ${m.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", u = m.attribute ? G(m.attribute) : "";
      return m.code === "missing" ? `${u} is missing${x}` : m.code === "not_authored" ? `${u} needs its own value${x}, not a fallback` : m.code === "check_unavailable" ? "A check could not run" : m.message ?? `${m.code ?? "finding"} ${u}${x}`;
    }
    const it = at(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), v.value++, g.value.size === 0 && ae();
    });
    return yt(ae), je(() => {
      it(), O();
    }), (m, x) => (i(), p(R, null, [
      h("header", Hi, [
        _(s(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (E.value || "catalog"),
          onClick: x[0] || (x[0] = (u) => s(_e)({ name: "catalog", id: e.catalogId }))
        }, {
          default: M(() => [
            _(s(B), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        h("div", qi, [
          _(s(B), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        h("div", Wi, [
          h("div", Ji, [
            h("h1", {
              class: "kx-title pim-one-line",
              title: re.value
            }, A(re.value), 9, Ki),
            P.value ? (i(), p(R, { key: 0 }, [
              h("code", Yi, A(P.value.sku), 1),
              _(s(We), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: s(G)(P.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? I("", !0) : (i(), j(s(We), {
                key: 0,
                class: "kx-tag-sm",
                severity: s(Vr)(P.value.status),
                value: s(qe)(P.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : I("", !0)
          ]),
          h("p", Gi, A([E.value || "Catalog", P.value ? "Version " + P.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        h("div", Qi, [
          g.value.size ? (i(), j(s(We), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : b.value ? (i(), p("span", Zi, A(b.value), 1)) : I("", !0),
          (i(!0), p(R, null, W(o.value.actions.filter((u) => u.target === "product"), (u) => (i(), p(R, {
            key: u.tag
          }, [
            P.value && c.value.includes(u.tag) ? (i(), j(fe(u.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([P.value.product_id]),
              target: "product",
              onNavigate: s(It)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : I("", !0)
          ], 64))), 128)),
          P.value && r.value?.access.write ? (i(), p(R, { key: 2 }, [
            _(s(Je), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": P.value.status,
              options: s(se),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: V.value || L.value || g.value.size > 0,
              title: g.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": xe
            }, {
              value: M(({ value: u }) => [
                h("span", Xi, [
                  h("span", {
                    class: "pim-dot",
                    "data-status": u,
                    "aria-hidden": "true"
                  }, null, 8, en),
                  F(A(s(qe)(u)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            _(s(D), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: g.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: V.value || L.value || g.value.size > 0,
              onClick: ze
            }, {
              default: M(() => [
                _(s(B), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : I("", !0),
          r.value?.access.write ? (i(), j(s(D), {
            key: 3,
            type: "button",
            disabled: !g.value.size || V.value,
            class: "pim-discard",
            onClick: Ae,
            severity: "secondary",
            outlined: ""
          }, {
            default: M(() => [
              _(s(B), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              x[2] || (x[2] = F(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0),
          r.value?.access.write ? (i(), j(s(D), {
            key: 4,
            type: "button",
            disabled: !g.value.size || V.value || L.value || z.value.size > 0,
            class: "pim-primary",
            onClick: te
          }, {
            default: M(() => [...x[3] || (x[3] = [
              F("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ])
      ]),
      P.value && r.value && (s(ce) && X.value.length > 1 || ie.value.length) ? (i(), p("div", {
        key: 0,
        ref_key: "barEl",
        ref: le,
        class: he(["pim-toolbar", { "pim-sections": s(ce) }])
      }, [
        s(ce) && X.value.length > 1 ? (i(), j(s(ra), {
          key: 0,
          value: s(be),
          "onUpdate:value": x[1] || (x[1] = (u) => s(ye)(String(u)))
        }, {
          default: M(() => [
            _(s(aa), { pt: { tabList: { "aria-label": "Product sections" } } }, {
              default: M(() => [
                (i(!0), p(R, null, W(X.value, (u) => (i(), j(s(oa), {
                  key: u.aspect,
                  value: u.aspect
                }, {
                  default: M(() => [
                    F(A(s(G)(u.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : I("", !0),
        (i(!0), p(R, null, W(ie.value, (u) => (i(), p("label", {
          key: u.name,
          class: "row"
        }, [
          h("span", tn, A(s(G)(u.name)), 1),
          _(s(ia), {
            "model-value": f.value[u.name],
            options: u.members,
            "allow-empty": !1,
            "aria-label": u.name,
            "onUpdate:modelValue": (d) => Fe(u.name, d)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ], 2)) : I("", !0),
      N.value ? (i(), p("div", rn, A(N.value), 1)) : I("", !0),
      !P.value || !r.value ? (i(), p("div", an, "Loading…")) : (i(), p(R, { key: 3 }, [
        De.value.length ? (i(), p("div", on, [
          x[4] || (x[4] = F(" Belongs to ", -1)),
          (i(!0), p(R, null, W(De.value, (u, d) => (i(), p(R, {
            key: u.product_id
          }, [
            _(s(D), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: u.sku,
              onClick: (n) => s(_e)({ name: "product", id: e.catalogId, product: u.product_id })
            }, null, 8, ["label", "onClick"]),
            d < De.value.length - 1 ? (i(), p("span", nn, " › ")) : I("", !0)
          ], 64))), 128))
        ])) : I("", !0),
        h("div", {
          ref_key: "editorEl",
          ref: Pe,
          class: "pim-editor"
        }, [
          h("section", sn, [
            X.value.length === 0 ? (i(), j(tt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : I("", !0),
            (i(!0), p(R, null, W(X.value, (u) => (i(), p("section", {
              key: u.aspect,
              class: "pim-aspect",
              "data-aspect": u.aspect
            }, [
              h("header", cn, [
                h("h3", null, A(s(G)(u.aspect)), 1)
              ]),
              h("div", pn, [
                (i(!0), p(R, null, W(u.attributes, ([d, n]) => (i(), p("div", {
                  key: d,
                  class: he(["pim-f", ["pim-w-" + n.width, { dirty: g.value.has(K(d)), locked: ue(d), refused: $.value.has(K(d)) }]])
                }, [
                  h("div", dn, [
                    h("label", {
                      for: "f-" + n.id
                    }, [
                      F(A(s(G)(d)), 1),
                      Ee(d).length && r.value.access.write ? (i(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + Ee(d).join(", "),
                        "aria-label": "required for " + Ee(d).join(", ")
                      }, "*", 8, mn)) : I("", !0)
                    ], 8, un),
                    g.value.has(K(d)) ? (i(), p("span", vn, "edited")) : Ve(d, n) ? (i(), p("span", fn, A(Ve(d, n)), 1)) : I("", !0),
                    g.value.has(K(d)) ? (i(), j(s(D), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + s(G)(d),
                      title: "Revert",
                      disabled: V.value,
                      onClick: (l) => J(d),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: M(() => [
                        _(s(B), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : I("", !0)
                  ]),
                  _(Fi, {
                    "catalog-id": e.catalogId,
                    revision: v.value,
                    attribute: n,
                    "model-value": oe(d),
                    "editor-tag": Ie(n),
                    "link-tag": Ye(n),
                    disabled: V.value || L.value,
                    readonly: ue(d),
                    context: f.value,
                    "detail-tag": Ue(n),
                    label: s(G)(d),
                    problem: $.value.get(K(d)),
                    onValidity: (l) => ee(d, l),
                    "onUpdate:modelValue": (l) => $e(d, l)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, ln))), 128)),
            (i(!0), p(R, null, W(o.value.panels, (u) => (i(), p(R, {
              key: u.tag
            }, [
              c.value.includes(u.tag) ? (i(), p("section", hn, [
                (i(), j(fe(u.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": P.value.product_id,
                  family: P.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: s(It)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : I("", !0)
            ], 64))), 128))
          ]),
          h("aside", gn, [
            h("div", xn, [
              h("div", bn, [
                _(s(B), { icon: "tabler:history" }),
                x[5] || (x[5] = h("h3", null, "History", -1))
              ]),
              h("div", yn, [
                H.value ? (i(), p("div", kn, A(H.value), 1)) : k.value.length === 0 ? (i(), p("div", wn, "No changes recorded yet.")) : I("", !0),
                de.value ? (i(), p("div", Cn, "Names unavailable: " + A(de.value), 1)) : I("", !0),
                (i(!0), p(R, null, W(k.value, (u) => (i(), p("div", {
                  key: u.seq + ":" + u.n,
                  class: "pim-history-row"
                }, [
                  h("div", {
                    title: Be(u) + (u.ctx ? " · " + u.ctx : "")
                  }, [
                    F(A(Be(u)), 1),
                    u.ctx ? (i(), p("span", Sn, " · " + A(u.ctx), 1)) : I("", !0)
                  ], 8, _n),
                  h("div", $n, [
                    h("span", null, [
                      F(A(C.value[u.actor] ?? s(Ft)(u.actor, "Person")), 1),
                      u.source ? (i(), p(R, { key: 0 }, [
                        F(" via " + A(u.source), 1)
                      ], 64)) : I("", !0)
                    ]),
                    h("time", {
                      datetime: u.at
                    }, A(s(Er)(u.at)), 9, En)
                  ])
                ]))), 128))
              ])
            ]),
            h("div", Vn, [
              h("div", zn, [
                _(s(B), { icon: "tabler:circle-check" }),
                x[6] || (x[6] = h("h3", null, "Readiness", -1))
              ]),
              h("div", Tn, [
                P.value.is_item ? ke.value.length === 0 ? (i(), p("div", An, "No requirement sets.")) : I("", !0) : (i(), p("div", On, "Readiness is evaluated on items.")),
                (i(!0), p(R, null, W(ke.value, ([u, d]) => (i(), p("div", {
                  key: u,
                  class: "row"
                }, [
                  h("span", {
                    class: he(["pim-dot", d.length ? "bad" : "ok"])
                  }, null, 2),
                  h("span", null, A(s(G)(u)), 1),
                  h("span", In, A(d.length ? d.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                ke.value.some(([, u]) => u.length) ? (i(), p("ul", Pn, [
                  (i(!0), p(R, null, W(ke.value, ([u, d]) => (i(), p(R, { key: u }, [
                    (i(!0), p(R, null, W(d, (n, l) => (i(), p("li", {
                      key: u + l
                    }, A(wt(n)), 1))), 128))
                  ], 64))), 128))
                ])) : I("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), Nn = { class: "pim-page" }, Rn = /* @__PURE__ */ Se({
  __name: "PimApp",
  setup(e) {
    const t = Ya(), r = Ga();
    function a(v) {
      return String(v ?? "").replace(/^\/+|\/+$/g, "");
    }
    pe(() => t.value?.route, (v) => {
      const f = a(v);
      At.view = _r(f);
    }, { immediate: !0 });
    const o = eo((v) => {
      r("navigate", { route: v });
    });
    je(o);
    const c = U(() => At.view);
    return (v, f) => (i(), p("div", Nn, [
      c.value.name === "catalogs" ? (i(), j(bo, { key: 0 })) : c.value.name === "catalog" ? (i(), j(yi, {
        key: c.value.id,
        "catalog-id": c.value.id
      }, null, 8, ["catalog-id"])) : (i(), j(Ln, {
        key: c.value.id + c.value.product,
        "catalog-id": c.value.id,
        "product-id": c.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), jn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku.mono .p-button-label{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar.pim-sections{position:sticky;top:0;z-index:2;background:var(--p-content-background)}.pim-aspect{scroll-margin-top:56px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.pim-dialog-open>.p-dialog-content{overflow:visible}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:color-mix(in srgb,var(--p-danger-500) 62%,var(--p-text-color))}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:.3em}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;vertical-align:top;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:0}.pim-sort:is(:hover,:focus-visible) svg{opacity:.55}@media(hover:none){.pim-sort svg{opacity:.55}}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){:host{--pim-gutter: var(--kickside-system-surface-gutter, 16px)}.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}.p-togglebutton:not(:disabled){color:var(--p-text-color)}`, Mn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, Un = {
  wippy: Mn
};
class Or extends Za {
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
  return Or;
}
Yr(import.meta.url, Or);
export {
  ds as webComponent
};
