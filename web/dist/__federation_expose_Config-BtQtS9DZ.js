import { j as t, A as n, __tla as __tla_0 } from "./App-Bc81F-99.js";
let f, i;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  let o, s;
  o = () => t.jsxs("svg", {
    width: "100%",
    height: "100%",
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      t.jsx("rect", {
        width: "64",
        height: "64",
        rx: "14",
        fill: "#1b4cff"
      }),
      t.jsx("path", {
        d: "M18 42V28h8v14h-8Zm10 0V18h8v24h-8Zm10 0V24h8v18h-8Z",
        fill: "#fff"
      })
    ]
  });
  s = o;
  i = "/npwd_stats";
  f = () => ({
    id: "npwd_stats",
    nameLocale: "Stats",
    color: "#fff",
    backgroundColor: "#1b4cff",
    path: i,
    icon: o,
    app: n,
    notificationIcon: s
  });
});
export {
  __tla,
  f as default,
  i as path
};
