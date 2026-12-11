// The text field of the search form. It has no hooks, so both the server form
// and the small client version that reads the URL can use it.
export function SearchInput({ defaultQuery }: { defaultQuery: string }) {
  return (
    <input
      id="q"
      name="q"
      type="search"
      defaultValue={defaultQuery}
      placeholder="Contoh: ktp, akta lahir, lapor"
      className="min-h-11 w-full min-w-0 flex-1 rounded-lg bg-transparent px-3 text-base text-ink placeholder:text-ink-muted focus-visible:outline-none md:min-h-12"
    />
  );
}
