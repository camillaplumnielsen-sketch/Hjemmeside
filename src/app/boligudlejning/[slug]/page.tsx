import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { rentals, getRental, formatDKK } from '@/data/rentals';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { CTASection } from '@/components/CTASection';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { SetHeaderTheme } from '@/components/HeaderTheme';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { mailHref } from '@/lib/site';

export function generateStaticParams() {
  return rentals.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const rental = getRental(params.slug);
  if (!rental) return {};
  return buildMetadata({
    title: `${rental.name} – Lejebolig til leje`,
    description: `${rental.name} i ${rental.location}. Boligareal ${rental.area}. Ledig fra ${rental.availableFrom}.`,
    path: `/boligudlejning/${rental.slug}`,
    keywords: ['lejebolig ' + rental.location, 'boligudlejning ' + rental.location],
  });
}

export default function RentalDetailPage({ params }: { params: { slug: string } }) {
  const rental = getRental(params.slug);
  if (!rental) notFound();

  const breadcrumbs = [
    { name: 'Forside', path: '/' },
    { name: 'Boligudlejning', path: '/boligudlejning' },
    { name: rental.name, path: `/boligudlejning/${rental.slug}` },
  ];

  const gallery = rental.galleryImages ?? rental.images ?? [];

  return (
    <>
      <SetHeaderTheme theme="dark" />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-cream-100 pt-[110px]">
        <div className="container-max py-12">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="mt-6 max-w-3xl font-display text-display-md font-semibold text-balance text-forest-900">
            {rental.name} <span className="text-forest-500">· {rental.location}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-forest-600">{rental.description}</p>
        </div>
      </section>

      {/* Billeder */}
      {gallery.length > 0 && (
        <section className="container-max py-14">
          <SectionHeading eyebrow="Billeder" title="Se boligen" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.05} className="overflow-hidden rounded-3xl border border-forest-100 shadow-lift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${rental.name} – billede ${i + 1}`} className="aspect-[4/3] w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Detaljer + kontakt */}
      <section className="container-max pb-14">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-forest-900">Om boligen</h2>
            <p className="mt-4 whitespace-pre-line prose-brand">{rental.fullDescription ?? rental.description}</p>
          </div>
          <aside className="h-fit rounded-3xl border border-forest-100 bg-white p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-forest-900">Nøgletal</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-forest-500">Adresse</dt>
                <dd className="mt-1 font-medium text-forest-800">{rental.address}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-forest-500">Boligareal</dt>
                <dd className="font-medium text-forest-800">{rental.area}</dd>
              </div>
              {rental.rooms !== undefined && (
                <div className="flex justify-between">
                  <dt className="text-forest-500">Antal værelser</dt>
                  <dd className="font-medium text-forest-800">{rental.rooms}</dd>
                </div>
              )}
              {rental.rentMonthly !== undefined && (
                <div className="flex justify-between">
                  <dt className="text-forest-500">Månedlig husleje</dt>
                  <dd className="font-medium text-forest-800">{formatDKK(rental.rentMonthly)}</dd>
                </div>
              )}
              {rental.deposit !== undefined && (
                <div className="flex justify-between">
                  <dt className="text-forest-500">Depositum</dt>
                  <dd className="font-medium text-forest-800">{formatDKK(rental.deposit)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-forest-500">Ledig fra</dt>
                <dd className="font-medium text-forest-800">{rental.availableFrom}</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-forest-100 pt-6">
              <p className="font-display text-base font-semibold text-forest-900">Camilla Plum Nielsen</p>
              <p className="text-sm text-wood-600">Ejendomsadministrator</p>
              <div className="mt-4 flex flex-col gap-3">
                <a href="tel:+4525318717" className="btn-primary w-full">
                  Ring 25 31 87 17
                </a>
                <a href={mailHref} className="btn-outline w-full">
                  Send en mail
                </a>
                {rental.brochurePdf && (
                  <a
                    href={rental.brochurePdf}
                    download
                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-forest-700 hover:underline"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                    </svg>
                    Download plakat (PDF)
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Grundplaner */}
      {rental.floorPlans && rental.floorPlans.length > 0 && (
        <section className="container-max pb-section">
          <SectionHeading eyebrow="Grundplaner" title="Se planløsningen" />
          <div className="mt-8 grid gap-6">
            {rental.floorPlans.map((src, i) => (
              <Reveal key={src} delay={i * 0.05} className="overflow-hidden rounded-2xl border border-forest-100 bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${rental.name} – grundplan ${i + 1}`} className="w-full object-contain" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="container-max pb-section">
        <Link href="/boligudlejning" className="text-sm font-semibold text-forest-700 hover:underline">
          ← Tilbage til alle lejemål
        </Link>
      </section>

      <CTASection
        title="Interesseret?"
        description="Kontakt os for yderligere information om boligen."
        phoneDisplay="25 31 87 17"
        phoneHref="tel:+4525318717"
      />
    </>
  );
}
