import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PORTFOLIO_WORKS, type PortfolioWork, type WorkCategory } from '../data/kasihData';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: WorkCategory[] = [
  'Semua',
  'Desain Grafis',
  'Kuliner & Visual',
  'Musik & Cover',
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('Semua');
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);

  const filteredWorks =
    activeCategory === 'Semua'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedWork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedWork(null);
      } else if (event.key === 'ArrowRight') {
        const idx = filteredWorks.findIndex((item) => item.id === selectedWork.id);
        if (idx >= 0 && filteredWorks.length > 1) {
          setSelectedWork(filteredWorks[(idx + 1) % filteredWorks.length]);
        }
      } else if (event.key === 'ArrowLeft') {
        const idx = filteredWorks.findIndex((item) => item.id === selectedWork.id);
        if (idx >= 0 && filteredWorks.length > 1) {
          setSelectedWork(
            filteredWorks[(idx - 1 + filteredWorks.length) % filteredWorks.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork, filteredWorks]);

  const navigateModal = (direction: 'prev' | 'next') => {
    if (!selectedWork || filteredWorks.length <= 1) return;
    const currentIndex = filteredWorks.findIndex((item) => item.id === selectedWork.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredWorks.length
        : (currentIndex - 1 + filteredWorks.length) % filteredWorks.length;
    setSelectedWork(filteredWorks[nextIndex]);
  };

  return (
    <section id="karya" className="py-20 lg:py-28 border-t border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#52525B] mb-3">
              01. Eksplorasi Jurusan · Desain Komunikasi Visual
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113]">
              Karya visual yang lahir dari dapur, nada, dan ruang kelas.
            </h2>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-[#F4F4F5] rounded-xl overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter kategori karya DKV"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                    isActive
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredWorks.map((work, index) => {
            const isLarge = activeCategory === 'Semua' && (index === 0 || index === 3);
            const spanClass = isLarge ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <article
                key={work.id}
                className={`${spanClass} group bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(work)}
                  className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E11D48]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F5]">
                    {work.image ? (
                      <ResilientImage
                        src={work.image}
                        alt={work.imageAlt}
                        fallbackTitle={work.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : work.typographicCover ? (
                      <div className="w-full h-full bg-[#111113] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                        <svg
                          viewBox="0 0 400 300"
                          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                          aria-hidden="true"
                        >
                          <circle cx="320" cy="150" r="60" fill="none" stroke="#E11D48" strokeWidth="1.5" />
                          <circle cx="320" cy="150" r="95" fill="none" stroke="#E11D48" strokeWidth="1.2" />
                          <circle cx="320" cy="150" r="130" fill="none" stroke="#FFFFFF" strokeWidth="0.9" />
                          <circle cx="320" cy="150" r="165" fill="none" stroke="#FFFFFF" strokeWidth="0.7" />
                          <line x1="28" y1="240" x2="372" y2="240" stroke="#FFFFFF" strokeWidth="0.6" />
                        </svg>

                        <div className="relative flex items-center justify-between text-xs text-zinc-300 font-mono-code">
                          <span>{work.typographicCover.eyebrow}</span>
                          <span>{work.typographicCover.catalogCode}</span>
                        </div>

                        <div className="relative my-auto py-4">
                          <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-white">
                            {work.typographicCover.mainTitle}
                          </p>
                          <p className="text-sm text-zinc-300 mt-2">
                            {work.typographicCover.subtitle}
                          </p>
                        </div>

                        <div className="relative flex items-center justify-between text-xs text-zinc-300 pt-4 border-t border-white/15 font-mono-code">
                          <span>Kasih Safitri</span>
                          <span>Durasi {work.typographicCover.trackLength}</span>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#52525B] mb-2">
                        <span>{work.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{work.role}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{work.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-semibold text-[#111113] group-hover:text-[#E11D48] transition-colors">
                          {work.title}
                        </h3>
                        <ArrowUpRight
                          className="w-5 h-5 text-[#52525B] group-hover:text-[#E11D48] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-sm text-[#52525B] leading-relaxed mt-2">
                        {work.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between text-xs text-[#52525B]">
                      <span>{work.tools}</span>
                      <span className="font-medium text-[#111113] whitespace-nowrap shrink-0">
                        Lihat detail
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedWork && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#E4E4E7]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2 text-xs text-[#52525B]">
                <span>{selectedWork.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedWork.year}</span>
                <span aria-hidden="true">·</span>
                <span>Kasih Safitri</span>
              </div>
              <div className="flex items-center gap-2">
                {filteredWorks.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateModal('prev')}
                      aria-label="Karya sebelumnya"
                      className="w-10 h-10 rounded-lg border border-[#E4E4E7] flex items-center justify-center text-[#111113] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal('next')}
                      aria-label="Karya berikutnya"
                      className="w-10 h-10 rounded-lg border border-[#E4E4E7] flex items-center justify-center text-[#111113] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  aria-label="Tutup pratinjau"
                  className="w-10 h-10 rounded-lg bg-[#111113] text-white flex items-center justify-center hover:bg-[#E11D48] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#F4F4F5] aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
                {selectedWork.image ? (
                  <ResilientImage
                    src={selectedWork.image}
                    alt={selectedWork.imageAlt}
                    fallbackTitle={selectedWork.title}
                    className="w-full h-full object-cover"
                  />
                ) : selectedWork.typographicCover ? (
                  <div className="w-full h-full min-h-[340px] bg-[#111113] text-white p-10 flex flex-col justify-between">
                    <div className="text-xs text-zinc-300 font-mono-code flex justify-between">
                      <span>{selectedWork.typographicCover.eyebrow}</span>
                      <span>{selectedWork.typographicCover.catalogCode}</span>
                    </div>
                    <div>
                      <p className="font-display text-4xl font-semibold">
                        {selectedWork.typographicCover.mainTitle}
                      </p>
                      <p className="text-sm text-zinc-300 mt-2">
                        {selectedWork.typographicCover.subtitle}
                      </p>
                    </div>
                    <div className="text-xs text-zinc-400 font-mono-code border-t border-white/15 pt-4 flex justify-between">
                      <span>Konsep Sampul Digital</span>
                      <span>{selectedWork.typographicCover.trackLength}</span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <h3 id="lightbox-title" className="font-display text-2xl font-semibold text-[#111113]">
                    {selectedWork.title}
                  </h3>
                  <p className="text-sm text-[#52525B] mt-4 leading-relaxed">
                    {selectedWork.story}
                  </p>
                </div>

                <dl className="space-y-3 pt-6 border-t border-[#E4E4E7] text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#52525B]">Peran</dt>
                    <dd className="font-medium text-[#111113] text-right">{selectedWork.role}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#52525B]">Perangkat</dt>
                    <dd className="font-medium text-[#111113] text-right">{selectedWork.tools}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#52525B]">Konteks</dt>
                    <dd className="font-medium text-[#111113] text-right">
                      SMKN 4 PPU · DKV
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
