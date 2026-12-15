import { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  DEFAULT_PROMPT_CONFIG,
  type PromptConfig,
} from '../data/kasihData';

interface PromptStudioSectionProps {
  config: PromptConfig;
  promptText: string;
  onChangeConfig: (next: PromptConfig) => void;
  onCopyPrompt: () => Promise<boolean>;
  copiedExternally: boolean;
}

const VISUAL_STYLES: PromptConfig['gayaVisual'][] = [
  'Editorial Kreatif',
  'Minimalis Estetik',
  'Hangat & Ceria',
  'Portofolio Modern',
];

const WEBSITE_FOCUSES: PromptConfig['fokusWebsite'][] = [
  'Portofolio DKV',
  'Profil Pribadi & Hobi',
  'Galeri Resep & Musik',
];

const SECTION_TOGGLES: Array<{
  key: keyof PromptConfig['bagian'];
  label: string;
}> = [
  { key: 'hero', label: 'Hero Perkenalan' },
  { key: 'tentang', label: 'Tentang Saya' },
  { key: 'karyaDkv', label: 'Galeri Karya DKV' },
  { key: 'hobiMemasak', label: 'Pojok Memasak' },
  { key: 'hobiMenyanyi', label: 'Pojok Menyanyi' },
  { key: 'kontak', label: 'Kontak & Footer' },
];

export function PromptStudioSection({
  config,
  promptText,
  onChangeConfig,
  onCopyPrompt,
  copiedExternally,
}: PromptStudioSectionProps) {
  const [localCopied, setLocalCopied] = useState(false);

  const isCopied = localCopied || copiedExternally;
  const wordCount = promptText.trim() ? promptText.trim().split(/\s+/).length : 0;
  const charCount = promptText.length;

  const handleCopyClick = async () => {
    const ok = await onCopyPrompt();
    if (ok) {
      setLocalCopied(true);
      window.setTimeout(() => setLocalCopied(false), 2400);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([promptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (config.nama.trim() || 'kasih-safitri')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `prompt-website-${safeName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const updateField = <K extends keyof PromptConfig>(key: K, value: PromptConfig[K]) => {
    onChangeConfig({ ...config, [key]: value });
  };

  const toggleSection = (sectionKey: keyof PromptConfig['bagian']) => {
    onChangeConfig({
      ...config,
      bagian: {
        ...config.bagian,
        [sectionKey]: !config.bagian[sectionKey],
      },
    });
  };

  return (
    <section id="prompt-website" className="py-20 lg:py-28 border-t border-[#E4E4E7] bg-[#FAFAFA]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#52525B] mb-3">
              03. Studio Prompt Website · Siap Salin &amp; Kustomisasi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113]">
              Prompt website siap pakai untuk Kasih Safitri.
            </h2>
            <p className="text-[15px] text-[#52525B] leading-relaxed mt-3">
              Ubah gaya visual, fokus halaman, atau bahasa prompt sesuai kebutuhan, lalu salin
              langsung untuk membuat website di AI builder maupun sebagai brief proyek DKV.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onChangeConfig(DEFAULT_PROMPT_CONFIG)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-sm font-medium text-[#52525B] hover:text-[#111113] border border-[#E4E4E7] bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset Data Kasih
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Configuration Controls */}
          <div className="lg:col-span-5 bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prompt-nama"
                  className="block text-xs font-medium text-[#52525B] mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="prompt-nama"
                  type="text"
                  value={config.nama}
                  onChange={(e) => updateField('nama', e.target.value)}
                  className="w-full min-h-[40px] px-3.5 py-2 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#E11D48] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="prompt-sekolah"
                  className="block text-xs font-medium text-[#52525B] mb-1.5"
                >
                  Sekolah
                </label>
                <input
                  id="prompt-sekolah"
                  type="text"
                  value={config.sekolah}
                  onChange={(e) => updateField('sekolah', e.target.value)}
                  className="w-full min-h-[40px] px-3.5 py-2 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#E11D48] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prompt-jurusan"
                  className="block text-xs font-medium text-[#52525B] mb-1.5"
                >
                  Jurusan
                </label>
                <input
                  id="prompt-jurusan"
                  type="text"
                  value={config.jurusan}
                  onChange={(e) => updateField('jurusan', e.target.value)}
                  className="w-full min-h-[40px] px-3.5 py-2 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#E11D48] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="prompt-hobi"
                  className="block text-xs font-medium text-[#52525B] mb-1.5"
                >
                  Hobi
                </label>
                <input
                  id="prompt-hobi"
                  type="text"
                  value={config.hobi}
                  onChange={(e) => updateField('hobi', e.target.value)}
                  className="w-full min-h-[40px] px-3.5 py-2 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#E11D48] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="prompt-bio"
                className="block text-xs font-medium text-[#52525B] mb-1.5"
              >
                Deskripsi Singkat Karakter
              </label>
              <textarea
                id="prompt-bio"
                rows={2}
                value={config.deskripsiSingkat}
                onChange={(e) => updateField('deskripsiSingkat', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-[#111113] focus:outline-none focus:border-[#E11D48] focus:bg-white transition-colors resize-none"
              />
            </div>

            <div className="pt-4 border-t border-[#E4E4E7] space-y-4">
              <div>
                <span className="block text-xs font-medium text-[#52525B] mb-2">
                  Gaya Visual Website
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {VISUAL_STYLES.map((style) => {
                    const active = config.gayaVisual === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => updateField('gayaVisual', style)}
                        className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                          active
                            ? 'bg-[#111113] text-white border-[#111113]'
                            : 'bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#111113]'
                        }`}
                      >
                        {style}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#52525B] mb-2">
                  Fokus Utama Website
                </span>
                <div className="flex flex-wrap gap-2">
                  {WEBSITE_FOCUSES.map((focus) => {
                    const active = config.fokusWebsite === focus;
                    return (
                      <button
                        key={focus}
                        type="button"
                        onClick={() => updateField('fokusWebsite', focus)}
                        className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                          active
                            ? 'bg-[#111113] text-white border-[#111113]'
                            : 'bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#111113]'
                        }`}
                      >
                        {focus}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-[#52525B] mb-2">Bahasa</span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F4F5] rounded-lg">
                    {(['Indonesia', 'English'] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => updateField('bahasa', lang)}
                        className={`min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          config.bahasa === lang
                            ? 'bg-white text-[#111113] shadow-xs'
                            : 'text-[#52525B] hover:text-[#111113]'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#52525B] mb-2">Format</span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F4F5] rounded-lg">
                    {(['Lengkap', 'Ringkas'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => updateField('format', fmt)}
                        className={`min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          config.format === fmt
                            ? 'bg-white text-[#111113] shadow-xs'
                            : 'text-[#52525B] hover:text-[#111113]'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {config.format === 'Lengkap' && (
                <div>
                  <span className="block text-xs font-medium text-[#52525B] mb-2">
                    Bagian Halaman yang Dimasukkan
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {SECTION_TOGGLES.map((item) => {
                      const checked = config.bagian[item.key];
                      return (
                        <label
                          key={item.key}
                          className="flex items-center gap-2.5 min-h-[36px] text-xs text-[#111113] cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSection(item.key)}
                            className="w-4 h-4 accent-[#E11D48] rounded border-[#E4E4E7] cursor-pointer"
                          />
                          <span>{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Live Prompt Output */}
          <div className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#52525B] flex items-center gap-2">
                <span className="font-semibold text-[#111113]">Hasil Prompt Website</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{wordCount} kata</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{charCount} karakter</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#111113] bg-[#F4F4F5] hover:bg-[#E4E4E7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Unduh .txt
                </button>

                <button
                  type="button"
                  onClick={handleCopyClick}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Prompt Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Salin Prompt
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#FAFAFA]/60 flex-1">
              <pre className="font-mono-code text-[13px] leading-relaxed text-[#111113] whitespace-pre-wrap break-words select-all">
                {promptText}
              </pre>
            </div>

            <div className="px-6 py-4 border-t border-[#E4E4E7] bg-white text-xs text-[#52525B] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                Tip: Tempel prompt ini langsung ke pembuat website AI atau jadikan panduan tugas
                DKV.
              </span>
              <span className="text-[#111113] font-medium whitespace-nowrap shrink-0">
                Gaya: {config.gayaVisual}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
