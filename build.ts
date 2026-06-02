import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { build as viteBuild, type LibraryFormats } from 'vite';

const root = process.cwd();

const entries = {
    index: path.resolve(root, 'src/index.ts'),
    worker: path.resolve(root, 'src/worker.ts'),
    'excel-parse.worker': path.resolve(root, 'src/excel-parse.worker.ts'),
};

const externalPackages = [
    '@univerjs/presets',
    '@univerjs/presets/preset-sheets-core',
    '@univerjs/presets/preset-sheets-core/locales/en-US',
    '@univerjs/presets/preset-sheets-core/locales/zh-CN',
    '@univerjs/presets/preset-sheets-core/worker',
    '@flowkscai/luckyexcel',
    '@univerjs/icons',
    'react',
    'react-dom',
    'react/jsx-runtime',
    'rxjs',
];

function isExternal(id: string) {
    return externalPackages.some((pkg) => id === pkg || id.startsWith(`${pkg}/`));
}

const umdGlobals: Record<string, string> = {
    react: 'React',
    'react-dom': 'ReactDOM',
    'react/jsx-runtime': 'jsxRuntime',
    rxjs: 'rxjs',
    '@univerjs/presets': 'UniverPresets',
    '@univerjs/presets/preset-sheets-core': 'UniverPresets/presetSheetsCore',
    '@univerjs/presets/preset-sheets-core/locales/en-US': 'UniverPresets/presetSheetsCore/locales/enUS',
    '@univerjs/presets/preset-sheets-core/locales/zh-CN': 'UniverPresets/presetSheetsCore/locales/zhCN',
    '@univerjs/presets/preset-sheets-core/worker': 'UniverPresets/presetSheetsCore/worker',
    '@flowkscai/luckyexcel': 'LuckyExcel',
    '@univerjs/icons': 'UniverIcons',
};

async function buildLib(format: LibraryFormats, outDir: string, emptyOutDir: boolean) {
    if (format === 'umd') {
        for (const [entryName, entryPath] of Object.entries(entries)) {
            await viteBuild({
                configFile: false,
                logLevel: 'warn',
                esbuild: {
                    tsconfigRaw: {
                        compilerOptions: {
                            experimentalDecorators: true,
                        },
                    },
                },
                build: {
                    outDir,
                    emptyOutDir: emptyOutDir && entryName === 'index',
                    lib: {
                        entry: { [entryName]: entryPath },
                        formats: ['umd'],
                        fileName: () => `${entryName}.js`,
                        name: 'UniverPresetsPlus',
                    },
                    rollupOptions: {
                        external: isExternal,
                        output: {
                            globals: umdGlobals,
                        },
                    },
                },
            });
        }
        return;
    }

    await viteBuild({
        configFile: false,
        logLevel: 'warn',
        esbuild: {
            tsconfigRaw: {
                compilerOptions: {
                    experimentalDecorators: true,
                },
            },
        },
        build: {
            outDir,
            emptyOutDir,
            lib: {
                entry: entries,
                formats: [format],
                fileName: (_format, entryName) => `${entryName}.js`,
            },
            rollupOptions: {
                external: isExternal,
                output: format === 'cjs'
                    ? { exports: 'named' }
                    : {},
            },
        },
    });
}

function copyStylesAsset() {
    const cssSrc = path.resolve(root, 'node_modules/@univerjs/presets/lib/styles/preset-sheets-core.css');
    const cssDest = path.resolve(root, 'lib/styles/preset-sheets-core.css');

    if (!fs.existsSync(cssSrc)) {
        throw new Error(`[presets-plus] Missing styles source: ${cssSrc}. Install @univerjs/presets first.`);
    }

    fs.mkdirSync(path.dirname(cssDest), { recursive: true });
    fs.copyFileSync(cssSrc, cssDest);
}

function emitTypes() {
    execSync('tsc --emitDeclarationOnly', { cwd: root, stdio: 'inherit' });
}

async function main() {
    await buildLib('es', path.resolve(root, 'lib/es'), true);
    await buildLib('cjs', path.resolve(root, 'lib/cjs'), true);
    await buildLib('umd', path.resolve(root, 'lib/umd'), true);
    emitTypes();
    copyStylesAsset();
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
