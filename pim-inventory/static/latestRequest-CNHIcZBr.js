function n() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
export {
  n as l
};
