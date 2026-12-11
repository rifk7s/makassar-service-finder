'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';

// The Navigation API is not in the TypeScript DOM types yet. We only read
// canGoBack, which is true only when the previous page in this tab is on this site.
type WindowWithNavigation = Window & {
  navigation?: { canGoBack: boolean };
};

// Goes back to the page the citizen came from (for example their search results).
// If they did not come from this site, or the browser has no Navigation API,
// the link goes to the home page.
// The icon is rendered by the server page and passed in, so this client
// component does not pull the icon library into the browser bundle.
export function BackLink({ icon }: { icon: ReactNode }) {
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
      {icon}
      Kembali
    </Link>
  );
}
