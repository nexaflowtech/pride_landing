// Page metadata shared by the app (client titles) and scripts/prerender.mjs (static HTML).
export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export const HOME_META: RouteMeta = {
  path: '/',
  title: 'Pride: Gay Dating, Chat & LGBTQ+ Community App',
  description:
    'Pride is a gay dating and chat app for the LGBTQ+ community. Meet gay, bi, trans and queer people near you, match, chat and join Town Square. 18+.',
  breadcrumb: 'Pride',
};

export const LEGAL_ROUTES: RouteMeta[] = [
  {
    path: '/privacy',
    title: 'Privacy Policy | Pride - Gay Dating & Chat App',
    description:
      'How Pride, by Nexaflow Tech Private Limited, collects, uses, shares and protects your data, and how to access, correct or delete it.',
    breadcrumb: 'Privacy policy',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Pride - Gay Dating & Chat App',
    description:
      'The terms for using Pride: eligibility (18+), your account, subscriptions and cancellation, acceptable use and our responsibilities.',
    breadcrumb: 'Terms of service',
  },
  {
    path: '/community-guidelines',
    title: 'Community Guidelines | Pride - Gay Dating & Chat App',
    description:
      'What is and isn’t allowed on Pride: respect, consent, no nudity, no harassment, no scams, and how to block and report.',
    breadcrumb: 'Community guidelines',
  },
  {
    path: '/child-safety',
    title: 'Child Safety Standards | Pride - Gay Dating & Chat App',
    description:
      'Child safety standards for Pride - Gay Dating & Chat: zero tolerance for CSAE, how we report CSAM, and how to reach our Child Safety Officer.',
    breadcrumb: 'Child safety',
  },
  {
    path: '/delete-account',
    title: 'Delete Your Account | Pride - Gay Dating & Chat App',
    description:
      'How to delete your Pride account and data in the app or by email, what is deleted, and how to cancel a subscription first.',
    breadcrumb: 'Delete account',
  },
  {
    path: '/contact',
    title: 'Contact | Pride - Gay Dating & Chat App',
    description: 'Contact the Pride team for support, safety reports, privacy requests or business enquiries.',
    breadcrumb: 'Contact',
  },
];

/** Older URLs that show a legal page; /privacy-policy also redirects to /privacy on the server. */
export const LEGAL_ALIASES: Record<string, string> = { '/privacy-policy': '/privacy' };

export function normalizePath(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

export function legalRouteFor(path: string): RouteMeta | undefined {
  const p = normalizePath(path);
  const target = LEGAL_ALIASES[p] ?? p;
  return LEGAL_ROUTES.find((r) => r.path === target);
}
