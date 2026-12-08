import Form from 'next/form';

export function SearchForm({ defaultQuery = '' }: { defaultQuery?: string }) {
  return (
    <Form action="/cari" className="flex gap-2" role="search">
      <label htmlFor="q" className="sr-only">
        Cari layanan
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={defaultQuery}
        placeholder="Contoh: ktp, akta lahir, lapor"
        className="min-h-12 w-full min-w-0 flex-1 rounded-lg border border-slate-300 px-4 text-base text-slate-900 placeholder:text-slate-500 focus:border-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-800/30"
      />
      <button
        type="submit"
        className="min-h-12 rounded-lg bg-teal-800 px-5 text-base font-semibold text-white hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-800/40 focus:ring-offset-2"
      >
        Cari
      </button>
    </Form>
  );
}
