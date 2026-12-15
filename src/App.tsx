import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Check, Copy, Menu, X } from 'lucide-react';
import {
  DEFAULT_PROMPT_CONFIG,
  HERO_IMAGE,
  generateWebsitePrompt,
  type PromptConfig,
} from './data/kasihData';
import { ResilientImage } from './components/ResilientImage';
import { PortfolioSection } from './components/PortfolioSection';
import { HobbiesSection } from './components/HobbiesSection';
import { PromptStudioSection } from './components/PromptStudioSection';

const STORAGE_KEY = 'kasih_safitri_prompt_config_v1';

function loadInitialConfig(): PromptConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROMPT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PromptConfig>;
    return {
      ...DEFAULT_PROMPT_CONFIG,
      ...parsed,
      bagian: {
        ...DEFAULT_PROMPT_CONFIG.bagian,
        ...(parsed.bagian ?? {}),
      },
    };
  } catch {
    return DEFAULT_PROMPT_CONFIG;
  }
}

async function copyTextReliably(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to textarea copy below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [promptConfig, setPromptConfig] = useState<PromptConfig>(() => loadInitialConfig());
  const [headerCopied, setHeaderCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const generatedPrompt = useMemo(
    () => generateWebsitePrompt(promptConfig),
    [promptConfig]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(promptConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [promptConfig]);

  const handleCopyPrompt = async (): Promise<boolean> => {
    const ok = await copyTextReliably(generatedPrompt);
    if (ok) {
      setHeaderCopied(true);
      window.setTimeout(() => setHeaderCopied(false), 2400);
    }
    return ok;
  };

  const handleHeaderCta = async () => {
    await handleCopyPrompt();
    const el = document.getElementById('prompt-website');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113] flex flex-col">
      {/* Strictly 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAFAFA]/95 backdrop-blur-xs border-b border-[#E4E4E7]">
        <div className="max-w-[1200px] h-full mx-auto px-6 lg:px-8 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            className="font-display text-lg font-semibold tracking-tight text-[#111113] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
          >
            Kasih Safitri
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
          >
            <a
              href="#beranda"
              className="hover:text-[#111113] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
            <a
              href="#karya"
              className="hover:text-[#111113] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0"
            >
              Karya DKV
            </a>
            <a
              href="#hobi"
              className="hover:text-[#111113] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0"
            >
              Hobi
            </a>
            <a
              href="#prompt-website"
              className="hover:text-[#111113] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0"
            >
              Prompt Website
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleHeaderCta}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#111113] hover:bg-[#E11D48] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
            >
              {headerCopied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Salin Prompt
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-[#E4E4E7] flex items-center justify-center text-[#111113] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden bg-white border-b border-[#E4E4E7] px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#111113]"
          >
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Tentang
            </a>
            <a
              href="#karya"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Karya DKV
            </a>
            <a
              href="#hobi"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Hobi
            </a>
            <a
              href="#prompt-website"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#E11D48]"
            >
              Prompt Website
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Split-Screen Editorial Hero */}
        <section id="beranda" className="pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
                <div>
                  <p className="text-[13px] font-medium text-[#52525B] mb-5">
                    SMKN 4 PPU · Desain Komunikasi Visual · Penajam Paser Utara
                  </p>

                  <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-semibold tracking-tight leading-[1.06] text-[#111113]">
                    Kasih Safitri
                  </h1>

                  <p className="font-display text-xl sm:text-2xl text-[#111113]/85 mt-3">
                    Meramu rasa, nada, dan cerita visual.
                  </p>

                  <p className="text-base text-[#52525B] leading-relaxed mt-5 max-w-xl">
                    Halo, saya Kasih Safitri, siswi jurusan Desain Komunikasi Visual di SMKN 4
                    PPU. Di samping mendalami desain grafis, ilustrasi, dan tipografi, saya senang
                    menghabiskan waktu dengan memasak hidangan rumahan dan menyanyi. Website ini
                    sekaligus menyediakan prompt website siap salin untuk profil pribadi saya.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#prompt-website"
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
                  >
                    Buka Studio Prompt
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#karya"
                    className="inline-flex items-center min-h-[44px] px-4 py-3 text-sm font-medium text-[#111113] hover:text-[#E11D48] transition-colors whitespace-nowrap shrink-0"
                  >
                    Lihat Karya DKV
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Kasih Safitri sedang membuat sketsa desain grafis di meja studio terang bersama contoh warna dan kamera"
                    fallbackTitle="Studio Kreatif Kasih Safitri"
                    className="w-full h-full min-h-[340px] lg:min-h-[460px] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column Profile Strip below the Hero Split */}
            <div className="mt-14 pt-8 border-t border-[#E4E4E7] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <p className="text-xs text-[#52525B] mb-1">Sekolah</p>
                <p className="font-display text-lg font-semibold text-[#111113]">SMKN 4 PPU</p>
              </div>
              <div>
                <p className="text-xs text-[#52525B] mb-1">Kompetensi Keahlian</p>
                <p className="font-display text-lg font-semibold text-[#111113]">
                  Desain Komunikasi Visual
                </p>
              </div>
              <div>
                <p className="text-xs text-[#52525B] mb-1">Hobi Favorit</p>
                <p className="font-display text-lg font-semibold text-[#111113]">
                  Memasak &amp; Menyanyi
                </p>
              </div>
              <div>
                <p className="text-xs text-[#52525B] mb-1">Prompt Website</p>
                <p className="font-display text-lg font-semibold text-[#111113] tabular-nums">
                  4 Gaya Siap Pakai
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-t border-[#E4E4E7] bg-white py-3.5 overflow-hidden select-none"
        >
          <div className="editorial-marquee text-xs font-medium text-[#52525B] tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6">
                <span>Kasih Safitri</span>
                <span>·</span>
                <span>SMKN 4 PPU</span>
                <span>·</span>
                <span>Desain Komunikasi Visual</span>
                <span>·</span>
                <span>Memasak &amp; Food Styling</span>
                <span>·</span>
                <span>Menyanyi &amp; Akustik</span>
                <span>·</span>
                <span>Studio Prompt Website</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        <PortfolioSection />
        <HobbiesSection />
        <PromptStudioSection
          config={promptConfig}
          promptText={generatedPrompt}
          onChangeConfig={setPromptConfig}
          onCopyPrompt={handleCopyPrompt}
          copiedExternally={headerCopied}
        />
      </main>

      <footer className="border-t border-[#E4E4E7] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#52525B]">
          <div>
            <span className="font-display text-sm font-semibold text-[#111113]">
              Kasih Safitri
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>SMKN 4 PPU</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Desain Komunikasi Visual</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#beranda" className="hover:text-[#111113] transition-colors">
              Beranda
            </a>
            <a href="#karya" className="hover:text-[#111113] transition-colors">
              Karya DKV
            </a>
            <a href="#hobi" className="hover:text-[#111113] transition-colors">
              Hobi
            </a>
            <a href="#prompt-website" className="hover:text-[#111113] transition-colors">
              Prompt Website
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
