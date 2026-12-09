import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { SceneImage } from '@/components/SceneImage';
import { CTASection } from '@/components/CTASection';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SetHeaderTheme } from '@/components/HeaderTheme';
import { buildMetadata } from '@/lib/seo';
import { rentals, formatDKK } from '@/data/rentals';
import { rentalProjects } from '@/data/rental-projects';
import { upcomingProjects } from '@/data/upcoming-projects';
import { mailHref } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Boligudlejning – Moderne lejeboliger',
  description:
    'Brdr. Larsen udvikler og opfører egne dobbelthusprojekter til udlejning. Se vores aktuelle ledige lejemål og kontakt os for yderligere information.',
  path: '/boligudlejning',
  keywords: ['boligudlejning Vejle', 'lejebolig Vejle', 'dobbelthus til leje'],
});

export default function BoligudlejningPage() {
  return (
    <>
      <SetHeaderTheme theme="light" />
      <section className="relative overflow-hidden bg-forest-950 pt-[110px] text-cream-50">
        <div className="absolute inset-0 opacity-40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/boligudlejning-hero.jpg"
            alt="En af Brdr. Larsens udlejningsejendomme"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-forest-950/50" />
        <div className="container-max relative z-10 py-14">
          <Breadcrumbs items={[{ name: 'Forside', path: '/' }, { name: 'Boligudlejning', path: '/boligudlejning' }]} />
          <h1 className="mt-8 max-w-3xl font-display text-display-lg font-semibold text-balance">
            Moderne lejeboliger med fokus på kvalitet
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg text-cream-100/85">
            Hos Brdr. Larsen udvikler og opfører vi egne dobbelthusprojekter. Vores boliger er designet med fokus på
            funktionalitet, komfort og lavt vedligehold. Vi vælger materialer, som holder, og planløsninger, der
            fungerer i hverdagen.
          </p>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-cream-100/85">
            Som bygherre på egne boligprojekter stiller vi de samme høje krav til vores egne byggerier, som vi gør til
            opgaver for vores kunder. Når vi bygger boliger til udlejning, tænker vi langsigtet. Vi bygger ikke for at
            sælge hurtigt videre – vi bygger for at skabe gode hjem, som mennesker skal bo i mange år frem.
          </p>
        </div>
      </section>

      {/* Vinder af Vejle-Prisen og Borgernes Arkitekturpris 2025 */}
      <section className="container-max py-section">
        <Reveal className="overflow-hidden rounded-4xl border border-forest-100 bg-white shadow-lift lg:grid lg:grid-cols-2 lg:items-stretch">
          <div className="p-8 sm:p-10 lg:p-12">
            <span className="eyebrow text-wood-500">Vejle-Prisen & Borgernes Arkitekturpris 2025</span>
            <h2 className="mt-4 font-display text-display-md font-semibold text-forest-900 text-balance">
              Vi har vundet – dobbelt hæder til Kirsten Madsens Vej!
            </h2>
            <p className="mt-5 text-pretty text-forest-600">
              Den 5. oktober 2026 blev vores lejeboliger på Kirsten Madsens Vej i Ågård tildelt både Vejle-Prisen
              og Borgernes Arkitekturpris. Vi var inviteret af Vejle Kommune til Arkitekturens Dag 2026 med
              arkitekturoplæg og prisuddeling på Værket i Vejle.
            </p>
            <p className="mt-4 text-pretty text-forest-600">
              Tak for Vejle Kommunes anerkendelse med Vejle-Prisen – den er vi stolte og ydmyge over. Det tager
              lang tid og er et langt, sejt træk – mange års proces for at nå hertil med fokus på fornuftige
              boliger, og den tilgang bestræber vi os på at fortsætte med. Og tak til alle jer, der stemte på
              projektet til Borgernes Arkitekturpris – det var et hårdt felt, vi var oppe imod.
            </p>
            <blockquote className="mt-6 border-l-4 border-wood-300 pl-4 text-pretty italic text-forest-600">
              „Da vi købte grunden midt i Ågård, stod vi foran et af vores hidtil største projekter. Med jernlågen
              og den gamle blodbøg ved indgangen har vi bygget med stor respekt for stedets historie og med fokus
              på fællesskab og grøn natur. Når vi bygger, tænker vi langsigtet – vi bygger gode hjem, som
              mennesker skal bo i mange år frem, og vi har altid én intention: vi skal selv kunne se os bo i
              boligerne.“
            </blockquote>
            <p className="mt-4 text-pretty text-forest-600">
              Tak til Hellum Architects og Vejle Kommune for et rigtig godt samarbejde, og en stor tak til vores
              eget hold, der har bygget det hele.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-5 py-2.5 text-sm font-semibold text-forest-700">
                <span className="h-2 w-2 rounded-full bg-wood-400" />
                Vinder af Vejle-Prisen 2025
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-5 py-2.5 text-sm font-semibold text-forest-700">
                <span className="h-2 w-2 rounded-full bg-wood-400" />
                Vinder af Borgernes Arkitekturpris 2025
              </div>
            </div>
            <a
              href="https://www.vejle.dk/da/oplevelser/det-sker/prisuddelinger/vejle-prisen-og-borgernes-arkitekturpris/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-wood-600 underline underline-offset-4 hover:text-wood-700"
            >
              Læs mere om Vejle-Prisen og Borgernes Arkitekturpris hos Vejle Kommune
            </a>
          </div>
          <div className="grid grid-cols-2 gap-0.5 bg-forest-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/project-kirsten-madsens-vej-2.jpg"
              alt="Luftfoto af rækkehusbebyggelsen på Kirsten Madsens Vej, Ågård"
              className="h-full w-full object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/project-kirsten-madsens-vej-3.jpg"
              alt="Terrasse ved en af boligerne på Kirsten Madsens Vej, Ågård"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            '/images/project-kirsten-madsens-vej-4.jpg',
            '/images/project-kirsten-madsens-vej-5.jpg',
            '/images/project-kirsten-madsens-vej-6.jpg',
            '/images/project-kirsten-madsens-vej-7.jpg',
            '/images/project-kirsten-madsens-vej-8.jpg',
          ].map((src, i) => (
            <Reveal key={src} delay={i * 0.05} className="overflow-hidden rounded-2xl border border-forest-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Kirsten Madsens Vej, Ågård – billede ${i + 4}`}
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl font-semibold text-forest-900">
            Fra prisoverrækkelsen på Værket i Vejle
          </h3>
          <p className="mt-2 max-w-2xl text-pretty text-sm text-forest-600">
            Arkitekturens Dag 2026 – arkitekturoplæg og prisuddeling i regi af Vejle Kommune, 5. oktober 2026.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/images/boligudlejning-pris-oplaeg-1.jpg', alt: 'Arkitekturoplæg på Arkitekturens Dag 2026 på Værket i Vejle' },
              { src: '/images/boligudlejning-pris-nominerede.jpg', alt: 'De nominerede projekter til Borgernes Arkitekturpris 2025 på scenen' },
              { src: '/images/boligudlejning-pris-vejleprisen-1.jpg', alt: 'Brdr. Larsen modtager Vejle-Prisen 2025 på scenen' },
              { src: '/images/boligudlejning-pris-vejleprisen-2.jpg', alt: 'Brdr. Larsen modtager Vejle-Prisen 2025 med diplom og blomster' },
              { src: '/images/boligudlejning-pris-diplom-vejleprisen.jpg', alt: 'Diplomet for Vejle-Prisen 2025 til Kirsten Madsens Vej' },
              { src: '/images/boligudlejning-pris-borgernes-arkitekturpris.jpg', alt: 'Brdr. Larsen modtager Borgernes Arkitekturpris 2025 på scenen' },
              { src: '/images/boligudlejning-pris-diplom-borgernes.jpg', alt: 'Diplomet for Borgernes Arkitekturpris 2025' },
              { src: '/images/boligudlejning-pris-trofae.jpg', alt: 'Brdr. Larsen fejrer Vejle-Prisen 2025 på scenen' },
            ].map((img, i) => (
              <Reveal key={img.src} delay={i * 0.05} className="overflow-hidden rounded-2xl border border-forest-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-max py-section">
        <SectionHeading eyebrow="Aktuelle lejemål" title="Her finder du vores ledige boliger" />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {rentals.map((rental, i) => (
            <Reveal key={rental.slug} delay={i * 0.06}>
            <Link
              href={`/boligudlejning/${rental.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft transition-all duration-300 ease-premium hover:-translate-y-1 hover:shadow-lift"
            >
              {rental.images && rental.images.length > 0 && (
                <div className={`grid gap-0.5 bg-forest-100 ${rental.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  {rental.images.map((image, imgIndex) => (
                    <div key={image} className={`w-full ${rental.images!.length === 1 ? 'aspect-[8/3]' : 'aspect-[4/3]'}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image}
                        alt={`${rental.name} – billede ${imgIndex + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-forest-900">
                  {rental.name} <span className="text-forest-500">· {rental.location}</span>
                </h3>

                <dl className="mt-5 space-y-3 border-t border-forest-100 pt-5 text-sm">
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

                <div className="mt-5 border-t border-forest-100 pt-5">
                  <h4 className="font-display text-base font-semibold text-forest-900">Beskrivelse</h4>
                  <p className="mt-2 text-sm leading-relaxed text-forest-600">{rental.description}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-wood-600">
                  Se boligen
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-max pb-section">
        <SectionHeading eyebrow="Kommende projekter" title="Nye boligprojekter på vej" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingProjects.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={i * 0.06}
              className="overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft"
            >
              <div className="relative aspect-[4/3] w-full">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
                ) : (
                  <SceneImage tone="special" variant="after" seed={i} className="h-full w-full object-cover" rounded={false} />
                )}
                <span className="absolute left-4 top-4 rounded-full bg-forest-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cream-50">
                  Kommende projekt
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-forest-900">{project.name}</h3>
                <p className="text-sm text-forest-500">{project.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-forest-600">{project.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-max pb-section">
        <Reveal className="rounded-3xl border border-forest-100 bg-white p-6 shadow-soft sm:p-8">
          <p className="text-forest-700">
            Har du spørgsmål til ledige lejemål, fremvisninger, venteliste eller eksisterende lejemål, kan du
            kontakte vores ejendomsadministrator.
          </p>
          <div className="mt-5 flex flex-col gap-4 border-t border-forest-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-forest-900">Camilla Plum Nielsen</p>
              <p className="text-sm text-wood-600">Ejendomsadministrator</p>
            </div>
            <div className="flex flex-col gap-1 text-sm sm:items-end">
              <a href="tel:+4525318717" className="font-semibold text-forest-800 hover:underline">
                Telefon: 25 31 87 17
              </a>
              <a href={mailHref} className="text-forest-600 hover:underline">
                E-mail: vejle.brdrlarsen@outlook.dk
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="surface-wood py-section">
        <div className="container-max">
          <SectionHeading
            eyebrow="Tidligere projekter"
            title="Gennemførte boligprojekter"
            description="Her kan du se et udvalg af vores tidligere bygge- og udlejningsprojekter."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rentalProjects.map((project, i) => (
              <Reveal
                key={project.slug}
                delay={i * 0.06}
                className="overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft"
              >
                <div className="relative aspect-[4/3] w-full">
                  {project.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
                  ) : (
                    <SceneImage tone="renovation" variant="after" seed={i} className="h-full w-full object-cover" rounded={false} />
                  )}
                  {project.highlight && (
                    <span className="absolute bottom-4 left-4 rounded-full bg-wood-500/95 px-3 py-1 text-xs font-semibold text-white shadow-soft">
                      {project.highlight}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-forest-900">{project.name}</h3>
                  <p className="text-sm text-forest-500">{project.location}</p>

                  <dl className="mt-4 space-y-2 border-t border-forest-100 pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-forest-500">Lejemål</dt>
                      <dd className="font-medium text-forest-800">{project.units}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-forest-500">Byggeår</dt>
                      <dd className="font-medium text-forest-800">{project.buildYears}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-forest-500">Boligareal</dt>
                      <dd className="font-medium text-forest-800">{project.area}</dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm leading-relaxed text-forest-600">{project.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Interesseret?"
        description="Kontakt os for yderligere information."
        primaryLabel="Kontakt os"
        phoneDisplay="25 31 87 17"
        phoneHref="tel:+4525318717"
      />
    </>
  );
}
