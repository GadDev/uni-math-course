// Markdown validation adapted from the GadDev repository playbook (MIT; copyright 2026 GadDev).
import { readdir, readFile, stat, realpath } from 'node:fs/promises';
import { resolve, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { printableChapters } from '../src/lib/printable-exercises.ts';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ignored = new Set([
  '.git',
  'node_modules',
  '.astro',
  '.test-build',
  '.vercel',
  'dist',
  'coverage',
  'playwright-report',
  'test-results',
]);
const required = [
  'README.md',
  'LICENSE',
  'CONTRIBUTING.md',
  'CODE_OF_CONDUCT.md',
  'SECURITY.md',
  'CHANGELOG.md',
  'AGENTS.md',
  'CLAUDE.md',
  'CONTENT_LICENSE.md',
  '.github/CODEOWNERS',
  '.github/PULL_REQUEST_TEMPLATE.md',
  '.github/workflows/check.yml',
  '.github/dependabot.yml',
  '.github/ISSUE_TEMPLATE/config.yml',
  '.github/ISSUE_TEMPLATE/bug_report.yml',
  '.github/ISSUE_TEMPLATE/feature_request.yml',
  '.github/ISSUE_TEMPLATE/content_correction.yml',
  'docs/REPOSITORY_SETUP.md',
];
const tick = String.fromCharCode(96);
const fencePattern = new RegExp('^ {0,3}(' + tick + '{3,}|~{3,})(.*)$');
const codePattern = new RegExp('(' + tick + '+).*?\\1', 'g');
const definitionPattern = /^ {0,3}\[([^\]]+)\]:\s*(<[^>]+>|\S+)/;
const inlineLink =
  /!?\[[^\]\n]+\]\((<[^>\n]+>|[^\s)]+)(?:\s+["'][^\n]*?["'])?\)/g;
const referenceLink = /!?\[([^\]\n]+)\]\[([^\]\n]*)\]/g;
const labelKey = (text: string) =>
  text.trim().replace(/\s+/g, ' ').toLowerCase();
const printableExerciseAnchors = new Set([
  'main',
  'revision-pdfs',
  'revision-pdfs-title',
  'how-to-use',
  'printable-how-title',
  ...printableChapters.flatMap(({ id }) => [id, `${id}-title`]),
]);
async function walk(path: string): Promise<string[]> {
  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = resolve(path, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.isFile() && /^\.mdx?$/.test(extname(full).toLowerCase()))
      files.push(full);
  }
  return files.sort();
}
export async function validateRepository(
  requested = root,
  mandatory = required,
) {
  // Resolve once so every path comparison uses real paths (macOS temp dirs are symlinks).
  const directory = await realpath(requested);
  const errors = [];
  const exists = async (path: string) => {
    try {
      return await stat(path);
    } catch {
      return null;
    }
  };
  for (const name of mandatory)
    if (!(await exists(resolve(directory, name)))?.isFile())
      errors.push(name + ': required file is missing');
  const planning = ['CONSTITUTION', 'ROADMAP', 'TECHSTACK'].map((name) =>
    resolve(directory, 'docs', name + '.md'),
  );
  if ((await Promise.all(planning.map(exists))).some(Boolean)) {
    for (const path of planning)
      if (
        !(await exists(path))?.isFile() ||
        !(await readFile(path, 'utf8')).trim()
      )
        errors.push(
          relative(directory, path) + ': planning file missing or empty',
        );
  }
  const files = await walk(directory);
  const documents = new Map<
    string,
    {
      anchors: Set<string>;
      definitions: Map<string, string>;
      visible: [number, string][];
    }
  >();
  for (const path of files) {
    const text = await readFile(path, 'utf8');
    const name = relative(directory, path);
    if (!text.endsWith('\n')) errors.push(name + ': missing final newline');
    const anchors = new Set<string>(),
      definitions = new Map<string, string>(),
      visible: [number, string][] = [];
    let fence: { char: string; length: number; number: number } | null = null,
      h1 = 0;
    for (const [index, line] of text.split('\n').entries()) {
      const number = index + 1;
      const marker = line.match(fencePattern);
      if (fence) {
        if (
          marker &&
          marker[1]![0] === fence.char &&
          marker[1]!.length >= fence.length &&
          !marker[2]!.trim()
        )
          fence = null;
        continue;
      }
      if (marker) {
        fence = { char: marker[1]![0]!, length: marker[1]!.length, number };
        continue;
      }
      if (line.includes('\t'))
        errors.push(name + ':' + number + ': tab outside a code fence');
      const spaces = line.length - line.trimEnd().length;
      if (spaces && spaces !== 2)
        errors.push(name + ':' + number + ': trailing whitespace');
      visible.push([number, line]);
      for (const explicit of line.matchAll(
        /<[a-z][^>]*\bid=(["'])([^"']+)\1/gi,
      ))
        anchors.add(explicit[2]!);
      const heading = line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*$/);
      if (heading) {
        if (heading[1]!.length === 1) h1++;
        const title = heading[2]!
          .replace(/\s+#+\s*$/, '')
          .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
        const base = title
          .toLowerCase()
          .replace(/[^\p{L}\p{N}_\- ]/gu, '')
          .replaceAll(' ', '-');
        let slug = base,
          suffix = 0;
        while (anchors.has(slug)) slug = base + '-' + ++suffix;
        anchors.add(slug);
      }
      const definition = line.match(definitionPattern);
      if (definition)
        definitions.set(
          labelKey(definition[1]!),
          definition[2]!.replace(/^<|>$/g, ''),
        );
    }
    if (fence) errors.push(name + ':' + fence.number + ': unclosed code fence');
    if (h1 !== 1)
      errors.push(name + ': expected one top-level heading, found ' + h1);
    documents.set(path, { anchors, definitions, visible });
  }
  async function checkTarget(path: string, number: number, target: string) {
    target = target.replace(/^<|>$/g, '');
    if (/^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith('//')) return;
    const location = relative(directory, path) + ':' + number + ': ';
    const hash = target.indexOf('#');
    const fragment = hash < 0 ? '' : target.slice(hash + 1);
    const raw = (hash < 0 ? target : target.slice(0, hash)).split('?')[0];
    let urlPath, anchor;
    try {
      urlPath = decodeURIComponent(raw!);
      anchor = decodeURIComponent(fragment);
    } catch {
      errors.push(location + 'malformed link: ' + target);
      return;
    }
    let dest = !urlPath
      ? path
      : resolve(
          urlPath.startsWith('/') ? directory : dirname(path),
          urlPath.replace(/^\/+/, ''),
        );
    let present = await exists(dest);
    // Public reading routes are generated from a single Markdown/MDX source.
    // Resolve only this exact route shape; arbitrary missing routes still fail.
    const lessonRoute = urlPath.match(/^\/(fr|en)\/lessons\/(L\d{2})\/$/);
    if (!present && lessonRoute) {
      const sources = await Promise.all(
        ['md', 'mdx'].map(async (extension) => {
          const source = resolve(
            directory,
            'content/lessons',
            lessonRoute[2]!,
            `${lessonRoute[1]}.${extension}`,
          );
          return { source, info: await exists(source) };
        }),
      );
      const found = sources.filter((source) => source.info?.isFile());
      if (found.length === 1) {
        dest = found[0]!.source;
        present = found[0]!.info;
      }
    }
    // Locale-prefixed chapter pages and their LZW workshop are real Astro
    // sources. Do not treat arbitrary application URLs as valid links.
    const chapterRoute = urlPath.match(
      /^\/(fr|en)\/chapters\/(C\d{2})(\/lzw)?\/$/,
    );
    if (!present && chapterRoute) {
      const source = resolve(
        directory,
        'src/pages/[locale]/chapters',
        `${chapterRoute[2]}${chapterRoute[3] ?? ''}.astro`,
      );
      const info = await exists(source);
      if (info?.isFile()) {
        dest = source;
        present = info;
      }
    }
    const printableExerciseRoute = /^\/(fr|en)\/exercises\/$/.test(urlPath);
    if (!present && printableExerciseRoute) {
      const source = resolve(directory, 'src/pages/[locale]/exercises.astro');
      const info = await exists(source);
      if (info?.isFile()) {
        dest = source;
        present = info;
      }
    }
    if (!present && /^\/(fr|en)\/logic-workshop\/$/.test(urlPath)) {
      const source = resolve(
        directory,
        'src/pages/[locale]/logic-workshop.astro',
      );
      const info = await exists(source);
      if (info?.isFile()) {
        dest = source;
        present = info;
      }
    }
    // Astro serves files in public/ at root-relative URLs. Resolve only real
    // static files here; missing routes and traversal still fail below.
    if (!present && urlPath.startsWith('/')) {
      const asset = resolve(directory, 'public', urlPath.replace(/^\/+/, ''));
      const assetRelative = relative(resolve(directory, 'public'), asset);
      const assetStat = assetRelative.startsWith('..')
        ? null
        : await exists(asset);
      if (assetStat?.isFile()) {
        dest = asset;
        present = assetStat;
      }
    }
    if (present) dest = await realpath(dest);
    const rel = relative(directory, dest);
    if (rel === '..' || rel.startsWith('../'))
      errors.push(location + 'link leaves repository: ' + target);
    else if (!present) errors.push(location + 'missing link target: ' + target);
    else if (
      anchor &&
      ((printableExerciseRoute && !printableExerciseAnchors.has(anchor)) ||
        (/^\.mdx?$/.test(extname(dest).toLowerCase()) &&
          !documents.get(dest)?.anchors.has(anchor)))
    )
      errors.push(location + 'missing heading anchor: ' + target);
  }
  for (const [path, { visible, definitions }] of documents) {
    for (const [number, line] of visible) {
      if (definitionPattern.test(line)) continue;
      const clean = line.replace(codePattern, '');
      for (const match of clean.matchAll(inlineLink))
        await checkTarget(path, number, match[1]!);
      for (const match of clean.matchAll(referenceLink)) {
        const key = labelKey(match[2] || match[1]!!);
        if (!definitions.has(key))
          errors.push(
            relative(directory, path) +
              ':' +
              number +
              ': undefined link reference: ' +
              key,
          );
        else await checkTarget(path, number, definitions.get(key)!);
      }
    }
    for (const target of definitions.values())
      await checkTarget(path, 1, target);
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return files.length;
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  console.log(
    'Validated ' +
      (await validateRepository()) +
      ' Markdown files: structure and internal links passed.',
  );
}
