import { u as B, T as M, W as $, s as P, t as D } from "./styles-BnjNhIOc.js";
import { defineComponent as R, computed as k, watch as C, ref as T, onMounted as j, onBeforeUnmount as I, openBlock as b, createBlock as K, unref as W, withCtx as z, createElementVNode as A, createElementBlock as O, toDisplayString as G, createCommentVNode as V, nextTick as E } from "vue";
import { loadByTagName as J, define as L } from "@wippy-fe/proxy";
import { M as U, a as H, b as Y } from "./markdown-KWX8WGXx.js";
import "@iconify/vue";
const F = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/, X = /^(?:dash-(?:text|kpi|stats|select|chart|echarts|table|artifact)|dashboard-(?:layout|page-view)|kickside-dashboard-page)$/, q = 16 * 1024;
function _(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function g(t) {
  return t != null;
}
function S(t) {
  if (!_(t) || Object.keys(t).length !== 1)
    return null;
  const r = t.$param;
  return typeof r == "string" && r !== "" ? r : null;
}
function Q(t) {
  return t == null || t === "" || t === "component" || t === "artifact" ? "artifact" : t === "page" ? "page" : null;
}
function l(t, r) {
  return { kind: "invalid", message: r, field: t };
}
function Z(t) {
  return new TextEncoder().encode(JSON.stringify(t)).length;
}
function tt(t, r, n) {
  const e = t.props;
  if (g(e) && !_(e))
    return { stop: l("props", "props must be an object.") };
  const a = n?.props;
  if (g(a) && !_(a))
    return { stop: l("props", "The props of the record of main must be an object.") };
  const i = _(a) ? a : {}, o = {};
  let p = !1;
  for (const [c, m] of Object.entries(_(e) ? e : {})) {
    const h = S(m);
    h === null ? o[c] = m : g(r[h]) ? o[c] = r[h] : p = !0;
  }
  const s = { ...o, ...i };
  return Z(s) > q ? { stop: l("props", "props are larger than 16 KiB after the merge.") } : p ? { stop: { kind: "empty" } } : { props: s };
}
function et(t, r = {}) {
  const n = r.params ?? {}, e = r.record ?? null, a = t.artifact_id, i = t.tag, o = typeof i == "string" && i !== "";
  let p = null, s = null;
  if (typeof a == "string")
    a !== "" && (p = a);
  else if (S(a) !== null)
    s = S(a);
  else if (g(a))
    return l("artifact_id", 'artifact_id must be a text or a { "$param": name } marker.');
  const c = p !== null || s !== null, m = e !== null && g(e.artifact_id);
  if (m && (c || o))
    return l("artifact_id", "The record of main gives an artifact_id, and the options give an artifact_id or a tag. Set the target in one place.");
  if (c && o)
    return l("artifact_id", "Set either artifact_id or tag, not both.");
  if (c || m || !o) {
    if (!c && !m)
      return r.mainBound !== !0 ? l("artifact_id", "This tile needs an artifact_id or a tag.") : e === null ? { kind: "empty" } : l("artifact_id", "The record of main has no artifact_id.");
    if (e !== null && g(e.props))
      return l("props", "The record of main gives props, and the target is an artifact. props go with a tag only.");
    const y = Q(t.artifact_type);
    if (y === null)
      return l("artifact_type", "artifact_type must be page or component.");
    let f = p;
    if (s !== null) {
      if (f = n[s], !g(f) || f === "")
        return { kind: "empty" };
      if (typeof f != "string")
        return l("artifact_id", `The parameter ${s} does not hold a text, so it cannot name an artifact.`);
    } else if (m && (f = e?.artifact_id, typeof f != "string" || f === ""))
      return l("artifact_id", "The artifact_id of the record of main must be a non-empty text.");
    return { kind: "artifact", id: f, hostType: y };
  }
  if (!F.test(i))
    return l("tag", `${String(i)} is not a valid component tag.`);
  if (X.test(i))
    return l("tag", `${String(i)} is a component of the dashboards and cannot show in an artifact tile.`);
  const h = tt(t, n, e);
  return "stop" in h ? h.stop : { kind: "component", tag: i, props: h.props };
}
function rt(t) {
  const r = t.artifact_id, n = t.tag;
  return (typeof r == "string" ? r !== "" : g(r)) || typeof n == "string" && n !== "";
}
function at(t, r, n) {
  let e = null;
  if (n !== null) {
    const i = !rt(t), o = n.error;
    switch (n.status) {
      case "error":
        if (o && (i || o.code === "invalid_options"))
          return { kind: "error", error: { code: o.code, message: o.message, ...o.field ? { field: o.field } : {} } };
        break;
      case "denied":
        if (i)
          return { kind: "denied", error: o ?? { code: "denied", message: "You may not see the data that names the artifact." } };
        break;
      case "loading":
        return { kind: "wait", status: "loading" };
      case "computing":
        if (!_(n.data))
          return { kind: "wait", status: "computing" };
        e = n.data;
        break;
      case "ready":
      case "refreshing":
        e = _(n.data) ? n.data : null;
        break;
    }
  }
  const a = et(t, { params: r, record: e, mainBound: n !== null });
  switch (a.kind) {
    case "invalid":
      return { kind: "error", error: { code: "invalid_options", message: a.message, field: a.field } };
    case "empty":
      return { kind: "empty" };
    default:
      return { kind: "show", target: a };
  }
}
function nt(t) {
  switch (t.kind) {
    case "show":
      return null;
    case "wait":
      return { status: t.status };
    case "empty":
      return { status: "empty" };
    case "denied":
      return { status: "denied", error: t.error };
    case "error":
      return { status: "error", error: t.error };
  }
}
const ot = /^(?:on|(?:style|allowed-tags|allowed-attributes|data-sources|actions)$)/i;
function it(t) {
  const r = [];
  for (const [n, e] of Object.entries(t))
    !/^[a-z][a-z0-9-]*$/i.test(n) || ot.test(n) || e === void 0 || e === null || r.push([n, typeof e == "string" ? e : typeof e == "object" ? JSON.stringify(e) : String(e)]);
  return r;
}
const st = ["data-artifact-kind"], ct = {
  key: 0,
  class: "dash-artifact__error",
  role: "alert",
  "data-artifact-error": ""
}, lt = { class: "dash-artifact__error-detail" }, ut = ["^id", "^type"], x = 15e3, dt = /* @__PURE__ */ R({
  __name: "dash-artifact",
  setup(t) {
    const r = B(void 0, ["main"]), n = k(() => {
      if (!("main" in r.config.value.dataSources))
        return null;
      const u = r.inputs.value.main;
      return u ? { status: u.status, data: u.data, error: u.error } : { status: "loading", data: null, error: null };
    }), e = k(() => at(r.options.value, r.params.value, n.value)), a = k(() => e.value.kind === "show" ? e.value.target : null);
    C(() => JSON.stringify(e.value), () => r.setLocal(nt(e.value)), { immediate: !0 });
    const i = T(null), o = T(null), p = T(null);
    let s = null, c = 0;
    const m = k(() => i.value);
    function h(u) {
      s?.disconnect();
      const d = () => {
        u.getAttribute("status") === "error" && (i.value = "The artifact could not be loaded. It may not exist, or you may not see it.");
      };
      s = new MutationObserver(d), s.observe(u, { attributes: !0, attributeFilter: ["status"] }), u.addEventListener("error", d), d();
    }
    async function y() {
      const u = ++c;
      if (i.value = null, await E(), u !== c)
        return;
      o.value?.replaceChildren();
      const d = a.value;
      if (d?.kind !== "component" || !o.value)
        return;
      try {
        await Promise.race([
          J(d.tag, { timeoutMs: x }),
          new Promise((N, w) => setTimeout(() => w(new Error("The component did not load in time.")), x))
        ]);
      } catch {
        u === c && (i.value = `The component ${d.tag} could not be loaded. It may not be installed.`);
        return;
      }
      if (u !== c || !o.value)
        return;
      const v = document.createElement(d.tag);
      v.classList.add("dash-artifact__frame");
      for (const [N, w] of it(d.props))
        v.setAttribute(N, w);
      d.tag === U && (v.setAttribute("allowed-tags", H), v.setAttribute("allowed-attributes", Y)), o.value.replaceChildren(v);
    }
    async function f() {
      if (i.value = null, s?.disconnect(), a.value?.kind === "component") {
        y();
        return;
      }
      await E(), a.value?.kind === "artifact" && p.value && h(p.value);
    }
    return j(f), C(() => JSON.stringify(a.value), () => {
      c++, setTimeout(f, 0);
    }), I(() => {
      c++, s?.disconnect();
    }), (u, d) => (b(), K(W(M), null, {
      default: z(() => [
        A("div", {
          class: "dash-artifact",
          "data-artifact-kind": a.value?.kind ?? "none"
        }, [
          m.value !== null ? (b(), O("div", ct, [
            d[0] || (d[0] = A("span", { class: "dash-artifact__error-title" }, "This tile could not show its content", -1)),
            A("span", lt, G(m.value), 1)
          ])) : a.value?.kind === "artifact" ? (b(), O("w-artifact", {
            key: 1,
            "^id": a.value.id,
            ref_key: "frame",
            ref: p,
            class: "dash-artifact__frame",
            "^type": a.value.hostType
          }, null, 8, ut)) : a.value?.kind === "component" ? (b(), O("div", {
            key: 2,
            ref_key: "host",
            ref: o,
            class: "dash-artifact__frame"
          }, null, 512)) : V("", !0)
        ], 8, st)
      ]),
      _: 1
    }));
  }
});
class ft extends $ {
  static get wippyConfig() {
    return {
      propsSchema: D,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: P
    };
  }
  static get vueConfig() {
    return {
      rootComponent: dt
    };
  }
}
L(import.meta.url, ft);
