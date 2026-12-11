import { defineComponent as E, useId as F, ref as x, computed as I, shallowRef as V, watch as T, openBlock as v, createBlock as Z, unref as a, withCtx as N, createElementVNode as n, withModifiers as z, createVNode as h, createElementBlock as m, createCommentVNode as k, toDisplayString as g, createTextVNode as G } from "vue";
import { Icon as M } from "@iconify/vue";
import { G as S, H as $, W as j, I as K, E as H } from "./kanban-page-CqLFArSa.js";
import U from "primevue/button";
import J from "primevue/dialog";
import R from "primevue/inputtext";
const W = /^[A-Z][A-Z0-9]{1,9}$/;
function L(y) {
  const i = y.normalize("NFKD").replace(/\p{M}/gu, "").toUpperCase().match(/[A-Z0-9]+/g) ?? [], t = i.find((e) => /^[A-Z]/.test(e));
  return [i.length > 1 ? i.map((e) => e[0]).join("") : void 0, t?.slice(0, 3)].map((e) => e?.replace(/^[0-9]+/, "").slice(0, 10)).find((e) => !!e && W.test(e));
}
class O {
  constructor(i, t) {
    this.create = i, this.key = t;
  }
  readiness = { enabled: !1 };
  request;
  get awaitingConfirmation() {
    return this.request !== void 0;
  }
  configure(i) {
    const t = i.packs.find((e) => e.id === S), o = i.can_create_board ? t ? t.problem || t.plugins?.some((e) => !e.installed || e.problem) ? "The Kanban pack is waiting for its Work plugins." : void 0 : "The Kanban pack is unavailable." : "Creating a board requires Work administration.";
    return this.readiness = { pack: t, enabled: o === void 0, message: o }, this.readiness;
  }
  async submit(i, t) {
    const { pack: o, enabled: e } = this.readiness, r = this.request ?? (e && o && i.trim() ? $(i, t, o.version, this.key()) : void 0);
    if (r) {
      this.request = r;
      try {
        const d = await this.create(r);
        return this.request = void 0, d;
      } catch (d) {
        throw d instanceof j && !d.retryable && (this.request = void 0), d;
      }
    }
  }
}
const Q = { class: "kanban-modal-heading" }, X = { class: "kx-modal-head-icon" }, Y = { class: "kx-modal-head-text" }, ee = ["id"], ae = ["id"], te = { class: "kanban-board-field" }, ie = ["for"], se = { class: "kanban-board-field" }, le = ["for"], oe = ["id"], re = {
  key: 0,
  role: "status"
}, ne = { key: 1 }, de = {
  key: 2,
  role: "status"
}, ue = {
  key: 3,
  role: "alert"
}, ce = {
  key: 4,
  role: "alert"
}, ve = { key: 0 }, ge = /* @__PURE__ */ E({
  __name: "NewBoardDialog",
  props: {
    visible: { type: Boolean },
    work: {}
  },
  emits: ["update:visible", "created"],
  setup(y, { emit: i }) {
    const t = y, o = i, e = F(), r = x(""), d = x(), _ = I({
      get: () => d.value ?? L(r.value) ?? "",
      set: (s) => {
        d.value = s;
      }
    }), q = x(!1), u = x(!1), b = x(!1), c = V(), C = V(), f = V(), P = H(), B = new O(t.work.createBoard, () => crypto.randomUUID()), w = I(() => !_.value.trim() || W.test(_.value.trim()));
    async function D() {
      const s = P();
      q.value = !0, c.value = void 0, C.value = void 0;
      try {
        const l = await t.work.packs();
        s() && (c.value = B.configure(l));
      } catch (l) {
        s() && (C.value = K(l));
      } finally {
        s() && (q.value = !1);
      }
    }
    T(() => t.visible, (s) => {
      s ? D() : P();
    }, { immediate: !0 });
    async function A() {
      if (!(u.value || !b.value && (!c.value?.enabled || !w.value))) {
        u.value = !0, f.value = void 0;
        try {
          const s = await B.submit(r.value, _.value);
          if (!s) return;
          r.value = "", d.value = void 0, o("update:visible", !1), o("created", s.board_id);
        } catch (s) {
          f.value = K(s);
        } finally {
          b.value = B.awaitingConfirmation, u.value = !1;
        }
      }
    }
    return (s, l) => (v(), Z(a(J), {
      visible: y.visible,
      modal: "",
      "append-to": "self",
      draggable: !1,
      closable: !u.value,
      "close-on-escape": !u.value,
      "aria-labelledby": a(e) + "-heading",
      class: "kanban-new-board",
      "onUpdate:visible": l[3] || (l[3] = (p) => o("update:visible", p))
    }, {
      header: N(() => [
        n("div", Q, [
          n("span", X, [
            h(a(M), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          n("span", Y, [
            n("span", {
              id: a(e) + "-heading",
              class: "kx-modal-head-title"
            }, "New board", 8, ee)
          ])
        ])
      ]),
      footer: N(() => [
        h(a(U), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: u.value,
          onClick: l[2] || (l[2] = (p) => o("update:visible", !1))
        }, null, 8, ["disabled"]),
        h(a(U), {
          type: "submit",
          form: a(e) + "-form",
          label: b.value ? "Retry creation" : "Create board",
          loading: u.value,
          disabled: !b.value && (!r.value.trim() || !w.value || !c.value?.enabled)
        }, null, 8, ["form", "label", "loading", "disabled"])
      ]),
      default: N(() => [
        n("form", {
          id: a(e) + "-form",
          class: "kanban-board-form",
          onSubmit: z(A, ["prevent"])
        }, [
          n("div", te, [
            n("label", {
              for: a(e) + "-name"
            }, "Board name", 8, ie),
            h(a(R), {
              id: a(e) + "-name",
              modelValue: r.value,
              "onUpdate:modelValue": l[0] || (l[0] = (p) => r.value = p),
              required: "",
              maxlength: "255",
              autofocus: "",
              disabled: u.value || b.value
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          n("div", se, [
            n("label", {
              for: a(e) + "-prefix"
            }, "Key prefix (optional)", 8, le),
            h(a(R), {
              id: a(e) + "-prefix",
              modelValue: _.value,
              "onUpdate:modelValue": l[1] || (l[1] = (p) => _.value = p),
              placeholder: "Generated by Work",
              maxlength: "10",
              invalid: !w.value,
              "aria-describedby": w.value ? void 0 : a(e) + "-prefix-error",
              disabled: u.value || b.value
            }, null, 8, ["id", "modelValue", "invalid", "aria-describedby", "disabled"]),
            w.value ? k("", !0) : (v(), m("small", {
              key: 0,
              id: a(e) + "-prefix-error"
            }, " Use 2–10 uppercase letters or digits, starting with a letter. ", 8, oe))
          ]),
          q.value ? (v(), m("p", re, "Checking the Kanban pack…")) : c.value?.pack ? (v(), m("p", ne, g(c.value.pack.title) + " · " + g(c.value.pack.version), 1)) : k("", !0),
          c.value?.message ? (v(), m("p", de, g(c.value.message), 1)) : k("", !0),
          C.value ? (v(), m("div", ue, [
            G(g(C.value.message) + " ", 1),
            h(a(U), {
              type: "button",
              size: "small",
              text: "",
              label: "Retry",
              onClick: D
            })
          ])) : k("", !0),
          f.value ? (v(), m("div", ce, [
            n("p", null, g(f.value.message), 1),
            f.value.code ? (v(), m("small", ve, g(f.value.code), 1)) : k("", !0)
          ])) : k("", !0)
        ], 40, ae)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-labelledby"]));
  }
});
export {
  ge as default
};
