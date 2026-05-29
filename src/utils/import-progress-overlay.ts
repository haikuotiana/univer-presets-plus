import { getImportMessages } from '../i18n/messages';

export type ImportProgressStage = 'parsing' | 'preparing' | 'loading' | 'calculating' | 'complete';

export interface ImportProgressState {
    progress: number;
    stage: ImportProgressStage;
    title?: string;
    message?: string;
    detail?: string;
    fileName?: string;
}

export interface ImportProgressOverlay {
    update: (state: ImportProgressState) => void;
    close: () => void;
}

const STAGE_ORDER: ImportProgressStage[] = ['parsing', 'preparing', 'loading', 'calculating', 'complete'];

const OVERLAY_ID = 'univer-import-progress-overlay';
const STYLE_ID = 'univer-import-progress-overlay-style';

export function closeImportProgressOverlay(removeStyles = false) {
    document.getElementById(OVERLAY_ID)?.remove();
    if (removeStyles) {
        document.getElementById(STYLE_ID)?.remove();
    }
}

function ensureOverlayStyles() {
    if (document.getElementById(STYLE_ID)) {
        return;
    }

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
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
    `;
    document.head.appendChild(style);
}

export function createImportProgressOverlay(defaultTitle?: string): ImportProgressOverlay {
    ensureOverlayStyles();
    const messages = getImportMessages();

    const existing = document.getElementById(OVERLAY_ID);
    existing?.remove();

    const overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.style.cssText = [
        'position:fixed',
        'inset:0',
        'z-index:10000',
        'background:rgba(0,0,0,0.45)',
        'display:flex',
        'align-items:center',
        'justify-content:center',
    ].join(';');

    const panel = document.createElement('div');
    panel.style.cssText = [
        'width:420px',
        'padding:24px',
        'border-radius:10px',
        'background:#fff',
        'box-shadow:0 12px 32px rgba(0,0,0,0.16)',
        'box-sizing:border-box',
    ].join(';');

    const titleEl = document.createElement('div');
    titleEl.textContent = defaultTitle ?? messages.importExcelTitle;
    titleEl.style.cssText = 'font-size:16px;font-weight:600;color:#1f1f1f;';

    const fileNameEl = document.createElement('div');
    fileNameEl.style.cssText = 'margin-top:6px;font-size:12px;color:#8c8c8c;word-break:break-all;';

    const stageLabels: Record<string, string> = {
        parsing: messages.stageParsing,
        preparing: messages.stagePreparing,
        loading: messages.stageLoading,
    };

    const stageRow = document.createElement('div');
    stageRow.style.cssText = 'display:flex;gap:8px;margin:18px 0 14px;flex-wrap:wrap;';

    const stageEls = STAGE_ORDER.filter((stage) => stage !== 'complete' && stage !== 'calculating').map((stage) => {
        const item = document.createElement('div');
        item.dataset.stage = stage;
        item.style.cssText = [
            'display:flex',
            'align-items:center',
            'gap:6px',
            'font-size:12px',
            'color:#bfbfbf',
        ].join(';');

        const dot = document.createElement('span');
        dot.style.cssText = 'width:8px;height:8px;border-radius:50%;background:#d9d9d9;display:inline-block;';

        const label = document.createElement('span');
        label.textContent = stageLabels[stage] ?? stage;

        item.append(dot, label);
        stageRow.appendChild(item);
        return { stage, item, dot, label };
    });

    const progressHeader = document.createElement('div');
    progressHeader.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;';

    const messageEl = document.createElement('div');
    messageEl.style.cssText = 'font-size:14px;color:#434343;';

    const percentEl = document.createElement('div');
    percentEl.style.cssText = 'font-size:14px;font-weight:600;color:#1677ff;min-width:42px;text-align:right;';

    progressHeader.append(messageEl, percentEl);

    const track = document.createElement('div');
    track.style.cssText = 'position:relative;height:10px;border-radius:999px;background:#f0f0f0;overflow:hidden;';

    const bar = document.createElement('div');
    bar.style.cssText = 'position:relative;height:100%;width:0;border-radius:999px;background:#1677ff;transition:width 0.12s linear;overflow:hidden;';

    const detailEl = document.createElement('div');
    detailEl.style.cssText = 'margin-top:10px;font-size:12px;color:#8c8c8c;min-height:18px;';

    track.appendChild(bar);
    panel.append(titleEl, fileNameEl, stageRow, progressHeader, track, detailEl);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const renderStages = (stage: ImportProgressStage) => {
        const activeIndex = STAGE_ORDER.indexOf(stage);
        stageEls.forEach(({ stage: itemStage, dot, label, item }) => {
            const itemIndex = STAGE_ORDER.indexOf(itemStage);
            const isActive = itemStage === stage;
            const isDone = itemIndex < activeIndex;

            dot.style.background = isActive ? '#1677ff' : isDone ? '#52c41a' : '#d9d9d9';
            label.style.color = isActive ? '#1677ff' : isDone ? '#52c41a' : '#bfbfbf';
            item.style.fontWeight = isActive ? '600' : '400';
        });
    };

    return {
        update(state) {
            const normalized = Math.max(0, Math.min(1, state.progress));

            if (state.title) {
                titleEl.textContent = state.title;
            }

            fileNameEl.textContent = state.fileName || '';
            fileNameEl.style.display = state.fileName ? 'block' : 'none';

            messageEl.textContent = state.message || '';
            percentEl.textContent = `${Math.round(normalized * 100)}%`;
            detailEl.textContent = state.detail || '';

            bar.style.width = `${normalized * 100}%`;
            bar.classList.toggle('univer-import-progress-bar-indeterminate', state.stage === 'parsing' || state.stage === 'calculating');

            if (state.stage === 'calculating') {
                stageRow.style.display = 'none';
            } else {
                stageRow.style.display = 'flex';
                renderStages(state.stage);
            }
        },
        close() {
            overlay.remove();
        },
    };
}

function wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
        window.setTimeout(resolve, ms);
    });
}

function asymptoticRatio(elapsedMs: number, timeConstant = 4000): number {
    return 1 - Math.exp(-elapsedMs / timeConstant);
}

function mapSegmentProgress(from: number, to: number, ratio: number): number {
    return from + Math.max(0, Math.min(1, ratio)) * (to - from);
}

export async function runWithSegmentProgress<T>(
    overlay: ImportProgressOverlay,
    task: (report: (ratio: number) => void) => Promise<T>,
    options: {
        from: number;
        to: number;
        stage: ImportProgressStage;
        message: string;
        fileName?: string;
        detail?: string;
    },
): Promise<T> {
    const startTime = Date.now();
    let taskRatio = 0;
    let stopped = false;

    const render = (ratio: number, detail?: string) => {
        overlay.update({
            progress: mapSegmentProgress(options.from, options.to, ratio),
            stage: options.stage,
            message: options.message,
            fileName: options.fileName,
            detail: detail ?? options.detail,
        });
    };

    render(0);

    const timer = window.setInterval(() => {
        if (stopped) {
            return;
        }
        const elapsed = Date.now() - startTime;
        const fallbackRatio = asymptoticRatio(elapsed, 6000) * 0.25;
        render(Math.max(taskRatio, fallbackRatio));
    }, 50);

    try {
        return await task((ratio) => {
            taskRatio = Math.max(taskRatio, Math.min(1, ratio));
            render(taskRatio);
        });
    } finally {
        stopped = true;
        window.clearInterval(timer);
        render(1);
    }
}

export async function showImportCompleteState(
    overlay: ImportProgressOverlay,
    message: string,
): Promise<void> {
    overlay.update({
        progress: 1,
        stage: 'complete',
        message,
        detail: '',
    });
    await wait(500);
}

export async function runWithParsingProgress<T>(
    overlay: ImportProgressOverlay,
    task: () => Promise<T>,
    options: {
        message: string;
        fileName?: string;
        maxProgress?: number;
        slowHint?: string;
    },
): Promise<T> {
    const maxProgress = options.maxProgress ?? 0.15;
    const startTime = Date.now();
    let stopped = false;
    let rafId = 0;

    const render = (progress: number, detail?: string) => {
        overlay.update({
            progress,
            stage: 'parsing',
            message: options.message,
            fileName: options.fileName,
            detail,
        });
    };

    render(0);

    const tick = () => {
        if (stopped) {
            return;
        }
        const elapsed = Date.now() - startTime;
        const ratio = asymptoticRatio(elapsed, 3500);
        const progress = maxProgress * (0.08 + 0.91 * ratio);
        const detail = elapsed > 3000 && progress > maxProgress * 0.5
            ? options.slowHint
            : undefined;
        render(progress, detail);
        rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    try {
        const result = await task();
        render(maxProgress);
        return result;
    } finally {
        stopped = true;
        window.cancelAnimationFrame(rafId);
    }
}

export async function runWithCalculatingProgress<T>(
    overlay: ImportProgressOverlay,
    task: () => Promise<T>,
    options: {
        title?: string;
        message: string;
        completeMessage: string;
    },
): Promise<T> {
    let progress = 0;
    let stopped = false;

    overlay.update({
        progress: 0,
        stage: 'calculating',
        title: options.title,
        message: options.message,
    });

    const timer = window.setInterval(() => {
        if (stopped) {
            return;
        }
        progress = Math.min(progress + 0.018, 0.92);
        overlay.update({
            progress,
            stage: 'calculating',
            title: options.title,
            message: options.message,
        });
    }, 150);

    try {
        const result = await task();
        overlay.update({
            progress: 1,
            stage: 'complete',
            title: options.title,
            message: options.completeMessage,
        });
        await wait(400);
        return result;
    } finally {
        stopped = true;
        window.clearInterval(timer);
    }
}
