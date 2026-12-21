import { defineComponent as le, ref as g, computed as ce, onMounted as ue, onBeforeUnmount as de, resolveComponent as W, openBlock as i, createElementBlock as r, createElementVNode as n, createVNode as u, unref as o, withModifiers as he, withDirectives as Y, vModelText as j, normalizeClass as w, createTextVNode as _, toDisplayString as l, createCommentVNode as x, createBlock as K, Fragment as b, renderList as A } from "vue";
import { Icon as d } from "@iconify/vue";
import { loadByTagName as $, on as pe, api as T } from "@wippy-fe/proxy";
const z = {
  request: "kickside.research.events:request",
  progress: "kickside.research.events:progress",
  result: "kickside.research.events:result",
  failed: "kickside.research.events:failed"
}, ke = Object.fromEntries(
  Object.keys(z).map((h) => [z[h], h])
);
function N(h) {
  return ke[String(h?.type ?? "")] ?? "progress";
}
function G(h) {
  const m = typeof h == "string" ? h : "";
  return m.trim() ? m : "";
}
function fe(h, m) {
  for (const p of h) {
    if (N(p) !== "result") continue;
    const f = G(p.body?.markdown);
    if (f) return f;
  }
  return G(m);
}
function me(h) {
  return h === "failed" ? "No report was produced." : h === "complete" ? "This run completed without a report." : "The report will appear here when the run completes.";
}
const ve = { class: "kx" }, _e = { class: "kx-head" }, ge = { class: "kx-head-icon" }, xe = { class: "kx-body" }, ye = ["disabled"], be = { class: "kx-controls" }, we = { class: "kx-field" }, Te = { class: "kx-field" }, Ne = ["disabled"], Ee = ["disabled"], Ce = {
  key: 0,
  class: "kx-err"
}, Se = {
  key: 1,
  class: "kx-loading"
}, Ae = {
  key: 2,
  class: "kx-section"
}, Re = { class: "kx-section-title" }, Ie = { class: "kx-list" }, Be = ["onClick"], Pe = { class: "kx-id" }, Me = ["title"], Ue = { class: "kx-sub" }, Ve = {
  key: 0,
  class: "kx-detail"
}, qe = { class: "kx-detail-head" }, Le = { class: "kx-run-summary" }, De = {
  key: 0,
  class: "kx-run-time"
}, Fe = {
  key: 0,
  class: "kx-source-strip",
  "aria-label": "Sources"
}, Oe = ["href"], We = {
  key: 0,
  class: "kx-source-more"
}, Ye = { class: "kx-detail-grid" }, je = { class: "kx-panel kx-timeline-panel" }, Ke = { class: "kx-panel-title" }, $e = { class: "kx-timeline" }, ze = { class: "kx-timeline-dot" }, Ge = { class: "kx-timeline-body" }, Je = { class: "kx-timeline-title" }, Qe = { class: "kx-timeline-text" }, He = {
  key: 0,
  class: "kx-finding-list"
}, Xe = {
  key: 1,
  class: "kx-next-step"
}, Ze = {
  key: 0,
  class: "kx-timeline-row live"
}, et = { class: "kx-timeline-dot" }, tt = { class: "kx-timeline-body" }, st = { class: "kx-timeline-title" }, nt = { class: "kx-timeline-text" }, it = { class: "kx-panel kx-report-panel" }, rt = { class: "kx-panel-title" }, at = {
  key: 1,
  class: "kx-report-empty"
}, ot = {
  key: 3,
  class: "kx-empty"
}, lt = { class: "kx-empty-ico" }, U = "kickside.research.agents:researcher", ct = "kickside.threads", ut = /* @__PURE__ */ le({
  __name: "research",
  setup(h) {
    const m = g(""), p = g(!1), f = g(""), R = g(U), I = g(20), E = g([]), v = g(""), y = g([]), B = g(!0);
    let P = null, C = null;
    async function V() {
      if (T)
        try {
          const { data: e } = await T.get("/api/v1/research/list?limit=100");
          e?.success && (E.value = e.items ?? []), f.value = "";
        } catch (e) {
          f.value = e?.message || "failed to load research";
        } finally {
          B.value = !1;
        }
    }
    function J(e) {
      const t = e.detail, c = t && Array.isArray(t.selected) ? t.selected.map(String) : [];
      R.value = c[0] || U;
    }
    async function M(e) {
      if (!(!T || !e))
        try {
          const { data: t } = await T.get(`/api/v1/research/${encodeURIComponent(e)}/events`);
          t?.success && v.value === e && (y.value = t.events ?? []);
        } catch {
        }
    }
    function Q() {
      C || (C = setTimeout(() => {
        C = null, V(), v.value && M(v.value);
      }, 400));
    }
    async function H() {
      const e = m.value.trim();
      if (!(!e || p.value || !T)) {
        p.value = !0, f.value = "";
        try {
          const t = R.value || U, c = Math.max(1, Math.min(Number(I.value) || 20, 50)), { data: k } = await T.post("/api/v1/research", { prompt: e, agent_id: t, max_iterations: c });
          if (!k?.success) {
            f.value = k?.error || "failed to start research";
            return;
          }
          m.value = "", E.value.unshift({
            research_id: k.research_id,
            thread_id: k.thread_id,
            agent_id: t,
            status: k.status || "running",
            title: e
          }), v.value = k.research_id, y.value = [], M(k.research_id);
        } catch (t) {
          f.value = t?.message || "request failed";
        } finally {
          p.value = !1;
        }
      }
    }
    function X(e) {
      if (v.value === e) {
        v.value = "", y.value = [];
        return;
      }
      v.value = e, y.value = [], M(e);
    }
    function q() {
      return y.value.filter((e) => N(e) !== "result");
    }
    function Z(e) {
      const t = N(e), c = e.body || {};
      return t === "request" ? "Brief received" : t === "failed" ? "Run failed" : t === "result" ? "Report ready" : c.status ? String(c.status) : "Progress update";
    }
    function ee(e) {
      const t = e.body || {}, c = N(e);
      return c === "request" ? t.prompt || "The research brief was queued." : c === "progress" ? t.step || "Working through the research plan." : c === "failed" ? t.error || "The research run failed." : "The final report is ready.";
    }
    function te(e) {
      const t = N(e);
      return t === "request" ? "tabler:clipboard-text" : t === "failed" ? "tabler:alert-triangle" : t === "result" ? "tabler:file-check" : "tabler:activity";
    }
    function L(e) {
      return (e.body && Array.isArray(e.body.findings) ? e.body.findings : []).map(String).filter(Boolean);
    }
    function se(e) {
      return (e.body && Array.isArray(e.body.urls) ? e.body.urls : []).map(String).filter(Boolean);
    }
    function D(e) {
      return fe(y.value, e?.result_md);
    }
    function S(e) {
      const t = /* @__PURE__ */ new Set(), c = [], k = (s) => {
        const a = String(s || "").trim();
        !a || t.has(a) || (t.add(a), c.push(a));
      };
      for (const s of e.urls || []) k(s);
      for (const s of y.value) for (const a of se(s)) k(a);
      return c;
    }
    function ne(e) {
      try {
        return new URL(e).hostname.replace(/^www\./, "");
      } catch {
        return e;
      }
    }
    function F(e) {
      if (!e) return "";
      const t = new Date(e);
      return Number.isNaN(t.getTime()) ? "" : t.toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }
    function O(e) {
      return e === "complete" ? "tabler:circle-check" : e === "failed" ? "tabler:alert-circle" : "tabler:loader-2";
    }
    function ie(e) {
      return e === "complete" ? "Complete" : e === "failed" ? "Failed" : e === "pending" ? "Queued" : "Running";
    }
    const re = ce(() => E.value.some((e) => e.status === "running" || e.status === "pending"));
    return ue(async () => {
      try {
        $("wc-agent-picker", { timeoutMs: 8e3 }).catch(() => {
        }), $("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
        }), await V(), P = pe(ct, Q);
      } catch (e) {
        f.value = e instanceof Error ? e.message : "host API unavailable", B.value = !1;
      }
    }), de(() => {
      if (P)
        try {
          P();
        } catch {
        }
      C && clearTimeout(C);
    }), (e, t) => {
      const c = W("wc-agent-picker"), k = W("wc-render-markdown");
      return i(), r("div", ve, [
        n("header", _e, [
          n("div", ge, [
            u(o(d), {
              icon: "tabler:world-search",
              "aria-hidden": "true"
            })
          ]),
          t[2] || (t[2] = n("div", { class: "kx-head-text" }, [
            n("h1", { class: "kx-title" }, "Research"),
            n("p", { class: "kx-head-sub" }, "Enter a prompt — an agent researches it and reports back here live.")
          ], -1))
        ]),
        n("div", xe, [
          n("form", {
            class: "kx-compose",
            onSubmit: he(H, ["prevent"])
          }, [
            Y(n("textarea", {
              "onUpdate:modelValue": t[0] || (t[0] = (s) => m.value = s),
              rows: "2",
              class: "kx-input kx-prompt",
              placeholder: "What should the agent research? e.g. The economic impact of solar power in 2026",
              disabled: p.value
            }, null, 8, ye), [
              [j, m.value]
            ]),
            n("div", be, [
              n("label", we, [
                t[3] || (t[3] = n("span", { class: "kx-field-label" }, "Agent", -1)),
                u(c, {
                  placeholder: "Pick an agent…",
                  multi: "false",
                  selected: JSON.stringify([R.value]),
                  onChange: J
                }, null, 8, ["selected"])
              ]),
              n("label", Te, [
                t[4] || (t[4] = n("span", { class: "kx-field-label" }, "Iterations", -1)),
                Y(n("input", {
                  "onUpdate:modelValue": t[1] || (t[1] = (s) => I.value = s),
                  type: "number",
                  min: "1",
                  max: "50",
                  class: "kx-input kx-iter-input",
                  disabled: p.value
                }, null, 8, Ne), [
                  [
                    j,
                    I.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              n("button", {
                type: "submit",
                class: "kx-btn kx-btn-primary kx-controls-btn",
                disabled: p.value || !m.value.trim()
              }, [
                u(o(d), {
                  icon: p.value ? "tabler:loader-2" : "tabler:search",
                  class: w(p.value && "spin"),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                _(" " + l(p.value ? "Starting…" : "Research"), 1)
              ], 8, Ee)
            ])
          ], 32),
          f.value ? (i(), r("div", Ce, l(f.value), 1)) : x("", !0),
          B.value ? (i(), r("div", Se, [
            u(o(d), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            t[5] || (t[5] = _(" Loading…", -1))
          ])) : E.value.length ? (i(), r("section", Ae, [
            n("h2", Re, [
              t[6] || (t[6] = _(" Your research ", -1)),
              re.value ? (i(), K(o(d), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin kx-live",
                "aria-hidden": "true"
              })) : x("", !0)
            ]),
            n("ul", Ie, [
              (i(!0), r(b, null, A(E.value, (s) => (i(), r("li", {
                key: s.research_id,
                class: w(["kx-row", { open: v.value === s.research_id }])
              }, [
                n("button", {
                  class: "kx-row-head",
                  onClick: (a) => X(s.research_id)
                }, [
                  u(o(d), {
                    icon: O(s.status),
                    class: w(["kx-row-ico", s.status, (s.status === "running" || s.status === "pending") && "spin"]),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"]),
                  n("div", Pe, [
                    n("div", {
                      class: "kx-name",
                      title: s.title
                    }, l(s.title || "Untitled research"), 9, Me),
                    n("div", Ue, [
                      s.status === "complete" ? (i(), r(b, { key: 0 }, [
                        _("Complete")
                      ], 64)) : s.status === "failed" ? (i(), r(b, { key: 1 }, [
                        _("Failed" + l(s.latest_step ? ": " + s.latest_step : ""), 1)
                      ], 64)) : (i(), r(b, { key: 2 }, [
                        _(l(s.latest_step || "Researching…"), 1)
                      ], 64))
                    ])
                  ]),
                  u(o(d), {
                    icon: v.value === s.research_id ? "tabler:chevron-up" : "tabler:chevron-down",
                    class: "kx-chev",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ], 8, Be),
                v.value === s.research_id ? (i(), r("div", Ve, [
                  n("div", qe, [
                    n("div", Le, [
                      n("span", {
                        class: w(["kx-status-pill", s.status])
                      }, [
                        u(o(d), {
                          icon: O(s.status),
                          class: w((s.status === "running" || s.status === "pending") && "spin"),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        _(" " + l(ie(s.status)), 1)
                      ], 2),
                      F(s.updated_at || s.created_at) ? (i(), r("span", De, l(F(s.updated_at || s.created_at)), 1)) : x("", !0)
                    ]),
                    S(s).length ? (i(), r("div", Fe, [
                      (i(!0), r(b, null, A(S(s).slice(0, 6), (a) => (i(), r("a", {
                        key: a,
                        class: "kx-source-chip",
                        href: a,
                        target: "_blank",
                        rel: "noreferrer"
                      }, [
                        u(o(d), {
                          icon: "tabler:link",
                          "aria-hidden": "true"
                        }),
                        _(" " + l(ne(a)), 1)
                      ], 8, Oe))), 128)),
                      S(s).length > 6 ? (i(), r("span", We, "+" + l(S(s).length - 6), 1)) : x("", !0)
                    ])) : x("", !0)
                  ]),
                  n("div", Ye, [
                    n("section", je, [
                      n("div", Ke, [
                        u(o(d), {
                          icon: "tabler:timeline-event",
                          "aria-hidden": "true"
                        }),
                        t[7] || (t[7] = _(" Progress ", -1))
                      ]),
                      n("ol", $e, [
                        (i(!0), r(b, null, A(q(), (a) => (i(), r("li", {
                          key: a.seq,
                          class: w(["kx-timeline-row", o(N)(a)])
                        }, [
                          n("div", ze, [
                            u(o(d), {
                              icon: te(a),
                              "aria-hidden": "true"
                            }, null, 8, ["icon"])
                          ]),
                          n("div", Ge, [
                            n("div", Je, l(Z(a)), 1),
                            n("div", Qe, l(ee(a)), 1),
                            L(a).length ? (i(), r("ul", He, [
                              (i(!0), r(b, null, A(L(a), (ae, oe) => (i(), r("li", { key: oe }, l(ae), 1))), 128))
                            ])) : x("", !0),
                            a.body && a.body.eta ? (i(), r("div", Xe, "Next: " + l(a.body.eta), 1)) : x("", !0)
                          ])
                        ], 2))), 128)),
                        s.status === "running" || s.status === "pending" ? (i(), r("li", Ze, [
                          n("div", et, [
                            u(o(d), {
                              icon: "tabler:loader-2",
                              class: "spin",
                              "aria-hidden": "true"
                            })
                          ]),
                          n("div", tt, [
                            n("div", st, l(q().length ? "Agent working" : "Waiting for first update"), 1),
                            n("div", nt, l(s.latest_step || "The run is active. Progress appears here as the agent reports back."), 1)
                          ])
                        ])) : x("", !0)
                      ])
                    ]),
                    n("section", it, [
                      n("div", rt, [
                        u(o(d), {
                          icon: "tabler:file-analytics",
                          "aria-hidden": "true"
                        }),
                        t[8] || (t[8] = _(" Report ", -1))
                      ]),
                      D(s) ? (i(), K(k, {
                        key: 0,
                        class: "kx-result",
                        source: D(s)
                      }, null, 8, ["source"])) : (i(), r("div", at, [
                        u(o(d), {
                          icon: "tabler:hourglass",
                          "aria-hidden": "true"
                        }),
                        n("span", null, l(o(me)(s.status)), 1)
                      ]))
                    ])
                  ])
                ])) : x("", !0)
              ], 2))), 128))
            ])
          ])) : (i(), r("div", ot, [
            n("div", lt, [
              u(o(d), {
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
}), kt = {
  rootComponent: ut
};
export {
  kt as mountConfig
};
//# sourceMappingURL=lazy-mount-CcQIuobx.js.map
