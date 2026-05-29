var Ie = Object.defineProperty;
var Le = (e, t, r) => t in e ? Ie(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var D = (e, t, r) => Le(e, typeof t != "symbol" ? t + "" : t, r);
import { mergeLocales as re, LocaleType as ne, LocaleService as Ne, Plugin as ie, CommandType as ce, Inject as O, Injector as le, ICommandService as J, createUniver as Re, defaultTheme as We } from "@univerjs/presets";
import { LocaleType as Ut, createUniver as Vt, defaultTheme as Gt, mergeLocales as qt } from "@univerjs/presets";
import { MenuItemType as ue, RibbonStartGroup as me, IMenuManagerService as de, ComponentManager as ge, SetRangeValuesMutation as Fe, UniverSheetsCorePreset as Pe, CalculationMode as _e } from "@univerjs/presets/preset-sheets-core";
import { CalculationMode as Zt, UniverSheetsCorePreset as Yt } from "@univerjs/presets/preset-sheets-core";
import je from "@univerjs/presets/preset-sheets-core/locales/en-US";
import ze from "@univerjs/presets/preset-sheets-core/locales/zh-CN";
import { useRef as $e, createElement as X, forwardRef as pe } from "react";
const Be = {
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
let Q = "zh-CN";
function fe(e) {
  Q = e;
}
function zt() {
  return Q;
}
function I(e) {
  return Be[e != null ? e : Q];
}
const De = {
  "zh-CN": ne.ZH_CN,
  "en-US": ne.EN_US
};
function he(e) {
  return De[e];
}
function He() {
  return {
    zhCN: re(ze),
    enUS: re(je)
  };
}
function se(e, t) {
  fe(t), e.__getInjector().get(Ne).setLocale(he(t));
}
function A({ ref: e, ...t }) {
  const { icon: r, id: n, className: s, extend: o, ...a } = t, i = `univerjs-icon univerjs-icon-${n} ${s || ""}`.trim(), l = $e(`_${Ge()}`);
  return xe(r, `${n}`, {
    defIds: r.defIds,
    idSuffix: l.current
  }, {
    ref: e,
    className: i,
    ...a
  }, o);
}
function xe(e, t, r, n, s) {
  return X(e.tag, {
    key: t,
    ...Ue(e, r, s),
    ...n
  }, (Ve(e, r).children || []).map((o, a) => xe(o, `${t}-${e.tag}-${a}`, r, void 0, s)));
}
function Ue(e, t, r) {
  const n = { ...e.attrs };
  r != null && r.colorChannel1 && n.fill === "colorChannel1" && (n.fill = r.colorChannel1), e.tag === "mask" && n.id && (n.id = n.id + t.idSuffix), Object.entries(n).forEach(([o, a]) => {
    o === "mask" && typeof a == "string" && (n[o] = a.replace(/url\(#(.*)\)/, `url(#$1${t.idSuffix})`));
  });
  const { defIds: s } = t;
  return !s || s.length === 0 || (e.tag === "use" && n["xlink:href"] && (n["xlink:href"] = n["xlink:href"] + t.idSuffix), Object.entries(n).forEach(([o, a]) => {
    typeof a == "string" && (n[o] = a.replace(/url\(#(.*)\)/, `url(#$1${t.idSuffix})`));
  })), n;
}
function Ve(e, t) {
  var n;
  const { defIds: r } = t;
  return !r || r.length === 0 ? e : e.tag === "defs" && ((n = e.children) != null && n.length) ? {
    ...e,
    children: e.children.map((s) => typeof s.attrs.id == "string" && r && r.includes(s.attrs.id) ? {
      ...s,
      attrs: {
        ...s.attrs,
        id: s.attrs.id + t.idSuffix
      }
    } : s)
  } : e;
}
function Ge() {
  return Math.random().toString(36).substring(2, 8);
}
A.displayName = "UniverIcon";
const qe = {
  tag: "svg",
  attrs: {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16",
    width: "1em",
    height: "1em"
  },
  children: [{
    tag: "path",
    attrs: {
      fill: "currentColor",
      d: "M0.571533 12.0016V4.69797C0.571533 3.37249 1.64605 2.29797 2.97153 2.29797H5.00397C5.90947 2.29797 6.77882 2.65328 7.42511 3.2875C7.84704 3.70155 8.4146 3.93351 9.00576 3.93351H11.6938C12.8536 3.93351 13.7938 4.87372 13.7938 6.03351V6.83533H13.8982C15.064 6.83533 15.8384 8.04207 15.3527 9.10188L13.6724 12.7686C13.4118 13.3374 12.8435 13.702 12.2179 13.702H2.17045C1.20587 13.702 0.515561 12.8793 0.571533 12.0016ZM1.77153 4.69797C1.77153 4.03523 2.30879 3.49797 2.97153 3.49797H5.00397C5.59513 3.49797 6.16269 3.72993 6.58462 4.14399C7.23091 4.77821 8.10026 5.13351 9.00576 5.13351H11.6938C12.1909 5.13351 12.5938 5.53646 12.5938 6.03351V6.83533H4.64069C3.6604 6.83533 2.76344 7.38669 2.32081 8.26136L1.77153 9.34679V4.69797ZM1.77153 12.1373V12.0664C1.77594 12.0179 1.78952 11.9689 1.81355 11.9214L3.39152 8.80319C3.62986 8.33222 4.11284 8.03533 4.64069 8.03533H13.8982C14.1896 8.03533 14.3832 8.33701 14.2618 8.60197L12.5815 12.2687C12.5164 12.4109 12.3743 12.502 12.2179 12.502H2.17045C1.95161 12.502 1.78924 12.3326 1.77153 12.1373Z",
      fillRule: "evenodd",
      clipRule: "evenodd"
    }
  }]
}, ye = pe(function(t, r) {
  return X(A, Object.assign({}, t, {
    id: "folder-icon",
    ref: r,
    icon: qe
  }));
});
ye.displayName = "FolderIcon";
const Ke = {
  tag: "svg",
  attrs: {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16",
    width: "1em",
    height: "1em"
  },
  children: [{
    tag: "path",
    attrs: {
      fill: "currentColor",
      d: "M3.09318 3.78608C2.21639 2.9026 2.84219 1.3999 4.08689 1.3999H11.2079C11.7676 1.3999 12.3041 1.62335 12.6984 2.02063L13.2584 2.58488C13.4918 2.82009 13.4904 3.19998 13.2552 3.4334C13.02 3.66683 12.6401 3.66538 12.4066 3.43018L11.8467 2.86593C11.6777 2.69566 11.4477 2.5999 11.2079 2.5999H4.08689C3.90907 2.5999 3.81967 2.81458 3.94493 2.94079L8.24218 7.27082C8.66782 7.69971 8.66782 8.39164 8.24218 8.82053L3.94493 13.1506C3.81967 13.2768 3.90907 13.4915 4.08689 13.4915H11.2079C11.4477 13.4915 11.6777 13.3957 11.8467 13.2254L12.4066 12.6612C12.6401 12.426 13.02 12.4245 13.2552 12.658C13.4904 12.8914 13.4918 13.2713 13.2584 13.5065L12.6984 14.0707C12.3041 14.468 11.7676 14.6915 11.2079 14.6915H4.08689C2.84218 14.6915 2.2164 13.1888 3.09318 12.3053L7.32053 8.04568L3.09318 3.78608Z",
      fillRule: "evenodd",
      clipRule: "evenodd"
    }
  }]
}, Ee = pe(function(t, r) {
  return X(A, Object.assign({}, t, {
    id: "function-icon",
    ref: r,
    icon: Ke
  }));
});
Ee.displayName = "FunctionIcon";
const H = ["parsing", "preparing", "loading", "calculating", "complete"], G = "univer-import-progress-overlay", q = "univer-import-progress-overlay-style";
function Ze(e = !1) {
  var t, r;
  (t = document.getElementById(G)) == null || t.remove(), e && ((r = document.getElementById(q)) == null || r.remove());
}
function Ye() {
  if (document.getElementById(q))
    return;
  const e = document.createElement("style");
  e.id = q, e.textContent = `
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
function ee(e) {
  Ye();
  const t = I(), r = document.getElementById(G);
  r == null || r.remove();
  const n = document.createElement("div");
  n.id = G, n.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:10000",
    "background:rgba(0,0,0,0.45)",
    "display:flex",
    "align-items:center",
    "justify-content:center"
  ].join(";");
  const s = document.createElement("div");
  s.style.cssText = [
    "width:420px",
    "padding:24px",
    "border-radius:10px",
    "background:#fff",
    "box-shadow:0 12px 32px rgba(0,0,0,0.16)",
    "box-sizing:border-box"
  ].join(";");
  const o = document.createElement("div");
  o.textContent = e != null ? e : t.importExcelTitle, o.style.cssText = "font-size:16px;font-weight:600;color:#1f1f1f;";
  const a = document.createElement("div");
  a.style.cssText = "margin-top:6px;font-size:12px;color:#8c8c8c;word-break:break-all;";
  const i = {
    parsing: t.stageParsing,
    preparing: t.stagePreparing,
    loading: t.stageLoading
  }, l = document.createElement("div");
  l.style.cssText = "display:flex;gap:8px;margin:18px 0 14px;flex-wrap:wrap;";
  const u = H.filter((d) => d !== "complete" && d !== "calculating").map((d) => {
    var C;
    const y = document.createElement("div");
    y.dataset.stage = d, y.style.cssText = [
      "display:flex",
      "align-items:center",
      "gap:6px",
      "font-size:12px",
      "color:#bfbfbf"
    ].join(";");
    const x = document.createElement("span");
    x.style.cssText = "width:8px;height:8px;border-radius:50%;background:#d9d9d9;display:inline-block;";
    const M = document.createElement("span");
    return M.textContent = (C = i[d]) != null ? C : d, y.append(x, M), l.appendChild(y), { stage: d, item: y, dot: x, label: M };
  }), c = document.createElement("div");
  c.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;";
  const m = document.createElement("div");
  m.style.cssText = "font-size:14px;color:#434343;";
  const g = document.createElement("div");
  g.style.cssText = "font-size:14px;font-weight:600;color:#1677ff;min-width:42px;text-align:right;", c.append(m, g);
  const h = document.createElement("div");
  h.style.cssText = "position:relative;height:10px;border-radius:999px;background:#f0f0f0;overflow:hidden;";
  const p = document.createElement("div");
  p.style.cssText = "position:relative;height:100%;width:0;border-radius:999px;background:#1677ff;transition:width 0.12s linear;overflow:hidden;";
  const E = document.createElement("div");
  E.style.cssText = "margin-top:10px;font-size:12px;color:#8c8c8c;min-height:18px;", h.appendChild(p), s.append(o, a, l, c, h, E), n.appendChild(s), document.body.appendChild(n);
  const v = (d) => {
    const y = H.indexOf(d);
    u.forEach(({ stage: x, dot: M, label: C, item: f }) => {
      const w = H.indexOf(x), b = x === d, S = w < y;
      M.style.background = b ? "#1677ff" : S ? "#52c41a" : "#d9d9d9", C.style.color = b ? "#1677ff" : S ? "#52c41a" : "#bfbfbf", f.style.fontWeight = b ? "600" : "400";
    });
  };
  return {
    update(d) {
      const y = Math.max(0, Math.min(1, d.progress));
      d.title && (o.textContent = d.title), a.textContent = d.fileName || "", a.style.display = d.fileName ? "block" : "none", m.textContent = d.message || "", g.textContent = `${Math.round(y * 100)}%`, E.textContent = d.detail || "", p.style.width = `${y * 100}%`, p.classList.toggle("univer-import-progress-bar-indeterminate", d.stage === "parsing" || d.stage === "calculating"), d.stage === "calculating" ? l.style.display = "none" : (l.style.display = "flex", v(d.stage));
    },
    close() {
      n.remove();
    }
  };
}
function we(e) {
  return new Promise((t) => {
    window.setTimeout(t, e);
  });
}
function be(e, t = 4e3) {
  return 1 - Math.exp(-e / t);
}
function Je(e, t, r) {
  return e + Math.max(0, Math.min(1, r)) * (t - e);
}
async function Xe(e, t, r) {
  const n = Date.now();
  let s = 0, o = !1;
  const a = (l, u) => {
    e.update({
      progress: Je(r.from, r.to, l),
      stage: r.stage,
      message: r.message,
      fileName: r.fileName,
      detail: r.detail
    });
  };
  a(0);
  const i = window.setInterval(() => {
    if (o)
      return;
    const l = Date.now() - n, u = be(l, 6e3) * 0.25;
    a(Math.max(s, u));
  }, 50);
  try {
    return await t((l) => {
      s = Math.max(s, Math.min(1, l)), a(s);
    });
  } finally {
    o = !0, window.clearInterval(i), a(1);
  }
}
async function Ce(e, t) {
  e.update({
    progress: 1,
    stage: "complete",
    message: t,
    detail: ""
  }), await we(500);
}
async function Qe(e, t, r) {
  var u;
  const n = (u = r.maxProgress) != null ? u : 0.15, s = Date.now();
  let o = !1, a = 0;
  const i = (c, m) => {
    e.update({
      progress: c,
      stage: "parsing",
      message: r.message,
      fileName: r.fileName,
      detail: m
    });
  };
  i(0);
  const l = () => {
    if (o)
      return;
    const c = Date.now() - s, m = be(c, 3500), g = n * (0.08 + 0.91 * m), h = c > 3e3 && g > n * 0.5 ? r.slowHint : void 0;
    i(g, h), a = window.requestAnimationFrame(l);
  };
  a = window.requestAnimationFrame(l);
  try {
    const c = await t();
    return i(n), c;
  } finally {
    o = !0, window.cancelAnimationFrame(a);
  }
}
async function Ae(e, t, r) {
  let n = 0, s = !1;
  e.update({
    progress: 0,
    stage: "calculating",
    title: r.title,
    message: r.message
  });
  const o = window.setInterval(() => {
    s || (n = Math.min(n + 0.018, 0.92), e.update({
      progress: n,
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
    }), await we(400), a;
  } finally {
    s = !0, window.clearInterval(o);
  }
}
function et(e) {
  var r;
  const t = (r = e.getFormula) == null ? void 0 : r.call(e);
  return !(t != null && t.executeCalculation) || !t.onCalculationResultApplied ? null : t;
}
async function tt(e) {
  const t = et(e);
  if (!t)
    return console.error("Formula engine is not available"), !1;
  const r = I(), n = ee(r.calculateFormulasTitle);
  try {
    return await Ae(
      n,
      async () => {
        t.executeCalculation(), await t.onCalculationResultApplied();
      },
      {
        message: r.calculatingMessage,
        completeMessage: r.calculateComplete
      }
    ), !0;
  } finally {
    n.close();
  }
}
var rt = Object.getOwnPropertyDescriptor, nt = (e, t, r, n) => {
  for (var s = n > 1 ? void 0 : n ? rt(t, r) : t, o = e.length - 1, a; o >= 0; o--)
    (a = e[o]) && (s = a(s) || s);
  return s;
}, F = (e, t) => (r, n) => t(r, n, e), U;
let K = (U = class extends ie {
  constructor(e, t, r, n, s) {
    super(), this._config = e, this._injector = t, this.menuManagerService = r, this.commandService = n, this.componentManager = s;
  }
  onStarting() {
    this.disposeWithMe(
      this.componentManager.register("CalculateFormulasIcon", Ee)
    );
    const e = "calculate-formulas-button", t = I(), r = {
      type: ce.OPERATION,
      id: e,
      handler: () => {
        const { univerAPI: s } = this._config;
        return s ? tt(s) : (console.error("Calculate formulas plugin is not initialized"), !1);
      }
    }, n = () => ({
      id: e,
      title: t.calculateFormulasMenuTitle,
      tooltip: t.calculateFormulasMenuTooltip,
      icon: "CalculateFormulasIcon",
      type: ue.BUTTON
    });
    this.menuManagerService.mergeMenu({
      [me.OTHERS]: {
        [e]: {
          order: 12,
          menuItemFactory: n
        }
      }
    }), this.commandService.registerCommand(r);
  }
}, D(U, "pluginName", "calculate-formulas-plugin"), U);
K = nt([
  F(1, O(le)),
  F(2, O(de)),
  F(3, O(J)),
  F(4, O(ge))
], K);
let L = null, j = null;
function st(e) {
  j = e;
}
function at() {
  if (!L) {
    if (!j)
      throw new Error(
        "Excel parse worker is not configured. Pass createExcelParseWorker to createUniverSheetsCore() or call configureExcelParseWorker()."
      );
    L = j();
  }
  return L;
}
function ot() {
  L && (L.terminate(), L = null);
}
function it() {
  ot(), j = null;
}
function ct() {
  return `excel-parse-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function ae(e) {
  return e.arrayBuffer().then((t) => new Promise((r, n) => {
    const s = at(), o = ct(), a = (c) => {
      const m = c.data;
      if (m.id === o) {
        if (s.removeEventListener("message", a), s.removeEventListener("error", i), m.type === "success") {
          r(m.data);
          return;
        }
        n(new Error(m.message));
      }
    }, i = (c) => {
      var g, h;
      s.removeEventListener("message", a), s.removeEventListener("error", i), s.removeEventListener("messageerror", l);
      const m = ((g = c.error) == null ? void 0 : g.message) || c.message || c.filename;
      n((h = c.error) != null ? h : new Error(m || "Excel parse worker failed to load or execute"));
    }, l = () => {
      s.removeEventListener("message", a), s.removeEventListener("error", i), s.removeEventListener("messageerror", l), n(new Error("Excel parse worker returned invalid message"));
    };
    s.addEventListener("message", a), s.addEventListener("error", i), s.addEventListener("messageerror", l);
    const u = {
      type: "parse",
      id: o,
      buffer: t,
      fileName: e.name
    };
    s.postMessage(u, [t]);
  }));
}
function lt(e) {
  return Object.keys(e).map(Number).filter((t) => !Number.isNaN(t)).sort((t, r) => t - r);
}
function ut(e, t) {
  const r = {};
  return t.forEach((n) => {
    const s = e[n];
    s && (r[n] = s);
  }), r;
}
async function mt(e, t) {
  const {
    unitId: r,
    subUnitId: n,
    cellData: s,
    batchRowSize: o = 50,
    yieldToMain: a
  } = t, i = e.get(J), l = lt(s);
  if (l.length === 0)
    return { success: !0 };
  const u = Math.ceil(l.length / o);
  for (let c = 0; c < u; c++) {
    const m = l.slice(c * o, (c + 1) * o), g = ut(s, m);
    if (!i.syncExecuteCommand(Fe.id, {
      unitId: r,
      subUnitId: n,
      cellValue: g
    }))
      return { success: !1 };
    a && await a(c + 1, u);
  }
  return { success: !0 };
}
function z(e) {
  return JSON.stringify(e);
}
function dt() {
  return new Promise((e) => {
    requestAnimationFrame(() => e());
  });
}
function gt(e) {
  return e.componentKey === "Chart" || !("source" in e) ? !0 : typeof e.source == "string" && e.source.startsWith("data:");
}
function Se(e) {
  const t = e.resources;
  return t != null && t.length && (e.resources = t.map((r) => {
    if (r.name !== "SHEET_DRAWING_PLUGIN" || typeof r.data != "string")
      return r;
    let n;
    try {
      n = JSON.parse(r.data);
    } catch {
      return r;
    }
    let s = !1;
    const o = {};
    return Object.entries(n).forEach(([a, i]) => {
      const l = i == null ? void 0 : i.data;
      if (!l)
        return;
      const u = {};
      Object.entries(l).forEach(([m, g]) => {
        gt(g) ? u[m] = g : s = !0;
      });
      const c = Object.keys(u);
      if (!c.length) {
        s = !0;
        return;
      }
      c.length !== Object.keys(l).length && (s = !0), o[a] = {
        data: u,
        order: c
      };
    }), s ? {
      ...r,
      data: JSON.stringify(o)
    } : r;
  })), e;
}
function $t(e) {
  var a, i, l;
  const t = { ...(a = e.styles) != null ? a : {} }, r = /* @__PURE__ */ new Map();
  Object.entries(t).forEach(([u, c]) => {
    c && r.set(z(c), u);
  });
  let n = Object.keys(t).length;
  const s = (u) => {
    if (!u.s || typeof u.s != "object")
      return;
    const c = z(u.s);
    let m = r.get(c);
    m || (m = `s_${n++}`, t[m] = u.s, r.set(c, m)), u.s = m;
  };
  return ((l = e.sheetOrder) != null ? l : Object.keys((i = e.sheets) != null ? i : {})).forEach((u) => {
    var m, g;
    const c = (g = (m = e.sheets) == null ? void 0 : m[u]) == null ? void 0 : g.cellData;
    c && Object.keys(c).forEach((h) => {
      const p = c[h];
      p && Object.keys(p).forEach((E) => {
        const v = p[Number(E)];
        v && s(v);
      });
    });
  }), e.styles = t, Se(e), e;
}
const pt = 80;
async function Z(e, t) {
  var l, u, c, m, g, h;
  const r = { ...(l = e.styles) != null ? l : {} }, n = /* @__PURE__ */ new Map();
  Object.entries(r).forEach(([p, E]) => {
    E && n.set(z(E), p);
  });
  let s = Object.keys(r).length;
  const o = (c = e.sheetOrder) != null ? c : Object.keys((u = e.sheets) != null ? u : {}), a = [];
  o.forEach((p) => {
    var v, d;
    const E = (d = (v = e.sheets) == null ? void 0 : v[p]) == null ? void 0 : d.cellData;
    E && Object.keys(E).forEach((y) => {
      a.push({ sheetId: p, rowKey: y });
    });
  });
  const i = Math.max(a.length, 1);
  for (let p = 0; p < a.length; p++) {
    const { sheetId: E, rowKey: v } = a[p], d = (h = (g = (m = e.sheets) == null ? void 0 : m[E]) == null ? void 0 : g.cellData) == null ? void 0 : h[v];
    d && Object.keys(d).forEach((y) => {
      const x = d[Number(y)];
      if (x != null && x.s && typeof x.s == "object") {
        const M = z(x.s);
        let C = n.get(M);
        C || (C = `s_${s++}`, r[C] = x.s, n.set(M, C)), x.s = C;
      }
    }), p % pt === 0 && (t == null || t((p + 1) / i), await dt());
  }
  return e.styles = r, Se(e), t == null || t(1), e;
}
function ft(e) {
  var n, s;
  const t = (s = e.sheetOrder) != null ? s : Object.keys((n = e.sheets) != null ? n : {}), r = {};
  return t.forEach((o) => {
    var i;
    const a = (i = e.sheets) == null ? void 0 : i[o];
    a && (r[o] = {
      ...a,
      cellData: {}
    });
  }), {
    ...e,
    sheetOrder: t,
    sheets: r
  };
}
function ht(e, t) {
  const r = Object.keys(e).length;
  return Math.max(1, Math.ceil(r / t));
}
async function xt(e, t, r, n = {}) {
  var E, v, d, y, x, M, C;
  const {
    batchRowSize: s = 50,
    optimizeStyles: o = !0,
    onProgress: a
  } = n, i = o ? await Z(r, (f) => {
    var w, b;
    a == null || a({
      progress: f * 0.05,
      sheetIndex: 0,
      totalSheets: (b = (w = r.sheetOrder) == null ? void 0 : w.length) != null ? b : 1,
      sheetName: "准备中",
      batchIndex: Math.round(f * 100),
      totalBatches: 100
    });
  }) : r, l = /* @__PURE__ */ new Map(), u = ft(i);
  (E = i.sheetOrder) == null || E.forEach((f) => {
    var b;
    const w = (b = i.sheets) == null ? void 0 : b[f];
    w != null && w.cellData && l.set(f, w.cellData);
  }), t.createWorkbook(u);
  const c = e.__getInjector(), m = String(u.id), g = (v = i.sheetOrder) != null ? v : Array.from(l.keys()), h = g.length, p = (f) => {
    a == null || a({
      ...f,
      totalSheets: h
    });
  };
  p({
    progress: 0,
    sheetIndex: 0,
    sheetName: (x = (y = i.sheets) == null ? void 0 : y[(d = g[0]) != null ? d : ""]) == null ? void 0 : x.name,
    batchIndex: 0,
    totalBatches: 1
  });
  for (let f = 0; f < g.length; f++) {
    const w = g[f], b = l.get(w), S = ((C = (M = i.sheets) == null ? void 0 : M[w]) == null ? void 0 : C.name) || w;
    if (!b) {
      p({
        progress: (f + 1) / h,
        sheetIndex: f + 1,
        sheetName: S
      });
      continue;
    }
    const k = ht(b, s);
    if (p({
      progress: f / h,
      sheetIndex: f + 1,
      sheetName: S,
      batchIndex: 0,
      totalBatches: k
    }), !(await mt(c, {
      unitId: m,
      subUnitId: w,
      cellData: b,
      batchRowSize: s,
      yieldToMain: async (T, N) => {
        const $ = T / N;
        p({
          progress: (f + $) / h,
          sheetIndex: f + 1,
          sheetName: S,
          batchIndex: T,
          totalBatches: N
        }), await new Promise((W) => {
          requestAnimationFrame(() => W());
        });
      }
    })).success)
      return !1;
    p({
      progress: (f + 1) / h,
      sheetIndex: f + 1,
      sheetName: S,
      batchIndex: k,
      totalBatches: k
    });
  }
  return !0;
}
const P = {
  parsingEnd: 0.15,
  preparingEnd: 0.2,
  loadingStart: 0.2,
  loadingEnd: 0.98
}, oe = {
  preparingEnd: 0.2,
  loadingStart: 0.2,
  loadingEnd: 0.98
};
function ve(e) {
  var n, s;
  const t = (n = e == null ? void 0 : e.getActiveWorkbook) == null ? void 0 : n.call(e), r = t == null ? void 0 : t.getId();
  r && ((s = e == null ? void 0 : e.disposeUnit) == null || s.call(e, r));
}
function yt(e, t) {
  return t.loadingStart + e * (t.loadingEnd - t.loadingStart);
}
async function Me(e, t) {
  var n, s;
  const r = I();
  return t.overlay ? Xe(
    t.overlay,
    async (o) => {
      o(0.05);
      const a = await Z(e, (i) => {
        o(0.05 + i * 0.85);
      });
      return o(1), a;
    },
    {
      from: t.preparingFrom,
      to: t.preparingTo,
      stage: "preparing",
      message: r.preparingMessage,
      fileName: t.displayName,
      detail: r.preparingDetail((s = (n = e.sheetOrder) == null ? void 0 : n.length) != null ? s : 0)
    }
  ) : Z(e);
}
async function ke(e, t, r, n) {
  var o;
  const s = I();
  return (o = n.onProgress) == null || o.call(n, n.stage.preparingEnd), xt(e, t, r, {
    batchRowSize: n.batchRowSize,
    optimizeStyles: !1,
    onProgress: (a) => {
      var u, c;
      const i = yt(a.progress, n.stage), l = [
        s.sheetProgress(a.sheetIndex, a.totalSheets, a.sheetName)
      ];
      a.batchIndex && a.totalBatches && l.push(s.batchProgress(a.batchIndex, a.totalBatches)), (u = n.overlay) == null || u.update({
        progress: i,
        stage: "loading",
        message: s.loadingMessage,
        fileName: n.displayName,
        detail: l.join("  |  ")
      }), (c = n.onProgress) == null || c.call(n, i);
    }
  });
}
async function Et(e, t, r, n = {}) {
  var l, u;
  const s = I(), o = (l = n.displayName) != null ? l : s.workbookDefaultName, i = n.showProgress !== !1 ? ee(s.importWorkbookTitle) : null;
  try {
    ve(t);
    const c = await Me(r, {
      overlay: i,
      displayName: o,
      preparingFrom: 0,
      preparingTo: oe.preparingEnd,
      onProgress: n.onProgress
    }), m = await ke(e, t, c, {
      overlay: i,
      displayName: o,
      batchRowSize: (u = n.batchRowSize) != null ? u : 50,
      stage: oe,
      onProgress: n.onProgress
    });
    return m && i && await Ce(i, s.importComplete), m;
  } finally {
    i == null || i.close();
  }
}
async function Te(e, t, r, n = {}) {
  var l, u;
  const s = I(), o = (l = n.displayName) != null ? l : r.name, i = n.showProgress !== !1 ? ee(s.importExcelTitle) : null;
  try {
    const c = i ? await Qe(
      i,
      () => ae(r),
      {
        message: s.parsingMessage,
        fileName: o,
        maxProgress: P.parsingEnd,
        slowHint: s.parsingSlowHint
      }
    ) : await ae(r);
    ve(t);
    const m = await Me(c, {
      overlay: i,
      displayName: o,
      preparingFrom: P.parsingEnd,
      preparingTo: P.preparingEnd,
      onProgress: n.onProgress
    }), g = await ke(e, t, m, {
      overlay: i,
      displayName: o,
      batchRowSize: (u = n.batchRowSize) != null ? u : 50,
      stage: P,
      onProgress: n.onProgress
    });
    return g && i && await Ce(i, s.importComplete), g;
  } finally {
    i == null || i.close();
  }
}
function wt() {
  return new Promise((e) => {
    const t = document.createElement("input");
    t.type = "file", t.accept = ".xlsx,.xls,.csv,.xlsm", t.click(), t.onchange = () => {
      var r, n;
      e((n = (r = t.files) == null ? void 0 : r[0]) != null ? n : null);
    }, t.oncancel = () => {
      e(null);
    };
  });
}
var bt = Object.getOwnPropertyDescriptor, Ct = (e, t, r, n) => {
  for (var s = n > 1 ? void 0 : n ? bt(t, r) : t, o = e.length - 1, a; o >= 0; o--)
    (a = e[o]) && (s = a(s) || s);
  return s;
}, _ = (e, t) => (r, n) => t(r, n, e), V;
let Y = (V = class extends ie {
  constructor(e, t, r, n, s) {
    super(), this._config = e, this._injector = t, this.menuManagerService = r, this.commandService = n, this.componentManager = s;
  }
  onStarting() {
    this.disposeWithMe(
      this.componentManager.register("ImportExcelIcon", ye)
    );
    const e = "import-excel-button", t = I(), r = {
      type: ce.OPERATION,
      id: e,
      handler: () => {
        const { univer: s, univerAPI: o, batchRowSize: a = 50 } = this._config;
        return !s || !o ? (console.error("Import Excel plugin is not initialized"), !1) : wt().then((i) => i ? Te(s, o, i, {
          batchRowSize: a
        }) : !1);
      }
    }, n = () => ({
      id: e,
      title: t.importExcelMenuTitle,
      tooltip: t.importExcelMenuTooltip,
      icon: "ImportExcelIcon",
      type: ue.BUTTON
    });
    this.menuManagerService.mergeMenu({
      [me.OTHERS]: {
        [e]: {
          order: 11,
          menuItemFactory: n
        }
      }
    }), this.commandService.registerCommand(r);
  }
}, D(V, "pluginName", "import-excel-plugin"), V);
Y = Ct([
  _(1, O(le)),
  _(2, O(de)),
  _(3, O(J)),
  _(4, O(ge))
], Y);
function St() {
  const t = /\/lib\/es\//.test(import.meta.url) ? "./excel-parse.worker.js" : "./excel-parse.worker.ts";
  return new URL(t, import.meta.url);
}
function vt() {
  return new Worker(St(), { type: "module" });
}
function Mt(e) {
  var t;
  return e ? typeof e == "string" ? (t = document.getElementById(e)) != null ? t : document.querySelector(e) : e : null;
}
function kt(e) {
  return e instanceof Worker ? e : null;
}
function Tt(e) {
  var r, n, s, o;
  const t = (s = (n = (r = e == null ? void 0 : e.getActiveWorkbook) == null ? void 0 : r.call(e)) == null ? void 0 : n.getId) == null ? void 0 : s.call(n);
  t && ((o = e == null ? void 0 : e.disposeUnit) == null || o.call(e, t));
}
function Ot(e) {
  var m, g;
  const {
    univer: t,
    univerAPI: r,
    container: n,
    formulaWorker: s,
    options: o = {}
  } = e, {
    clearContainer: a = !0,
    terminateExcelParseWorker: i = !0,
    terminateFormulaWorker: l = !0,
    removeImportOverlayStyles: u = !1
  } = o, c = Mt((m = o.container) != null ? m : n);
  return Ze(u), i && it(), l && s && s.terminate(), Tt(r), (g = r == null ? void 0 : r.dispose) == null || g.call(r), t.dispose(), a && c && c.replaceChildren(), !0;
}
function It(e) {
  var t;
  return e ? {
    toolbar: (t = e.show) != null ? t : !0,
    ribbonType: e.ribbonType,
    header: e.header,
    contextMenu: e.contextMenu,
    menu: e.menu
  } : {};
}
function Lt(e, t = !0) {
  return t ? (e == null ? void 0 : e.showImportButtons) !== !1 : !1;
}
function Bt(e) {
  const {
    locale: t = "zh-CN",
    workerURL: r,
    file: n,
    importExcelOptions: s,
    workbookData: o,
    importWorkbookDataOptions: a,
    enableExcelImport: i = !0,
    toolbar: l,
    batchRowSize: u = 50,
    createExcelParseWorker: c,
    plugins: m = [],
    presets: g = [],
    container: h = "app",
    sheets: p,
    formula: E,
    disableTextFormatAlert: v = !0,
    disableTextFormatMark: d = !0,
    ...y
  } = e, x = Lt(l, i), M = It(l);
  fe(t), st(c != null ? c : vt);
  const C = He(), f = {
    univer: void 0,
    univerAPI: void 0,
    batchRowSize: u
  }, w = {
    univerAPI: void 0
  }, b = [...m];
  x && b.push(
    [Y, f],
    [K, w]
  );
  const { univer: S, univerAPI: k } = Re({
    locale: he(t),
    locales: C,
    theme: We,
    presets: [
      Pe({
        container: h,
        workerURL: r,
        disableTextFormatAlert: v,
        disableTextFormatMark: d,
        ...M,
        sheets: {
          maxAutoHeightCount: 500,
          ...p
        },
        formula: {
          initialFormulaComputing: _e.NO_CALCULATION,
          ...E
        },
        ...y
      }),
      ...g
    ],
    plugins: b
  });
  x && (f.univer = S, f.univerAPI = k, w.univerAPI = k);
  const te = kt(r);
  let T = !1;
  const N = (R, B) => T ? (console.warn("[univer-presets-plus] importExcel ignored: instance already disposed"), Promise.resolve(!1)) : Te(S, k, R, {
    batchRowSize: u,
    ...B
  }), $ = n ? N(n, s) : void 0, W = (R, B) => T ? (console.warn("[univer-presets-plus] loadWorkbookData ignored: instance already disposed"), Promise.resolve(!1)) : Et(S, k, R, {
    batchRowSize: u,
    ...B
  }), Oe = o ? W(o, a) : void 0;
  return {
    univer: S,
    univerAPI: k,
    importExcel: N,
    importExcelTask: $,
    loadWorkbookData: W,
    loadWorkbookDataTask: Oe,
    dispose: (R) => {
      T || (T = !0, Ot({
        univer: S,
        univerAPI: k,
        container: h,
        formulaWorker: te,
        options: R
      }));
    },
    get disposed() {
      return T;
    },
    switchToEnglish: () => {
      T || se(S, "en-US");
    },
    switchToChinese: () => {
      T || se(S, "zh-CN");
    }
  };
}
export {
  K as CalculateFormulasButtonPlugin,
  Zt as CalculationMode,
  Y as ImportExcelButtonPlugin,
  Ut as LocaleType,
  Yt as UniverSheetsCorePreset,
  Ze as closeImportProgressOverlay,
  st as configureExcelParseWorker,
  vt as createDefaultExcelParseWorker,
  Vt as createUniver,
  Bt as createUniverSheetsCore,
  ft as createWorkbookShell,
  Gt as defaultTheme,
  ot as disposeExcelParseWorker,
  Ot as disposeSheetsCore,
  kt as extractWorkerInstance,
  et as getFormulaEngine,
  I as getImportMessages,
  zt as getPresetsPlusLocale,
  He as getSheetsCoreLocaleBundles,
  Te as importExcelWorkbook,
  Et as importWorkbookData,
  xt as loadWorkbookProgressively,
  qt as mergeLocales,
  $t as optimizeWorkbookData,
  Z as optimizeWorkbookDataAsync,
  ae as parseExcelFileInWorker,
  it as resetExcelParseWorkerFactory,
  Mt as resolveContainerElement,
  he as resolveLocaleType,
  It as resolveToolbarPresetConfig,
  Se as sanitizeWorkbookDrawingResources,
  wt as selectExcelFile,
  fe as setPresetsPlusLocale,
  Lt as shouldEnableExcelImportButtons,
  se as switchSheetsCoreLocale,
  tt as triggerFormulaCalculation
};
