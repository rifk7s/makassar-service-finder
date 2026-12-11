'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';

// The Navigation API is not in the TypeScript DOM types yet. We only read
// canGoBack, which is true only when the previous page in this tab is on this site.
type WindowWithNavigation = Window & {
  navigation?: { canGoBack: boolean };
};

// Goes back to the page the citizen came from (for example their search results).
// If they did not come from this site, or the browser has no Navigation API,
// the link goes to the home page.
export function BackLink() {
  const router = useRouter();

  function goBackWhenPreviousPageIsOnThisSite(event: MouseEvent<HTMLAnchorElement>) {
    const { navigation } = window as WindowWithNavigation;
    if (navigation?.canGoBack) {
      event.preventDefault();
      router.back();
    }
  }

  return (
    <Link
      href="/"
      onClick={goBackWhenPreviousPageIsOnThisSite}
      className="inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-brand hover:underline hover:underline-offset-4"
    >
      <span aria-hidden="true">←</span> Kembali
    </Link>
  );
}
