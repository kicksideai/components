import { u as U, T as X, W as Y, s as q, t as J } from "./styles-BnjNhIOc.js";
import { defineComponent as Q, ref as u, useId as Z, watchEffect as ee, computed as i, watch as te, openBlock as l, createBlock as B, unref as C, withCtx as ae, createElementBlock as s, createElementVNode as c, normalizeClass as E, createTextVNode as $, toDisplayString as v, createCommentVNode as g, Fragment as w, renderList as S, normalizeStyle as le, nextTick as se } from "vue";
import { _ as oe } from "./status-chip.vue_vue_type_script_setup_true_lang-QCoFjdIl.js";
import { b as ne, N as re } from "./format-CmfKx6IO.js";
import { n as ue, b as M, c as ie, T as ce } from "./table-CPWMdtNv.js";
import "@iconify/vue";
import { define as de } from "@wippy-fe/proxy";
const ve = {
  key: 0,
  class: "dash-table-frame"
}, me = ["data-table-horizontal-scroll", "data-table-scroll", "aria-describedby", "aria-label"], he = {
  key: 0,
  class: "dash-table__caption",
  part: "caption"
}, _e = ["aria-expanded"], pe = { part: "head" }, fe = {
  key: 0,
  part: "row"
}, be = ["colspan"], ye = ["data-missing"], ge = { class: "dash-sr-only" }, we = ["datetime", "title"], ke = { "aria-hidden": "true" }, Te = { class: "dash-sr-only" }, We = ["title"], Ce = ["id"], O = 8, Ee = 48, Ne = /* @__PURE__ */ Q({
  __name: "dash-table",
  setup(V) {
    const m = U({
      main: (e, t) => M(e, t.fields.columns).error
    }), p = u(), H = u(), x = u(), A = Z(), f = u(1 / 0), h = u(!1), _ = u(!1), D = u(!1), I = u(!1), d = u(0);
    function j(e) {
      const t = [f.value, d.value];
      f.value = e.clientWidth;
      const o = e.scrollWidth - e.clientWidth;
      return d.value > 0 && e.clientWidth > d.value ? d.value = 0 : d.value === 0 && t[0] === e.clientWidth && e.clientWidth < ce && o > 0 && o <= Ee && (d.value = e.clientWidth), t[0] !== f.value || t[1] !== d.value;
    }
    function N(e) {
      if (j(e)) {
        se(() => p.value === e && N(e));
        return;
      }
      h.value = e.scrollWidth - e.clientWidth > O;
      const t = x.value?.offsetHeight ?? 0;
      _.value = e.scrollHeight > e.clientHeight + t + 1, L(e);
    }
    function L(e) {
      D.value = e.scrollTop + e.clientHeight >= e.scrollHeight - 1, I.value = Math.abs(e.scrollLeft) + e.clientWidth >= e.scrollWidth - O;
    }
    ee((e) => {
      const t = p.value, o = H.value;
      if (!t || !o || typeof ResizeObserver > "u")
        return;
      const n = new ResizeObserver(() => N(t));
      n.observe(t), n.observe(o);
      const a = () => L(t);
      t.addEventListener("scroll", a, { passive: !0 }), e(() => {
        n.disconnect(), t.removeEventListener("scroll", a);
      });
    }, { flush: "post" });
    const z = i(() => _.value && !D.value), R = i(() => h.value && !I.value), k = i(() => !z.value && !R.value), F = i(() => {
      const e = k.value ? _.value : z.value, t = k.value ? h.value : R.value;
      return e && t ? "Scroll to see more rows and columns" : t ? "Scroll horizontally to see all columns" : "Scroll to see more rows";
    }), b = u(!1), y = i(() => ue(m.data("main"), m.fields.value.columns, m.options.value.narrow_columns, f.value)), G = i(() => y.value !== null && !b.value), r = i(() => {
      const e = m.data("main"), t = G.value ? y.value?.names : m.fields.value.columns;
      return e === null ? null : M(e, t, ne(), m.options.value.column_formats, f.value).table;
    }), K = i(() => {
      const e = r.value;
      return e === null ? [] : e.columns.map((t, o) => {
        const n = ie(e, o);
        return "least" in n ? { "--dash-column-least": `${n.least}ch` } : { "--dash-column-width": "1px", ...n.heading > 0 ? { "--dash-column-least": `${n.heading}ch` } : { "--dash-column-wrap": "nowrap" } };
      });
    });
    te(() => r.value?.columns.map((e) => e.name).join(`
`), () => {
      d.value = 0, p.value && N(p.value);
    }, { flush: "post" });
    const P = i(() => {
      const e = y.value?.hidden ?? 0;
      return b.value ? "Show fewer columns" : `Show ${e} more ${e === 1 ? "column" : "columns"}`;
    }), T = i(() => {
      const e = m.options.value.label;
      return typeof e == "string" ? e : "";
    });
    return (e, t) => (l(), B(C(X), null, {
      default: ae(() => [
        r.value !== null ? (l(), s("div", ve, [
          c("div", {
            ref_key: "viewport",
            ref: p,
            class: "dash-table",
            "data-table-horizontal-scroll": h.value ? "" : void 0,
            "data-table-scroll": _.value ? "" : void 0,
            role: "region",
            tabindex: "0",
            "aria-describedby": (h.value || _.value) && !k.value ? C(A) : void 0,
            "aria-label": T.value !== "" ? T.value : "Table"
          }, [
            c("table", {
              ref_key: "grid",
              ref: H,
              class: E(["dash-table__grid", { "dash-table__grid--tight": d.value > 0 }])
            }, [
              T.value !== "" || y.value !== null ? (l(), s("caption", he, [
                $(v(T.value) + " ", 1),
                y.value !== null ? (l(), s("button", {
                  key: 0,
                  type: "button",
                  class: "dash-table__more",
                  part: "columns-toggle",
                  "aria-expanded": b.value,
                  onClick: t[0] || (t[0] = (o) => b.value = !b.value)
                }, v(P.value), 9, _e)) : g("", !0)
              ])) : g("", !0),
              c("thead", pe, [
                c("tr", null, [
                  (l(!0), s(w, null, S(r.value.columns, (o, n) => (l(), s("th", {
                    key: o.name,
                    part: "header-cell",
                    scope: "col",
                    style: le(K.value[n]),
                    class: E({ "dash-table__cell--numeric": o.numeric })
                  }, v(o.label), 7))), 128))
                ])
              ]),
              c("tbody", null, [
                r.value.rows.length === 0 ? (l(), s("tr", fe, [
                  c("td", {
                    class: "dash-table__none",
                    part: "cell",
                    colspan: Math.max(r.value.columns.length, 1)
                  }, " No rows ", 8, be)
                ])) : g("", !0),
                (l(!0), s(w, null, S(r.value.rows, (o, n) => (l(), s("tr", {
                  key: n,
                  part: "row"
                }, [
                  (l(!0), s(w, null, S(o, (a, W) => (l(), s("td", {
                    key: W,
                    part: "cell",
                    class: E({
                      "dash-table__cell--numeric": a.numeric,
                      "dash-table__cell--none": a.isNull,
                      "dash-table__cell--line": r.value.columns[W].numeric || r.value.columns[W].status || r.value.columns[W].fixed
                    }),
                    "data-missing": a.isNull ? "" : void 0
                  }, [
                    a.isNull && a.text === "" ? (l(), s(w, { key: 0 }, [
                      t[1] || (t[1] = c("span", { "aria-hidden": "true" }, "–", -1)),
                      c("span", ge, v(C(re)), 1)
                    ], 64)) : a.tone ? (l(), B(oe, {
                      key: 1,
                      text: a.text,
                      tone: a.tone
                    }, null, 8, ["text", "tone"])) : a.compactDate ? (l(), s("time", {
                      key: 2,
                      class: "dash-table__date",
                      datetime: a.text,
                      title: a.text
                    }, [
                      c("span", ke, v(a.compactDate), 1),
                      c("span", Te, v(a.text), 1)
                    ], 8, we)) : a.exact ? (l(), s("span", {
                      key: 3,
                      title: a.exact
                    }, v(a.text), 9, We)) : (l(), s(w, { key: 4 }, [
                      $(v(a.text), 1)
                    ], 64))
                  ], 10, ye))), 128))
                ]))), 128))
              ])
            ], 2)
          ], 8, me),
          h.value || _.value ? (l(), s("p", {
            key: 0,
            id: C(A),
            ref_key: "cue",
            ref: x,
            "aria-hidden": "true",
            class: E(["dash-chart__scroll-cue dash-table__scroll-cue", { "dash-table__scroll-cue--idle": k.value }]),
            "data-table-scroll-cue": ""
          }, v(F.value), 11, Ce)) : g("", !0)
        ])) : g("", !0)
      ]),
      _: 1
    }));
  }
});
class Se extends Y {
  static get wippyConfig() {
    return {
      propsSchema: J,
      hostCssKeys: ["themeConfigUrl"],
      inlineCss: q
    };
  }
  static get vueConfig() {
    return {
      rootComponent: Ne
    };
  }
}
de(import.meta.url, Se);
