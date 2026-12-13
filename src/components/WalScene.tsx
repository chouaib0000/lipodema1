/**
 * "How the water jet works": a simplified cross-section of the tissue next to the three
 * steps of the procedure. Plain server-rendered SVG and text. GsapReveal scrubs it with the
 * scroll; without JavaScript or with reduced motion, the drawing shows the procedure under way.
 */
const STEPS = [
  { title: 'Infiltration', text: 'Une solution tumescente est infiltrée dans la zone à traiter. Elle endort localement les tissus : vous restez éveillée.' },
  { title: 'Jet d’eau', text: 'Un jet d’eau stérile pulsé décolle les cellules graisseuses, avec un geste doux qui respecte les vaisseaux lymphatiques.' },
  { title: 'Aspiration', text: 'La graisse décollée est aspirée par des micro-canules, introduites par de très petites incisions.' },
];

const TIP = 300; // x position of the cannula tip
const ROWS = [108, 206, 306];
const LOBULES = ROWS.flatMap((y, row) =>
  Array.from({ length: 12 }, (_, i) => ({
    row,
    x: 14 + i * 52 + (row % 2 ? 0 : 24),
    y: y + ((i * 7 + row * 5) % 9) - 4,
    r: 21 + ((i * 5 + row * 3) % 6),
  })),
);
const DROPS = Array.from({ length: 26 }, (_, i) => ({ x: 18 + ((i * 97) % 570), y: 88 + ((i * 53) % 240), r: 3 + (i % 3) }));

export default function WalScene() {
  return (
    <div data-wal className="mt-10 grid lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div className="sticky top-0 z-10 -mx-5 self-start bg-rose-950 px-5 pb-4 pt-5 lg:order-2 lg:top-[20vh] lg:mx-0 lg:p-0">
        <figure>
          <svg viewBox="0 0 600 400" className="w-full rounded-[28px] ring-1 ring-white/10" role="img" aria-label="Schéma : une micro-canule projette un jet d’eau dans la graisse, entre les vaisseaux lymphatiques, qui restent intacts.">
            <rect width="600" height="400" fill="#5B2233" />
            <path d="M0 0H600V58Q450 74 300 60T0 62Z" fill="#E7B7A6" />
            <path d="M0 62Q150 46 300 60T600 58V70Q450 86 300 72T0 74Z" fill="#C98878" />
            <path d="M0 356Q150 344 300 354T600 350V400H0Z" fill="#8E2F4B" />
            <rect data-wal-fluid x="0" y="70" width="600" height="284" fill="#8CC6D8" opacity="0.22" />
            <g fill="#F1CF95" stroke="#D9AA62" strokeWidth="1.5">
              {LOBULES.map((l) => {
                const treated = l.row === 1;
                const passed = treated && l.x < TIP + 12;
                return <circle key={`${l.row}-${l.x}`} cx={l.x} cy={l.y} r={l.r} opacity={passed ? 0 : 1} data-wal-fat={treated ? (passed ? 'passed' : 'ahead') : 'other'} data-dx={TIP - l.x} />;
              })}
            </g>
            <g data-wal-lymph fill="none" stroke="#9FE0CF" strokeWidth="6" strokeLinecap="round">
              <path d="M-10 158Q70 144 150 157T310 156T470 158T610 154" />
              <path d="M-10 257Q70 270 150 257T310 258T470 256T610 260" />
            </g>
            <g fill="#D3EEF5">
              {DROPS.map((d, i) => <circle key={i} data-wal-drop cx={d.x} cy={d.y} r={d.r} opacity="0.75" />)}
            </g>
            <g data-wal-cannula>
              <rect x="-340" y="198" width={TIP + 340} height="16" rx="8" fill="#DDE3E8" />
              <rect x="-340" y="201" width={TIP + 332} height="4" rx="2" fill="#FFFFFF" />
              <circle cx={TIP - 22} cy="206" r="4" fill="#5B2233" />
              <circle cx={TIP - 40} cy="206" r="4" fill="#5B2233" />
              <g data-wal-jet stroke="#D3EEF5" strokeWidth="5" strokeLinecap="round" strokeDasharray="16 12">
                <path d={`M${TIP + 8} 202L${TIP + 100} 184`} />
                <path d={`M${TIP + 10} 206H${TIP + 120}`} />
                <path d={`M${TIP + 8} 210L${TIP + 100} 228`} />
              </g>
            </g>
          </svg>
          <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-rose-100/80">
            <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#F1CF95]" />Graisse du lipœdème</span>
            <span className="flex items-center gap-2"><i className="h-1 w-4 rounded-full bg-[#9FE0CF]" />Vaisseaux lymphatiques</span>
            <span>Schéma simplifié</span>
          </figcaption>
        </figure>
      </div>
      <ol className="lg:order-1">
        {STEPS.map((s, i) => (
          <li key={s.title} data-wal-step className="flex flex-col justify-center py-7 motion-safe:min-h-[42vh] lg:motion-safe:min-h-[64vh]">
            <h3 className="font-serif text-3xl text-white lg:text-5xl"><span className="mr-3 text-rose-300">{i + 1}.</span>{s.title}</h3>
            <p className="mt-3 max-w-[30rem] text-[17px] leading-relaxed text-rose-100/85 lg:text-lg">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
