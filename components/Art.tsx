import type { ReactNode } from "react";

// Small pictures of what a client actually gets, drawn in code so they stay sharp and light on any
// screen. All decorative: the words beside them carry the meaning.

function Bar({ x, y, w, h = 7, className = "fill-line" }: { x: number; y: number; w: number; h?: number; className?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={className} />;
}

function Sheet({ x, y, w, h, r = 14, className = "fill-card" }: { x: number; y: number; w: number; h: number; r?: number; className?: string }) {
  return (
    <>
      <rect x={x} y={y + 6} width={w} height={h} rx={r} className="fill-text opacity-8" />
      <rect x={x} y={y} width={w} height={h} rx={r} className={className} />
    </>
  );
}

function Tick({ x, y, className = "fill-text" }: { x: number; y: number; className?: string }) {
  return (
    <>
      <circle cx={x} cy={y} r={9} className={className} />
      <path d={`M${x - 4} ${y + 0.5}l3 3 5-6`} className="fill-none stroke-card" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Words({ x, y, size = 12, children, className = "fill-text", anchor }: { x: number; y: number; size?: number; children: string; className?: string; anchor?: "middle" }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={650} textAnchor={anchor} className={`font-sans ${className}`}>
      {children}
    </text>
  );
}

const cursor = "M0 0l0 21 5.6-5 3.6 8.4 4.4-1.9-3.6-8.2 7.6-.6z";

const drawings = {
  // A website in a browser window.
  "web-engineering": (
    <>
      <Sheet x={38} y={26} w={232} h={164} />
      <circle cx={56} cy={42} r={3.5} className="fill-vermilion" />
      <circle cx={68} cy={42} r={3.5} className="fill-line" />
      <circle cx={80} cy={42} r={3.5} className="fill-line" />
      <Bar x={100} y={37} w={104} h={10} className="fill-card-hi" />
      <Bar x={56} y={72} w={92} h={13} className="fill-text" />
      <Bar x={56} y={92} w={66} h={13} className="fill-text" />
      <Bar x={56} y={118} w={84} h={6} />
      <Bar x={56} y={129} w={62} h={6} />
      <rect x={56} y={150} width={62} height={22} rx={11} className="fill-vermilion" />
      <rect x={166} y={66} width={88} height={108} rx={12} className="fill-sun" />
      <circle cx={210} cy={108} r={22} className="fill-vermilion" />
      <path d="M166 150c26-24 52-24 88 0v12a12 12 0 0 1-12 12h-64a12 12 0 0 1-12-12z" className="fill-text" />
      <Sheet x={232} y={96} w={58} h={104} r={13} />
      <rect x={240} y={106} width={42} height={36} rx={7} className="fill-sky" />
      <Bar x={240} y={150} w={36} className="fill-text" />
      <Bar x={240} y={163} w={26} h={5} />
      <rect x={240} y={176} width={42} height={14} rx={7} className="fill-vermilion" />
    </>
  ),
  // Screens joined into a flow, with a pointer on the next step.
  "product-design": (
    <>
      <path d="M108 96h40M212 96c22 0 10 42 32 42" className="fill-none stroke-text" strokeWidth={2} strokeDasharray="4 5" strokeLinecap="round" />
      <Sheet x={34} y={36} w={76} h={132} />
      <rect x={44} y={48} width={56} height={44} rx={8} className="fill-rose" />
      <Bar x={44} y={102} w={48} className="fill-text" />
      <Bar x={44} y={116} w={38} h={5} />
      <rect x={44} y={138} width={56} height={18} rx={9} className="fill-text" />
      <Sheet x={140} y={24} w={76} h={132} />
      <Bar x={150} y={38} w={36} className="fill-text" />
      {[54, 80, 106].map((y, i) => (
        <g key={y}>
          <rect x={150} y={y} width={56} height={20} rx={7} className={i === 1 ? "fill-vermilion" : "fill-card-hi"} />
        </g>
      ))}
      <Bar x={150} y={138} w={30} h={5} />
      <Sheet x={236} y={70} w={58} h={118} />
      <circle cx={265} cy={106} r={16} className="fill-mint" />
      <path d="M258 106.5l5 5 9-10" className="fill-none stroke-text" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Bar x={248} y={134} w={34} className="fill-text" />
      <Bar x={248} y={148} w={24} h={5} />
      <path d={cursor} transform="translate(192 92)" className="fill-text stroke-card" strokeWidth={2} strokeLinejoin="round" />
    </>
  ),
  // A question answered from the company's own files.
  "ai-machine-learning": (
    <>
      <rect x={116} y={28} width={172} height={42} rx={14} className="fill-text" />
      <path d="M266 68h14v13z" className="fill-text" />
      <Words x={131} y={54} className="fill-card">Where&#8217;s the price list?</Words>
      <Sheet x={34} y={88} w={196} h={98} />
      <path d="M50 184h18l-18 15z" className="fill-card" />
      <circle cx={58} cy={112} r={10} className="fill-vermilion" />
      <path d="M58 106v12M52 112h12" className="stroke-ink" strokeWidth={2} strokeLinecap="round" />
      <Words x={76} y={116}>Found it, page 4.</Words>
      <Bar x={50} y={132} w={150} h={6} />
      <Bar x={50} y={143} w={112} h={6} />
      <rect x={50} y={158} width={84} height={18} rx={9} className="fill-sky" />
      <Words x={62} y={171} size={10}>Price list.pdf</Words>
      <Sheet x={246} y={106} w={46} h={60} r={9} />
      <Bar x={254} y={118} w={28} h={5} className="fill-text" />
      <Bar x={254} y={129} w={30} h={4} />
      <Bar x={254} y={138} w={24} h={4} />
      <Bar x={254} y={147} w={28} h={4} />
    </>
  ),
  // A brand sheet: a mark, type and colours.
  branding: (
    <>
      <g transform="rotate(-5 110 110)">
        <Sheet x={36} y={38} w={136} h={144} />
        <Words x={54} y={116} size={64}>Aa</Words>
        <Bar x={54} y={140} w={86} className="fill-text" />
        <Bar x={54} y={154} w={58} h={5} />
      </g>
      <g transform="rotate(4 230 100)">
        <Sheet x={164} y={34} w={124} h={92} className="fill-vermilion" />
        <circle cx={212} cy={80} r={22} className="fill-card" />
        <path d="M212 58a22 22 0 0 1 0 44z" className="fill-text" />
        <rect x={238} y={58} width={22} height={44} rx={11} className="fill-text" />
      </g>
      {["fill-text", "fill-vermilion", "fill-sun", "fill-rose", "fill-sky"].map((c, i) => (
        <circle key={c} cx={172 + i * 27} cy={164} r={17} className={`${c} stroke-card`} strokeWidth={4} />
      ))}
    </>
  ),
  // A lead moving through connected tools.
  automation: (
    <>
      <path d="M110 66h40c30 0 14 0 40 0M236 86c0 34-14 34-44 34h-50c-32 0-46 6-46 30" className="fill-none stroke-text" strokeWidth={2} strokeDasharray="4 5" strokeLinecap="round" />
      <Sheet x={30} y={42} w={92} h={48} />
      <circle cx={50} cy={66} r={9} className="fill-vermilion" />
      <Words x={64} y={70} size={11.5}>New lead</Words>
      <Sheet x={178} y={42} w={122} h={48} />
      <circle cx={197} cy={66} r={9} className="fill-sky" />
      <Words x={211} y={70} size={11.5}>Customer list</Words>
      <Sheet x={34} y={140} w={124} h={48} />
      <circle cx={54} cy={164} r={9} className="fill-sun" />
      <Words x={69} y={168} size={11.5}>Tell the team</Words>
      <Sheet x={186} y={140} w={104} h={48} className="fill-text" />
      <Tick x={206} y={164} className="fill-vermilion" />
      <Words x={222} y={168} className="fill-card">All done</Words>
      <path d="M158 164h26" className="fill-none stroke-text" strokeWidth={2} strokeDasharray="4 5" strokeLinecap="round" />
    </>
  ),
  // An ad next to the simple report behind it. No figures, because none are real.
  "marketing-systems": (
    <>
      <g transform="rotate(-4 90 110)">
        <Sheet x={34} y={30} w={104} h={156} />
        <rect x={44} y={40} width={84} height={82} rx={9} className="fill-rose" />
        <circle cx={86} cy={81} r={22} className="fill-vermilion" />
        <circle cx={86} cy={81} r={9} className="fill-card" />
        <Bar x={44} y={134} w={70} className="fill-text" />
        <Bar x={44} y={147} w={48} h={5} />
        <rect x={44} y={160} width={50} height={16} rx={8} className="fill-text" />
      </g>
      <Sheet x={156} y={56} w={134} h={118} />
      <Bar x={170} y={71} w={50} className="fill-text" />
      {[34, 46, 40, 60].map((h, i) => (
        <rect key={i} x={171 + i * 27} y={158 - h} width={18} height={h} rx={5} className={i === 3 ? "fill-vermilion" : "fill-line"} />
      ))}
    </>
  ),
  // The monthly care checklist.
  maintenance: (
    <>
      <Sheet x={52} y={24} w={176} h={168} />
      <Words x={70} y={51} size={13}>This month</Words>
      {["Updates installed", "Backups checked", "Speed tested", "Small fixes made"].map((t, i) => (
        <g key={t}>
          <Tick x={79} y={76 + i * 30} className={i === 3 ? "fill-vermilion" : "fill-text"} />
          <Words x={97} y={80 + i * 30}>{t}</Words>
        </g>
      ))}
      <g transform="rotate(8 252 74)">
        <path d="M252 34l30 11v25c0 20-13 32-30 38-17-6-30-18-30-38V45z" className="fill-text" />
        <path d="M240 70l9 9 16-18" className="fill-none stroke-card" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
  // Step 1: a conversation that turns into a brief.
  listen: (
    <>
      <rect x={24} y={30} width={154} height={38} rx={14} className="fill-text" />
      <path d="M42 66h16l-16 14z" className="fill-text" />
      <Words x={42} y={54} className="fill-card">What&#8217;s stuck today?</Words>
      <rect x={128} y={82} width={172} height={38} rx={14} className="fill-vermilion" />
      <path d="M266 118h16v14z" className="fill-vermilion" />
      <Words x={145} y={106} className="fill-ink">We answer every email</Words>
      <g transform="rotate(-3 120 160)">
        <Sheet x={38} y={118} w={150} h={96} />
        <Words x={54} y={140} size={13}>Your brief</Words>
        {[158, 176, 194].map((y, i) => (
          <g key={y}>
            <circle cx={59} cy={y} r={5} className={["fill-vermilion", "fill-sky", "fill-mint"][i]} />
            <Bar x={72} y={y - 3} w={[92, 74, 84][i]} h={6} />
          </g>
        ))}
      </g>
    </>
  ),
  // Step 2: three directions, one chosen.
  sketch: (
    <>
      <g transform="rotate(-7 78 110)">
        <Sheet x={26} y={50} w={96} h={124} />
        <rect x={36} y={60} width={76} height={54} rx={8} className="fill-sky" />
        <Bar x={36} y={126} w={60} className="fill-text" />
        <Bar x={36} y={140} w={44} h={5} />
      </g>
      <g transform="rotate(7 242 110)">
        <Sheet x={198} y={50} w={96} h={124} />
        <Bar x={208} y={64} w={64} h={12} className="fill-text" />
        <Bar x={208} y={82} w={44} h={12} className="fill-text" />
        <rect x={208} y={106} width={76} height={56} rx={8} className="fill-mint" />
      </g>
      <Sheet x={104} y={32} w={112} h={148} />
      <rect x={104} y={32} width={112} height={148} rx={14} className="fill-none stroke-vermilion" strokeWidth={4} />
      <circle cx={160} cy={82} r={30} className="fill-sun" />
      <circle cx={160} cy={82} r={13} className="fill-vermilion" />
      <Bar x={120} y={126} w={80} h={10} className="fill-text" />
      <Bar x={120} y={143} w={58} h={5} />
      <rect x={126} y={164} width={68} height={28} rx={14} className="fill-text" />
      <Words x={160} y={182} anchor="middle" className="fill-card">This one</Words>
    </>
  ),
  // Step 3: the page and the code taking shape together.
  build: (
    <>
      <Sheet x={96} y={24} w={196} h={134} />
      <circle cx={112} cy={39} r={3.5} className="fill-vermilion" />
      <circle cx={123} cy={39} r={3.5} className="fill-line" />
      <circle cx={134} cy={39} r={3.5} className="fill-line" />
      <Bar x={112} y={64} w={72} h={12} className="fill-text" />
      <Bar x={112} y={82} w={52} h={12} className="fill-text" />
      <Bar x={112} y={106} w={66} h={5} />
      <rect x={112} y={122} width={52} height={20} rx={10} className="fill-vermilion" />
      <rect x={198} y={56} width={78} height={86} rx={10} className="fill-lilac" />
      <circle cx={237} cy={99} r={20} className="fill-text" />
      <Sheet x={28} y={98} w={112} h={92} className="fill-text" />
      {[
        [42, 114, 34, "fill-vermilion"],
        [82, 114, 40, "fill-sky"],
        [52, 129, 56, "fill-sun"],
        [52, 144, 38, "fill-rose"],
        [42, 159, 48, "fill-mint"],
        [42, 174, 28, "fill-vermilion"],
      ].map(([x, y, w, c]) => (
        <Bar key={`${x}-${y}`} x={x as number} y={y as number} w={w as number} h={6} className={c as string} />
      ))}
      <Sheet x={168} y={164} w={124} h={36} r={18} />
      <circle cx={186} cy={182} r={6} className="fill-vermilion" />
      <Words x={199} y={186}>Preview is live</Words>
    </>
  ),
  // Step 4: the handover.
  launch: (
    <>
      <Sheet x={34} y={28} w={150} h={104} className="fill-text" />
      <circle cx={109} cy={76} r={22} className="fill-vermilion" />
      <path d="M103 66v20l17-10z" className="fill-ink" />
      <Bar x={50} y={114} w={118} h={5} className="fill-soft" />
      <Bar x={50} y={114} w={62} h={5} className="fill-vermilion" />
      <Sheet x={146} y={76} w={142} h={116} />
      <Words x={162} y={101} size={13}>All yours</Words>
      {["Domain", "Site and code", "How-to guide"].map((t, i) => (
        <g key={t}>
          <Tick x={171} y={122 + i * 25} />
          <Words x={188} y={126 + i * 25} size={11}>{t}</Words>
        </g>
      ))}
      <g transform="rotate(-24 78 166)">
        <circle cx={62} cy={166} r={17} className="fill-none stroke-text" strokeWidth={8} />
        <path d="M80 166h44M112 168v13M122 168v9" className="stroke-text" strokeWidth={8} strokeLinecap="round" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArtName = keyof typeof drawings;

export function Art({ name, className = "" }: { name: ArtName; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 220" className={`block h-auto w-full ${className}`}>
      {drawings[name]}
    </svg>
  );
}
