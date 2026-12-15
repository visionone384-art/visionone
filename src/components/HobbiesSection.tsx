import { useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  COOKING_RECIPES,
  HOBBY_COOKING_IMAGE,
  HOBBY_SINGING_IMAGE,
  SINGING_TRACKS,
} from '../data/kasihData';
import { ResilientImage } from './ResilientImage';

export function HobbiesSection() {
  const [selectedRecipeId, setSelectedRecipeId] = useState(COOKING_RECIPES[0].id);
  const [selectedTrackId, setSelectedTrackId] = useState(SINGING_TRACKS[0].id);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const activeRecipe =
    COOKING_RECIPES.find((recipe) => recipe.id === selectedRecipeId) ?? COOKING_RECIPES[0];
  const activeTrack =
    SINGING_TRACKS.find((track) => track.id === selectedTrackId) ?? SINGING_TRACKS[0];

  const playChordPreview = (trackId: string, frequencies: number[]) => {
    setSelectedTrackId(trackId);
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextCtor();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      setPlayingTrackId(trackId);

      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.07, now + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.2);
      });

      window.setTimeout(() => {
        setPlayingTrackId((current) => (current === trackId ? null : current));
      }, 1250);
    } catch {
      setPlayingTrackId(null);
    }
  };

  return (
    <section id="hobi" className="py-20 lg:py-28 border-t border-[#E4E4E7] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-[13px] font-medium text-[#52525B] mb-3">
            02. Dua Hobi Utama · Memasak &amp; Menyanyi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113]">
            Di luar layar desain, kreativitas tetap hidup lewat rasa dan suara.
          </h2>
        </div>

        <div className="space-y-20">
          {/* Hobby 1: Memasak */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]">
              <ResilientImage
                src={HOBBY_COOKING_IMAGE}
                alt="Sajian masakan rumahan Indonesia tertata rapi dalam mangkuk keramik di meja batu terang"
                fallbackTitle="Memasak & Food Styling"
                className="w-full h-full min-h-[320px] object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#52525B] mb-2">
                  Hobi 01 · Dapur &amp; Food Styling
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111113]">
                  Memasak sebagai latihan komposisi warna dan tekstur.
                </h3>
                <p className="text-[15px] text-[#52525B] leading-relaxed mt-3">
                  Bagi Kasih, memasak bukan sekadar meracik bumbu agar lezat, tetapi juga cara
                  melatih kepekaan visual—mulai dari memilih wadah keramik, menyeimbangkan warna
                  lauk, hingga memotretnya dengan cahaya pagi.
                </p>

                <div
                  className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] rounded-xl mt-6 w-fit max-w-full"
                  role="tablist"
                  aria-label="Pilihan resep favorit Kasih"
                >
                  {COOKING_RECIPES.map((recipe) => {
                    const isActive = recipe.id === activeRecipe.id;
                    return (
                      <button
                        key={recipe.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedRecipeId(recipe.id)}
                        className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                          isActive
                            ? 'bg-white text-[#111113] shadow-xs'
                            : 'text-[#52525B] hover:text-[#111113]'
                        }`}
                      >
                        {recipe.name.split('&')[0].trim()}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-[#E4E4E7] space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-semibold text-[#111113]">
                    {activeRecipe.name}
                  </h4>
                  <span className="text-xs text-[#52525B] tabular-nums">
                    {activeRecipe.prepTime} · {activeRecipe.tasteProfile}
                  </span>
                </div>

                <p className="text-sm text-[#52525B] leading-relaxed">
                  {activeRecipe.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-[#111113]">
                  {activeRecipe.ingredients.map((item) => (
                    <div key={item} className="py-1 border-b border-[#F4F4F5]">
                      {item}
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#52525B] leading-relaxed pt-1">
                  <span className="font-semibold text-[#111113]">Catatan visual DKV: </span>
                  {activeRecipe.platingNote}
                </p>
              </div>
            </div>
          </div>

          {/* Hobby 2: Menyanyi */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-12 border-t border-[#E4E4E7]">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#52525B] mb-2">
                  Hobi 02 · Vokal &amp; Suasana Akustik
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111113]">
                  Menyanyi untuk menjaga ritme dan kejujuran rasa.
                </h3>
                <p className="text-[15px] text-[#52525B] leading-relaxed mt-3">
                  Sama seperti desain yang punya irama ruang dan jeda, bernyanyi membantu Kasih
                  mengekspresikan emosi secara jujur. Mulai dari latihan akustik santai hingga
                  persiapan pentas seni di sekolah.
                </p>
              </div>

              <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                {SINGING_TRACKS.map((track, idx) => {
                  const isSelected = track.id === activeTrack.id;
                  const isPlaying = playingTrackId === track.id;

                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => playChordPreview(track.id, track.chordFrequencies)}
                      className={`w-full py-3.5 px-3 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E11D48] ${
                        isSelected ? 'bg-[#FAFAFA]' : 'hover:bg-[#FAFAFA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono-code text-[#52525B] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span
                            className={`text-sm font-semibold truncate ${
                              isSelected ? 'text-[#E11D48]' : 'text-[#111113]'
                            }`}
                          >
                            {track.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B] mt-0.5 pl-7">
                          {track.mood} · Nada {track.keySignature} ·{' '}
                          <span className="tabular-nums">{track.tempo}</span>
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111113] whitespace-nowrap shrink-0">
                        <Volume2
                          className={`w-4 h-4 ${isPlaying ? 'text-[#E11D48]' : 'text-[#52525B]'}`}
                          aria-hidden="true"
                        />
                        {isPlaying ? 'Berbunyi' : 'Coba nada'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#52525B] leading-relaxed">
                <span className="font-semibold text-[#111113]">{activeTrack.title}: </span>
                {activeTrack.note}
              </p>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]">
              <ResilientImage
                src={HOBBY_SINGING_IMAGE}
                alt="Mikrofon kondensor studio di samping gitar akustik kayu dan buku catatan lirik dengan cahaya sore"
                fallbackTitle="Menyanyi & Akustik"
                className="w-full h-full min-h-[320px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
