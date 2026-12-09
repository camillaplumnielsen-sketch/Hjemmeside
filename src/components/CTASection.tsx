import Link from 'next/link';
import { Reveal } from './Reveal';
import { site, telHref } from '@/lib/site';

export function CTASection({
  title = 'Klar til at komme i gang?',
  description = 'Få en uforpligtende snak og et gratis tilbud på din opgave. Vi vender tilbage hurtigt – som regel samme dag.',
  primaryLabel = 'Få et gratis tilbud',
  phoneDisplay = site.phoneDisplay,
  phoneHref = telHref,
  phone2Display,
  phone2Href,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  phone2Display?: string;
  phone2Href?: string;
}) {
  // Når telefonnummeret ikke er overstyret (fx til en bestemt kontaktperson),
  // vises Dennis' og Kenneths navne og Kenneths nummer automatisk som en ekstra ring-knap.
  const isDefaultPhone = phoneDisplay === site.phoneDisplay;
  const phoneLabel = isDefaultPhone ? 'Dennis ' : '';
  const secondPhoneDisplay = phone2Display ?? (isDefaultPhone ? '20 96 02 87' : undefined);
  const secondPhoneHref = phone2Href ?? (isDefaultPhone ? 'tel:+4520960287' : undefined);
  const secondPhoneLabel = isDefaultPhone ? 'Kenneth ' : '';

  return (
    <section className="container-max py-section">
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl bg-forest-800 px-6 py-14 text-center text-cream-50 sm:px-12 sm:py-20">
          <div className="surface-wood absolute inset-0 opacity-40" aria-hidden />
          <div className="noise-overlay absolute inset-0 opacity-[0.05]" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-display-md font-semibold text-balance">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-cream-100/85">{description}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/kontakt" className="btn-accent w-full sm:w-auto">
                {primaryLabel}
              </Link>
              <a href={phoneHref} className="btn-ghost-light w-full sm:w-auto">
                Ring {phoneLabel}{phoneDisplay}
              </a>
              {secondPhoneDisplay && (
                <a href={secondPhoneHref} className="btn-ghost-light w-full sm:w-auto">
                  Ring {secondPhoneLabel}{secondPhoneDisplay}
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
