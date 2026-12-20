import dr from "primevue/config";
import ur from "primevue/contextmenu";
import mr from "primevue/menu";
import vr from "primevue/portal";
import { renderSlot as et, createCommentVNode as I, h as fr, Teleport as hr, ref as _, inject as _t, onMounted as Fe, onUnmounted as Te, watch as me, createApp as gr, reactive as br, defineComponent as xe, openBlock as i, createElementBlock as c, createElementVNode as f, createVNode as b, unref as s, toDisplayString as T, createTextVNode as B, createBlock as M, createSlots as xr, withCtx as U, normalizeClass as Re, computed as F, Fragment as j, renderList as J, withDirectives as yr, vShow as kr, resolveDynamicComponent as Se, withModifiers as wr, resolveComponent as _r } from "vue";
import { addCollection as Cr, Icon as H } from "@iconify/vue";
import { config as zt, addIcons as Sr, on as Be, applyThemeMode as De, host as Jt, hostCss as $r, loadCss as Vr, api as nt, loadByTagName as Er, define as zr } from "@wippy-fe/proxy";
import { getActivePinia as Or, createPinia as Ar, setActivePinia as Tr } from "pinia";
import be from "primevue/inputtext";
import D from "primevue/button";
import Ir from "primevue/drawer";
import Pr from "primevue/dialog";
import Ce from "primevue/tag";
import vt from "primevue/checkbox";
import Ke from "primevue/select";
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
const tt = /* @__PURE__ */ new WeakMap();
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
  if (!tt.has(e)) {
    const a = new MutationObserver(() => {
      const o = e.style;
      (o.top !== "auto" || o.left !== "auto" || o.margin !== "0px" || o.getPropertyPriority("top") !== "important" || o.getPropertyPriority("left") !== "important" || o.getPropertyPriority("margin") !== "important" || o.getPropertyPriority("min-width") !== "important" || o.maxWidth !== "stretch" || o.getPropertyPriority("max-width") !== "important") && At(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), tt.set(e, a);
  }
}
function Ct(e) {
  const t = tt.get(e);
  t && (t.disconnect(), tt.delete(e));
}
function Wr(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function ft(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const rt = /* @__PURE__ */ new Set(), St = /* @__PURE__ */ new WeakMap();
let Tt = !1, ht = !1;
const It = ["w-theme-dark", "w-theme-light"], Je = "data-wippy-theme-root", gt = /* @__PURE__ */ new WeakMap();
function Kr(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function Yr(e, t, r) {
  const a = [...Kr(t), r.host], o = () => {
    let g;
    for (const u of a) {
      if (It.some((h) => u.classList.contains(h))) {
        g = u;
        break;
      }
      if (u.hasAttribute(Je))
        break;
    }
    for (const u of It)
      e.classList.toggle(u, !!(g && g.classList.contains(u)));
    g ? e.setAttribute(Je, "") : e.removeAttribute(Je);
  };
  o();
  const d = new MutationObserver(o);
  for (const g of a)
    d.observe(g, { attributes: !0, attributeFilter: ["class", Je] });
  gt.set(e, d);
}
function Yt(e) {
  gt.get(e)?.disconnect(), gt.delete(e);
}
function Gr() {
  ht = !1;
  for (const e of rt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && Ct(t);
      rt.delete(e), St.get(e)?.disconnect(), Yt(e);
      continue;
    }
    e.childElementCount > 0 && ft(e);
  }
}
function Pt() {
  ht || (ht = !0, requestAnimationFrame(Gr));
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
  ft(t);
  const a = new MutationObserver((o) => {
    const d = t.__wippyAnchorName;
    for (const g of o) {
      if (d)
        for (const u of Array.from(g.addedNodes))
          u instanceof HTMLElement && Jr(u, d);
      for (const u of Array.from(g.removedNodes))
        u instanceof HTMLElement && Ct(u);
    }
    t.isConnected && t.childElementCount > 0 && ft(t);
  });
  return a.observe(t, { childList: !0 }), St.set(t, a), rt.add(t), Tt || (Tt = !0, window.addEventListener("scroll", Pt, { capture: !0, passive: !0 }), window.addEventListener("resize", Pt, { passive: !0 })), t;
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
      t instanceof HTMLElement && Ct(t);
    rt.delete(e.layer), St.get(e.layer)?.disconnect(), Yt(e.layer), e.layer.remove(), e.layer = null;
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
    return this.inline ? et(this.$slots, "default", { key: 0 }) : this.mounted ? fr(hr, { key: 1, to: this.resolvedTarget || document.body }, [
      et(this.$slots, "default")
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
var bt = "data-wippy-visible";
function Mt(e) {
  const t = e.getAttribute(bt);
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
          for (const [g, u] of Object.entries(o)) {
            const h = typeof u == "string" ? Ft(g) : null;
            h && t.add(h);
          }
          continue;
        }
        const d = typeof o == "string" ? Ft(a) : null;
        d && t.add(d);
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
    const d = $r[o];
    if (!d)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${o}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Vr(d);
    } catch (g) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${o}" (${d}):`, g), null;
    }
  });
  return Promise.all(a).then((o) => {
    for (const d of o) {
      if (!d)
        continue;
      const g = document.createElement("style");
      g.textContent = d, g.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(g);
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
function dt(e, t) {
  const r = {}, a = [];
  for (const [o, d] of Object.entries(t.properties)) {
    const g = e.getAttribute(o), u = fa(o);
    if (g === null) {
      d.default !== void 0 && (r[u] = d.default);
      continue;
    }
    const h = ha(o, g, d);
    h.error ? a.push(h.error) : r[u] = h.value;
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
}, Ye, ba = class extends HTMLElement {
  constructor() {
    super(), Y(this, "_internals"), Y(this, "_contentObserver", null), Y(this, "_initialized", !1), Y(this, "_container", null), ia(this, Ye, null), Y(this, "_attachment", 0), Y(this, "_reactive", null), Y(this, "_lastProps", null), Y(this, "_lastErrors", []), Y(this, "_lastContent", null), Y(this, "_themeUnsub", null), Y(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Mt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, bt])];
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
        const d = dt(this, e.propsSchema);
        e.validateProps && d.errors.push(...e.validateProps(d.props)), r = d.props, a = d.errors, this._lastProps = r, this._lastErrors = a;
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
      const t = this.constructor.wippyConfig, r = this._initialized, a = oa(this, Ye) ?? na(this, Ye, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let o;
      if (this._container)
        o = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && ma(a, t.inlineCss);
        try {
          const P = zt?.theming, E = ca(
            P?.global?.cssVariables,
            P?.children?.cssVariables
          );
          da(a, E);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const P = zt?.theming, E = [P?.global?.customCSS, P?.children?.customCSS].filter(Boolean).join(`
`);
            E && va(a, E);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && ua(a, t.hostCssKeys), o = document.createElement("div"), o.setAttribute("data-wippy-theme-root", "");
        const S = t.containerClasses ?? [];
        S.length > 0 && o.classList.add(...S), a.appendChild(o), this._container = o, Sr(Cr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Be("@theme", (S) => this._applyTheme(S)));
      const { props: d, errors: g } = dt(this, t.propsSchema);
      t.validateProps && g.push(...t.validateProps(d));
      const u = d;
      this._lastProps = u, this._lastErrors = g;
      let h = null;
      if (t.contentTemplate && (h = this._extractContent(t.contentTemplate), this._lastContent = h, this._contentObserver = new MutationObserver(() => {
        const S = this._extractContent(t.contentTemplate);
        this._lastContent = S, this._reactive?.notifyContent(S), this.onContentChanged(S);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(a, o, u, g, h, r), e !== this._attachment)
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
    De(e, this), this._container && De(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), De("auto", this), this._container && De("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === bt) {
      const u = this._hostVisible, h = Mt(this);
      if (h === u)
        return;
      this._hostVisible = h, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(h, u), this.onHostVisibilityChanged(h, u));
      return;
    }
    const a = this.constructor.wippyConfig, { props: o, errors: d } = dt(this, a.propsSchema);
    a.validateProps && d.push(...a.validateProps(o));
    const g = o;
    this._lastProps = g, this._lastErrors = d, this._reactive?.notifyProps(g, d), this.onPropsChanged(g, d);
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
Ye = /* @__PURE__ */ new WeakMap();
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
  const d = t.surface === "page";
  if (a.style.cssText += d ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !d && t.iconOnly ? "⚠" : o, !d && t.iconOnly && (a.title = o);
  else {
    const g = e.createElement("style");
    g.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const u = e.createElement("span");
    u.dataset.wippySpinner = "", u.setAttribute("aria-hidden", "true"), u.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", u.style.fontSize = d ? "2rem" : "1em", a.append(g, u);
  }
  return a;
}
var er = /* @__PURE__ */ Symbol("wippy:emit"), tr = /* @__PURE__ */ Symbol("wippy:props"), _a = /* @__PURE__ */ Symbol("wippy:props_error"), Ca = /* @__PURE__ */ Symbol("wippy:content"), Sa = /* @__PURE__ */ Symbol("wippy:panel-id"), $a = /* @__PURE__ */ Symbol("wippy:layout-bus"), Va = /* @__PURE__ */ Symbol("wippy:host"), rr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Ea() {
  const e = _t(tr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function za() {
  const e = _t(er);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Oa() {
  const e = _t(rr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function st(e) {
  const t = Oa();
  let r = !1, a = null, o = !1;
  function d() {
    if (a)
      return o = !0, a;
    let g;
    try {
      g = Promise.resolve(e());
    } catch (h) {
      g = Promise.reject(h);
    }
    const u = g.finally(() => {
      if (a === u && (a = null, r && o))
        return o = !1, d();
    });
    return a = u, u;
  }
  return Fe(() => (r = !0, d())), Te(() => {
    r = !1, o = !1;
  }), me(t, (g, u) => {
    if (r && u === !1 && g === !0)
      return d();
  }), t;
}
var We = /* @__PURE__ */ new WeakMap();
function Bt(e, t) {
  const r = We.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return We.set(e, a), a.catch(() => {
    We.get(e) === a && We.delete(e);
  }), a;
}
var Aa = class extends ba {
  constructor() {
    super(...arguments), ge(this, "_vueApp", null), ge(this, "_mountingApp", !1), ge(this, "_mountState", "idle"), ge(this, "_feedback", null), ge(this, "_propsRef", _({})), ge(this, "_errorsRef", _([])), ge(this, "_contentRef", _(null)), ge(this, "_hostVisibilityRef", _(null)), ge(this, "_bridgeAbort", null);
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
  onMount(e, t, r, a, o, d) {
    const g = this.constructor, u = g.vueConfig, h = new AbortController();
    this._bridgeAbort = h;
    const S = () => !h.signal.aborted && this._bridgeAbort === h;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = o ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const E of a)
      if (this.emitEvent("invalid", { message: E }), !S())
        return;
    this.reactive.props.subscribe((E, O) => {
      this._propsRef.value = E, this._errorsRef.value = [...O];
      for (const $ of O)
        this.emitEvent("invalid", { message: $ });
    }, { signal: h.signal }), this.reactive.content && this.reactive.content.subscribe((E) => {
      this._contentRef.value = E;
    }, { signal: h.signal }), this.reactive.hostVisibility.subscribe((E) => {
      this._hostVisibilityRef.value = E;
    }, { signal: h.signal });
    const P = (E) => {
      if (!S())
        return;
      const O = Or(), $ = gr(E.rootComponent);
      let N = !1, L = !1, C, k;
      this._mountingApp = !0;
      try {
        const R = Ar();
        if (E.piniaPlugins)
          for (const A of E.piniaPlugins)
            R.use(A);
        $.use(R);
        for (const A of E.plugins ?? [])
          $.use(A);
        if ($.provide(tr, this._propsRef), $.provide(_a, this._errorsRef), $.provide(er, this.emitEvent.bind(this)), $.provide(Ca, this._contentRef), $.provide(rr, this._hostVisibilityRef), $.provide(Sa, ya(this)), $.provide($a, xa(this)), $.provide(Va, Zt(this)), E.providers?.($, this), !S())
          return;
        if (k = $.config.errorHandler, u.mountLifecycle && ($.config.errorHandler = (A, te, W) => {
          L || (C = A), L = !0, k?.(A, te, W);
        }), $.mount(t), N = !0, L)
          throw C;
        S() && (this._vueApp = $);
      } finally {
        u.mountLifecycle && N && ($.config.errorHandler = k);
        try {
          N && (L || !S()) && $.unmount();
        } finally {
          Tr(O), this._mountingApp = !1;
        }
      }
      u.mountLifecycle && queueMicrotask(() => {
        S() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (u.rootComponent) {
      if (this._mountingApp && u.mountLifecycle) {
        queueMicrotask(() => {
          try {
            P(u);
          } catch (E) {
            S() && (this._mountState = "failed", this.emitEvent("error", { message: E instanceof Error ? E.message : String(E), error: E }));
          }
        });
        return;
      }
      try {
        P(u);
      } catch (E) {
        if (S())
          throw this._mountState = "failed", E;
      }
    } else if (u.lazyConfig) {
      const E = t.ownerDocument, O = u.lazyUi;
      O?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let $ = !1, N, L;
      const C = () => {
        clearTimeout(N), clearTimeout(L), this._feedback?.remove(), this._feedback = null;
      };
      h.signal.addEventListener("abort", C, { once: !0 });
      const k = () => {
        if (!S() || $)
          return;
        const W = O ? qt(E, O, !1) : E.createElement("wippy-loading");
        W.setAttribute("no-bg", ""), this._feedback = W, t.appendChild(W);
      }, R = (W) => {
        if (!S())
          return;
        $ = !0, C(), this._mountState = "failed";
        const G = O?.failed ?? (W instanceof Error ? W.message : String(W)), se = O ? qt(E, O, !0) : E.createElement("wippy-error");
        O || (se.setAttribute("title", "Failed to load"), se.setAttribute("message", G)), this._feedback = se, t.appendChild(se), this.emitEvent("error", O ? { message: G, error: W } : { message: G });
      }, A = O?.delay ?? (O?.surface === "compact" ? 200 : 0);
      A > 0 ? N = setTimeout(k, A) : k(), O && (L = setTimeout(() => R(new Error("The component did not load in time.")), O.timeout ?? 3e4)), (u.mountLifecycle ? Bt(g, u.lazyConfig) : u.lazyConfig()).then((W) => {
        !S() || $ || ($ = !0, C(), P(W));
      }, (W) => {
        $ || R(W);
      }).catch(R);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class qe extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function Ge(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function ar(e, t, r) {
  return new qe({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: Ge(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function or(e, t) {
  if (e instanceof qe) return e;
  if (Ge(e) && Ge(e.response) && Ge(e.response.data)) {
    const { data: r, status: a } = e.response;
    return ar(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new qe({ kind: "UNAVAILABLE" }, t);
}
async function ir(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw or(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? ar(r, t) : new qe({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const nr = "/api/v1/pim/catalogs", Le = /* @__PURE__ */ new Map();
function Ae(e, t, r) {
  return ir(() => nt.get(e, { params: r }), t);
}
function Ht(e, t, r) {
  return ir(() => nt.post(e, t), r);
}
function _e(e) {
  return `${nr}/${encodeURIComponent(e)}`;
}
let Dt;
function Ta() {
  const e = Dt ?? nt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return Dt = e, e;
}
const Q = {
  administration: Ta,
  catalogSummary: (e) => Ae(`${_e(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ae(nr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ae(`${_e(e)}/schema`, "schema"),
  schemaOptions: (e) => Ae(`${_e(e)}/schema/options`, "schema options"),
  query: (e, t) => Ht(`${_e(e)}/query`, t, "query"),
  product: (e, t, r) => Ae(`${_e(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => Ht(`${_e(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let o = Le.get(a);
    return o || (o = Ae(`${_e(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Le.set(a, o), o.catch(() => {
      Le.get(a) === o && Le.delete(a);
    })), o;
  },
  invalidateTerms: (e) => {
    for (const t of Le.keys()) JSON.parse(t)[0] === e && Le.delete(t);
  },
  history: (e, t) => Ae(`${_e(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await nt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw or(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new qe({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, xt = br({ view: { name: "catalogs" } }), Qe = [];
function Ia(e) {
  const t = { navigate: e };
  return Qe.push(t), () => {
    const r = Qe.indexOf(t);
    r >= 0 && Qe.splice(r, 1);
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
function $e(e) {
  xt.view = e, Qe.at(-1)?.navigate(Pa(e));
}
function yt(e) {
  const t = e.detail?.route;
  typeof t == "string" && $e(sr(t));
}
function kt(e, t = "overview") {
  Jt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function lr() {
  const e = _(!1);
  return Q.administration().then((t) => {
    e.value = t;
  }), e;
}
const La = { class: "kx-empty" }, Ra = { class: "kx-empty-ico" }, Na = { class: "kx-empty-title" }, ja = {
  key: 0,
  class: "kx-empty-sub"
}, at = /* @__PURE__ */ xe({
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
    return (t, r) => (i(), c("div", La, [
      f("div", Ra, [
        b(s(H), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      f("div", Na, T(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", ja, [
        et(t.$slots, "hint", {}, () => [
          B(T(e.hint), 1)
        ])
      ])) : I("", !0),
      e.cta ? (i(), M(s(D), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, xr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: U(({ class: a }) => [
            b(s(H), {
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
function He() {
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
    const t = lr(), r = _(""), a = _([]), o = _({}), d = _(!0), g = _(""), u = _(), h = He(), S = F(() => a.value.filter((L) => L.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function P(L, C, k = C + "s") {
      return `${L} ${L === 1 ? C : k}`;
    }
    function E(L) {
      const C = o.value[L.catalog_id];
      if (C && "error" in C) return "Counts unavailable: " + C.error;
      const k = L.product_count ?? C?.products;
      return [
        k === void 0 ? "" : P(k, "product"),
        C ? P(C.attributes, "field") : "",
        C ? P(C.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function O(L) {
      try {
        const [C, k] = await Promise.all([
          Q.schema(L.catalog_id),
          L.product_count === void 0 ? Q.query(L.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [L.catalog_id, { attributes: Object.keys(C.attributes).length, families: Object.keys(C.families).filter((R) => R !== "generic").length, products: L.product_count ?? k?.total }];
      } catch (C) {
        return [L.catalog_id, { error: C instanceof Error ? C.message : "the catalog could not be read" }];
      }
    }
    async function $(L) {
      const C = h();
      d.value = !0, g.value = "";
      try {
        const k = await Q.listCatalogs(L), R = await Promise.all(k.catalogs.map(O));
        if (!C()) return;
        a.value = L == null ? k.catalogs : [...a.value, ...k.catalogs], u.value = k.after, o.value = { ...L == null ? {} : o.value, ...Object.fromEntries(R) };
      } catch (k) {
        C() && (g.value = k instanceof Error ? k.message : "Could not load catalogs.");
      } finally {
        C() && (d.value = !1);
      }
    }
    const N = Be("component.meta.changed", () => {
      $();
    });
    return st($), Te(() => {
      N(), h();
    }), (L, C) => (i(), c(j, null, [
      f("header", Ua, [
        f("div", Ma, [
          b(s(H), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        C[3] || (C[3] = f("div", { class: "kx-head-text" }, [
          f("h1", { class: "kx-title" }, "Products"),
          f("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        f("div", Fa, [
          f("span", qa, T(P(a.value.length, "catalog")), 1),
          b(s(be), {
            modelValue: r.value,
            "onUpdate:modelValue": C[0] || (C[0] = (k) => r.value = k),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      d.value && !a.value.length ? (i(), c("div", Ba, "Loading…")) : g.value ? (i(), c("div", Ha, [
        B(T(g.value) + " ", 1),
        b(s(D), {
          type: "button",
          onClick: C[1] || (C[1] = (k) => $()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            C[4] || (C[4] = B(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (i(), M(at, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (i(), c("div", Da, [
        (i(!0), c(j, null, J(S.value, (k) => (i(), c("article", {
          key: k.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          b(s(D), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (k.title || "Untitled catalog"),
            onClick: (R) => s($e)({ name: "catalog", id: k.catalog_id })
          }, {
            default: U(() => [
              f("span", Ja, [
                f("span", Wa, [
                  b(s(H), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                f("span", {
                  class: "kx-card-name pim-one-line",
                  title: k.title
                }, T(k.title || "Untitled catalog"), 9, Ka)
              ]),
              f("span", {
                class: "pim-card-desc pim-one-line",
                title: k.description
              }, T(k.description || "No description"), 9, Ya),
              f("span", {
                class: "pim-card-meta pim-one-line",
                title: E(k)
              }, T(E(k) || "Counting…"), 9, Ga)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          k.access.admin && s(t) ? (i(), M(s(D), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (k.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (R) => s(kt)(k.catalog_id)
          }, {
            default: U(() => [
              b(s(H), {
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
      u.value != null ? (i(), c("div", Qa, [
        b(s(D), {
          type: "button",
          disabled: d.value,
          onClick: C[2] || (C[2] = (k) => $(u.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            C[5] || (C[5] = B(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : I("", !0)
    ], 64));
  }
}), $t = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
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
  const t = Za(e), r = e.plugins.filter((o) => o.active && !o.problem).flatMap((o) => o.placements ?? []).filter((o) => e.access[o.access] === !0).filter((o) => !o.aspects?.length || o.aspects.some((d) => t.has(d))).sort(eo), a = $t();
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
          const d = a.links[o.kind] ??= {};
          d[o.target] ??= o.tag;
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
const ut = /* @__PURE__ */ new Map();
function Ne(e) {
  let t = ut.get(e);
  return t || (t = Promise.resolve().then(() => Er(e)).then(() => !0, () => (ut.delete(e), !1)), ut.set(e, t)), t;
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
    const r = e, a = t, o = _("pending");
    async function d() {
      o.value = "pending", o.value = await Ne("wc-schema-form") ? "ready" : "failed";
    }
    Fe(d);
    function g(u) {
      const h = u.detail;
      h && typeof h == "object" && !Array.isArray(h) && a("update:modelValue", h);
    }
    return (u, h) => (i(), c("div", ro, [
      o.value === "ready" ? (i(), c("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: g
      }, null, 40, ao)) : o.value === "pending" ? (i(), c("span", oo, "Filters are loading.")) : (i(), M(s(Lr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: U(() => [
          h[2] || (h[2] = B("Filters could not be loaded. ", -1)),
          b(s(D), {
            type: "button",
            onClick: d,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: U(() => [...h[1] || (h[1] = [
              B("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      b(s(D), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: h[0] || (h[0] = (S) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: U(() => [
          b(s(H), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          h[3] || (h[3] = B(" Clear filters", -1))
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
function Vt(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function ot(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, o = t.padStart(a + 1, "0");
  return r + o.slice(0, o.length - a) + "." + o.slice(o.length - a);
}
function ee(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
function Et(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function it(e) {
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
function mt(e) {
  return e.type.endsWith(":date");
}
function Xe(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function wt(e, t) {
  if (e == null) return "";
  const r = (a) => {
    if (a == null) return "";
    if (typeof a == "object" && "ref" in a) {
      const o = a;
      if (o.ref[0] === "term") {
        const d = Et(o), g = o.ref[1].slice(0, o.ref[1].indexOf(":")), u = t?.[g]?.find((h) => h.code === d);
        return u ? Ze(u) : d;
      }
      return "Linked " + ee(o.ref[0]).toLocaleLowerCase();
    }
    if (typeof a == "object" && "v" in a) {
      const o = a;
      return ot(o.v) + " " + o.u;
    }
    return typeof a == "object" && "m" in a ? ot(a) : typeof a == "boolean" ? a ? "Yes" : "No" : typeof a == "object" ? JSON.stringify(a) : Vt(String(a), "Linked record");
  };
  return Array.isArray(e) ? e.map(r).join(", ") : r(e);
}
function Ze(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function po(e, t, r) {
  const a = wt(t), o = wt(r);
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
}, Oo = ["title"], Ao = ["title"], To = { class: "num muted" }, Io = { class: "pim-table-foot" }, Po = ["title"], Lo = { class: "row pim-foot-pages" }, Ro = { class: "pim-stack tight" }, No = { class: "pim-stack tight" }, jo = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Uo = { class: "pim-dialog-actions" }, Mo = /* @__PURE__ */ xe({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = lr();
    function a(p, n, l = n + "s") {
      return p + " " + (p === 1 ? n : l);
    }
    const o = F(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((p) => p !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), d = _([]), g = _(), u = F(() => g.value === void 0 ? d.value.length + " on this page" : a(g.value, "product") + " · " + d.value.length + " on this page"), h = _(!0), S = _(""), P = _(""), E = _(""), O = _(""), $ = _(!1), N = _(!1), L = _(""), C = _(""), k = _(!1), R = _([]), A = _(), te = _(), W = _(0), G = _([]), se = _([]), q = _([]), pe = _({}), Ve = He(), ve = F(() => d.value.map((p) => p.product_id)), le = F(() => t.slots.actions.filter((p) => p.target === "selection")), ye = F(() => q.value.filter((p) => t.schema.declaration.scopes?.includes(p.id)));
    function fe(p) {
      return { type: "object", properties: Object.fromEntries(Object.entries(p.filters).flatMap(([n, l]) => l.ops.map((V) => [n + "." + V, {
        title: ee(n) + " " + V,
        ...V === "in" ? { type: "array", items: { type: l.type === "integer" ? "integer" : "string" } } : { type: l.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function de() {
      return ye.value.flatMap((p) => {
        const n = {};
        for (const [l, V] of Object.entries(pe.value[p.id] ?? {})) {
          if (V === void 0 || V === "") continue;
          const [Z, ce] = l.split("."), ze = p.filters[Z];
          if (!ze || !ze.ops.includes(ce)) throw new Error("Unsupported scope filter: " + l);
          const Oe = ce === "in" ? V : [V];
          if (!Array.isArray(Oe) || !Oe.length || Oe.some((Me) => ze.type === "integer" ? !Number.isSafeInteger(Me) : typeof Me != "string")) throw new Error("Invalid scope filter: " + l);
          (n[Z] ??= {})[ce] = V;
        }
        return Object.keys(n).length ? [{ id: p.id, where: n }] : [];
      });
    }
    function ke(p, n) {
      pe.value = { ...pe.value, [p]: n }, X();
    }
    function X() {
      A.value = void 0, te.value = void 0, G.value = [], ne();
    }
    function re() {
      A.value = te.value, G.value = [], ne();
    }
    function je(p, n) {
      G.value = n ? [...G.value, p] : G.value.filter((l) => l !== p);
    }
    const Ie = F(() => Object.keys(t.schema.families).filter((p) => p !== "generic").sort()), Pe = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], Ee = `pim.columns.${t.catalogId}`, we = F(() => Object.keys(t.schema.attributes).sort()), Ue = F(() => {
      const p = /* @__PURE__ */ new Map();
      for (const n of we.value) {
        const l = n.slice(0, n.indexOf("."));
        p.set(l, [...p.get(l) ?? [], n]);
      }
      return [...p.entries()].map(([n, l]) => ({ aspect: n, codes: l }));
    });
    function he() {
      return we.value.filter((p) => t.schema.attributes[p].index !== "none").slice(0, 4);
    }
    function ue() {
      try {
        const p = localStorage.getItem(Ee), n = p ? JSON.parse(p) : null;
        return Array.isArray(n) ? n.filter((l) => typeof l == "string" && l in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const oe = _(ue() ?? he()), ie = _(!1), y = _({});
    function w(p, n) {
      const l = oe.value.filter((V) => V !== p);
      n && l.push(p), oe.value = we.value.filter((V) => l.includes(V)).slice(0, 12);
      try {
        localStorage.setItem(Ee, JSON.stringify(oe.value));
      } catch {
      }
      X();
    }
    const K = F(() => Object.fromEntries(t.schema.dimensions.map((p) => [p.name, p.members[0]])));
    function z(p, n) {
      return wt(p.values?.[n], y.value);
    }
    async function ae() {
      const p = /* @__PURE__ */ new Set();
      for (const l of oe.value) {
        const V = t.schema.attributes[l]?.vocabulary;
        V && p.add(V);
      }
      const n = await Promise.all([...p].filter((l) => !y.value[l]).map(async (l) => [l, (await Q.termsPage(t.catalogId, l)).terms]));
      n.length && (y.value = { ...y.value, ...Object.fromEntries(n) });
    }
    async function ne() {
      const p = Ve();
      h.value = !0, S.value = "";
      try {
        const n = { limit: 100, count: !0, columns: oe.value, context: K.value, ...A.value == null ? {} : { after: A.value } };
        P.value.trim() && (n.text = P.value.trim()), E.value && (n.family = E.value), O.value && (n.status = O.value);
        const l = de();
        l.length && (n.scopes = l);
        const [V] = await Promise.all([Q.query(t.catalogId, n), ae()]);
        if (!p()) return;
        d.value = V.items, te.value = V.after, W.value++, g.value = V.total;
      } catch (n) {
        p() && (S.value = n instanceof Error ? n.message : "Could not load products.");
      } finally {
        p() && (h.value = !1);
      }
    }
    async function lt() {
      const p = L.value.trim();
      if (p) {
        k.value = !0, S.value = "";
        try {
          const l = (await Q.apply(t.catalogId, [{ product: { sku: p }, create: C.value ? { family: C.value } : {} }])).outcomes[0];
          if (!l || l.outcome !== "created") throw new Error(l?.findings?.[0]?.message || `product ${l?.outcome ?? "not created"}`);
          N.value = !1, L.value = "", $e({ name: "product", id: t.catalogId, product: l.product_id });
        } catch (n) {
          S.value = n instanceof Error ? n.message : "Could not create the product.";
        } finally {
          k.value = !1;
        }
      }
    }
    async function m() {
      const p = await Promise.all(t.slots.columns.map(async (n) => await Ne(n.tag) ? n.tag : null));
      R.value = p.filter((n) => n !== null), se.value = (await Promise.all(le.value.map(async (n) => await Ne(n.tag) ? n.tag : null))).filter((n) => n !== null);
    }
    let x;
    me(P, () => {
      Ve(), clearTimeout(x), x = setTimeout(X, 250);
    }), me([E, O], X), me(() => t.schema.schema_generation, X), me(() => t.schema.access.write, (p) => {
      p || (N.value = !1);
    }), Fe(async () => {
      try {
        q.value = (await Q.schemaOptions(t.catalogId)).scopes;
      } catch (p) {
        S.value = p instanceof Error ? p.message : "Could not load scope filters.";
      }
      m();
    });
    const v = Be(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), y.value = {}, ne();
    });
    return st(ne), Te(() => {
      v(), clearTimeout(x), Ve();
    }), (p, n) => (i(), c(j, null, [
      f("header", uo, [
        b(s(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: n[0] || (n[0] = (l) => s($e)({ name: "catalogs" }))
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", mo, [
          b(s(H), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", vo, [
          f("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, T(e.title || "Untitled catalog"), 9, fo),
          f("p", {
            class: "kx-head-sub",
            title: o.value
          }, T(o.value), 9, ho)
        ]),
        f("div", go, [
          b(s(be), {
            modelValue: P.value,
            "onUpdate:modelValue": n[1] || (n[1] = (l) => P.value = l),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          et(p.$slots, "default"),
          e.schema.access.write ? (i(), M(s(D), {
            key: 0,
            type: "button",
            onClick: n[2] || (n[2] = (l) => N.value = !0)
          }, {
            default: U(() => [
              b(s(H), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              n[14] || (n[14] = B(" New product", -1))
            ]),
            _: 1
          })) : I("", !0)
        ])
      ]),
      f("div", bo, [
        b(s(Ke), {
          modelValue: E.value,
          "onUpdate:modelValue": n[3] || (n[3] = (l) => E.value = l),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...Ie.value.map((l) => ({ value: l, label: s(ee)(l) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        b(s(Ke), {
          modelValue: O.value,
          "onUpdate:modelValue": n[4] || (n[4] = (l) => O.value = l),
          "aria-label": "Status",
          placeholder: "Any status",
          options: Pe,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        b(s(D), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ie.value,
          onClick: n[5] || (n[5] = (l) => ie.value = !ie.value)
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            n[15] || (n[15] = B(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        ye.value.length ? (i(), M(s(D), {
          key: 0,
          type: "button",
          "aria-expanded": $.value,
          "aria-controls": "scope-filters",
          onClick: n[6] || (n[6] = (l) => $.value = !$.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            n[16] || (n[16] = B(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        f("span", xo, [
          e.schema.access.admin && s(r) ? (i(), c(j, { key: 0 }, [
            b(s(D), {
              severity: "secondary",
              text: "",
              onClick: n[7] || (n[7] = (l) => s(kt)(e.catalogId))
            }, {
              default: U(() => [
                b(s(H), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                n[17] || (n[17] = B(" Settings", -1))
              ]),
              _: 1
            }),
            b(s(D), {
              severity: "secondary",
              text: "",
              onClick: n[8] || (n[8] = (l) => s(kt)(e.catalogId, "form-layout"))
            }, {
              default: U(() => [
                b(s(H), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                n[18] || (n[18] = B(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : I("", !0)
        ])
      ]),
      b(s(Ir), {
        visible: ie.value,
        "onUpdate:visible": n[9] || (n[9] = (l) => ie.value = l),
        header: "Columns",
        position: "right"
      }, {
        default: U(() => [
          (i(!0), c(j, null, J(Ue.value, (l) => (i(), c("section", {
            key: l.aspect,
            class: "pim-column-group"
          }, [
            f("h3", null, T(s(ee)(l.aspect)), 1),
            (i(!0), c(j, null, J(l.codes, (V) => (i(), c("label", {
              key: V,
              class: "pim-column-option"
            }, [
              b(s(vt), {
                binary: "",
                "model-value": oe.value.includes(V),
                "onUpdate:modelValue": (Z) => w(V, Z)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              B(" " + T(s(ee)(V)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      yr(f("div", yo, [
        (i(!0), c(j, null, J(ye.value, (l) => (i(), c("section", {
          key: l.id,
          class: "pim-table pim-scope-filters"
        }, [
          f("h2", ko, T(s(Vt)(l.title, "Scope")) + " filters", 1),
          b(io, {
            schema: fe(l),
            "model-value": pe.value[l.id] ?? {},
            "onUpdate:modelValue": (V) => ke(l.id, V)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [kr, $.value]
      ]),
      G.value.length ? (i(), c("div", wo, [
        f("span", null, T(G.value.length) + " selected", 1),
        (i(!0), c(j, null, J(le.value.filter((l) => se.value.includes(l.tag)), (l) => (i(), M(Se(l.tag), {
          key: l.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(G.value.filter((V) => ve.value.includes(V))),
          target: "selection",
          onDone: ne
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : I("", !0),
      S.value && !N.value ? (i(), c("div", _o, T(S.value), 1)) : I("", !0),
      h.value ? (i(), c("div", Co, "Loading…")) : d.value.length === 0 ? (i(), c("div", So, [
        b(at, {
          icon: "tabler:package-off",
          title: "No products match",
          hint: e.schema.access.write ? "Change the filters or create a product." : "Change the filters to see more products."
        }, null, 8, ["hint"])
      ])) : (i(), c("div", $o, [
        f("table", Vo, [
          f("thead", null, [
            f("tr", null, [
              le.value.length ? (i(), c("th", Eo, [...n[19] || (n[19] = [
                f("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : I("", !0),
              n[20] || (n[20] = f("th", null, "SKU", -1)),
              (i(!0), c(j, null, J(oe.value, (l) => (i(), c("th", { key: l }, T(s(ee)(l)), 1))), 128)),
              n[21] || (n[21] = f("th", null, "Family", -1)),
              n[22] || (n[22] = f("th", null, "Status", -1)),
              n[23] || (n[23] = f("th", { class: "num" }, "Version", -1)),
              (i(!0), c(j, null, J(e.slots.columns, (l) => (i(), c("th", {
                key: l.tag
              }, T(l.title), 1))), 128))
            ])
          ]),
          f("tbody", null, [
            (i(!0), c(j, null, J(d.value, (l) => (i(), c("tr", {
              key: l.product_id
            }, [
              le.value.length ? (i(), c("td", zo, [
                b(s(vt), {
                  "aria-label": "Select " + l.sku,
                  "model-value": G.value.includes(l.product_id),
                  "onUpdate:modelValue": (V) => je(l.product_id, V),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : I("", !0),
              f("td", null, [
                b(s(D), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: l.sku,
                  title: l.sku,
                  onClick: (V) => s($e)({ name: "product", id: e.catalogId, product: l.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (i(!0), c(j, null, J(oe.value, (V) => (i(), c("td", {
                key: V,
                class: Re({ muted: !z(l, V) }),
                title: z(l, V)
              }, T(z(l, V) || "—"), 11, Oo))), 128)),
              f("td", {
                title: s(ee)(l.family)
              }, T(s(ee)(l.family)), 9, Ao),
              f("td", null, [
                b(s(Ce), {
                  class: "kx-tag-sm",
                  severity: l.status === "active" ? "success" : l.status === "draft" ? "warn" : "secondary"
                }, {
                  default: U(() => [
                    B(T(l.status), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              f("td", To, "v" + T(l.version), 1),
              (i(!0), c(j, null, J(e.slots.columns, (V) => (i(), c("td", {
                key: V.tag
              }, [
                R.value.includes(V.tag) ? (i(), M(Se(V.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(ve.value),
                  "product-id": l.product_id,
                  revision: W.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : I("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        f("div", Io, [
          f("span", {
            class: "pim-foot-count",
            title: u.value
          }, T(u.value), 9, Po),
          f("span", Lo, [
            b(s(D), {
              type: "button",
              disabled: h.value || A.value === void 0,
              onClick: X,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: U(() => [
                b(s(H), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                n[24] || (n[24] = f("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            b(s(D), {
              type: "button",
              disabled: h.value || te.value == null,
              onClick: re,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: U(() => [
                n[25] || (n[25] = f("span", { class: "pim-foot-label" }, "Next page", -1)),
                b(s(H), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      b(s(Pr), {
        visible: N.value,
        modal: "",
        draggable: !1,
        closable: !k.value,
        "close-on-escape": !k.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": n[13] || (n[13] = (l) => N.value = l)
      }, {
        default: U(() => [
          f("form", {
            class: "pim-stack",
            onSubmit: wr(lt, ["prevent"])
          }, [
            f("label", Ro, [
              n[26] || (n[26] = f("span", { class: "small muted" }, "SKU", -1)),
              b(s(be), {
                modelValue: L.value,
                "onUpdate:modelValue": n[10] || (n[10] = (l) => L.value = l),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            f("label", No, [
              n[27] || (n[27] = f("span", { class: "small muted" }, "Family", -1)),
              b(s(Ke), {
                modelValue: C.value,
                "onUpdate:modelValue": n[11] || (n[11] = (l) => C.value = l),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...Ie.value.map((l) => ({ value: l, label: s(ee)(l) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            S.value ? (i(), c("div", jo, T(S.value), 1)) : I("", !0),
            f("div", Uo, [
              b(s(D), {
                type: "button",
                disabled: k.value,
                onClick: n[12] || (n[12] = (l) => N.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: U(() => [...n[28] || (n[28] = [
                  B("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              b(s(D), {
                type: "submit",
                disabled: k.value || !L.value.trim()
              }, {
                default: U(() => [...n[29] || (n[29] = [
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
}), Fo = { class: "kx-head" }, qo = { class: "kx-head-icon" }, Bo = { class: "kx-head-text" }, Ho = { class: "kx-title" }, Do = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Jo = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Wo = /* @__PURE__ */ xe({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = _(null), a = _($t()), o = _(""), d = _(""), g = _([]), u = He(), h = F(() => a.value.actions.filter((O) => O.target === "catalog"));
    async function S(O) {
      const $ = await Promise.all(h.value.map(async (N) => await Ne(N.tag) ? N.tag : null));
      O() && (g.value = $.filter((N) => N !== null));
    }
    async function P() {
      const O = u();
      d.value = "";
      try {
        const [$, N] = await Promise.all([Q.schema(t.catalogId), Q.catalogSummary(t.catalogId)]);
        if (!O()) return;
        r.value = $, a.value = cr($), o.value = N.title || "Untitled catalog", S(O);
      } catch ($) {
        O() && (d.value = $ instanceof Error ? $.message : "Could not load the catalog.");
      }
    }
    const E = Be(`component.${t.catalogId}`, () => {
      P();
    });
    return st(P), Te(() => {
      E(), u();
    }), (O, $) => r.value ? (i(), M(Mo, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: o.value
    }, {
      default: U(() => [
        (i(!0), c(j, null, J(h.value, (N) => (i(), c(j, {
          key: N.tag
        }, [
          g.value.includes(N.tag) ? (i(), M(Se(N.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: P,
            onNavigate: s(yt)
          }, null, 40, ["catalog-id", "onNavigate"])) : I("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (i(), c(j, { key: 1 }, [
      f("header", Fo, [
        b(s(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: $[0] || ($[0] = (N) => s($e)({ name: "catalogs" }))
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", qo, [
          b(s(H), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", Bo, [
          f("h1", Ho, T(o.value || "Catalog"), 1),
          $[1] || ($[1] = f("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      d.value ? (i(), c("div", Do, [
        B(T(d.value) + " ", 1),
        b(s(D), {
          type: "button",
          onClick: P,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            $[2] || ($[2] = B(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (i(), c("div", Jo, "Loading…"))
    ], 64));
  }
}), Ko = { class: "pim-stack" }, Yo = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Go = {
  key: 1,
  class: "pim-chips"
}, Qo = {
  class: "pim-choices",
  role: "group",
  "aria-label": "Terms"
}, Xo = {
  key: 2,
  class: "muted small"
}, Zo = { class: "row" }, ei = /* @__PURE__ */ xe({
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
    const r = e, a = t, o = _([]), d = _(), g = _(), u = _(""), h = _(""), S = _(!1), P = He(), E = F(() => r.attribute.cardinality !== "one"), O = F(() => Xe(r.attribute, r.modelValue).map((C) => typeof C == "string" ? C : Et(C))), $ = F(() => o.value.filter((C) => !C.retired && (Ze(C) + " " + C.code).toLocaleLowerCase().includes(u.value.toLocaleLowerCase())));
    function N(C, k) {
      const R = O.value.filter((A) => A !== C);
      k && R.push(C), a("update:modelValue", E.value ? R : k ? C : void 0);
    }
    async function L(C) {
      const k = P();
      h.value = "", S.value = !0;
      try {
        const R = await Q.termsPage(r.catalogId, r.attribute.vocabulary, C);
        if (!k()) return;
        o.value = R.terms, d.value = R.next, g.value = C, u.value = "";
      } catch (R) {
        k() && (h.value = R instanceof Error ? R.message : "Could not load terms.");
      } finally {
        k() && (S.value = !1);
      }
    }
    return me(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      L(g.value);
    }, { immediate: !0 }), Te(() => {
      P();
    }), (C, k) => (i(), c("div", Ko, [
      h.value ? (i(), c("div", Yo, T(h.value), 1)) : I("", !0),
      O.value.length ? (i(), c("div", Go, [
        (i(!0), c(j, null, J(O.value, (R) => (i(), M(s(D), {
          key: R,
          type: "button",
          disabled: e.disabled,
          "aria-label": "Remove " + R,
          onClick: (A) => N(R, !1),
          class: "kx-tag-sm",
          severity: "secondary",
          outlined: ""
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:x",
              "aria-hidden": "true"
            }),
            B(" " + T(o.value.find((A) => A.code === R) ? s(Ze)(o.value.find((A) => A.code === R)) : R), 1)
          ]),
          _: 2
        }, 1032, ["disabled", "aria-label", "onClick"]))), 128))
      ])) : I("", !0),
      b(s(be), {
        modelValue: u.value,
        "onUpdate:modelValue": k[0] || (k[0] = (R) => u.value = R),
        type: "search",
        placeholder: "Search terms on this page",
        disabled: S.value || e.disabled,
        "aria-label": "Search terms on this page"
      }, null, 8, ["modelValue", "disabled"]),
      f("div", Qo, [
        (i(!0), c(j, null, J($.value, (R) => (i(), c("label", {
          key: R.code,
          class: Re(["row", { on: O.value.includes(R.code) }])
        }, [
          b(s(vt), {
            name: "terms-" + e.attribute.id,
            "model-value": O.value.includes(R.code),
            disabled: e.disabled || S.value,
            "onUpdate:modelValue": (A) => N(R.code, A),
            binary: ""
          }, null, 8, ["name", "model-value", "disabled", "onUpdate:modelValue"]),
          B(T(s(Ze)(R)), 1)
        ], 2))), 128))
      ]),
      !$.value.length && !S.value && !h.value ? (i(), c("span", Xo, "No terms on this page.")) : I("", !0),
      f("div", Zo, [
        b(s(D), {
          type: "button",
          disabled: S.value || !g.value,
          onClick: k[1] || (k[1] = (R) => L()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:chevrons-left",
              "aria-hidden": "true"
            }),
            k[3] || (k[3] = B(" First terms", -1))
          ]),
          _: 1
        }, 8, ["disabled"]),
        b(s(D), {
          type: "button",
          disabled: S.value || !d.value,
          onClick: k[2] || (k[2] = (R) => L(d.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:chevron-right",
              "aria-hidden": "true"
            }),
            k[4] || (k[4] = B(" Next terms", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]));
  }
});
function ti(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((a) => [a, r[a] ?? "*"])));
}
function ri(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const ai = {
  key: 0,
  class: "pim-stack"
}, oi = {
  key: 2,
  class: "row"
}, ii = {
  key: 4,
  class: "pim-quantity"
}, ni = {
  key: 7,
  class: "pim-picker"
}, si = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, li = {
  key: 1,
  class: "pim-chips"
}, ci = ["inert"], pi = {
  key: 0,
  class: "pim-chips"
}, di = ["value"], ui = {
  key: 2,
  class: "muted small"
}, mi = {
  key: 14,
  class: "kx-err inline",
  role: "alert"
}, vi = /* @__PURE__ */ xe({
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
    const r = e, a = t, o = _(!1);
    Fe(async () => {
      it(r.attribute) === "component" && (o.value = await Ne("wc-component-picker"));
    });
    function d(y) {
      const K = y.detail?.thread_id;
      if (!K) {
        q(S.value ? X.value : void 0);
        return;
      }
      const z = { ref: ["component", K] };
      q(S.value ? [...X.value.filter((ae) => ae.ref[1] !== K), z] : z);
    }
    const g = F(() => r.attribute), u = F(() => it(g.value)), h = F(() => Xe(g.value, r.modelValue).map((y) => typeof y == "string" ? y : Et(y))), S = F(() => g.value.cardinality !== "one"), P = F(() => r.inputId ?? "f-" + g.value.id), E = F(() => Array.isArray(r.modelValue) ? r.modelValue : []), O = _([]);
    let $ = 0, N = null;
    me(() => r.modelValue, () => {
      O.value = N?.length === E.value.length ? N : E.value.map((y, w) => O.value[w] ?? $++), N = null;
    }, { immediate: !0 });
    function L(y, w) {
      const K = [...E.value];
      K[y] = w, q(K);
    }
    function C() {
      const y = g.value.form === "record" ? {} : g.value.form === "bool" ? !1 : g.value.form === "int" || g.value.form === "dec" ? 0 : "";
      N = [...O.value, $++], q([...E.value, y]);
    }
    const k = /* @__PURE__ */ new Set();
    function R(y, w) {
      w ? k.delete(y) : k.add(y), a("validity", k.size === 0);
    }
    function A(y) {
      k.delete(O.value[y]), a("validity", k.size === 0), N = O.value.filter((w, K) => K !== y), q(E.value.filter((w, K) => K !== y));
    }
    const te = _(""), W = _("");
    let G = "";
    me(() => r.modelValue, (y) => {
      const w = JSON.stringify(y ?? {}, null, 1);
      w !== G && (G = w, te.value = w, W.value = "", g.value.form === "record" && !S.value && a("validity", !0));
    }, { immediate: !0 });
    function se(y) {
      te.value = y;
      try {
        const w = ri(y);
        G = JSON.stringify(w, null, 1), W.value = "", a("validity", !0), q(w);
      } catch (w) {
        W.value = w instanceof Error ? w.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function q(y) {
      a("update:modelValue", y);
    }
    const pe = F(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Ve = F(() => {
      const y = r.modelValue;
      return y == null ? "" : typeof y == "string" || typeof y == "number" ? String(y) : ot(y);
    }), ve = F(() => so(g.value)), le = F(() => {
      const y = r.modelValue;
      if (y && typeof y == "object" && "v" in y) {
        const w = y;
        return { amount: ot(w.v), unit: w.u };
      }
      if (typeof y == "string") {
        const [w, K] = y.split(/\s+/);
        return { amount: w ?? "", unit: K ?? ve.value[0] ?? "" };
      }
      return { amount: "", unit: ve.value[0] ?? "" };
    });
    function ye(y, w) {
      q(y.trim() === "" ? void 0 : `${y.trim()} ${w}`);
    }
    const fe = _(""), de = _([]), ke = _(""), X = F(() => Xe(g.value, r.modelValue).filter((y) => !!y && typeof y == "object" && "ref" in y)), re = _({});
    async function je() {
      const y = typeof fe.value == "string" ? fe.value.trim() : "";
      if (!y) {
        de.value = [];
        return;
      }
      try {
        de.value = (await Q.query(r.catalogId, { text: y, limit: 8 })).items;
      } catch (w) {
        ke.value = w instanceof Error ? w.message : "Could not search products.";
      }
    }
    function Ie(y) {
      re.value[y.product_id] = y.sku;
      const w = { ref: ["product", y.product_id] };
      q(S.value ? [...X.value.filter((K) => K.ref[1] !== y.product_id), w] : w), fe.value = "", de.value = [];
    }
    function Pe(y) {
      const w = X.value.filter((K) => K.ref[1] !== y);
      q(S.value ? w : void 0);
    }
    async function Ee() {
      for (const y of X.value)
        if (!re.value[y.ref[1]])
          try {
            re.value[y.ref[1]] = (await Q.product(r.catalogId, { id: y.ref[1] })).product.sku;
          } catch {
            re.value[y.ref[1]] = y.ref[1];
          }
    }
    Fe(Ee), me(X, Ee);
    function we(y) {
      const w = y.split(",").map((z) => z.trim()).filter(Boolean);
      if (!w.length) return q(void 0);
      const K = w.map((z) => ({ ref: [u.value, z] }));
      q(S.value ? K : K[0]);
    }
    const Ue = F(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, mt(g.value) ? 10 : 16) : "");
    function he(y) {
      if (!y) return q(void 0);
      q(mt(g.value) ? y : y + ":00Z");
    }
    const ue = F(() => JSON.stringify(r.modelValue ?? null)), oe = F(() => JSON.stringify(r.attribute.config ?? {}));
    function ie(y) {
      const w = y.detail;
      q(w && typeof w == "object" && "value" in w ? w.value : w);
    }
    return (y, w) => {
      const K = _r("FieldControl", !0);
      return i(), c(j, null, [
        S.value && e.attribute.form !== "ref" && !e.editorTag ? (i(), c("div", ai, [
          (i(!0), c(j, null, J(E.value, (z, ae) => (i(), c("div", {
            key: O.value[ae],
            class: "row"
          }, [
            b(K, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": P.value + "-" + ae,
              revision: e.revision,
              "model-value": z,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (ne) => L(ae, ne),
              onValidity: (ne) => R(O.value[ae], ne)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            b(s(D), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (ae + 1),
              onClick: (ne) => A(ae),
              severity: "secondary",
              outlined: ""
            }, {
              default: U(() => [
                b(s(H), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                w[11] || (w[11] = B(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          b(s(D), {
            type: "button",
            disabled: e.disabled,
            onClick: C,
            severity: "secondary",
            outlined: ""
          }, {
            default: U(() => [
              b(s(H), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              w[12] || (w[12] = B(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (i(), M(Se(e.editorTag), {
          key: 1,
          "catalog-id": e.catalogId,
          value: ue.value,
          config: oe.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: ie
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "readonly"])) : e.attribute.form === "bool" ? (i(), c("label", oi, [
          b(s(Fr), {
            "input-id": P.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": w[0] || (w[0] = (z) => q(z))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          f("span", null, T(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (i(), M(s(be), {
          key: 3,
          id: P.value,
          type: "text",
          inputmode: "decimal",
          value: Ve.value,
          disabled: e.disabled,
          onInput: w[1] || (w[1] = (z) => q(z.target.value === "" ? void 0 : z.target.value))
        }, null, 8, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (i(), c("div", ii, [
          b(s(be), {
            id: P.value,
            type: "text",
            inputmode: "decimal",
            value: le.value.amount,
            disabled: e.disabled,
            onInput: w[2] || (w[2] = (z) => ye(z.target.value, le.value.unit))
          }, null, 8, ["id", "value", "disabled"]),
          b(s(Ke), {
            "model-value": le.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": w[3] || (w[3] = (z) => ye(le.value.amount, z)),
            class: "unit",
            options: [...ve.value.map((z) => ({ value: z, label: String(z) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "options"])
        ])) : e.attribute.form === "time" ? (i(), M(s(be), {
          key: 5,
          id: P.value,
          type: s(mt)(e.attribute) ? "date" : "datetime-local",
          value: Ue.value,
          disabled: e.disabled,
          onInput: w[4] || (w[4] = (z) => he(z.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && u.value === "term" ? (i(), M(ei, {
          key: 6,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "onUpdate:modelValue": q
        }, null, 8, ["catalog-id", "attribute", "model-value", "disabled", "revision"])) : e.attribute.form === "ref" && u.value === "product" ? (i(), c("div", ni, [
          ke.value ? (i(), c("div", si, T(ke.value), 1)) : I("", !0),
          X.value.length ? (i(), c("div", li, [
            (i(!0), c(j, null, J(X.value, (z) => (i(), M(s(Ce), {
              key: z.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: U(() => [
                B(T(re.value[z.ref[1]] ?? "…"), 1),
                e.disabled ? I("", !0) : (i(), M(s(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (re.value[z.ref[1]] ?? z.ref[1]),
                  onClick: (ae) => Pe(z.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: U(() => [
                    b(s(H), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          !e.disabled && (S.value || !X.value.length) ? (i(), M(s(Mr), {
            key: 2,
            "input-id": P.value,
            modelValue: fe.value,
            "onUpdate:modelValue": w[5] || (w[5] = (z) => fe.value = z),
            suggestions: de.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: je,
            onItemSelect: w[6] || (w[6] = (z) => Ie(z.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : I("", !0)
        ])) : e.attribute.form === "ref" && u.value === "component" && !e.linkTag ? (i(), c("div", {
          key: 8,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          S.value ? (i(), c("div", pi, [
            (i(!0), c(j, null, J(X.value, (z) => (i(), M(s(Ce), {
              key: z.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: U(() => [
                w[13] || (w[13] = B("Linked component", -1)),
                e.disabled ? I("", !0) : (i(), M(s(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (ae) => Pe(z.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: U(() => [
                    b(s(H), {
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
            value: JSON.stringify({ thread_id: S.value ? "" : X.value[0]?.ref[1] ?? "" }),
            onChange: d
          }, null, 40, di)) : (i(), c("span", ui, "Component picker is loading."))
        ], 8, ci)) : e.attribute.form === "ref" && e.linkTag ? (i(), M(Se(e.linkTag), {
          key: 9,
          "catalog-id": e.catalogId,
          kind: u.value,
          value: ue.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: ie
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "readonly"])) : e.attribute.form === "ref" ? (i(), M(s(be), {
          key: 10,
          id: P.value,
          value: h.value.join(", "),
          disabled: e.disabled,
          placeholder: u.value + " id",
          onInput: w[7] || (w[7] = (z) => we(z.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (i(), M(s(Ot), {
          key: 11,
          id: P.value,
          rows: "3",
          value: te.value,
          "aria-invalid": !!W.value,
          disabled: e.disabled,
          onInput: w[8] || (w[8] = (z) => se(z.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "aria-invalid", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && pe.value.length > 80 ? (i(), M(s(Ot), {
          key: 12,
          id: P.value,
          rows: "3",
          value: pe.value,
          disabled: e.disabled,
          onInput: w[9] || (w[9] = (z) => q(z.target.value))
        }, null, 8, ["id", "value", "disabled"])) : (i(), M(s(be), {
          key: 13,
          id: P.value,
          class: Re({ mono: e.attribute.type.endsWith(":identifier") }),
          type: "text",
          value: pe.value,
          disabled: e.disabled,
          onInput: w[10] || (w[10] = (z) => q(z.target.value))
        }, null, 8, ["id", "class", "value", "disabled"])),
        W.value ? (i(), c("span", mi, T(W.value), 1)) : I("", !0),
        e.attribute.form === "ref" && e.detailTag ? (i(!0), c(j, { key: 15 }, J(s(Xe)(e.attribute, e.modelValue), (z) => (i(), M(Se(e.detailTag), {
          key: z.ref[1],
          "catalog-id": e.catalogId,
          kind: u.value,
          target: z.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : I("", !0)
      ], 64);
    };
  }
}), fi = { class: "kx-head" }, hi = { class: "kx-head-icon" }, gi = { class: "kx-head-text" }, bi = { class: "pim-title-line" }, xi = ["title"], yi = { class: "mono" }, ki = { class: "kx-head-sub" }, wi = { class: "kx-head-actions" }, _i = {
  key: 1,
  class: "muted small",
  role: "status"
}, Ci = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Si = { class: "small muted" }, $i = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Vi = {
  key: 2,
  class: "kx-loading"
}, Ei = {
  key: 0,
  class: "pim-lineage small muted"
}, zi = { key: 0 }, Oi = { class: "form pim-product-form" }, Ai = ["data-aspect"], Ti = { class: "pim-aspect-head" }, Ii = { class: "pim-fields" }, Pi = { class: "pim-f-label" }, Li = ["for"], Ri = ["title", "aria-label"], Ni = {
  key: 0,
  class: "pim-f-note on"
}, ji = {
  key: 1,
  class: "pim-f-note"
}, Ui = {
  key: 0,
  class: "pim-extension-panel"
}, Mi = { class: "pim-stack" }, Fi = { class: "pim-table" }, qi = { class: "pim-group-head" }, Bi = { class: "pim-card-body pad pim-stack history" }, Hi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Di = {
  key: 1,
  class: "muted small"
}, Ji = {
  key: 2,
  class: "muted small",
  role: "status"
}, Wi = ["title"], Ki = {
  key: 0,
  class: "muted small"
}, Yi = { class: "muted small" }, Gi = { key: 0 }, Qi = { class: "pim-table" }, Xi = { class: "pim-group-head" }, Zi = { class: "pim-card-body pad pim-stack" }, en = {
  key: 0,
  class: "muted small"
}, tn = {
  key: 1,
  class: "muted small"
}, rn = { class: "muted small" }, an = {
  key: 2,
  class: "small muted pim-findings"
}, on = /* @__PURE__ */ xe({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = _(null), a = _(null), o = _($t()), d = _([]), g = _(0), u = _({}), h = _(/* @__PURE__ */ new Map()), S = _(""), P = _(!1), E = _(!1), O = _(""), $ = _(""), N = _(""), L = _(null), C = He(), k = _(/* @__PURE__ */ new Set());
    function R(m, x) {
      x ? k.value.delete(q(m)) : k.value.add(q(m));
    }
    const A = F(() => a.value?.product), te = F(() => {
      const m = a.value?.values["core.name"]?.value;
      return typeof m == "string" && m.trim() ? m : A.value?.sku || "Untitled product";
    }), W = F(() => r.value && A.value ? r.value.families[A.value.family] : void 0), G = F(() => {
      if (!r.value || !A.value || !a.value) return [];
      const m = A.value.product_id, x = a.value.values, v = /* @__PURE__ */ new Map();
      for (const [V, Z] of Object.entries(r.value.attributes)) {
        if (x[V]?.owner !== m) continue;
        const ce = V.split(".")[0];
        v.has(ce) || v.set(ce, []), v.get(ce).push([V, Z]);
      }
      const p = /* @__PURE__ */ new Map();
      for (const V of r.value.declaration.aspects ?? []) {
        p.set(V.namespace, p.size);
        for (const Z of V.attributes ?? []) p.set(V.namespace + "." + Z.code, p.size);
      }
      const n = (V) => p.get(V) ?? Number.MAX_SAFE_INTEGER, l = (V, Z) => n(V) - n(Z) || V.localeCompare(Z);
      return [...v.entries()].sort(([V], [Z]) => l(V, Z)).map(([V, Z]) => ({ aspect: V, attributes: Z.sort(([ce], [ze]) => l(ce, ze)) }));
    }), se = F(() => r.value?.dimensions ?? []);
    function q(m) {
      return ti(m, r.value?.attributes[m]?.scope ?? [], u.value);
    }
    function pe(m) {
      const x = h.value.get(q(m));
      return x ? x.clear ? void 0 : x.value : a.value?.values[m]?.value;
    }
    function Ve(m) {
      const x = a.value?.values[m];
      return !x || h.value.has(q(m)) ? "" : x.state === "inherited" ? "inherited" : x.state === "fallback" ? "falls back" : x.state === "default" ? "default" : x.state === "cleared" ? "intentionally empty" : x.source ? "from " + x.source : "";
    }
    function ve(m) {
      const x = a.value?.values[m];
      return !r.value?.access.write || !!x && x.state === "inherited";
    }
    function le(m, x) {
      h.value.size || (L.value = A.value?.version ?? null), x === void 0 || x === "" ? h.value.set(q(m), { clear: !0 }) : h.value.set(q(m), { value: x }), h.value = new Map(h.value);
    }
    function ye(m) {
      h.value.delete(q(m)), h.value = new Map(h.value), k.value.delete(q(m)), h.value.size || (L.value = null);
    }
    function fe() {
      h.value = /* @__PURE__ */ new Map(), k.value.clear(), L.value = null, re();
    }
    function de(m) {
      if (!r.value) return [];
      const x = lo(W.value, m), v = co(r.value, x);
      return v.length ? v : x;
    }
    function ke(m, x) {
      const v = [], p = Ve(m);
      return p && v.push(p), x.cardinality !== "one" && v.push(x.cardinality === "set" ? "several" : "in order"), x.scope.length && v.push("per " + x.scope.join(" and ")), v.join(" · ");
    }
    async function X() {
      if (!(!A.value || !r.value || k.value.size)) {
        P.value = !0, S.value = "", O.value = "";
        try {
          const m = [], x = [];
          for (const [l, V] of h.value) {
            const [Z, ce] = l.split("|"), ze = r.value.attributes[Z], Oe = { attr: Z }, Me = JSON.parse(ce), ct = {};
            for (const pt of ze.scope) Me[pt] && (ct[pt] = Me[pt]);
            Object.keys(ct).length && (Oe.ctx = ct), V.clear ? x.push(Oe) : m.push({ ...Oe, value: V.value });
          }
          const v = { product: { id: A.value.product_id }, expect_version: L.value ?? A.value.version };
          m.length && (v.set = m), x.length && (v.clear = x);
          const n = (await Q.apply(t.catalogId, [v])).outcomes[0];
          if (n?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!n || n.outcome !== "updated" && n.outcome !== "unchanged")
            throw new Error(n?.findings?.map((l) => l.message ?? l.code).join("; ") || n?.outcome || "not saved");
          h.value = /* @__PURE__ */ new Map(), L.value = null, O.value = n.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${n.version}`, setTimeout(() => {
            h.value.size === 0 && (O.value = "");
          }, 4e3), await re();
        } catch (m) {
          S.value = m instanceof Error ? m.message : "Could not save.";
        } finally {
          P.value = !1;
        }
      }
    }
    async function re() {
      const m = C();
      E.value = !0;
      const x = { ...u.value };
      S.value = "";
      try {
        const v = await Q.schema(t.catalogId);
        if (!m()) return;
        for (const l of v.dimensions) x[l.name] || (x[l.name] = l.members[0]);
        const p = await Q.product(t.catalogId, { id: t.productId }, Object.keys(x).length ? x : void 0);
        if (!m()) return;
        u.value = x, r.value = v, a.value = p, o.value = cr(v), ae(), w(), N.value || (N.value = (await Q.catalogSummary(t.catalogId)).title), !$.value && G.value.length && ($.value = G.value[0].aspect);
        const n = await Promise.all(to(o.value).map(async (l) => await Ne(l) ? l : null));
        if (!m()) return;
        d.value = n.filter((l) => l !== null);
      } catch (v) {
        if (!m()) return;
        S.value = v instanceof Error ? v.message : "Could not load the product.";
      } finally {
        m() && (E.value = !1);
      }
    }
    function je(m) {
      const x = o.value.editors[m.type];
      return x && d.value.includes(x) ? x : void 0;
    }
    function Ie(m) {
      const x = o.value.links[it(m)]?.picker;
      return x && d.value.includes(x) ? x : void 0;
    }
    function Pe(m) {
      const x = o.value.links[it(m)]?.detail;
      return x && d.value.includes(x) ? x : void 0;
    }
    function Ee(m, x) {
      u.value = { ...u.value, [m]: x }, re();
    }
    const we = _(null);
    function Ue(m) {
      $.value = m, we.value?.querySelector(`[data-aspect="${m}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const he = F(() => Object.entries(a.value?.readiness ?? {})), ue = _([]), oe = _({}), ie = _(""), y = _("");
    async function w() {
      ie.value = "", y.value = "";
      try {
        ue.value = (await Q.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (m) {
        ie.value = m instanceof Error ? m.message : "Could not load history.";
        return;
      }
      try {
        oe.value = await Q.principalLabels(ue.value.map((m) => m.actor));
      } catch (m) {
        y.value = m instanceof Error ? m.message : "Could not load names.";
      }
    }
    function K(m) {
      if (m.kind === "value" || m.attribute)
        return po(m.attribute ? ee(m.attribute) : "value", m.before, m.after);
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
          return ee(m.kind);
      }
    }
    const z = _([]);
    async function ae() {
      const m = [];
      let x = A.value?.parent_id;
      for (; x; )
        try {
          const v = await Q.product(t.catalogId, { id: x });
          m.unshift({ product_id: v.product.product_id, sku: v.product.sku }), x = v.product.parent_id;
        } catch {
          break;
        }
      z.value = m;
    }
    function ne(m) {
      const x = m.context ? ` for ${m.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", v = m.attribute ? ee(m.attribute) : "";
      return m.code === "missing" ? `${v} is missing${x}` : m.code === "not_authored" ? `${v} needs its own value${x}, not a fallback` : m.code === "check_unavailable" ? "A check could not run" : m.message ?? `${m.code ?? "finding"} ${v}${x}`;
    }
    const lt = Be(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), g.value++, h.value.size === 0 && re();
    });
    return st(re), Te(() => {
      lt(), C();
    }), (m, x) => (i(), c(j, null, [
      f("header", fi, [
        b(s(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (N.value || "catalog"),
          onClick: x[0] || (x[0] = (v) => s($e)({ name: "catalog", id: e.catalogId }))
        }, {
          default: U(() => [
            b(s(H), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        f("div", hi, [
          b(s(H), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        f("div", gi, [
          f("div", bi, [
            f("h1", {
              class: "kx-title pim-one-line",
              title: te.value
            }, T(te.value), 9, xi),
            A.value ? (i(), c(j, { key: 0 }, [
              f("code", yi, T(A.value.sku), 1),
              b(s(Ce), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: s(ee)(A.value.family)
              }, null, 8, ["value"]),
              b(s(Ce), {
                class: "kx-tag-sm",
                severity: A.value.status === "active" ? "success" : A.value.status === "draft" ? "warn" : "secondary",
                value: A.value.status
              }, null, 8, ["severity", "value"])
            ], 64)) : I("", !0)
          ]),
          f("p", ki, T([N.value || "Catalog", A.value ? "Version " + A.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        f("div", wi, [
          h.value.size ? (i(), M(s(Ce), {
            key: 0,
            class: "kx-tag-sm",
            severity: "warn",
            value: "Unsaved changes"
          })) : O.value ? (i(), c("span", _i, T(O.value), 1)) : I("", !0),
          (i(!0), c(j, null, J(o.value.actions.filter((v) => v.target === "product"), (v) => (i(), c(j, {
            key: v.tag
          }, [
            A.value && d.value.includes(v.tag) ? (i(), M(Se(v.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([A.value.product_id]),
              target: "product",
              onNavigate: s(yt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : I("", !0)
          ], 64))), 128)),
          r.value?.access.write ? (i(), M(s(D), {
            key: 2,
            type: "button",
            disabled: !h.value.size || P.value,
            onClick: fe,
            severity: "secondary",
            outlined: ""
          }, {
            default: U(() => [
              b(s(H), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              x[2] || (x[2] = B(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0),
          r.value?.access.write ? (i(), M(s(D), {
            key: 3,
            type: "button",
            disabled: !h.value.size || P.value || E.value || k.value.size > 0,
            onClick: X
          }, {
            default: U(() => [...x[3] || (x[3] = [
              B("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ])
      ]),
      A.value && r.value ? (i(), c("div", Ci, [
        b(s(Rr), {
          value: $.value,
          "onUpdate:value": x[1] || (x[1] = (v) => Ue(String(v)))
        }, {
          default: U(() => [
            b(s(Nr), null, {
              default: U(() => [
                (i(!0), c(j, null, J(G.value, (v) => (i(), M(s(jr), {
                  key: v.aspect,
                  value: v.aspect
                }, {
                  default: U(() => [
                    B(T(s(ee)(v.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (i(!0), c(j, null, J(se.value, (v) => (i(), c("label", {
          key: v.name,
          class: "row"
        }, [
          f("span", Si, T(s(ee)(v.name)), 1),
          b(s(Ur), {
            "model-value": u.value[v.name],
            options: v.members,
            "allow-empty": !1,
            "aria-label": v.name,
            "onUpdate:modelValue": (p) => Ee(v.name, p)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : I("", !0),
      S.value ? (i(), c("div", $i, T(S.value), 1)) : I("", !0),
      !A.value || !r.value ? (i(), c("div", Vi, "Loading…")) : (i(), c(j, { key: 3 }, [
        z.value.length ? (i(), c("div", Ei, [
          x[4] || (x[4] = B(" Belongs to ", -1)),
          (i(!0), c(j, null, J(z.value, (v, p) => (i(), c(j, {
            key: v.product_id
          }, [
            b(s(D), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: v.sku,
              onClick: (n) => s($e)({ name: "product", id: e.catalogId, product: v.product_id })
            }, null, 8, ["label", "onClick"]),
            p < z.value.length - 1 ? (i(), c("span", zi, " › ")) : I("", !0)
          ], 64))), 128))
        ])) : I("", !0),
        f("div", {
          ref_key: "editorEl",
          ref: we,
          class: "pim-editor"
        }, [
          f("section", Oi, [
            G.value.length === 0 ? (i(), M(at, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : I("", !0),
            (i(!0), c(j, null, J(G.value, (v) => (i(), c("section", {
              key: v.aspect,
              class: "pim-aspect",
              "data-aspect": v.aspect
            }, [
              f("header", Ti, [
                f("h3", null, T(s(ee)(v.aspect)), 1)
              ]),
              f("div", Ii, [
                (i(!0), c(j, null, J(v.attributes, ([p, n]) => (i(), c("div", {
                  key: p,
                  class: Re(["pim-f", ["pim-w-" + n.width, { dirty: h.value.has(q(p)), locked: ve(p) }]])
                }, [
                  f("div", Pi, [
                    f("label", {
                      for: "f-" + n.id
                    }, [
                      B(T(s(ee)(p)), 1),
                      de(p).length ? (i(), c("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + de(p).join(", "),
                        "aria-label": "required for " + de(p).join(", ")
                      }, "*", 8, Ri)) : I("", !0)
                    ], 8, Li),
                    h.value.has(q(p)) ? (i(), c("span", Ni, "edited")) : ke(p, n) ? (i(), c("span", ji, T(ke(p, n)), 1)) : I("", !0),
                    h.value.has(q(p)) ? (i(), M(s(D), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + s(ee)(p),
                      title: "Revert",
                      disabled: P.value,
                      onClick: (l) => ye(p),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: U(() => [
                        b(s(H), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : I("", !0)
                  ]),
                  b(vi, {
                    "catalog-id": e.catalogId,
                    revision: g.value,
                    attribute: n,
                    "model-value": pe(p),
                    "editor-tag": je(n),
                    "link-tag": Ie(n),
                    disabled: P.value || E.value || ve(p),
                    context: u.value,
                    "detail-tag": Pe(n),
                    onValidity: (l) => R(p, l),
                    "onUpdate:modelValue": (l) => le(p, l)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "context", "detail-tag", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Ai))), 128)),
            (i(!0), c(j, null, J(o.value.panels, (v) => (i(), c(j, {
              key: v.tag
            }, [
              d.value.includes(v.tag) ? (i(), c("section", Ui, [
                (i(), M(Se(v.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": A.value.product_id,
                  family: A.value.family,
                  onNavigate: s(yt)
                }, null, 40, ["catalog-id", "product-id", "family", "onNavigate"]))
              ])) : I("", !0)
            ], 64))), 128))
          ]),
          f("aside", Mi, [
            f("div", Fi, [
              f("div", qi, [
                b(s(H), { icon: "tabler:history" }),
                x[5] || (x[5] = f("h3", null, "History", -1)),
                b(s(Ce), {
                  class: "kx-tag-sm",
                  severity: "secondary",
                  value: String(ue.value.length)
                }, null, 8, ["value"])
              ]),
              f("div", Bi, [
                ie.value ? (i(), c("div", Hi, T(ie.value), 1)) : ue.value.length === 0 ? (i(), c("div", Di, "No changes recorded yet.")) : I("", !0),
                y.value ? (i(), c("div", Ji, "Names unavailable: " + T(y.value), 1)) : I("", !0),
                (i(!0), c(j, null, J(ue.value, (v) => (i(), c("div", {
                  key: v.seq + ":" + v.n,
                  class: "pim-history-row"
                }, [
                  f("div", {
                    title: K(v) + (v.ctx ? " · " + v.ctx : "")
                  }, [
                    B(T(K(v)), 1),
                    v.ctx ? (i(), c("span", Ki, " · " + T(v.ctx), 1)) : I("", !0)
                  ], 8, Wi),
                  f("div", Yi, [
                    B(T(oe.value[v.actor] ?? s(Vt)(v.actor, "Person")), 1),
                    v.source ? (i(), c("span", Gi, " via " + T(v.source), 1)) : I("", !0),
                    B(" · " + T(s(no)(v.at)), 1)
                  ])
                ]))), 128))
              ])
            ]),
            f("div", Qi, [
              f("div", Xi, [
                b(s(H), { icon: "tabler:circle-check" }),
                x[6] || (x[6] = f("h3", null, "Readiness", -1)),
                b(s(Ce), {
                  class: "kx-tag-sm",
                  severity: "secondary",
                  value: String(he.value.length)
                }, null, 8, ["value"])
              ]),
              f("div", Zi, [
                A.value.is_item ? he.value.length === 0 ? (i(), c("div", tn, "No requirement sets.")) : I("", !0) : (i(), c("div", en, "Readiness is evaluated on items.")),
                (i(!0), c(j, null, J(he.value, ([v, p]) => (i(), c("div", {
                  key: v,
                  class: "row"
                }, [
                  f("span", {
                    class: Re(["pim-dot", p.length ? "bad" : "ok"])
                  }, null, 2),
                  f("span", null, T(v), 1),
                  f("span", rn, T(p.length ? p.length + " to fix" : "ready"), 1)
                ]))), 128)),
                he.value.some(([, v]) => v.length) ? (i(), c("ul", an, [
                  (i(!0), c(j, null, J(he.value, ([v, p]) => (i(), c(j, { key: v }, [
                    (i(!0), c(j, null, J(p, (n, l) => (i(), c("li", {
                      key: v + l
                    }, T(ne(n)), 1))), 128))
                  ], 64))), 128))
                ])) : I("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), nn = { class: "pim-page" }, sn = /* @__PURE__ */ xe({
  __name: "PimApp",
  setup(e) {
    const t = Ea(), r = za();
    function a(g) {
      return String(g ?? "").replace(/^\/+|\/+$/g, "");
    }
    me(() => t.value?.route, (g) => {
      const u = a(g);
      xt.view = sr(u);
    }, { immediate: !0 });
    const o = Ia((g) => {
      r("navigate", { route: g });
    });
    Te(o);
    const d = F(() => xt.view);
    return (g, u) => (i(), c("div", nn, [
      d.value.name === "catalogs" ? (i(), M(Xa, { key: 0 })) : d.value.name === "catalog" ? (i(), M(Wo, {
        key: d.value.id,
        "catalog-id": d.value.id
      }, null, 8, ["catalog-id"])) : (i(), M(on, {
        key: d.value.id + d.value.product,
        "catalog-id": d.value.id,
        "product-id": d.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), ln = ':root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;background:color-mix(in srgb,currentColor 10%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-500);color:var(--p-danger-contrast-color);border-color:var(--p-danger-500)}.kx-btn-danger:hover:not(:disabled){filter:brightness(1.07)}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-choices{display:flex;flex-wrap:wrap;gap:6px 12px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions{width:100%;margin-left:0}.kx-head-actions .search{flex:1 0 100%;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}', cn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, pn = {
  wippy: cn
};
class pr extends Aa {
  static get wippyConfig() {
    return {
      propsSchema: pn.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: ln
    };
  }
  static get vueConfig() {
    return { rootComponent: sn, plugins: [ta] };
  }
}
async function Pn() {
  return pr;
}
zr(import.meta.url, pr);
export {
  Pn as webComponent
};
