function i(t) {
  if (t.title) return t.title;
  const e = t.key.replace(/[._\-\s]+/g, " ").trim();
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function r(t) {
  return t.description && t.description !== i(t) ? t.description : "";
}
export {
  r as h,
  i as t
};
//# sourceMappingURL=setting-text-BvP_1zj-.js.map
