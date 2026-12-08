import { ExternalLinkIcon } from '@/components/external-link-icon';
import type { ServiceChannel } from '@/lib/service-detail';

type AccountSectionProps = {
  needsAccount: boolean;
  accountNote: string;
  // The service's main channel: the site where the citizen makes the account.
  accountSite: ServiceChannel | undefined;
};

// Says whether the citizen needs an account, and links to the site where they get it.
export function AccountSection({ needsAccount, accountNote, accountSite }: AccountSectionProps) {
  return (
    <section aria-labelledby="perlu-akun" className="flex flex-col gap-4">
      <h2 id="perlu-akun" className="text-xl font-semibold text-slate-900">
        Perlu akun?
      </h2>
      <p className="text-base font-semibold text-slate-900">
        {needsAccount ? 'Ya, perlu akun' : 'Tidak perlu akun'}
      </p>
      <p className="text-base text-slate-700">{accountNote}</p>
      {needsAccount && accountSite && (
        <a
          href={accountSite.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start py-2 text-base font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-900"
        >
          Urus akun di {accountSite.name}
          <ExternalLinkIcon />
          <span className="sr-only">(membuka tab baru)</span>
        </a>
      )}
    </section>
  );
}
