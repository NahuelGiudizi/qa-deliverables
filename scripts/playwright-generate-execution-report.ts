import * as fs from 'fs';
import * as path from 'path';

type JsonValue = null | boolean | number | string | JsonValue[] | { [k: string]: JsonValue };

type PlaywrightJsonReport = {
  suites?: any[];
  errors?: any[];
  stats?: {
    expected?: number;
    unexpected?: number;
    flaky?: number;
    skipped?: number;
    duration?: number;
  };
  config?: {
    projects?: Array<{ name?: string }>;
  };
};

type FlatTest = {
  id: string;
  titlePath: string[];
  location?: { file?: string; line?: number; column?: number };
  outcomes: Array<{ status?: string; duration?: number; error?: any }>; // results
};

function parseArgs(argv: string[]) {
  const args: Record<string, string> = {};
  for (let i = 2; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      args[key] = 'true';
    } else {
      args[key] = next;
      i++;
    }
  }

  const input = args['input'] || args['in'];
  const output = args['output'] || args['out'] || 'docs/TEST_EXECUTION_REPORT.md';

  if (!input) {
    throw new Error('Missing required --input <playwright-json-report-path>');
  }

  return {
    input,
    output,
    project: args['project'] || '',
    build: args['build'] || '',
    environment: args['env'] || args['environment'] || '',
    executionWindow: args['window'] || '',
    generatedBy: args['generatedBy'] || 'CI (Playwright)',
    reportDate: args['date'] || '',
    htmlReportUrl: args['htmlReportUrl'] || '',
    ciUrl: args['ciUrl'] || '',
    adoUrl: args['adoUrl'] || '',
  };
}

function safeReadJson(filePath: string): PlaywrightJsonReport {
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(raw) as JsonValue;
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Invalid Playwright JSON: expected object root');
  }
  return parsed as unknown as PlaywrightJsonReport;
}

function walkSuites(suites: any[], titlePath: string[] = []): FlatTest[] {
  const collected: FlatTest[] = [];
  for (const suite of suites || []) {
    const suiteTitle = typeof suite?.title === 'string' ? suite.title : '';
    const nextPath = suiteTitle ? [...titlePath, suiteTitle] : [...titlePath];

    // Specs can have tests
    for (const spec of suite?.specs || []) {
      const specTitle = typeof spec?.title === 'string' ? spec.title : '';
      const specPath = specTitle ? [...nextPath, specTitle] : [...nextPath];

      const tests = Array.isArray(spec?.tests) ? spec.tests : [];
      for (const test of tests) {
        const testTitle = typeof test?.title === 'string' ? test.title : '';
        const testPath = testTitle ? [...specPath, testTitle] : [...specPath];

        const results = Array.isArray(test?.results) ? test.results : [];
        const outcomes = results.map((r: any) => ({
          status: r?.status,
          duration: typeof r?.duration === 'number' ? r.duration : undefined,
          error: r?.error,
        }));

        const file = test?.location?.file || spec?.file || suite?.file;
        const line = test?.location?.line;
        const column = test?.location?.column;

        const id = `${file || 'unknown'}:${line || 0}:${column || 0}:${testPath.join(' > ')}`;

        collected.push({
          id,
          titlePath: testPath,
          location: { file, line, column },
          outcomes,
        });
      }
    }

    // Nested suites
    if (Array.isArray(suite?.suites) && suite.suites.length > 0) {
      collected.push(...walkSuites(suite.suites, nextPath));
    }
  }
  return collected;
}

function classifyTest(test: FlatTest): 'passed' | 'failed' | 'skipped' | 'flaky' | 'unknown' {
  const statuses = test.outcomes.map(o => String(o.status || ''));

  if (statuses.includes('failed') || statuses.includes('timedOut') || statuses.includes('interrupted')) return 'failed';
  if (statuses.includes('flaky')) return 'flaky';
  if (statuses.every(s => s === 'skipped') && statuses.length > 0) return 'skipped';
  if (statuses.every(s => s === 'passed') && statuses.length > 0) return 'passed';

  // Some reports store expected/unexpected differently; treat anything with mixed pass+fail as flaky.
  if (statuses.includes('passed') && statuses.includes('failed')) return 'flaky';

  return 'unknown';
}

function sumDurationMs(test: FlatTest): number {
  return test.outcomes.reduce((acc, o) => acc + (typeof o.duration === 'number' ? o.duration : 0), 0);
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
}

function firstErrorMessage(test: FlatTest): string {
  for (const outcome of test.outcomes) {
    const err = outcome.error;
    if (!err) continue;
    if (typeof err === 'string') return err;
    if (typeof err?.message === 'string') return err.message;
  }
  return '';
}

function truncate(text: string, maxLen: number): string {
  const t = (text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= maxLen) return t;
  return t.slice(0, maxLen - 1) + '…';
}

function mdLinkOrPlaceholder(label: string, url: string): string {
  if (!url) return '[link]';
  return `[${label}](${url})`;
}

function buildMarkdown(params: ReturnType<typeof parseArgs>, report: PlaywrightJsonReport, tests: FlatTest[]) {
  const byStatus = {
    passed: 0,
    failed: 0,
    skipped: 0,
    flaky: 0,
    unknown: 0,
  };

  const failures: FlatTest[] = [];
  const flakies: FlatTest[] = [];

  for (const t of tests) {
    const status = classifyTest(t);
    byStatus[status]++;
    if (status === 'failed') failures.push(t);
    if (status === 'flaky') flakies.push(t);
  }

  const total = tests.length;
  const passed = byStatus.passed;
  const failed = byStatus.failed;
  const skipped = byStatus.skipped;
  const flaky = byStatus.flaky;
  const durationMs = typeof report?.stats?.duration === 'number'
    ? report.stats.duration
    : tests.reduce((acc, t) => acc + sumDurationMs(t), 0);

  let overallStatus = 'PASS';
  if (failed > 0) overallStatus = 'FAIL';
  else if (flaky > 0) overallStatus = 'PASS WITH RISKS';

  const reportDate = params.reportDate || new Date().toISOString().slice(0, 10);

  const lines: string[] = [];
  lines.push('# Test Execution Report');
  lines.push('');
  lines.push('## Report Metadata');
  lines.push('');
  lines.push('| Field | Value |');
  lines.push('|---|---|');
  lines.push(`| Project | ${params.project || '[Project Name]'} |`);
  lines.push(`| Release / Build | ${params.build || '[Build]'} |`);
  lines.push(`| Environment | ${params.environment || '[Environment]'} |`);
  lines.push(`| Execution Window | ${params.executionWindow || '[Start -> End]'} |`);
  lines.push(`| Generated By | ${params.generatedBy} |`);
  lines.push(`| Report Date | ${reportDate} |`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Executive Summary');
  lines.push('');
  lines.push(`- Overall status: ${overallStatus}`);
  lines.push(`- Notes: ${failed > 0 ? 'Failures detected in automated execution.' : (flaky > 0 ? 'No failures, but flaky tests detected.' : 'All executed tests passed.')}`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Results Summary');
  lines.push('');
  lines.push('| Suite | Total | Passed | Failed | Skipped | Flaky | Duration |');
  lines.push('|---|---:|---:|---:|---:|---:|---|');
  lines.push(`| Playwright | ${total} | ${passed} | ${failed} | ${skipped} | ${flaky} | ${formatDuration(durationMs)} |`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Failed Tests');
  lines.push('');
  if (failures.length === 0) {
    lines.push('No failed tests.');
  } else {
    lines.push('| Test | Error | Location |');
    lines.push('|---|---|---|');
    for (const t of failures.slice(0, 50)) {
      const title = '`' + t.titlePath.join(' > ') + '`';
      const err = truncate(firstErrorMessage(t) || 'Failed', 180);
      const loc = t.location?.file ? `${t.location.file}${t.location.line ? ':' + t.location.line : ''}` : 'unknown';
      lines.push(`| ${title} | ${err} | ${loc} |`);
    }
    if (failures.length > 50) {
      lines.push('');
      lines.push(`(Showing first 50 of ${failures.length} failures.)`);
    }
  }
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Flaky Tests');
  lines.push('');
  if (flakies.length === 0) {
    lines.push('No flaky tests detected.');
  } else {
    lines.push('| Test | Notes |');
    lines.push('|---|---|');
    for (const t of flakies.slice(0, 50)) {
      const title = '`' + t.titlePath.join(' > ') + '`';
      lines.push(`| ${title} | Investigate stability (timeouts, selectors, environment). |`);
    }
  }
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Links');
  lines.push('');
  lines.push(`- Playwright HTML report: ${mdLinkOrPlaceholder('Playwright HTML', params.htmlReportUrl)}`);
  lines.push(`- CI run: ${mdLinkOrPlaceholder('CI', params.ciUrl)}`);
  lines.push(`- Azure DevOps test run: ${mdLinkOrPlaceholder('ADO', params.adoUrl)}`);
  lines.push('');

  return lines.join('\n');
}

function main() {
  const params = parseArgs(process.argv);
  const inputPath = path.resolve(process.cwd(), params.input);
  const outputPath = path.resolve(process.cwd(), params.output);

  const report = safeReadJson(inputPath);
  const tests = walkSuites(report.suites || []);

  const markdown = buildMarkdown(params, report, tests);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, markdown, 'utf8');

  // Minimal stdout output for pipelines
  console.log(`Wrote execution report: ${outputPath}`);
}

main();
