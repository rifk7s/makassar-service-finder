import { DetailCard } from '@/components/detail-card';
import { ExternalLinkLabel } from '@/components/external-link-label';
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
    <DetailCard headingId="perlu-akun" heading="Perlu akun?">
      <p
        className={
          needsAccount
            ? 'self-start rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-strong'
            : 'self-start rounded-full border border-line bg-page px-3 py-1 text-sm font-semibold text-ink'
        }
      >
        {needsAccount ? 'Ya, perlu akun' : 'Tidak perlu akun'}
      </p>
      <p className="text-base text-ink-muted">{accountNote}</p>
      {needsAccount && accountSite && (
        <a
          href={accountSite.url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 self-start py-2.5 text-base font-semibold text-brand underline underline-offset-4 hover:text-brand-strong"
        >
          <ExternalLinkLabel text={`Urus akun di ${accountSite.name}`} />
          <span className="sr-only">(membuka tab baru)</span>
        </a>
      )}
    </DetailCard>
  );
}
