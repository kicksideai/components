import dr from "primevue/config";
import ur from "primevue/contextmenu";
import mr from "primevue/menu";
import vr from "primevue/portal";
import { renderSlot as Ze, createCommentVNode as I, h as fr, Teleport as hr, ref as k, inject as wt, onMounted as Me, onUnmounted as ze, watch as me, createApp as gr, reactive as br, defineComponent as xe, openBlock as n, createElementBlock as p, createElementVNode as f, createVNode as g, unref as l, toDisplayString as A, createTextVNode as F, createBlock as U, createSlots as xr, withCtx as j, normalizeClass as Re, computed as B, Fragment as R, renderList as J, withDirectives as yr, vShow as kr, resolveDynamicComponent as Ce, withModifiers as wr, resolveComponent as _r } from "vue";
import { addCollection as Cr, Icon as H } from "@iconify/vue";
import { config as zt, addIcons as Sr, on as qe, applyThemeMode as He, host as Jt, hostCss as $r, loadCss as Vr, api as it, loadByTagName as Er, define as zr } from "@wippy-fe/proxy";
import { getActivePinia as Or, createPinia as Ar, setActivePinia as Tr } from "pinia";
import be from "primevue/inputtext";
import D from "primevue/button";
import Ir from "primevue/drawer";
import Pr from "primevue/dialog";
import _e from "primevue/tag";
import mt from "primevue/checkbox";
import We from "primevue/select";
import Lr from "primevue/message";
import Rr from "primevue/tabs";
import Nr from "primevue/tablist";
import jr from "primevue/tab";
import Ur from "primevue/selectbutton";
import Mr from "primevue/autocomplete";
import Ot from "primevue/textarea";
import Fr from "primevue/toggleswitch";
const qr = "data-wippy-overlay-layer";
function Wt() {
  return typeof window < "u" && typeof window.document < "u";
}
function Kt() {
  return Wt() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function Br() {
  return Kt() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const Hr = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let Dr = 0;
const et = /* @__PURE__ */ new WeakMap();
function At(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function Jr(e, t) {
  if (!Hr.test(e.className))
    return;
  const r = e.style.cssText;
  At(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!et.has(e)) {
    const a = new MutationObserver(() => {
      const o = e.style;
      (o.top !== "auto" || o.left !== "auto" || o.margin !== "0px" || o.getPropertyPriority("top") !== "important" || o.getPropertyPriority("left") !== "important" || o.getPropertyPriority("margin") !== "important" || o.getPropertyPriority("min-width") !== "important" || o.maxWidth !== "stretch" || o.getPropertyPriority("max-width") !== "important") && At(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), et.set(e, a);
  }
}
function _t(e) {
  const t = et.get(e);
  t && (t.disconnect(), et.delete(e));
}
function Wr(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function vt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const tt = /* @__PURE__ */ new Set(), Ct = /* @__PURE__ */ new WeakMap();
let Tt = !1, ft = !1;
const It = ["w-theme-dark", "w-theme-light"], De = "data-wippy-theme-root", ht = /* @__PURE__ */ new WeakMap();
function Kr(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function Yr(e, t, r) {
  const a = [...Kr(t), r.host], o = () => {
    let h;
    for (const d of a) {
      if (It.some((v) => d.classList.contains(v))) {
        h = d;
        break;
      }
      if (d.hasAttribute(De))
        break;
    }
    for (const d of It)
      e.classList.toggle(d, !!(h && h.classList.contains(d)));
    h ? e.setAttribute(De, "") : e.removeAttribute(De);
  };
  o();
  const u = new MutationObserver(o);
  for (const h of a)
    u.observe(h, { attributes: !0, attributeFilter: ["class", De] });
  ht.set(e, u);
}
function Yt(e) {
  ht.get(e)?.disconnect(), ht.delete(e);
}
function Gr() {
  ft = !1;
  for (const e of tt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && _t(t);
      tt.delete(e), Ct.get(e)?.disconnect(), Yt(e);
      continue;
    }
    e.childElementCount > 0 && vt(e);
  }
}
function Pt() {
  ft || (ft = !0, requestAnimationFrame(Gr));
}
function Qr(e) {
  const t = document.createElement("div");
  t.setAttribute(qr, "");
  const r = Kt();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  vt(t);
  const a = new MutationObserver((o) => {
    const u = t.__wippyAnchorName;
    for (const h of o) {
      if (u)
        for (const d of Array.from(h.addedNodes))
          d instanceof HTMLElement && Jr(d, u);
      for (const d of Array.from(h.removedNodes))
        d instanceof HTMLElement && _t(d);
    }
    t.isConnected && t.childElementCount > 0 && vt(t);
  });
  return a.observe(t, { childList: !0 }), Ct.set(t, a), tt.add(t), Tt || (Tt = !0, window.addEventListener("scroll", Pt, { capture: !0, passive: !0 }), window.addEventListener("resize", Pt, { passive: !0 })), t;
}
function Lt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = Qr(e.hostRoot), Yr(e.layer, e.$el, e.hostRoot), Br())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++Dr}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Rt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && _t(t);
    tt.delete(e.layer), Ct.get(e.layer)?.disconnect(), Yt(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Nt = !1;
function Xr() {
  if (Nt)
    return;
  const e = mr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), o = !(this.target && r.includes(this.target));
      this.overlayVisible && a && o ? this.hide() : !this.popup && a && o && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Nt = !0);
}
let jt = !1;
function Zr() {
  if (jt)
    return;
  const e = ur;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), o = this.visible ? !(this.target && r.includes(this.target)) : !0;
      a && o && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, jt = !0);
}
let Ut = !1;
function ea() {
  if (Ut)
    return;
  Ut = !0;
  const e = vr;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    Wt() && (this.hostRoot = Wr(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Lt(this), this.$watch("inline", (t) => {
      t ? Rt(this) : Lt(this);
    })));
  }, e.render = function() {
    return this.inline ? Ze(this.$slots, "default", { key: 0 }) : this.mounted ? fr(hr, { key: 1, to: this.resolvedTarget || document.body }, [
      Ze(this.$slots, "default")
    ]) : I("", !0);
  }, e.unmounted = function() {
    Rt(this);
  };
}
const ta = {
  install: (e) => {
    Xr(), Zr(), ea(), e.use(dr, { theme: "none" });
  }
};
var gt = "data-wippy-visible";
function Mt(e) {
  const t = e.getAttribute(gt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var ra = Object.defineProperty, Gt = (e) => {
  throw TypeError(e);
}, aa = (e, t, r) => t in e ? ra(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Y = (e, t, r) => aa(e, typeof t != "symbol" ? t + "" : t, r), Qt = (e, t, r) => t.has(e) || Gt("Cannot " + r), oa = (e, t, r) => (Qt(e, t, "read from private field"), r ? r.call(e) : t.get(e)), ia = (e, t, r) => t.has(e) ? Gt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), na = (e, t, r, a) => (Qt(e, t, "write to private field"), t.set(e, r), r), sa = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], la = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Ft(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function ca(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [a, o] of Object.entries(r)) {
        if ((a === "@light" || a === "@dark") && o && typeof o == "object") {
          for (const [h, d] of Object.entries(o)) {
            const v = typeof d == "string" ? Ft(h) : null;
            v && t.add(v);
          }
          continue;
        }
        const u = typeof o == "string" ? Ft(a) : null;
        u && t.add(u);
      }
  return [...t].sort();
}
function pa(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${la} {
${t}
}`;
}
function da(e, t) {
  const r = pa(t);
  r && Xt(e, r, "@wippy-fe/css-variables-bridge");
}
function ua(e, t) {
  const a = (t ?? sa).map(async (o) => {
    const u = $r[o];
    if (!u)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${o}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Vr(u);
    } catch (h) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${o}" (${u}):`, h), null;
    }
  });
  return Promise.all(a).then((o) => {
    for (const u of o) {
      if (!u)
        continue;
      const h = document.createElement("style");
      h.textContent = u, h.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(h);
    }
  });
}
function ma(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function Xt(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const o = new CSSStyleSheet();
    o.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, o];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function va(e, t) {
  Xt(e, t, "@wippy-fe/custom-css");
}
function Zt(e) {
  return e.__wippyHost ?? null;
}
function fa(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function ha(e, t, r) {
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
function pt(e, t) {
  const r = {}, a = [];
  for (const [o, u] of Object.entries(t.properties)) {
    const h = e.getAttribute(o), d = fa(o);
    if (h === null) {
      u.default !== void 0 && (r[d] = u.default);
      continue;
    }
    const v = ha(o, h, u);
    v.error ? a.push(v.error) : r[d] = v.value;
  }
  return { props: r, errors: a };
}
var ga = class {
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
}, Ke, ba = class extends HTMLElement {
  constructor() {
    super(), Y(this, "_internals"), Y(this, "_contentObserver", null), Y(this, "_initialized", !1), Y(this, "_container", null), ia(this, Ke, null), Y(this, "_attachment", 0), Y(this, "_reactive", null), Y(this, "_lastProps", null), Y(this, "_lastErrors", []), Y(this, "_lastContent", null), Y(this, "_themeUnsub", null), Y(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Mt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, gt])];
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
    return Zt(this);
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
        const u = pt(this, e.propsSchema);
        e.validateProps && u.errors.push(...e.validateProps(u.props)), r = u.props, a = u.errors, this._lastProps = r, this._lastErrors = a;
      }
      const o = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = o), this._reactive = new ga(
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
      const t = this.constructor.wippyConfig, r = this._initialized, a = oa(this, Ke) ?? na(this, Ke, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let o;
      if (this._container)
        o = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && ma(a, t.inlineCss);
        try {
          const P = zt?.theming, V = ca(
            P?.global?.cssVariables,
            P?.children?.cssVariables
          );
          da(a, V);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const P = zt?.theming, V = [P?.global?.customCSS, P?.children?.customCSS].filter(Boolean).join(`
`);
            V && va(a, V);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && ua(a, t.hostCssKeys), o = document.createElement("div"), o.setAttribute("data-wippy-theme-root", "");
        const $ = t.containerClasses ?? [];
        $.length > 0 && o.classList.add(...$), a.appendChild(o), this._container = o, Sr(Cr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = qe("@theme", ($) => this._applyTheme($)));
      const { props: u, errors: h } = pt(this, t.propsSchema);
      t.validateProps && h.push(...t.validateProps(u));
      const d = u;
      this._lastProps = d, this._lastErrors = h;
      let v = null;
      if (t.contentTemplate && (v = this._extractContent(t.contentTemplate), this._lastContent = v, this._contentObserver = new MutationObserver(() => {
        const $ = this._extractContent(t.contentTemplate);
        this._lastContent = $, this._reactive?.notifyContent($), this.onContentChanged($);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(a, o, d, h, v, r), e !== this._attachment)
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
  _applyTheme(e = Jt.getThemeMode?.()) {
    He(e, this), this._container && He(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), He("auto", this), this._container && He("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === gt) {
      const d = this._hostVisible, v = Mt(this);
      if (v === d)
        return;
      this._hostVisible = v, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(v, d), this.onHostVisibilityChanged(v, d));
      return;
    }
    const a = this.constructor.wippyConfig, { props: o, errors: u } = pt(this, a.propsSchema);
    a.validateProps && u.push(...a.validateProps(o));
    const h = o;
    this._lastProps = h, this._lastErrors = u, this._reactive?.notifyProps(h, u), this.onPropsChanged(h, u);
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
Ke = /* @__PURE__ */ new WeakMap();
function xa(e) {
  return e.__wippyHostBus ?? null;
}
function ya(e) {
  return e.dataset.wippyPanelId ?? null;
}
var ka = Object.defineProperty, wa = (e, t, r) => t in e ? ka(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, ge = (e, t, r) => wa(e, typeof t != "symbol" ? t + "" : t, r);
function qt(e, t, r) {
  const a = e.createElement("div"), o = r ? t.failed : t.loading;
  a.dataset.lazyState = r ? "failed" : "loading", a.setAttribute("role", r ? "alert" : "status"), a.setAttribute("aria-label", o), a.style.cssText = "display:grid;place-items:center;text-align:center;";
  const u = t.surface === "page";
  if (a.style.cssText += u ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !u && t.iconOnly ? "⚠" : o, !u && t.iconOnly && (a.title = o);
  else {
    const h = e.createElement("style");
    h.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const d = e.createElement("span");
    d.dataset.wippySpinner = "", d.setAttribute("aria-hidden", "true"), d.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", d.style.fontSize = u ? "2rem" : "1em", a.append(h, d);
  }
  return a;
}
var er = /* @__PURE__ */ Symbol("wippy:emit"), tr = /* @__PURE__ */ Symbol("wippy:props"), _a = /* @__PURE__ */ Symbol("wippy:props_error"), Ca = /* @__PURE__ */ Symbol("wippy:content"), Sa = /* @__PURE__ */ Symbol("wippy:panel-id"), $a = /* @__PURE__ */ Symbol("wippy:layout-bus"), Va = /* @__PURE__ */ Symbol("wippy:host"), rr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Ea() {
  const e = wt(tr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function za() {
  const e = wt(er);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Oa() {
  const e = wt(rr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function nt(e) {
  const t = Oa();
  let r = !1, a = null, o = !1;
  function u() {
    if (a)
      return o = !0, a;
    let h;
    try {
      h = Promise.resolve(e());
    } catch (v) {
      h = Promise.reject(v);
    }
    const d = h.finally(() => {
      if (a === d && (a = null, r && o))
        return o = !1, u();
    });
    return a = d, d;
  }
  return Me(() => (r = !0, u())), ze(() => {
    r = !1, o = !1;
  }), me(t, (h, d) => {
    if (r && d === !1 && h === !0)
      return u();
  }), t;
}
var Je = /* @__PURE__ */ new WeakMap();
function Bt(e, t) {
  const r = Je.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return Je.set(e, a), a.catch(() => {
    Je.get(e) === a && Je.delete(e);
  }), a;
}
var Aa = class extends ba {
  constructor() {
    super(...arguments), ge(this, "_vueApp", null), ge(this, "_mountingApp", !1), ge(this, "_mountState", "idle"), ge(this, "_feedback", null), ge(this, "_propsRef", k({})), ge(this, "_errorsRef", k([])), ge(this, "_contentRef", k(null)), ge(this, "_hostVisibilityRef", k(null)), ge(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await Bt(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, a, o, u) {
    const h = this.constructor, d = h.vueConfig, v = new AbortController();
    this._bridgeAbort = v;
    const $ = () => !v.signal.aborted && this._bridgeAbort === v;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = o ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const V of a)
      if (this.emitEvent("invalid", { message: V }), !$())
        return;
    this.reactive.props.subscribe((V, E) => {
      this._propsRef.value = V, this._errorsRef.value = [...E];
      for (const S of E)
        this.emitEvent("invalid", { message: S });
    }, { signal: v.signal }), this.reactive.content && this.reactive.content.subscribe((V) => {
      this._contentRef.value = V;
    }, { signal: v.signal }), this.reactive.hostVisibility.subscribe((V) => {
      this._hostVisibilityRef.value = V;
    }, { signal: v.signal });
    const P = (V) => {
      if (!$())
        return;
      const E = Or(), S = gr(V.rootComponent);
      let N = !1, L = !1, _, w;
      this._mountingApp = !0;
      try {
        const T = Ar();
        if (V.piniaPlugins)
          for (const O of V.piniaPlugins)
            T.use(O);
        S.use(T);
        for (const O of V.plugins ?? [])
          S.use(O);
        if (S.provide(tr, this._propsRef), S.provide(_a, this._errorsRef), S.provide(er, this.emitEvent.bind(this)), S.provide(Ca, this._contentRef), S.provide(rr, this._hostVisibilityRef), S.provide(Sa, ya(this)), S.provide($a, xa(this)), S.provide(Va, Zt(this)), V.providers?.(S, this), !$())
          return;
        if (w = S.config.errorHandler, d.mountLifecycle && (S.config.errorHandler = (O, ne, q) => {
          L || (_ = O), L = !0, w?.(O, ne, q);
        }), S.mount(t), N = !0, L)
          throw _;
        $() && (this._vueApp = S);
      } finally {
        d.mountLifecycle && N && (S.config.errorHandler = w);
        try {
          N && (L || !$()) && S.unmount();
        } finally {
          Tr(E), this._mountingApp = !1;
        }
      }
      d.mountLifecycle && queueMicrotask(() => {
        $() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (d.rootComponent) {
      if (this._mountingApp && d.mountLifecycle) {
        queueMicrotask(() => {
          try {
            P(d);
          } catch (V) {
            $() && (this._mountState = "failed", this.emitEvent("error", { message: V instanceof Error ? V.message : String(V), error: V }));
          }
        });
        return;
      }
      try {
        P(d);
      } catch (V) {
        if ($())
          throw this._mountState = "failed", V;
      }
    } else if (d.lazyConfig) {
      const V = t.ownerDocument, E = d.lazyUi;
      E?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let S = !1, N, L;
      const _ = () => {
        clearTimeout(N), clearTimeout(L), this._feedback?.remove(), this._feedback = null;
      };
      v.signal.addEventListener("abort", _, { once: !0 });
      const w = () => {
        if (!$() || S)
          return;
        const q = E ? qt(V, E, !1) : V.createElement("wippy-loading");
        q.setAttribute("no-bg", ""), this._feedback = q, t.appendChild(q);
      }, T = (q) => {
        if (!$())
          return;
        S = !0, _(), this._mountState = "failed";
        const te = E?.failed ?? (q instanceof Error ? q.message : String(q)), se = E ? qt(V, E, !0) : V.createElement("wippy-error");
        E || (se.setAttribute("title", "Failed to load"), se.setAttribute("message", te)), this._feedback = se, t.appendChild(se), this.emitEvent("error", E ? { message: te, error: q } : { message: te });
      }, O = E?.delay ?? (E?.surface === "compact" ? 200 : 0);
      O > 0 ? N = setTimeout(w, O) : w(), E && (L = setTimeout(() => T(new Error("The component did not load in time.")), E.timeout ?? 3e4)), (d.mountLifecycle ? Bt(h, d.lazyConfig) : d.lazyConfig()).then((q) => {
        !$() || S || (S = !0, _(), P(q));
      }, (q) => {
        S || T(q);
      }).catch(T);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Fe extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function Ye(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function ar(e, t, r) {
  return new Fe({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: Ye(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function or(e, t) {
  if (e instanceof Fe) return e;
  if (Ye(e) && Ye(e.response) && Ye(e.response.data)) {
    const { data: r, status: a } = e.response;
    return ar(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new Fe({ kind: "UNAVAILABLE" }, t);
}
async function ir(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw or(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? ar(r, t) : new Fe({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const nr = "/api/v1/pim/catalogs", Le = /* @__PURE__ */ new Map();
function Ee(e, t, r) {
  return ir(() => it.get(e, { params: r }), t);
}
function Ht(e, t, r) {
  return ir(() => it.post(e, t), r);
}
function we(e) {
  return `${nr}/${encodeURIComponent(e)}`;
}
let Dt;
function Ta() {
  const e = Dt ?? it.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return Dt = e, e;
}
const G = {
  administration: Ta,
  catalogSummary: (e) => Ee(`${we(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ee(nr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ee(`${we(e)}/schema`, "schema"),
  schemaOptions: (e) => Ee(`${we(e)}/schema/options`, "schema options"),
  query: (e, t) => Ht(`${we(e)}/query`, t, "query"),
  product: (e, t, r) => Ee(`${we(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => Ht(`${we(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let o = Le.get(a);
    return o || (o = Ee(`${we(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Le.set(a, o), o.catch(() => {
      Le.get(a) === o && Le.delete(a);
    })), o;
  },
  invalidateTerms: (e) => {
    for (const t of Le.keys()) JSON.parse(t)[0] === e && Le.delete(t);
  },
  history: (e, t) => Ee(`${we(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await it.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw or(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Fe({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, bt = br({ view: { name: "catalogs" } }), Ge = [];
function Ia(e) {
  const t = { navigate: e };
  return Ge.push(t), () => {
    const r = Ge.indexOf(t);
    r >= 0 && Ge.splice(r, 1);
  };
}
function Pa(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function sr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function Se(e) {
  bt.view = e, Ge.at(-1)?.navigate(Pa(e));
}
function xt(e) {
  const t = e.detail?.route;
  typeof t == "string" && Se(sr(t));
}
function yt(e, t = "overview") {
  Jt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function lr() {
  const e = k(!1);
  return G.administration().then((t) => {
    e.value = t;
  }), e;
}
const La = { class: "kx-empty" }, Ra = { class: "kx-empty-ico" }, Na = { class: "kx-empty-title" }, ja = {
  key: 0,
  class: "kx-empty-sub"
}, rt = /* @__PURE__ */ xe({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, r) => (n(), p("div", La, [
      f("div", Ra, [
        g(l(H), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      f("div", Na, A(e.title), 1),
      e.hint || t.$slots.hint ? (n(), p("p", ja, [
        Ze(t.$slots, "hint", {}, () => [
          F(A(e.hint), 1)
        ])
      ])) : I("", !0),
      e.cta ? (n(), U(l(D), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, xr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: j(({ class: a }) => [
            g(l(H), {
              icon: e.ctaIcon,
              class: Re(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : I("", !0)
    ]));
  }
});
function Be() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const Ua = { class: "kx-head" }, Ma = { class: "kx-head-icon" }, Fa = { class: "kx-head-actions" }, qa = { class: "muted small" }, Ba = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Ha = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Da = {
  key: 3,
  class: "pim-entity-grid"
}, Ja = { class: "pim-card-heading" }, Wa = { class: "pim-card-icon" }, Ka = ["title"], Ya = ["title"], Ga = ["title"], Qa = {
  key: 4,
  class: "pim-more"
}, Xa = /* @__PURE__ */ xe({
  __name: "Catalogs",
  setup(e) {
    const t = lr(), r = k(""), a = k([]), o = k({}), u = k(!0), h = k(""), d = k(), v = Be(), $ = B(() => a.value.filter((L) => L.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function P(L, _, w = _ + "s") {
      return `${L} ${L === 1 ? _ : w}`;
    }
    function V(L) {
      const _ = o.value[L.catalog_id];
      if (_ && "error" in _) return "Counts unavailable: " + _.error;
      const w = L.product_count ?? _?.products;
      return [
        w === void 0 ? "" : P(w, "product"),
        _ ? P(_.attributes, "field") : "",
        _ ? P(_.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function E(L) {
      try {
        const [_, w] = await Promise.all([
          G.schema(L.catalog_id),
          L.product_count === void 0 ? G.query(L.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [L.catalog_id, { attributes: Object.keys(_.attributes).length, families: Object.keys(_.families).filter((T) => T !== "generic").length, products: L.product_count ?? w?.total }];
      } catch (_) {
        return [L.catalog_id, { error: _ instanceof Error ? _.message : "the catalog could not be read" }];
      }
    }
    async function S(L) {
      const _ = v();
      u.value = !0, h.value = "";
      try {
        const w = await G.listCatalogs(L), T = await Promise.all(w.catalogs.map(E));
        if (!_()) return;
        a.value = L == null ? w.catalogs : [...a.value, ...w.catalogs], d.value = w.after, o.value = { ...L == null ? {} : o.value, ...Object.fromEntries(T) };
      } catch (w) {
        _() && (h.value = w instanceof Error ? w.message : "Could not load catalogs.");
      } finally {
        _() && (u.value = !1);
      }
    }
    const N = qe("component.meta.changed", () => {
      S();
    });
    return nt(S), ze(() => {
      N(), v();
    }), (L, _) => (n(), p(R, null, [
      f("header", Ua, [
        f("div", Ma, [
          g(l(H), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        _[3] || (_[3] = f("div", { class: "kx-head-text" }, [
          f("h1", { class: "kx-title" }, "Products"),
          f("p", { class: "kx-head-sub" }, "Browse each catalog's products and edit their values.")
        ], -1)),
        f("div", Fa, [
          f("span", qa, A(P(a.value.length, "catalog")), 1),
          g(l(be), {
            modelValue: r.value,
            "onUpdate:modelValue": _[0] || (_[0] = (w) => r.value = w),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      u.value && !a.value.length ? (n(), p("div", Ba, "Loading…")) : h.value ? (n(), p("div", Ha, [
        F(A(h.value) + " ", 1),
        g(l(D), {
          type: "button",
          onClick: _[1] || (_[1] = (w) => S()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            _[4] || (_[4] = F(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (n(), U(rt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (n(), p("div", Da, [
        (n(!0), p(R, null, J($.value, (w) => (n(), p("article", {
          key: w.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          g(l(D), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (w.title || "Untitled catalog"),
            onClick: (T) => l(Se)({ name: "catalog", id: w.catalog_id })
          }, {
            default: j(() => [
              f("span", Ja, [
                f("span", Wa, [
                  g(l(H), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                f("span", {
                  class: "kx-card-name pim-one-line",
                  title: w.title
                }, A(w.title || "Untitled catalog"), 9, Ka)
              ]),
              f("span", {
                class: "pim-card-desc pim-one-line",
                title: w.description
              }, A(w.description || "No description"), 9, Ya),
              f("span", {
                class: "pim-card-meta pim-one-line",
                title: V(w)
              }, A(V(w) || "Counting…"), 9, Ga)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          w.access.admin && l(t) ? (n(), U(l(D), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (w.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (T) => l(yt)(w.catalog_id)
          }, {
            default: j(() => [
              g(l(H), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : I("", !0)
        ]))), 128)),
        $.value.length ? I("", !0) : (n(), U(rt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      d.value != null ? (n(), p("div", Qa, [
        g(l(D), {
          type: "button",
          disabled: u.value,
          onClick: _[2] || (_[2] = (w) => S(d.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            _[5] || (_[5] = F(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : I("", !0)
    ], 64));
  }
}), St = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function Za(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const a = r.indexOf(".");
    a > 0 && t.add(r.slice(0, a));
  }
  return t;
}
function eo(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function cr(e) {
  const t = Za(e), r = e.plugins.filter((o) => o.active && !o.problem).flatMap((o) => o.placements ?? []).filter((o) => e.access[o.access] === !0).filter((o) => !o.aspects?.length || o.aspects.some((u) => t.has(u))).sort(eo), a = St();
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
          const u = a.links[o.kind] ??= {};
          u[o.target] ??= o.tag;
        }
        break;
    }
  return a;
}
function to(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const dt = /* @__PURE__ */ new Map();
function Ne(e) {
  let t = dt.get(e);
  return t || (t = Promise.resolve().then(() => Er(e)).then(() => !0, () => (dt.delete(e), !1)), dt.set(e, t)), t;
}
const ro = { class: "pim-stack tight" }, ao = ["schema", "config"], oo = {
  key: 1,
  class: "muted small",
  role: "status"
}, io = /* @__PURE__ */ xe({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, o = k("pending");
    async function u() {
      o.value = "pending", o.value = await Ne("wc-schema-form") ? "ready" : "failed";
    }
    Me(u);
    function h(d) {
      const v = d.detail;
      v && typeof v == "object" && !Array.isArray(v) && a("update:modelValue", v);
    }
    return (d, v) => (n(), p("div", ro, [
      o.value === "ready" ? (n(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: h
      }, null, 40, ao)) : o.value === "pending" ? (n(), p("span", oo, "Filters are loading.")) : (n(), U(l(Lr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: j(() => [
          v[2] || (v[2] = F("Filters could not be loaded. ", -1)),
          g(l(D), {
            type: "button",
            onClick: u,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: j(() => [...v[1] || (v[1] = [
              F("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      g(l(D), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: v[0] || (v[0] = ($) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: j(() => [
          g(l(H), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          v[3] || (v[3] = F(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function no(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function $t(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function at(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, o = t.padStart(a + 1, "0");
  return r + o.slice(0, o.length - a) + "." + o.slice(o.length - a);
}
function X(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
function Vt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function ot(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function so(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, a = Object.keys(t);
  return typeof r == "string" && a.includes(r) ? [r, ...a.filter((o) => o !== r)] : a;
}
function lo(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function co(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((a) => t.includes(a))).map((r) => r.id);
}
function ut(e) {
  return e.type.endsWith(":date");
}
function Qe(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function kt(e, t) {
  if (e == null) return "";
  const r = (a) => {
    if (a == null) return "";
    if (typeof a == "object" && "ref" in a) {
      const o = a;
      if (o.ref[0] === "term") {
        const u = Vt(o), h = o.ref[1].slice(0, o.ref[1].indexOf(":")), d = t?.[h]?.find((v) => v.code === u);
        return d ? Xe(d) : u;
      }
      return "Linked " + X(o.ref[0]).toLocaleLowerCase();
    }
    if (typeof a == "object" && "v" in a) {
      const o = a;
      return at(o.v) + " " + o.u;
    }
    return typeof a == "object" && "m" in a ? at(a) : typeof a == "boolean" ? a ? "Yes" : "No" : typeof a == "object" ? JSON.stringify(a) : $t(String(a), "Linked record");
  };
  return Array.isArray(e) ? e.map(r).join(", ") : r(e);
}
function Xe(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function po(e, t, r) {
  const a = kt(t), o = kt(r);
  return !o && a ? `${e} cleared (was ${a})` : a ? `${e}: ${a} → ${o}` : `${e} set to ${o}`;
}
const uo = { class: "kx-head" }, mo = { class: "kx-head-icon" }, vo = { class: "kx-head-text" }, fo = ["title"], ho = ["title"], go = { class: "kx-head-actions" }, bo = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, xo = { class: "pim-toolbar-end" }, yo = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, ko = { class: "small muted" }, wo = {
  key: 0,
  class: "pim-selection"
}, _o = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Co = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, So = {
  key: 3,
  class: "pim-table"
}, $o = {
  key: 4,
  class: "pim-table"
}, Vo = { class: "pim-grid" }, Eo = {
  key: 0,
  class: "pim-select-col"
}, zo = {
  key: 0,
  class: "pim-select-col"
}, Oo = ["title"], Ao = ["title"], To = { class: "num muted" }, Io = { class: "pim-table-foot" }, Po = { class: "row" }, Lo = { class: "pim-stack tight" }, Ro = { class: "pim-stack tight" }, No = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, jo = { class: "pim-dialog-actions" }, Uo = /* @__PURE__ */ xe({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = lr();
    function a(s, i, c = i + "s") {
      return s + " " + (s === 1 ? i : c);
    }
    const o = B(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((s) => s !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), u = k([]), h = k(), d = k(!0), v = k(""), $ = k(""), P = k(""), V = k(""), E = k(!1), S = k(!1), N = k(""), L = k(""), _ = k(!1), w = k([]), T = k(), O = k(), ne = k(0), q = k([]), te = k([]), se = k([]), M = k({}), ve = Be(), Oe = B(() => u.value.map((s) => s.product_id)), le = B(() => t.slots.actions.filter((s) => s.target === "selection")), pe = B(() => se.value.filter((s) => t.schema.declaration.scopes?.includes(s.id)));
    function Ae(s) {
      return { type: "object", properties: Object.fromEntries(Object.entries(s.filters).flatMap(([i, c]) => c.ops.map((C) => [i + "." + C, {
        title: X(i) + " " + C,
        ...C === "in" ? { type: "array", items: { type: c.type === "integer" ? "integer" : "string" } } : { type: c.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function fe() {
      return pe.value.flatMap((s) => {
        const i = {};
        for (const [c, C] of Object.entries(M.value[s.id] ?? {})) {
          if (C === void 0 || C === "") continue;
          const [K, ee] = c.split("."), ce = s.filters[K];
          if (!ce || !ce.ops.includes(ee)) throw new Error("Unsupported scope filter: " + c);
          const Ve = ee === "in" ? C : [C];
          if (!Array.isArray(Ve) || !Ve.length || Ve.some((Pe) => ce.type === "integer" ? !Number.isSafeInteger(Pe) : typeof Pe != "string")) throw new Error("Invalid scope filter: " + c);
          (i[K] ??= {})[ee] = C;
        }
        return Object.keys(i).length ? [{ id: s.id, where: i }] : [];
      });
    }
    function de(s, i) {
      M.value = { ...M.value, [s]: i }, oe();
    }
    function oe() {
      T.value = void 0, O.value = void 0, q.value = [], Q();
    }
    function re() {
      T.value = O.value, q.value = [], Q();
    }
    function ae(s, i) {
      q.value = i ? [...q.value, s] : q.value.filter((c) => c !== s);
    }
    const Te = B(() => Object.keys(t.schema.families).filter((s) => s !== "generic").sort()), je = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], $e = `pim.columns.${t.catalogId}`, ye = B(() => Object.keys(t.schema.attributes).sort()), Ie = B(() => {
      const s = /* @__PURE__ */ new Map();
      for (const i of ye.value) {
        const c = i.slice(0, i.indexOf("."));
        s.set(c, [...s.get(c) ?? [], i]);
      }
      return [...s.entries()].map(([i, c]) => ({ aspect: i, codes: c }));
    });
    function Ue() {
      return ye.value.filter((s) => t.schema.attributes[s].index !== "none").slice(0, 4);
    }
    function he() {
      try {
        const s = localStorage.getItem($e), i = s ? JSON.parse(s) : null;
        return Array.isArray(i) ? i.filter((c) => typeof c == "string" && c in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const Z = k(he() ?? Ue()), ue = k(!1), ie = k({});
    function x(s, i) {
      const c = Z.value.filter((C) => C !== s);
      i && c.push(s), Z.value = ye.value.filter((C) => c.includes(C)).slice(0, 12);
      try {
        localStorage.setItem($e, JSON.stringify(Z.value));
      } catch {
      }
      oe();
    }
    const y = B(() => Object.fromEntries(t.schema.dimensions.map((s) => [s.name, s.members[0]])));
    function W(s, i) {
      return kt(s.values?.[i], ie.value);
    }
    async function z() {
      const s = /* @__PURE__ */ new Set();
      for (const c of Z.value) {
        const C = t.schema.attributes[c]?.vocabulary;
        C && s.add(C);
      }
      const i = await Promise.all([...s].filter((c) => !ie.value[c]).map(async (c) => [c, (await G.termsPage(t.catalogId, c)).terms]));
      i.length && (ie.value = { ...ie.value, ...Object.fromEntries(i) });
    }
    async function Q() {
      const s = ve();
      d.value = !0, v.value = "";
      try {
        const i = { limit: 100, count: !0, columns: Z.value, context: y.value, ...T.value == null ? {} : { after: T.value } };
        $.value.trim() && (i.text = $.value.trim()), P.value && (i.family = P.value), V.value && (i.status = V.value);
        const c = fe();
        c.length && (i.scopes = c);
        const [C] = await Promise.all([G.query(t.catalogId, i), z()]);
        if (!s()) return;
        u.value = C.items, O.value = C.after, ne.value++, h.value = C.total;
      } catch (i) {
        s() && (v.value = i instanceof Error ? i.message : "Could not load products.");
      } finally {
        s() && (d.value = !1);
      }
    }
    async function ke() {
      const s = N.value.trim();
      if (s) {
        _.value = !0, v.value = "";
        try {
          const c = (await G.apply(t.catalogId, [{ product: { sku: s }, create: L.value ? { family: L.value } : {} }])).outcomes[0];
          if (!c || c.outcome !== "created") throw new Error(c?.findings?.[0]?.message || `product ${c?.outcome ?? "not created"}`);
          S.value = !1, N.value = "", Se({ name: "product", id: t.catalogId, product: c.product_id });
        } catch (i) {
          v.value = i instanceof Error ? i.message : "Could not create the product.";
        } finally {
          _.value = !1;
        }
      }
    }
    async function st() {
      const s = await Promise.all(t.slots.columns.map(async (i) => await Ne(i.tag) ? i.tag : null));
      w.value = s.filter((i) => i !== null), te.value = (await Promise.all(le.value.map(async (i) => await Ne(i.tag) ? i.tag : null))).filter((i) => i !== null);
    }
    let m;
    me($, () => {
      ve(), clearTimeout(m), m = setTimeout(oe, 250);
    }), me([P, V], oe), me(() => t.schema.schema_generation, oe), me(() => t.schema.access.write, (s) => {
      s || (S.value = !1);
    }), Me(async () => {
      try {
        se.value = (await G.schemaOptions(t.catalogId)).scopes;
      } catch (s) {
        v.value = s instanceof Error ? s.message : "Could not load scope filters.";
      }
      st();
    });
    const b = qe(`component.${t.catalogId}`, () => {
      G.invalidateTerms(t.catalogId), ie.value = {}, Q();
    });
    return nt(Q), ze(() => {
      b(), clearTimeout(m), ve();
    }), (s, i) => (n(), p(R, null, [
      f("header", uo, [
        g(l(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: i[0] || (i[0] = (c) => l(Se)({ name: "catalogs" }))
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", mo, [
          g(l(H), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", vo, [
          f("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, A(e.title || "Untitled catalog"), 9, fo),
          f("p", {
            class: "kx-head-sub",
            title: o.value
          }, A(o.value), 9, ho)
        ]),
        f("div", go, [
          g(l(be), {
            modelValue: $.value,
            "onUpdate:modelValue": i[1] || (i[1] = (c) => $.value = c),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          Ze(s.$slots, "default"),
          e.schema.access.write ? (n(), U(l(D), {
            key: 0,
            type: "button",
            onClick: i[2] || (i[2] = (c) => S.value = !0)
          }, {
            default: j(() => [
              g(l(H), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              i[14] || (i[14] = F(" New product", -1))
            ]),
            _: 1
          })) : I("", !0)
        ])
      ]),
      f("div", bo, [
        g(l(We), {
          modelValue: P.value,
          "onUpdate:modelValue": i[3] || (i[3] = (c) => P.value = c),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...Te.value.map((c) => ({ value: c, label: l(X)(c) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        g(l(We), {
          modelValue: V.value,
          "onUpdate:modelValue": i[4] || (i[4] = (c) => V.value = c),
          "aria-label": "Status",
          placeholder: "Any status",
          options: je,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        g(l(D), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ue.value,
          onClick: i[5] || (i[5] = (c) => ue.value = !ue.value)
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            i[15] || (i[15] = F(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        pe.value.length ? (n(), U(l(D), {
          key: 0,
          type: "button",
          "aria-expanded": E.value,
          "aria-controls": "scope-filters",
          onClick: i[6] || (i[6] = (c) => E.value = !E.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            i[16] || (i[16] = F(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        f("span", xo, [
          e.schema.access.admin && l(r) ? (n(), p(R, { key: 0 }, [
            g(l(D), {
              severity: "secondary",
              text: "",
              onClick: i[7] || (i[7] = (c) => l(yt)(e.catalogId))
            }, {
              default: j(() => [
                g(l(H), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                i[17] || (i[17] = F(" Settings", -1))
              ]),
              _: 1
            }),
            g(l(D), {
              severity: "secondary",
              text: "",
              onClick: i[8] || (i[8] = (c) => l(yt)(e.catalogId, "form-layout"))
            }, {
              default: j(() => [
                g(l(H), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                i[18] || (i[18] = F(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : I("", !0)
        ])
      ]),
      g(l(Ir), {
        visible: ue.value,
        "onUpdate:visible": i[9] || (i[9] = (c) => ue.value = c),
        header: "Columns",
        position: "right"
      }, {
        default: j(() => [
          (n(!0), p(R, null, J(Ie.value, (c) => (n(), p("section", {
            key: c.aspect,
            class: "pim-column-group"
          }, [
            f("h3", null, A(l(X)(c.aspect)), 1),
            (n(!0), p(R, null, J(c.codes, (C) => (n(), p("label", {
              key: C,
              class: "pim-column-option"
            }, [
              g(l(mt), {
                binary: "",
                "model-value": Z.value.includes(C),
                "onUpdate:modelValue": (K) => x(C, K)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              F(" " + A(l(X)(C)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      yr(f("div", yo, [
        (n(!0), p(R, null, J(pe.value, (c) => (n(), p("section", {
          key: c.id,
          class: "pim-table pim-scope-filters"
        }, [
          f("h2", ko, A(l($t)(c.title, "Scope")) + " filters", 1),
          g(io, {
            schema: Ae(c),
            "model-value": M.value[c.id] ?? {},
            "onUpdate:modelValue": (C) => de(c.id, C)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [kr, E.value]
      ]),
      q.value.length ? (n(), p("div", wo, [
        f("span", null, A(q.value.length) + " selected", 1),
        (n(!0), p(R, null, J(le.value.filter((c) => te.value.includes(c.tag)), (c) => (n(), U(Ce(c.tag), {
          key: c.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(q.value.filter((C) => Oe.value.includes(C))),
          target: "selection",
          onDone: Q
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : I("", !0),
      v.value && !S.value ? (n(), p("div", _o, A(v.value), 1)) : I("", !0),
      d.value ? (n(), p("div", Co, "Loading…")) : u.value.length === 0 ? (n(), p("div", So, [
        g(rt, {
          icon: "tabler:package-off",
          title: "No products match",
          hint: e.schema.access.write ? "Change the filters or create a product." : "Change the filters to see more products."
        }, null, 8, ["hint"])
      ])) : (n(), p("div", $o, [
        f("table", Vo, [
          f("thead", null, [
            f("tr", null, [
              le.value.length ? (n(), p("th", Eo, [...i[19] || (i[19] = [
                f("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : I("", !0),
              i[20] || (i[20] = f("th", null, "SKU", -1)),
              (n(!0), p(R, null, J(Z.value, (c) => (n(), p("th", { key: c }, A(l(X)(c)), 1))), 128)),
              i[21] || (i[21] = f("th", null, "Family", -1)),
              i[22] || (i[22] = f("th", null, "Status", -1)),
              i[23] || (i[23] = f("th", { class: "num" }, "Version", -1)),
              (n(!0), p(R, null, J(e.slots.columns, (c) => (n(), p("th", {
                key: c.tag
              }, A(c.title), 1))), 128))
            ])
          ]),
          f("tbody", null, [
            (n(!0), p(R, null, J(u.value, (c) => (n(), p("tr", {
              key: c.product_id
            }, [
              le.value.length ? (n(), p("td", zo, [
                g(l(mt), {
                  "aria-label": "Select " + c.sku,
                  "model-value": q.value.includes(c.product_id),
                  "onUpdate:modelValue": (C) => ae(c.product_id, C),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : I("", !0),
              f("td", null, [
                g(l(D), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: c.sku,
                  title: c.sku,
                  onClick: (C) => l(Se)({ name: "product", id: e.catalogId, product: c.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (n(!0), p(R, null, J(Z.value, (C) => (n(), p("td", {
                key: C,
                class: Re({ muted: !W(c, C) }),
                title: W(c, C)
              }, A(W(c, C) || "—"), 11, Oo))), 128)),
              f("td", {
                title: l(X)(c.family)
              }, A(l(X)(c.family)), 9, Ao),
              f("td", null, [
                g(l(_e), {
                  class: "kx-tag-sm",
                  severity: c.status === "active" ? "success" : c.status === "draft" ? "warn" : "secondary"
                }, {
                  default: j(() => [
                    F(A(c.status), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              f("td", To, "v" + A(c.version), 1),
              (n(!0), p(R, null, J(e.slots.columns, (C) => (n(), p("td", {
                key: C.tag
              }, [
                w.value.includes(C.tag) ? (n(), U(Ce(C.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(Oe.value),
                  "product-id": c.product_id,
                  revision: ne.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : I("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        f("div", Io, [
          f("span", null, A(h.value === void 0 ? u.value.length + " on this page" : a(h.value, "product") + " · " + u.value.length + " on this page"), 1),
          f("span", Po, [
            g(l(D), {
              type: "button",
              disabled: d.value || T.value === void 0,
              onClick: oe,
              severity: "secondary",
              text: "",
              size: "small"
            }, {
              default: j(() => [
                g(l(H), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                i[24] || (i[24] = F(" First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            g(l(D), {
              type: "button",
              disabled: d.value || O.value == null,
              onClick: re,
              severity: "secondary",
              text: "",
              size: "small"
            }, {
              default: j(() => [
                i[25] || (i[25] = F("Next page ", -1)),
                g(l(H), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      g(l(Pr), {
        visible: S.value,
        modal: "",
        draggable: !1,
        closable: !_.value,
        "close-on-escape": !_.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": i[13] || (i[13] = (c) => S.value = c)
      }, {
        default: j(() => [
          f("form", {
            class: "pim-stack",
            onSubmit: wr(ke, ["prevent"])
          }, [
            f("label", Lo, [
              i[26] || (i[26] = f("span", { class: "small muted" }, "SKU", -1)),
              g(l(be), {
                modelValue: N.value,
                "onUpdate:modelValue": i[10] || (i[10] = (c) => N.value = c),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            f("label", Ro, [
              i[27] || (i[27] = f("span", { class: "small muted" }, "Family", -1)),
              g(l(We), {
                modelValue: L.value,
                "onUpdate:modelValue": i[11] || (i[11] = (c) => L.value = c),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...Te.value.map((c) => ({ value: c, label: l(X)(c) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            v.value ? (n(), p("div", No, A(v.value), 1)) : I("", !0),
            f("div", jo, [
              g(l(D), {
                type: "button",
                disabled: _.value,
                onClick: i[12] || (i[12] = (c) => S.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: j(() => [...i[28] || (i[28] = [
                  F("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              g(l(D), {
                type: "submit",
                disabled: _.value || !N.value.trim()
              }, {
                default: j(() => [...i[29] || (i[29] = [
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
}), Mo = { class: "kx-head" }, Fo = { class: "kx-head-icon" }, qo = { class: "kx-head-text" }, Bo = { class: "kx-title" }, Ho = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Do = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Jo = /* @__PURE__ */ xe({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = k(null), a = k(St()), o = k(""), u = k(""), h = k([]), d = Be(), v = B(() => a.value.actions.filter((E) => E.target === "catalog"));
    async function $(E) {
      const S = await Promise.all(v.value.map(async (N) => await Ne(N.tag) ? N.tag : null));
      E() && (h.value = S.filter((N) => N !== null));
    }
    async function P() {
      const E = d();
      u.value = "";
      try {
        const [S, N] = await Promise.all([G.schema(t.catalogId), G.catalogSummary(t.catalogId)]);
        if (!E()) return;
        r.value = S, a.value = cr(S), o.value = N.title || "Untitled catalog", $(E);
      } catch (S) {
        E() && (u.value = S instanceof Error ? S.message : "Could not load the catalog.");
      }
    }
    const V = qe(`component.${t.catalogId}`, () => {
      P();
    });
    return nt(P), ze(() => {
      V(), d();
    }), (E, S) => r.value ? (n(), U(Uo, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: o.value
    }, {
      default: j(() => [
        (n(!0), p(R, null, J(v.value, (N) => (n(), p(R, {
          key: N.tag
        }, [
          h.value.includes(N.tag) ? (n(), U(Ce(N.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: P,
            onNavigate: l(xt)
          }, null, 40, ["catalog-id", "onNavigate"])) : I("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (n(), p(R, { key: 1 }, [
      f("header", Mo, [
        g(l(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: S[0] || (S[0] = (N) => l(Se)({ name: "catalogs" }))
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", Fo, [
          g(l(H), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", qo, [
          f("h1", Bo, A(o.value || "Catalog"), 1),
          S[1] || (S[1] = f("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      u.value ? (n(), p("div", Ho, [
        F(A(u.value) + " ", 1),
        g(l(D), {
          type: "button",
          onClick: P,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            S[2] || (S[2] = F(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (n(), p("div", Do, "Loading…"))
    ], 64));
  }
}), Wo = { class: "pim-stack" }, Ko = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Yo = {
  key: 1,
  class: "pim-chips"
}, Go = {
  class: "pim-choices",
  role: "group",
  "aria-label": "Terms"
}, Qo = {
  key: 2,
  class: "muted small"
}, Xo = { class: "row" }, Zo = /* @__PURE__ */ xe({
  __name: "TermPicker",
  props: {
    catalogId: {},
    attribute: {},
    modelValue: {},
    disabled: { type: Boolean },
    revision: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, o = k([]), u = k(), h = k(), d = k(""), v = k(""), $ = k(!1), P = Be(), V = B(() => r.attribute.cardinality !== "one"), E = B(() => Qe(r.attribute, r.modelValue).map((_) => typeof _ == "string" ? _ : Vt(_))), S = B(() => o.value.filter((_) => !_.retired && (Xe(_) + " " + _.code).toLocaleLowerCase().includes(d.value.toLocaleLowerCase())));
    function N(_, w) {
      const T = E.value.filter((O) => O !== _);
      w && T.push(_), a("update:modelValue", V.value ? T : w ? _ : void 0);
    }
    async function L(_) {
      const w = P();
      v.value = "", $.value = !0;
      try {
        const T = await G.termsPage(r.catalogId, r.attribute.vocabulary, _);
        if (!w()) return;
        o.value = T.terms, u.value = T.next, h.value = _, d.value = "";
      } catch (T) {
        w() && (v.value = T instanceof Error ? T.message : "Could not load terms.");
      } finally {
        w() && ($.value = !1);
      }
    }
    return me(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      L(h.value);
    }, { immediate: !0 }), ze(() => {
      P();
    }), (_, w) => (n(), p("div", Wo, [
      v.value ? (n(), p("div", Ko, A(v.value), 1)) : I("", !0),
      E.value.length ? (n(), p("div", Yo, [
        (n(!0), p(R, null, J(E.value, (T) => (n(), U(l(D), {
          key: T,
          type: "button",
          disabled: e.disabled,
          "aria-label": "Remove " + T,
          onClick: (O) => N(T, !1),
          class: "kx-tag-sm",
          severity: "secondary",
          outlined: ""
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:x",
              "aria-hidden": "true"
            }),
            F(" " + A(o.value.find((O) => O.code === T) ? l(Xe)(o.value.find((O) => O.code === T)) : T), 1)
          ]),
          _: 2
        }, 1032, ["disabled", "aria-label", "onClick"]))), 128))
      ])) : I("", !0),
      g(l(be), {
        modelValue: d.value,
        "onUpdate:modelValue": w[0] || (w[0] = (T) => d.value = T),
        type: "search",
        placeholder: "Search terms on this page",
        disabled: $.value || e.disabled,
        "aria-label": "Search terms on this page"
      }, null, 8, ["modelValue", "disabled"]),
      f("div", Go, [
        (n(!0), p(R, null, J(S.value, (T) => (n(), p("label", {
          key: T.code,
          class: Re(["row", { on: E.value.includes(T.code) }])
        }, [
          g(l(mt), {
            name: "terms-" + e.attribute.id,
            "model-value": E.value.includes(T.code),
            disabled: e.disabled || $.value,
            "onUpdate:modelValue": (O) => N(T.code, O),
            binary: ""
          }, null, 8, ["name", "model-value", "disabled", "onUpdate:modelValue"]),
          F(A(l(Xe)(T)), 1)
        ], 2))), 128))
      ]),
      !S.value.length && !$.value && !v.value ? (n(), p("span", Qo, "No terms on this page.")) : I("", !0),
      f("div", Xo, [
        g(l(D), {
          type: "button",
          disabled: $.value || !h.value,
          onClick: w[1] || (w[1] = (T) => L()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:chevrons-left",
              "aria-hidden": "true"
            }),
            w[3] || (w[3] = F(" First terms", -1))
          ]),
          _: 1
        }, 8, ["disabled"]),
        g(l(D), {
          type: "button",
          disabled: $.value || !u.value,
          onClick: w[2] || (w[2] = (T) => L(u.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:chevron-right",
              "aria-hidden": "true"
            }),
            w[4] || (w[4] = F(" Next terms", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]));
  }
});
function ei(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((a) => [a, r[a] ?? "*"])));
}
function ti(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const ri = {
  key: 0,
  class: "pim-stack"
}, ai = {
  key: 2,
  class: "row"
}, oi = {
  key: 4,
  class: "pim-quantity"
}, ii = {
  key: 7,
  class: "pim-picker"
}, ni = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, si = {
  key: 1,
  class: "pim-chips"
}, li = ["inert"], ci = {
  key: 0,
  class: "pim-chips"
}, pi = ["value"], di = {
  key: 2,
  class: "muted small"
}, ui = {
  key: 14,
  class: "kx-err inline",
  role: "alert"
}, mi = /* @__PURE__ */ xe({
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
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: t }) {
    const r = e, a = t, o = k(!1);
    Me(async () => {
      ot(r.attribute) === "component" && (o.value = await Ne("wc-component-picker"));
    });
    function u(x) {
      const W = x.detail?.thread_id;
      if (!W) {
        M($.value ? re.value : void 0);
        return;
      }
      const z = { ref: ["component", W] };
      M($.value ? [...re.value.filter((Q) => Q.ref[1] !== W), z] : z);
    }
    const h = B(() => r.attribute), d = B(() => ot(h.value)), v = B(() => Qe(h.value, r.modelValue).map((x) => typeof x == "string" ? x : Vt(x))), $ = B(() => h.value.cardinality !== "one"), P = B(() => r.inputId ?? "f-" + h.value.id), V = B(() => Array.isArray(r.modelValue) ? r.modelValue : []), E = k([]);
    let S = 0, N = null;
    me(() => r.modelValue, () => {
      E.value = N?.length === V.value.length ? N : V.value.map((x, y) => E.value[y] ?? S++), N = null;
    }, { immediate: !0 });
    function L(x, y) {
      const W = [...V.value];
      W[x] = y, M(W);
    }
    function _() {
      const x = h.value.form === "record" ? {} : h.value.form === "bool" ? !1 : h.value.form === "int" || h.value.form === "dec" ? 0 : "";
      N = [...E.value, S++], M([...V.value, x]);
    }
    const w = /* @__PURE__ */ new Set();
    function T(x, y) {
      y ? w.delete(x) : w.add(x), a("validity", w.size === 0);
    }
    function O(x) {
      w.delete(E.value[x]), a("validity", w.size === 0), N = E.value.filter((y, W) => W !== x), M(V.value.filter((y, W) => W !== x));
    }
    const ne = k(""), q = k("");
    let te = "";
    me(() => r.modelValue, (x) => {
      const y = JSON.stringify(x ?? {}, null, 1);
      y !== te && (te = y, ne.value = y, q.value = "", h.value.form === "record" && !$.value && a("validity", !0));
    }, { immediate: !0 });
    function se(x) {
      ne.value = x;
      try {
        const y = ti(x);
        te = JSON.stringify(y, null, 1), q.value = "", a("validity", !0), M(y);
      } catch (y) {
        q.value = y instanceof Error ? y.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function M(x) {
      a("update:modelValue", x);
    }
    const ve = B(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Oe = B(() => {
      const x = r.modelValue;
      return x == null ? "" : typeof x == "string" || typeof x == "number" ? String(x) : at(x);
    }), le = B(() => so(h.value)), pe = B(() => {
      const x = r.modelValue;
      if (x && typeof x == "object" && "v" in x) {
        const y = x;
        return { amount: at(y.v), unit: y.u };
      }
      if (typeof x == "string") {
        const [y, W] = x.split(/\s+/);
        return { amount: y ?? "", unit: W ?? le.value[0] ?? "" };
      }
      return { amount: "", unit: le.value[0] ?? "" };
    });
    function Ae(x, y) {
      M(x.trim() === "" ? void 0 : `${x.trim()} ${y}`);
    }
    const fe = k(""), de = k([]), oe = k(""), re = B(() => Qe(h.value, r.modelValue).filter((x) => !!x && typeof x == "object" && "ref" in x)), ae = k({});
    async function Te() {
      const x = typeof fe.value == "string" ? fe.value.trim() : "";
      if (!x) {
        de.value = [];
        return;
      }
      try {
        de.value = (await G.query(r.catalogId, { text: x, limit: 8 })).items;
      } catch (y) {
        oe.value = y instanceof Error ? y.message : "Could not search products.";
      }
    }
    function je(x) {
      ae.value[x.product_id] = x.sku;
      const y = { ref: ["product", x.product_id] };
      M($.value ? [...re.value.filter((W) => W.ref[1] !== x.product_id), y] : y), fe.value = "", de.value = [];
    }
    function $e(x) {
      const y = re.value.filter((W) => W.ref[1] !== x);
      M($.value ? y : void 0);
    }
    async function ye() {
      for (const x of re.value)
        if (!ae.value[x.ref[1]])
          try {
            ae.value[x.ref[1]] = (await G.product(r.catalogId, { id: x.ref[1] })).product.sku;
          } catch {
            ae.value[x.ref[1]] = x.ref[1];
          }
    }
    Me(ye), me(re, ye);
    function Ie(x) {
      const y = x.split(",").map((z) => z.trim()).filter(Boolean);
      if (!y.length) return M(void 0);
      const W = y.map((z) => ({ ref: [d.value, z] }));
      M($.value ? W : W[0]);
    }
    const Ue = B(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, ut(h.value) ? 10 : 16) : "");
    function he(x) {
      if (!x) return M(void 0);
      M(ut(h.value) ? x : x + ":00Z");
    }
    const Z = B(() => JSON.stringify(r.modelValue ?? null)), ue = B(() => JSON.stringify(r.attribute.config ?? {}));
    function ie(x) {
      const y = x.detail;
      M(y && typeof y == "object" && "value" in y ? y.value : y);
    }
    return (x, y) => {
      const W = _r("FieldControl", !0);
      return n(), p(R, null, [
        $.value && e.attribute.form !== "ref" && !e.editorTag ? (n(), p("div", ri, [
          (n(!0), p(R, null, J(V.value, (z, Q) => (n(), p("div", {
            key: E.value[Q],
            class: "row"
          }, [
            g(W, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": P.value + "-" + Q,
              revision: e.revision,
              "model-value": z,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (ke) => L(Q, ke),
              onValidity: (ke) => T(E.value[Q], ke)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            g(l(D), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (Q + 1),
              onClick: (ke) => O(Q),
              severity: "secondary",
              outlined: ""
            }, {
              default: j(() => [
                g(l(H), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                y[11] || (y[11] = F(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          g(l(D), {
            type: "button",
            disabled: e.disabled,
            onClick: _,
            severity: "secondary",
            outlined: ""
          }, {
            default: j(() => [
              g(l(H), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              y[12] || (y[12] = F(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (n(), U(Ce(e.editorTag), {
          key: 1,
          "catalog-id": e.catalogId,
          value: Z.value,
          config: ue.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: ie
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "readonly"])) : e.attribute.form === "bool" ? (n(), p("label", ai, [
          g(l(Fr), {
            "input-id": P.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": y[0] || (y[0] = (z) => M(z))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          f("span", null, A(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (n(), U(l(be), {
          key: 3,
          id: P.value,
          type: "text",
          inputmode: "decimal",
          value: Oe.value,
          disabled: e.disabled,
          onInput: y[1] || (y[1] = (z) => M(z.target.value === "" ? void 0 : z.target.value))
        }, null, 8, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (n(), p("div", oi, [
          g(l(be), {
            id: P.value,
            type: "text",
            inputmode: "decimal",
            value: pe.value.amount,
            disabled: e.disabled,
            onInput: y[2] || (y[2] = (z) => Ae(z.target.value, pe.value.unit))
          }, null, 8, ["id", "value", "disabled"]),
          g(l(We), {
            "model-value": pe.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": y[3] || (y[3] = (z) => Ae(pe.value.amount, z)),
            class: "unit",
            options: [...le.value.map((z) => ({ value: z, label: String(z) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "options"])
        ])) : e.attribute.form === "time" ? (n(), U(l(be), {
          key: 5,
          id: P.value,
          type: l(ut)(e.attribute) ? "date" : "datetime-local",
          value: Ue.value,
          disabled: e.disabled,
          onInput: y[4] || (y[4] = (z) => he(z.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && d.value === "term" ? (n(), U(Zo, {
          key: 6,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "onUpdate:modelValue": M
        }, null, 8, ["catalog-id", "attribute", "model-value", "disabled", "revision"])) : e.attribute.form === "ref" && d.value === "product" ? (n(), p("div", ii, [
          oe.value ? (n(), p("div", ni, A(oe.value), 1)) : I("", !0),
          re.value.length ? (n(), p("div", si, [
            (n(!0), p(R, null, J(re.value, (z) => (n(), U(l(_e), {
              key: z.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: j(() => [
                F(A(ae.value[z.ref[1]] ?? "…"), 1),
                e.disabled ? I("", !0) : (n(), U(l(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ae.value[z.ref[1]] ?? z.ref[1]),
                  onClick: (Q) => $e(z.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    g(l(H), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          !e.disabled && ($.value || !re.value.length) ? (n(), U(l(Mr), {
            key: 2,
            "input-id": P.value,
            modelValue: fe.value,
            "onUpdate:modelValue": y[5] || (y[5] = (z) => fe.value = z),
            suggestions: de.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Te,
            onItemSelect: y[6] || (y[6] = (z) => je(z.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : I("", !0)
        ])) : e.attribute.form === "ref" && d.value === "component" && !e.linkTag ? (n(), p("div", {
          key: 8,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          $.value ? (n(), p("div", ci, [
            (n(!0), p(R, null, J(re.value, (z) => (n(), U(l(_e), {
              key: z.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: j(() => [
                y[13] || (y[13] = F("Linked component", -1)),
                e.disabled ? I("", !0) : (n(), U(l(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (Q) => $e(z.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: j(() => [
                    g(l(H), {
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
          o.value ? (n(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: $.value ? "" : re.value[0]?.ref[1] ?? "" }),
            onChange: u
          }, null, 40, pi)) : (n(), p("span", di, "Component picker is loading."))
        ], 8, li)) : e.attribute.form === "ref" && e.linkTag ? (n(), U(Ce(e.linkTag), {
          key: 9,
          "catalog-id": e.catalogId,
          kind: d.value,
          value: Z.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: ie
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "readonly"])) : e.attribute.form === "ref" ? (n(), U(l(be), {
          key: 10,
          id: P.value,
          value: v.value.join(", "),
          disabled: e.disabled,
          placeholder: d.value + " id",
          onInput: y[7] || (y[7] = (z) => Ie(z.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (n(), U(l(Ot), {
          key: 11,
          id: P.value,
          rows: "3",
          value: ne.value,
          "aria-invalid": !!q.value,
          disabled: e.disabled,
          onInput: y[8] || (y[8] = (z) => se(z.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "aria-invalid", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && ve.value.length > 80 ? (n(), U(l(Ot), {
          key: 12,
          id: P.value,
          rows: "3",
          value: ve.value,
          disabled: e.disabled,
          onInput: y[9] || (y[9] = (z) => M(z.target.value))
        }, null, 8, ["id", "value", "disabled"])) : (n(), U(l(be), {
          key: 13,
          id: P.value,
          class: Re({ mono: e.attribute.type.endsWith(":identifier") }),
          type: "text",
          value: ve.value,
          disabled: e.disabled,
          onInput: y[10] || (y[10] = (z) => M(z.target.value))
        }, null, 8, ["id", "class", "value", "disabled"])),
        q.value ? (n(), p("span", ui, A(q.value), 1)) : I("", !0),
        e.attribute.form === "ref" && e.detailTag ? (n(!0), p(R, { key: 15 }, J(l(Qe)(e.attribute, e.modelValue), (z) => (n(), U(Ce(e.detailTag), {
          key: z.ref[1],
          "catalog-id": e.catalogId,
          kind: d.value,
          target: z.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : I("", !0)
      ], 64);
    };
  }
}), vi = { class: "kx-head" }, fi = { class: "kx-head-icon" }, hi = { class: "kx-head-text" }, gi = { class: "pim-title-line" }, bi = ["title"], xi = { class: "mono" }, yi = { class: "kx-head-sub" }, ki = { class: "kx-head-actions" }, wi = {
  key: 1,
  class: "muted small",
  role: "status"
}, _i = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Ci = { class: "small muted" }, Si = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, $i = {
  key: 2,
  class: "kx-loading"
}, Vi = {
  key: 0,
  class: "pim-lineage small muted"
}, Ei = { key: 0 }, zi = { class: "form pim-product-form" }, Oi = ["data-aspect"], Ai = { class: "pim-aspect-head" }, Ti = { class: "pim-fields" }, Ii = { class: "pim-f-label" }, Pi = ["for"], Li = ["title", "aria-label"], Ri = {
  key: 0,
  class: "pim-f-note on"
}, Ni = {
  key: 1,
  class: "pim-f-note"
}, ji = {
  key: 0,
  class: "pim-extension-panel"
}, Ui = { class: "pim-stack" }, Mi = { class: "pim-table" }, Fi = { class: "pim-group-head" }, qi = { class: "pim-card-body pad pim-stack history" }, Bi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Hi = {
  key: 1,
  class: "muted small"
}, Di = {
  key: 2,
  class: "muted small",
  role: "status"
}, Ji = {
  key: 0,
  class: "muted small"
}, Wi = { class: "muted small" }, Ki = { key: 0 }, Yi = { class: "pim-table" }, Gi = { class: "pim-group-head" }, Qi = { class: "pim-card-body pad pim-stack" }, Xi = {
  key: 0,
  class: "muted small"
}, Zi = {
  key: 1,
  class: "muted small"
}, en = { class: "muted small" }, tn = {
  key: 2,
  class: "small muted pim-findings"
}, rn = /* @__PURE__ */ xe({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = k(null), a = k(null), o = k(St()), u = k([]), h = k(0), d = k({}), v = k(/* @__PURE__ */ new Map()), $ = k(""), P = k(!1), V = k(!1), E = k(""), S = k(""), N = k(""), L = k(null), _ = Be(), w = k(/* @__PURE__ */ new Set());
    function T(m, b) {
      b ? w.value.delete(M(m)) : w.value.add(M(m));
    }
    const O = B(() => a.value?.product), ne = B(() => {
      const m = a.value?.values["core.name"]?.value;
      return typeof m == "string" && m.trim() ? m : O.value?.sku || "Untitled product";
    }), q = B(() => r.value && O.value ? r.value.families[O.value.family] : void 0), te = B(() => {
      if (!r.value || !O.value || !q.value) return [];
      const m = O.value.level, b = q.value.owner, s = /* @__PURE__ */ new Map();
      for (const [K, ee] of Object.entries(r.value.attributes)) {
        if (b[K] !== m) continue;
        const ce = K.split(".")[0];
        s.has(ce) || s.set(ce, []), s.get(ce).push([K, ee]);
      }
      const i = /* @__PURE__ */ new Map();
      for (const K of r.value.declaration.aspects ?? []) {
        i.set(K.namespace, i.size);
        for (const ee of K.attributes ?? []) i.set(K.namespace + "." + ee.code, i.size);
      }
      const c = (K) => i.get(K) ?? Number.MAX_SAFE_INTEGER, C = (K, ee) => c(K) - c(ee) || K.localeCompare(ee);
      return [...s.entries()].sort(([K], [ee]) => C(K, ee)).map(([K, ee]) => ({ aspect: K, attributes: ee.sort(([ce], [Ve]) => C(ce, Ve)) }));
    }), se = B(() => r.value?.dimensions ?? []);
    function M(m) {
      return ei(m, r.value?.attributes[m]?.scope ?? [], d.value);
    }
    function ve(m) {
      const b = v.value.get(M(m));
      return b ? b.clear ? void 0 : b.value : a.value?.values[m]?.value;
    }
    function Oe(m) {
      const b = a.value?.values[m];
      return !b || v.value.has(M(m)) ? "" : b.state === "inherited" ? "inherited" : b.state === "fallback" ? "falls back" : b.state === "default" ? "default" : b.state === "cleared" ? "intentionally empty" : b.source ? "from " + b.source : "";
    }
    function le(m) {
      const b = a.value?.values[m];
      return !r.value?.access.write || !!b && b.state === "inherited";
    }
    function pe(m, b) {
      v.value.size || (L.value = O.value?.version ?? null), b === void 0 || b === "" ? v.value.set(M(m), { clear: !0 }) : v.value.set(M(m), { value: b }), v.value = new Map(v.value);
    }
    function Ae(m) {
      v.value.delete(M(m)), v.value = new Map(v.value), w.value.delete(M(m)), v.value.size || (L.value = null);
    }
    function fe() {
      v.value = /* @__PURE__ */ new Map(), w.value.clear(), L.value = null, ae();
    }
    function de(m) {
      if (!r.value) return [];
      const b = lo(q.value, m), s = co(r.value, b);
      return s.length ? s : b;
    }
    function oe(m, b) {
      const s = [], i = Oe(m);
      return i && s.push(i), b.cardinality !== "one" && s.push(b.cardinality === "set" ? "several" : "in order"), b.scope.length && s.push("per " + b.scope.join(" and ")), s.join(" · ");
    }
    async function re() {
      if (!(!O.value || !r.value || w.value.size)) {
        P.value = !0, $.value = "", E.value = "";
        try {
          const m = [], b = [];
          for (const [C, K] of v.value) {
            const [ee, ce] = C.split("|"), Ve = r.value.attributes[ee], Pe = { attr: ee }, Et = JSON.parse(ce), lt = {};
            for (const ct of Ve.scope) Et[ct] && (lt[ct] = Et[ct]);
            Object.keys(lt).length && (Pe.ctx = lt), K.clear ? b.push(Pe) : m.push({ ...Pe, value: K.value });
          }
          const s = { product: { id: O.value.product_id }, expect_version: L.value ?? O.value.version };
          m.length && (s.set = m), b.length && (s.clear = b);
          const c = (await G.apply(t.catalogId, [s])).outcomes[0];
          if (c?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!c || c.outcome !== "updated" && c.outcome !== "unchanged")
            throw new Error(c?.findings?.map((C) => C.message ?? C.code).join("; ") || c?.outcome || "not saved");
          v.value = /* @__PURE__ */ new Map(), L.value = null, E.value = c.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${c.version}`, setTimeout(() => {
            v.value.size === 0 && (E.value = "");
          }, 4e3), await ae();
        } catch (m) {
          $.value = m instanceof Error ? m.message : "Could not save.";
        } finally {
          P.value = !1;
        }
      }
    }
    async function ae() {
      const m = _();
      V.value = !0;
      const b = { ...d.value };
      $.value = "";
      try {
        const s = await G.schema(t.catalogId);
        if (!m()) return;
        for (const C of s.dimensions) b[C.name] || (b[C.name] = C.members[0]);
        const i = await G.product(t.catalogId, { id: t.productId }, Object.keys(b).length ? b : void 0);
        if (!m()) return;
        d.value = b, r.value = s, a.value = i, o.value = cr(s), Q(), y(), N.value || (N.value = (await G.catalogSummary(t.catalogId)).title), !S.value && te.value.length && (S.value = te.value[0].aspect);
        const c = await Promise.all(to(o.value).map(async (C) => await Ne(C) ? C : null));
        if (!m()) return;
        u.value = c.filter((C) => C !== null);
      } catch (s) {
        if (!m()) return;
        $.value = s instanceof Error ? s.message : "Could not load the product.";
      } finally {
        m() && (V.value = !1);
      }
    }
    function Te(m) {
      const b = o.value.editors[m.type];
      return b && u.value.includes(b) ? b : void 0;
    }
    function je(m) {
      const b = o.value.links[ot(m)]?.picker;
      return b && u.value.includes(b) ? b : void 0;
    }
    function $e(m) {
      const b = o.value.links[ot(m)]?.detail;
      return b && u.value.includes(b) ? b : void 0;
    }
    function ye(m, b) {
      d.value = { ...d.value, [m]: b }, ae();
    }
    const Ie = k(null);
    function Ue(m) {
      S.value = m, Ie.value?.querySelector(`[data-aspect="${m}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const he = B(() => Object.entries(a.value?.readiness ?? {})), Z = k([]), ue = k({}), ie = k(""), x = k("");
    async function y() {
      ie.value = "", x.value = "";
      try {
        Z.value = (await G.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (m) {
        ie.value = m instanceof Error ? m.message : "Could not load history.";
        return;
      }
      try {
        ue.value = await G.principalLabels(Z.value.map((m) => m.actor));
      } catch (m) {
        x.value = m instanceof Error ? m.message : "Could not load names.";
      }
    }
    function W(m) {
      if (m.kind === "value" || m.attribute)
        return po(m.attribute ? X(m.attribute) : "value", m.before, m.after);
      switch (m.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(m.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status ${String(m.before ?? "")} → ${String(m.after ?? "")}`;
        case "moved":
          return "Moved under another parent";
        default:
          return X(m.kind);
      }
    }
    const z = k([]);
    async function Q() {
      const m = [];
      let b = O.value?.parent_id;
      for (; b; )
        try {
          const s = await G.product(t.catalogId, { id: b });
          m.unshift({ product_id: s.product.product_id, sku: s.product.sku }), b = s.product.parent_id;
        } catch {
          break;
        }
      z.value = m;
    }
    function ke(m) {
      const b = m.context ? ` for ${m.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", s = m.attribute ? X(m.attribute) : "";
      return m.code === "missing" ? `${s} is missing${b}` : m.code === "not_authored" ? `${s} needs its own value${b}, not a fallback` : m.code === "check_unavailable" ? "A check could not run" : m.message ?? `${m.code ?? "finding"} ${s}${b}`;
    }
    const st = qe(`component.${t.catalogId}`, () => {
      G.invalidateTerms(t.catalogId), h.value++, v.value.size === 0 && ae();
    });
    return nt(ae), ze(() => {
      st(), _();
    }), (m, b) => (n(), p(R, null, [
      f("header", vi, [
        g(l(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (N.value || "catalog"),
          onClick: b[0] || (b[0] = (s) => l(Se)({ name: "catalog", id: e.catalogId }))
        }, {
          default: j(() => [
            g(l(H), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        f("div", fi, [
          g(l(H), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        f("div", hi, [
          f("div", gi, [
            f("h1", {
              class: "kx-title pim-one-line",
              title: ne.value
            }, A(ne.value), 9, bi),
            O.value ? (n(), p(R, { key: 0 }, [
              f("code", xi, A(O.value.sku), 1),
              g(l(_e), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: l(X)(O.value.family)
              }, null, 8, ["value"]),
              g(l(_e), {
                class: "kx-tag-sm",
                severity: O.value.status === "active" ? "success" : O.value.status === "draft" ? "warn" : "secondary",
                value: O.value.status
              }, null, 8, ["severity", "value"])
            ], 64)) : I("", !0)
          ]),
          f("p", yi, A([N.value || "Catalog", O.value ? "Version " + O.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        f("div", ki, [
          v.value.size ? (n(), U(l(_e), {
            key: 0,
            severity: "warn",
            value: "Unsaved changes"
          })) : E.value ? (n(), p("span", wi, A(E.value), 1)) : I("", !0),
          (n(!0), p(R, null, J(o.value.actions.filter((s) => s.target === "product"), (s) => (n(), p(R, {
            key: s.tag
          }, [
            O.value && u.value.includes(s.tag) ? (n(), U(Ce(s.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([O.value.product_id]),
              target: "product",
              onNavigate: l(xt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : I("", !0)
          ], 64))), 128)),
          r.value?.access.write ? (n(), U(l(D), {
            key: 2,
            type: "button",
            disabled: !v.value.size || P.value,
            onClick: fe,
            severity: "secondary",
            outlined: ""
          }, {
            default: j(() => [
              g(l(H), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              b[2] || (b[2] = F(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0),
          r.value?.access.write ? (n(), U(l(D), {
            key: 3,
            type: "button",
            disabled: !v.value.size || P.value || V.value || w.value.size > 0,
            onClick: re
          }, {
            default: j(() => [...b[3] || (b[3] = [
              F("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ])
      ]),
      O.value && r.value ? (n(), p("div", _i, [
        g(l(Rr), {
          value: S.value,
          "onUpdate:value": b[1] || (b[1] = (s) => Ue(String(s)))
        }, {
          default: j(() => [
            g(l(Nr), null, {
              default: j(() => [
                (n(!0), p(R, null, J(te.value, (s) => (n(), U(l(jr), {
                  key: s.aspect,
                  value: s.aspect
                }, {
                  default: j(() => [
                    F(A(l(X)(s.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (n(!0), p(R, null, J(se.value, (s) => (n(), p("label", {
          key: s.name,
          class: "row"
        }, [
          f("span", Ci, A(l(X)(s.name)), 1),
          g(l(Ur), {
            "model-value": d.value[s.name],
            options: s.members,
            "allow-empty": !1,
            "aria-label": s.name,
            "onUpdate:modelValue": (i) => ye(s.name, i)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : I("", !0),
      $.value ? (n(), p("div", Si, A($.value), 1)) : I("", !0),
      !O.value || !r.value ? (n(), p("div", $i, "Loading…")) : (n(), p(R, { key: 3 }, [
        z.value.length ? (n(), p("div", Vi, [
          b[4] || (b[4] = F(" Belongs to ", -1)),
          (n(!0), p(R, null, J(z.value, (s, i) => (n(), p(R, {
            key: s.product_id
          }, [
            g(l(D), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: s.sku,
              onClick: (c) => l(Se)({ name: "product", id: e.catalogId, product: s.product_id })
            }, null, 8, ["label", "onClick"]),
            i < z.value.length - 1 ? (n(), p("span", Ei, " › ")) : I("", !0)
          ], 64))), 128))
        ])) : I("", !0),
        f("div", {
          ref_key: "editorEl",
          ref: Ie,
          class: "pim-editor"
        }, [
          f("section", zi, [
            te.value.length === 0 ? (n(), U(rt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : I("", !0),
            (n(!0), p(R, null, J(te.value, (s) => (n(), p("section", {
              key: s.aspect,
              class: "pim-aspect",
              "data-aspect": s.aspect
            }, [
              f("header", Ai, [
                f("h3", null, A(l(X)(s.aspect)), 1)
              ]),
              f("div", Ti, [
                (n(!0), p(R, null, J(s.attributes, ([i, c]) => (n(), p("div", {
                  key: i,
                  class: Re(["pim-f", ["pim-w-" + c.width, { dirty: v.value.has(M(i)), locked: le(i) }]])
                }, [
                  f("div", Ii, [
                    f("label", {
                      for: "f-" + c.id
                    }, [
                      F(A(l(X)(i)), 1),
                      de(i).length ? (n(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + de(i).join(", "),
                        "aria-label": "required for " + de(i).join(", ")
                      }, "*", 8, Li)) : I("", !0)
                    ], 8, Pi),
                    v.value.has(M(i)) ? (n(), p("span", Ri, "edited")) : oe(i, c) ? (n(), p("span", Ni, A(oe(i, c)), 1)) : I("", !0),
                    v.value.has(M(i)) ? (n(), U(l(D), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + l(X)(i),
                      title: "Revert",
                      disabled: P.value,
                      onClick: (C) => Ae(i),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: j(() => [
                        g(l(H), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : I("", !0)
                  ]),
                  g(mi, {
                    "catalog-id": e.catalogId,
                    revision: h.value,
                    attribute: c,
                    "model-value": ve(i),
                    "editor-tag": Te(c),
                    "link-tag": je(c),
                    disabled: P.value || V.value || le(i),
                    context: d.value,
                    "detail-tag": $e(c),
                    onValidity: (C) => T(i, C),
                    "onUpdate:modelValue": (C) => pe(i, C)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "context", "detail-tag", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Oi))), 128)),
            (n(!0), p(R, null, J(o.value.panels, (s) => (n(), p(R, {
              key: s.tag
            }, [
              u.value.includes(s.tag) ? (n(), p("section", ji, [
                (n(), U(Ce(s.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": O.value.product_id,
                  family: O.value.family,
                  onNavigate: l(xt)
                }, null, 40, ["catalog-id", "product-id", "family", "onNavigate"]))
              ])) : I("", !0)
            ], 64))), 128))
          ]),
          f("aside", Ui, [
            f("div", Mi, [
              f("div", Fi, [
                g(l(H), { icon: "tabler:history" }),
                b[5] || (b[5] = f("h3", null, "History", -1)),
                g(l(_e), {
                  severity: "secondary",
                  value: String(Z.value.length)
                }, null, 8, ["value"])
              ]),
              f("div", qi, [
                ie.value ? (n(), p("div", Bi, A(ie.value), 1)) : Z.value.length === 0 ? (n(), p("div", Hi, "No changes recorded yet.")) : I("", !0),
                x.value ? (n(), p("div", Di, "Names unavailable: " + A(x.value), 1)) : I("", !0),
                (n(!0), p(R, null, J(Z.value, (s) => (n(), p("div", {
                  key: s.seq + ":" + s.n,
                  class: "pim-history-row"
                }, [
                  f("div", null, [
                    F(A(W(s)), 1),
                    s.ctx ? (n(), p("span", Ji, " · " + A(s.ctx), 1)) : I("", !0)
                  ]),
                  f("div", Wi, [
                    F(A(ue.value[s.actor] ?? l($t)(s.actor, "Person")), 1),
                    s.source ? (n(), p("span", Ki, " via " + A(s.source), 1)) : I("", !0),
                    F(" · " + A(l(no)(s.at)), 1)
                  ])
                ]))), 128))
              ])
            ]),
            f("div", Yi, [
              f("div", Gi, [
                g(l(H), { icon: "tabler:circle-check" }),
                b[6] || (b[6] = f("h3", null, "Readiness", -1)),
                g(l(_e), {
                  severity: "secondary",
                  value: String(he.value.length)
                }, null, 8, ["value"])
              ]),
              f("div", Qi, [
                O.value.is_item ? he.value.length === 0 ? (n(), p("div", Zi, "No requirement sets.")) : I("", !0) : (n(), p("div", Xi, "Readiness is evaluated on items.")),
                (n(!0), p(R, null, J(he.value, ([s, i]) => (n(), p("div", {
                  key: s,
                  class: "row"
                }, [
                  f("span", {
                    class: Re(["pim-dot", i.length ? "bad" : "ok"])
                  }, null, 2),
                  f("span", null, A(s), 1),
                  f("span", en, A(i.length ? i.length + " to fix" : "ready"), 1)
                ]))), 128)),
                he.value.some(([, s]) => s.length) ? (n(), p("ul", tn, [
                  (n(!0), p(R, null, J(he.value, ([s, i]) => (n(), p(R, { key: s }, [
                    (n(!0), p(R, null, J(i, (c, C) => (n(), p("li", {
                      key: s + C
                    }, A(ke(c)), 1))), 128))
                  ], 64))), 128))
                ])) : I("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), an = { class: "pim-page" }, on = /* @__PURE__ */ xe({
  __name: "PimApp",
  setup(e) {
    const t = Ea(), r = za();
    function a(h) {
      return String(h ?? "").replace(/^\/+|\/+$/g, "");
    }
    me(() => t.value?.route, (h) => {
      const d = a(h);
      bt.view = sr(d);
    }, { immediate: !0 });
    const o = Ia((h) => {
      r("navigate", { route: h });
    });
    ze(o);
    const u = B(() => bt.view);
    return (h, d) => (n(), p("div", an, [
      u.value.name === "catalogs" ? (n(), U(Xa, { key: 0 })) : u.value.name === "catalog" ? (n(), U(Jo, {
        key: u.value.id,
        "catalog-id": u.value.id
      }, null, 8, ["catalog-id"])) : (n(), U(rn, {
        key: u.value.id + u.value.product,
        "catalog-id": u.value.id,
        "product-id": u.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), nn = ':root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;background:color-mix(in srgb,currentColor 10%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-500);color:var(--p-danger-contrast-color);border-color:var(--p-danger-500)}.kx-btn-danger:hover:not(:disabled){filter:brightness(1.07)}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-500);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-choices{display:flex;flex-wrap:wrap;gap:6px 12px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions{width:100%;margin-left:0}.kx-head-actions .search{flex:1 1 auto;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-aspect{padding-inline:14px}}', sn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, ln = {
  wippy: sn
};
class pr extends Aa {
  static get wippyConfig() {
    return {
      propsSchema: ln.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: nn
    };
  }
  static get vueConfig() {
    return { rootComponent: on, plugins: [ta] };
  }
}
async function Tn() {
  return pr;
}
zr(import.meta.url, pr);
export {
  Tn as webComponent
};
