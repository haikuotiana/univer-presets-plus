# univer-presets-plus

基于 [Univer Presets](https://github.com/dream-num/univer-presets) 的 Sheets Core 增强封装，主要解决 **大文件 Excel 导入、解析与渲染卡顿** 问题，并内置 **中英文切换**。

## 安装

```bash
pnpm add univer-presets-plus @univerjs/presets react react-dom rxjs
```

## 快速开始

```typescript
import { createUniverSheetsCore } from 'univer-presets-plus';
import 'univer-presets-plus/styles';

const { univerAPI, importExcel, switchToEnglish, switchToChinese } = createUniverSheetsCore({
    locale: 'zh-CN',
    container: 'app',
    workerURL: new Worker(
        new URL('univer-presets-plus/worker', import.meta.url),
        { type: 'module' },
    ),
    // 可选：不传则自动使用包内 excel-parse.worker.js
    // createExcelParseWorker: () => new Worker(
    //     new URL('univer-presets-plus/excel-parse.worker', import.meta.url),
    //     { type: 'module' },
    // ),
    batchRowSize: 50,
    toolbar: {
        show: true,
        ribbonType: 'classic', // classic | simple | collapsed
        showImportButtons: true,
        // menu: { 'sheet.command.set-range-bold': { hidden: true } },
    },
});

univerAPI.createWorkbook({ name: 'Sheet1' });
```

## 工作簿数据加载（支持直接传入 workbookData）

适用于已从接口或其它方式拿到 Univer 工作簿快照（`WorkbookSnapshot`）、无需再走 Excel 解析的场景。

### 创建时传入 workbookData（自动加载）

```typescript
const workbookData: WorkbookSnapshot = /* 来自接口或已有数据 */;

const { loadWorkbookDataTask } = createUniverSheetsCore({
    workbookData,
    importWorkbookDataOptions: { batchRowSize: 50 },
    workerURL: /* ... */,
});

const success = await loadWorkbookDataTask;
```

### 创建后传入 workbookData

```typescript
const { loadWorkbookData } = createUniverSheetsCore({ /* ... */ });

await loadWorkbookData(workbookData);
await loadWorkbookData(anotherSnapshot, {
    displayName: '报表-2024',
    onProgress: (p) => console.log(p),
    showProgress: false, // 不显示进度浮层
});
```

### 底层 API

```typescript
import { importWorkbookData, type WorkbookSnapshot } from 'univer-presets-plus';

await importWorkbookData(univer, univerAPI, workbookData, { batchRowSize: 50 });
```

## Excel 导入（支持 File 参数）

### 创建时传入 file（自动导入）

```typescript
const file: File = /* 来自 input、拖拽或接口下载 */;

const { importExcelTask } = createUniverSheetsCore({
    file,
    importExcelOptions: { batchRowSize: 50 },
    workerURL: /* ... */,
    createExcelParseWorker: /* ... */,
});

const success = await importExcelTask;
```

### 创建后传入 file

```typescript
const { importExcel } = createUniverSheetsCore({ /* ... */ });

await importExcel(file);
await importExcel(anotherFile, { onProgress: (p) => console.log(p) });
```

### 工具栏按钮（默认开启）

`enableExcelImport: true` 时注册「导入 Excel」「计算公式」按钮（通过文件选择器选文件）。

### 底层 API

```typescript
import {
    importExcelWorkbook,
    selectExcelFile,
} from 'univer-presets-plus';

const file = await selectExcelFile();
if (file) {
    await importExcelWorkbook(univer, univerAPI, file, { batchRowSize: 50 });
}
```

## 工具栏配置 `toolbar`

| 字段 | 类型 | 说明 |
|------|------|------|
| `show` | `boolean` | 是否显示工具栏，默认 `true` |
| `ribbonType` | `'classic' \| 'simple' \| 'collapsed'` | 工具栏布局 |
| `header` | `boolean` | 是否显示顶栏 |
| `contextMenu` | `boolean` | 是否显示右键菜单 |
| `menu` | `Record<string, { hidden?: boolean; disabled?: boolean }>` | 按 command id 隐藏/禁用菜单项 |
| `showImportButtons` | `boolean` | 是否显示「导入 Excel」「计算公式」按钮 |

```typescript
createUniverSheetsCore({
    toolbar: {
        ribbonType: 'collapsed',
        menu: {
            'sheet.command.set-range-bold': { hidden: true },
        },
        showImportButtons: true,
    },
});
```

## 中英文切换

```typescript
switchToEnglish();
switchToChinese();
// 或
import { switchSheetsCoreLocale } from 'univer-presets-plus';
switchSheetsCoreLocale(univer, 'en-US');
```

## Worker 配置（Vite 推荐）

```typescript
import ExcelParseWorker from 'univer-presets-plus/excel-parse.worker?worker';

createUniverSheetsCore({
    createExcelParseWorker: () => new ExcelParseWorker(),
});
```

## API

| 导出 | 说明 |
|------|------|
| `createUniverSheetsCore` | 创建实例；可选 `file` / `workbookData` 自动导入或加载 |
| `importExcel` | 返回方法：`(file: File) => Promise<boolean>` |
| `importExcelTask` | 创建时传 `file` 时的导入 Promise |
| `loadWorkbookData` | 返回方法：`(data: WorkbookSnapshot) => Promise<boolean>` |
| `loadWorkbookDataTask` | 创建时传 `workbookData` 时的加载 Promise |
| `switchSheetsCoreLocale` | 运行时切换中/英 |
| `importExcelWorkbook` | 底层 Excel 渐进式导入 |
| `importWorkbookData` | 底层工作簿快照渐进式加载 |

## 销毁与内存释放

组件卸载或路由离开时**必须**调用 `dispose()`，否则会残留 Worker、DOM 和 Univer 实例。

```typescript
const sheetsCore = createUniverSheetsCore({ /* ... */ });

// 离开页面 / 关闭弹窗时
sheetsCore.dispose();
```

### Vue 3 示例

```vue
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { createUniverSheetsCore } from 'univer-presets-plus';
import 'univer-presets-plus/styles';

const containerRef = ref<HTMLElement>();
let sheetsCore: ReturnType<typeof createUniverSheetsCore> | null = null;

onMounted(() => {
  if (!containerRef.value) return;
  containerRef.value.id = 'univer-app';

  sheetsCore = createUniverSheetsCore({
    container: 'univer-app',
    workerURL: new Worker(new URL('univer-presets-plus/worker', import.meta.url), { type: 'module' }),
    createExcelParseWorker: () => new Worker(new URL('univer-presets-plus/excel-parse.worker', import.meta.url), { type: 'module' }),
  });
  sheetsCore.univerAPI.createWorkbook({ name: 'Sheet1' });
});

onUnmounted(() => {
  sheetsCore?.dispose();
  sheetsCore = null;
});
</script>

<template>
  <div ref="containerRef" class="univer-wrap" />
</template>
```

### React 示例

```tsx
useEffect(() => {
  const sheetsCore = createUniverSheetsCore({ container: 'univer-app', /* ... */ });
  sheetsCore.univerAPI.createWorkbook({ name: 'Sheet1' });
  return () => {
    sheetsCore.dispose();
  };
}, []);
```

### dispose 可选参数

| 参数 | 默认 | 说明 |
|------|------|------|
| `clearContainer` | `true` | 清空挂载容器 DOM |
| `terminateExcelParseWorker` | `true` | 终止 Excel 解析 Worker |
| `terminateFormulaWorker` | `true` | 终止公式 Worker（需 workerURL 为 Worker 实例） |
| `removeImportOverlayStyles` | `false` | 移除导入进度浮层注入的 style |

也可单独调用底层 API：

```typescript
import { disposeSheetsCore, closeImportProgressOverlay } from 'univer-presets-plus';

disposeSheetsCore({ univer, univerAPI, formulaWorker, container: 'app' });
closeImportProgressOverlay();
```

## 本地 link 验证

在 monorepo 根目录：

```bash
pnpm link:local
```

按终端提示，在业务项目中 `pnpm add <输出的.tgz 绝对路径>`。

## 构建与发布

```bash
cd packages/presets-plus && pnpm build:preset && pnpm publish
```
