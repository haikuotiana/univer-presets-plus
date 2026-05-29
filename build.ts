import path from 'node:path';
import process from 'node:process';
import fs from 'fs-extra';
import { build } from '@univerjs-infra/shared/vite';

const __dirname = process.cwd();

async function copyStylesAsset() {
    const cssSrc = path.resolve(__dirname, 'node_modules/@univerjs/presets/lib/styles/preset-sheets-core.css');
    const cssDest = path.resolve(__dirname, 'lib/styles/preset-sheets-core.css');

    if (!fs.existsSync(cssSrc)) {
        throw new Error(`[presets-plus] Missing styles source: ${cssSrc}. Run pnpm --filter @univerjs/presets build first.`);
    }

    fs.ensureDirSync(path.dirname(cssDest));
    fs.copyFileSync(cssSrc, cssDest);
}

build({
    umdDeps: [],
    extraEntry: {
        'excel-parse.worker': path.resolve(__dirname, 'src/excel-parse.worker.ts'),
    },
}).then(() => copyStylesAsset());
