import { ref as C, createApp as F } from "vue";
import { addCollection as M } from "@iconify/vue";
import { config as A, addIcons as B, on as W, applyThemeMode as S, host as K, hostCss as Y, loadCss as q, define as J } from "@wippy-fe/proxy";
import { getActivePinia as G, createPinia as Q, setActivePinia as X } from "pinia";
var R = "data-wippy-visible";
function T(r) {
  const e = r.getAttribute(R);
  return e === "true" ? !0 : e === "false" ? !1 : null;
}
var Z = Object.defineProperty, N = (r) => {
  throw TypeError(r);
}, rr = (r, e, o) => e in r ? Z(r, e, { enumerable: !0, configurable: !0, writable: !0, value: o }) : r[e] = o, l = (r, e, o) => rr(r, typeof e != "symbol" ? e + "" : e, o), U = (r, e, o) => e.has(r) || N("Cannot " + o), er = (r, e, o) => (U(r, e, "read from private field"), o ? o.call(r) : e.get(r)), or = (r, e, o) => e.has(r) ? N("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(r) : e.set(r, o), tr = (r, e, o, t) => (U(r, e, "write to private field"), e.set(r, o), o), ar = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], ir = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function I(r) {
  const e = r.startsWith("--") ? r : `--${r}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(e) ? e : null;
}
function nr(...r) {
  const e = /* @__PURE__ */ new Set();
  for (const o of r)
    if (o)
      for (const [t, a] of Object.entries(o)) {
        if ((t === "@light" || t === "@dark") && a && typeof a == "object") {
          for (const [c, n] of Object.entries(a)) {
            const d = typeof n == "string" ? I(c) : null;
            d && e.add(d);
          }
          continue;
        }
        const i = typeof a == "string" ? I(t) : null;
        i && e.add(i);
      }
  return [...e].sort();
}
function sr(r) {
  if (r.length === 0)
    return "";
  const e = r.map((o) => `  ${o}: inherit;`).join(`
`);
  return `${ir} {
${e}
}`;
}
function pr(r, e) {
  const o = sr(e);
  o && D(r, o, "@wippy-fe/css-variables-bridge");
}
function cr(r, e) {
  const t = (e ?? ar).map(async (a) => {
    const i = Y[a];
    if (!i)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${a}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await q(i);
    } catch (c) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${a}" (${i}):`, c), null;
    }
  });
  return Promise.all(t).then((a) => {
    for (const i of a) {
      if (!i)
        continue;
      const c = document.createElement("style");
      c.textContent = i, c.setAttribute("role", "@wippy-fe/host-css"), r.appendChild(c);
    }
  });
}
function lr(r, e) {
  const o = document.createElement("style");
  o.textContent = e, r.appendChild(o);
}
function D(r, e, o) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const a = new CSSStyleSheet();
    a.replaceSync(e), r.adoptedStyleSheets = [...r.adoptedStyleSheets, a];
    return;
  }
  const t = document.createElement("style");
  t.setAttribute("role", o), t.textContent = e, r.appendChild(t);
}
function dr(r, e) {
  D(r, e, "@wippy-fe/custom-css");
}
function $(r) {
  return r.__wippyHost ?? null;
}
function hr(r) {
  return r.replace(/-([a-z])/g, (e, o) => o.toUpperCase());
}
function ur(r, e, o) {
  switch (o.type) {
    case "string":
      return { value: e };
    case "number": {
      const t = Number.parseFloat(e);
      return Number.isNaN(t) ? { value: void 0, error: `Invalid ${r}: expected a number` } : { value: t };
    }
    case "integer": {
      const t = Number.parseInt(e, 10);
      return Number.isNaN(t) ? { value: void 0, error: `Invalid ${r}: expected an integer` } : { value: t };
    }
    case "boolean":
      return { value: e !== "false" };
    case "array":
    case "object":
      try {
        const t = JSON.parse(e);
        return o.type === "array" && !Array.isArray(t) ? { value: void 0, error: `Invalid ${r}: expected a JSON array` } : { value: t };
      } catch {
        return { value: void 0, error: `Invalid ${r}: must be valid JSON` };
      }
    default:
      return { value: e };
  }
}
function P(r, e) {
  const o = {}, t = [];
  for (const [a, i] of Object.entries(e.properties)) {
    const c = r.getAttribute(a), n = hr(a);
    if (c === null) {
      i.default !== void 0 && (o[n] = i.default);
      continue;
    }
    const d = ur(a, c, i);
    d.error ? t.push(d.error) : o[n] = d.value;
  }
  return { props: o, errors: t };
}
var vr = class {
  constructor(r, e) {
    l(this, "_props"), l(this, "_errors"), l(this, "_content"), l(this, "_hostVisibility"), l(this, "_propsListeners", /* @__PURE__ */ new Set()), l(this, "_contentListeners", /* @__PURE__ */ new Set()), l(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), l(this, "_disposed", !1), l(this, "_emitToDom"), l(this, "props"), l(this, "events"), l(this, "content"), l(this, "hostVisibility"), this._props = r.props, this._errors = r.errors, this._content = r.content, this._hostVisibility = r.hostVisibility, this._emitToDom = e;
    const o = this;
    this.props = {
      get value() {
        return o._props;
      },
      get errors() {
        return o._errors;
      },
      subscribe(t, a) {
        return o._subscribeProps(t, a);
      }
    }, this.events = {
      emit(t, a) {
        o._disposed || o._emitToDom(t, a);
      }
    }, this.content = r.hasContent ? {
      get value() {
        return o._content;
      },
      subscribe(t, a) {
        return o._subscribeContent(t, a);
      }
    } : null, this.hostVisibility = {
      get value() {
        return o._hostVisibility;
      },
      subscribe(t, a) {
        return o._subscribeHostVisibility(t, a);
      }
    };
  }
  /** @internal */
  notifyProps(r, e) {
    if (!this._disposed) {
      this._props = r, this._errors = e;
      for (const o of this._propsListeners)
        o(r, e);
    }
  }
  /** @internal */
  notifyContent(r) {
    if (!this._disposed) {
      this._content = r;
      for (const e of this._contentListeners)
        e(r);
    }
  }
  /** @internal */
  notifyHostVisibility(r, e) {
    if (!(this._disposed || r === e)) {
      this._hostVisibility = r;
      for (const o of this._hostVisibilityListeners)
        o(r, e);
    }
  }
  /** @internal */
  dispose() {
    this._disposed || (this._disposed = !0, this._propsListeners.clear(), this._contentListeners.clear(), this._hostVisibilityListeners.clear());
  }
  _subscribeProps(r, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._propsListeners.add(r), e?.immediate && r(this._props, this._errors);
    const o = () => {
      this._propsListeners.delete(r), e?.signal?.removeEventListener("abort", o);
    };
    return e?.signal?.addEventListener("abort", o, { once: !0 }), o;
  }
  _subscribeContent(r, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(r), e?.immediate && r(this._content);
    const o = () => {
      this._contentListeners.delete(r), e?.signal?.removeEventListener("abort", o);
    };
    return e?.signal?.addEventListener("abort", o, { once: !0 }), o;
  }
  _subscribeHostVisibility(r, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(r), e?.immediate && r(this._hostVisibility, this._hostVisibility);
    const o = () => {
      this._hostVisibilityListeners.delete(r), e?.signal?.removeEventListener("abort", o);
    };
    return e?.signal?.addEventListener("abort", o, { once: !0 }), o;
  }
}, z, gr = class extends HTMLElement {
  constructor() {
    super(), l(this, "_internals"), l(this, "_contentObserver", null), l(this, "_initialized", !1), l(this, "_container", null), or(this, z, null), l(this, "_attachment", 0), l(this, "_reactive", null), l(this, "_lastProps", null), l(this, "_lastErrors", []), l(this, "_lastContent", null), l(this, "_themeUnsub", null), l(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = T(this);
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
    const r = this.wippyConfig, e = Object.keys(r.propsSchema.properties), o = r.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...e, ...o, R])];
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
    return $(this);
  }
  /**
   * Emit a CustomEvent that bubbles and crosses shadow DOM boundaries.
   */
  emitEvent(r, e) {
    this.dispatchEvent(new CustomEvent(r, {
      bubbles: !0,
      composed: !0,
      detail: e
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
      const r = this.constructor.wippyConfig, e = !!r.contentTemplate;
      let o, t;
      if (this._lastProps !== null)
        o = this._lastProps, t = this._lastErrors;
      else {
        const i = P(this, r.propsSchema);
        r.validateProps && i.errors.push(...r.validateProps(i.props)), o = i.props, t = i.errors, this._lastProps = o, this._lastErrors = t;
      }
      const a = e ? this._lastContent ?? this._extractContent(r.contentTemplate) : null;
      e && this._lastContent === null && (this._lastContent = a), this._reactive = new vr(
        { props: o, errors: t, content: a, hasContent: e, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    const r = ++this._attachment;
    this._internals.states.add("loading");
    try {
      const e = this.constructor.wippyConfig, o = this._initialized, t = er(this, z) ?? tr(this, z, this.shadowRoot ?? this.attachShadow({ mode: e.shadowMode ?? "open" }));
      let a;
      if (this._container)
        a = this._container;
      else {
        if (this.onInit(t), r !== this._attachment)
          return;
        e.inlineCss && lr(t, e.inlineCss);
        try {
          const g = A?.theming, s = nr(
            g?.global?.cssVariables,
            g?.children?.cssVariables
          );
          pr(t, s);
        } catch {
        }
        if (e.customCss !== !1)
          try {
            const g = A?.theming, s = [g?.global?.customCSS, g?.children?.customCSS].filter(Boolean).join(`
`);
            s && dr(t, s);
          } catch {
          }
        (e.hostCssKeys === void 0 || e.hostCssKeys.length > 0) && cr(t, e.hostCssKeys), a = document.createElement("div"), a.setAttribute("data-wippy-theme-root", "");
        const h = e.containerClasses ?? [];
        h.length > 0 && a.classList.add(...h), t.appendChild(a), this._container = a, B(M);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = W("@theme", (h) => this._applyTheme(h)));
      const { props: i, errors: c } = P(this, e.propsSchema);
      e.validateProps && c.push(...e.validateProps(i));
      const n = i;
      this._lastProps = n, this._lastErrors = c;
      let d = null;
      if (e.contentTemplate && (d = this._extractContent(e.contentTemplate), this._lastContent = d, this._contentObserver = new MutationObserver(() => {
        const h = this._extractContent(e.contentTemplate);
        this._lastContent = h, this._reactive?.notifyContent(h), this.onContentChanged(h);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(t, a, n, c, d, o), r !== this._attachment)
        return;
      this._internals.states.delete("loading"), this._internals.states.add("ready"), o || (this._initialized = !0), this.onReady(), r === this._attachment && this.emitEvent("load");
    } catch (e) {
      if (r !== this._attachment || (this.onError(e), r !== this._attachment))
        return;
      this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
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
  _applyTheme(r = K.getThemeMode?.()) {
    S(r, this), this._container && S(r, this._container);
  }
  disconnectedCallback() {
    const r = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), S("auto", this), this._container && S("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), r === this._attachment && (this.emitEvent("unload"), r === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(r, e, o) {
    if (e === o)
      return;
    if (r === R) {
      const n = this._hostVisible, d = T(this);
      if (d === n)
        return;
      this._hostVisible = d, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(d, n), this.onHostVisibilityChanged(d, n));
      return;
    }
    const t = this.constructor.wippyConfig, { props: a, errors: i } = P(this, t.propsSchema);
    t.validateProps && i.push(...t.validateProps(a));
    const c = a;
    this._lastProps = c, this._lastErrors = i, this._reactive?.notifyProps(c, i), this.onPropsChanged(c, i);
  }
  // ── Hooks ──────────────────────────────────────────────────
  /** Called right after shadow DOM is attached, before CSS or container. */
  onInit(r) {
  }
  /** Called after internals state is set to ready, before the `load` event. */
  onReady() {
  }
  /** Called when connectedCallback throws. Default logs to console. */
  onError(r) {
    console.error(`${this.constructor.name} initialization failed:`, r);
  }
  /** Called when observed attributes change. Override to update framework state. */
  onPropsChanged(r, e) {
  }
  /**
   * Called when the host changes logical activity. `null` means unmanaged.
   * This does not imply a DOM remount or a CSS/viewport visibility change.
   */
  onHostVisibilityChanged(r, e) {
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
  _extractContent(r) {
    const e = this.querySelector(`template[data-type="${r}"]`);
    return e ? e.content.textContent?.trim() || e.textContent?.trim() || "" : null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(r) {
  }
};
z = /* @__PURE__ */ new WeakMap();
function xr(r) {
  return r.__wippyHostBus ?? null;
}
function mr(r) {
  return r.dataset.wippyPanelId ?? null;
}
var br = Object.defineProperty, fr = (r, e, o) => e in r ? br(r, e, { enumerable: !0, configurable: !0, writable: !0, value: o }) : r[e] = o, m = (r, e, o) => fr(r, typeof e != "symbol" ? e + "" : e, o);
function kr(r, e) {
  return { lazyConfig: r, mountLifecycle: !0, lazyUi: e };
}
function O(r, e, o) {
  const t = r.createElement("div"), a = o ? e.failed : e.loading;
  t.dataset.lazyState = o ? "failed" : "loading", t.setAttribute("role", o ? "alert" : "status"), t.setAttribute("aria-label", a), t.style.cssText = "display:grid;place-items:center;text-align:center;";
  const i = e.surface === "page";
  if (t.style.cssText += i ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", o)
    t.style.color = "var(--p-danger-500, currentColor)", t.textContent = !i && e.iconOnly ? "⚠" : a, !i && e.iconOnly && (t.title = a);
  else {
    const c = r.createElement("style");
    c.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const n = r.createElement("span");
    n.dataset.wippySpinner = "", n.setAttribute("aria-hidden", "true"), n.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", n.style.fontSize = i ? "2rem" : "1em", t.append(c, n);
  }
  return t;
}
var yr = /* @__PURE__ */ Symbol("wippy:emit"), wr = /* @__PURE__ */ Symbol("wippy:props"), _r = /* @__PURE__ */ Symbol("wippy:props_error"), Cr = /* @__PURE__ */ Symbol("wippy:content"), Sr = /* @__PURE__ */ Symbol("wippy:panel-id"), Er = /* @__PURE__ */ Symbol("wippy:layout-bus"), zr = /* @__PURE__ */ Symbol("wippy:host"), Vr = /* @__PURE__ */ Symbol("wippy:host-visibility"), E = /* @__PURE__ */ new WeakMap();
function H(r, e) {
  const o = E.get(r);
  if (o)
    return o;
  const t = Promise.resolve().then(e);
  return E.set(r, t), t.catch(() => {
    E.get(r) === t && E.delete(r);
  }), t;
}
var Pr = class extends gr {
  constructor() {
    super(...arguments), m(this, "_vueApp", null), m(this, "_mountingApp", !1), m(this, "_mountState", "idle"), m(this, "_feedback", null), m(this, "_propsRef", C({})), m(this, "_errorsRef", C([])), m(this, "_contentRef", C(null)), m(this, "_hostVisibilityRef", C(null)), m(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  /** Prepare the implementation without creating a Vue or Pinia instance. */
  static async preloadImplementation() {
    const r = this.vueConfig;
    r.mountLifecycle && !r.rootComponent && r.lazyConfig && await H(this, r.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(r, e, o, t, a, i) {
    const c = this.constructor, n = c.vueConfig, d = new AbortController();
    this._bridgeAbort = d;
    const h = () => !d.signal.aborted && this._bridgeAbort === d;
    this._mountState = "mounting", this._propsRef.value = o, this._errorsRef.value = t, this._contentRef.value = a ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const s of t)
      if (this.emitEvent("invalid", { message: s }), !h())
        return;
    this.reactive.props.subscribe((s, u) => {
      this._propsRef.value = s, this._errorsRef.value = [...u];
      for (const p of u)
        this.emitEvent("invalid", { message: p });
    }, { signal: d.signal }), this.reactive.content && this.reactive.content.subscribe((s) => {
      this._contentRef.value = s;
    }, { signal: d.signal }), this.reactive.hostVisibility.subscribe((s) => {
      this._hostVisibilityRef.value = s;
    }, { signal: d.signal });
    const g = (s) => {
      if (!h())
        return;
      const u = G(), p = F(s.rootComponent);
      let f = !1, b = !1, k, y;
      this._mountingApp = !0;
      try {
        const w = Q();
        if (s.piniaPlugins)
          for (const x of s.piniaPlugins)
            w.use(x);
        p.use(w);
        for (const x of s.plugins ?? [])
          p.use(x);
        if (p.provide(wr, this._propsRef), p.provide(_r, this._errorsRef), p.provide(yr, this.emitEvent.bind(this)), p.provide(Cr, this._contentRef), p.provide(Vr, this._hostVisibilityRef), p.provide(Sr, mr(this)), p.provide(Er, xr(this)), p.provide(zr, $(this)), s.providers?.(p, this), !h())
          return;
        if (y = p.config.errorHandler, n.mountLifecycle && (p.config.errorHandler = (x, L, v) => {
          b || (k = x), b = !0, y?.(x, L, v);
        }), p.mount(e), f = !0, b)
          throw k;
        h() && (this._vueApp = p);
      } finally {
        n.mountLifecycle && f && (p.config.errorHandler = y);
        try {
          f && (b || !h()) && p.unmount();
        } finally {
          X(u), this._mountingApp = !1;
        }
      }
      n.mountLifecycle && queueMicrotask(() => {
        h() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (n.rootComponent) {
      if (this._mountingApp && n.mountLifecycle) {
        queueMicrotask(() => {
          try {
            g(n);
          } catch (s) {
            h() && (this._mountState = "failed", this.emitEvent("error", { message: s instanceof Error ? s.message : String(s), error: s }));
          }
        });
        return;
      }
      try {
        g(n);
      } catch (s) {
        if (h())
          throw this._mountState = "failed", s;
      }
    } else if (n.lazyConfig) {
      const s = e.ownerDocument, u = n.lazyUi;
      u?.surface === "page" && (e.style.blockSize = "100%", e.style.minBlockSize = "0");
      let p = !1, f, b;
      const k = () => {
        clearTimeout(f), clearTimeout(b), this._feedback?.remove(), this._feedback = null;
      };
      d.signal.addEventListener("abort", k, { once: !0 });
      const y = () => {
        if (!h() || p)
          return;
        const v = u ? O(s, u, !1) : s.createElement("wippy-loading");
        v.setAttribute("no-bg", ""), this._feedback = v, e.appendChild(v);
      }, w = (v) => {
        if (!h())
          return;
        p = !0, k(), this._mountState = "failed";
        const V = u?.failed ?? (v instanceof Error ? v.message : String(v)), _ = u ? O(s, u, !0) : s.createElement("wippy-error");
        u || (_.setAttribute("title", "Failed to load"), _.setAttribute("message", V)), this._feedback = _, e.appendChild(_), this.emitEvent("error", u ? { message: V, error: v } : { message: V });
      }, x = u?.delay ?? (u?.surface === "compact" ? 200 : 0);
      x > 0 ? f = setTimeout(y, x) : y(), u && (b = setTimeout(() => w(new Error("The component did not load in time.")), u.timeout ?? 3e4)), (n.mountLifecycle ? H(c, n.lazyConfig) : n.lazyConfig()).then((v) => {
        !h() || p || (p = !0, k(), g(v));
      }, (v) => {
        p || w(v);
      }).catch(w);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const r = this._vueApp;
    this._vueApp = null, r?.unmount();
  }
};
const Rr = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color));background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}:host,.forms-mount,wippy-loading,wippy-error{display:block;height:100%;min-height:0;min-width:0}.workspace{--bg: var(--p-content-background);--line: var(--p-content-border-color);--sub: var(--p-text-muted-color);--wash: var(--kx-wash-primary);--ink: var(--p-text-color);--accent: var(--p-primary-color);--soft: var(--kx-surface-1);container:forms / inline-size;position:relative;display:flex;flex-direction:column;height:100%;min-width:0;min-height:0;overflow:auto;background:var(--bg);color:var(--ink);font:14px/1.48 var(--kx-font-body)}.workspace *{box-sizing:border-box;min-width:0}h1,h2,h3,p{margin:0}h1,h2,h3{font-family:var(--kx-font-heading);font-weight:600;letter-spacing:-.025em}h1{font-size:32px}h2{font-size:21px}h3{font-size:16px}p,small,label,.mock{color:var(--sub)}p{margin:6px 0;font-size:13px}small{font-size:12px}button,input,textarea,select{font:inherit;color:inherit}button{cursor:pointer;background:transparent;border:0;padding:0}button:disabled{opacity:.6;cursor:default}button:hover:not(:disabled){color:var(--p-primary-color)}svg{width:17px;height:17px;flex:none;vertical-align:middle}a{color:var(--accent);overflow-wrap:anywhere}hr{border:none;border-top:1px solid var(--line);margin:20px 0}.line{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.line>:first-child:not(button),.spacer{margin-right:auto}.line>.kx-btn-primary:hover:not(:disabled){color:var(--p-button-primary-hover-color)}.library,.settings{margin:0 auto;width:min(1060px,94%);padding:38px 8px 64px}.library>header{margin-bottom:34px}.templates{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:16px 0 38px}.tile,.box,.sheet{background:var(--bg);border-radius:var(--kx-radius-14);border:1px solid var(--line);overflow:hidden}.tile{text-align:left;transition:border-color .15s,transform .15s}.tile:hover{border-color:var(--accent);transform:translateY(-2px)}.tile strong{display:block;margin:13px 16px;font-size:14px}.picture{height:118px;background:var(--soft);position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden}.picture svg{height:34px;width:34px;position:absolute;left:18%;top:26%;stroke-width:1.6}.picture.contact{background:var(--kx-wash-success);color:var(--kx-ink-success)}.picture.review{background:var(--kx-wash-warn);color:var(--kx-ink-warn)}.picture.feedback{background:var(--kx-wash-help);color:var(--kx-ink-help)}.mini{width:47%;height:90%;position:absolute;top:20%;left:44%;border-radius:10px;background:var(--bg);border:1px solid var(--line);box-shadow:0 5px 18px color-mix(in srgb,var(--ink) 9%,transparent);transform:rotate(-7deg);padding:14px}.mini i{display:block;height:13px;border-radius:4px;background:var(--kx-surface-2);margin-bottom:9px}.mini i:first-child{background:currentColor;height:7px;width:62%}.mini i:last-child{height:22px}.box{margin:14px 0;padding:22px;overflow-wrap:anywhere}.rows{padding:0}.rows p{padding:28px}.rows button{display:grid;grid-template-columns:38px 1fr 120px 126px;align-items:center;gap:14px;padding:16px 20px;width:100%;text-align:left}.rows button+button{border-top:1px solid var(--line)}.rows button:hover,.toolbox button:hover,.sectionLink:hover,.access:hover{background:var(--soft)}.name{font-weight:600;overflow-wrap:anywhere}.name small{display:block;font-weight:400;margin-top:3px}.symbol,.badge,.sectionLink span{display:inline-grid;place-items:center;background:var(--soft);border-radius:var(--kx-radius-8)}.symbol{width:38px;height:38px}.badge{font-size:12px;padding:4px 9px;width:fit-content}.live{background:var(--kx-wash-success);color:var(--kx-ink-success)}.banner{padding:10px 18px;background:var(--kx-wash-success);color:var(--kx-ink-success);display:flex;justify-content:space-between;align-items:center}.banner.bad{background:var(--kx-wash-danger);color:var(--kx-ink-danger)}.top{padding:12px 18px;border-bottom:1px solid var(--line)}.crumb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:19%}nav{display:flex;gap:4px;margin:auto;flex-wrap:wrap}nav button,.sectionLink,.toolbox button,.access{display:flex;align-items:center;padding:9px 10px;border-radius:var(--kx-radius-8);font-weight:500;font-size:13px;gap:9px}nav button[aria-current],.chosen{background:var(--wash);color:var(--ink);font-weight:650}.builder{display:grid;grid-template-columns:204px minmax(0,1fr) 256px;flex:1;min-height:0}aside{overflow:auto;padding:18px 14px}aside h3{margin:4px 0 10px}.sectionLink,.toolbox button,.access{text-align:left;width:100%;overflow-wrap:anywhere}.sectionLink small,.access svg:last-child:not(:first-child){margin-left:auto}.sectionLink span{width:24px;height:24px;background:var(--bg);border:1px solid var(--line);flex:none}.toolbox svg,.tools svg{color:var(--sub)}.canvas{background:radial-gradient(var(--line) 1px,transparent 1px) 0 0/16px 16px,var(--soft);padding:14px 5% 48px;overflow:auto;border-inline:1px solid var(--line)}.tools,.preview>div,.sheet{max-width:740px;margin:0 auto 14px}.sheet{box-shadow:0 7px 28px color-mix(in srgb,var(--ink) 6%,transparent);container-type:inline-size}.sheet.compact,.preview>.compact{max-width:355px}.mast{background:var(--kx-wash-success);padding:24px 6%;color:var(--kx-ink-success)}.indigo .mast{background:var(--kx-wash-help);color:var(--kx-ink-help)}.paper .mast{background:var(--kx-wash-warn);color:var(--kx-ink-warn)}.mast input,.mast textarea{display:block;border:0;width:100%;background:none;padding:5px;resize:vertical}.mast input{font:600 clamp(23px,5cqw,36px) var(--kx-font-heading);letter-spacing:-.04em}.mast input::placeholder,.mast textarea::placeholder{color:inherit}article{border-left:3px solid transparent;padding:18px 5%}article.current{border-color:var(--accent)}article+article{border-top:1px solid var(--line)}.sectionTitle{font:600 18px var(--kx-font-heading);margin:0 0 8px 8px;text-align:left;overflow-wrap:anywhere}.cells{display:grid;gap:6px;align-items:start}.grid{grid-template-columns:1fr 1fr}.full{grid-column:1/-1}.cell{padding:9px;text-align:left;overflow-wrap:anywhere;border:1px solid transparent;border-radius:var(--kx-radius-8)}.cell strong{font-size:13px;font-weight:550}.cell:hover,.cell.picked{border-color:var(--accent);background:var(--wash);color:var(--ink)}.cell .line svg{color:var(--sub);visibility:hidden}.cell:hover .line svg,.picked .line svg{visibility:visible}.mock,.cards span{display:flex;align-items:center;gap:8px;border-radius:var(--kx-radius-8);border:1px solid var(--line);padding:9px 11px;background:var(--bg);font-size:13px;margin-top:6px}.mock.tall{height:75px;align-items:flex-start}.cards{display:flex;gap:6px;flex-wrap:wrap}.cards span{flex:1;justify-content:center}.add{font-size:13px;padding:8px;color:var(--sub)}label:not(.kx-search){font-size:13px;font-weight:550;display:block;margin:14px 0}label:not(.kx-search) :is(input:not([type=checkbox]),select,textarea){display:block;background:var(--bg);color:var(--ink);width:100%;border:1px solid var(--kx-border-strong);padding:8px;border-radius:var(--kx-radius-8);font-weight:400;resize:vertical;margin-top:6px}label.tick{display:flex;gap:7px;align-items:center;color:var(--ink)}.tick input{accent-color:var(--accent);width:16px;height:16px}.inspector .line{margin-top:14px}.settings{max-width:800px;padding-top:14px;overflow-wrap:anywhere}.settings h2{margin-bottom:12px}.settings .line,.settings p{margin:12px 0}.settings a{display:block;margin:12px 0}.settings summary{cursor:pointer}dl{display:grid;grid-template-columns:1fr 2fr;gap:10px}dd{margin:0;white-space:pre-line}dt{color:var(--sub)}.preview{flex:1}.preview>div.line{padding:10px;background:var(--bg);border:1px solid var(--line);border-radius:var(--kx-radius-10)}@container (max-width:460px){.grid{grid-template-columns:1fr}}@container forms (max-width:1050px){.builder{grid-template-columns:164px minmax(0,1fr) 220px}.top nav{order:3;width:100%;justify-content:center}.top small{margin-right:auto}.canvas{padding-inline:12px}.templates{grid-template-columns:repeat(2,1fr)}}.kx-btn.toggle-tools{display:none}summary{cursor:pointer;padding-block:10px}@container forms (max-width:760px){.tool-heading,.toolbox:not(.expanded){display:none}.kx-btn.toggle-tools{display:inline-flex}.builder{display:flex;flex-direction:column;min-height:auto}.builder>*{overflow:visible}.toolbox{display:flex;gap:4px;flex-wrap:wrap}.toolbox button{width:auto;padding:6px}.sectionLink{width:auto;display:inline-flex}.builder aside{padding:10px}.builder aside hr{margin:6px}.library{padding-top:14px}.library>header{margin-bottom:20px}.rows button{grid-template-columns:1fr auto;gap:8px;padding:12px}.rows .symbol{display:none}.templates{gap:10px}.picture{height:88px}.tile strong{font-size:13px;margin:10px}.line{gap:6px}.top{padding:8px}.crumb{max-width:36%}.top nav{justify-content:space-between}.top nav button{padding:7px 4px}.kx-btn{padding:0 8px}.builder .inspector{order:1}.builder .canvas{order:2}.inspector{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.inspector hr{display:none}.inspector label{margin:4px 0}.inspector .line,.inspector h3{grid-column:1/-1}.inspector .line{margin:0}.canvas{padding:8px}.preview{flex:none}}`, Lr = { props: { type: "object", properties: {} } }, Ar = {
  wippy: Lr
};
class j extends Pr {
  static get wippyConfig() {
    return {
      propsSchema: Ar.wippy.props,
      hostCssKeys: ["themeConfigUrl"],
      containerClasses: ["forms-mount"],
      inlineCss: Rr
    };
  }
  static get vueConfig() {
    return kr(
      () => import("./App-DXbSwQpF.js").then(({ default: e }) => ({
        rootComponent: e
      })),
      {
        surface: "page",
        loading: "Loading Forms…",
        failed: "Could not load Forms. Reload to try again.",
        timeout: 3e4
      }
    );
  }
}
async function Nr() {
  return j;
}
J(import.meta.url, j);
export {
  Nr as webComponent
};
