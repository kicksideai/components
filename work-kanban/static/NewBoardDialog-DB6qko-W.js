import { ref as C, computed as R, defineComponent as j, useId as G, shallowRef as A, watch as S, openBlock as v, createBlock as W, unref as a, withCtx as D, createElementVNode as n, withModifiers as Q, createVNode as g, createElementBlock as f, Fragment as H, renderList as J, toDisplayString as _, createCommentVNode as y, isRef as O, createTextVNode as X } from "vue";
import { Icon as Z } from "@iconify/vue";
import { P as V, Q as Y, R as ee, W as ae, S as z, N as le } from "./kanban-page-DYGe1U1G.js";
import U from "primevue/button";
import te from "primevue/dialog";
import E from "primevue/inputtext";
import ie from "primevue/radiobutton";
const T = /^[A-Z][A-Z0-9]{1,9}$/;
function se(h) {
  const l = h.normalize("NFKD").replace(/\p{M}/gu, "").toUpperCase().match(/[A-Z0-9]+/g) ?? [], t = l.find((e) => /^[A-Z]/.test(e));
  return [l.length > 1 ? l.map((e) => e[0]).join("") : void 0, t?.slice(0, 3)].map((e) => e?.replace(/^[0-9]+/, "").slice(0, 10)).find((e) => !!e && T.test(e));
}
function oe(h) {
  const l = C(""), t = R(() => l.value.trim() ? void 0 : se(h())), u = R(() => !l.value.trim() || T.test(l.value.trim()));
  return {
    prefix: l,
    suggestion: t,
    valid: u,
    accept() {
      t.value && (l.value = t.value);
    }
  };
}
class ne {
  constructor(l, t) {
    this.create = l, this.key = t;
  }
  readiness = { kinds: [], enabled: !1 };
  request;
  get awaitingConfirmation() {
    return this.request !== void 0;
  }
  configure(l) {
    const t = l.packs.filter((e) => e.id === V || e.ui_app === Y).sort((e, o) => +(o.id === V) - +(e.id === V) || e.title.localeCompare(o.title)).map((e) => ({
      pack: e,
      ...e.problem || e.plugins?.some((o) => !o.installed || o.problem) ? { message: "This kind of board needs an add-on that is not installed or not ready." } : {}
    })), u = l.can_create_board ? t.length ? void 0 : "No kind of board is available. Install a board pack first." : "Creating a board requires Work administration.";
    return this.readiness = { kinds: t, enabled: u === void 0, message: u }, this.readiness;
  }
  async submit(l, t, u = V) {
    const { kinds: e, enabled: o } = this.readiness, b = e.find((d) => d.pack.id === u), x = this.request ?? (o && b && !b.message && l.trim() ? ee(l, t, b.pack, this.key()) : void 0);
    if (x) {
      this.request = x;
      try {
        const d = await this.create(x);
        return this.request = void 0, d;
      } catch (d) {
        throw d instanceof ae && !d.retryable && (this.request = void 0), d;
      }
    }
  }
}
const de = { class: "kanban-modal-heading" }, re = { class: "kx-modal-head-icon" }, ue = { class: "kx-modal-head-text" }, ce = ["id"], ve = ["id"], me = { class: "kanban-board-field" }, be = ["for"], fe = ["disabled"], pe = ["data-selected"], ke = { class: "kanban-board-kind-text" }, ge = { class: "kanban-board-field" }, he = ["for"], _e = ["id"], ye = ["id"], xe = {
  key: 1,
  role: "status"
}, we = {
  key: 2,
  role: "status"
}, Ce = {
  key: 3,
  role: "alert"
}, Ve = {
  key: 4,
  role: "alert"
}, qe = { key: 0 }, De = /* @__PURE__ */ j({
  __name: "NewBoardDialog",
  props: {
    visible: { type: Boolean },
    work: {}
  },
  emits: ["update:visible", "created"],
  setup(h, { emit: l }) {
    const t = h, u = l, e = G(), o = C(""), { prefix: b, suggestion: x, valid: d, accept: L } = oe(() => o.value), w = C(V), P = C(!1), c = C(!1), p = C(!1), m = A(), N = A(), k = A(), q = R(() => m.value?.kinds.find((r) => r.pack.id === w.value)), F = le(), I = new ne(t.work.createBoard, () => crypto.randomUUID()), B = R(() => k.value?.code === "key_prefix_taken");
    async function K() {
      const r = F();
      P.value = !0, m.value = void 0, N.value = void 0;
      try {
        const i = await t.work.packs();
        if (!r()) return;
        m.value = I.configure(i), q.value || (w.value = m.value.kinds[0]?.pack.id ?? V);
      } catch (i) {
        r() && (N.value = z(i));
      } finally {
        r() && (P.value = !1);
      }
    }
    S(b, () => {
      B.value && (k.value = void 0);
    }), S(() => t.visible, (r) => {
      r ? K() : F();
    }, { immediate: !0 });
    async function M() {
      if (!(c.value || !p.value && (!m.value?.enabled || !q.value || q.value.message || !d.value))) {
        c.value = !0, k.value = void 0;
        try {
          const r = await I.submit(o.value, b.value, w.value);
          if (!r) return;
          o.value = "", b.value = "", u("update:visible", !1), u("created", r.board_id);
        } catch (r) {
          k.value = z(r);
        } finally {
          p.value = I.awaitingConfirmation, c.value = !1;
        }
      }
    }
    return (r, i) => (v(), W(a(te), {
      visible: h.visible,
      modal: "",
      draggable: !1,
      closable: !c.value,
      "close-on-escape": !c.value,
      "aria-labelledby": a(e) + "-heading",
      class: "kanban-new-board",
      "onUpdate:visible": i[4] || (i[4] = (s) => u("update:visible", s))
    }, {
      header: D(() => [
        n("div", de, [
          n("span", re, [
            g(a(Z), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          n("span", ue, [
            n("span", {
              id: a(e) + "-heading",
              class: "kx-modal-head-title"
            }, "New board", 8, ce)
          ])
        ])
      ]),
      footer: D(() => [
        g(a(U), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: c.value,
          onClick: i[3] || (i[3] = (s) => u("update:visible", !1))
        }, null, 8, ["disabled"]),
        g(a(U), {
          type: "submit",
          form: a(e) + "-form",
          label: p.value ? "Retry creation" : "Create board",
          loading: c.value,
          disabled: !p.value && (!o.value.trim() || !a(d) || !m.value?.enabled || !q.value || !!q.value.message)
        }, null, 8, ["form", "label", "loading", "disabled"])
      ]),
      default: D(() => [
        n("form", {
          id: a(e) + "-form",
          class: "kanban-board-form",
          onSubmit: Q(M, ["prevent"])
        }, [
          n("div", me, [
            n("label", {
              for: a(e) + "-name"
            }, "Board name", 8, be),
            g(a(E), {
              id: a(e) + "-name",
              modelValue: o.value,
              "onUpdate:modelValue": i[0] || (i[0] = (s) => o.value = s),
              required: "",
              maxlength: "255",
              autofocus: "",
              disabled: c.value || p.value
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          m.value && m.value.kinds.length > 1 ? (v(), f("fieldset", {
            key: 0,
            class: "kanban-board-kinds",
            disabled: c.value || p.value
          }, [
            i[5] || (i[5] = n("legend", null, "Kind of board", -1)),
            (v(!0), f(H, null, J(m.value.kinds, (s) => (v(), f("label", {
              key: s.pack.id,
              class: "kanban-board-kind",
              "data-selected": s.pack.id === w.value || void 0
            }, [
              g(a(ie), {
                modelValue: w.value,
                "onUpdate:modelValue": i[1] || (i[1] = ($) => w.value = $),
                "input-id": a(e) + "-" + s.pack.id,
                name: a(e) + "-kind",
                value: s.pack.id,
                disabled: !!s.message || c.value || p.value
              }, null, 8, ["modelValue", "input-id", "name", "value", "disabled"]),
              g(a(Z), {
                icon: s.pack.icon ?? "tabler:layout-kanban",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              n("span", ke, [
                n("strong", null, _(s.pack.title), 1),
                n("small", null, _(s.message ?? s.pack.description), 1)
              ])
            ], 8, pe))), 128))
          ], 8, fe)) : y("", !0),
          n("div", ge, [
            n("label", {
              for: a(e) + "-prefix"
            }, "Key prefix (optional)", 8, he),
            g(a(E), {
              id: a(e) + "-prefix",
              modelValue: a(b),
              "onUpdate:modelValue": i[2] || (i[2] = (s) => O(b) ? b.value = s : null),
              placeholder: "Generated by Work",
              maxlength: "10",
              invalid: !a(d) || B.value,
              "aria-describedby": !a(d) || B.value ? a(e) + "-prefix-error" : void 0,
              disabled: c.value || p.value
            }, null, 8, ["id", "modelValue", "invalid", "aria-describedby", "disabled"]),
            a(d) ? B.value ? (v(), f("small", {
              key: 1,
              id: a(e) + "-prefix-error",
              role: "alert"
            }, _(k.value?.message), 9, ye)) : a(x) ? (v(), W(a(U), {
              key: 2,
              type: "button",
              size: "small",
              text: "",
              class: "kanban-board-suggestion",
              label: "Use " + a(x),
              disabled: c.value || p.value,
              onClick: a(L)
            }, null, 8, ["label", "disabled", "onClick"])) : y("", !0) : (v(), f("small", {
              key: 0,
              id: a(e) + "-prefix-error"
            }, " Use 2–10 uppercase letters or digits, starting with a letter. ", 8, _e))
          ]),
          P.value ? (v(), f("p", xe, "Loading the kinds of board…")) : y("", !0),
          m.value?.message ? (v(), f("p", we, _(m.value.message), 1)) : y("", !0),
          N.value ? (v(), f("div", Ce, [
            X(_(N.value.message) + " ", 1),
            g(a(U), {
              type: "button",
              size: "small",
              text: "",
              label: "Retry",
              onClick: K
            })
          ])) : y("", !0),
          k.value && !B.value ? (v(), f("div", Ve, [
            n("p", null, _(k.value.message), 1),
            k.value.code ? (v(), f("small", qe, _(k.value.code), 1)) : y("", !0)
          ])) : y("", !0)
        ], 40, ve)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-labelledby"]));
  }
});
export {
  De as default
};
