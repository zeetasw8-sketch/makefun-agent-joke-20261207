// Funniest AI agent joke entry, apology plus invented citation.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'My agent apologized three times, cited a paper it invented, then finished the task it had already completed yesterday.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
