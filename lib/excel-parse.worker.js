function c() {
  if (typeof document < "u")
    return;
  Object.defineProperty(globalThis, "document", {
    value: {
      createElement(e) {
        if (e === "canvas") {
          if (typeof OffscreenCanvas > "u")
            throw new Error("OffscreenCanvas is not available in this environment");
          return new OffscreenCanvas(1, 1);
        }
        return e === "a" ? {
          href: "",
          download: "",
          click: () => {
          },
          addEventListener: () => {
          },
          remove: () => {
          }
        } : {};
      },
      body: {
        appendChild: () => {
        }
      }
    },
    configurable: !0,
    writable: !0
  });
}
c();
let a = null;
function d() {
  return a || (a = import("@flowkscai/luckyexcel").then((i) => i.default)), a;
}
self.onmessage = (i) => {
  const e = i.data;
  if (e.type !== "parse")
    return;
  const r = (n) => {
    self.postMessage(n);
  };
  d().then((n) => {
    try {
      const s = new File([e.buffer], e.fileName);
      n.transformExcelToUniver(
        s,
        (t) => {
          console.log("workbookData", t), r({
            type: "success",
            id: e.id,
            data: t
          });
        },
        (t) => {
          var o;
          r({
            type: "error",
            id: e.id,
            message: (o = t == null ? void 0 : t.message) != null ? o : String(t)
          });
        }
      );
    } catch (s) {
      r({
        type: "error",
        id: e.id,
        message: s instanceof Error ? s.message : String(s)
      });
    }
  }).catch((n) => {
    r({
      type: "error",
      id: e.id,
      message: n instanceof Error ? n.message : String(n)
    });
  });
};
