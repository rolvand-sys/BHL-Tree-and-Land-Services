import { Award, ExternalLink, Globe, MapPin, MessageSquare, Quote, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import {
  BHL_FACEBOOK_URL,
  BHL_GOOGLE_PROFILE_URL,
} from '../data/defaultCms';

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const rating = cms.business.googleRating || 5.0;
  const filledStars = Math.round(rating);
  const hasReviews = cms.reviews.length > 0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F7F5F0] py-16 sm:py-22 border-b border-[#A67B5B]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#D4B48C] uppercase tracking-wider font-sans">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display font-bold tracking-[-0.015em] text-3xl sm:text-4xl lg:text-[2.6rem] text-[#59B332] leading-[1.14]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F7F5F0]/88 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {cms.business.googleReviewCount > 0 && (
            <div className="bg-[#241C14] border border-[#A67B5B]/55 rounded-xl px-5 py-4 flex items-center gap-4 shrink-0 self-start md:self-auto shadow-lg">
              <div>
                <p className="font-display font-bold text-3xl text-[#59B332] leading-none tabular-nums">
                  {rating.toFixed(1)}
                </p>
                <div className="flex items-center gap-0.5 mt-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < filledStars
                          ? 'fill-current text-[#D4B48C]'
                          : 'text-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="border-l border-white/15 pl-4 text-xs">
                <p className="font-semibold text-white">
                  {cms.business.googleReviewCount}+ {language === 'es' ? 'Reseñas Google' : 'Google Reviews'}
                </p>
                <p className="text-[#D4B48C] mt-0.5">
                  Palm Bay · Brevard County
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Verified Reviews Grid (or Verified Reputation & Profile Cards when no quotes are loaded) */}
        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cms.reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;
              const loc =
                review.locationEn || review.locationEs
                  ? language === 'es'
                    ? review.locationEs
                    : review.locationEn
                  : review.location;
              const serviceLabel =
                language === 'es' ? review.serviceEs : review.serviceEn;
              const cardStars = Math.max(1, Math.min(5, review.rating || 5));

              return (
                <article
                  key={review.id}
                  className="bg-[#241C14] border border-white/12 hover:border-[#59B332]/70 transition-colors rounded-xl p-6 flex flex-col justify-between gap-5 shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${cardStars} out of 5 stars`}
                      >
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < cardStars
                                ? 'fill-current text-[#D4B48C]'
                                : 'text-white/25'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="text-[11px] font-medium text-[#59B332]">
                        {serviceLabel || t.reviews.googleBadge}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote
                        className="w-5 h-5 text-[#A67B5B] mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[#F7F5F0]/92 leading-relaxed">{text}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-white">{review.author}</p>
                      <p className="text-[#F7F5F0]/75 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#59B332]" aria-hidden="true" />
                        <span>{loc}</span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Verified Public Reputation Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-[#241C14] border border-[#A67B5B]/40 rounded-xl p-5 flex items-start gap-3.5 shadow-md">
                <div className="w-10 h-10 rounded-lg bg-[#1E7A20]/25 border border-[#59B332]/40 text-[#59B332] flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-current" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">100+ Google</p>
                  <p className="text-xs text-[#D4B48C] mt-0.5">
                    {language === 'es'
                      ? 'Reseñas citadas en Facebook oficial'
                      : 'Reviews cited on official Facebook'}
                  </p>
                </div>
              </div>

              <div className="bg-[#241C14] border border-[#A67B5B]/40 rounded-xl p-5 flex items-start gap-3.5 shadow-md">
                <div className="w-10 h-10 rounded-lg bg-[#A67B5B]/25 border border-[#D4B48C]/40 text-[#D4B48C] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">
                    {language === 'es' ? 'Desde 2008' : 'Est. 2008'}
                  </p>
                  <p className="text-xs text-[#F7F5F0]/80 mt-0.5">
                    {language === 'es'
                      ? 'Veteran-Owned · Enfoque en integridad'
                      : 'Veteran-Owned · Integrity-Driven'}
                  </p>
                </div>
              </div>

              <div className="bg-[#241C14] border border-[#A67B5B]/40 rounded-xl p-5 flex items-start gap-3.5 shadow-md">
                <div className="w-10 h-10 rounded-lg bg-[#1E7A20]/25 border border-[#59B332]/40 text-[#59B332] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">
                    {language === 'es' ? '0 Quejas BBB' : '0 BBB Complaints'}
                  </p>
                  <p className="text-xs text-[#F7F5F0]/80 mt-0.5">
                    {language === 'es'
                      ? 'Registro limpio en Central Florida (3 años)'
                      : 'Clean Central Florida record (3 yrs)'}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href={BHL_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#241C14] border border-white/15 hover:border-[#D4B48C] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1E7A20] text-[#D4B48C] flex items-center justify-center">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-white">
                      Google Business Profile
                    </h3>
                    <p className="text-sm text-[#F7F5F0]/85 leading-relaxed">
                      {language === 'es'
                        ? 'Lee nuestras reseñas verificadas directamente en Google o comparte tu experiencia tras nuestro trabajo en tu propiedad.'
                        : 'Read our verified customer reviews directly on Google Business or leave feedback after we complete your project.'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4B48C] group-hover:text-white transition-colors">
                  <span>{language === 'es' ? 'Abrir Perfil en Google' : 'Open Google Profile'}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </a>

              <a
                href={BHL_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#241C14] border border-white/15 hover:border-[#D4B48C] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1E7A20] text-[#D4B48C] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-white">
                      Facebook
                    </h3>
                    <p className="text-sm text-[#F7F5F0]/85 leading-relaxed">
                      {language === 'es'
                        ? 'Visita la página oficial de BHL Tree and Land Services en Facebook para actualizaciones, fotos o enviarnos un mensaje.'
                        : 'Visit BHL Tree and Land Services on Facebook for job updates, community feedback, or to send us a direct message.'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4B48C] group-hover:text-white transition-colors">
                  <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook Page'}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        )}

        {/* External Profile Links Bar */}
        <div className="bg-[#241C14] border border-[#A67B5B]/40 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">{sec.leaveReviewNote[language]}</p>
            <p className="text-sm text-[#F7F5F0]/85 leading-relaxed">
              {language === 'es'
                ? 'Atendiendo a propietarios y empresas en Palm Bay, Melbourne, West Melbourne, Malabar, Rockledge, Cocoa y todo Brevard County.'
                : 'Serving homeowners and commercial properties across Palm Bay, Melbourne, West Melbourne, Malabar, Rockledge, Cocoa & Brevard County.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={BHL_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1E7A20] hover:bg-[#145616] border border-[#59B332]/60 text-white px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>Google Business</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4B48C] shrink-0" aria-hidden="true" />
            </a>
            <a
              href={BHL_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#A67B5B]/70 hover:border-[#D4B48C] text-[#D4B48C] hover:text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
