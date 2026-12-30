import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  BHL_FACEBOOK_URL,
  BHL_GOOGLE_PROFILE_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const SERVICE_BASE_TAG = 'Palm Bay · Melbourne · Brevard County';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : [
          'Palm Bay',
          'Melbourne',
          'West Melbourne',
          'Malabar',
          'Grant-Valkaria',
          'Rockledge',
          'Cocoa',
          'Viera',
          'Brevard County',
          'Indian River County',
        ];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[#18130E] text-[#F7F5F0] border-t border-[#A67B5B]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Service Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <div className="bg-white rounded-lg p-1.5 shadow-md inline-flex items-center justify-center">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-14 w-14 object-contain"
                  />
                </div>
              ) : (
                <BrandMark size="md" />
              )}
            </div>
            <div>
              <p className="font-display font-bold text-lg text-[#59B332] leading-snug">
                {biz.businessName}
              </p>
              <p className="text-xs text-[#D4B48C] font-medium mt-0.5">
                {SERVICE_BASE_TAG}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#F7F5F0]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#59B332] font-sans">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F5F0]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[#59B332] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#59B332] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              <li>
                <a
                  href="tel:+13217204905"
                  className="inline-flex items-center gap-2 text-xs text-[#F7F5F0]/80 hover:text-[#D4B48C] transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4B48C] shrink-0" aria-hidden="true" />
                  <span>(321) 720-4905 ({language === 'es' ? 'Alt.' : 'Alt.'})</span>
                </a>
              </li>

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#59B332] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[#D4B48C] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#F7F5F0]/85 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#59B332] shrink-0 mt-0.5" aria-hidden="true" />
                <span>326 Krefeld Rd NW, Palm Bay, FL 32907</span>
              </li>

              <li className="flex items-center gap-2 text-[#F7F5F0]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[#59B332] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  {language === 'es'
                    ? 'Wonzell Scarborough · Veteran-Owned · Est. 2008'
                    : 'Wonzell Scarborough · Veteran-Owned · Est. 2008'}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#59B332] font-sans">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#F7F5F0]/90">
              <Clock
                className="w-4 h-4 text-[#D4B48C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#F7F5F0]/75 mt-1">
                  {language === 'es'
                    ? 'Los estimados y consultas en sitio siempre son gratis.'
                    : 'Estimates and on-site consultations are always free.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href={BHL_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#59B332] hover:text-white transition-colors"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={BHL_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#D4B48C] hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#59B332] font-sans">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#F7F5F0]/85">
              <li>
                <a href="#estimator" className="hover:text-[#D4B48C] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#D4B48C] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4B48C] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#D4B48C] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#D4B48C] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage Card */}
        <div className="bg-[#241C14] border border-[#A67B5B]/45 rounded-xl overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <MapPin className="w-4 h-4 text-[#59B332]" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · Palm Bay, Melbourne &amp; Brevard County
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={BHL_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E7A20] hover:bg-[#145616] border border-[#59B332]/60 text-white px-3 py-1.5 text-xs font-bold transition-colors"
              >
                <span>{language === 'es' ? 'Ver Perfil Google' : 'Google Business Profile'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4B48C] shrink-0" aria-hidden="true" />
              </a>
              <a
                href={BHL_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#A67B5B]/70 hover:border-[#D4B48C] text-[#D4B48C] hover:text-white px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#140F0A] via-[#1E1711] to-[#241C14]">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-medium text-white">
                {language === 'es'
                  ? 'Tala y poda de árboles, destoconado, limpieza de lotes, nivelación y excavación, instalación de césped, entrega de tierra/arena/grava/piedra y cercas.'
                  : 'Tree removal, pruning, stump grinding, lot clearing, land leveling & excavation, sod installation, soil/sand/gravel/rock delivery & fencing.'}
              </p>
              <p className="text-xs text-[#F7F5F0]/75">
                {language === 'es'
                  ? 'Agenda tu consulta gratuita en el calendario (Lun–Vie) o llama al (321) 222-6786.'
                  : 'Schedule your free on-site quote on the weekday calendar or call (321) 222-6786.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cityBadges.map((city) => (
                <span
                  key={city}
                  className="rounded bg-[#18130E]/90 border border-white/15 px-2.5 py-1 text-xs font-medium text-[#F7F5F0]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Credits (ONLY company name changed per instructions) + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#59B332]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#F7F5F0]/85">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[#1E7A20] hover:bg-[#145616] border border-[#59B332]/55 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-[#D4B48C]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#241C14] hover:bg-[#1E7A20] border border-white/15 hover:border-[#59B332] px-3 py-1.5 text-xs font-semibold text-[#F7F5F0] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F5F0]/85 hover:text-[#D4B48C] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F5F0]/85 hover:text-[#D4B48C] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
