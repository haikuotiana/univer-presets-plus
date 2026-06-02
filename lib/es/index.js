import { mergeLocales as Q, LocaleType as A, LocaleService as Se, Plugin as se, CommandType as ne, Inject as k, Injector as ae, ICommandService as Y, createUniver as Ce, defaultTheme as Te } from "@univerjs/presets";
import { LocaleType as kt, createUniver as Wt, defaultTheme as Nt, mergeLocales as Pt } from "@univerjs/presets";
import { MenuItemType as oe, RibbonStartGroup as ce, IMenuManagerService as le, ComponentManager as ie, SetRangeValuesMutation as Me, UniverSheetsCorePreset as ve, CalculationMode as Oe } from "@univerjs/presets/preset-sheets-core";
import { CalculationMode as Ft, UniverSheetsCorePreset as Rt } from "@univerjs/presets/preset-sheets-core";
import ke from "@univerjs/presets/preset-sheets-core/locales/en-US";
import We from "@univerjs/presets/preset-sheets-core/locales/zh-CN";
import { FunctionIcon as Ne, FolderIcon as Pe } from "@univerjs/icons";
const Ie = {
  "zh-CN": {
    importWorkbookTitle: "加载工作簿",
    workbookDefaultName: "工作簿",
    importExcelTitle: "导入 Excel",
    parsingMessage: "正在加载 Excel 文件...",
    parsingSlowHint: "大文件解析中，请稍候...",
    preparingMessage: "正在优化并准备工作簿...",
    preparingDetail: (e) => `共 ${e} 个工作表`,
    loadingMessage: "正在写入单元格数据...",
    sheetProgress: (e, t, r) => `工作表 ${e}/${t}${r ? ` · ${r}` : ""}`,
    batchProgress: (e, t) => `批次 ${e}/${t}`,
    importComplete: "导入完成，可点击「计算公式」刷新公式结果",
    calculateFormulasTitle: "计算公式",
    calculatingMessage: "正在计算公式，请稍候...",
    calculateComplete: "公式计算完成",
    importExcelMenuTitle: "导入 Excel",
    importExcelMenuTooltip: "导入 Excel 文件",
    calculateFormulasMenuTitle: "计算公式",
    calculateFormulasMenuTooltip: "手动触发全量公式计算",
    stageParsing: "解析",
    stagePreparing: "准备",
    stageLoading: "写入",
    stageComplete: "完成"
  },
  "en-US": {
    importWorkbookTitle: "Load Workbook",
    workbookDefaultName: "Workbook",
    importExcelTitle: "Import Excel",
    parsingMessage: "Loading Excel file...",
    parsingSlowHint: "Parsing large file, please wait...",
    preparingMessage: "Optimizing and preparing workbook...",
    preparingDetail: (e) => `${e} sheet(s)`,
    loadingMessage: "Writing cell data...",
    sheetProgress: (e, t, r) => `Sheet ${e}/${t}${r ? ` · ${r}` : ""}`,
    batchProgress: (e, t) => `Batch ${e}/${t}`,
    importComplete: 'Import complete. Click "Calculate Formulas" to refresh results.',
    calculateFormulasTitle: "Calculate Formulas",
    calculatingMessage: "Calculating formulas, please wait...",
    calculateComplete: "Formula calculation complete",
    importExcelMenuTitle: "Import Excel",
    importExcelMenuTooltip: "Import an Excel file",
    calculateFormulasMenuTitle: "Calculate Formulas",
    calculateFormulasMenuTooltip: "Run full formula calculation",
    stageParsing: "Parse",
    stagePreparing: "Prepare",
    stageLoading: "Load",
    stageComplete: "Done"
  }
};
let J = "zh-CN";
function ue(e) {
  J = e;
}
function Ct() {
  return J;
}
function W(e) {
  return Ie[e ?? J];
}
const Fe = {
  "zh-CN": A.ZH_CN,
  "en-US": A.EN_US
};
function me(e) {
  return Fe[e];
}
function Re() {
  return {
    zhCN: Q(We),
    enUS: Q(ke)
  };
}
function ee(e, t) {
  ue(t), e.__getInjector().get(Se).setLocale(me(t));
}
const U = ["parsing", "preparing", "loading", "calculating", "complete"], H = "univer-import-progress-overlay", G = "univer-import-progress-overlay-style";
function _e(e = !1) {
  var t, r;
  (t = document.getElementById(H)) == null || t.remove(), e && ((r = document.getElementById(G)) == null || r.remove());
}
function Le() {
  if (document.getElementById(G))
    return;
  const e = document.createElement("style");
  e.id = G, e.textContent = `
        @keyframes univer-import-progress-indeterminate {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(350%); }
        }
        .univer-import-progress-bar-indeterminate::after {
            content: '';
            position: absolute;
            inset: 0;
            width: 40%;
            background: linear-gradient(90deg, transparent, rgba(22, 119, 255, 0.45), transparent);
            animation: univer-import-progress-indeterminate 1.2s ease-in-out infinite;
        }
    `, document.head.appendChild(e);
}
function X(e) {
  Le();
  const t = W(), r = document.getElementById(H);
  r == null || r.remove();
  const s = document.createElement("div");
  s.id = H, s.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:10000",
    "background:rgba(0,0,0,0.45)",
    "display:flex",
    "align-items:center",
    "justify-content:center"
  ].join(";");
  const n = document.createElement("div");
  n.style.cssText = [
    "width:420px",
    "padding:24px",
    "border-radius:10px",
    "background:#fff",
    "box-shadow:0 12px 32px rgba(0,0,0,0.16)",
    "box-sizing:border-box"
  ].join(";");
  const o = document.createElement("div");
  o.textContent = e ?? t.importExcelTitle, o.style.cssText = "font-size:16px;font-weight:600;color:#1f1f1f;";
  const a = document.createElement("div");
  a.style.cssText = "margin-top:6px;font-size:12px;color:#8c8c8c;word-break:break-all;";
  const c = {
    parsing: t.stageParsing,
    preparing: t.stagePreparing,
    loading: t.stageLoading
  }, l = document.createElement("div");
  l.style.cssText = "display:flex;gap:8px;margin:18px 0 14px;flex-wrap:wrap;";
  const i = U.filter((d) => d !== "complete" && d !== "calculating").map((d) => {
    const h = document.createElement("div");
    h.dataset.stage = d, h.style.cssText = [
      "display:flex",
      "align-items:center",
      "gap:6px",
      "font-size:12px",
      "color:#bfbfbf"
    ].join(";");
    const w = document.createElement("span");
    w.style.cssText = "width:8px;height:8px;border-radius:50%;background:#d9d9d9;display:inline-block;";
    const g = document.createElement("span");
    return g.textContent = c[d] ?? d, h.append(w, g), l.appendChild(h), { stage: d, item: h, dot: w, label: g };
  }), u = document.createElement("div");
  u.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;";
  const m = document.createElement("div");
  m.style.cssText = "font-size:14px;color:#434343;";
  const p = document.createElement("div");
  p.style.cssText = "font-size:14px;font-weight:600;color:#1677ff;min-width:42px;text-align:right;", u.append(m, p);
  const f = document.createElement("div");
  f.style.cssText = "position:relative;height:10px;border-radius:999px;background:#f0f0f0;overflow:hidden;";
  const x = document.createElement("div");
  x.style.cssText = "position:relative;height:100%;width:0;border-radius:999px;background:#1677ff;transition:width 0.12s linear;overflow:hidden;";
  const b = document.createElement("div");
  b.style.cssText = "margin-top:10px;font-size:12px;color:#8c8c8c;min-height:18px;", f.appendChild(x), n.append(o, a, l, u, f, b), s.appendChild(n), document.body.appendChild(s);
  const E = (d) => {
    const h = U.indexOf(d);
    i.forEach(({ stage: w, dot: g, label: y, item: S }) => {
      const M = U.indexOf(w), T = w === d, C = M < h;
      g.style.background = T ? "#1677ff" : C ? "#52c41a" : "#d9d9d9", y.style.color = T ? "#1677ff" : C ? "#52c41a" : "#bfbfbf", S.style.fontWeight = T ? "600" : "400";
    });
  };
  return {
    update(d) {
      const h = Math.max(0, Math.min(1, d.progress));
      d.title && (o.textContent = d.title), a.textContent = d.fileName || "", a.style.display = d.fileName ? "block" : "none", m.textContent = d.message || "", p.textContent = `${Math.round(h * 100)}%`, b.textContent = d.detail || "", x.style.width = `${h * 100}%`, x.classList.toggle("univer-import-progress-bar-indeterminate", d.stage === "parsing" || d.stage === "calculating"), d.stage === "calculating" ? l.style.display = "none" : (l.style.display = "flex", E(d.stage));
    },
    close() {
      s.remove();
    }
  };
}
function de(e) {
  return new Promise((t) => {
    window.setTimeout(t, e);
  });
}
function pe(e, t = 4e3) {
  return 1 - Math.exp(-e / t);
}
function je(e, t, r) {
  return e + Math.max(0, Math.min(1, r)) * (t - e);
}
async function ze(e, t, r) {
  const s = Date.now();
  let n = 0, o = !1;
  const a = (l, i) => {
    e.update({
      progress: je(r.from, r.to, l),
      stage: r.stage,
      message: r.message,
      fileName: r.fileName,
      detail: r.detail
    });
  };
  a(0);
  const c = window.setInterval(() => {
    if (o)
      return;
    const l = Date.now() - s, i = pe(l, 6e3) * 0.25;
    a(Math.max(n, i));
  }, 50);
  try {
    return await t((l) => {
      n = Math.max(n, Math.min(1, l)), a(n);
    });
  } finally {
    o = !0, window.clearInterval(c), a(1);
  }
}
async function ge(e, t) {
  e.update({
    progress: 1,
    stage: "complete",
    message: t,
    detail: ""
  }), await de(500);
}
async function Be(e, t, r) {
  const s = r.maxProgress ?? 0.15, n = Date.now();
  let o = !1, a = 0;
  const c = (i, u) => {
    e.update({
      progress: i,
      stage: "parsing",
      message: r.message,
      fileName: r.fileName,
      detail: u
    });
  };
  c(0);
  const l = () => {
    if (o)
      return;
    const i = Date.now() - n, u = pe(i, 3500), m = s * (0.08 + 0.91 * u), p = i > 3e3 && m > s * 0.5 ? r.slowHint : void 0;
    c(m, p), a = window.requestAnimationFrame(l);
  };
  a = window.requestAnimationFrame(l);
  try {
    const i = await t();
    return c(s), i;
  } finally {
    o = !0, window.cancelAnimationFrame(a);
  }
}
async function De(e, t, r) {
  let s = 0, n = !1;
  e.update({
    progress: 0,
    stage: "calculating",
    title: r.title,
    message: r.message
  });
  const o = window.setInterval(() => {
    n || (s = Math.min(s + 0.018, 0.92), e.update({
      progress: s,
      stage: "calculating",
      title: r.title,
      message: r.message
    }));
  }, 150);
  try {
    const a = await t();
    return e.update({
      progress: 1,
      stage: "complete",
      title: r.title,
      message: r.completeMessage
    }), await de(400), a;
  } finally {
    n = !0, window.clearInterval(o);
  }
}
function $e(e) {
  var r;
  const t = (r = e.getFormula) == null ? void 0 : r.call(e);
  return !(t != null && t.executeCalculation) || !t.onCalculationResultApplied ? null : t;
}
async function Ue(e) {
  const t = $e(e);
  if (!t)
    return console.error("Formula engine is not available"), !1;
  const r = W(), s = X(r.calculateFormulasTitle);
  try {
    return await De(
      s,
      async () => {
        t.executeCalculation(), await t.onCalculationResultApplied();
      },
      {
        message: r.calculatingMessage,
        completeMessage: r.calculateComplete
      }
    ), !0;
  } finally {
    s.close();
  }
}
var He = Object.getOwnPropertyDescriptor, Ge = (e, t, r, s) => {
  for (var n = s > 1 ? void 0 : s ? He(t, r) : t, o = e.length - 1, a; o >= 0; o--)
    (a = e[o]) && (n = a(n) || n);
  return n;
}, L = (e, t) => (r, s) => t(r, s, e), P;
let V = (P = class extends se {
  constructor(t, r, s, n, o) {
    super(), this._config = t, this._injector = r, this.menuManagerService = s, this.commandService = n, this.componentManager = o;
  }
  onStarting() {
    this.disposeWithMe(
      this.componentManager.register("CalculateFormulasIcon", Ne)
    );
    const t = "calculate-formulas-button", r = W(), s = {
      type: ne.OPERATION,
      id: t,
      handler: () => {
        const { univerAPI: o } = this._config;
        return o ? Ue(o) : (console.error("Calculate formulas plugin is not initialized"), !1);
      }
    }, n = () => ({
      id: t,
      title: r.calculateFormulasMenuTitle,
      tooltip: r.calculateFormulasMenuTooltip,
      icon: "CalculateFormulasIcon",
      type: oe.BUTTON
    });
    this.menuManagerService.mergeMenu({
      [ce.OTHERS]: {
        [t]: {
          order: 12,
          menuItemFactory: n
        }
      }
    }), this.commandService.registerCommand(s);
  }
}, P.pluginName = "calculate-formulas-plugin", P);
V = Ge([
  L(1, k(ae)),
  L(2, k(le)),
  L(3, k(Y)),
  L(4, k(ie))
], V);
let N = null, B = null;
function Ve(e) {
  B = e;
}
function qe() {
  if (!N) {
    if (!B)
      throw new Error(
        "Excel parse worker is not configured. Pass createExcelParseWorker to createUniverSheetsCore() or call configureExcelParseWorker()."
      );
    N = B();
  }
  return N;
}
function Ke() {
  N && (N.terminate(), N = null);
}
function Ye() {
  Ke(), B = null;
}
function Je() {
  return `excel-parse-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function te(e) {
  return e.arrayBuffer().then((t) => new Promise((r, s) => {
    const n = qe(), o = Je(), a = (i) => {
      const u = i.data;
      if (u.id === o) {
        if (n.removeEventListener("message", a), n.removeEventListener("error", c), u.type === "success") {
          r(u.data);
          return;
        }
        s(new Error(u.message));
      }
    }, c = (i) => {
      n.removeEventListener("message", a), n.removeEventListener("error", c), s(i.error ?? new Error(i.message));
    };
    n.addEventListener("message", a), n.addEventListener("error", c);
    const l = {
      type: "parse",
      id: o,
      buffer: t,
      fileName: e.name
    };
    n.postMessage(l, [t]);
  }));
}
function Xe(e) {
  return Object.keys(e).map(Number).filter((t) => !Number.isNaN(t)).sort((t, r) => t - r);
}
function Ze(e, t) {
  const r = {};
  return t.forEach((s) => {
    const n = e[s];
    n && (r[s] = n);
  }), r;
}
async function Qe(e, t) {
  const {
    unitId: r,
    subUnitId: s,
    cellData: n,
    batchRowSize: o = 50,
    yieldToMain: a
  } = t, c = e.get(Y), l = Xe(n);
  if (l.length === 0)
    return { success: !0 };
  const i = Math.ceil(l.length / o);
  for (let u = 0; u < i; u++) {
    const m = l.slice(u * o, (u + 1) * o), p = Ze(n, m);
    if (!c.syncExecuteCommand(Me.id, {
      unitId: r,
      subUnitId: s,
      cellValue: p
    }))
      return { success: !1 };
    a && await a(u + 1, i);
  }
  return { success: !0 };
}
function D(e) {
  return JSON.stringify(e);
}
function Ae() {
  return new Promise((e) => {
    requestAnimationFrame(() => e());
  });
}
function et(e) {
  return e.componentKey === "Chart" || !("source" in e) ? !0 : typeof e.source == "string" && e.source.startsWith("data:");
}
function fe(e) {
  const t = e.resources;
  return t != null && t.length && (e.resources = t.map((r) => {
    if (r.name !== "SHEET_DRAWING_PLUGIN" || typeof r.data != "string")
      return r;
    let s;
    try {
      s = JSON.parse(r.data);
    } catch {
      return r;
    }
    let n = !1;
    const o = {};
    return Object.entries(s).forEach(([a, c]) => {
      const l = c == null ? void 0 : c.data;
      if (!l)
        return;
      const i = {};
      Object.entries(l).forEach(([m, p]) => {
        et(p) ? i[m] = p : n = !0;
      });
      const u = Object.keys(i);
      if (!u.length) {
        n = !0;
        return;
      }
      u.length !== Object.keys(l).length && (n = !0), o[a] = {
        data: i,
        order: u
      };
    }), n ? {
      ...r,
      data: JSON.stringify(o)
    } : r;
  })), e;
}
function Tt(e) {
  const t = { ...e.styles ?? {} }, r = /* @__PURE__ */ new Map();
  Object.entries(t).forEach(([a, c]) => {
    c && r.set(D(c), a);
  });
  let s = Object.keys(t).length;
  const n = (a) => {
    if (!a.s || typeof a.s != "object")
      return;
    const c = D(a.s);
    let l = r.get(c);
    l || (l = `s_${s++}`, t[l] = a.s, r.set(c, l)), a.s = l;
  };
  return (e.sheetOrder ?? Object.keys(e.sheets ?? {})).forEach((a) => {
    var l, i;
    const c = (i = (l = e.sheets) == null ? void 0 : l[a]) == null ? void 0 : i.cellData;
    c && Object.keys(c).forEach((u) => {
      const m = c[u];
      m && Object.keys(m).forEach((p) => {
        const f = m[Number(p)];
        f && n(f);
      });
    });
  }), e.styles = t, fe(e), e;
}
const tt = 80;
async function q(e, t) {
  var l, i, u;
  const r = { ...e.styles ?? {} }, s = /* @__PURE__ */ new Map();
  Object.entries(r).forEach(([m, p]) => {
    p && s.set(D(p), m);
  });
  let n = Object.keys(r).length;
  const o = e.sheetOrder ?? Object.keys(e.sheets ?? {}), a = [];
  o.forEach((m) => {
    var f, x;
    const p = (x = (f = e.sheets) == null ? void 0 : f[m]) == null ? void 0 : x.cellData;
    p && Object.keys(p).forEach((b) => {
      a.push({ sheetId: m, rowKey: b });
    });
  });
  const c = Math.max(a.length, 1);
  for (let m = 0; m < a.length; m++) {
    const { sheetId: p, rowKey: f } = a[m], x = (u = (i = (l = e.sheets) == null ? void 0 : l[p]) == null ? void 0 : i.cellData) == null ? void 0 : u[f];
    x && Object.keys(x).forEach((b) => {
      const E = x[Number(b)];
      if (E != null && E.s && typeof E.s == "object") {
        const d = D(E.s);
        let h = s.get(d);
        h || (h = `s_${n++}`, r[h] = E.s, s.set(d, h)), E.s = h;
      }
    }), m % tt === 0 && (t == null || t((m + 1) / c), await Ae());
  }
  return e.styles = r, fe(e), t == null || t(1), e;
}
function rt(e) {
  const t = e.sheetOrder ?? Object.keys(e.sheets ?? {}), r = {};
  return t.forEach((s) => {
    var o;
    const n = (o = e.sheets) == null ? void 0 : o[s];
    n && (r[s] = {
      ...n,
      cellData: {}
    });
  }), {
    ...e,
    sheetOrder: t,
    sheets: r
  };
}
function st(e, t) {
  const r = Object.keys(e).length;
  return Math.max(1, Math.ceil(r / t));
}
async function nt(e, t, r, s = {}) {
  var b, E, d, h, w;
  const {
    batchRowSize: n = 50,
    optimizeStyles: o = !0,
    onProgress: a
  } = s, c = o ? await q(r, (g) => {
    var y;
    a == null || a({
      progress: g * 0.05,
      sheetIndex: 0,
      totalSheets: ((y = r.sheetOrder) == null ? void 0 : y.length) ?? 1,
      sheetName: "准备中",
      batchIndex: Math.round(g * 100),
      totalBatches: 100
    });
  }) : r, l = /* @__PURE__ */ new Map(), i = rt(c);
  (b = c.sheetOrder) == null || b.forEach((g) => {
    var S;
    const y = (S = c.sheets) == null ? void 0 : S[g];
    y != null && y.cellData && l.set(g, y.cellData);
  }), t.createWorkbook(i);
  const u = e.__getInjector(), m = String(i.id), p = c.sheetOrder ?? Array.from(l.keys()), f = p.length, x = (g) => {
    a == null || a({
      ...g,
      totalSheets: f
    });
  };
  x({
    progress: 0,
    sheetIndex: 0,
    sheetName: (d = (E = c.sheets) == null ? void 0 : E[p[0] ?? ""]) == null ? void 0 : d.name,
    batchIndex: 0,
    totalBatches: 1
  });
  for (let g = 0; g < p.length; g++) {
    const y = p[g], S = l.get(y), M = ((w = (h = c.sheets) == null ? void 0 : h[y]) == null ? void 0 : w.name) || y;
    if (!S) {
      x({
        progress: (g + 1) / f,
        sheetIndex: g + 1,
        sheetName: M
      });
      continue;
    }
    const T = st(S, n);
    if (x({
      progress: g / f,
      sheetIndex: g + 1,
      sheetName: M,
      batchIndex: 0,
      totalBatches: T
    }), !(await Qe(u, {
      unitId: m,
      subUnitId: y,
      cellData: S,
      batchRowSize: n,
      yieldToMain: async (v, R) => {
        const O = v / R;
        x({
          progress: (g + O) / f,
          sheetIndex: g + 1,
          sheetName: M,
          batchIndex: v,
          totalBatches: R
        }), await new Promise((_) => {
          requestAnimationFrame(() => _());
        });
      }
    })).success)
      return !1;
    x({
      progress: (g + 1) / f,
      sheetIndex: g + 1,
      sheetName: M,
      batchIndex: T,
      totalBatches: T
    });
  }
  return !0;
}
const j = {
  parsingEnd: 0.15,
  preparingEnd: 0.2,
  loadingStart: 0.2,
  loadingEnd: 0.98
}, re = {
  preparingEnd: 0.2,
  loadingStart: 0.2,
  loadingEnd: 0.98
};
function he(e) {
  var s, n;
  const t = (s = e == null ? void 0 : e.getActiveWorkbook) == null ? void 0 : s.call(e), r = t == null ? void 0 : t.getId();
  r && ((n = e == null ? void 0 : e.disposeUnit) == null || n.call(e, r));
}
function at(e, t) {
  return t.loadingStart + e * (t.loadingEnd - t.loadingStart);
}
async function xe(e, t) {
  var s;
  const r = W();
  return t.overlay ? ze(
    t.overlay,
    async (n) => {
      n(0.05);
      const o = await q(e, (a) => {
        n(0.05 + a * 0.85);
      });
      return n(1), o;
    },
    {
      from: t.preparingFrom,
      to: t.preparingTo,
      stage: "preparing",
      message: r.preparingMessage,
      fileName: t.displayName,
      detail: r.preparingDetail(((s = e.sheetOrder) == null ? void 0 : s.length) ?? 0)
    }
  ) : q(e);
}
async function ye(e, t, r, s) {
  var o;
  const n = W();
  return (o = s.onProgress) == null || o.call(s, s.stage.preparingEnd), nt(e, t, r, {
    batchRowSize: s.batchRowSize,
    optimizeStyles: !1,
    onProgress: (a) => {
      var i, u;
      const c = at(a.progress, s.stage), l = [
        n.sheetProgress(a.sheetIndex, a.totalSheets, a.sheetName)
      ];
      a.batchIndex && a.totalBatches && l.push(n.batchProgress(a.batchIndex, a.totalBatches)), (i = s.overlay) == null || i.update({
        progress: c,
        stage: "loading",
        message: n.loadingMessage,
        fileName: s.displayName,
        detail: l.join("  |  ")
      }), (u = s.onProgress) == null || u.call(s, c);
    }
  });
}
async function ot(e, t, r, s = {}) {
  const n = W(), o = s.displayName ?? n.workbookDefaultName, c = s.showProgress !== !1 ? X(n.importWorkbookTitle) : null;
  try {
    he(t);
    const l = await xe(r, {
      overlay: c,
      displayName: o,
      preparingFrom: 0,
      preparingTo: re.preparingEnd,
      onProgress: s.onProgress
    }), i = await ye(e, t, l, {
      overlay: c,
      displayName: o,
      batchRowSize: s.batchRowSize ?? 50,
      stage: re,
      onProgress: s.onProgress
    });
    return i && c && await ge(c, n.importComplete), i;
  } finally {
    c == null || c.close();
  }
}
async function Ee(e, t, r, s = {}) {
  const n = W(), o = s.displayName ?? r.name, c = s.showProgress !== !1 ? X(n.importExcelTitle) : null;
  try {
    const l = c ? await Be(
      c,
      () => te(r),
      {
        message: n.parsingMessage,
        fileName: o,
        maxProgress: j.parsingEnd,
        slowHint: n.parsingSlowHint
      }
    ) : await te(r);
    he(t);
    const i = await xe(l, {
      overlay: c,
      displayName: o,
      preparingFrom: j.parsingEnd,
      preparingTo: j.preparingEnd,
      onProgress: s.onProgress
    }), u = await ye(e, t, i, {
      overlay: c,
      displayName: o,
      batchRowSize: s.batchRowSize ?? 50,
      stage: j,
      onProgress: s.onProgress
    });
    return u && c && await ge(c, n.importComplete), u;
  } finally {
    c == null || c.close();
  }
}
function ct() {
  return new Promise((e) => {
    const t = document.createElement("input");
    t.type = "file", t.accept = ".xlsx,.xls,.csv,.xlsm", t.click(), t.onchange = () => {
      var r;
      e(((r = t.files) == null ? void 0 : r[0]) ?? null);
    }, t.oncancel = () => {
      e(null);
    };
  });
}
var lt = Object.getOwnPropertyDescriptor, it = (e, t, r, s) => {
  for (var n = s > 1 ? void 0 : s ? lt(t, r) : t, o = e.length - 1, a; o >= 0; o--)
    (a = e[o]) && (n = a(n) || n);
  return n;
}, z = (e, t) => (r, s) => t(r, s, e), I;
let K = (I = class extends se {
  constructor(t, r, s, n, o) {
    super(), this._config = t, this._injector = r, this.menuManagerService = s, this.commandService = n, this.componentManager = o;
  }
  onStarting() {
    this.disposeWithMe(
      this.componentManager.register("ImportExcelIcon", Pe)
    );
    const t = "import-excel-button", r = W(), s = {
      type: ne.OPERATION,
      id: t,
      handler: () => {
        const { univer: o, univerAPI: a, batchRowSize: c = 50 } = this._config;
        return !o || !a ? (console.error("Import Excel plugin is not initialized"), !1) : ct().then((l) => l ? Ee(o, a, l, {
          batchRowSize: c
        }) : !1).catch((l) => (console.error("[univer-presets-plus] Import Excel command failed:", l), !1));
      }
    }, n = () => ({
      id: t,
      title: r.importExcelMenuTitle,
      tooltip: r.importExcelMenuTooltip,
      icon: "ImportExcelIcon",
      type: oe.BUTTON
    });
    this.menuManagerService.mergeMenu({
      [ce.OTHERS]: {
        [t]: {
          order: 11,
          menuItemFactory: n
        }
      }
    }), this.commandService.registerCommand(s);
  }
}, I.pluginName = "import-excel-plugin", I);
K = it([
  z(1, k(ae)),
  z(2, k(le)),
  z(3, k(Y)),
  z(4, k(ie))
], K);
function ut() {
  const e = import.meta.url.replace(/\/[^/]*$/, "/");
  return new Worker(`${e}excel-parse.worker.js`, { type: "module" });
}
function mt(e) {
  return e ? typeof e == "string" ? document.getElementById(e) ?? document.querySelector(e) : e : null;
}
function dt(e) {
  return e instanceof Worker ? e : null;
}
function pt(e) {
  var r, s, n, o;
  const t = (n = (s = (r = e == null ? void 0 : e.getActiveWorkbook) == null ? void 0 : r.call(e)) == null ? void 0 : s.getId) == null ? void 0 : n.call(s);
  t && ((o = e == null ? void 0 : e.disposeUnit) == null || o.call(e, t));
}
function gt(e) {
  var m;
  const {
    univer: t,
    univerAPI: r,
    container: s,
    formulaWorker: n,
    options: o = {}
  } = e, {
    clearContainer: a = !0,
    terminateExcelParseWorker: c = !0,
    terminateFormulaWorker: l = !0,
    removeImportOverlayStyles: i = !1
  } = o, u = mt(o.container ?? s);
  return _e(i), c && Ye(), l && n && n.terminate(), pt(r), (m = r == null ? void 0 : r.dispose) == null || m.call(r), t.dispose(), a && u && u.replaceChildren(), !0;
}
function ft(e) {
  return e ? {
    toolbar: e.show ?? !0,
    ribbonType: e.ribbonType,
    header: e.header,
    contextMenu: e.contextMenu,
    menu: e.menu
  } : {};
}
function ht(e, t = !0) {
  return t ? (e == null ? void 0 : e.showImportButtons) !== !1 : !1;
}
function Mt(e) {
  const {
    locale: t = "zh-CN",
    workerURL: r,
    file: s,
    importExcelOptions: n,
    workbookData: o,
    importWorkbookDataOptions: a,
    enableExcelImport: c = !0,
    toolbar: l,
    batchRowSize: i = 50,
    createExcelParseWorker: u,
    plugins: m = [],
    presets: p = [],
    container: f = "app",
    sheets: x,
    formula: b,
    disableTextFormatAlert: E = !0,
    disableTextFormatMark: d = !0,
    ...h
  } = e, w = ht(l, c), g = ft(l);
  ue(t), Ve(u ?? ut);
  const y = Re(), S = {
    univer: void 0,
    univerAPI: void 0,
    batchRowSize: i
  }, M = {
    univerAPI: void 0
  }, T = [...m];
  w && T.push(
    [K, S],
    [V, M]
  );
  const { univer: C, univerAPI: v } = Ce({
    locale: me(t),
    locales: y,
    theme: Te,
    presets: [
      ve({
        container: f,
        workerURL: r,
        disableTextFormatAlert: E,
        disableTextFormatMark: d,
        ...g,
        sheets: {
          maxAutoHeightCount: 500,
          ...x
        },
        formula: {
          initialFormulaComputing: Oe.NO_CALCULATION,
          ...b
        },
        ...h
      }),
      ...p
    ],
    plugins: T
  });
  w && (S.univer = C, S.univerAPI = v, M.univerAPI = v);
  const R = dt(r);
  let O = !1;
  const _ = (F, $) => O ? (console.warn("[univer-presets-plus] importExcel ignored: instance already disposed"), Promise.resolve(!1)) : Ee(C, v, F, {
    batchRowSize: i,
    ...$
  }), be = s ? _(s, n) : void 0, Z = (F, $) => O ? (console.warn("[univer-presets-plus] loadWorkbookData ignored: instance already disposed"), Promise.resolve(!1)) : ot(C, v, F, {
    batchRowSize: i,
    ...$
  }), we = o ? Z(o, a) : void 0;
  return {
    univer: C,
    univerAPI: v,
    importExcel: _,
    importExcelTask: be,
    loadWorkbookData: Z,
    loadWorkbookDataTask: we,
    dispose: (F) => {
      O || (O = !0, gt({
        univer: C,
        univerAPI: v,
        container: f,
        formulaWorker: R,
        options: F
      }));
    },
    get disposed() {
      return O;
    },
    switchToEnglish: () => {
      O || ee(C, "en-US");
    },
    switchToChinese: () => {
      O || ee(C, "zh-CN");
    }
  };
}
export {
  V as CalculateFormulasButtonPlugin,
  Ft as CalculationMode,
  K as ImportExcelButtonPlugin,
  kt as LocaleType,
  Rt as UniverSheetsCorePreset,
  _e as closeImportProgressOverlay,
  Ve as configureExcelParseWorker,
  ut as createDefaultExcelParseWorker,
  Wt as createUniver,
  Mt as createUniverSheetsCore,
  rt as createWorkbookShell,
  Nt as defaultTheme,
  Ke as disposeExcelParseWorker,
  gt as disposeSheetsCore,
  dt as extractWorkerInstance,
  $e as getFormulaEngine,
  W as getImportMessages,
  Ct as getPresetsPlusLocale,
  Re as getSheetsCoreLocaleBundles,
  Ee as importExcelWorkbook,
  ot as importWorkbookData,
  nt as loadWorkbookProgressively,
  Pt as mergeLocales,
  Tt as optimizeWorkbookData,
  q as optimizeWorkbookDataAsync,
  te as parseExcelFileInWorker,
  Ye as resetExcelParseWorkerFactory,
  mt as resolveContainerElement,
  me as resolveLocaleType,
  ft as resolveToolbarPresetConfig,
  fe as sanitizeWorkbookDrawingResources,
  ct as selectExcelFile,
  ue as setPresetsPlusLocale,
  ht as shouldEnableExcelImportButtons,
  ee as switchSheetsCoreLocale,
  Ue as triggerFormulaCalculation
};
