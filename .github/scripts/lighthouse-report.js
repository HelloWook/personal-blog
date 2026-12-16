// Lighthouse CI 결과(.lighthouseci)를 마크다운 표로 만들어 PR 코멘트와 잡 요약에 남긴다.
const fs = require('fs');

const MARKER = '<!-- lighthouse-ci-bot -->';
// autorun 뒤 `lhci upload --target=filesystem` 이 대표 실행(중앙값)을 골라 manifest 를 쓴다.
const MANIFEST_PATH = '.lighthouseci/reports/manifest.json';
// temporary-public-storage 업로드가 남기는 URL → 공개 보고서 링크
const LINKS_PATH = '.lighthouseci/links.json';

const CATEGORIES = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['best-practices', 'Best Practices'],
  ['seo', 'SEO'],
];

const METRICS = [
  ['first-contentful-paint', 'FCP'],
  ['largest-contentful-paint', 'LCP'],
  ['total-blocking-time', 'TBT'],
  ['cumulative-layout-shift', 'CLS'],
  ['speed-index', 'SI'],
];

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

const scoreCell = (score) => {
  const value = Math.round(score * 100);
  const badge = value >= 90 ? '🟢' : value >= 50 ? '🟠' : '🔴';
  return `${badge} ${value}`;
};

const buildReport = ({ manifestPath = MANIFEST_PATH, linksPath = LINKS_PATH } = {}) => {
  const allRuns = readJson(manifestPath);
  const runs = allRuns.filter((run) => run.isRepresentativeRun);
  const links = fs.existsSync(linksPath) ? readJson(linksPath) : {};

  const scoreRows = runs.map((run) => {
    const page = new URL(run.url).pathname;
    const report = links[run.url] ? `[보고서](${links[run.url]})` : '-';
    return `| \`${page}\` | ${CATEGORIES.map(([key]) => scoreCell(run.summary[key])).join(' | ')} | ${report} |`;
  });

  const metricRows = runs.map((run) => {
    const { audits } = readJson(run.jsonPath);
    const page = new URL(run.url).pathname;
    return `| \`${page}\` | ${METRICS.map(([id]) => audits[id].displayValue).join(' | ')} |`;
  });

  return [
    MARKER,
    '## 🔦 Lighthouse 결과',
    '',
    `| 페이지 | ${CATEGORIES.map(([, label]) => label).join(' | ')} | 상세 |`,
    `| --- | ${CATEGORIES.map(() => ':---:').join(' | ')} | :---: |`,
    ...scoreRows,
    '',
    '<details><summary>핵심 지표 (Core Web Vitals)</summary>',
    '',
    `| 페이지 | ${METRICS.map(([, label]) => label).join(' | ')} |`,
    `| --- | ${METRICS.map(() => ':---:').join(' | ')} |`,
    ...metricRows,
    '',
    '</details>',
    '',
    `<sub>모바일 에뮬레이션 · 페이지당 ${allRuns.length / runs.length}회 측정의 중앙값 · 보고서 링크는 며칠 뒤 만료돼요</sub>`,
  ].join('\n');
};

module.exports = async ({ github, context, core }) => {
  const body = buildReport();
  await core.summary.addRaw(body).write();

  const pr = context.payload.pull_request;
  if (!pr) return;

  const { owner, repo } = context.repo;
  // 포크·Dependabot PR의 토큰은 읽기 전용이라 코멘트를 쓸 수 없다. 결과는 잡 요약에만 남긴다.
  if (pr.head.repo.full_name !== `${owner}/${repo}` || context.actor === 'dependabot[bot]') return;

  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: pr.number });
  const previous = comments.find((comment) => comment.body?.startsWith(MARKER));

  if (previous) {
    await github.rest.issues.updateComment({ owner, repo, comment_id: previous.id, body });
  } else {
    await github.rest.issues.createComment({ owner, repo, issue_number: pr.number, body });
  }
};

module.exports.buildReport = buildReport;
