import { practiceHref, practiceTarget } from '../practice-navigation.ts';
import { lessonReleases, RELEASED_LESSONS } from '../released-lessons.ts';

export type AuthConfig = {
  url: string;
  key: string;
  origin: string;
  // Lower-cased emails permitted to sign in; null means no extra restriction.
  allowedEmails: ReadonlySet<string> | null;
};
export type AuthLocale = 'fr' | 'en';
export const RECOVERY_COOKIE = 'um-recovery-token';
export const RECOVERY_COOKIE_PATH = '/auth/reset-password/';

// Supabase's email TokenHash, not an access token or a session.
export function validRecoveryToken(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{32,256}$/.test(value);
}

export function validNewPassword(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length >= 12 &&
    value.length <= 128 &&
    value.trim().length > 0
  );
}

export function localeOf(value: unknown): AuthLocale {
  return value === 'en' ? 'en' : 'fr';
}

export function safeOrigin(value: string): URL | null {
  try {
    const url = new URL(value);
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if (
      (url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== '/'
    )
      return null;
    return url;
  } catch {
    return null;
  }
}

export function authConfig(
  env: Record<string, string | undefined>,
): AuthConfig | null {
  // Accounts are created by the course owner; there is no public sign-up.
  if (env.AUTH_PROVIDER !== 'password') return null;
  const listed = (env.AUTH_ALLOWED_EMAILS ?? '')
    .split(/[,\s;]+/)
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  const url = safeOrigin(env.SUPABASE_URL ?? '');
  const site = safeOrigin(env.AUTH_SITE_URL ?? '');
  const key = env.SUPABASE_PUBLISHABLE_KEY ?? '';
  // Never accept a privileged key in the application session client.
  if (!url || !site || !key.startsWith('sb_publishable_') || /\s/.test(key))
    return null;
  return {
    url: url.origin,
    key,
    origin: site.origin,
    allowedEmails: listed.length ? new Set(listed) : null,
  };
}

export function emailAllowed(
  config: AuthConfig,
  email: string | null | undefined,
): boolean {
  if (!config.allowedEmails) return true;
  return !!email && config.allowedEmails.has(email.trim().toLowerCase());
}

export function safeReturn(value: unknown, locale: AuthLocale): string {
  const fallback = `/${locale}/account/`;
  if (typeof value !== 'string' || value.length > 300 || value !== value.trim())
    return fallback;
  // Validate the raw path before parsing query parameters: URL normalization
  // must not turn an encoded or traversal destination into an allowed route.
  const hash = value.indexOf('#');
  const fragment = hash < 0 ? '' : value.slice(hash);
  const [path = '', query, extra] = (
    hash < 0 ? value : value.slice(0, hash)
  ).split('?');
  if (
    extra !== undefined ||
    !/^\/(fr|en)\/(?:account\/|progress\/|chapters\/C02\/|training-exams\/(?:C0[1234]|final)\/|(?:lessons\/L\d{2}\/(?:practice\/)?)?)(?:#[a-zA-Z0-9_-]+)?$/.test(
      path + fragment,
    )
  )
    return fallback;
  const releasedLesson = path.match(/lessons\/(L\d{2})\//)?.[1];
  if (
    releasedLesson &&
    (!Object.hasOwn(lessonReleases, releasedLesson) ||
      (path.endsWith('/practice/') &&
        !RELEASED_LESSONS.includes(releasedLesson)))
  )
    return fallback;
  if (query === undefined) return value;
  const lessonId = path.match(/lessons\/(L\d{2})\/practice\/$/)?.[1];
  if (!lessonId || value.includes('%')) return fallback;
  const target = practiceTarget(new URLSearchParams(query), lessonId);
  return target
    ? practiceHref(path.startsWith('/en/') ? 'en' : 'fr', lessonId, target) +
        fragment
    : fallback;
}

// A signed-out escape route is separate from the protected post-login target.
// Validate first, then map private activities to their public reading pages.
export function publicReturn(
  value: unknown,
  locale: AuthLocale,
): {
  href: string;
  label: 'backToLesson' | 'backToExams' | 'backToCourse' | 'back';
} {
  const next = safeReturn(value, locale);
  const path = next.split(/[?#]/)[0]!;
  const targetLocale = path.startsWith('/en/') ? 'en' : 'fr';
  if (/^\/(fr|en)\/lessons\/L\d{2}\/(?:practice\/)?$/.test(path))
    return {
      href: path.endsWith('/practice/')
        ? path.slice(0, -'practice/'.length)
        : next,
      label: 'backToLesson',
    };
  if (/^\/(fr|en)\/training-exams\//.test(path))
    return { href: `/${targetLocale}/training-exams/`, label: 'backToExams' };
  if (/^\/(fr|en)\/(account|progress)\/$/.test(path))
    return { href: `/${targetLocale}/`, label: 'backToCourse' };
  return { href: next, label: 'back' };
}

export function sameOriginPost(request: Request, config: AuthConfig): boolean {
  return (
    request.method === 'POST' &&
    new URL(request.url).origin === config.origin &&
    request.headers.get('origin') === config.origin &&
    request.headers.get('sec-fetch-site') !== 'cross-site'
  );
}

export function authRoute(path: string): boolean {
  return /^\/(?:auth\/(?:login|logout|forgot-password|recovery|reset-password)|api\/(?:auth\/session|attempts|lesson-completions|study-resume|exercises\/L[0-9]{2}|training-exams\/(?:C0[1234]|final))|(?:fr|en)\/(?:sign-in|forgot-password|reset-password|account|progress|training-exams\/(?:C0[1234]|final)|lessons\/L[0-9]{2}\/practice))\/?$/.test(
    path,
  );
}

export async function smallForm(
  request: Request,
): Promise<URLSearchParams | null> {
  if (
    request.headers.get('content-type')?.split(';')[0] !==
    'application/x-www-form-urlencoded'
  )
    return null;
  const reader = request.body?.getReader();
  if (!reader) return new URLSearchParams();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 2048) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const data = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    data.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new URLSearchParams(new TextDecoder().decode(data));
}

// Reads a small JSON body; undefined when the type, size or syntax is wrong.
export async function smallJson(
  request: Request,
  limit = 8192,
): Promise<unknown> {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json')
    return undefined;
  const reader = request.body?.getReader();
  if (!reader) return undefined;
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(
      new TextDecoder().decode(Buffer.concat(chunks)),
    ) as unknown;
  } catch {
    return undefined;
  }
}
