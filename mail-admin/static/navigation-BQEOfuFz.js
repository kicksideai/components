import { api as n, on as C } from "@wippy-fe/proxy";
import { reactive as q, onBeforeUnmount as H, defineComponent as S, openBlock as b, createElementBlock as M, createElementVNode as _, toDisplayString as k, renderSlot as U, createCommentVNode as K, useModel as Y, createBlock as V, unref as h, withCtx as g, createVNode as v, createTextVNode as G, mergeModels as O } from "vue";
import J from "primevue/accordion";
import z from "primevue/accordioncontent";
import W from "primevue/accordionheader";
import Q from "primevue/accordionpanel";
function ye() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
class c extends Error {
  kind;
  details;
  retryable;
  status;
  constructor(t, a, s) {
    super(t.message ?? t.error ?? `${a} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = s;
  }
}
function p(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function F(e, t, a) {
  const s = p(e) ? e : {};
  return new c({
    message: typeof s.message == "string" ? s.message : void 0,
    error: typeof s.error == "string" ? s.error : void 0,
    kind: typeof s.kind == "string" ? s.kind : void 0,
    details: p(s.details) ? s.details : void 0,
    retryable: typeof s.retryable == "boolean" ? s.retryable : void 0
  }, t, a);
}
function X(e, t) {
  if (e instanceof c) return e;
  if (p(e) && p(e.response) && p(e.response.data)) {
    const { data: a, status: s } = e.response;
    return F(a, t, typeof s == "number" ? s : void 0);
  }
  return e instanceof Error ? e : new c({ kind: "UNAVAILABLE" }, t);
}
async function i(e, t) {
  let a;
  try {
    a = (await e()).data;
  } catch (s) {
    throw X(s, t);
  }
  if (a?.success === !0 && a.data !== void 0) return a.data;
  throw a?.success === !1 ? F(a, t) : new c({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const $ = q({});
async function T(e) {
  const t = [...new Set(e.flatMap((a) => a.origin?.kind === "agent" ? [a.origin.id] : []))];
  if (t.length)
    try {
      const { data: a } = await n.get("/api/v1/agents/by-name", { params: { agents: t.join(",") } });
      for (const s of t) {
        const r = a?.agents?.[s];
        r ? $[s] = r : delete $[s];
      }
    } catch (a) {
      console.warn("Mail could not read agent names", a);
    }
}
const o = "/api/v1/mail", u = (e) => `${o}/library/${e.kind}/${encodeURIComponent(e.name)}`;
function y(e) {
  const t = {};
  for (const [a, s] of Object.entries(e)) s !== void 0 && s !== "" && (t[a] = String(s));
  return t;
}
function w(e) {
  const { kind: t, name: a, title: s, description: r, html: l, text: d, base: L, subject: P, schema: A, samples: D } = e;
  return t === "message" ? { kind: t, name: a, title: s, description: r, html: l, text: d, base: L, subject: P, schema: A, samples: D } : { kind: t, name: a, title: s, description: r, html: l, text: d, schema: A, samples: D };
}
const Z = (e) => e.kind === "message" ? e.name : "notice";
async function f(e, t) {
  const a = await i(
    () => n.post(`${o}/library/preview`, { message: Z(e), ...t }),
    "Review changes"
  ), s = a.errors?.[0];
  if (s)
    throw new c({ kind: "INVALID", message: s.message, details: {
      ...s,
      errors: a.errors,
      dependent_messages: a.dependent_messages
    } }, "Review changes");
  if (!a.preview_id) throw new c({ message: "Mail did not return a preview ID." }, "Review changes");
  return a.preview_id;
}
async function m(e, t) {
  let a = () => {
  };
  const s = C("mail.library", () => a());
  try {
    const r = await t();
    if ("kind" in r) return r;
    for (; ; ) {
      const l = new Promise((d) => {
        a = d;
      });
      try {
        const d = await te.get(e);
        if ((d.seq ?? 0) >= r.seq) return d;
      } catch (d) {
        if (!se(d)) throw d;
      }
      await l;
    }
  } finally {
    s();
  }
}
async function x(e, t) {
  const a = { ...e, note: t ?? ("note" in e ? e.note : void 0) }, s = await f(e, { create: a }), r = crypto.randomUUID();
  return m(e, () => i(
    () => n.post(`${o}/library`, { ...a, preview_id: s, command_id: r }),
    "Create resource"
  ));
}
function ee(e = {}) {
  const { names: t, ...a } = e;
  return i(
    () => n.get(`${o}/library`, { params: y({ limit: 100, ...a, names: t?.join(",") }) }),
    "Mail library"
  );
}
const te = {
  page: ee,
  get: async (e) => {
    const t = await i(() => n.get(u(e)), "Mail resource");
    return T(t.used_by?.recent_senders ?? []), t;
  },
  history: (e, t) => i(
    () => n.get(`${u(e)}/history`, { params: y({ cursor: t }) }),
    "Resource history"
  ),
  revision: (e, t) => i(
    () => n.get(`${u(e)}/history`, { params: y({ seq: t }) }),
    "Resource version"
  ),
  copy: (e) => x(e),
  create: (e, t) => x(w(e), t),
  async update(e, t, a) {
    const s = { ...w(e), expected_revision: t, note: a }, r = await f(e, { resources: [s] }), l = crypto.randomUUID();
    return m(e, () => i(
      () => n.put(u(e), { ...s, preview_id: r, command_id: l }),
      "Save resource"
    ));
  },
  async reset(e, t) {
    const a = { expected_revision: t }, s = e.kind === "asset" ? void 0 : await f(e, { reset: { ...e, ...a } }), r = crypto.randomUUID();
    return m(e, () => i(
      () => n.post(`${u(e)}/reset`, { ...a, preview_id: s, command_id: r }),
      "Reset resource"
    ));
  },
  async restore(e, t, a, s) {
    const r = { seq: t, expected_revision: a, note: s }, l = e.kind === "asset" ? void 0 : await f(e, { restore: { ...e, ...r } }), d = crypto.randomUUID();
    return m(e, () => i(
      () => n.post(`${u(e)}/restore`, { ...r, preview_id: l, command_id: d }),
      "Restore revision"
    ));
  },
  remove: (e, t) => {
    const a = crypto.randomUUID();
    return i(
      () => n.delete(u(e), { data: { expected_revision: t, command_id: a } }),
      "Delete resource"
    );
  },
  preview: (e, t) => i(() => n.post(`${o}/library/preview`, t.length ? { message: e, resources: t.map(w) } : { message: e }), "Preview"),
  sendTest: (e) => i(() => n.post(`${o}/library/send-test`, { message: e }), "Send test"),
  async addAsset(e) {
    const t = { kind: "asset", name: e.name }, a = crypto.randomUUID();
    return m(t, () => i(
      () => n.post(`${o}/library`, { kind: t.kind, ...e, command_id: a }),
      "Add image"
    ));
  },
  async replaceAsset(e, t) {
    const a = { kind: "asset", name: e.name }, s = crypto.randomUUID();
    return m(a, () => i(
      () => n.put(u(a), { ...e, expected_revision: t, command_id: s }),
      "Replace image"
    ));
  }
}, _e = {
  // The platform upload flow: the file becomes the caller's upload, which Mail adopts as an asset once the platform
  // reports it completed.
  async add(e) {
    const t = new FormData();
    return t.append("file", e), t.append("metadata", JSON.stringify({ filename: e.name })), i(async () => {
      const s = (await n.post("/api/v1/uploads", t, { headers: { "Content-Type": "multipart/form-data" } })).data;
      return { data: s?.success && s.uuid ? { success: !0, data: { uuid: s.uuid } } : { success: !1, error: s?.error } };
    }, "Upload").then((a) => a.uuid);
  },
  // The upload's processing status and the component whose public meta changes at each upload milestone.
  async state(e) {
    return i(async () => {
      const a = (await n.get(`/api/v1/uploads/${encodeURIComponent(e)}`)).data;
      return a?.success && a.upload && a.component_id ? { data: { success: !0, data: { component_id: a.component_id, status: String(a.upload.status ?? ""), error: a.upload.error } } } : { data: { success: !1, error: a?.error } };
    }, "Upload");
  }
}, ve = {
  capabilities: () => i(() => n.get(`${o}/capabilities`), "Mail access")
}, we = {
  list: () => i(() => n.get(`${o}/library-sharing`), "Library sharing"),
  share: (e) => i(() => n.put(`${o}/library-sharing`, e), "Share library"),
  revoke: (e) => i(() => n.delete(`${o}/library-sharing`, { data: e }), "Remove access")
}, be = {
  resolve: (e) => i(async () => {
    const a = (await n.post("/api/v1/principals/resolve", { refs: e })).data;
    return { data: a?.success && Array.isArray(a.principals) ? { success: !0, data: a.principals } : { success: !1, error: a?.error } };
  }, "Names")
}, ke = {
  list: async (e) => {
    const t = await i(() => n.get(`${o}/activity`, { params: y({ limit: 50, ...e }) }), "Mail activity");
    return T(t.items), t;
  },
  get: async (e) => {
    const t = await i(() => n.get(`${o}/activity/${encodeURIComponent(e)}`), "Mail message");
    return T([t]), t;
  },
  resend: (e) => i(() => n.post(`${o}/activity/${encodeURIComponent(e)}/resend`, {}), "Send again")
}, $e = {
  status: () => i(() => n.get(`${o}/delivery`), "Delivery status"),
  sendTest: () => i(() => n.post(`${o}/delivery/send-test`, {}), "Send test email")
};
function ae(e) {
  if (!(e instanceof c)) return;
  const t = e.details?.code;
  return typeof t == "string" ? t : void 0;
}
function Te(e) {
  return e instanceof c && (e.status === 403 || e.kind === "PERMISSION_DENIED");
}
function se(e) {
  return e instanceof c && (e.status === 404 || e.kind === "NOT_FOUND");
}
const Ae = { message: "Message", base: "Base template", part: "Part", asset: "Image" }, De = { message: "Messages", base: "Base templates", part: "Parts", asset: "Images" }, Me = { message: "tabler:mail", base: "tabler:layout", part: "tabler:puzzle", asset: "tabler:photo" }, xe = {
  created: "Created",
  edited: "Edited",
  base_changed: "Base template changed",
  reset: "Reset to the original",
  restored: "Restored",
  archived: "Archived",
  deleted: "Deleted"
};
function Ie(e) {
  return e.action !== "archived" && e.action !== "deleted";
}
function Re(e, t) {
  return e?.label ?? t ?? "";
}
function I(e) {
  return e === void 0 ? "" : e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
const Ce = { queued: "Pending", sent: "Sent", failed: "Failed" }, Se = { queued: "secondary", sent: "success", failed: "danger" }, ne = {
  workflow: "Workflow",
  agent: "Agent",
  automation: "Automation",
  test: "Test send",
  resend: "Sent again"
};
function Ue(e) {
  if (!e) return "";
  const t = ne[e.kind];
  if (!t) return e.label;
  if (e.kind === "test" || e.kind === "resend") return t;
  const a = e.kind === "agent" && $[e.id] || e.label;
  return a && a !== t ? `${t} · ${a}` : t;
}
const B = 1440 * 60 * 1e3, E = new Intl.DateTimeFormat(void 0, { month: "short", day: "numeric" }), N = new Intl.DateTimeFormat(void 0, { month: "short", day: "numeric", year: "numeric" }), ie = new Intl.DateTimeFormat(void 0, { hour: "2-digit", minute: "2-digit" }), re = new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" });
function j(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t.getTime();
}
function oe(e, t = Date.now()) {
  if (!e) return "—";
  const a = j(t);
  return e >= a ? "Today" : e >= a - B ? "Yesterday" : new Date(e).getFullYear() === new Date(t).getFullYear() ? E.format(e) : N.format(e);
}
function Fe(e, t = Date.now()) {
  const a = oe(e, t);
  return a === "Today" || a === "Yesterday" ? a.toLowerCase() : "on " + a;
}
function Be(e, t = Date.now()) {
  const a = j(t);
  return e >= a ? ie.format(e) : e >= a - B ? "Yesterday" : new Date(e).getFullYear() === new Date(t).getFullYear() ? E.format(e) : N.format(e);
}
function Ee(e) {
  return e ? re.format(e) : "—";
}
function Ne(e) {
  return e.length ? e.length === 1 ? `To ${e[0]}` : `To ${e[0]} +${e.length - 1}` : "";
}
function je(e, t, a = t + "s") {
  return `${e} ${e === 1 ? t : a}`;
}
const R = {
  mail_revision_conflict: "Someone saved this resource while you were looking at it. The latest version is shown now; review it and try again.",
  mail_resource_not_found: "This resource no longer exists.",
  mail_revision_not_found: "That version is no longer in History.",
  mail_resource_is_shipped: "An included resource cannot be deleted. Reset it to the original instead.",
  mail_resource_not_customized: "This resource already matches the original.",
  mail_library_denied: "Ask an administrator to grant you access to the mail library.",
  mail_delivery_denied: "Ask an administrator to grant you access to mail delivery.",
  mail_send_denied: "Ask an administrator to grant you permission to send mail.",
  mail_library_sharing_denied: "Ask an administrator to grant you permission to share the mail library.",
  mail_library_service_grant: "Mail keeps this access for its own services, so it cannot be changed here.",
  mail_library_unknown_subject: "This person or role is no longer in the directory. Choose someone from the list.",
  mail_library_read_denied: "The mail templates are not shared with you. Ask an administrator to share them with you.",
  mail_library_write_denied: "The mail templates are shared with you to view only. Ask an administrator to let you edit them.",
  mail_content_unavailable: "This message can no longer be sent again because its content was not kept.",
  mail_projection_failed: "Email could not switch to this version, so nothing was saved. Try again in a moment.",
  duplicate_template_name: "Two installed modules include a resource with this name. Ask an administrator to remove one of them.",
  mail_resource_collision: "An installed module now includes a resource with this name. Rename yours to keep both.",
  invalid_mail_asset: "Use a PNG, JPEG or GIF image of 1 MB or less.",
  mail_resource_in_use: "Messages still use this resource. Remove it from them first.",
  invalid_config: "Mail delivery is not set up yet. Ask an administrator to set it up.",
  from_name_invalid: "The sender name in the delivery settings cannot be used in email. Correct it in Settings → Mail.",
  invalid_request: "This is more than Mail accepts in one go. Shorten what you entered and try again.",
  invalid_mail_filter: "Mail could not use this search or filter. Clear the search and try again.",
  invalid_mail_resource: "Check the required fields. A reference takes up to 128 characters and a title up to 4,096.",
  mail_resource_too_large: "The HTML, plain text, and description can total up to 512 KiB.",
  invalid_revision_note: "Keep the note for History under 4,096 characters.",
  invalid_mail_resources: "Mail could not read this draft. Reload the page and try again.",
  invalid_mail_draft: "Mail could not read this draft. Reload the page and try again.",
  invalid_mail_revision: "That version is not in History any more. Reload History and try again.",
  invalid_template_vars: "The sample values are larger than Mail accepts. Keep them under 64 KB.",
  html_too_large: "The email’s HTML is larger than Mail can send. Keep it under 256 KB.",
  text_too_large: "The email’s plain text is larger than Mail can send. Keep it under 256 KB.",
  invalid_subject: "The subject has a line break or a character email cannot carry. Remove it and try again.",
  invalid_content_id: "An attachment shown inside the email is not attached as an inline image.",
  attachment_empty: "An attachment is empty. Attach the file again.",
  incomplete_attachment: "An attachment changed while the message was being sent. Send it again.",
  message_too_large: "The message with its attachments is larger than the delivery service accepts.",
  upload_still_processing: "The image is still being processed. Mail adds it as soon as it is ready."
};
function Le(e, t, a = "in Settings → Mail") {
  switch (e) {
    case "credentials_invalid":
      return { lead: `${t} refused the credentials.`, next: `Check the API key ${a}, save, and send again.` };
    case "authorization_refused":
      return { lead: `${t} refused to send for this account.`, next: `Check the API key’s sending permission and the account’s credits with ${t}.` };
    case "sender_or_recipient_not_allowed":
      return { lead: `${t} did not accept the sender or a recipient.`, next: `Verify the From address’s domain with ${t}, or check its restrictions on recipients.` };
    case "request_rejected":
      return { lead: `${t} rejected the request.`, next: `Check the API key and the From address ${a}.` };
    case "quota_exhausted":
      return { lead: `${t} reports the sending quota is used up.`, next: `Sending resumes when the quota renews, or after the plan changes with ${t}.` };
    case "rate_limited":
      return { lead: `${t} is limiting how fast mail is sent.`, next: "Mail tries again on its own." };
    case "message_rejected":
      return { lead: `${t} rejected the message itself.`, next: "Check the recipients, the subject and the attachments." };
    case "invalid_config":
    case "settings_read_failed":
    case "provider_endpoint_invalid":
    case "driver_not_admitted":
    case "invalid_transport_status":
      return { lead: "The delivery settings are not complete.", next: `Check the settings ${a}, save, and send again.` };
    case "from_name_invalid":
      return { lead: "The sender name cannot be used in email.", next: `Correct the From name ${a}.` };
    default:
      return;
  }
}
function Pe(e, t) {
  if (!(e instanceof c) || e.status === void 0) return `${t} Check your connection and try again.`;
  const a = ae(e);
  return a && R[a] ? R[a] : e.status >= 500 ? `${t} Try again in a moment.` : e.message || t;
}
function qe(e) {
  return e.code === "gmail_html_clipping" && e.bytes && e.threshold_bytes ? `Gmail may clip this email: its HTML is ${I(e.bytes)}, above Gmail’s ${I(e.threshold_bytes)}. Readers then see only the start until they open the rest.` : e.message;
}
function He(e) {
  return e.trim().toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
}
const Ke = "Use lower-case letters, digits, hyphens and underscores, starting with a letter or digit.";
function Ye(e, t) {
  const a = C(e, t);
  H(a);
}
const de = { class: "system-section-head" }, ce = { class: "system-section-head-text" }, le = {
  key: 0,
  class: "kx-head-actions"
}, Ve = /* @__PURE__ */ S({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(e) {
    return (t, a) => (b(), M("header", de, [
      _("div", ce, [
        _("h1", null, k(e.title), 1),
        _("p", null, k(e.description), 1)
      ]),
      t.$slots.actions ? (b(), M("div", le, [
        U(t.$slots, "actions")
      ])) : K("", !0)
    ]));
  }
}), Ge = /* @__PURE__ */ S({
  __name: "Disclosure",
  props: /* @__PURE__ */ O({
    label: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const t = Y(e, "open");
    return (a, s) => (b(), V(h(J), {
      class: "kx-disclosure",
      value: t.value ? "content" : void 0,
      "onUpdate:value": s[0] || (s[0] = (r) => t.value = r === "content")
    }, {
      default: g(() => [
        v(h(Q), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: g(() => [
            v(h(W), { class: "kx-disclosure-toggle" }, {
              default: g(() => [
                G(k(e.label), 1)
              ]),
              _: 1
            }),
            v(h(z), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: g(() => [
                U(a.$slots, "default")
              ]),
              _: 3
            })
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["value"]));
  }
});
function Oe(e, t) {
  e?.dispatchEvent(new CustomEvent("navigate", { detail: { path: t }, bubbles: !0, composed: !0 }));
}
export {
  c as A,
  Ke as B,
  Le as C,
  Ce as D,
  Se as E,
  ke as F,
  Ne as G,
  Be as H,
  ve as I,
  $e as J,
  F as K,
  X as L,
  Ve as _,
  ye as a,
  I as b,
  je as c,
  Pe as d,
  ae as e,
  Re as f,
  De as g,
  Me as h,
  oe as i,
  Te as j,
  Ae as k,
  te as l,
  Ge as m,
  xe as n,
  Ee as o,
  be as p,
  Ie as q,
  Ue as r,
  we as s,
  Fe as t,
  Ye as u,
  se as v,
  qe as w,
  Oe as x,
  _e as y,
  He as z
};
