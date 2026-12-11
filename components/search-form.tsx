import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Form from 'next/form';
import { Suspense } from 'react';
import { SearchInput } from '@/components/search-input';
import { SearchInputFromUrl } from '@/components/search-input-from-url';
import { SearchSubmitButton } from '@/components/search-submit-button';

// queryFromUrl: the search words are not known on the server (the loading state
// of /cari), so a small client field reads them from the URL instead.
export function SearchForm({
  defaultQuery = '',
  queryFromUrl = false,
}: {
  defaultQuery?: string;
  queryFromUrl?: boolean;
}) {
  return (
    <Form
      action="/cari"
      role="search"
      className="flex w-full gap-1 rounded-xl border border-line bg-surface p-1 shadow-card has-[input:focus-visible]:border-brand has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand"
    >
      <label htmlFor="q" className="sr-only">
        Cari layanan
      </label>
      {queryFromUrl ? (
        <Suspense fallback={<SearchInput defaultQuery="" />}>
          <SearchInputFromUrl />
        </Suspense>
      ) : (
        <SearchInput defaultQuery={defaultQuery} />
      )}
      <SearchSubmitButton
        spinner={
          <FontAwesomeIcon
            icon={faSpinner}
            aria-hidden="true"
            className="size-4 animate-spin motion-reduce:animate-none"
          />
        }
      />
    </Form>
  );
}
