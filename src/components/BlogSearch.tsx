import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Search, X } from 'lucide-react';

export interface BlogIndexEntry {
  slug: string;
  h1: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  image: string;
  tags: string[];
  keywords: string[];
  headings: string[];
}

let cachedPromise: Promise<BlogIndexEntry[]> | null = null;

function loadBlogIndex(): Promise<BlogIndexEntry[]> {
  if (!cachedPromise) {
    cachedPromise = fetch('/blogs-index.json')
      .then((res) => (res.ok ? res.json() : []))
      .catch(() => []);
  }
  return cachedPromise;
}

function scoreEntry(post: BlogIndexEntry, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const tokens = q.split(/\s+/).filter(Boolean);
  const titleHay = `${post.h1} ${post.title}`.toLowerCase();
  const tagHay = [post.category, ...post.tags, ...post.keywords].join(' ').toLowerCase();
  const headHay = post.headings.join(' ').toLowerCase();
  const descHay = post.description.toLowerCase();
  const fullHay = `${titleHay} ${tagHay} ${headHay} ${descHay}`;

  for (const token of tokens) {
    if (!fullHay.includes(token)) return 0;
  }

  let score = titleHay.includes(q) ? 12 : 0;
  for (const token of tokens) {
    if (titleHay.includes(token)) score += 5;
    if (tagHay.includes(token)) score += 4;
    if (headHay.includes(token)) score += 3;
    if (descHay.includes(token)) score += 2;
  }
  return score;
}

export default function BlogSearch({
  variant = 'desktop',
  onNavigate,
}: {
  variant?: 'desktop' | 'mobile';
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<BlogIndexEntry[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ensureLoaded = () => {
    loadBlogIndex().then(setEntries);
  };

  useEffect(() => {
    if (variant !== 'desktop') return;
    const onOutsideClick = (e: MouseEvent) => {
      if (open && rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName ?? '';
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(activeTag)
      ) {
        e.preventDefault();
        ensureLoaded();
        setOpen(true);
        setTimeout(() => inputRef.current?.focus(), 10);
      }
    };
    document.addEventListener('click', onOutsideClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onOutsideClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, variant]);

  const matches = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return entries.slice(0, variant === 'mobile' ? 4 : 5);
    return entries
      .map((post) => ({ post, score: scoreEntry(post, trimmed) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((item) => item.post);
  }, [entries, query, variant]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    onNavigate?.();
    setOpen(false);
    window.location.href = trimmed ? `/blog?q=${encodeURIComponent(trimmed)}` : '/blog';
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && matches.length) {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp' && matches.length) {
      e.preventDefault();
      setActiveIdx((prev) => (prev <= 0 ? matches.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIdx >= 0 && matches[activeIdx]) {
      e.preventDefault();
      onNavigate?.();
      setOpen(false);
      window.location.href = `/blog/${matches[activeIdx].slug}`;
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      setActiveIdx(-1);
    }
  };

  const trimmedQuery = query.trim();
  const blogQueryUrl = trimmedQuery ? `/blog?q=${encodeURIComponent(trimmedQuery)}` : '/blog';

  if (variant === 'mobile') {
    return (
      <div className="pb-2">
        <form
          role="search"
          onSubmit={handleSubmit}
          className="flex h-11 items-center gap-2 rounded-[10px] border border-line bg-surface px-3 text-ink-2 focus-within:border-rose"
        >
          <Search size={16} strokeWidth={1.75} className="shrink-0" />
          <input
            type="search"
            value={query}
            onFocus={ensureLoaded}
            onChange={(e) => {
              ensureLoaded();
              setQuery(e.target.value);
              setActiveIdx(-1);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search Pride blog..."
            aria-label="Search Pride blog"
            className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
          />
        </form>
        {(trimmedQuery || entries.length > 0) && (
          <div className="mt-2 max-h-64 space-y-1 overflow-y-auto">
            {matches.length === 0 ? (
              <p className="px-2 py-2 text-xs text-ink-2">
                No matching articles for &ldquo;{trimmedQuery}&rdquo;. Press Enter to view all blogs.
              </p>
            ) : (
              matches.map((post) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  onClick={onNavigate}
                  className="flex items-center gap-3 rounded-[10px] p-2 hover:bg-blush"
                >
                  <img
                    src={post.image}
                    alt=""
                    width={64}
                    height={36}
                    className="h-9 w-16 shrink-0 rounded-md border border-line object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-ink">{post.h1}</span>
                    <span className="block text-[11px] text-ink-3">
                      {post.category} · {post.readingTime}
                    </span>
                  </span>
                </a>
              ))
            )}
            <a href={blogQueryUrl} onClick={onNavigate} className="block px-2 py-1.5 text-xs font-medium text-rose-ink">
              {trimmedQuery ? `See all results for "${trimmedQuery}" →` : 'Browse all Pride Blog articles →'}
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => {
          ensureLoaded();
          setOpen((prev) => {
            const next = !prev;
            if (next) setTimeout(() => inputRef.current?.focus(), 10);
            return next;
          });
        }}
        aria-expanded={open}
        aria-label="Search Pride blog"
        className="flex h-[38px] items-center gap-2 rounded-full border border-line bg-surface px-2.5 text-[13px] text-ink-2 transition-colors duration-150 hover:border-line-strong hover:text-ink md:px-3"
      >
        <Search size={15} strokeWidth={1.75} />
        <span className="hidden md:inline">Search blog</span>
        <kbd className="hidden rounded border border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-3 lg:inline">
          /
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-x-4 top-[72px] z-50 rounded-2xl border border-line bg-surface p-2.5 shadow-[0_18px_40px_rgba(23,19,33,0.1)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+10px)] sm:w-[420px]">
          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex h-10 items-center gap-2 rounded-[10px] border border-line bg-paper px-3 text-ink-2 focus-within:border-rose focus-within:bg-surface"
          >
            <Search size={15} strokeWidth={1.75} className="shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(-1);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Search Pride blog topics..."
              aria-label="Search Pride blog"
              className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
            />
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setActiveIdx(-1);
              }}
              aria-label="Close blog search"
              className="rounded p-1 text-ink-3 hover:text-ink"
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </form>

          <div className="mt-2 max-h-[360px] space-y-1 overflow-y-auto" role="region" aria-live="polite">
            {entries.length === 0 ? (
              <p className="px-2.5 py-3 text-xs text-ink-2">Loading Pride articles...</p>
            ) : matches.length === 0 ? (
              <p className="px-2.5 py-3 text-xs text-ink-2">
                No matching articles for &ldquo;{trimmedQuery}&rdquo;. Press Enter to browse all posts.
              </p>
            ) : (
              matches.map((post, idx) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  aria-selected={idx === activeIdx}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-[10px] p-2 transition-colors ${
                    idx === activeIdx ? 'bg-blush' : 'hover:bg-blush'
                  }`}
                >
                  <img
                    src={post.image}
                    alt=""
                    width={64}
                    height={36}
                    loading="lazy"
                    className="h-9 w-16 shrink-0 rounded-md border border-line object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-medium leading-snug text-ink">{post.h1}</span>
                    <span className="mt-0.5 block text-[11px] text-ink-3">
                      {post.category} · {post.readingTime}
                    </span>
                  </span>
                </a>
              ))
            )}
            <a
              href={blogQueryUrl}
              onClick={() => setOpen(false)}
              className="mt-1.5 block border-t border-line px-2.5 pt-2.5 pb-1 text-[13px] font-medium text-rose-ink hover:underline"
            >
              {trimmedQuery ? `See all results for "${trimmedQuery}" →` : 'Browse all Pride Blog articles →'}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
