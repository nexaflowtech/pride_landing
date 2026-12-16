import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { navigateTo } from '../utils';
import StoreButtons from './StoreButtons';
import BlogSearch from './BlogSearch';

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Safety', href: '#safety' },
  { label: 'Plans', href: '#plans' },
  { label: 'Guides', href: '/guides' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '#faq' },
];

function go(e: MouseEvent, href: string) {
  if (!href.startsWith('#')) return;
  if (window.location.pathname !== '/') {
    e.preventDefault();
    navigateTo('/' + href);
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/90 backdrop-blur-md transition-colors duration-150 ${
        scrolled || open ? 'border-line' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            navigateTo('/');
          }}
          className="flex shrink-0 items-center gap-2"
        >
          <img src="/pride-logo-96.webp" alt="" width={28} height={28} className="h-7 w-7" />
          <span className="text-lg font-semibold tracking-tight text-ink">Pride</span>
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="whitespace-nowrap text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <BlogSearch />
          <StoreButtons size="sm" className="hidden flex-nowrap sm:flex md:hidden lg:flex" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-[10px] text-ink md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-line bg-paper px-6 pb-6 pt-3 md:hidden">
          <BlogSearch variant="mobile" onNavigate={() => setOpen(false)} />
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                setOpen(false);
                go(e, l.href);
              }}
              className="flex h-12 items-center border-b border-line text-base text-ink"
            >
              {l.label}
            </a>
          ))}
          <StoreButtons className="mt-6" />
        </div>
      )}
    </header>
  );
}
