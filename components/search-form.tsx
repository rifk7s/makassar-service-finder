import Form from 'next/form';

export function SearchForm({ defaultQuery = '' }: { defaultQuery?: string }) {
  return (
    <Form
      action="/cari"
      role="search"
      className="flex w-full gap-1 rounded-xl border border-line bg-surface p-1 shadow-card has-[input:focus-visible]:border-brand has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand"
    >
      <label htmlFor="q" className="sr-only">
        Cari layanan
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={defaultQuery}
        placeholder="Contoh: ktp, akta lahir, lapor"
        className="min-h-11 w-full min-w-0 flex-1 rounded-lg bg-transparent px-3 text-base text-ink placeholder:text-ink-muted focus-visible:outline-none md:min-h-12"
      />
      <button
        type="submit"
        className="min-h-11 shrink-0 rounded-lg bg-brand px-4 text-base font-semibold text-white transition-colors hover:bg-brand-strong active:bg-brand-strong md:min-h-12 md:px-6"
      >
        Cari
      </button>
    </Form>
  );
}
