import { on as wt, api as z, config as Tt, loadByTagName as Ct, define as Rt } from "@wippy-fe/proxy";
function kt(e) {
  return e === null ? "error" : e === 200 ? "ready" : e === 403 ? "denied" : "unavailable";
}
function Nt(e, t) {
  if (e === 500 && t?.error?.code === "page_broken")
    return "broken";
  const n = kt(e);
  return n !== "ready" ? n : typeof t == "object" && t !== null && t.state === "pending" ? "pending" : "ready";
}
const Mt = {
  loading: { title: "Loading dashboard", detail: "" },
  denied: { title: "Access denied", detail: "You may not view this page." },
  unavailable: { title: "This page is not available", detail: "It may have been removed, or its address may be wrong." },
  pending: { title: "This page is not ready yet", detail: "It is stored, but it cannot be opened until its address is free." },
  broken: { title: "This page must be built again", detail: "It uses a part that is no longer installed. Ask the person who made the page, or an administrator, to build it again." },
  error: { title: "This page could not be loaded", detail: "The page could not be read. Try again in a moment." }
};
function It(e, t) {
  const n = Mt[e];
  return e === "pending" && typeof t == "string" && t !== "" ? { title: n.title, detail: `${n.detail} ${t}` } : e === "broken" && typeof t == "string" && t !== "" ? { title: n.title, detail: `${n.detail} Missing: ${t}.` } : n;
}
const Pt = /^~inspect-(\d+)$/, $t = "inspect_width";
function K(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Lt(e) {
  let t = null;
  const n = [];
  for (const r of e.split("&")) {
    if (r === "")
      continue;
    const [o, i = ""] = r.split("=", 2);
    if (K(o) === $t) {
      t === null && /^\d+$/.test(K(i)) && (t = K(i));
      continue;
    }
    n.push(r);
  }
  return { width: t, rest: n.join("&") };
}
function X(e) {
  if (!e)
    return { route: "", width: null };
  const t = e.indexOf("#"), n = t === -1 ? "" : e.slice(t), r = t === -1 ? e : e.slice(0, t), o = r.indexOf("?"), i = o === -1 ? r : r.slice(0, o), a = Lt(o === -1 ? "" : r.slice(o + 1)), c = i.replace(/\/+$/, "").split("/"), y = c[c.length - 1] ?? "", m = Pt.exec(K(y));
  let v = a.width, f = i;
  return m && (v = m[1], f = c.slice(0, -1).join("/"), i.startsWith("/") && f === "" && (f = "/")), { route: f + (a.rest ? `?${a.rest}` : "") + n, width: v };
}
const Ot = 30, Dt = 60, Ht = /^\s*([\w-]{1,64})(?=\s|$)/, Wt = 24, Bt = 18.66, st = 16, Ft = /rgba?\([^()]*\)/g, Ut = /url\(|image-set\(|cross-fade\(|element\(|\bin |(?:lab|lch|color)\(/, zt = 8, vt = /* @__PURE__ */ new Set(["canvas", "svg", "img", "picture", "video", "iframe", "object", "embed"]), J = /* @__PURE__ */ new Set(["hidden", "clip"]), Gt = /* @__PURE__ */ new Set(["style", "script", "template", "select", "textarea", ...vt]);
function et(e, t) {
  return [0, 1, 2].map((n) => e[n] * e[3] + t[n] * (1 - e[3]));
}
function Z(e, t) {
  return t.map((n, r) => e.shift[r] + e.scale * n);
}
function tt(e) {
  const [t, n, r] = e.map((o) => o / 255 <= 0.04045 ? o / 255 / 12.92 : ((o / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}
function qt(e, t) {
  const [n, r] = [tt(e), tt(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
}
function ct(e) {
  return `rgb(${e.map((t) => Math.round(t)).join(", ")})`;
}
function jt() {
  const e = document.createElement("canvas");
  e.width = e.height = 1;
  const t = e.getContext("2d", { willReadFrequently: !0 });
  if (!t)
    return;
  const n = /* @__PURE__ */ new Map(), r = (i, a) => (t.fillStyle = i, t.fillRect(0, 0, 1, 1), t.fillStyle = a, t.fillRect(0, 0, 1, 1), t.getImageData(0, 0, 1, 1).data), o = (i) => {
    t.fillStyle = "#000000", t.fillStyle = i;
    const a = t.fillStyle;
    if (t.fillStyle = "#ffffff", t.fillStyle = i, a !== t.fillStyle)
      return;
    const [l, c] = [r("#000000", i), r("#ffffff", i)], y = 1 - (c[0] - l[0]) / 255;
    return y <= 0 ? [0, 0, 0, 0] : [...[0, 1, 2].map((m) => Math.min(255, l[m] / y)), y];
  };
  return (i) => (n.has(i) || n.set(i, o(i)), n.get(i));
}
function Xt(e, t) {
  return Array.from({ length: st + 1 }, (n, r) => e.map((o, i) => o + (t[i] - o) * r / st));
}
function dt(e) {
  if (e.length < 3)
    return e;
  const t = [...e].sort((n, r) => tt(Z(n, n.color)) - tt(Z(r, r.color)));
  return [t[0], t.at(-1)];
}
function Jt(e) {
  return e.split(/,(?![^(]*\))/).some((t) => t.includes("inset") && (t.match(/[\d.]+px/g) ?? []).reduce((n, r) => n + Number.parseFloat(r), 0) > zt);
}
function W(e, t) {
  return { left: Math.max(e.left, t.left), top: Math.max(e.top, t.top), right: Math.min(e.right, t.right), bottom: Math.min(e.bottom, t.bottom) };
}
function lt(e) {
  return e.right - e.left > 1 && e.bottom - e.top > 1;
}
function Yt(e) {
  if (e.shadowRoot)
    return e.shadowRoot.childNodes;
  if (e instanceof HTMLSlotElement) {
    const t = e.assignedNodes();
    return t.length ? t : e.childNodes;
  }
  return e.childNodes;
}
function Vt(e, t) {
  const n = jt(), r = n?.(t);
  if (!n || !r || r[3] < 1)
    return [];
  const o = [], i = [];
  function a(f, u) {
    if (u.backgroundClip.includes("text"))
      return u.backgroundImage === "none" ? f : void 0;
    const p = n(u.backgroundColor);
    if (!p)
      return;
    let d = p[3] > 0 ? f.map((b) => ({ ...b, color: et(p, b.color) })) : f;
    if (u.backgroundImage === "none")
      return d;
    if (Ut.test(u.backgroundImage) || u.backgroundImage.split("gradient(").length > 2)
      return;
    const s = (u.backgroundImage.match(Ft) ?? []).map(n);
    if (!s.length || s.includes(void 0))
      return;
    const _ = /^(?:auto|cover|100%(?: 100%)?)$/.test(u.backgroundSize) && (u.backgroundRepeat === "repeat" || /^0(?:%|px) 0(?:%|px)$/.test(u.backgroundPosition)), h = d.flatMap((b) => {
      const A = s.map((g) => et(g, b.color));
      return A.flatMap((g, C) => C ? Xt(A[C - 1], g) : [g]).map((g) => ({ ...b, color: g }));
    });
    return d = [..._ ? [] : d, ...h], dt(d);
  }
  function l(f, u, p, d) {
    const s = { ...d };
    f instanceof HTMLElement && f.matches(".frame[data-tile-id]") && (s.tile = f.dataset.tileId, s.part = void 0), s.part = f.getAttribute("part")?.match(Ht)?.[1] ?? s.part;
    const _ = u.transitionDuration !== "0s" || u.animationName !== "none";
    (u.mixBlendMode !== "normal" || u.filter !== "none" || u.clipPath !== "none" || Jt(u.boxShadow) || _ && f.getAnimations().some((g) => g.playState === "running")) && (s.known = !1);
    const h = Number(u.opacity);
    h < 1 && (s.grounds = s.grounds.map(({ color: g, shift: C, scale: R }) => ({
      color: g,
      shift: C.map((k, P) => k + R * (1 - h) * g[P]),
      scale: R * h
    })));
    let b = a(s.grounds, u);
    for (const g of ["::before", "::after"]) {
      const C = getComputedStyle(f, g);
      if (!b || C.content === "none" || C.content === "normal" || C.display === "none" || Number(C.opacity) === 0)
        continue;
      const R = a(b, C);
      b = R && dt(R === b ? b : [...b, ...R]);
    }
    s.known &&= b !== void 0, s.grounds = b ?? s.grounds;
    const A = n(u.backgroundColor);
    return lt(W(p, d.view)) && (vt.has(f.localName) || u.backgroundImage !== "none" || A && A[3] > 0) && o.push({ element: f, box: W(p, d.view) }), (u.overflowX !== "visible" || u.overflowY !== "visible") && (s.view = W(s.view, p), s.clip = W(s.clip, {
      left: J.has(u.overflowX) ? p.left : -1 / 0,
      right: J.has(u.overflowX) ? p.right : 1 / 0,
      top: J.has(u.overflowY) ? p.top : -1 / 0,
      bottom: J.has(u.overflowY) ? p.bottom : 1 / 0
    })), s;
  }
  function c(f, u, p, d) {
    const s = f.data.replace(/[\s\p{Cc}]+/gu, " ").trim();
    if (!d.known || !/[\p{L}\p{N}]/u.test(s) || p.visibility !== "visible" || p.textShadow !== "none" || d.grounds.some((R) => R.scale < 0.05))
      return;
    const _ = document.createRange();
    _.selectNodeContents(f);
    const h = W(_.getBoundingClientRect(), d.clip), b = n(p.webkitTextFillColor || p.color);
    if (!lt(h) || !b || b[3] === 0)
      return;
    const A = Number.parseFloat(p.fontSize), g = A >= Wt || A >= Bt && Number(p.fontWeight) >= 700 ? 3 : 4.5, C = d.grounds.map((R) => {
      const [k, P] = [Z(R, et(b, R.color)), Z(R, R.color)];
      return { front: k, back: P, ratio: qt(k, P) };
    }).sort((R, k) => k.ratio - R.ratio)[0];
    C.ratio >= g || i.push({
      element: u,
      box: h,
      finding: {
        ...d.tile ? { tile: d.tile } : {},
        ...d.tile && d.part ? { part: d.part } : {},
        text: [...s].slice(0, Dt).join(""),
        // A value just below the limit stays below it: 4.498 is 4.49 and not 4.5.
        ratio: Math.min(Math.round(C.ratio * 100) / 100, g - 0.01),
        limit: g,
        color: ct(C.front),
        background: ct(C.back)
      }
    });
  }
  function y(f, u) {
    const p = getComputedStyle(f);
    if (p.display === "none" || f.matches(':disabled, [aria-disabled="true"], [data-inspect-bar], [data-inspect-text]'))
      return;
    const d = p.display === "contents" ? u : l(f, p, f.getBoundingClientRect(), u);
    if (!Gt.has(f.localName))
      for (const s of Yt(f))
        s.nodeType === Node.ELEMENT_NODE ? y(s, d) : s.nodeType === Node.TEXT_NODE && c(s, f, p, d);
  }
  const m = { left: -1 / 0, top: -1 / 0, right: 1 / 0, bottom: 1 / 0 };
  y(e, { grounds: [{ color: [r[0], r[1], r[2]], shift: [0, 0, 0], scale: 1 }], clip: m, view: m, known: !0 });
  const v = /* @__PURE__ */ new Map();
  for (const { element: f, box: u, finding: p } of i) {
    const [d, s] = [(u.left + u.right) / 2, (u.top + u.bottom) / 2];
    if (o.some(({ element: b, box: A }) => d >= A.left && d <= A.right && s >= A.top && s <= A.bottom && !Kt(b, f)))
      continue;
    const h = [p.tile, p.part, p.color, p.background, p.limit].join("|");
    v.has(h) || v.set(h, p);
  }
  return [...v.values()].sort((f, u) => f.ratio / f.limit - u.ratio / u.limit).slice(0, Ot);
}
function Kt(e, t) {
  for (let n = t; n; n = n.assignedSlot ?? n.parentElement ?? n.getRootNode().host ?? null)
    if (n === e)
      return !0;
  return !1;
}
const Qt = 364, Zt = 3840, te = 900 * 1024, yt = "image/jpeg", ut = `data:${yt};base64,`, _t = `* { scrollbar-width: none !important; }
*::-webkit-scrollbar { display: none !important; }`, xt = "{ backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }", ee = `*, *::before, *::after ${xt}`, B = "[data-capture-board]", ne = 8, oe = 12e4, re = 25e3, ie = 5e3, ae = 9e3, se = "--p-content-background";
function ce(e, t, n, r) {
  if (e)
    try {
      const o = JSON.parse(e);
      if (o?.version === 1 && typeof o.text == "string" && typeof o.truncated == "boolean" && o.width === t && o.theme === n && o.revision === Number(r))
        return o;
    } catch {
    }
}
function de(e) {
  const t = document.createElement("canvas").getContext("2d", { willReadFrequently: !0 });
  if (!t)
    return;
  for (const a of e) {
    t.fillStyle = "#000000", t.fillStyle = a;
    const l = t.fillStyle;
    t.fillStyle = "#ffffff", t.fillStyle = a, l === t.fillStyle && t.fillRect(0, 0, 1, 1);
  }
  const [n, r, o, i] = t.getImageData(0, 0, 1, 1).data;
  return [n, r, o, i];
}
function le(e, t) {
  const n = de([t ?? "", ...[...e].reverse()].filter((r) => r.trim()));
  return n && n[3] === 255 ? `rgb(${n[0]}, ${n[1]}, ${n[2]})` : void 0;
}
function ft(e) {
  return e.assignedSlot ?? e.parentElement ?? e.getRootNode?.()?.host ?? null;
}
function ue(e, t, n) {
  const r = [];
  for (let o = ft(e); o && (r.push(getComputedStyle(o).backgroundColor), !(n && o === t)); o = ft(o))
    ;
  return le(r, getComputedStyle(e).getPropertyValue(se));
}
function fe(e, t) {
  if (!t)
    return {};
  try {
    return { contrast_findings: Vt(e, t) };
  } catch (n) {
    return console.warn("[dashboards] The contrast of the text was not measured.", n), {};
  }
}
function he(e, t) {
  return Array.from(e.classList).includes(`w-theme-${t}`);
}
async function ht(e, t) {
  await document.fonts?.ready;
  const n = performance.now() + ae;
  let r = performance.now(), o = null;
  for (; performance.now() < n; ) {
    t.throwIfAborted();
    const i = e.shadowRoot, a = i?.querySelector(".board"), l = a && (a.closest("[data-inspect-shell]") ?? a);
    if (!l || i?.querySelector('[aria-busy="true"]'))
      o = null;
    else if (l !== o)
      o = l, r = performance.now();
    else if (performance.now() - r >= 600)
      return l;
    await new Promise((c) => setTimeout(c, 50));
  }
  throw new Error("The board did not finish drawing within 9 seconds.");
}
function pe(e) {
  const t = (o) => {
    const i = document.createElement("div");
    i.className = o, document.body.append(i);
    try {
      return new Map([...i.computedStyleMap()].filter(([a]) => a.startsWith("--")).map(([a, [l]]) => [a, String(l)]));
    } finally {
      i.remove();
    }
  };
  if (typeof document.body?.computedStyleMap != "function")
    return;
  const n = t(e === "dark" ? "w-theme-light" : "w-theme-dark"), r = new Map([...t(`w-theme-${e}`)].filter(([o, i]) => n.get(o) !== i));
  return r.size ? r : void 0;
}
function me(e, t, n) {
  const r = pe(n);
  for (const [l, c] of r ?? [])
    e.style.setProperty(l, c);
  function o(l) {
    for (const c of Array.from(l.classList))
      c.startsWith("w-theme-") && l.classList.remove(c);
    l.classList.add(`w-theme-${n}`), r && l.setAttribute("data-wippy-theme-root", "");
  }
  function i(l) {
    for (const c of l.querySelectorAll("*"))
      (c.shadowRoot || Array.from(c.classList).some((y) => y.startsWith("w-theme-"))) && o(c), c.shadowRoot && a(c.shadowRoot);
  }
  function a(l) {
    for (const c of l.children)
      c.localName !== "style" && c.localName !== "link" && o(c);
    i(l);
  }
  o(t), i(t), t.shadowRoot && a(t.shadowRoot);
}
function At(e) {
  const t = document.createElement("style");
  t.textContent = `:host { scrollbar-width: none !important; }
${_t}
${ee}`, e.appendChild(t);
  for (const n of e.querySelectorAll("*"))
    n.shadowRoot && At(n.shadowRoot);
}
function be(e) {
  const t = document.createElement("style");
  t.textContent = `${B} ${_t.replace(`
`, `
${B} `)}
${B} *, ${B} *::before, ${B} *::after ${xt}`, e.append(t);
  for (const n of e.querySelectorAll("*"))
    n.shadowRoot && At(n.shadowRoot);
}
async function ge(e, t, n, r) {
  const { width: o } = e, i = String(e.revision), a = await t(o, i);
  if (r.throwIfAborted(), !a)
    throw new Error("The page could not be loaded.");
  const { board: l, parent: c } = a, y = { open_board_px: Math.round(a.openWidth ?? 0) }, m = l.ownerDocument.createElement("div");
  Object.assign(m.style, {
    position: "fixed",
    left: "-20000px",
    top: "0",
    width: `${o + 40}px`,
    pointerEvents: "none"
  }), m.setAttribute("aria-hidden", "true"), m.setAttribute("data-capture-board", ""), m.inert = !0, m.append(l), c.append(m), n.container = m;
  try {
    let v = await ht(l, r);
    const f = e.theme !== void 0 && !he(l, e.theme);
    e.theme && (me(m, l, e.theme), v = await ht(l, r));
    const u = v.querySelector("[data-inspect-text]")?.textContent?.match(/, (light|dark)$/)?.[1];
    if (!u || e.theme && u !== e.theme)
      throw new Error("The board did not report the capture theme.");
    if ((v.querySelector("[data-page-revision]")?.getAttribute("data-page-revision") ?? v.getAttribute("data-page-revision") ?? l.getAttribute("data-page-revision")) !== i)
      throw new Error("The board rendered a different page revision.");
    const s = (l.getAttribute("data-cut-tiles") ?? v.getAttribute("data-cut-tiles") ?? v.querySelector("[data-cut-tiles]")?.getAttribute("data-cut-tiles"))?.trim().split(/\s+/).filter(Boolean).slice(0, 30) ?? [], _ = l.shadowRoot?.querySelector(".board"), h = (O) => {
      const I = JSON.parse(_?.getAttribute(O) ?? "[]");
      return Array.isArray(I) ? I.slice(0, 30) : [];
    }, b = h("data-hidden-tiles"), g = typeof _?.getAttribute("data-band-findings") == "string" ? { band_findings: h("data-band-findings") } : {}, C = h("data-empty-tiles"), R = h("data-panel-measurements"), k = _?.getAttribute("data-focal-px"), P = _?.getAttribute("data-single-rows"), L = _?.getAttribute("data-board-px"), w = typeof k == "string" && typeof P == "string" ? {
      focal_px: Number(k),
      focal_tile: _?.getAttribute("data-focal-tile") ?? void 0,
      single_rows: Number(P),
      ...typeof L == "string" ? { board_px: Number(L), viewport_px: window.innerHeight, repeated_figures: h("data-repeated-figures") } : {}
    } : {}, x = ue(v, l, f), T = fe(v, x);
    if (e.measure)
      return { measured: !0, width: o, revision: e.revision, theme: u, cut_tiles: s, hidden_tiles: b, empty_tiles: C, panel_measurements: R, ...w, ...g, ...T, ...y };
    _?.dispatchEvent(new CustomEvent("dash-outline-request"));
    const N = ce(_?.getAttribute("data-page-outline"), o, u, e.revision), { domToJpeg: M } = await import("./dist-DF8Lz7q-.mjs");
    r.throwIfAborted(), be(m);
    for (const [O, I] of [[1, 0.85], [1, 0.7], [0.75, 0.7]]) {
      const H = await M(v, { width: o, scale: O, quality: I, ...x ? { backgroundColor: x } : {} });
      if (r.throwIfAborted(), !H.startsWith(`${ut}/9j/`))
        throw new Error("The screenshot renderer did not return a JPEG.");
      const S = H.slice(ut.length), E = S.endsWith("==") ? 2 : S.endsWith("=") ? 1 : 0;
      if (S.length * 3 / 4 - E <= te)
        return { image_base64: S, mime_type: yt, width: o, revision: e.revision, theme: u, cut_tiles: s, hidden_tiles: b, empty_tiles: C, panel_measurements: R, ...w, ...g, ...T, ...y, ...N ? { outline: N } : {} };
    }
    return { error: "image_too_large", width: o, revision: e.revision };
  } finally {
    m.remove();
  }
}
function at(e, t) {
  return { error: "capture_failed", width: e.width, revision: e.revision, message: t };
}
function we(e, t, n) {
  const r = new AbortController(), o = {};
  function i() {
    r.abort(), o.container?.remove();
  }
  n.addEventListener("abort", i, { once: !0 });
  let a;
  const l = new Promise((c) => {
    a = setTimeout(() => {
      i(), c(at(e, "The drawing took too long."));
    }, re);
  });
  return Promise.race([ge(e, t, o, r.signal), l]).finally(() => {
    clearTimeout(a), n.removeEventListener("abort", i);
  });
}
const ve = Symbol.for("kickside.dashboards.captureListeners");
function ye(e, t, n, r = null) {
  const o = e, i = o[ve] ??= /* @__PURE__ */ new Map(), a = r === null ? t : `${t}?${r}`, l = i.get(a), c = l?.responders ?? [];
  c.push(n);
  const y = l ?? {
    responders: c,
    stop: xe(t, async (m, v) => c.at(-1)?.(m, v), r)
  };
  return i.set(a, y), () => {
    const m = c.indexOf(n);
    m !== -1 && (c.splice(m, 1), c.length === 0 && (i.delete(a), y.stop()));
  };
}
function _e(e) {
  return Number.isInteger(e) && e >= Qt && e <= Zt;
}
const pt = "user";
function xe(e, t, n = null) {
  const r = [];
  let o = !1, i;
  const a = new AbortController(), l = (d) => d.target === void 0 ? {} : { target: d.target };
  async function c(d, s) {
    return (await z.request({
      method: "POST",
      url: `/api/v1/dashboards/capture/${encodeURIComponent(d.request_id)}`,
      data: { ...s, ...l(d) },
      validateStatus: () => !0
    }))?.status;
  }
  async function y(d, s) {
    const _ = z.post(
      `/api/v1/dashboards/capture/${encodeURIComponent(d.request_id)}`,
      { stage: s, width: d.width, revision: d.revision, ...l(d) },
      { validateStatus: () => !0 }
    ).then((A) => A?.status, () => {
    });
    let h;
    const b = new Promise((A) => {
      h = setTimeout(() => A(void 0), ie);
    });
    return Promise.race([_, b]).finally(() => clearTimeout(h));
  }
  function m(d, s) {
    c(d, { error: "capture_dropped", reason: s, width: d.width, revision: d.revision }).catch(() => {
    });
  }
  async function v(d, s) {
    const _ = await y(d, "started");
    if (s.aborted || _ === 404 || _ === 409)
      return;
    const h = await we(d, t, s).catch((A) => at(d, A instanceof Error ? A.message : String(A)));
    if (s.aborted)
      return;
    let b = await c(d, h);
    if (!s.aborted && b === 413 && "outline" in h) {
      const { outline: A, ...g } = h;
      b = await c(d, g);
    }
    !s.aborted && typeof b == "number" && ![200, 404, 409].includes(b) && !("error" in h && h.error === "capture_failed") && await c(d, at(d, `The answer was refused with status ${b}.`));
  }
  const f = wt("dash:capture", (d) => {
    if (a.signal.aborted)
      return;
    const s = d?.data;
    if (s?.cancelled === !0) {
      const h = r.findIndex((b) => b.request.request_id === s.request_id);
      h !== -1 ? r.splice(h, 1) : i && i.id === s.request_id && i.stop.abort();
      return;
    }
    if (!s || s.page_id !== e || !s.request_id || typeof s.request_id != "string" || typeof s.width != "number" || !_e(s.width) || typeof s.revision != "string" && typeof s.revision != "number" || s.theme !== void 0 && s.theme !== "light" && s.theme !== "dark" || (s.target ?? pt) !== (n ?? pt))
      return;
    const _ = s;
    if (r.length + Number(o) >= ne) {
      m(_, "queue_full");
      return;
    }
    r.push({ request: _, at: performance.now() }), y(_, "accepted"), !o && (o = !0, (async () => {
      for (let h = r.shift(); h; h = r.shift()) {
        if (performance.now() - h.at > oe) {
          m(h.request, "too_old");
          continue;
        }
        const b = new AbortController();
        i = { id: h.request.request_id, stop: b };
        const A = new Promise((g) => b.signal.addEventListener("abort", () => g(), { once: !0 }));
        await Promise.race([v(h.request, b.signal).catch(() => {
        }), A]);
      }
      o = !1;
    })());
  }), u = () => {
    z.post(`/api/v1/dashboards/pages/${encodeURIComponent(e)}/capture-listener`).catch(() => {
    });
  }, p = () => {
    document.visibilityState === "visible" && u();
  };
  return n === null && (u(), document.addEventListener("visibilitychange", p)), () => {
    document.removeEventListener("visibilitychange", p), a.abort(), i?.stop.abort(), r.length = 0, f();
  };
}
const Ae = "lease", Se = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
function mt(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Q(e) {
  if (!e)
    return { route: "", lease: null };
  const t = e.indexOf("#"), n = t === -1 ? "" : e.slice(t), r = t === -1 ? e : e.slice(0, t), o = r.indexOf("?");
  if (o === -1)
    return { route: e, lease: null };
  let i = null;
  const a = r.slice(o + 1).split("&").filter((l) => {
    const c = l.indexOf("="), y = c === -1 ? "" : mt(l.slice(c + 1));
    return c === -1 || mt(l.slice(0, c)) !== Ae || !Se.test(y) ? !0 : (i ??= y, !1);
  });
  return i === null ? { route: e, lease: i } : { route: r.slice(0, o) + (a.length ? `?${a.join("&")}` : "") + n, lease: i };
}
function Ee(e) {
  return e ? Q(e.startsWith("?") ? e : `?${e}`).lease : null;
}
let Te = 0;
function $(e, t, n, r = "") {
  const o = e.createElement(t);
  return o.className = `dashboard-page__${n}`, o.textContent = r, o;
}
function G(e, t, n, r) {
  const o = $(e, "button", t, n);
  return o.type = "button", o.addEventListener("click", r), o;
}
function Ce(e) {
  return e < 1 ? "less than a minute so far" : e === 1 ? "1 minute so far" : `${e} minutes so far`;
}
function Re(e) {
  const t = e.getRootNode();
  if (!e.ownerDocument.hasFocus())
    return;
  let n = t.activeElement;
  if (n && e.contains(n)) {
    for (; n.shadowRoot?.activeElement; )
      n = n.shadowRoot.activeElement;
    return n;
  }
  return t === e.ownerDocument && (!n || n === e.ownerDocument.body) ? null : void 0;
}
function ke(e, t, n, r) {
  const o = e.ownerDocument, i = `dashboard-page-polish-${++Te}`, a = $(o, "div", "polish");
  a.setAttribute("role", "dialog"), a.setAttribute("aria-modal", "true"), a.setAttribute("aria-labelledby", `${i}-title`), a.setAttribute("aria-describedby", `${i}-text`), a.tabIndex = -1;
  const l = $(o, "div", "polish-card"), c = $(o, "div", "polish-spinner");
  c.setAttribute("aria-hidden", "true");
  const y = $(o, "h2", "polish-title", "An agent is testing the layout of this page");
  y.id = `${i}-title`;
  const m = $(o, "p", "polish-text", "It checks the page in this tab at several sizes and improves it. You see the final result when it is ready. Please keep this tab open.");
  m.id = `${i}-text`;
  const v = $(o, "p", "polish-progress"), f = o.createElement("span");
  f.setAttribute("aria-live", "polite");
  const u = o.createElement("span");
  v.append(f, u);
  const p = G(o, "polish-show", "Show the page now", r.show), d = n.trigger === "user_request", s = G(o, "polish-second", d ? "Stop the test" : "Turn off automatic polish in my browser", () => {
    if (!d)
      return r.turnOff();
    p.focus({ preventScroll: !0 }), s.disabled = !0, _.textContent = "", r.stop();
  }), _ = $(o, "p", "polish-note", d ? "" : "You can turn it on again at the end of this page.");
  d ? _.setAttribute("role", "alert") : s.setAttribute("aria-describedby", _.id = `${i}-note`), l.append(c, y, m, v, p, s, _), a.append(l), a.addEventListener("keydown", (g) => {
    if (g.key === "Escape")
      g.preventDefault(), g.stopPropagation(), r.show();
    else if (g.key === "Tab") {
      const C = [p, s].filter((L) => !L.disabled && !L.hidden), R = a.getRootNode(), k = C.indexOf(R.activeElement), P = g.shiftKey ? k <= 0 ? C.length - 1 : k - 1 : (k + 1) % C.length;
      g.preventDefault(), C[P]?.focus();
    }
  });
  const h = Re(e), b = t.inert;
  t.inert = !0, e.classList.add("dashboard-page--polish"), e.append(a), h !== void 0 && p.focus({ preventScroll: !0 });
  function A(g) {
    const C = g.max_rounds > 0 ? `Round ${g.round} of ${g.max_rounds}` : `Round ${g.round}`;
    f.textContent !== C && (f.textContent = C), u.textContent = `, ${Ce(g.minutes)}`;
  }
  return A(n), {
    element: a,
    update: A,
    finish() {
      y.textContent = "The layout test is finished", m.textContent = "The page loads its final version.", v.hidden = !0, _.textContent = "", a.getRootNode().activeElement === s && p.focus({ preventScroll: !0 }), s.hidden = !0;
    },
    stopFailed() {
      s.disabled = !1, _.textContent = "The test could not be stopped. Try again.";
    },
    remove() {
      const g = a.contains(a.getRootNode().activeElement);
      a.remove(), e.classList.remove("dashboard-page--polish"), t.inert = b, g && h instanceof HTMLElement && h.isConnected && h.focus({ preventScroll: !0 });
    }
  };
}
function Ne(e, t, n, r) {
  const o = e.ownerDocument, i = $(o, "div", "bar-place"), a = $(o, "div", "bar"), l = o.createElement("span");
  l.setAttribute("role", "status");
  const c = G(o, "bar-close", "×", r);
  return c.setAttribute("aria-label", "Close this message"), a.append(l, G(o, "line-action", "Show it", n), c), i.append(a), t.after(i), l.textContent = "The final version of this page is ready.", () => i.remove();
}
function bt(e, t) {
  if (e.querySelector(":scope > .dashboard-page__lines")?.remove(), e.classList.toggle("dashboard-page--lines", t.length > 0), !t.length)
    return;
  const n = e.ownerDocument, r = $(n, "div", "lines");
  r.setAttribute("role", "status");
  for (const o of t) {
    const i = $(n, "p", "line");
    i.append(o.text), o.action && o.press && i.append(" ", G(n, "line-action", o.action, o.press)), r.append(i);
  }
  e.append(r);
}
const Me = 5e3, Ie = 4e3, Pe = 1e3, nt = 3e4, $e = 10, gt = 2e4, Le = 3e4, Oe = 4e3, De = 9500;
function He(e) {
  const t = e;
  return typeof t == "object" && t !== null && typeof t.automatic == "boolean" && (t.run === void 0 || t.run === null || typeof t.run.id == "string");
}
function Y(e, t) {
  let n;
  const r = new Promise((o) => {
    n = setTimeout(() => o(void 0), t);
  });
  return Promise.race([e.catch(() => {
  }), r]).finally(() => clearTimeout(n));
}
function We(e, t) {
  const n = `/api/v1/dashboards/pages/${encodeURIComponent(e)}/polish`, r = /* @__PURE__ */ new Set();
  let o, i = "", a, l = "", c = 0, y, m = !1, v, f, u, p = 0, d = !1, s = !1, _, h = "";
  function b() {
    const S = [];
    h ? S.push({ text: h }) : s && S.push({ text: "Automatic polish is off in your browser.", action: "Turn on", press: () => void O(!0) }), bt(t.root, S);
  }
  function A() {
    _?.(), _ = void 0;
  }
  function g() {
    A(), _ = Ne(t.root, t.board, () => void C(), A);
  }
  async function C() {
    await t.showNewVersion(new AbortController().signal).catch(() => !1) && A();
  }
  async function R(S = $e) {
    clearTimeout(u);
    const E = await t.hasNewVersion().catch(() => {
    });
    d || o || l || (E ? g() : E === void 0 && S > 1 && (u = setTimeout(() => void R(S - 1), nt)));
  }
  function k() {
    o?.remove(), o = void 0, a?.abort(), a = void 0, clearTimeout(f);
  }
  async function P() {
    if (!o || a)
      return;
    const S = a = new AbortController();
    clearTimeout(f), o.finish();
    const E = performance.now() + Math.max(500, Math.min(Oe, p + De - performance.now())), D = await Y(t.showNewVersion(S.signal), E - performance.now());
    D && await Y(t.drawn(), E - performance.now()), !(d || a !== S) && (k(), D ? A() : g());
  }
  function L(S) {
    const E = S.run ?? null;
    (s === S.automatic || h) && (s = !S.automatic, h = "", b()), E?.overlay && !r.has(E.id) ? (o && (i !== E.id || a) && k(), o ? o.update(E) : (i = E.id, o = ke(t.root, t.board, E, { show: () => void M(E.id), turnOff: () => void O(!1), stop: () => void I(E.id) })), p = performance.now(), clearTimeout(f), f = setTimeout(() => {
      k(), w(nt);
    }, Le)) : o ? E?.id === i && (E.active || E.state === "waiting") ? k() : P() : l && E?.id === l && !E.active && E.state !== "waiting" && R(), l = E && (E.active || E.state === "waiting") ? E.id : "";
  }
  function w(S) {
    clearTimeout(v), !d && !a && (o || l) && (v = setTimeout(() => void N(), o ? S : nt));
  }
  const x = (S, E, D) => (async () => z.request({ method: S, url: n + E, data: D, validateStatus: () => !0 }))();
  async function T(S, E, D, St) {
    const Et = ++c;
    y = S, clearTimeout(v);
    const q = await Y(x(E, D, St), S === "read" ? Ie : gt);
    if (d || Et !== c)
      return;
    y = void 0;
    const j = q?.status === 200 && He(q.data) ? q.data : void 0;
    return j ? L(j) : S === "read" && [401, 403, 404].includes(q?.status ?? 0) && !a && (l = "", k()), m ? (m = !1, N()) : w(j ? Me : Pe), j;
  }
  async function N() {
    y ? m = !0 : await T("read", "GET", "");
  }
  async function M(S) {
    r.add(S);
    const E = a !== void 0;
    k(), E && R(), await T("write", "POST", "/show", { run: S });
  }
  async function O(S) {
    S || (r.add(i), k());
    const E = c + 1;
    !await T("write", "PUT", "/automatic", { on: S }) && !d && E === c && (h = S ? "Automatic polish could not be turned on. Try again later." : "Automatic polish could not be turned off. Try again later.", b());
  }
  async function I(S) {
    const E = o, D = await Y(x("POST", "/stop", { run: S }), gt);
    d || o !== E || a || (D?.status === 200 ? N() : E?.stopFailed());
  }
  const H = wt("dash:polish", (S) => {
    S?.data?.page_id === e && N();
  });
  return N(), () => {
    d = !0, H(), k(), clearTimeout(v), clearTimeout(u), A(), bt(t.root, []);
  };
}
function Be(e) {
  if (!e)
    return "";
  const t = e.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  return t ? t.startsWith("/") ? t : `/${t}` : "";
}
const ot = "dashboard-layout";
function rt(e, t, n) {
  const r = It(t, n), o = document.createElement("div");
  o.className = "dashboard-page__unavailable", o.dataset.pageState = t, o.setAttribute("role", t === "loading" ? "status" : "alert");
  const i = document.createElement("strong");
  i.textContent = r.title;
  const a = document.createElement("span");
  a.textContent = r.detail, o.append(i, a), e.replaceChildren(o);
}
async function V(e, t = !1) {
  let n = null, r = null;
  try {
    const a = await z.get(`/api/v1/dashboards/pages/${encodeURIComponent(e)}/props`, {
      // 403 and 404 are expected answers, not exceptions.
      validateStatus: () => !0
    });
    n = a.status, r = a.data;
  } catch {
    return { state: "error", props: null };
  }
  const o = Nt(n, r), i = t && n >= 500 && n < 600 && o !== "broken" ? "error" : o;
  return i === "pending" ? { state: i, props: null, reason: r.reason } : i === "broken" ? { state: i, props: null, reason: r.error.missing } : i !== "ready" ? { state: i, props: null } : r ? { state: i, props: r } : { state: "unavailable", props: null };
}
const U = "inspect-width", it = "inspect-error", Fe = 3e3, Ue = 300;
function ze(e) {
  return e.getAttribute(U) !== null ? 0 : Math.round(e.shadowRoot?.querySelector("[data-board-canvas]")?.getBoundingClientRect().width ?? 0);
}
function F(e, t, n, r, o) {
  const i = /* @__PURE__ */ new Map();
  i.set("page-url", t["page-url"]), i.set("page-id", typeof t.id == "string" && t.id !== "" ? t.id : n), typeof t.name == "string" && t.name !== "" && i.set("page-name", t.name), (typeof t.revision == "number" || typeof t.revision == "string" && t.revision !== "") && i.set("page-revision", String(t.revision)), t.compositionPattern === "story_rail" && i.set("composition-pattern", t.compositionPattern), i.set("layout", JSON.stringify(t.layout)), i.set("tiles", JSON.stringify(t.tiles)), i.set("params", JSON.stringify(t.params)), t.title !== void 0 && i.set("page-title", t.title), t.header !== void 0 && i.set("header", JSON.stringify(t.header)), t.footer !== void 0 && i.set("footer", t.footer), t.frame !== void 0 && i.set("frame", JSON.stringify(t.frame)), t.widths !== void 0 && i.set("widths", JSON.stringify(t.widths));
  const a = typeof t.pageCss == "string" && t.pageCss.trim() !== "" ? t.pageCss : "", l = o && a ? `${o}
${a}` : o || a;
  l && i.set("page-css", l);
  for (const c of r)
    i.has(c) || (e.removeAttribute(c), r.delete(c));
  for (const [c, y] of i)
    (!r.has(c) || e.getAttribute(c) !== y) && e.setAttribute(c, y), r.add(c);
}
function Ge(e, t, n) {
  const r = Q(n.route), o = r.lease ?? Q(Tt?.context?.route).lease ?? Ee(globalThis.location?.search);
  let i = r.route, a = X(i).width ?? n.locationWidth ?? null, l = n.hostHeader ?? !1, c = n.hostCss ?? "", y, m, v = !1, f = 0, u;
  const p = /* @__PURE__ */ new Set();
  function d(w, x) {
    n.onState?.({
      pageId: t,
      state: w,
      title: typeof x?.title == "string" ? x.title : "",
      subtitle: typeof x?.header?.subtitle == "string" ? x.header.subtitle : ""
    });
  }
  function s(w) {
    const x = Be(X(i).route);
    w.getAttribute("sub-path") !== x && w.setAttribute("sub-path", x);
  }
  function _(w) {
    l ? w.setAttribute("host-header", "true") : w.getAttribute("host-header") !== null && w.removeAttribute("host-header");
  }
  function h(w) {
    w.preventDefault();
    const x = X(i).route;
    b(x), n.onInspectExit(x);
  }
  async function b(w) {
    i = Q(w).route;
    const x = X(i).width, T = m;
    if (T && s(T), a === x)
      return;
    a = x;
    const N = ++f;
    if (!T)
      return;
    if (x === null) {
      T.removeAttribute(U), T.removeAttribute(it);
      return;
    }
    const M = await V(t);
    v || N !== f || (M.state === "ready" && M.props ? (n.onPropsAccepted?.(M.props), y = M.props, F(T, y, t, p, c), T.removeAttribute(it)) : T.setAttribute(it, "The page could not be loaded again. The board may show an old revision."), T.setAttribute(U, x), M.state === "ready" && M.props && d("ready", M.props));
  }
  async function A() {
    const w = await V(t);
    return w.state === "ready" ? w.props : null;
  }
  async function g() {
    const w = await A();
    return w === null ? void 0 : !v && String(w.revision) !== m?.getAttribute("page-revision");
  }
  async function C(w) {
    const x = m, T = ++f, N = await A();
    return v || w.aborted || T !== f || !x || !N ? !1 : (String(N.revision) === x.getAttribute("page-revision") || (n.onPropsAccepted?.(N), y = N, F(x, N, t, p, c), d("ready", N)), !0);
  }
  async function R() {
    const w = m, x = performance.now() + Fe;
    let T = performance.now();
    for (; !v && performance.now() < x && performance.now() - T < Ue; )
      await new Promise((N) => setTimeout(N, 50)), w?.shadowRoot?.querySelector('[aria-busy="true"]') && (T = performance.now());
  }
  async function k() {
    if (t && (rt(e, "loading"), d("loading"), v))
      return;
    const w = t ? await V(t, n.serverFailureIsError) : { state: "unavailable", props: null };
    if (v)
      return;
    if (w.state !== "ready" || !w.props) {
      const N = w.state === "ready" || w.state === "denied" && n.deniedState ? "unavailable" : w.state;
      rt(e, N, w.reason), d(N);
      return;
    }
    n.onPropsAccepted?.(w.props);
    try {
      await Ct(ot);
    } catch {
      v || (rt(e, "error"), d("error"));
      return;
    }
    if (v)
      return;
    const x = document.createElement(ot);
    s(x), y = w.props, F(x, y, t, p, c), _(x), a !== null && x.setAttribute(U, a), x.addEventListener("inspect-exit", h);
    const T = document.createElement("div");
    return T.className = "dashboard-page__host", T.append(x), m = x, e.replaceChildren(T), o === null && (u = We(t, { root: e, board: T, hasNewVersion: g, showNewVersion: C, drawn: R })), d("ready", w.props), x;
  }
  const P = Promise.resolve().then(() => v ? void 0 : k()), L = t ? ye(e.ownerDocument ?? document, t, async (w, x) => {
    const T = await P;
    if (v || !T)
      return;
    const N = T.getAttribute("sub-path") ?? "", M = T.ownerDocument.createElement(ot);
    if (T.getAttribute("page-revision") === x)
      for (const I of p) {
        const H = T.getAttribute(I);
        H !== null && M.setAttribute(I, H);
      }
    else {
      const I = await V(t);
      if (v)
        return;
      if (I.state !== "ready" || !I.props || String(I.props.revision) !== x)
        throw new Error("The requested page revision is unavailable.");
      F(M, I.props, t, /* @__PURE__ */ new Set(), c);
    }
    _(M), M.addEventListener("dashboard-status", (I) => I.stopPropagation()), M.setAttribute("sub-path", N), M.setAttribute(U, String(w));
    const O = T.parentNode;
    if (O)
      return { board: M, parent: O, openWidth: ze(T) };
  }, o) : void 0;
  return {
    ready: P,
    setRoute: b,
    setHostHeader(w) {
      l = w, m && _(m);
    },
    setHostCss(w) {
      c = w, m && y && F(m, y, t, p, c);
    },
    refresh() {
      m?.dispatchEvent(new Event("dash-refresh-request"));
    },
    dispose() {
      v = !0, L?.(), u?.(), m?.removeEventListener("inspect-exit", h), e.replaceChildren(), m = void 0;
    }
  };
}
const qe = ".dashboard-page__host{height:100%}.dashboard-page__host>dashboard-layout{display:block;height:100%}.dashboard-page__unavailable{display:flex;flex-direction:column;gap:.25rem;align-items:center;justify-content:center;height:100%;color:var(--p-text-muted-color, var(--p-text-color))}.dashboard-page--polish{position:relative}.dashboard-page__polish{position:absolute;inset:0;z-index:1000;display:grid;align-items:center;justify-items:center;padding:1rem;overflow:auto;outline:none;background:color-mix(in srgb,var(--p-content-background, Canvas) 45%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.dashboard-page__polish-card{position:sticky;top:0;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;width:100%;max-width:27rem;padding:1.75rem 1.5rem 1.25rem;text-align:center;color:var(--p-text-color, CanvasText);background:var(--p-content-background, Canvas);border:1px solid var(--p-content-border-color, GrayText);border-radius:var(--p-content-border-radius, 12px);box-shadow:0 12px 40px #00000038}.dashboard-page__polish-spinner{width:2.5rem;height:2.5rem;margin-bottom:1.25rem;box-sizing:border-box;border:3px solid var(--p-content-border-color, GrayText);border-top-color:var(--p-primary-color, Highlight);border-radius:50%;animation:dashboard-page-polish-turn 1s linear infinite}@keyframes dashboard-page-polish-turn{to{transform:rotate(1turn)}}.dashboard-page__polish-title{margin:0;font-size:1.125rem;font-weight:600;line-height:1.4;text-wrap:balance}.dashboard-page__polish-text{margin:.5rem 0 0;font-size:.9375rem;line-height:1.5}.dashboard-page__polish-progress{margin:1rem 0 0;font-size:.875rem;font-weight:500;font-variant-numeric:tabular-nums}.dashboard-page__polish-show,.dashboard-page__polish-second,.dashboard-page__line-action{font:inherit;cursor:pointer;border-radius:6px}.dashboard-page__polish-show{width:100%;min-height:2.75rem;margin-top:1.25rem;padding:.5rem 1rem;font-size:.9375rem;font-weight:600;color:var(--p-content-background, Canvas);background:var(--p-text-color, CanvasText);border:1px solid transparent}.dashboard-page__polish-second{min-height:2.75rem;margin-top:.25rem;padding:.5rem .75rem;font-size:.875rem;color:inherit;text-decoration:underline;text-underline-offset:.2em;background:none;border:0}.dashboard-page__polish-second:disabled{cursor:default;text-decoration:none}.dashboard-page__polish-note{margin:0;font-size:.8125rem;line-height:1.4}.dashboard-page__polish-show:focus-visible,.dashboard-page__polish-second:focus-visible,.dashboard-page__line-action:focus-visible,.dashboard-page__bar-close:focus-visible{outline:2px solid var(--p-text-color, CanvasText);outline-offset:2px}.dashboard-page__bar-place{position:sticky;bottom:0;z-index:999;flex:none;height:0}.dashboard-page__bar{position:absolute;bottom:1rem;left:50%;transform:translate(-50%);display:flex;align-items:center;gap:.5rem;box-sizing:border-box;width:max-content;max-width:calc(100% - 2rem);padding:.5rem .5rem .5rem 1rem;font-size:.875rem;line-height:1.4;color:var(--p-text-color, CanvasText);background:var(--p-content-background, Canvas);border:1px solid var(--p-content-border-color, GrayText);border-radius:var(--p-content-border-radius, 12px);box-shadow:0 6px 24px #0003}.dashboard-page__bar .dashboard-page__line-action{flex:none;min-height:2.25rem;font-weight:600}.dashboard-page__bar-close{flex:none;width:2.25rem;height:2.25rem;padding:0;font:inherit;font-size:1.25rem;line-height:1;color:inherit;cursor:pointer;background:none;border:0;border-radius:6px}.dashboard-page--lines{display:flex;flex-direction:column}.dashboard-page--lines>.dashboard-page__host{flex:1 1 auto;min-height:0}.dashboard-page__lines{flex:none;padding:.25rem 1rem;font-size:.8125rem;text-align:center;color:var(--p-text-color, CanvasText)}.dashboard-page__line{margin:0}.dashboard-page__line-action{min-height:1.75rem;padding:0 .25rem;color:inherit;text-decoration:underline;text-underline-offset:.2em;background:none;border:0}@media(prefers-reduced-motion:reduce){.dashboard-page__polish-spinner{animation:none}}";
class je extends HTMLElement {
  static observedAttributes = ["page-id", "sub-path", "host-header", "host-css"];
  root;
  mount;
  connectedCallback() {
    const t = document.createElement("style");
    t.textContent = `${qe}
      dashboard-page-view { display: block; width: 100%; height: 100%; box-sizing: border-box; }
      dashboard-page-view > .dashboard-page__mount { height: 100%; }`, this.root = document.createElement("div"), this.root.className = "dashboard-page__mount", this.replaceChildren(t, this.root), this.addEventListener("dash-refresh-request", this.refresh), this.getAttribute("page-id") && this.loadPage();
  }
  disconnectedCallback() {
    this.removeEventListener("dash-refresh-request", this.refresh), this.mount?.dispose(), this.mount = void 0, this.root = void 0;
  }
  attributeChangedCallback(t, n, r) {
    !this.root || n === r || (t === "page-id" ? this.loadPage() : t === "sub-path" ? this.mount?.setRoute(r ?? "") : t === "host-css" ? this.mount?.setHostCss(r ?? "") : this.mount?.setHostHeader(this.hostHeader));
  }
  get hostHeader() {
    const t = this.getAttribute("host-header");
    return t !== null && t !== "false";
  }
  refresh = (t) => {
    t.target === this && this.mount?.refresh();
  };
  loadPage() {
    this.root && (this.mount?.dispose(), this.mount = Ge(this.root, this.getAttribute("page-id") ?? "", {
      route: this.getAttribute("sub-path") ?? "",
      hostHeader: this.hostHeader,
      hostCss: this.getAttribute("host-css") ?? "",
      deniedState: "unavailable",
      serverFailureIsError: !0,
      onState: (t) => this.dispatchEvent(new CustomEvent("page-state", { detail: t, bubbles: !0, composed: !0 })),
      onInspectExit: (t) => this.setAttribute("sub-path", t)
    }));
  }
}
Rt(import.meta.url, je);
