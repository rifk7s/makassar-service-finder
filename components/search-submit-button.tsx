'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

// The submit button of the search form. While the search is on its way it is
// disabled, shows the spinner and says "Mencari". A status message tells
// screen-reader users that the search is loading.
// The spinner icon is rendered on the server and passed in, so this client
// component does not pull the icon library into the browser bundle.
export function SearchSubmitButton({ spinner }: { spinner: ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <>
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-base font-semibold text-white transition-colors hover:bg-brand-strong active:bg-brand-strong disabled:cursor-wait disabled:bg-brand-strong md:min-h-12 md:px-6"
      >
        {pending && spinner}
        {pending ? 'Mencari' : 'Cari'}
      </button>
      <span role="status" className="sr-only">
        {pending ? 'Sedang mencari layanan' : ''}
      </span>
    </>
  );
}
