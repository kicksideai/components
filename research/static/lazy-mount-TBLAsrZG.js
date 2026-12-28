import { defineComponent as ce, ref as x, computed as ue, onMounted as de, onBeforeUnmount as he, resolveComponent as Y, openBlock as r, createElementBlock as a, createElementVNode as n, createVNode as u, unref as l, withModifiers as pe, withDirectives as $, vModelText as j, normalizeClass as T, createTextVNode as y, toDisplayString as o, createCommentVNode as f, createBlock as K, Fragment as w, renderList as I } from "vue";
import { Icon as d } from "@iconify/vue";
import { loadByTagName as z, on as ke, api as C } from "@wippy-fe/proxy";
const G = {
  request: "kickside.research.events:request",
  progress: "kickside.research.events:progress",
  result: "kickside.research.events:result",
  failed: "kickside.research.events:failed"
}, ve = Object.fromEntries(
  Object.keys(G).map((h) => [G[h], h])
);
function E(h) {
  return ve[String(h?.type ?? "")] ?? "progress";
}
function J(h) {
  const m = typeof h == "string" ? h : "";
  return m.trim() ? m : "";
}
function fe(h, m) {
  for (const k of h) {
    if (E(k) !== "result") continue;
    const p = J(k.body?.markdown);
    if (p) return p;
  }
  return J(m);
}
function _e(h) {
  return h === "failed" ? "No report was produced." : h === "complete" ? "This run completed without a report." : "The report will appear here when the run completes.";
}
const me = { class: "kx" }, ge = { class: "kx-head" }, xe = { class: "kx-head-icon" }, ye = { class: "kx-body" }, be = ["disabled"], we = { class: "kx-controls" }, Te = { class: "kx-field" }, Ce = { class: "kx-field" }, Ee = ["disabled"], Ne = ["disabled"], Re = {
  key: 0,
  class: "kx-err"
}, Se = {
  key: 1,
  class: "kx-loading"
}, Ae = {
  key: 2,
  class: "kx-section"
}, Ie = { class: "kx-section-title" }, Be = { class: "kx-list" }, Pe = ["onClick"], Me = { class: "kx-id" }, Ue = ["title"], Ve = { class: "kx-sub" }, qe = {
  key: 0,
  class: "kx-detail"
}, Fe = { class: "kx-detail-head" }, Le = { class: "kx-run-summary" }, De = {
  key: 0,
  class: "kx-run-time"
}, Oe = {
  key: 0,
  class: "kx-source-strip",
  "aria-label": "Sources"
}, We = ["href"], Ye = {
  key: 0,
  class: "kx-source-more"
}, $e = {
  key: 0,
  class: "kx-err kx-detail-err",
  role: "alert"
}, je = ["onClick"], Ke = {
  key: 1,
  class: "kx-detail-grid"
}, ze = { class: "kx-panel kx-timeline-panel" }, Ge = { class: "kx-panel-title" }, Je = { class: "kx-timeline" }, Qe = { class: "kx-timeline-dot" }, He = { class: "kx-timeline-body" }, Xe = { class: "kx-timeline-title" }, Ze = { class: "kx-timeline-text" }, et = {
  key: 0,
  class: "kx-finding-list"
}, tt = {
  key: 1,
  class: "kx-next-step"
}, st = {
  key: 0,
  class: "kx-timeline-row live"
}, nt = { class: "kx-timeline-dot" }, rt = { class: "kx-timeline-body" }, at = { class: "kx-timeline-title" }, it = { class: "kx-timeline-text" }, ot = { class: "kx-panel kx-report-panel" }, lt = { class: "kx-panel-title" }, ct = {
  key: 1,
  class: "kx-report-empty"
}, ut = {
  key: 3,
  class: "kx-empty"
}, dt = { class: "kx-empty-ico" }, V = "kickside.research.agents:researcher", ht = "kickside.threads", pt = /* @__PURE__ */ ce({
  __name: "research",
  setup(h) {
    const m = x(""), k = x(!1), p = x(""), B = x(V), P = x(20), N = x([]), _ = x(""), b = x([]), g = x(""), M = x(!0);
    let U = null, R = null;
    async function q() {
      if (C)
        try {
          const { data: e } = await C.get("/api/v1/research/list?limit=100");
          e?.success ? (N.value = e.items ?? [], p.value = "") : p.value = e?.error || "failed to load research";
        } catch (e) {
          p.value = e?.message || "failed to load research";
        } finally {
          M.value = !1;
        }
    }
    function Q(e) {
      const t = e.detail, c = t && Array.isArray(t.selected) ? t.selected.map(String) : [];
      B.value = c[0] || V;
    }
    async function S(e) {
      if (!(!C || !e)) {
        g.value = "";
        try {
          const { data: t } = await C.get(`/api/v1/research/${encodeURIComponent(e)}/events`);
          if (_.value !== e) return;
          t?.success ? (b.value = t.events ?? [], g.value = "") : g.value = t?.error || "Failed to load run details.";
        } catch (t) {
          _.value === e && (g.value = t?.message || "Failed to load run details.");
        }
      }
    }
    function H() {
      R || (R = setTimeout(() => {
        R = null, q(), _.value && S(_.value);
      }, 400));
    }
    async function X() {
      const e = m.value.trim();
      if (!(!e || k.value || !C)) {
        k.value = !0, p.value = "";
        try {
          const t = B.value || V, c = Math.max(1, Math.min(Number(P.value) || 20, 50)), { data: v } = await C.post("/api/v1/research", { prompt: e, agent_id: t, max_iterations: c });
          if (!v?.success) {
            p.value = v?.error || "failed to start research";
            return;
          }
          m.value = "", N.value.unshift({
            research_id: v.research_id,
            thread_id: v.thread_id,
            agent_id: t,
            status: v.status || "running",
            title: e
          }), _.value = v.research_id, b.value = [], g.value = "", S(v.research_id);
        } catch (t) {
          p.value = t?.message || "request failed";
        } finally {
          k.value = !1;
        }
      }
    }
    function Z(e) {
      if (_.value === e) {
        _.value = "", b.value = [], g.value = "";
        return;
      }
      _.value = e, b.value = [], g.value = "", S(e);
    }
    function F() {
      return b.value.filter((e) => E(e) !== "result");
    }
    function ee(e) {
      const t = E(e), c = e.body || {};
      return t === "request" ? "Brief received" : t === "failed" ? "Run failed" : t === "result" ? "Report ready" : c.status ? String(c.status) : "Progress update";
    }
    function te(e) {
      const t = e.body || {}, c = E(e);
      return c === "request" ? t.prompt || "The research brief was queued." : c === "progress" ? t.step || "Working through the research plan." : c === "failed" ? t.error || "The research run failed." : "The final report is ready.";
    }
    function se(e) {
      const t = E(e);
      return t === "request" ? "tabler:clipboard-text" : t === "failed" ? "tabler:alert-triangle" : t === "result" ? "tabler:file-check" : "tabler:activity";
    }
    function L(e) {
      return (e.body && Array.isArray(e.body.findings) ? e.body.findings : []).map(String).filter(Boolean);
    }
    function ne(e) {
      return (e.body && Array.isArray(e.body.urls) ? e.body.urls : []).map(String).filter(Boolean);
    }
    function D(e) {
      return fe(b.value, e?.result_md);
    }
    function A(e) {
      const t = /* @__PURE__ */ new Set(), c = [], v = (s) => {
        const i = String(s || "").trim();
        !i || t.has(i) || (t.add(i), c.push(i));
      };
      for (const s of e.urls || []) v(s);
      for (const s of b.value) for (const i of ne(s)) v(i);
      return c;
    }
    function re(e) {
      try {
        return new URL(e).hostname.replace(/^www\./, "");
      } catch {
        return e;
      }
    }
    function O(e) {
      if (!e) return "";
      const t = new Date(e);
      return Number.isNaN(t.getTime()) ? "" : t.toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }
    function W(e) {
      return e === "complete" ? "tabler:circle-check" : e === "failed" ? "tabler:alert-circle" : "tabler:loader-2";
    }
    function ae(e) {
      return e === "complete" ? "Complete" : e === "failed" ? "Failed" : e === "pending" ? "Queued" : "Running";
    }
    const ie = ue(() => N.value.some((e) => e.status === "running" || e.status === "pending"));
    return de(async () => {
      try {
        z("wc-agent-picker", { timeoutMs: 8e3 }).catch(() => {
        }), z("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
        }), await q(), U = ke(ht, H);
      } catch (e) {
        p.value = e instanceof Error ? e.message : "host API unavailable", M.value = !1;
      }
    }), he(() => {
      if (U)
        try {
          U();
        } catch {
        }
      R && clearTimeout(R);
    }), (e, t) => {
      const c = Y("wc-agent-picker"), v = Y("wc-render-markdown");
      return r(), a("div", me, [
        n("header", ge, [
          n("div", xe, [
            u(l(d), {
              icon: "tabler:world-search",
              "aria-hidden": "true"
            })
          ]),
          t[2] || (t[2] = n("div", { class: "kx-head-text" }, [
            n("h1", { class: "kx-title" }, "Research"),
            n("p", { class: "kx-head-sub" }, "Enter a prompt — an agent researches it and reports back here live.")
          ], -1))
        ]),
        n("div", ye, [
          n("form", {
            class: "kx-compose",
            onSubmit: pe(X, ["prevent"])
          }, [
            $(n("textarea", {
              "onUpdate:modelValue": t[0] || (t[0] = (s) => m.value = s),
              rows: "2",
              class: "kx-input kx-prompt",
              placeholder: "What should the agent research? e.g. The economic impact of solar power in 2026",
              disabled: k.value
            }, null, 8, be), [
              [j, m.value]
            ]),
            n("div", we, [
              n("label", Te, [
                t[3] || (t[3] = n("span", { class: "kx-field-label" }, "Agent", -1)),
                u(c, {
                  placeholder: "Pick an agent…",
                  multi: "false",
                  selected: JSON.stringify([B.value]),
                  onChange: Q
                }, null, 8, ["selected"])
              ]),
              n("label", Ce, [
                t[4] || (t[4] = n("span", { class: "kx-field-label" }, "Iterations", -1)),
                $(n("input", {
                  "onUpdate:modelValue": t[1] || (t[1] = (s) => P.value = s),
                  type: "number",
                  min: "1",
                  max: "50",
                  class: "kx-input kx-iter-input",
                  disabled: k.value
                }, null, 8, Ee), [
                  [
                    j,
                    P.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              n("button", {
                type: "submit",
                class: "kx-btn kx-btn-primary kx-controls-btn",
                disabled: k.value || !m.value.trim()
              }, [
                u(l(d), {
                  icon: k.value ? "tabler:loader-2" : "tabler:search",
                  class: T(k.value && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                y(" " + o(k.value ? "Starting…" : "Research"), 1)
              ], 8, Ne)
            ])
          ], 32),
          p.value ? (r(), a("div", Re, o(p.value), 1)) : f("", !0),
          M.value ? (r(), a("div", Se, [
            u(l(d), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            t[5] || (t[5] = y(" Loading…", -1))
          ])) : N.value.length ? (r(), a("section", Ae, [
            n("h2", Ie, [
              t[6] || (t[6] = y(" Your research ", -1)),
              ie.value ? (r(), K(l(d), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin kx-live",
                "aria-hidden": "true"
              })) : f("", !0)
            ]),
            n("ul", Be, [
              (r(!0), a(w, null, I(N.value, (s) => (r(), a("li", {
                key: s.research_id,
                class: T(["kx-row", { open: _.value === s.research_id }])
              }, [
                n("button", {
                  class: "kx-row-head",
                  onClick: (i) => Z(s.research_id)
                }, [
                  u(l(d), {
                    icon: W(s.status),
                    class: T(["kx-row-ico", s.status, (s.status === "running" || s.status === "pending") && "spin"]),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"]),
                  n("div", Me, [
                    n("div", {
                      class: "kx-name",
                      title: s.title
                    }, o(s.title || "Untitled research"), 9, Ue),
                    n("div", Ve, [
                      s.status === "complete" ? (r(), a(w, { key: 0 }, [
                        y("Complete")
                      ], 64)) : s.status === "failed" ? (r(), a(w, { key: 1 }, [
                        y("Failed" + o(s.latest_step ? ": " + s.latest_step : ""), 1)
                      ], 64)) : (r(), a(w, { key: 2 }, [
                        y(o(s.latest_step || "Researching…"), 1)
                      ], 64))
                    ])
                  ]),
                  u(l(d), {
                    icon: _.value === s.research_id ? "tabler:chevron-up" : "tabler:chevron-down",
                    class: "kx-chev",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ], 8, Pe),
                _.value === s.research_id ? (r(), a("div", qe, [
                  n("div", Fe, [
                    n("div", Le, [
                      n("span", {
                        class: T(["kx-status-pill", s.status])
                      }, [
                        u(l(d), {
                          icon: W(s.status),
                          class: T((s.status === "running" || s.status === "pending") && "spin"),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        y(" " + o(ae(s.status)), 1)
                      ], 2),
                      O(s.updated_at || s.created_at) ? (r(), a("span", De, o(O(s.updated_at || s.created_at)), 1)) : f("", !0)
                    ]),
                    A(s).length ? (r(), a("div", Oe, [
                      (r(!0), a(w, null, I(A(s).slice(0, 6), (i) => (r(), a("a", {
                        key: i,
                        class: "kx-source-chip",
                        href: i,
                        target: "_blank",
                        rel: "noreferrer"
                      }, [
                        u(l(d), {
                          icon: "tabler:link",
                          "aria-hidden": "true"
                        }),
                        y(" " + o(re(i)), 1)
                      ], 8, We))), 128)),
                      A(s).length > 6 ? (r(), a("span", Ye, "+" + o(A(s).length - 6), 1)) : f("", !0)
                    ])) : f("", !0)
                  ]),
                  g.value ? (r(), a("div", $e, [
                    n("span", null, o(g.value), 1),
                    n("button", {
                      type: "button",
                      class: "kx-btn",
                      onClick: (i) => S(s.research_id)
                    }, "Retry", 8, je)
                  ])) : f("", !0),
                  !g.value || b.value.length || s.result_md ? (r(), a("div", Ke, [
                    n("section", ze, [
                      n("div", Ge, [
                        u(l(d), {
                          icon: "tabler:timeline-event",
                          "aria-hidden": "true"
                        }),
                        t[7] || (t[7] = y(" Progress ", -1))
                      ]),
                      n("ol", Je, [
                        (r(!0), a(w, null, I(F(), (i) => (r(), a("li", {
                          key: i.seq,
                          class: T(["kx-timeline-row", l(E)(i)])
                        }, [
                          n("div", Qe, [
                            u(l(d), {
                              icon: se(i),
                              "aria-hidden": "true"
                            }, null, 8, ["icon"])
                          ]),
                          n("div", He, [
                            n("div", Xe, o(ee(i)), 1),
                            n("div", Ze, o(te(i)), 1),
                            L(i).length ? (r(), a("ul", et, [
                              (r(!0), a(w, null, I(L(i), (oe, le) => (r(), a("li", { key: le }, o(oe), 1))), 128))
                            ])) : f("", !0),
                            i.body && i.body.eta ? (r(), a("div", tt, "Next: " + o(i.body.eta), 1)) : f("", !0)
                          ])
                        ], 2))), 128)),
                        s.status === "running" || s.status === "pending" ? (r(), a("li", st, [
                          n("div", nt, [
                            u(l(d), {
                              icon: "tabler:loader-2",
                              class: "spin",
                              "aria-hidden": "true"
                            })
                          ]),
                          n("div", rt, [
                            n("div", at, o(F().length ? "Agent working" : "Waiting for first update"), 1),
                            n("div", it, o(s.latest_step || "The run is active. Progress appears here as the agent reports back."), 1)
                          ])
                        ])) : f("", !0)
                      ])
                    ]),
                    n("section", ot, [
                      n("div", lt, [
                        u(l(d), {
                          icon: "tabler:file-analytics",
                          "aria-hidden": "true"
                        }),
                        t[8] || (t[8] = y(" Report ", -1))
                      ]),
                      D(s) ? (r(), K(v, {
                        key: 0,
                        class: "kx-result",
                        source: D(s)
                      }, null, 8, ["source"])) : (r(), a("div", ct, [
                        u(l(d), {
                          icon: "tabler:hourglass",
                          "aria-hidden": "true"
                        }),
                        n("span", null, o(l(_e)(s.status)), 1)
                      ]))
                    ])
                  ])) : f("", !0)
                ])) : f("", !0)
              ], 2))), 128))
            ])
          ])) : p.value ? f("", !0) : (r(), a("div", ut, [
            n("div", dt, [
              u(l(d), {
                icon: "tabler:world-search",
                "aria-hidden": "true"
              })
            ]),
            t[9] || (t[9] = n("div", { class: "kx-empty-title" }, "No research yet", -1)),
            t[10] || (t[10] = n("div", { class: "kx-empty-sub" }, "Enter a prompt above to run a research pass. Progress appears here live.", -1))
          ]))
        ])
      ]);
    };
  }
}), _t = {
  rootComponent: pt
};
export {
  _t as mountConfig
};
//# sourceMappingURL=lazy-mount-TBLAsrZG.js.map
