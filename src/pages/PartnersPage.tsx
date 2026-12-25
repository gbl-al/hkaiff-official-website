import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { PARTNERS_TIERS } from '../data/festivalData';
import { SectionHeading, RegistrationForm } from '../components/SharedUI';
import { SlideDrawer } from '../components/MotionUI';
import { asset } from '../utils/assets';

const PartnerMonochromeMark: React.FC<{ index: number; inverse?: boolean }> = ({ index, inverse = false }) => {
  const stroke = inverse ? 'rgba(222,201,164,0.85)' : 'currentColor';
  const variant = index % 4;
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 mb-4 opacity-75" fill="none" aria-hidden="true">
      {variant === 0 && (
        <>
          <rect x="6" y="6" width="28" height="28" stroke={stroke} strokeWidth="1.2" />
          <circle cx="20" cy="20" r="7" stroke={stroke} strokeWidth="1.2" />
        </>
      )}
      {variant === 1 && (
        <>
          <circle cx="20" cy="20" r="14" stroke={stroke} strokeWidth="1.2" />
          <path d="M16 14L26 20L16 26V14Z" stroke={stroke} strokeWidth="1.2" />
        </>
      )}
      {variant === 2 && (
        <>
          <polygon points="20,5 34,20 20,35 6,20" stroke={stroke} strokeWidth="1.2" />
          <circle cx="20" cy="20" r="3" fill={stroke} />
        </>
      )}
      {variant === 3 && (
        <>
          <line x1="8" y1="12" x2="32" y2="12" stroke={stroke} strokeWidth="1.2" />
          <line x1="8" y1="20" x2="32" y2="20" stroke={stroke} strokeWidth="1.2" />
          <line x1="8" y1="28" x2="24" y2="28" stroke={stroke} strokeWidth="1.2" />
        </>
      )}
    </svg>
  );
};

export const PartnersPage: React.FC = () => {
  const { t } = useLang();
  const [partnerDrawer, setPartnerDrawer] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-20">
      <SectionHeading
        bordered
        title={L('合作伙伴', '合作夥伴', 'Partners & Patrons')}
        action={
          <div className="flex items-center gap-5">
            <a href={asset('/downloads/HKAIFF-2027-Partner-Prospectus.txt')} download className="editorial-link text-xs text-ink-secondary hover:text-ink">
              <Download className="w-3.5 h-3.5 text-champagne" />
              {t(L('合作手册', '合作手冊', 'Prospectus'))}
            </a>
            <button type="button" onClick={() => setPartnerDrawer(true)} className="px-6 py-3 btn-luxury-primary text-xs tracking-[0.14em] uppercase cursor-pointer">
              {t(L('合作申请', '合作申請', 'Partner Inquiry'))}
            </button>
          </div>
        }
      />

      <div className="space-y-20">
        {PARTNERS_TIERS.map((tier, idx) => (
          <section key={tier.tierKey} className="space-y-8">
            <div className="flex items-center gap-4">
              <span className="text-xs font-numeral text-champagne">0{idx + 1}</span>
              <h3 className="font-serif-editorial text-2xl font-normal text-ink">{t(tier.title)}</h3>
              <div className="flex-1 h-px bg-[var(--border-hairline)]" />
            </div>
            <div className={`grid gap-6 ${idx === 0 ? 'md:grid-cols-3' : idx === 1 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {tier.items.map((p, pIdx) => (
                <div
                  key={p.name}
                  className={`group text-center flex flex-col items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 ${
                    idx === 0 ? 'py-12 px-6 surface-contrast' : 'py-9 px-5 surface-card text-champagne'
                  }`}
                >
                  <PartnerMonochromeMark index={idx * 3 + pIdx} inverse={idx === 0} />
                  <div className={`font-serif-editorial font-normal tracking-wide ${idx === 0 ? 'text-2xl' : 'text-xl text-ink'}`}>
                    {p.name}
                  </div>
                  <div className={`text-[11px] mt-2 ${idx === 0 ? 'opacity-65' : 'text-ink-muted'}`}>{t(p.sub)}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <SlideDrawer
        open={partnerDrawer}
        onClose={() => setPartnerDrawer(false)}
        eyebrow={L('PARTNERSHIP', 'PARTNERSHIP', 'PARTNERSHIP')}
        title={L('官方合作与赞助申请', '官方合作與贊助申請', 'Partnership & Sponsorship Inquiry')}
      >
        <RegistrationForm
          type="partner"
          detailsPlaceholder={L('请说明意向合作层级（联合主办 / 品牌赞助 / 技术算力 / 院校合作）…', '請說明意向合作層級（聯合主辦 / 品牌贊助 / 技術算力 / 院校合作）…', 'Indicate desired tier (Co-Host / Brand / Compute / Academic)...')}
        />
      </SlideDrawer>
    </div>
  );
};
