// Official store marks: Apple logo and the four-colour Google Play triangle.
export const APPLE_PATH = 'M319.1 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7-55.8 .9-115.1 44.5-115.1 133.2 0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.5 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z';

export function AppleLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" className={className} aria-hidden="true" fill="currentColor">
      <path d={APPLE_PATH} />
    </svg>
  );
}

export function GooglePlayLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M72 36c-6 6-9 15-9 27v386c0 12 3 21 9 27l2 2 216-216v-5L74 34z"/>
      <path fill="#FBBC04" d="M362 330l-72-72v-5l72-72 2 1 85 49c24 14 24 36 0 50l-85 48z"/>
      <path fill="#EA4335" d="M364 329l-74-74L72 476c8 9 22 10 37 1l255-148"/>
      <path fill="#34A853" d="M364 182L109 36c-15-9-29-8-37 1l218 218z"/>
    </svg>
  );
}
