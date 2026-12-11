import { ref as w, computed as R, defineComponent as z, useId as S, shallowRef as U, watch as I, openBlock as u, createBlock as W, unref as a, withCtx as N, createElementVNode as c, withModifiers as G, createVNode as g, isRef as M, createElementBlock as f, toDisplayString as k, createCommentVNode as y, createTextVNode as $ } from "vue";
import { Icon as j } from "@iconify/vue";
import { G as H, H as J, W as L, I as A, E as O } from "./kanban-page-NfXRBNtj.js";
import q from "primevue/button";
import Q from "primevue/dialog";
import E from "primevue/inputtext";
const F = /^[A-Z][A-Z0-9]{1,9}$/;
function X(m) {
  const t = m.normalize("NFKD").replace(/\p{M}/gu, "").toUpperCase().match(/[A-Z0-9]+/g) ?? [], l = t.find((e) => /^[A-Z]/.test(e));
  return [t.length > 1 ? t.map((e) => e[0]).join("") : void 0, l?.slice(0, 3)].map((e) => e?.replace(/^[0-9]+/, "").slice(0, 10)).find((e) => !!e && F.test(e));
}
function Y(m) {
  const t = w(""), l = R(() => t.value.trim() ? void 0 : X(m())), i = R(() => !t.value.trim() || F.test(t.value.trim()));
  return {
    prefix: t,
    suggestion: l,
    valid: i,
    accept() {
      l.value && (t.value = l.value);
    }
  };
}
class ee {
  constructor(t, l) {
    this.create = t, this.key = l;
  }
  readiness = { enabled: !1 };
  request;
  get awaitingConfirmation() {
    return this.request !== void 0;
  }
  configure(t) {
    const l = t.packs.find((e) => e.id === H), i = t.can_create_board ? l ? l.problem || l.plugins?.some((e) => !e.installed || e.problem) ? "The Kanban pack is waiting for its Work plugins." : void 0 : "The Kanban pack is unavailable." : "Creating a board requires Work administration.";
    return this.readiness = { pack: l, enabled: i === void 0, message: i }, this.readiness;
  }
  async submit(t, l) {
    const { pack: i, enabled: e } = this.readiness, n = this.request ?? (e && i && t.trim() ? J(t, l, i.version, this.key()) : void 0);
    if (n) {
      this.request = n;
      try {
        const s = await this.create(n);
        return this.request = void 0, s;
      } catch (s) {
        throw s instanceof L && !s.retryable && (this.request = void 0), s;
      }
    }
  }
}
const ae = { class: "kanban-modal-heading" }, te = { class: "kx-modal-head-icon" }, le = { class: "kx-modal-head-text" }, ie = ["id"], se = ["id"], oe = { class: "kanban-board-field" }, re = ["for"], ne = { class: "kanban-board-field" }, de = ["for"], ue = ["id"], ce = ["id"], ve = {
  key: 0,
  role: "status"
}, be = { key: 1 }, fe = {
  key: 2,
  role: "status"
}, me = {
  key: 3,
  role: "alert"
}, pe = {
  key: 4,
  role: "alert"
}, ke = { key: 0 }, Ce = /* @__PURE__ */ z({
  __name: "NewBoardDialog",
  props: {
    visible: { type: Boolean },
    work: {}
  },
  emits: ["update:visible", "created"],
  setup(m, { emit: t }) {
    const l = m, i = t, e = S(), n = w(""), { prefix: s, suggestion: K, valid: _, accept: T } = Y(() => n.value), B = w(!1), d = w(!1), p = w(!1), v = U(), C = U(), b = U(), P = O(), V = new ee(l.work.createBoard, () => crypto.randomUUID()), x = R(() => b.value?.code === "key_prefix_taken");
    async function D() {
      const r = P();
      B.value = !0, v.value = void 0, C.value = void 0;
      try {
        const o = await l.work.packs();
        r() && (v.value = V.configure(o));
      } catch (o) {
        r() && (C.value = A(o));
      } finally {
        r() && (B.value = !1);
      }
    }
    I(s, () => {
      x.value && (b.value = void 0);
    }), I(() => l.visible, (r) => {
      r ? D() : P();
    }, { immediate: !0 });
    async function Z() {
      if (!(d.value || !p.value && (!v.value?.enabled || !_.value))) {
        d.value = !0, b.value = void 0;
        try {
          const r = await V.submit(n.value, s.value);
          if (!r) return;
          n.value = "", s.value = "", i("update:visible", !1), i("created", r.board_id);
        } catch (r) {
          b.value = A(r);
        } finally {
          p.value = V.awaitingConfirmation, d.value = !1;
        }
      }
    }
    return (r, o) => (u(), W(a(Q), {
      visible: m.visible,
      modal: "",
      "append-to": "self",
      draggable: !1,
      closable: !d.value,
      "close-on-escape": !d.value,
      "aria-labelledby": a(e) + "-heading",
      class: "kanban-new-board",
      "onUpdate:visible": o[3] || (o[3] = (h) => i("update:visible", h))
    }, {
      header: N(() => [
        c("div", ae, [
          c("span", te, [
            g(a(j), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          c("span", le, [
            c("span", {
              id: a(e) + "-heading",
              class: "kx-modal-head-title"
            }, "New board", 8, ie)
          ])
        ])
      ]),
      footer: N(() => [
        g(a(q), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: d.value,
          onClick: o[2] || (o[2] = (h) => i("update:visible", !1))
        }, null, 8, ["disabled"]),
        g(a(q), {
          type: "submit",
          form: a(e) + "-form",
          label: p.value ? "Retry creation" : "Create board",
          loading: d.value,
          disabled: !p.value && (!n.value.trim() || !a(_) || !v.value?.enabled)
        }, null, 8, ["form", "label", "loading", "disabled"])
      ]),
      default: N(() => [
        c("form", {
          id: a(e) + "-form",
          class: "kanban-board-form",
          onSubmit: G(Z, ["prevent"])
        }, [
          c("div", oe, [
            c("label", {
              for: a(e) + "-name"
            }, "Board name", 8, re),
            g(a(E), {
              id: a(e) + "-name",
              modelValue: n.value,
              "onUpdate:modelValue": o[0] || (o[0] = (h) => n.value = h),
              required: "",
              maxlength: "255",
              autofocus: "",
              disabled: d.value || p.value
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          c("div", ne, [
            c("label", {
              for: a(e) + "-prefix"
            }, "Key prefix (optional)", 8, de),
            g(a(E), {
              id: a(e) + "-prefix",
              modelValue: a(s),
              "onUpdate:modelValue": o[1] || (o[1] = (h) => M(s) ? s.value = h : null),
              placeholder: "Generated by Work",
              maxlength: "10",
              invalid: !a(_) || x.value,
              "aria-describedby": !a(_) || x.value ? a(e) + "-prefix-error" : void 0,
              disabled: d.value || p.value
            }, null, 8, ["id", "modelValue", "invalid", "aria-describedby", "disabled"]),
            a(_) ? x.value ? (u(), f("small", {
              key: 1,
              id: a(e) + "-prefix-error",
              role: "alert"
            }, k(b.value?.message), 9, ce)) : a(K) ? (u(), W(a(q), {
              key: 2,
              type: "button",
              size: "small",
              text: "",
              class: "kanban-board-suggestion",
              label: "Use " + a(K),
              disabled: d.value || p.value,
              onClick: a(T)
            }, null, 8, ["label", "disabled", "onClick"])) : y("", !0) : (u(), f("small", {
              key: 0,
              id: a(e) + "-prefix-error"
            }, " Use 2–10 uppercase letters or digits, starting with a letter. ", 8, ue))
          ]),
          B.value ? (u(), f("p", ve, "Checking the Kanban pack…")) : v.value?.pack ? (u(), f("p", be, k(v.value.pack.title) + " · " + k(v.value.pack.version), 1)) : y("", !0),
          v.value?.message ? (u(), f("p", fe, k(v.value.message), 1)) : y("", !0),
          C.value ? (u(), f("div", me, [
            $(k(C.value.message) + " ", 1),
            g(a(q), {
              type: "button",
              size: "small",
              text: "",
              label: "Retry",
              onClick: D
            })
          ])) : y("", !0),
          b.value && !x.value ? (u(), f("div", pe, [
            c("p", null, k(b.value.message), 1),
            b.value.code ? (u(), f("small", ke, k(b.value.code), 1)) : y("", !0)
          ])) : y("", !0)
        ], 40, se)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-labelledby"]));
  }
});
export {
  Ce as default
};
