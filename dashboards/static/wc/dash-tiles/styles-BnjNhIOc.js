import { ref as Ne, createApp as hr, inject as Yt, defineComponent as Ht, watch as Wt, nextTick as fr, h as ze, computed as ie, shallowRef as zt, onScopeDispose as mr } from "vue";
import { addCollection as vr } from "@iconify/vue";
import { config as At, addIcons as gr, on as br, applyThemeMode as We, host as _r, hostCss as yr, loadCss as wr } from "@wippy-fe/proxy";
import { getActivePinia as xr, createPinia as kr, setActivePinia as Sr } from "pinia";
var mt = "data-wippy-visible";
function Rt(e) {
  const t = e.getAttribute(mt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var Tr = Object.defineProperty, zr = (e, t, r) => t in e ? Tr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, P = (e, t, r) => zr(e, typeof t != "symbol" ? t + "" : t, r), Ar = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], Rr = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Et(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function Er(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [a, s] of Object.entries(r)) {
        if ((a === "@light" || a === "@dark") && s && typeof s == "object") {
          for (const [o, d] of Object.entries(s)) {
            const i = typeof d == "string" ? Et(o) : null;
            i && t.add(i);
          }
          continue;
        }
        const n = typeof s == "string" ? Et(a) : null;
        n && t.add(n);
      }
  return [...t].sort();
}
function Cr(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${Rr} {
${t}
}`;
}
function Or(e, t) {
  const r = Cr(t);
  r && Kt(e, r, "@wippy-fe/css-variables-bridge");
}
function Mr(e, t) {
  const a = (t ?? Ar).map(async (s) => {
    const n = yr[s];
    if (!n)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${s}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await wr(n);
    } catch (o) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${s}" (${n}):`, o), null;
    }
  });
  return Promise.all(a).then((s) => {
    for (const n of s) {
      if (!n)
        continue;
      const o = document.createElement("style");
      o.textContent = n, o.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(o);
    }
  });
}
function Ir(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function Kt(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const s = new CSSStyleSheet();
    s.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, s];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function Vr(e, t) {
  Kt(e, t, "@wippy-fe/custom-css");
}
function Jt(e) {
  return e.__wippyHost ?? null;
}
function Pr(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function jr(e, t, r) {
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
function ct(e, t) {
  const r = {}, a = [];
  for (const [s, n] of Object.entries(t.properties)) {
    const o = e.getAttribute(s), d = Pr(s);
    if (o === null) {
      n.default !== void 0 && (r[d] = n.default);
      continue;
    }
    const i = jr(s, o, n);
    i.error ? a.push(i.error) : r[d] = i.value;
  }
  return { props: r, errors: a };
}
var Lr = class {
  constructor(e, t) {
    P(this, "_props"), P(this, "_errors"), P(this, "_content"), P(this, "_hostVisibility"), P(this, "_propsListeners", /* @__PURE__ */ new Set()), P(this, "_contentListeners", /* @__PURE__ */ new Set()), P(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), P(this, "_disposed", !1), P(this, "_emitToDom"), P(this, "props"), P(this, "events"), P(this, "content"), P(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(a, s) {
        return r._subscribeProps(a, s);
      }
    }, this.events = {
      emit(a, s) {
        r._disposed || r._emitToDom(a, s);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(a, s) {
        return r._subscribeContent(a, s);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(a, s) {
        return r._subscribeHostVisibility(a, s);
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
}, $r = class extends HTMLElement {
  constructor() {
    super(), P(this, "_internals"), P(this, "_contentObserver", null), P(this, "_initialized", !1), P(this, "_container", null), P(this, "_reactive", null), P(this, "_lastProps", null), P(this, "_lastErrors", []), P(this, "_lastContent", null), P(this, "_themeUnsub", null), P(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Rt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, mt])];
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
    return Jt(this);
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
        const n = ct(this, e.propsSchema);
        e.validateProps && n.errors.push(...e.validateProps(n.props)), r = n.props, a = n.errors, this._lastProps = r, this._lastErrors = a;
      }
      const s = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = s), this._reactive = new Lr(
        { props: r, errors: a, content: s, hasContent: t, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    this._internals.states.add("loading");
    try {
      const e = this.constructor.wippyConfig, t = this._initialized, r = this.shadowRoot ?? this.attachShadow({ mode: e.shadowMode ?? "open" });
      let a;
      if (t)
        a = this._container;
      else {
        this.onInit(r), e.inlineCss && Ir(r, e.inlineCss);
        try {
          const g = At?.theming, b = Er(
            g?.global?.cssVariables,
            g?.children?.cssVariables
          );
          Or(r, b);
        } catch {
        }
        if (e.customCss !== !1)
          try {
            const g = At?.theming, b = [g?.global?.customCSS, g?.children?.customCSS].filter(Boolean).join(`
`);
            b && Vr(r, b);
          } catch {
          }
        (e.hostCssKeys === void 0 || e.hostCssKeys.length > 0) && Mr(r, e.hostCssKeys), a = document.createElement("div"), a.setAttribute("data-wippy-theme-root", "");
        const i = e.containerClasses ?? [];
        i.length > 0 && a.classList.add(...i), r.appendChild(a), this._container = a, gr(vr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = br("@theme", (i) => this._applyTheme(i)));
      const { props: s, errors: n } = ct(this, e.propsSchema);
      e.validateProps && n.push(...e.validateProps(s));
      const o = s;
      this._lastProps = o, this._lastErrors = n;
      let d = null;
      e.contentTemplate && (d = this._extractContent(e.contentTemplate), this._lastContent = d, this._contentObserver = new MutationObserver(() => {
        const i = this._extractContent(e.contentTemplate);
        this._lastContent = i, this._reactive?.notifyContent(i), this.onContentChanged(i);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(r, a, o, n, d, t), this._internals.states.delete("loading"), this._internals.states.add("ready"), t || (this._initialized = !0), this.onReady(), this.emitEvent("load");
    } catch (e) {
      this.onError(e), this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
        message: e instanceof Error ? e.message : String(e),
        error: e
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
  _applyTheme(e = _r.getThemeMode?.()) {
    We(e, this), this._container && We(e, this._container);
  }
  disconnectedCallback() {
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), We("auto", this), this._container && We("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), this.emitEvent("unload"), this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus;
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === mt) {
      const d = this._hostVisible, i = Rt(this);
      if (i === d)
        return;
      this._hostVisible = i, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(i, d), this.onHostVisibilityChanged(i, d));
      return;
    }
    const a = this.constructor.wippyConfig, { props: s, errors: n } = ct(this, a.propsSchema);
    a.validateProps && n.push(...a.validateProps(s));
    const o = s;
    this._lastProps = o, this._lastErrors = n, this._reactive?.notifyProps(o, n), this.onPropsChanged(o, n);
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
function Dr(e) {
  return e.__wippyHostBus ?? null;
}
function Nr(e) {
  return e.dataset.wippyPanelId ?? null;
}
var qr = Object.defineProperty, Ur = (e, t, r) => t in e ? qr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, je = (e, t, r) => Ur(e, typeof t != "symbol" ? t + "" : t, r), Gt = /* @__PURE__ */ Symbol("wippy:emit"), Qt = /* @__PURE__ */ Symbol("wippy:props"), Fr = /* @__PURE__ */ Symbol("wippy:props_error"), Br = /* @__PURE__ */ Symbol("wippy:content"), Yr = /* @__PURE__ */ Symbol("wippy:panel-id"), Hr = /* @__PURE__ */ Symbol("wippy:layout-bus"), Wr = /* @__PURE__ */ Symbol("wippy:host"), Kr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Jr() {
  const e = Yt(Qt);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Gr() {
  const e = Yt(Gt);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
var rs = class extends $r {
  constructor() {
    super(...arguments), je(this, "_vueApp", null), je(this, "_propsRef", Ne({})), je(this, "_errorsRef", Ne([])), je(this, "_contentRef", Ne(null)), je(this, "_hostVisibilityRef", Ne(null)), je(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  onMount(e, t, r, a, s, n) {
    const o = this.constructor.vueConfig;
    this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = s ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const g of a)
      this.emitEvent("invalid", { message: g });
    const d = new AbortController();
    this._bridgeAbort = d, this.reactive.props.subscribe((g, b) => {
      this._propsRef.value = g, this._errorsRef.value = [...b];
      for (const S of b)
        this.emitEvent("invalid", { message: S });
    }, { signal: d.signal }), this.reactive.content && this.reactive.content.subscribe((g) => {
      this._contentRef.value = g;
    }, { signal: d.signal }), this.reactive.hostVisibility.subscribe((g) => {
      this._hostVisibilityRef.value = g;
    }, { signal: d.signal });
    const i = (g) => {
      if (d.signal.aborted)
        return;
      const b = xr(), S = hr(g.rootComponent);
      this._vueApp = S;
      const w = kr();
      if (g.piniaPlugins)
        for (const T of g.piniaPlugins)
          w.use(T);
      if (S.use(w), g.plugins)
        for (const T of g.plugins)
          S.use(T);
      S.provide(Qt, this._propsRef), S.provide(Fr, this._errorsRef), S.provide(Gt, this.emitEvent.bind(this)), S.provide(Br, this._contentRef), S.provide(Kr, this._hostVisibilityRef), S.provide(Yr, Nr(this)), S.provide(Hr, Dr(this)), S.provide(Wr, Jt(this)), g.providers && g.providers(S, this), S.mount(t), b && Sr(b);
    };
    if (o.rootComponent)
      i(o);
    else if (o.lazyConfig) {
      const g = document.createElement("wippy-loading");
      g.setAttribute("no-bg", ""), t.appendChild(g), o.lazyConfig().then((b) => {
        d.signal.aborted || (g.remove(), i(b));
      }).catch((b) => {
        if (d.signal.aborted)
          return;
        const S = b instanceof Error ? b.message : String(b), w = document.createElement("wippy-error");
        w.setAttribute("title", "Failed to load"), w.setAttribute("message", S), g.replaceWith(w), this.emitEvent("error", { message: S });
      });
    } else
      throw new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._vueApp && (this._vueApp.unmount(), this._vueApp = null);
  }
};
function dt(e) {
  return e === "replace" ? "replace" : "keep";
}
function Qr(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Xr(e) {
  const t = Qr(e) ? e : {};
  return { refreshing: dt(t.refreshing), computing: dt(t.computing), error: dt(t.error) };
}
function Zr(e, t, r) {
  switch (e) {
    case "ready":
      return { panel: null, mark: null };
    case "denied":
    case "empty":
    case "loading":
      return { panel: e, mark: null };
    case "refreshing":
    case "computing":
    case "error":
      return t ? r[e] === "replace" ? { panel: e, mark: null } : { panel: null, mark: e } : { panel: e === "refreshing" ? "loading" : e, mark: null };
  }
}
const Ct = {
  type: "object",
  properties: {
    "tile-id": { type: "string", default: "", description: "Tile id in the page." },
    "request-id": { type: "string", default: "", description: "A new id for each configuration. The board sets it last, and the tile starts work only when it is set." },
    "data-sources": { type: "object", description: "Map from input name to { url, args, live, epoch, refresh }. `live` holds refresh_ms, signal, version and subscribe. `refresh` is a counter: a higher value reads the input once." },
    actions: { type: "object", description: "Map from action name to { url, confirm, allowed, params }. `params` is set only for an action that asks for the facts of its tile." },
    fields: { type: "object", description: "Map from the tile field names to data field names." },
    options: { type: "object", description: "Tile options." },
    params: { type: "object", description: "Current values of the page parameters the tile declares." },
    mode: { type: "string", default: "view", description: "view or edit." },
    "size-class": { type: "string", default: "compact", description: "compact, medium or expanded: the width class of the tile element, set by the board from the size_classes of the claim." },
    "state-display": { type: "object", description: "Effective state display preference { refreshing, computing, error }, each keep or replace. Set only on a tile whose claim has draws_states." }
  }
};
function xe(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Le(e) {
  if (xe(e))
    return e;
  if (typeof e == "string" && e.trim() !== "")
    try {
      const t = JSON.parse(e);
      return xe(t) ? t : null;
    } catch {
      return null;
    }
  return null;
}
function Te(e, t) {
  if (t in e)
    return e[t];
  const r = t.replace(/-([a-z])/g, (a, s) => s.toUpperCase());
  return e[r];
}
function pt(e, t) {
  return typeof e == "string" ? e : t;
}
function ea(e) {
  const t = xe(e) ? e : {}, r = ta(t.live), a = t.refresh_ms ?? r?.refresh_ms, s = t.live_topic ?? r?.signal?.topic;
  return {
    url: typeof t.url == "string" ? t.url : "",
    args: xe(t.args) ? t.args : {},
    refresh_ms: typeof a == "number" && Number.isFinite(a) && a > 0 ? a : null,
    live_topic: typeof s == "string" && s !== "" ? s : null,
    ...r ? { live: r } : {},
    ...t.required === !1 ? { required: !1 } : {},
    ...typeof t.epoch == "number" && t.epoch > 0 ? { epoch: t.epoch } : {},
    ...typeof t.refresh == "number" && Number.isInteger(t.refresh) && t.refresh > 0 ? { refresh: t.refresh } : {}
  };
}
function ta(e) {
  if (!xe(e))
    return null;
  const t = {};
  if (typeof e.refresh_ms == "number" && Number.isFinite(e.refresh_ms) && e.refresh_ms > 0 && (t.refresh_ms = e.refresh_ms), xe(e.signal) && typeof e.signal.topic == "string" && e.signal.topic !== "" && (t.signal = { topic: e.signal.topic }), xe(e.subscribe) && typeof e.subscribe.url == "string" && e.subscribe.url !== "" && (t.subscribe = { url: e.subscribe.url }), xe(e.version) && typeof e.version.poll_ms == "number" && Number.isFinite(e.version.poll_ms) && e.version.poll_ms > 0 && (t.version = { poll_ms: e.version.poll_ms }), e.stream === !1)
    t.stream = !1;
  else if (xe(e.stream)) {
    const r = {};
    Array.isArray(e.stream.modes) && (r.modes = e.stream.modes.filter((a) => typeof a == "string")), typeof e.stream.max_rate_hz == "number" && Number.isFinite(e.stream.max_rate_hz) && e.stream.max_rate_hz > 0 && (r.max_rate_hz = e.stream.max_rate_hz), t.stream = r;
  }
  return t;
}
function ra(e) {
  const t = xe(e) ? e : {};
  return {
    url: typeof t.url == "string" ? t.url : "",
    confirm: t.confirm === !0,
    allowed: t.allowed === !0,
    ...xe(t.params) ? { params: t.params } : {}
  };
}
function aa(e) {
  const t = Le(Te(e, "data-sources")) ?? {}, r = Le(Te(e, "actions")) ?? {}, a = {};
  for (const [n, o] of Object.entries(t))
    a[n] = ea(o);
  const s = {};
  for (const [n, o] of Object.entries(r))
    s[n] = ra(o);
  return {
    tileId: pt(Te(e, "tile-id"), ""),
    requestId: pt(Te(e, "request-id"), ""),
    dataSources: a,
    actions: s,
    fields: Le(Te(e, "fields")) ?? {},
    options: Le(Te(e, "options")) ?? {},
    params: Le(Te(e, "params")) ?? {},
    mode: pt(Te(e, "mode"), "view") || "view",
    sizeClass: sa(Te(e, "size-class")),
    stateDisplay: Xr(Le(Te(e, "state-display")))
  };
}
function sa(e) {
  return e === "medium" || e === "expanded" ? e : "compact";
}
function ia(e, t) {
  const r = e[t], a = Array.isArray(r) && r.length === 1 ? r[0] : r;
  return typeof a == "string" && a !== "" ? a : t;
}
function Xt(e, t) {
  const r = Zt(e.url, e.args, t);
  return e.live?.stream === !1 ? `${r}&stream=0` : r;
}
function Zt(e, t, r) {
  const a = e.includes("?") ? "&" : "?";
  let s = `${e}${a}args=${encodeURIComponent(JSON.stringify(t))}`;
  return r !== void 0 && r !== "" && (s += `&operation=${encodeURIComponent(r)}`), s;
}
const na = `
.dash-confirm {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  box-sizing: border-box;
  background: color-mix(in srgb, var(--p-content-background) 70%, transparent);
}
.dash-confirm__dialog {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 100%;
  padding: 1rem;
  box-sizing: border-box;
  color: var(--p-text-color);
  background: var(--p-content-background);
  border: 1px solid var(--p-content-border-color);
  border-radius: var(--p-content-border-radius);
}
.dash-confirm__title { margin: 0; font-size: 1rem; font-weight: 600; }
.dash-confirm__text { margin: 0; color: var(--p-text-muted-color); font-size: 0.875rem; }
.dash-confirm__buttons { display: flex; justify-content: flex-end; gap: 0.5rem; }
.dash-confirm__button {
  padding: 0.375rem 0.875rem;
  font: inherit;
  cursor: pointer;
  color: var(--p-text-color);
  background: transparent;
  border: 1px solid var(--p-content-border-color);
  border-radius: var(--p-content-border-radius);
}
.dash-confirm__button--primary {
  color: var(--p-primary-contrast-color);
  background: var(--p-primary-color);
  border-color: var(--p-primary-color);
}
.dash-confirm__button:focus-visible { outline: 2px solid var(--p-primary-color); outline-offset: 2px; }
`;
let oa = 0;
Ht({
  name: "TileConfirm",
  props: {
    request: { type: Object, default: null },
    title: { type: String, default: "Please confirm" }
  },
  emits: { answer: (e) => !0 },
  setup(e, { emit: t }) {
    const r = `dash-confirm-${++oa}`, a = Ne(null), s = Ne(null);
    Wt(
      () => e.request,
      async (o) => {
        o && (await fr(), a.value?.focus());
      },
      { immediate: !0, flush: "post" }
    );
    function n(o) {
      if (o.key === "Escape") {
        o.stopPropagation(), t("answer", !1);
        return;
      }
      if (o.key !== "Tab")
        return;
      const i = o.currentTarget.getRootNode().activeElement;
      o.shiftKey && i === a.value ? (o.preventDefault(), s.value?.focus()) : !o.shiftKey && i === s.value && (o.preventDefault(), a.value?.focus());
    }
    return () => {
      const o = e.request;
      return o ? ze("div", { class: "dash-confirm", onKeydown: n }, [
        ze("style", na),
        ze("div", {
          class: "dash-confirm__dialog",
          role: "alertdialog",
          "aria-modal": "true",
          "aria-labelledby": `${r}-title`,
          "aria-describedby": `${r}-text`
        }, [
          ze("h2", { class: "dash-confirm__title", id: `${r}-title` }, e.title),
          ze("p", { class: "dash-confirm__text", id: `${r}-text` }, o.message ?? `Run the action "${o.action}"?`),
          ze("div", { class: "dash-confirm__buttons" }, [
            ze("button", { ref: a, type: "button", class: "dash-confirm__button", onClick: () => t("answer", !1) }, "Cancel"),
            ze("button", { ref: s, type: "button", class: "dash-confirm__button dash-confirm__button--primary", onClick: () => t("answer", !0) }, "Confirm")
          ])
        ])
      ]) : null;
    };
  }
});
const la = async () => {
  const { host: e } = await import("@wippy-fe/proxy");
  return e;
};
function ca(e) {
  return {
    message: e.message ?? `Run the action "${e.action}"?`,
    header: "Please confirm",
    acceptLabel: "Confirm",
    rejectLabel: "Cancel"
  };
}
function da(e, t = la) {
  return async (r) => {
    let a, s;
    try {
      s = await t(), a = typeof s?.confirm == "function" ? s.confirm.bind(s) : void 0;
    } catch {
      a = void 0;
    }
    if (!a)
      return e(r);
    try {
      return await a(ca(r)) === !0;
    } catch {
      return e(r);
    }
  };
}
async function Ke() {
  const { api: e } = await import("@wippy-fe/proxy");
  return e;
}
const pa = {
  async get(e, t) {
    const a = await (await Ke()).get(e, { validateStatus: () => !0, ...t ? { signal: t } : {} });
    return { status: a.status, data: a.data };
  },
  async post(e, t, r) {
    const s = await (await Ke()).post(e, t, { validateStatus: () => !0, ...r ? { signal: r } : {} });
    return { status: s.status, data: s.data };
  },
  async put(e, t, r) {
    const s = await (await Ke()).put(e, t, { validateStatus: () => !0, ...r ? { signal: r } : {} });
    return { status: s.status, data: s.data };
  },
  async delete(e, t) {
    const a = await (await Ke()).delete(e, { validateStatus: () => !0, ...t ? { signal: t } : {} });
    return { status: a.status, data: a.data };
  }
}, ua = (e, t) => {
  let r = !1;
  const a = [];
  return import("@wippy-fe/proxy").then(({ on: s }) => {
    r || (a.push(s(e, () => t())), a.push(s("@reconnect", () => t())));
  }), () => {
    r = !0;
    for (const s of a.splice(0))
      s();
  };
};
function ha(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) ? e.data : void 0;
}
const fa = (e, t) => {
  let r = !1, a = null;
  return import("@wippy-fe/proxy").then(({ on: s }) => {
    r || (a = s(e, (n) => t(ha(n))));
  }), () => {
    r = !0, a?.(), a = null;
  };
};
function er() {
  const e = globalThis.crypto;
  if (typeof e?.randomUUID == "function")
    return e.randomUUID();
  const t = new Uint8Array(16);
  e.getRandomValues(t), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
  const r = Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  return `${r.slice(0, 8)}-${r.slice(8, 12)}-${r.slice(12, 16)}-${r.slice(16, 20)}-${r.slice(20)}`;
}
function ma() {
  return typeof document > "u" || document.visibilityState !== "hidden";
}
function tr(e, t) {
  const r = globalThis.document, a = () => {
    e() && t();
  };
  return r?.addEventListener?.("visibilitychange", a), () => r?.removeEventListener?.("visibilitychange", a);
}
function va(e) {
  return {
    http: pa,
    subscribe: ua,
    listen: fa,
    confirm: e,
    uuid: er,
    isVisible: ma
  };
}
const ga = 2e3, et = 2e3, ba = 5e3;
function Be(e) {
  if (e.status !== 502 && e.status !== 503 && e.status !== 504)
    return !1;
  const t = typeof e.data == "object" && e.data !== null ? e.data : {};
  return t.state === void 0 && t.error === void 0;
}
const Ot = Symbol.for("kickside.dashboards.pulse/1");
function _a() {
  const e = globalThis;
  return e[Ot] ??= { members: /* @__PURE__ */ new Set(), timer: void 0, away: !1, asking: void 0 }, e[Ot];
}
function rr(e) {
  e.timer !== void 0 || e.asking || e.members.size === 0 || (e.timer = setTimeout(() => void ya(e), ga));
}
async function ya(e) {
  e.timer = void 0;
  const [t] = e.members;
  if (t?.isVisible()) {
    const r = new AbortController();
    e.asking = r;
    const a = setTimeout(() => r.abort(), ba);
    let s = !1;
    try {
      s = Be(await t.ask(r.signal));
    } catch {
      s = !0;
    }
    if (clearTimeout(a), e.asking !== r)
      return;
    e.asking = void 0;
    const n = e.away && !s;
    if (e.away = s, n)
      for (const o of [...e.members])
        o.onBack();
  }
  rr(e);
}
function wa(e) {
  const t = _a();
  return t.members.add(e), rr(t), () => {
    t.members.delete(e), !(t.members.size > 0) && (t.away = !1, t.timer !== void 0 && clearTimeout(t.timer), t.timer = void 0, t.asking?.abort(), t.asking = void 0);
  };
}
const vt = 250, xa = 500;
function gt() {
  return vt + Math.random() * xa;
}
const $e = [1e3, 2e3, 4e3, 8e3, 16e3, 3e4], Mt = 2e4, Je = 5e3, ka = 2e3, Sa = 2, Ta = 4e3, za = 3e4, Aa = 10, Ra = 64, Ea = "kickside.dashboard_frame";
function Ae(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
async function ar() {
  return await import("@wippy-fe/proxy");
}
async function It(e, t, r, a) {
  const { api: s } = await ar(), n = await s.request({ method: e, url: t, data: r, signal: a, validateStatus: () => !0 });
  return { status: n.status, data: n.data };
}
const Ca = (e, t) => {
  let r = !1, a = null;
  return ar().then(({ on: s }) => {
    r || (a = s(e, (n) => t(Ae(n) ? n.data : void 0)));
  }), () => {
    r = !0, a?.(), a = null;
  };
};
function Oa(e) {
  return e.schema === Ea ? Array.isArray(e.rows) && e.rows.length === 0 : Object.keys(e).length === 0;
}
function ut(e) {
  return e.status === 429 ? { code: "rate_limited", message: "Too many live updates were asked for." } : { code: `http_${e.status}`, message: "The live update could not be made." };
}
function Ge(e) {
  return e.state === "ready" || e.state === "empty" || e.state === "computing";
}
function Ma(e, t) {
  return e.status === 503 && Ae(t?.error) && t.error.code === "live_unavailable";
}
function Ia(e) {
  const { source: t } = e, { deps: r } = e, a = r.http, s = r.listen ?? Ca, n = typeof a.put == "function";
  function o(l, v, p, z) {
    return n ? l === "GET" ? a.get(v, z) : l === "POST" ? a.post(v, p, z) : l === "PUT" && a.put ? a.put(v, p, z) : a.delete ? a.delete(v, z) : It(l, v, p, z) : It(l, v, p, z);
  }
  const d = t.live?.subscribe?.url ?? "", i = d.indexOf("?"), g = i < 0 ? d : d.slice(0, i), b = i < 0 ? "" : d.slice(i), S = t.live?.stream?.max_rate_hz, w = 1e3 / (typeof S == "number" && S > 0 ? S : Aa);
  let T = !1, x = !1, h = 0, u = null, C = null, V = null, he = null, j = 0, W = 0, Ce = 0, fe = 0, ge = null, Y = null, be = null, Z = 0, ne = 0, ke = 0, K = null, D = null, oe = !1, _e = null, ee = null, f = !1, m, A = $e[0], _ = null, E = null, L = 0, M = !0, te, F, U, B, J, re, le = null, H = -1 / 0, Q = !1, N = null, ye = !1, ae;
  function O(l) {
    l !== void 0 && clearTimeout(l);
  }
  function Se(l) {
    return `${g}/${encodeURIComponent(l)}${b}`;
  }
  function G(l) {
    const v = `args=${encodeURIComponent(JSON.stringify(t.args))}`, p = `${g}/${encodeURIComponent(l)}${b === "" ? "?" : `${b}&`}${v}`, z = new AbortController(), I = setTimeout(() => z.abort(), Je);
    o("DELETE", p, void 0, z.signal).catch(() => {
    }).finally(() => clearTimeout(I));
  }
  function me(l) {
    const p = (Ae(l.data) ? l.data : null)?.subscription;
    typeof p == "string" && p !== u?.id && G(p);
  }
  function ce(l) {
    return e.isCurrentRead?.(l) ?? !0;
  }
  function q(l, v, p) {
    if (p !== void 0 && !ce(p))
      return;
    const z = Ce + v;
    fe = Math.max(fe, z), e.apply(l, z, p);
  }
  function Me() {
    le = null, O(B), B = void 0;
  }
  function qe(l, v, p) {
    Me(), ge = l, Y = null, H = Date.now(), q(l, v, p);
  }
  function Ye() {
    B = void 0, le && qe(le.envelope, le.seq);
  }
  function tt(l, v) {
    const p = H + w - Date.now();
    if (p <= 0 && B === void 0) {
      qe(l, v);
      return;
    }
    le = { envelope: l, seq: v }, B === void 0 && (B = setTimeout(Ye, Math.max(p, 0)));
  }
  function Ue(l, v, p) {
    if (!(v < ne || !ce(v))) {
      if (ne = v, K !== null && v > K && (K = null), typeof l.source_title == "string" && l.source_title !== "" && (be = l.source_title), p >= j) {
        j = p, qe(l, p, v);
        return;
      }
      Y ? e.report("error", Y) : ge !== null && q(ge, j, v);
    }
  }
  function He(l) {
    return typeof l.seq == "number" && Number.isFinite(l.seq) && l.seq >= 0 ? l.seq : 0;
  }
  function c() {
    V?.off(), V = null;
  }
  function k(l) {
    l && (O(ae), ae = void 0), l !== Q && (Q = l, y(), e.onDelivery?.(l));
  }
  function y() {
    Q && !N ? N = wa({
      ask: (l) => o("GET", `${t.url}${t.url.includes("?") ? "&" : "?"}pulse=1`, void 0, l),
      isVisible: () => r.isVisible?.() !== !1,
      onBack: xt
    }) : Q || (N?.(), N = null);
  }
  function R() {
    O(ae), ae = void 0, ye || (ae = setTimeout(() => {
      ae = void 0, k(!1);
    }, ka));
  }
  function $() {
    C?.(), C = null, c();
    const l = u !== null;
    u = null, O(ae), ae = void 0, Q = !1, y(), l && e.onActive?.(!1), h++, j = 0, W = 0, K = null, Y = null, Ce = fe, ee?.ctl.abort(), ee = null, Me(), O(te), te = void 0, O(U), U = void 0, _e = null, f = !1, O(m), m = void 0, A = $e[0];
  }
  function Re(l) {
    x || (O(te), te = setTimeout(() => {
      te = void 0, Oe("renew");
    }, l));
  }
  function wt(l) {
    const v = M ? Math.random() / 2 : 0;
    return M = !1, l * (1 - v);
  }
  function nr() {
    return L++, $e[Math.min(L, $e.length) - 1];
  }
  function rt(l) {
    return l ? (L = Math.max(L, Math.min(L + 1, 2)), Math.min(et, $e[L - 1] ?? et)) : nr();
  }
  function at(l = !1) {
    x || (O(F), F = setTimeout(() => {
      F = void 0, Oe("subscribe");
    }, rt(l)));
  }
  function st() {
    U === void 0 && (U = setTimeout(() => {
      U = void 0, !x && u && m === void 0 && it();
    }, gt()));
  }
  function it() {
    r.isVisible?.() === !1 ? K = ke : lr();
  }
  function or() {
    K !== null && !x && u && st();
  }
  function lr() {
    if (x || !u)
      return;
    if (ee) {
      f = !0;
      return;
    }
    O(m), m = void 0, O(U), U = void 0;
    const l = { ctl: new AbortController() };
    ee = l;
    const v = e.beginRead?.() ?? ++Z;
    ke = v;
    const p = h, z = Math.max(j, W);
    let I = !1, se = !1, X;
    const de = () => {
      O(Fe), O(X), ee === l && (ee = null, f && !x && u && (f = !1, m === void 0 && it()));
    }, pe = () => {
      x || p !== h || m !== void 0 || (m = setTimeout(() => {
        m = void 0, it();
      }, A), A = Math.min(6e4, A * 2));
    }, Fe = setTimeout(() => {
      I || (p === h && !x && ce(v) && e.report("error", { code: "timeout", message: "The data did not answer in time." }), l.ctl.abort(), X = setTimeout(() => {
        I || (I = !0, se = !0, pe(), de());
      }, Je));
    }, Mt);
    o("GET", Xt(t), void 0, l.ctl.signal).then((Ie) => {
      if (I = !0, se)
        return;
      if (x || p !== h || !ce(v)) {
        de();
        return;
      }
      const ue = Ae(Ie.data) ? Ie.data : null;
      if (Ie.status === 200 && ue && Ge(ue) && !l.ctl.signal.aborted)
        A = $e[0], Ue(ue, v, z);
      else if (Ie.status === 403 || ue?.state === "denied") {
        de(), q(ue?.state === "denied" ? ue : { ...ue, state: "denied" }, j), St();
        return;
      } else l.ctl.signal.aborted ? pe() : ue && typeof ue.state == "string" ? (q(ue, j), pe()) : (e.report("error", ut(Ie)), pe());
      de();
    }, () => {
      I = !0, !se && (p === h && !x && !l.ctl.signal.aborted && ce(v) && e.report("error", { code: "network_error", message: "The data could not be reached." }), pe(), de());
    });
  }
  function cr(l) {
    let v = l.data;
    if (typeof l.data_json == "string")
      try {
        v = JSON.parse(l.data_json);
      } catch {
        return null;
      }
    if (!Ae(v))
      return null;
    const p = {
      state: Oa(v) ? "empty" : "ready",
      data: v,
      completeness: "complete"
    };
    return typeof l.sent_at == "string" && (p.computed_at = l.sent_at, p.data_as_of = l.sent_at, p.data_as_of_basis = "fetched"), be !== null && (p.source_title = be), p;
  }
  function nt(l) {
    if (x || !u || !Ae(l))
      return;
    const v = l.v === void 0 && Object.keys(l).length === 0;
    if (!v && l.v !== 1)
      return;
    if (ye = !0, k(!0), v) {
      st();
      return;
    }
    const p = l.seq;
    if (!(typeof p != "number" || !Number.isFinite(p) || p <= j)) {
      if (l.kind === "signal") {
        if (p <= W)
          return;
        W = p, st();
      } else if (l.kind === "stream") {
        j = p;
        const z = cr(l);
        z ? tt(z, p) : (Me(), e.report("error", { code: "invalid_response", message: "A live update could not be read." }));
      } else if (l.kind === "stream_error") {
        j = p, Me();
        const z = Ae(l.error) ? l.error : {}, I = {
          code: typeof z.code == "string" ? z.code : "format_mismatch",
          message: "The live data does not fit this tile."
        };
        typeof z.input == "string" && (I.input = z.input), typeof z.field == "string" && (I.field = z.field), Y = I, e.report("error", I);
      }
    }
  }
  function xt() {
    M = !0, u && (O(te), te = void 0, Oe("renew"));
  }
  function ot() {
    const l = _e;
    _e = null, !x && (l === "subscribe" && !u ? Oe("subscribe") : l === "renew" && u && Oe("renew"));
  }
  function kt(l, v, p, z, I) {
    x || v !== h || (ce(p) && e.report("error", z), M = !0, l === "subscribe" ? (I && c(), at(z.code === "network_error")) : (k(!1), Re(rt(z.code === "network_error"))));
  }
  function dr(l, v, p, z) {
    if (v.status === 200 && p && Ge(p) && typeof p.subscription == "string" && z) {
      const I = p.renew_ms, se = typeof p.topic == "string" ? p.topic : z.topic;
      u = {
        id: p.subscription,
        topic: se,
        renewMs: typeof I == "number" && I > 0 ? I : za
      }, L = 0, O(F), F = void 0;
      const X = z.early;
      V = null, se === z.topic ? C = z.off : (z.off(), C = s(se, nt)), e.onActive?.(!0), Ue(p, l, He(p)), M = !0, u && Re(wt(u.renewMs));
      for (const de of X)
        nt(de);
      return;
    }
    c(), v.status !== 429 && p && typeof p.state == "string" ? q(p, j, l) : e.report("unregistered", ut(v)), at(Be(v));
  }
  function pr(l, v, p) {
    const z = ce(l);
    if (v.status === 404) {
      $(), L = 0, Oe("subscribe");
      return;
    }
    const I = p && Ae(p.live) && !Ae(p.live.subscribe);
    if (v.status === 200 && p && Ge(p) && u && p.subscription === u.id && !I) {
      L = 0, Ue(p, l, He(p)), u && (Re(wt(u.renewMs)), R());
      return;
    }
    if (p && typeof p.state == "string") {
      const de = v.status === 200 && Ge(p), pe = u;
      $(), pe && de && I && G(pe.id), q(p, 0, l), de && !(I && z) ? Oe("subscribe") : I || at();
      return;
    }
    M = !0;
    const se = Ma(v, p);
    se && L < Sa ? e.report("unchanged") : (z && e.report("error", ut(v)), k(!1));
    const X = rt(Be(v));
    Re(se ? Math.min(X, Ta) : X);
  }
  function Oe(l) {
    if (x || l === "renew" && !u)
      return;
    if (oe) {
      (l === "subscribe" || _e !== "subscribe") && (_e = l);
      return;
    }
    oe = !0;
    const v = e.beginRead?.() ?? ++Z;
    ke = v;
    const p = h, z = l === "renew" ? u : null;
    let I = !1, se = null;
    if (z)
      ye = !1, e.report("refreshing");
    else {
      c();
      const we = `dash:sub:${r.uuid()}`, Pe = [], lt = { topic: we, early: Pe, off: () => {
      } };
      lt.off = s(we, (Tt) => {
        x || (u && u.topic === we ? nt(Tt) : V?.topic === we && Pe.length < Ra && Pe.push(Tt));
      }), V = lt, se = lt;
    }
    const X = new AbortController();
    _ = X, E = l;
    let de = !1, pe = !1;
    O(J), O(re);
    const Fe = setTimeout(() => {
      I = !0, kt(l, p, v, { code: "timeout", message: "The live update did not answer in time." }, !1), X.abort(), re = setTimeout(() => {
        re = void 0, de || (pe = !0, oe = !1, _ === X && (_ = null), ot());
      }, Je);
    }, Mt);
    J = Fe;
    const Ie = z ? o("PUT", Se(z.id), { args: t.args, alive: !0 }, X.signal) : o("POST", g + b, { args: t.args, topic: se?.topic, alive: !0 }, X.signal), ue = () => {
      de = !0, clearTimeout(Fe), J === Fe && (J = void 0), pe || (O(re), re = void 0, _ === X && (_ = null));
    };
    Ie.then((we) => {
      if (ue(), pe) {
        me(we);
        return;
      }
      if (oe = !1, x || p !== h) {
        me(we);
        return;
      }
      const Pe = Ae(we.data) ? we.data : null;
      l === "subscribe" ? dr(v, we, Pe, se) : pr(v, we, Pe), ot();
    }, () => {
      ue(), !pe && (oe = !1, !I && !X.signal.aborted ? kt(l, p, v, { code: "network_error", message: "The live update could not be reached." }, !0) : l === "subscribe" && p === h && c(), ot());
    });
  }
  function ur() {
    T || x || (T = !0, he = s("@reconnect", xt), D = tr(() => r.isVisible?.() !== !1, or), Oe("subscribe"));
  }
  function St() {
    if (x)
      return;
    x = !0;
    const l = u;
    $(), O(F), F = void 0, O(J), J = void 0, O(re), re = void 0;
    const v = _;
    v && (E === "subscribe" ? setTimeout(() => v.abort(), Je) : v.abort()), _ = null, E = null, he?.(), he = null, D?.(), D = null, l && G(l.id);
  }
  return { start: ur, stop: St };
}
function Ve(e) {
  return e.data !== null && e.data !== void 0 && e.status !== "denied" && e.status !== "empty";
}
const Va = 1500, _t = 1e3, Pa = 6e4, ja = 1e4, Vt = 1e3, Pt = Symbol.for("kickside.dashboards.version-polls/3");
function La() {
  const e = globalThis;
  return e[Pt] ??= /* @__PURE__ */ new Map(), e[Pt];
}
function bt(e) {
  if (Array.isArray(e))
    return `[${e.map(bt).join(",")}]`;
  if (typeof e == "object" && e !== null) {
    const t = e;
    return `{${Object.keys(t).sort().map((r) => `${JSON.stringify(r)}:${bt(t[r])}`).join(",")}}`;
  }
  return JSON.stringify(e) ?? "null";
}
function sr(e) {
  return typeof e == "string" ? `s:${e}` : typeof e == "number" && Number.isFinite(e) ? `n:${e}` : null;
}
function $a(e) {
  if (e.status !== 200 || typeof e.data != "object" || e.data === null)
    return null;
  const t = e.data;
  return t.state !== "version" ? null : t.version === !1 ? !1 : sr(t.version);
}
function Xe(e) {
  return e.quick.size > 0 ? Math.max(_t, e.pollMs / 2) : e.pollMs;
}
function ht(e) {
  e.timer !== void 0 && clearTimeout(e.timer), e.timer = void 0, e.generation++, e.controller?.abort(), e.controller = void 0;
}
function De(e, t) {
  e.closed || e.unversioned || (e.timer !== void 0 && clearTimeout(e.timer), e.timer = setTimeout(() => {
    e.timer = void 0, yt(e);
  }, t));
}
function jt(e, t = !1, r = !1, a = e.subscribers) {
  const s = Date.now();
  for (const n of [...a])
    setTimeout(() => {
      !e.closed && e.subscribers.has(n) && (t || !e.paused.has(n)) && n(r, s);
    }, Math.random() * (e.quick.size > 0 ? Vt / 2 : Vt));
}
async function yt(e) {
  if (e.closed || !e.started || e.unversioned)
    return;
  e.timer !== void 0 && clearTimeout(e.timer), e.timer = void 0, e.controller?.abort();
  const t = ++e.generation;
  if (!e.deps.isVisible()) {
    e.controller = void 0, e.resumed = !0, De(e, Xe(e));
    return;
  }
  const r = new AbortController();
  e.controller = r;
  let a;
  const s = new Promise((T) => {
    a = setTimeout(() => {
      r.abort(), T(null);
    }, ja);
  });
  let n = null, o = !1;
  try {
    const T = e.deps.http.get(`${Zt(e.url, e.args)}&version=1`, r.signal).then((x) => ({ status: x.status, version: $a(x), away: Be(x) }));
    T.catch(() => {
    }), n = await Promise.race([T, s]);
  } catch {
    n = null, o = !r.signal.aborted;
  }
  if (clearTimeout(a), e.closed || t !== e.generation)
    return;
  e.controller = void 0;
  const d = n?.version ?? null;
  if (d === !1 || n?.status === 403 || n?.status === 404) {
    e.failures = 0, e.unversioned = !0, e.gone = n?.status === 404, e.started = !1, e.baseline = null, e.resumed = !1, jt(e, !0, !0);
    return;
  }
  if (d === null) {
    if (n?.status === 429) {
      De(e, e.pollMs + Math.random() * e.pollMs);
      return;
    }
    if (o || n?.away) {
      De(e, Math.min(Xe(e), Va));
      return;
    }
    e.failures++, De(e, Math.min(Pa, e.pollMs * 2 ** e.failures));
    return;
  }
  e.failures = 0;
  const i = e.baseline !== null, g = i && d !== e.baseline, b = e.resumed;
  e.baseline = d, e.resumed = !1, De(e, Xe(e));
  const S = g || b && i, w = [...e.subscribers].filter((T) => {
    if (e.paused.has(T))
      return !1;
    const x = e.held.get(T);
    return S || x !== void 0 && x !== d && e.called.get(T) !== d;
  });
  for (const T of w)
    e.called.set(T, d);
  jt(e, !1, !1, w);
}
function Da(e, t) {
  e.started = !0, e.baseline = t, t === null ? yt(e) : De(e, Xe(e));
}
function Na(e, t, r, a, s = !1) {
  const n = `${e.url}
${bt(e.args)}`, o = La();
  let d = o.get(n);
  if (!d) {
    const b = {
      key: n,
      url: e.url,
      args: e.args,
      pollMs: Math.max(_t, t),
      deps: r,
      subscribers: /* @__PURE__ */ new Set(),
      paused: /* @__PURE__ */ new Set(),
      quick: /* @__PURE__ */ new Set(),
      held: /* @__PURE__ */ new Map(),
      called: /* @__PURE__ */ new Map(),
      started: !1,
      baseline: null,
      failures: 0,
      timer: void 0,
      controller: void 0,
      generation: 0,
      resumed: !1,
      unversioned: !1,
      gone: !1,
      closed: !1,
      onVisibility: void 0
    };
    b.onVisibility = () => {
      b.closed || (b.resumed = !0, !(!b.started || b.unversioned || !b.deps.isVisible()) && (b.failures = 0, yt(b)));
    }, globalThis.document?.addEventListener?.("visibilitychange", b.onVisibility), o.set(n, b), d = b;
  }
  d.subscribers.add(a);
  const i = d;
  s && i.paused.add(a);
  function g() {
    i.subscribers.size === i.paused.size && (ht(i), i.started = !1, i.baseline = null, i.failures = 0, i.resumed = !1);
  }
  return {
    leave: () => {
      if (i.subscribers.delete(a), i.paused.delete(a), i.quick.delete(a), i.held.delete(a), i.called.delete(a), i.subscribers.size > 0) {
        g();
        return;
      }
      if (i.closed)
        return;
      i.closed = !0, ht(i);
      const b = globalThis.document;
      i.onVisibility && b?.removeEventListener?.("visibilitychange", i.onVisibility), o.get(n) === i && o.delete(n);
    },
    setPaused: (b) => {
      b ? i.subscribers.has(a) && !i.paused.has(a) && (i.paused.add(a), g()) : i.paused.delete(a);
    },
    setQuick: (b) => {
      b && i.subscribers.has(a) ? i.quick.add(a) : i.quick.delete(a);
    },
    seed: (b, S) => {
      if (i.closed || i.paused.has(a))
        return;
      const w = sr(b);
      if (w === null ? i.held.delete(a) : i.held.set(a, w), S && b !== !1 && (w !== null || i.gone) && (i.unversioned = !1, i.gone = !1), !i.unversioned) {
        if (b === !1) {
          ht(i), i.unversioned = !0, i.started = !1, i.baseline = null, i.resumed = !1;
          return;
        }
        i.started || Da(i, w);
      }
    }
  };
}
function qa(e) {
  if (typeof e != "object" || e === null)
    return null;
  const t = e.poll_ms;
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? null : Math.max(_t, t);
}
const ft = 1e3, Lt = 6e4, ir = 1e3, Ua = 2e4;
function Ee(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function ve(e) {
  return typeof e == "string" && e !== "" ? e : null;
}
function Ze(e) {
  return {
    name: e,
    status: "loading",
    data: null,
    stale: !1,
    error: null,
    computedAt: null,
    dataAsOf: null,
    dataAsOfBasis: null,
    warnings: [],
    sourceTitle: null,
    completeness: null,
    settled: !1,
    readAt: null,
    live: null
  };
}
function Qe(e, t) {
  const r = e?.error;
  if (!Ee(r))
    return t;
  const a = {
    code: ve(r.code) ?? t.code,
    message: ve(r.message) ?? t.message
  }, s = ve(r.input), n = ve(r.field);
  return s && (a.input = s), n && (a.field = n), a;
}
function Fa(e) {
  return Ee(e) && typeof e.state == "string" ? e : null;
}
function $t(e) {
  const t = Fa(e.data), r = e.status;
  if (r === 403)
    return { kind: "denied", env: t, error: Qe(t, { code: "denied", message: "You may not see this data." }) };
  if (r < 200 || r >= 300) {
    const a = r >= 500 ? { code: "source_error", message: "The data could not be read." } : { code: `http_${r}`, message: "The data request was refused." }, s = t ?? (Ee(e.data) ? e.data : null);
    return { kind: "error", env: t, error: Qe(s, a), away: Be(e) };
  }
  if (!t)
    return { kind: "error", env: t, error: { code: "invalid_response", message: "The server sent an unreadable answer." } };
  switch (t.state) {
    case "ready":
      return t.data === void 0 || t.data === null ? { kind: "error", env: t, error: { code: "invalid_response", message: "The server sent a ready result without data." } } : { kind: "ready", env: t };
    case "empty":
      return { kind: "empty", env: t };
    case "computing": {
      const a = ve(t.operation);
      if (!a)
        return { kind: "error", env: t, error: { code: "invalid_response", message: "The server sent a computing result without an operation." } };
      const s = t.retry_after_ms, n = typeof s == "number" && Number.isFinite(s) && s >= 0 ? s : ir;
      return { kind: "computing", env: t, operation: a, retryAfterMs: n };
    }
    case "denied":
      return { kind: "denied", env: t, error: Qe(t, { code: "denied", message: "You may not see this data." }) };
    case "failed":
      return { kind: "error", env: t, error: Qe(t, { code: "source_error", message: "The data could not be read." }) };
    default:
      return { kind: "error", env: t, error: { code: "invalid_response", message: "The server sent an unknown state." } };
  }
}
function Ba(e, t, r, a, s, n) {
  let o = s ?? Ze(e), d = !1, i = 0, g = 0, b = 0, S = !1, w, T, x, h, u = !1, C = null, V = null, he = null, j = t.refresh_ms ?? t.live?.refresh_ms ?? null, W = null, Ce = null, fe = t.live?.version, ge = !1, Y = null, be = null, Z = !1, ne = !1, ke = !1, K = ft, D, oe = 0, _e = null, ee = 0, f = 0;
  const m = /* @__PURE__ */ new Map();
  let A = -1 / 0;
  const _ = /* @__PURE__ */ new Set();
  function E(c) {
    o = { ...o, ...c, live: be === null ? null : Z && ne }, a(o);
  }
  function L() {
    !d && o.live !== (be === null ? null : Z && ne) && E({});
  }
  function M(c) {
    c !== void 0 && clearTimeout(c);
  }
  function te(c, k) {
    c.ended === null && (c.ended = k, M(c.timer), c.timer = void 0, r.trace?.({ input: e, seq: c.id, outcome: k }));
  }
  function F(c) {
    for (const k of _)
      te(k, c), k.controller.abort();
    _.clear();
  }
  function U(c) {
    c !== V && (he?.(), he = null, M(h), h = void 0, V = c, c && (he = r.subscribe(c, () => re(!1, void 0, gt()))));
  }
  function B(c = !1) {
    const k = qa(fe);
    Ce !== k && (W?.leave(), W = k === null ? null : Na(t, k, r, (y, R) => re(y === !0, R), Z && ne), Ce = k), W?.setQuick(Z && !ne), W?.setPaused(Z && ne), ge && W?.seed(fe?.value, c);
  }
  function J(c) {
    if (c === be)
      return;
    const k = Y;
    if (Y = null, be = c, Z = !1, ne = !1, k?.stop(), !c)
      return;
    b = 0;
    const y = Ia({
      input: e,
      source: { ...t, live: { ...t.live, subscribe: { url: c } } },
      deps: { ...r, uuid: r.uuid ?? er },
      beginRead: () => {
        const R = ++i;
        return m.set(R, ee), m.size > 64 && m.delete(m.keys().next().value), R;
      },
      isCurrentRead: (R) => R > g,
      apply: (R, $, Re) => {
        Y === y && Me(R, $, Re);
      },
      report: (R, $) => {
        Y === y && (R === "error" && !Z && !ge && (ge = !0, B()), Ye(R, $));
      },
      requestRead: q,
      onDelivery: (R) => {
        Y === y && (ne = R, B(!R), L());
      },
      onActive: (R) => {
        Y === y && (Z = R, ne = !1, R ? B() : queueMicrotask(() => {
          Y === y && (B(!0), L());
        }));
      }
    });
    Y = y, y.start();
  }
  function re(c = !1, k, y = vt) {
    if (!d) {
      if (c && k !== void 0 && A > k) {
        if (_.size > 0 || w !== void 0) {
          H(!1);
          return;
        }
        if (o.status !== "error" || D !== void 0)
          return;
      }
      if (ee++, H(!1), c)
        M(D), D = void 0;
      else if (D !== void 0)
        return;
      _.size > 0 || w !== void 0 || N(y);
    }
  }
  function le() {
    H(!1), N();
  }
  function H(c) {
    ke = !0, c && (K = ft);
  }
  function Q(c) {
    if ((c.kind === "ready" || c.kind === "empty" || c.kind === "denied") && (oe = 0, K = ft), !!ke)
      if (M(D), D = void 0, c.kind === "error") {
        D = setTimeout(() => {
          D = void 0, !d && ke && _.size === 0 && q();
        }, c.away ? Math.min(K, et) : K);
        const k = Math.min(c.away ? et : Lt, K * 2);
        K = Math.max(K, k);
      } else c.kind !== "computing" && (ke = !1);
  }
  function N(c = vt) {
    d || h !== void 0 || (h = setTimeout(() => {
      h = void 0, !(_.size > 0 || D !== void 0) && (r.isVisible() ? q() : u = !0);
    }, c));
  }
  function ye() {
    if (M(x), x = void 0, d || j === null || j <= 0 || D !== void 0)
      return;
    const c = Math.max(j, Math.min(Lt, j * 2 ** Math.min(oe, 10)));
    x = setTimeout(() => {
      x = void 0, !d && (r.isVisible() ? q() : u = !0);
    }, c);
  }
  function ae(c) {
    const k = [];
    if (Array.isArray(c.warnings))
      for (const y of c.warnings) {
        if (!Ee(y))
          continue;
        const { code: R, message: $ } = y;
        if (typeof R == "string" && /^[a-z][a-z0-9_]{0,63}$/.test(R) && typeof $ == "string" && $.length > 0 && $.length <= 300 && k.push({ code: R, message: $ }), k.length === 10)
          break;
      }
    return {
      readAt: (/* @__PURE__ */ new Date()).toISOString(),
      warnings: k,
      dataAsOfBasis: ve(c.data_as_of_basis),
      computedAt: ve(c.computed_at),
      dataAsOf: ve(c.data_as_of),
      sourceTitle: ve(c.source_title),
      completeness: ve(c.completeness)
    };
  }
  function O(c) {
    if (ge = !0, Ee(c.live)) {
      const k = c.live, y = k.refresh_ms;
      j = typeof y == "number" && Number.isFinite(y) && y > 0 ? y : null, M(x), x = void 0, fe = Ee(k.version) ? k.version : void 0, U(Ee(k.signal) ? ve(k.signal.topic) : null), J(Ee(k.subscribe) ? ve(k.subscribe.url) : null);
    }
    B(Ee(c.live));
  }
  function Se(c) {
    E({ ...c, settled: !0 }), ye();
  }
  function G(c, k, y = !1) {
    switch (Q(c), M(T), T = void 0, w = c.kind === "computing" ? c.operation : void 0, c.env && O(c.env), c.kind) {
      case "ready":
        Se({ status: "ready", data: c.env.data, stale: !1, error: null, ...ae(c.env) });
        return;
      case "empty":
        Se({ status: "empty", data: null, stale: !1, error: null, ...ae(c.env) });
        return;
      case "computing": {
        const R = c.env.data !== void 0 && c.env.data !== null, $ = R ? c.env.data : o.data;
        E({ status: "computing", data: $, stale: $ != null, error: null, ...R ? { ...ae(c.env), readAt: o.readAt } : {} }), T = setTimeout(() => {
          T = void 0, d || me(c.operation);
        }, c.retryAfterMs);
        return;
      }
      case "denied":
        F("superseded"), g = i, (!y || Z) && (J(null), B()), Se({ ...Ze(e), status: "denied", error: c.error });
        return;
      case "error":
        if (c.error.code === "expired" && k !== void 0 && !S) {
          S = !0, me(void 0);
          return;
        }
        c.away || oe++, Se({ status: "error", stale: o.data !== null && o.data !== void 0, error: c.error });
    }
  }
  async function me(c) {
    F("superseded");
    const k = c === void 0 ? f = ee : f;
    c === void 0 && (A = Date.now(), u = !1, M(h), h = void 0), g = i;
    const y = { seq: ++i, id: n ? n() : i, controller: new AbortController(), ended: null, timer: void 0, epoch: k };
    _.add(y), y.timer = setTimeout(() => {
      y.timer = void 0, y.ended === null && (te(y, "deadline"), y.controller.abort(), _.delete(y), !d && y.seq > g && (g = y.seq, G({ kind: "error", env: null, error: { code: "timeout", message: "The data did not arrive in time." } }, c)));
    }, r.readDeadlineMs ?? Ua);
    let R;
    try {
      const $ = await r.http.get(Xt(t, c), y.controller.signal);
      R = $t($);
    } catch {
      R = { kind: "error", env: null, error: { code: "network_error", message: "The data could not be reached." }, away: !0 };
    }
    if (_.delete(y), y.ended === null) {
      if (d || y.seq <= g) {
        te(y, d ? "cancelled" : "superseded");
        return;
      }
      te(y, "applied"), g = y.seq, G(R, c), !d && (R.kind === "ready" || R.kind === "empty") && ee > y.epoch && le();
    }
  }
  function ce() {
    if (!d) {
      if (o.status === "computing" && w !== void 0) {
        M(T), T = void 0, me(w);
        return;
      }
      q();
    }
  }
  function q() {
    d || (M(T), T = void 0, S = !1, w = void 0, Ve(o) && o.status !== "computing" && o.status !== "refreshing" && E({ status: "refreshing", stale: !1, error: null }), me(void 0));
  }
  function Me(c, k, y) {
    if (d || k < b || y !== void 0 && y <= g)
      return;
    b = k, y !== void 0 && (g = y), F("superseded");
    const R = $t({ status: 200, data: c }), $ = y === void 0 ? void 0 : m.get(y);
    if (y !== void 0)
      for (const Re of [...m.keys()])
        Re <= y && m.delete(Re);
    G(R, void 0, !0), !d && $ !== void 0 && ee > $ && (R.kind === "ready" || R.kind === "empty") && le();
  }
  function qe() {
    _.size > 0 || T !== void 0 || D !== void 0 || (o.status === "ready" || o.status === "empty") && (W !== null || j !== null || V !== null) || (H(!ge), q());
  }
  function Ye(c, k) {
    if (!d) {
      if (c === "refreshing") {
        _e = o.status === "refreshing" ? null : { status: o.status, stale: o.stale, error: o.error }, Ve(o) && o.status !== "computing" && E({ status: "refreshing", stale: !1, error: null });
        return;
      }
      if (c === "unchanged") {
        o.status === "refreshing" && _e !== null && _.size === 0 && E(_e);
        return;
      }
      if (c === "unregistered") {
        qe();
        return;
      }
      if (M(T), T = void 0, w = void 0, c === "denied") {
        F("superseded"), g = i, J(null), B(), Se({ ...Ze(e), status: "denied", error: k ?? { code: "denied", message: "You may not see this data." } });
        return;
      }
      oe++, Se({
        status: "error",
        stale: o.data !== null && o.data !== void 0,
        error: k ?? { code: "source_error", message: "The data could not be read." }
      });
    }
  }
  function tt() {
    if (d)
      return;
    if (C = tr(r.isVisible, () => {
      u && N(gt());
    }), !t.url) {
      E({ status: "error", error: { code: "invalid_config", message: "The data source has no URL." }, settled: !0 });
      return;
    }
    U(t.live_topic ?? t.live?.signal?.topic ?? null), B();
    const c = t.live?.subscribe?.url;
    if (c) {
      J(c);
      return;
    }
    H(!0), q();
  }
  function Ue() {
    d || (M(T), T = void 0, F("superseded"), g = i, S = !1, w = void 0, E({ status: "loading", data: null, stale: !1, error: null, settled: !1 }), oe = 0, M(D), D = void 0, H(!0), me(void 0));
  }
  function He() {
    d = !0, J(null), F("cancelled"), M(T), M(x), M(h), W?.leave(), W = null, M(D), he?.(), he = null, C?.(), C = null, V = null;
  }
  return { start: tt, drop: Ue, read: q, refresh: ce, applyResult: Me, report: Ye, dispose: He, state: () => o };
}
function Dt(e) {
  return e.length === 0 ? "ready" : e.some((t) => t.status === "denied") ? "denied" : e.some((t) => !t.settled) ? e.some((t) => t.status === "computing") ? "computing" : "loading" : e.some((t) => t.status === "computing") ? "computing" : e.some((t) => t.status === "error") ? "error" : e.some((t) => t.status === "refreshing") ? "refreshing" : e.some((t) => t.status === "empty") ? "empty" : "ready";
}
function Ya(e, t, r, a = [], s = null) {
  if (s && s.status === t) {
    const h = { request_id: e, status: t, has_data: !1 };
    return (t === "error" || t === "denied") && s.error && (h.error = { ...s.error }), h;
  }
  const n = { request_id: e, status: t, has_data: r.some(Ve) };
  if (t === "error" || t === "denied") {
    const h = r.find((u) => u.status === t && u.error);
    h?.error && (n.error = { ...h.error, input: h.error.input ?? h.name });
  }
  const o = (h) => {
    const u = h.filter((C) => C !== null);
    return u.length === 0 ? null : u.reduce((C, V) => C > V ? C : V);
  }, d = [...r, ...a.filter(Ve)], i = d.reduce((h, u) => u.dataAsOf && (!h?.dataAsOf || u.dataAsOf < h.dataAsOf) ? u : h, void 0), g = o(r.map((h) => h.computedAt)), b = r.map((h) => h.sourceTitle).find((h) => h !== null) ?? null;
  if (g && (n.computed_at = g), i?.dataAsOf && (n.data_as_of = i.dataAsOf, i.dataAsOfBasis && (n.data_as_of_basis = i.dataAsOfBasis)), d.some((h) => h.dataAsOfBasis === "source" && h.readAt !== null)) {
    const h = d.map((u) => u.dataAsOfBasis === "source" ? u.readAt : u.dataAsOf).filter((u) => u !== null);
    n.updated_at = h.reduce((u, C) => Date.parse(C) < Date.parse(u) ? C : u);
  }
  const S = [...r, ...a].filter((h) => h.live !== null && h.live !== void 0);
  S.length && (n.live = S.every((h) => h.live));
  const w = /* @__PURE__ */ new Map();
  for (const h of [...r, ...a])
    for (const u of h.warnings)
      w.size < 10 && w.set(JSON.stringify([u.code, u.message]), u);
  w.size && (n.warnings = [...w.values()]), b && (n.source_title = b), r.some((h) => h.stale) && (n.stale = !0);
  const T = a.filter((h) => h.status === "denied" || h.status === "error").map((h) => h.name), x = T.length > 0 || r.some((h) => h.completeness === "partial") || a.some((h) => Ve(h) && h.completeness === "partial") ? "partial" : r.map((h) => h.completeness).find((h) => h !== null) ?? null;
  return x && (n.completeness = x), T.length > 0 && (n.missing_inputs = T), n;
}
function Nt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const qt = { code: "superseded", message: "The tile has a new configuration. The action may still be running." }, Ha = /* @__PURE__ */ new Set(["done", "failed", "denied", "unknown"]);
function Ut(e) {
  const t = e.indexOf("?");
  return t < 0 ? e : e.slice(0, t);
}
function Ft(e) {
  return JSON.stringify([e.url, e.args, e.live ?? null, e.epoch ?? 0]);
}
function Wa(e, t, r, a, s = {}, n = {}) {
  let o = e;
  const d = /* @__PURE__ */ new Map(), i = {}, g = new Set(n.optionalInputs ?? []), b = new Set(n.optionalInputs ?? []);
  let S = null, w = !1, T = !1, x = 0, h = "", u = 0;
  const C = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Set();
  function he(f, m) {
    const A = s[f];
    if (!A || m.status !== "ready")
      return m;
    const _ = A(m.data, o);
    return _ ? { ...m, status: "error", data: null, stale: !1, error: { ..._, input: _.input ?? f } } : m;
  }
  function j() {
    return Object.values(i).filter((f) => !g.has(f.name));
  }
  function W(f) {
    return S && f !== "denied" ? S : null;
  }
  function Ce() {
    const f = j(), m = Dt(f), A = W(m);
    if (A)
      return {
        status: A.status,
        inputs: { ...i },
        hasData: !1,
        error: (A.status === "error" || A.status === "denied") && A.error ? { ...A.error } : null,
        missingInputs: []
      };
    const _ = f.find((E) => (E.status === "error" || E.status === "denied") && E.error);
    return {
      status: m,
      inputs: { ...i },
      // A tile whose required input is denied keeps no data at all.
      hasData: m !== "denied" && f.some(Ve),
      error: _?.error ? { ..._.error, input: _.error.input ?? _.name } : null,
      missingInputs: Object.values(i).filter((E) => g.has(E.name) && (E.status === "denied" || E.status === "error")).map((E) => E.name)
    };
  }
  function fe() {
    const f = Ce();
    if (a(f), w || f.status === "loading" && !S)
      return;
    const m = Object.values(f.inputs).filter((E) => g.has(E.name)), A = Ya(o.requestId, f.status, j(), m, W(Dt(j()))), _ = JSON.stringify(A);
    _ !== h && (h = _, r("render-state", A));
  }
  function ge(f) {
    for (const [m, A] of d)
      m !== f && i[m]?.status !== "denied" && A.reader.drop();
  }
  function Y(f, m, A) {
    i[f] = A ?? Ze(f);
    const _ = Ba(f, m, t, (E) => {
      if (d.get(f)?.reader !== _ || w)
        return;
      const L = i[f];
      i[f] = he(f, E), i[f].status === "denied" && L?.status !== "denied" && !g.has(f) && ge(f), fe();
    }, i[f], () => ++u);
    d.set(f, { source: m, signature: Ft(m), reader: _ });
  }
  function be(f) {
    const m = d.get(f);
    m && (d.delete(f), m.reader.dispose(), Reflect.deleteProperty(i, f));
  }
  for (const [f, m] of Object.entries(o.dataSources))
    m.required === !1 && g.add(f), Y(f, m);
  function Z() {
    if (!(w || T)) {
      T = !0;
      for (const f of [...d.keys()])
        d.get(f)?.reader.start();
      fe();
    }
  }
  function ne(f) {
    if (!w) {
      o = f, x++;
      for (const m of [...V])
        m.done();
      h = "";
      for (const m of [...d.keys()])
        m in f.dataSources || (g.delete(m), be(m));
      for (const [m, A] of Object.entries(f.dataSources)) {
        A.required === !1 ? g.add(m) : b.has(m) || g.delete(m);
        const _ = d.get(m);
        if (_ && _.signature === Ft(A)) {
          const M = T && (A.refresh ?? 0) > (_.source.refresh ?? 0);
          _.source = A, i[m] = he(m, _.reader.state()), M && _.reader.refresh();
          continue;
        }
        const E = _ ? _.reader.state() : void 0, L = _ && E && Ut(_.source.url) === Ut(A.url) && Ve(E) && E.status !== "denied" ? { ...E, status: "refreshing", stale: !1, error: null, settled: !0, live: E.live === null ? null : !1 } : void 0;
        be(m), Y(m, A, L), T && d.get(m)?.reader.start();
      }
      fe();
    }
  }
  function ke() {
    w = !0;
    for (const f of d.values())
      f.reader.dispose();
    for (const f of [...V])
      f.done();
  }
  function K(f) {
    if (f !== void 0)
      d.get(f)?.reader.refresh();
    else
      for (const m of d.values()) m.reader.refresh();
  }
  function D(f) {
    w || JSON.stringify(f) === JSON.stringify(S) || (S = f, fe());
  }
  function oe(f, m) {
    r("tile-event", { request_id: o.requestId, name: f, detail: m });
  }
  function _e(f) {
    return new Promise((m) => {
      const A = {
        timer: setTimeout(() => {
          V.delete(A), m(!0);
        }, f),
        done: () => {
          clearTimeout(A.timer), V.delete(A), m(!1);
        }
      };
      V.add(A);
    });
  }
  async function ee(f, m = {}, A = {}) {
    const _ = o.actions[f], E = o.tileId, L = _?.params ? { ..._.params } : void 0, M = x, te = o.requestId, F = () => w || M !== x, U = (G, me, ce, q = !0) => (q && !w && r("tile-event", { request_id: te, name: "action-done", detail: { action: f, status: G } }), { action: f, status: G, error: me, envelope: ce });
    if (!_ || !_.url)
      return U("failed", { code: "undeclared", message: "This action is not declared for the tile." }, null);
    if (_.confirm && (!await t.confirm({ action: f, args: m, ...A.confirmMessage ? { message: A.confirmMessage } : {} }) || F()))
      return U("cancelled", null, null, !1);
    const B = JSON.stringify(L ? [m, E, L] : m), J = C.get(f), re = J && J.args === B ? J.key : t.uuid();
    C.delete(f);
    const le = () => C.set(f, { args: B, key: re });
    let H = 0, Q = null, N = null;
    for (; ; ) {
      try {
        const q = await t.http.post(_.url, L ? { args: m, idempotency_key: re, tile: E, params: L } : { args: m, idempotency_key: re });
        H = q.status, Q = q.data;
      } catch {
        return le(), U("unknown", { code: "network_error", message: "The action could not be reached." }, null);
      }
      if (N = Nt(Q) && typeof Q.state == "string" ? Q : null, w)
        return U("cancelled", null, null, !1);
      if (!(N && N.state === "computing" && H >= 200 && H < 300))
        break;
      if (F())
        return le(), U("unknown", qt, Q);
      const G = N.retry_after_ms, me = typeof G == "number" && Number.isFinite(G) && G >= 0 ? G : ir, ce = await _e(me);
      if (w)
        return U("cancelled", null, null, !1);
      if (!ce || F())
        return le(), U("unknown", qt, Q);
    }
    const ye = N && Nt(N.error) ? N.error : null, ae = ye ? {
      code: typeof ye.code == "string" ? ye.code : "action_failed",
      message: typeof ye.message == "string" ? ye.message : "The action failed."
    } : null;
    let O;
    H === 403 ? O = "denied" : N && typeof N.state == "string" && Ha.has(N.state) && H < 500 ? O = N.state : H >= 500 ? O = "unknown" : O = "failed", O === "unknown" && le();
    const Se = O === "done" ? null : ae ?? { code: O === "denied" ? "denied" : `http_${H}`, message: O === "denied" ? "You may not run this action." : "The action did not finish." };
    return U(O, Se, Q);
  }
  return { start: Z, reconfigure: ne, dispose: ke, snapshot: Ce, refresh: K, setLocal: D, runAction: ee, emitTileEvent: oe };
}
const Ka = {
  containerType: "inline-size",
  containerName: "tile",
  display: "block",
  boxSizing: "border-box",
  width: "100%",
  height: "100%",
  margin: "0",
  padding: "0",
  overflow: "hidden"
}, Ja = {
  display: "block",
  boxSizing: "border-box",
  width: "100%",
  height: "100%",
  margin: "0",
  padding: "0",
  overflow: "auto"
}, as = Ht({
  name: "TileRoot",
  setup(e, { slots: t }) {
    return () => ze(
      "div",
      { class: "dash-tile-root", "data-tile-root": "", style: Ka },
      [ze("div", { class: "dash-tile-scroll", "data-tile-scroll": "", style: Ja }, t.default?.())]
    );
  }
}), Bt = { status: "loading", inputs: {}, hasData: !1, error: null, missingInputs: [] };
function Ga(e) {
  return !e || e.status === "empty" || e.status === "denied" || e.status === "loading" ? null : e.data ?? null;
}
function Qa(e) {
  const t = ie(() => aa(e.props.value)), r = zt(Bt), a = zt(null);
  let s = null, n = null, o = null;
  function d(u) {
    o = u, n?.setLocal(u);
  }
  function i(u) {
    const C = s;
    s = null, a.value = null, C?.(u);
  }
  const b = da((u) => (i(!1), new Promise((C) => {
    s = C, a.value = u;
  }))), S = { ...va(b), ...e.deps };
  Wt(
    () => t.value.requestId,
    (u) => {
      if (i(!1), !u) {
        n?.dispose(), n = null, r.value = Bt;
        return;
      }
      if (n) {
        n.reconfigure(t.value);
        return;
      }
      const C = Wa(t.value, S, e.emit, (V) => {
        n === C && (r.value = V);
      }, e.validate, { optionalInputs: e.optionalInputs });
      n = C, o && C.setLocal(o), C.start();
    },
    { immediate: !0 }
  ), mr(() => {
    n?.dispose(), n = null, i(!1);
  });
  const w = ie(() => r.value.status), T = ie(() => r.value.inputs), x = ie(() => r.value.hasData), h = ie(() => Zr(w.value, x.value, t.value.stateDisplay));
  return {
    /** The tile attributes, parsed. */
    config: t,
    /** The status of the whole tile, from its required inputs. */
    status: w,
    /** True while the tile has data from an earlier read to show, also during a new read or after an error. */
    hasData: x,
    /** The error of a required input that failed or was denied, else null. */
    error: ie(() => r.value.error),
    /** Optional inputs that were denied or failed. */
    missingInputs: ie(() => r.value.missingInputs),
    /** Every input by name. */
    inputs: T,
    /** The value of an input that the tile may draw, else null. */
    data: (u) => r.value.status === "denied" ? null : Ga(r.value.inputs[u]),
    /** The data field that a tile field maps to (`fields` attribute). */
    fieldName: (u) => ia(t.value.fields, u),
    options: ie(() => t.value.options),
    params: ie(() => t.value.params),
    fields: ie(() => t.value.fields),
    /** `compact`, `medium` or `expanded` (tile contract section 5.4). */
    sizeClass: ie(() => t.value.sizeClass),
    /** The effective state display preference. It is set only on a tile whose claim has `draws_states`, else all `keep`. */
    stateDisplay: ie(() => t.value.stateDisplay),
    /**
     * What a tile with `draws_states: true` draws for its status: a status panel (`panel`) in place of the data,
     * or a mark (`mark`) beside the old data. The board draws neither for such a tile (tile contract section 4.4).
     */
    presentation: h,
    /** The pending confirmation of the fallback dialog, for `<TileConfirm>`. The Host's `host.confirm()` is used first. */
    confirmRequest: a,
    answerConfirm: i,
    runAction: (u, C = {}, V = {}) => n ? n.runAction(u, C, V) : Promise.resolve({ action: u, status: "failed", error: { code: "not_started", message: "The tile has no configuration yet." }, envelope: null }),
    emitTileEvent: (u, C) => n?.emitTileEvent(u, C),
    /**
     * Read one input (or all) again, as a viewer's refresh. An input that is computing follows its running
     * operation and starts no second run. The board's refresh controls reach the tile through its `data-sources`
     * (`refresh` counter), and the helper calls the same method.
     */
    refresh: (u) => n?.refresh(u),
    /**
     * The tile reports its own failure: the status is `error` with this code, message and field, whatever the
     * inputs say. Use it for a value that the tile checks itself, and for a failed optional input that the tile
     * needs (an optional input never reaches the tile's error by itself). A denied required input still wins.
     */
    fail: (u) => d({ status: "error", error: u }),
    /** End a failure that `fail` set. A state that `setLocal` set for another reason stays. */
    clearFail: () => {
      o?.status === "error" && d(null);
    },
    /** Set the tile's own state (`loading`, `computing`, `empty` or `error`), or `null` to end it. */
    setLocal: d
  };
}
const ss = {
  ...Ct,
  properties: {
    ...Ct.properties,
    "event-bindings": { type: "object", default: {}, description: 'Map of tile event names to the distinct $event fields read by compiled on rules, for example { select: ["series"] }. Chart tables offer one filter button per series, row or cell according to these fields. Missing bindings keep the table text only.' }
  }
};
function is(e, t) {
  const r = Jr(), a = Gr(), s = ie(() => {
    const o = r.value.eventBindings ?? r.value["event-bindings"], d = o !== null && typeof o == "object" && !Array.isArray(o) ? o.select : void 0;
    return Array.isArray(d) && d.every((i) => typeof i == "string") ? [...new Set(d)] : [];
  }), n = ie(() => s.value.length > 0);
  return { ...Qa({ props: r, emit: a, validate: e, optionalInputs: t }), selectFields: s, selectEnabled: n };
}
const ns = ":root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host{display:block;position:relative;width:100%;height:100%;box-sizing:border-box;color:var(--p-text-color);font-family:inherit;font-kerning:normal;text-rendering:optimizeLegibility;--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-primary-darkest: 0;--kx-primary-lightest: .132;--kx-ink-primary: var(--p-primary-color)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@supports (color: color(from red xyz-d65 calc(x*min(1,1 / max(y,.1))) y z)){:host{--kx-ink-primary: color(from var(--p-primary-color) xyz-d65 calc(.9505 - ((.9505 - (x*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1 - ((1 - (y*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1.0891 - ((1.0891 - (z*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) )}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)){--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1}}:host(.w-theme-dark),:host-context(.w-theme-dark){--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1}:host>div{width:100%;height:100%}.dash-text{padding:.75rem;box-sizing:border-box;color:var(--dash-text-color, var(--p-text-color));font-size:var(--dash-text-size, inherit)}.dash-text:has(.dash-text__markdown){padding-block:0}.dash-text__markdown{display:block;color:inherit;font:inherit}.dash-text__none{margin:0;color:var(--p-text-muted-color)}.dash-text__plain{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.dash-text__label{margin:0 0 .25rem;font-size:var(--dash-tile-title-size, .875rem);color:var(--dash-text-label-color, var(--dash-tile-title-color, var(--p-text-muted-color)));font-weight:var(--dash-tile-title-weight, inherit);overflow-wrap:anywhere}.dash-text--labelled:has(.dash-text__markdown){padding-block-start:.75rem}.dash-text--statement{--dash-statement-scale: 1.5;--dash-statement-size: var(--dash-text-size, calc(.8125rem * var(--dash-statement-scale)))}.dash-text--statement .dash-text__label{margin-block-end:.5rem}.dash-text--statement .dash-text__markdown,.dash-text--statement .dash-text__plain{max-inline-size:calc(var(--dash-statement-size) * 32);text-wrap:pretty}.dash-text--statement .dash-text__markdown{--p-font-body-scale: var(--dash-statement-scale);--p-font-body-line-height: 1.4;display:flow-root;margin-block-start:calc(-.8125rem * var(--p-font-body-scale))}.dash-text--statement .dash-text__plain{font-size:var(--dash-statement-size);line-height:1.4}@supports (line-height: calc(2px/1px)){.dash-text--statement .dash-text__markdown{--p-font-body-scale: calc(var(--dash-statement-size) / .8125rem)}}@container tile (width < 240px){.dash-text--statement{--dash-statement-scale: 1.3}}@container tile (width >= 480px){.dash-text--statement{--dash-statement-scale: 1.7}}@container tile (width >= 720px){.dash-text--statement{--dash-statement-scale: 1.85}}.dash-kpi__label,.dash-text__label,.dash-chart__title,.dash-echarts__title,.dash-table__caption,.dash-text__plain{padding-inline-end:var(--dash-tile-action-space, 0px)}.dash-table .dash-table__caption{padding-inline-end:calc(.75rem + var(--dash-tile-action-space, 0px))}.dash-probe,.dash-probe.dash-table__status{display:none}.dash-probe--text{color:var(--p-text-color)}.dash-probe--muted{color:var(--p-text-muted-color)}.dash-probe--grid{color:var(--p-content-border-color)}.dash-probe--surface{color:var(--p-content-background)}.dash-probe--tone[data-tone=good]{color:var(--dash-status-good, color-mix(in srgb, var(--p-success-500) 75%, black))}.dash-probe--tone[data-tone=warning]{color:var(--dash-status-warning, color-mix(in srgb, var(--p-warn-500) 92%, black))}.dash-probe--tone[data-tone=bad]{color:var(--dash-status-bad, color-mix(in srgb, var(--p-danger-500) 90%, black))}.dash-probe--tone[data-tone=neutral]{color:var(--dash-status-neutral, color-mix(in srgb, var(--p-surface-500) 80%, white))}.dash-probe--tone[data-tone=info]{color:var(--dash-status-info, color-mix(in srgb, var(--p-info-500) 80%, black))}.dash-probe--tone[data-tone=routine]{color:color-mix(in srgb,color-mix(in srgb,var(--p-info-600) 30%,var(--p-surface-500)) 88%,white)}:host(.w-theme-dark) .dash-probe--tone[data-tone=good]{color:var(--dash-status-good, var(--p-success-500))}:host(.w-theme-dark) .dash-probe--tone[data-tone=warning]{color:var(--dash-status-warning, var(--p-warn-500))}:host(.w-theme-dark) .dash-probe--tone[data-tone=bad]{color:var(--dash-status-bad, var(--p-danger-500))}:host(.w-theme-dark) .dash-probe--tone[data-tone=neutral]{color:var(--dash-status-neutral, var(--p-surface-500))}:host(.w-theme-dark) .dash-probe--tone[data-tone=info]{color:var(--dash-status-info, var(--p-info-500))}:host(.w-theme-dark) .dash-probe--tone[data-tone=routine]{color:color-mix(in srgb,var(--p-info-500) 25%,var(--p-surface-500))}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)) .dash-probe--tone[data-tone=good]{color:var(--dash-status-good, var(--p-success-500))}:host(:not(.w-theme-light)) .dash-probe--tone[data-tone=warning]{color:var(--dash-status-warning, var(--p-warn-500))}:host(:not(.w-theme-light)) .dash-probe--tone[data-tone=bad]{color:var(--dash-status-bad, var(--p-danger-500))}:host(:not(.w-theme-light)) .dash-probe--tone[data-tone=neutral]{color:var(--dash-status-neutral, var(--p-surface-500))}:host(:not(.w-theme-light)) .dash-probe--tone[data-tone=info]{color:var(--dash-status-info, var(--p-info-500))}:host(:not(.w-theme-light)) .dash-probe--tone[data-tone=routine]{color:color-mix(in srgb,var(--p-info-500) 25%,var(--p-surface-500))}}.dash-sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.dash-kpi{display:flex;flex-direction:column;justify-content:flex-start;gap:.25rem;min-height:100%;padding:.75rem;box-sizing:border-box;color:var(--p-text-color)}.dash-kpi__label{margin:0;font-size:var(--dash-tile-title-size, .875rem);color:var(--dash-kpi-label-color, var(--dash-tile-title-color, var(--p-text-muted-color)));font-weight:var(--dash-tile-title-weight, inherit)}.dash-kpi__value{margin:0;color:var(--dash-kpi-value-color, inherit);font-size:var(--dash-kpi-value-size, 2rem);font-weight:var(--dash-kpi-value-weight, 600);line-height:1.2;font-variant-numeric:tabular-nums;white-space:nowrap}.dash-kpi__value--none{white-space:normal;font-size:var(--dash-kpi-value-size, 1.25rem);font-weight:var(--dash-kpi-value-weight, 400);color:var(--dash-kpi-value-color, var(--p-text-muted-color))}.dash-kpi--hero{gap:.5rem;padding:.75rem}.dash-kpi--hero .dash-kpi__value{font-size:var(--dash-kpi-value-size, min(36cqi, var(--dash-kpi-hero-size, 112px), var(--dash-kpi-hero-limit, 90px)));line-height:1.05;font-weight:var(--dash-kpi-value-weight, 600)}.dash-kpi--hero .dash-kpi__value{font-family:var(--dash-kpi-hero-font-family, var(--p-font-heading-family));font-variant-numeric:tabular-nums lining-nums}.dash-kpi--hero .dash-kpi__affix{font-size:.48em}.dash-kpi--compact{padding:.75rem}.dash-kpi__affix{font-size:.6em}.dash-kpi--compact .dash-kpi__value{font-size:var(--dash-kpi-value-size, 1.5rem)}.dash-kpi--support .dash-kpi__value{font-size:var(--dash-kpi-value-size, clamp(2rem, 15cqi, 3rem));line-height:1.15}.dash-kpi--support .dash-kpi__value--none{font-size:var(--dash-kpi-value-size, 1.25rem)}.dash-kpi__eyebrow{text-transform:uppercase;letter-spacing:.08em;font-size:.75rem;font-weight:600}.dash-kpi--hero .dash-kpi__eyebrow+.dash-kpi__label{margin-block-start:-.25rem}.dash-kpi__comparison{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.dash-kpi__delta{display:inline-flex;align-items:center;gap:.25rem;padding:.125rem .5rem;border-radius:var(--p-content-border-radius);font-size:.8125rem;font-weight:600;color:var(--p-text-hover-muted-color, var(--p-text-muted-color));background:var(--p-content-hover-background);font-variant-numeric:tabular-nums}.dash-kpi__delta--good{color:var(--dash-kpi-delta-positive-color, var(--p-success-800));background:color-mix(in srgb,var(--p-success-500) 15%,transparent)}.dash-kpi__delta--bad{color:var(--dash-kpi-delta-negative-color, var(--p-danger-700));background:color-mix(in srgb,var(--p-danger-500) 15%,transparent)}:host(.w-theme-dark) .dash-kpi__delta--good{color:var(--dash-kpi-delta-positive-color, var(--p-success-300))}:host(.w-theme-dark) .dash-kpi__delta--bad{color:var(--dash-kpi-delta-negative-color, var(--p-danger-300))}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)) .dash-kpi__delta--good{color:var(--dash-kpi-delta-positive-color, var(--p-success-300))}:host(:not(.w-theme-light)) .dash-kpi__delta--bad{color:var(--dash-kpi-delta-negative-color, var(--p-danger-300))}}.dash-kpi__baseline,.dash-kpi__caption{margin:0;color:var(--p-text-muted-color);overflow-wrap:anywhere}.dash-kpi__baseline{font-size:.8125rem}.dash-kpi__caption{font-size:.875rem;line-height:1.5}.dash-kpi--hero :is(.dash-kpi__delta,.dash-kpi__baseline,.dash-kpi__caption){font-size:clamp(1rem,.79rem + .96cqi,1.125rem)}.dash-kpi--hero .dash-kpi__caption{line-height:1.4}.dash-kpi--hero .dash-kpi__value--none{font-size:var(--dash-kpi-value-size, 1.25rem)}.dash-kpi__side{container:kpi-side / inline-size;display:flex;flex-direction:column;gap:inherit;min-width:0;flex:none}.dash-kpi__side:has(>.dash-kpi__course){flex:1 0 auto}@container tile (width >= 676px){.dash-kpi.dash-kpi--zones{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-rows:repeat(5,auto) 1fr;gap:0 2rem}.dash-kpi--zones>:not(.dash-kpi__side){grid-column:1}.dash-kpi--zones>:not(.dash-kpi__side)+:not(.dash-kpi__side){margin-block-start:.25rem}.dash-kpi--hero.dash-kpi--zones>:not(.dash-kpi__side)+:not(.dash-kpi__side){margin-block-start:.5rem}.dash-kpi--hero.dash-kpi--zones>.dash-kpi__eyebrow+.dash-kpi__label{margin-block-start:.25rem}.dash-kpi--zones>.dash-kpi__side{grid-column:2;grid-row:1 / -1;gap:.75rem}.dash-kpi--zones .dash-kpi__details{order:-1;margin-block-start:2px}.dash-kpi.dash-kpi--zones .dash-kpi__side:not(:has(>.dash-kpi__details))>.dash-kpi__course{margin-block-start:2px;padding-block-start:0}.dash-kpi--hero.dash-kpi--zones>.dash-kpi__side:not(:has(>.dash-kpi__course)){grid-row:calc(var(--dash-kpi-titles, 0) + 1) / -1;align-self:start;translate:0 max(0px,var(--dash-kpi-number, calc(1.05*min(36cqi, var(--dash-kpi-hero-size, 112px), var(--dash-kpi-hero-limit, 90px))) ) / 2 - 50%)}.dash-kpi--hero:has(>.dash-kpi__label)>.dash-kpi__side:not(:has(>.dash-kpi__course)){margin-block-start:.5rem}.dash-kpi--hero .dash-kpi__side:not(:has(>.dash-kpi__course)) .dash-kpi__details{margin-block-start:0}.dash-kpi--hero .dash-kpi__side:not(:has(>.dash-kpi__course)) .dash-kpi__details dt{font-size:13px}.dash-kpi--hero .dash-kpi__side:not(:has(>.dash-kpi__course)) .dash-kpi__details dd:not(.dash-kpi__change){font-size:var(--dash-kpi-detail-size)}}.dash-kpi__course{display:flex;flex:none;flex-direction:column;gap:.25rem;min-width:0;margin-block-start:auto;padding-block-start:.25rem}.dash-kpi__trend{position:relative;flex:none;height:48px;min-height:48px;margin-inline:2px 5px}.dash-kpi--hero .dash-kpi__course,.dash-kpi--support .dash-kpi__course{flex:1 0 auto;margin-block-start:.5rem;padding-block-start:0}.dash-kpi--hero .dash-kpi__trend,.dash-kpi--support .dash-kpi__trend{flex:1 1 48px;height:auto}.dash-kpi--hero .dash-kpi__trend{min-height:72px}.dash-kpi__trend-label,.dash-kpi__trend-range{margin:0;font-size:max(12px,.75rem);line-height:1.4;color:var(--p-text-muted-color)}.dash-kpi__trend-label{overflow-wrap:anywhere}.dash-kpi__trend-range{display:flex;justify-content:space-between;gap:1rem;white-space:nowrap;font-variant-numeric:tabular-nums lining-nums}.dash-kpi__trend-range>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.dash-kpi__trend svg{position:absolute;inset:0;display:block;width:100%;height:100%;overflow:visible}.dash-kpi__trend-line{fill:none;stroke:currentColor;stroke-width:2px;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.dash-kpi__trend-area{fill:currentColor;opacity:.12}.dash-kpi__trend-point{position:absolute;width:8px;height:8px;translate:-50% -50%;border-radius:50%;background:currentColor;box-shadow:0 0 0 2px var(--p-content-background)}.dash-kpi__trend-point--open{box-sizing:border-box;border:2px solid currentColor;background:var(--p-content-background)}.dash-kpi__details,.dash-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:1rem;margin:0}.dash-kpi__details{margin-block-start:.25rem;grid-template-columns:repeat(auto-fill,minmax(var(--dash-kpi-detail-track, 8rem),1fr));gap:12px}.dash-kpi__details:not(.dash-kpi__details--many){row-gap:4px}.dash-kpi__details>div{display:flex;flex-wrap:wrap;align-items:baseline;align-content:flex-start;gap:.375rem .75rem}.dash-kpi__details dt{flex:1 1 var(--dash-kpi-detail-basis, 100%);min-width:40%}.dash-kpi__details dd{flex:0 1 auto;min-width:var(--dash-kpi-detail-basis, 100%)}.dash-kpi__details>div,.dash-stats__item{min-width:0}.dash-kpi__details dt,.dash-stats dt{font-size:max(12px,.75rem);color:var(--p-text-muted-color);overflow-wrap:anywhere}.dash-kpi__details dd,.dash-stats dd{margin:.375rem 0 0;font-size:1.125rem;font-weight:600;font-variant-numeric:tabular-nums lining-nums;overflow-wrap:anywhere}.dash-kpi__details dd{margin:0}.dash-kpi--hero .dash-kpi__details dd{font-size:clamp(1.25rem,9.375cqi + 2.25px,1.875rem);line-height:1.2}.dash-kpi--hero .dash-kpi__details--many dd{font-size:clamp(1.25rem,9.375cqi + 2.25px,1.5rem)}.dash-kpi .dash-kpi__details .dash-kpi__change{color:var(--p-text-muted-color);font-size:.8125rem;font-weight:400;line-height:1.5}.dash-kpi .dash-kpi__change .dash-kpi__delta{font-size:inherit}.dash-kpi .dash-kpi__details .dash-kpi__change{min-width:max(5.5rem,var(--dash-kpi-detail-basis, 100%))}.dash-stats{padding:.75rem;box-sizing:border-box;color:var(--p-text-color)}.dash-stats dt{color:var(--dash-stats-label-color, var(--p-text-muted-color))}.dash-stats dd{color:var(--dash-stats-value-color, inherit);font-size:1.3125rem}.dash-stats__title{margin:0;padding:.75rem .75rem 0;color:var(--dash-tile-title-color, inherit);font-size:var(--dash-tile-title-size, .875rem);font-weight:var(--dash-tile-title-weight, 600)}.dash-stats__title+.dash-stats{padding-block-start:.5rem}.dash-stats .dash-stats__change{margin-block-start:.25rem;color:var(--p-text-muted-color);font-size:.8125rem;font-weight:400}.dash-stats dd[data-missing]{color:var(--dash-stats-value-color, var(--p-text-muted-color));font-size:1rem;font-weight:400;line-height:1.96875rem}.dash-stats dd.dash-stats__text{font-size:1.125rem;line-height:1.96875rem}.dash-stats dd:has(>.dash-table__status){font-size:.875rem}.dash-stats .dash-table__status{line-height:1.5;vertical-align:middle}.dash-stats dd.dash-stats__prose{margin-block-start:calc(.375rem + 5px);font-size:14px;font-weight:400;line-height:1.4}.dash-stats--columns{grid-template-columns:repeat(var(--dash-stats-columns),minmax(0,1fr))}@container tile (width < 956px){.dash-stats--columns{grid-template-columns:repeat(min(var(--dash-stats-columns),4),minmax(0,1fr))}}@container tile (width < 480px){.dash-stats--columns{grid-template-columns:repeat(min(var(--dash-stats-columns),2),minmax(0,1fr))}}.dash-stats{grid-auto-flow:row dense}.dash-stats__item--note{grid-column:1 / -1}.dash-stats .dash-stats__item--note dd.dash-stats__prose{margin-block-start:.25rem}@container tile (width >= 956px){.dash-stats--note{grid-template-columns:var(--dash-stats-tracks);column-gap:2.5rem}.dash-stats--note .dash-stats__item--note{grid-column:auto}.dash-stats--note .dash-stats__item--note dd.dash-stats__prose{margin-block-start:calc(.375rem + 5px)}}.dash-stats--list{display:block;padding:0 0 .75rem;font-size:.875rem;line-height:1.5}.dash-stats--list .dash-stats__item{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:.25rem .75rem;padding:.5rem .75rem;border-bottom:1px solid var(--p-content-border-color)}.dash-stats--list .dash-stats__item dt{flex:1 1 30%;min-width:min-content;font-size:inherit;overflow-wrap:break-word}.dash-stats--list .dash-stats__item dd,.dash-stats--list .dash-stats__item dd:is(.dash-stats__text,.dash-stats__prose,[data-missing]){flex:0 1 auto;max-width:70%;margin:0;font-size:inherit;font-weight:500;line-height:inherit;text-align:end}.dash-stats--list .dash-stats__item dd:not(.dash-stats__text,.dash-stats__prose,[data-missing]){flex-shrink:0;max-width:none;white-space:nowrap}.dash-stats--list .dash-stats__item dd.dash-stats__change{flex:0 0 auto;font-size:.8125rem}.dash-stats--list :is(.dash-table__status,.dash-kpi__delta){margin-block:-2px}.dash-select{display:flex;flex-direction:column;justify-content:safe center;gap:.375rem;height:100%;overflow-y:auto;padding:var(--dash-control-padding, .75rem);box-sizing:border-box;color:var(--p-text-color)}.dash-select__label{margin:0;font-size:var(--dash-tile-title-size, .875rem);color:var(--dash-tile-title-color, var(--p-text-muted-color));font-weight:var(--dash-tile-title-weight, inherit)}.dash-select__control{width:100%}.dash-chart{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;margin:0;padding:.75rem;box-sizing:border-box;color:var(--p-text-color)}.dash-chart__title{color:var(--dash-tile-title-color, inherit);margin:0 0 .25rem;font-size:var(--dash-tile-title-size, .875rem);font-weight:var(--dash-tile-title-weight, 600);line-height:1.5}.dash-chart__plot{position:relative;overflow:clip;flex:1 1 0;min-height:96px}.dash-chart__viewport-group{display:flex;flex:1 1 0;min-height:max(96px,var(--dash-plot-minimum, 0px));min-width:0;flex-direction:column}.dash-chart__viewport{display:flex;flex:1 1 0;min-width:0;min-height:96px;overflow-x:auto;overflow-y:hidden}.dash-chart__viewport .dash-chart__plot{flex:1 0 auto}.dash-chart__viewport:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:calc(-1 * var(--p-focus-ring-width))}.dash-chart__scroll-cue{margin:.25rem 0 0;font-size:.75rem;color:var(--p-text-muted-color)}.dash-chart__context{flex:0 0 auto;margin:8px 0 0;font-size:.875rem;line-height:1.5;color:var(--p-text-muted-color)}.dash-chart--chartjs .dash-chart__viewport-group{min-height:max(200px,var(--dash-plot-minimum, 0px))}.dash-chart--chartjs .dash-chart__viewport,.dash-chart--chartjs .dash-chart__plot{min-height:200px}.dash-chart--round{container:dash-round / inline-size}@container dash-round (width <= 320px){.dash-chart__viewport-group{flex:0 0 200px;inline-size:min(100%,200px);align-self:center}}@container dash-round (width < 280px){.dash-chart__viewport-group{flex-basis:160px;inline-size:min(100%,160px)}.dash-chart--round :is(.dash-chart__viewport-group,.dash-chart__viewport,.dash-chart__plot){min-height:160px}}.dash-chart__plot--ring{container-type:size}.dash-chart__canvas{position:absolute;inset:0;display:block}wippy-echarts.dash-chart__canvas,wippy-chartjs.dash-chart__canvas{width:100%;height:100%;min-height:0;min-width:0;aspect-ratio:auto}@container dash-round (width < 280px){wippy-chartjs.dash-chart__canvas{inset:0 auto auto 0;width:125%;height:125%;transform:scale(.8);transform-origin:top left}}.dash-chart__legend{display:flex;flex:0 0 auto;flex-wrap:wrap;gap:.375rem 1rem;list-style:none;margin:.5rem 0 0;padding:0;font-size:max(12px,.75rem);line-height:1.5}.dash-chart__legend li{display:flex;align-items:baseline;gap:.375rem;min-width:0;overflow-wrap:anywhere}.dash-chart__swatch{display:inline-block;flex:0 0 .5rem;width:.5rem;height:.5rem;border-radius:50%;background:var(--dash-legend-color)}.dash-chart__swatch--open{box-sizing:border-box;border:1.5px solid var(--dash-legend-color, var(--p-text-muted-color));background:none}.dash-chart__swatch--dashed{flex-basis:1rem;width:1rem;border-radius:0;background:linear-gradient(90deg,var(--dash-legend-color) 0 37.5%,transparent 37.5% 62.5%,var(--dash-legend-color) 62.5%) center / 100% 2px no-repeat}.dash-chart__open{color:var(--p-text-muted-color)}.dash-ring__centre{position:absolute;top:50%;left:50%;translate:-50% -50%;width:60cqmin;height:60cqmin;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;overflow-wrap:anywhere}.dash-ring__percentage{font-size:clamp(1rem,16cqmin,2rem);line-height:1.2;font-weight:600;font-variant-numeric:tabular-nums}.dash-ring__total{margin:0}.dash-ring__total .dash-ring__percentage{display:block;inline-size:100%;overflow:hidden;white-space:nowrap}.dash-ring__caption,.dash-ring__denominator{font-size:.75rem;color:var(--p-text-muted-color)}.dash-ring__caption{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.dash-ring__denominator{inline-size:100%;min-inline-size:0;white-space:normal;flex:0 0 auto;margin:.25rem 0 0;text-align:center;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.dash-chart-data:focus-within{inset:.25rem;z-index:1;width:auto;height:auto;margin:0;padding:.5rem;overflow:auto;clip-path:none;white-space:normal;background:var(--p-content-background);color:var(--p-text-color)}.dash-chart-data__table{width:100%;white-space:normal;border-collapse:collapse;font-size:.875rem;font-variant-numeric:tabular-nums lining-nums}.dash-chart-data__table caption,.dash-chart-data__table th,.dash-chart-data__table td{padding:.5rem;text-align:start;border-bottom:1px solid var(--p-content-border-color)}.dash-chart-data__filter{display:block;margin-block-start:.25rem;text-align:start;white-space:nowrap}.dash-chart-data .dash-chart-data__filter:focus-visible,.dash-chart:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset)}.dash-chart__legend--values{display:grid;gap:.25rem}.dash-chart__legend--values li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;width:100%}.dash-chart__legend--values strong{font-weight:600;font-variant-numeric:tabular-nums lining-nums;overflow-wrap:anywhere}.dash-chart__total{margin:.5rem 0 0;font-size:.75rem;color:var(--p-text-muted-color);overflow-wrap:anywhere}.dash-table-frame{display:flex;flex-direction:column;height:100%;min-width:0;box-sizing:border-box;padding-block-end:.75rem}.dash-table__scroll-cue{margin:0;padding:.25rem .75rem 0;line-height:1.5}.dash-table__scroll-cue--idle{visibility:hidden}.dash-table{position:relative;flex:1 1 0;min-height:0;min-width:0;overflow:auto;box-sizing:border-box;color:var(--p-text-color)}.dash-table:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:calc(-1 * var(--p-focus-ring-width))}.dash-table__grid{width:100%;border-collapse:collapse;font-size:.875rem;line-height:1.5}@container tile (width < 480px){.dash-table__grid{overflow-wrap:anywhere}.dash-table__grid th{width:var(--dash-column-width, auto);min-width:var(--dash-column-least, 0);white-space:var(--dash-column-wrap, normal);overflow-wrap:break-word}.dash-table__grid .dash-table__cell--line{white-space:nowrap}.dash-table__grid .dash-table__status{max-width:calc(16ch + 2rem)}.dash-table__grid--tight th{min-width:min(var(--dash-column-least, 0px),10ch);white-space:normal}.dash-table__grid--tight :is(th,td):not(:first-child){padding-inline-start:.375rem}.dash-table__grid--tight :is(th,td):not(:last-child){padding-inline-end:.375rem}}.dash-table__caption{display:table-caption!important;color:var(--dash-tile-title-color, inherit);padding:.75rem .75rem .5rem;text-align:left;font-size:var(--dash-tile-title-size, inherit);font-weight:var(--dash-tile-title-weight, 600);line-height:1.5}.dash-table__more{position:sticky;left:.75rem;display:block;width:max-content;margin:.25rem 0 0;padding:.125rem 0;border:0;background:none;color:var(--kx-ink-primary);font:inherit;font-size:.8125rem;font-weight:500;line-height:1.5;cursor:pointer}.dash-table__more:hover{text-decoration:underline}.dash-table__more:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:2px}.dash-table__grid th,.dash-table__grid td{padding:.5rem .75rem;text-align:left;border-bottom:1px solid var(--p-content-border-color)}.dash-table__grid th{position:sticky;top:0;background:var(--p-content-background);color:var(--p-text-muted-color);font-weight:600}.dash-table__grid .dash-table__cell--numeric{text-align:right;font-variant-numeric:tabular-nums}.dash-table__status{display:inline-flex;align-items:center;gap:.375em;max-width:100%;box-sizing:border-box;padding:.125em .5em;border-radius:1em;font-weight:600;white-space:nowrap}.dash-table__status-text{min-width:0;overflow:hidden;text-overflow:ellipsis}.dash-table__status-dot{flex:none;inline-size:.45em;block-size:.45em;border-radius:50%;background:currentColor}.dash-table__status[data-tone=good]{color:var(--dash-status-good, var(--p-success-800, var(--p-text-color)));background:var(--p-success-100, var(--p-content-background))}.dash-table__status[data-tone=warning]{color:var(--dash-status-warning, var(--p-warn-800, var(--p-text-color)));background:var(--p-warn-100, var(--p-content-background))}.dash-table__status[data-tone=bad]{color:var(--dash-status-bad, var(--p-danger-800, var(--p-text-color)));background:var(--p-danger-100, var(--p-content-background))}.dash-table__status[data-tone=neutral]{color:var(--dash-status-neutral, var(--p-surface-600, var(--p-text-color)));background:var(--p-surface-100, var(--p-content-background))}.dash-table__status[data-tone=info]{color:var(--dash-status-info, var(--p-info-800, var(--p-text-color)));background:var(--p-info-100, var(--p-content-background))}:host(.w-theme-dark) .dash-table__status[data-tone=good]{color:var(--dash-status-good, var(--p-success-400, var(--p-text-color)));background:var(--p-success-950, var(--p-content-background))}:host(.w-theme-dark) .dash-table__status[data-tone=warning]{color:var(--dash-status-warning, var(--p-warn-400, var(--p-text-color)));background:var(--p-warn-950, var(--p-content-background))}:host(.w-theme-dark) .dash-table__status[data-tone=bad]{color:var(--dash-status-bad, var(--p-danger-400, var(--p-text-color)));background:var(--p-danger-950, var(--p-content-background))}:host(.w-theme-dark) .dash-table__status[data-tone=neutral]{color:var(--dash-status-neutral, var(--p-surface-400, var(--p-text-color)));background:var(--p-surface-950, var(--p-content-background))}:host(.w-theme-dark) .dash-table__status[data-tone=info]{color:var(--dash-status-info, var(--p-info-400, var(--p-text-color)));background:var(--p-info-950, var(--p-content-background))}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)) .dash-table__status[data-tone=good]{color:var(--dash-status-good, var(--p-success-400, var(--p-text-color)));background:var(--p-success-950, var(--p-content-background))}:host(:not(.w-theme-light)) .dash-table__status[data-tone=warning]{color:var(--dash-status-warning, var(--p-warn-400, var(--p-text-color)));background:var(--p-warn-950, var(--p-content-background))}:host(:not(.w-theme-light)) .dash-table__status[data-tone=bad]{color:var(--dash-status-bad, var(--p-danger-400, var(--p-text-color)));background:var(--p-danger-950, var(--p-content-background))}:host(:not(.w-theme-light)) .dash-table__status[data-tone=neutral]{color:var(--dash-status-neutral, var(--p-surface-400, var(--p-text-color)));background:var(--p-surface-950, var(--p-content-background))}:host(:not(.w-theme-light)) .dash-table__status[data-tone=info]{color:var(--dash-status-info, var(--p-info-400, var(--p-text-color)));background:var(--p-info-950, var(--p-content-background))}}.dash-table__grid .dash-table__cell--none,.dash-table__none{color:var(--p-text-muted-color)}@container tile (max-width: 239px){.dash-kpi,.dash-select,.dash-text{padding:.5rem .625rem}.dash-kpi__value{font-size:var(--dash-kpi-value-size, 1.5rem)}.dash-table__grid th,.dash-table__grid td{padding:.375rem .5rem}}.dash-artifact,.dash-artifact__frame{display:block;width:100%;height:100%}.dash-artifact__error{display:flex;flex-direction:column;gap:.25rem;align-items:center;justify-content:center;min-height:100%;padding:.75rem;box-sizing:border-box;text-align:center;color:var(--p-text-color)}.dash-artifact__error-title{font-weight:600;color:var(--kx-ink-danger)}.dash-artifact__error-detail{font-size:.8125rem;color:var(--p-text-muted-color)}.dash-table__date{white-space:nowrap}";
export {
  as as T,
  rs as W,
  ss as c,
  ia as m,
  ns as s,
  Ct as t,
  is as u
};
