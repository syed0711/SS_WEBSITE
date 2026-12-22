import type { ReactNode } from 'react'

/**
 * Drawn stand-ins for products and services that have no photo yet.
 * They are replaced automatically once an image is added to
 * public/products/<slug>/ or public/services/<slug>/.
 */

const C = {
  leaf: '#3f9142', leafDark: '#2b6e33', leafLight: '#7cbc5a',
  soil: '#5a3a26', soilLight: '#7a5236', orange: '#ff9500', orangeDark: '#d97a00',
  steel: '#b9c4c4', steelDark: '#83928f', steelLight: '#e6ecea',
  black: '#26302b', blackLight: '#47544d', white: '#ffffff', shade: '#d5ddd2',
  water: '#5fb6cf', waterLight: '#a9dbe6',
}

const Shadow = ({ x, y, rx, ry = 12 }: { x: number; y: number; rx: number; ry?: number }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#12361f" opacity=".16" />
)

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0C2-22 0-44 0-66" stroke={C.leafDark} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M0-14C-30-14-44-32-46-50C-22-50-4-38 0-14Z" fill={C.leaf} />
      <path d="M0-24C28-24 44-40 46-60C22-60 4-46 0-24Z" fill={C.leafDark} />
      <path d="M0-44C-22-46-30-62-30-80C-12-78 0-64 0-44Z" fill={C.leafLight} />
      <path d="M0-52C16-54 24-68 22-86C8-82 0-70 0-52Z" fill={C.leaf} />
    </g>
  )
}

function Sprout({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0V-20" stroke={C.leafDark} strokeWidth="4" strokeLinecap="round" />
      <path d="M0-18C-20-16-26-28-26-38C-10-38 0-32 0-18Z" fill={C.leaf} />
      <path d="M0-18C20-16 26-28 26-38C10-38 0-32 0-18Z" fill={C.leafLight} />
    </g>
  )
}

/** Open-topped round bag or pot, (x, y) is the centre of the rim. */
function Pot({ x, y, w, h, taper = 0.12, front, side, rim, plant = 1 }: {
  x: number; y: number; w: number; h: number; taper?: number; front: string; side: string; rim?: string; plant?: number
}) {
  const r = w / 2
  const b = r * (1 - taper)
  return (
    <g>
      <Shadow x={x + 10} y={y + h} rx={r * 1.12} ry={r * 0.24} />
      <path d={`M${x - r} ${y}L${x - b} ${y + h - 6}Q${x} ${y + h + r * 0.24} ${x + b} ${y + h - 6}L${x + r} ${y}Z`} fill={front} />
      <path d={`M${x + r * 0.35} ${y}L${x + b * 0.35} ${y + h + r * 0.09}Q${x + b * 0.75} ${y + h} ${x + b} ${y + h - 6}L${x + r} ${y}Z`} fill={side} />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.24} fill={rim ?? side} />
      <ellipse cx={x} cy={y + 2} rx={r * 0.88} ry={r * 0.18} fill={C.soil} />
      {plant > 0 && <Plant x={x} y={y + 2} s={plant} />}
    </g>
  )
}

/** Roll lying on the ground with its loose end pulled out. */
function Roll({ front, dark, core = '#caa46a', sheet }: { front: string; dark: string; core?: string; sheet?: string }) {
  return (
    <g>
      <Shadow x={214} y={222} rx={150} ry={18} />
      <path d="M96 206L40 262H250L306 216Z" fill={sheet ?? front} opacity=".88" />
      <path d="M96 206L306 206L306 216L250 262L90 216Z" fill={dark} opacity=".25" />
      <rect x="96" y="96" width="210" height="122" fill={front} />
      <path d="M96 172H306V218H96Z" fill={dark} />
      <path d="M96 112H306V124H96Z" fill="#fff" opacity=".28" />
      <ellipse cx="96" cy="157" rx="30" ry="61" fill={front} />
      <ellipse cx="306" cy="157" rx="30" ry="61" fill={dark} />
      <ellipse cx="306" cy="157" rx="21" ry="44" fill={front} />
      <ellipse cx="306" cy="157" rx="12" ry="25" fill={core} />
      <ellipse cx="306" cy="157" rx="7" ry="16" fill={C.soil} />
    </g>
  )
}

function Sack({ x, label, front, side, children }: { x: number; label: string; front: string; side: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <Shadow x={8} y={248} rx={84} />
      <path d="M-62 74Q0 60 62 74L56 88Q78 160 66 244Q0 256-66 244Q-78 160-56 88Z" fill={front} />
      <path d="M34 69L62 74L56 88Q78 160 66 244Q50 248 34 249Q46 160 34 69Z" fill={side} />
      <path d="M-56 88Q0 76 56 88" stroke={side} strokeWidth="4" fill="none" strokeDasharray="7 5" />
      <rect x="-46" y="118" width="78" height="74" rx="4" fill="#fff" />
      <text x="-7" y="180" textAnchor="middle" fontSize="13" fontWeight="600" fill={C.soil} fontFamily="inherit">{label}</text>
      {children}
    </g>
  )
}

const Heap = ({ color, light }: { color: string; light: string }) => (
  <g>
    <path d="M196 252C214 204 246 178 280 176C318 176 352 214 372 252Z" fill={color} />
    <path d="M196 252C214 204 246 178 280 176C262 196 250 224 252 252Z" fill={light} />
    {[[262, 214], [292, 200], [318, 226], [286, 236], [338, 242], [240, 238]].map(([a, b]) => (
      <circle key={a} cx={a} cy={b} r="4" fill={light} />
    ))}
  </g>
)

const Mesh = ({ id, size, color, width }: { id: string; size: number; color: string; width: number }) => (
  <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
    <path d={`M0 0H${size}M0 0V${size}`} stroke={color} strokeWidth={width} />
  </pattern>
)

const Rows = ({ y = 236, n = 6, s = 0.7 }: { y?: number; n?: number; s?: number }) => (
  <g>
    <path d={`M0 ${y}H400V300H0Z`} fill={C.soil} />
    <path d={`M0 ${y}H400V${y + 10}H0Z`} fill={C.soilLight} />
    {Array.from({ length: n }, (_, i) => <Plant key={i} x={(400 / n) * (i + 0.5)} y={y + 4} s={s} />)}
  </g>
)

/** Tunnel structure used by the film, chamber and dryer drawings. */
const Tunnel = ({ cover, line, children }: { cover: string; line: string; children?: ReactNode }) => (
  <g>
    <Shadow x={214} y={246} rx={176} ry={14} />
    <path d="M150 246V146Q150 70 214 62L318 52Q374 60 374 128V226Z" fill={cover} />
    <path d="M150 146Q150 70 214 62L318 52Q344 56 358 74L250 88Q212 78 184 92Q150 108 150 146Z" fill="#fff" opacity=".45" />
    <path d="M36 246V146Q36 62 114 62H214Q150 62 150 146V246Z" fill={cover} />
    <path d="M36 246V146Q36 62 93 62Q150 62 150 146V246Z" fill="#fff" opacity=".72" />
    {children}
    <g fill="none" stroke={line} strokeWidth="5">
      <path d="M36 246V146Q36 62 93 62Q150 62 150 146V246" />
      <path d="M93 62L300 50M150 246L374 226" strokeWidth="4" />
      <path d="M150 62Q214 66 214 140V240M218 57Q272 62 272 132V235M280 52Q326 58 326 126V230M300 50Q374 54 374 126V226" strokeWidth="4" />
    </g>
  </g>
)

const art: Record<string, { bg: string; draw: ReactNode }> = {
  'banana-bunch-cover': {
    bg: '#fdf0c9',
    draw: (
      <g>
        <path d="M0 40C90 0 150 20 200 40C260 10 330 8 400 44V0H0Z" fill={C.leaf} />
        <path d="M0 40C90 0 150 20 200 40C120 50 60 60 20 96Z" fill={C.leafDark} />
        <path d="M200 20V76" stroke={C.leafDark} strokeWidth="14" strokeLinecap="round" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r} transform={`translate(0 ${r * 36})`}>
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${200 + i * 14} 84q${i * 5 - 6} 26 ${i * 4} 40q9 4 12-3q-2-22 2-38Z`} fill={i > 0 ? '#c9a51d' : '#edc936'} />
            ))}
          </g>
        ))}
        <path d="M150 74Q200 58 250 74L272 244Q200 268 128 244Z" fill="#4b8fd6" opacity=".55" />
        <path d="M222 68L250 74L272 244Q258 250 236 254Z" fill="#2f6cb0" opacity=".45" />
        <path d="M150 76Q200 90 250 76" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
        {[110, 150, 190, 226].map((y) => <g key={y} fill="#fff" opacity=".85"><circle cx={160 - (y - 110) / 9} cy={y} r="3.5" /><circle cx={240 + (y - 110) / 9} cy={y} r="3.5" /></g>)}
      </g>
    ),
  },
  'fruit-cover': {
    bg: '#e4efd6',
    draw: (
      <g>
        <path d="M0 46C120 30 260 34 400 60" stroke={C.soilLight} strokeWidth="14" fill="none" />
        <path d="M150 42C120 10 80 6 50 12C70 44 110 56 150 42ZM290 48C320 14 360 12 390 20C370 52 330 62 290 48Z" fill={C.leaf} />
        <path d="M120 46V86M280 50V92" stroke={C.leafDark} strokeWidth="6" />
        <ellipse cx="120" cy="150" rx="50" ry="62" fill="#f2a22c" />
        <path d="M140 94C176 112 182 180 134 211C160 176 160 130 140 94Z" fill={C.orangeDark} />
        <path d="M80 88H160L176 224Q120 240 64 224Z" fill="#fff" opacity=".62" />
        <path d="M80 88H160L158 100H82Z" fill={C.leafDark} />
        <path d="M236 92H324L340 250H220Z" fill="#d9b382" />
        <path d="M296 92H324L340 250H302Z" fill="#b98f5b" />
        <path d="M236 92L280 112L324 92L318 78H242Z" fill="#c9a06c" />
        <path d="M252 86H308" stroke={C.steelDark} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  'insect-proof-net': {
    bg: '#dcebd2',
    draw: (
      <g>
        <defs><Mesh id="m-insect" size={7} color="#ffffff" width={1.6} /></defs>
        <Rows n={5} s={1.35} />
        <path d="M0 0H300V300H0Z" fill="#fff" opacity=".28" />
        <path d="M0 0H300V300H0Z" fill="url(#m-insect)" />
        <path d="M296 0V300" stroke={C.steelDark} strokeWidth="12" /><path d="M293 0V300" stroke={C.steelLight} strokeWidth="4" />
        {[[348, 70, -20], [334, 130, 15], [372, 170, -40], [364, 24, 30]].map(([x, y, a]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <ellipse cx="-7" cy="-5" rx="9" ry="5" fill="#fff" transform="rotate(35)" /><ellipse cx="7" cy="-5" rx="9" ry="5" fill="#fff" transform="rotate(-35)" />
            <ellipse rx="4" ry="9" fill={C.black} />
          </g>
        ))}
      </g>
    ),
  },
  'crop-supporting-net': {
    bg: '#d9ecf0',
    draw: (
      <g>
        <defs><Mesh id="m-crop" size={38} color="#ffffff" width={4} /></defs>
        <path d="M0 262H400V300H0Z" fill={C.soil} />
        <rect x="46" y="40" width="308" height="222" fill="url(#m-crop)" />
        <path d="M46 24V264M354 24V264" stroke={C.soilLight} strokeWidth="12" strokeLinecap="round" /><path d="M46 40H354" stroke={C.steelDark} strokeWidth="5" />
        {[110, 200, 290].map((x, k) => (
          <g key={x}>
            <path d={`M${x} 264C${x - 30} 210 ${x + 34} 170 ${x} 120S${x + 14} 70 ${x} 56`} stroke={C.leafDark} strokeWidth="5" fill="none" />
            {[232, 190, 146, 104, 68].map((y, i) => <path key={y} d={`M${x} ${y}q${i % 2 ? 34 : -34}-26 ${i % 2 ? 46 : -46} 4q${i % 2 ? -18 : 18} 22 ${i % 2 ? -46 : 46}-4Z`} fill={i % 2 ? C.leaf : C.leafLight} />)}
            <path d={`M${x + 14} ${150 + k * 14}q14 4 12 48q-10 12-20 0q-4-40 8-48Z`} fill={C.leafDark} />
          </g>
        ))}
      </g>
    ),
  },
  'anti-hail-net': {
    bg: '#8fa9b5',
    draw: (
      <g>
        <defs><Mesh id="m-hail" size={12} color="#ffffff" width={2} /></defs>
        <path d="M30 60Q60 14 116 34Q150 0 206 24Q262 2 296 34Q350 24 372 62Z" fill="#6f8996" />
        {[[70, 82], [120, 98], [176, 78], [232, 100], [292, 84], [340, 102]].map(([x, y]) => <g key={x}><path d={`M${x} ${y - 20}V${y - 8}`} stroke="#fff" strokeWidth="3" opacity=".6" /><circle cx={x} cy={y} r="7" fill="#fff" /></g>)}
        <Rows y={250} n={5} s={1.05} />
        <path d="M0 152L100 128L200 152L300 128L400 152V170L300 148L200 170L100 148L0 170Z" fill="#fff" opacity=".35" />
        <path d="M0 152L100 128L200 152L300 128L400 152V170L300 148L200 170L100 148L0 170Z" fill="url(#m-hail)" />
        <path d="M100 128V254M300 128V254" stroke={C.soilLight} strokeWidth="9" />
      </g>
    ),
  },
  'shade-net-stitching-rope': {
    bg: '#cfe6da',
    draw: (
      <g>
        <Shadow x={206} y={240} rx={130} ry={16} />
        <ellipse cx="200" cy="214" rx="112" ry="30" fill="#0f6b4f" /><rect x="128" y="78" width="144" height="136" fill="#17956e" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M124 ${90 + i * 14}q76 22 152 0`} stroke={i % 2 ? '#0f6b4f' : '#3fc497'} strokeWidth="9" fill="none" strokeLinecap="round" />)}
        <ellipse cx="200" cy="78" rx="112" ry="30" fill={C.orange} /><ellipse cx="200" cy="73" rx="112" ry="30" fill="#ffb347" /><ellipse cx="200" cy="73" rx="24" ry="7" fill={C.soil} />
        <path d="M274 206C330 200 372 214 352 246S290 262 318 280" stroke="#17956e" strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  'uv-polyhouse-film': {
    bg: '#bfe0ee',
    draw: (
      <g>
        <circle cx="352" cy="44" r="24" fill="#ffc64d" />
        <path d="M0 226H400V300H0Z" fill={C.leafLight} />
        <Tunnel cover="#e6f3f5" line={C.steelDark}>{[62, 93, 124].map((x) => <Sprout key={x} x={x} y={244} s={0.9} />)}</Tunnel>
      </g>
    ),
  },
  'bio-degradable-mulch-film': { bg: '#e7e8c6', draw: <g><Roll front="#9a8f56" dark="#6d6537" />{[96, 150, 204].map((x) => <Sprout key={x} x={x} y={246} />)}</g> },
  'mist-chamber-sheet': { bg: '#dcecef', draw: <Roll front="#f4fafa" dark="#a9c7cc" sheet="#ffffff" /> },
  'hdpe-grow-bag-roll': { bg: '#dbe9cc', draw: <Roll front="#2f8f5b" dark="#1c6540" /> },
  'hdpe-grow-bags': {
    bg: '#e6f0d8',
    draw: <g><Pot x={132} y={138} w={132} h={112} taper={0.02} front="#2f8f5b" side="#1c6540" rim="#1c6540" plant={1.05} /><Pot x={286} y={176} w={108} h={80} taper={0.02} front="#2f8f5b" side="#1c6540" rim="#1c6540" plant={0.8} /></g>,
  },
  'bw-grow-bags': {
    bg: '#cfe3c0',
    draw: <g><Pot x={132} y={140} w={122} h={114} taper={0.04} front="#ffffff" side="#d5ddd2" rim={C.black} plant={1.05} /><Pot x={286} y={140} w={122} h={114} taper={0.04} front="#ffffff" side="#d5ddd2" rim={C.black} plant={0.95} /></g>,
  },
  'nursery-bags': {
    bg: '#eadfca',
    draw: <g>{[78, 200, 322].map((x, i) => <g key={x}><Pot x={x} y={150} w={84} h={104} taper={0.02} front={C.blackLight} side={C.black} rim={C.black} plant={[0.8, 1.05, 0.7][i]} />{[186, 216].map((y) => <g key={y} fill="#eadfca"><circle cx={x - 22} cy={y} r="3" /><circle cx={x + 4} cy={y} r="3" /></g>)}</g>)}</g>,
  },
  'decorative-grow-bag': {
    bg: '#fbe3cf',
    draw: (
      <g>
        <Pot x={128} y={146} w={128} h={106} taper={0.08} front="#e2673f" side="#b84a28" rim="#b84a28" plant={1} />
        <path d="M70 186l14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14" stroke="#fff" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <Pot x={284} y={164} w={114} h={90} taper={0.08} front="#2a8c93" side="#1b666c" rim="#1b666c" plant={0.85} />
        {[246, 270, 294, 318].map((x) => <circle key={x} cx={x} cy="208" r="7" fill="#ffd166" />)}
      </g>
    ),
  },
  'plastic-pots': {
    bg: '#f3dfd0',
    draw: (
      <g>
        <Pot x={138} y={146} w={142} h={106} taper={0.3} front="#c8623a" side="#9c4524" plant={1.05} /><path d="M66 140H210V162H66Z" fill="#d97449" /><path d="M160 140H210V162H160Z" fill="#ad5230" />
        <Pot x={300} y={176} w={104} h={78} taper={0.3} front={C.blackLight} side={C.black} plant={0.75} /><path d="M247 171H353V187H247Z" fill="#56645c" /><path d="M318 171H353V187H318Z" fill="#323d37" />
      </g>
    ),
  },
  'aluminum-channel': {
    bg: '#dfe6e0',
    draw: (
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 22} ${i * 58})`}>
            <path d="M40 96L300 30L336 48L78 118Z" fill={C.steelLight} /><path d="M52 98L304 34L316 40L66 106Z" fill={C.steelDark} />
            <path d="M78 118L336 48V72L78 144Z" fill={C.steel} /><path d="M40 96L52 98L56 110H66L66 106L78 118V144L40 122Z" fill="#63726e" />
          </g>
        ))}
      </g>
    ),
  },
  'zig-zag-spring': {
    bg: '#d6e8c9',
    draw: (
      <g>
        <path d="M0 226L400 116V178L0 288Z" fill={C.steel} /><path d="M0 238L400 128V152L0 262Z" fill={C.steelDark} />
        <path d="M10 250l22-30 24 16 22-30 24 16 22-30 24 16 22-30 24 16 22-30 24 16 22-30 24 16 22-30 24 16 22-30 24 16" stroke="#fff" strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M44 108l26-44 26 44 26-44 26 44 26-44 26 44 26-44 26 44 26-44 26 44" stroke={C.leafDark} strokeWidth="10" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    ),
  },
  fasteners: {
    bg: '#fde2b8',
    draw: (
      <g>
        <Shadow x={118} y={250} rx={62} /><path d="M70 62L94 48H142L166 62V92H70Z" fill={C.steel} /><path d="M70 62L94 48H142L166 62Z" fill={C.steelLight} /><path d="M136 62H166V92H136Z" fill={C.steelDark} />
        <rect x="98" y="92" width="40" height="152" fill={C.steel} /><rect x="124" y="92" width="14" height="152" fill={C.steelDark} />
        {[156, 172, 188, 204, 220, 236].map((y) => <path key={y} d={`M96 ${y}L140 ${y - 8}`} stroke="#63726e" strokeWidth="4" />)}
        <path d="M218 92L248 74H296L326 92V128L296 146H248L218 128Z" fill={C.steel} /><path d="M218 92L248 74H296L326 92L296 110H248Z" fill={C.steelLight} /><ellipse cx="272" cy="92" rx="26" ry="10" fill="#63726e" />
        <Shadow x={280} y={248} rx={72} /><path d="M214 240V208Q214 168 272 168Q330 168 330 208V240H308V210Q308 188 272 188Q236 188 236 210V240Z" fill={C.leafDark} /><path d="M206 232H244V246H206ZM300 232H338V246H300Z" fill={C.leaf} />
      </g>
    ),
  },
  'sheet-fixing-tape': {
    bg: '#cfe3ee',
    draw: (
      <g>
        <Shadow x={190} y={248} rx={124} ry={14} />
        <circle cx="190" cy="146" r="100" fill="#dfe9ec" /><circle cx="190" cy="146" r="100" fill="none" stroke="#b7c9cf" strokeWidth="3" />
        {[88, 76, 64].map((r) => <circle key={r} cx="190" cy="146" r={r} fill="none" stroke="#c3d2d7" strokeWidth="2" />)}
        <circle cx="190" cy="146" r="52" fill="#caa46a" /><circle cx="190" cy="146" r="42" fill="#cfe3ee" />
        <path d="M190 46H382V84H262Q236 52 190 46Z" fill="#f6fafb" /><path d="M382 46l8 6-8 7 8 6-8 6 8 7-8 6Z" fill="#f6fafb" />
      </g>
    ),
  },
  fogger: {
    bg: '#2d6a5a',
    draw: (
      <g>
        <path d="M0 40H400V58H0Z" fill={C.black} /><path d="M0 43H400V48H0Z" fill={C.blackLight} />
        <path d="M194 56H206V100H194Z" fill={C.blackLight} />
        <g fill="#fff">{[[200, 176, 86, 40, 0.2], [120, 190, 80, 34, 0.18], [280, 190, 80, 34, 0.18], [200, 214, 150, 40, 0.2]].map(([a, b, c, d, o]) => <ellipse key={a + b} cx={a} cy={b} rx={c} ry={d} opacity={o} />)}</g>
        <path d="M168 100H232V122H168Z" fill={C.orange} /><path d="M210 100H232V122H210Z" fill={C.orangeDark} /><path d="M184 122H216V150H184Z" fill={C.blackLight} /><path d="M120 126H280V136H120Z" fill={C.black} />
        {[120, 280].map((x) => <path key={x} d={`M${x - 8} 120H${x + 8}V146H${x - 8}Z`} fill={C.orange} />)}
        {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={40 + ((i * 97) % 320)} cy={156 + ((i * 53) % 96)} r={1.6 + (i % 3)} fill="#fff" opacity=".85" />)}
        <Rows y={272} n={7} s={0.55} />
      </g>
    ),
  },
  dripper: {
    bg: '#e8dcc6',
    draw: (
      <g>
        <path d="M0 226H400V300H0Z" fill={C.soil} /><path d="M112 226Q200 300 288 226Z" fill="#3a2517" />
        <Plant x={316} y={230} s={1.5} />
        <path d="M0 96C120 84 280 108 400 92V126C280 142 120 118 0 130Z" fill={C.black} /><path d="M0 102C120 90 280 114 400 98V104C280 120 120 96 0 108Z" fill={C.blackLight} />
        <path d="M172 82H228V94H172Z" fill={C.orangeDark} /><path d="M164 94H236V140H164Z" fill={C.orange} /><path d="M212 94H236V140H212Z" fill={C.orangeDark} /><path d="M188 140H212V158H188Z" fill={C.black} />
        <path d="M200 164Q184 190 200 198Q216 190 200 164Z" fill={C.water} /><path d="M200 206Q190 220 200 226Q210 220 200 206Z" fill={C.water} />
      </g>
    ),
  },
  'hydroponics-tray': {
    bg: '#cfe8ee',
    draw: (
      <g>
        <Shadow x={204} y={252} rx={170} ry={14} />
        <path d="M70 128H330L382 206H18Z" fill="#fff" /><path d="M82 136H318L356 198H44Z" fill={C.waterLight} /><path d="M18 206H382V240H18Z" fill="#dbe6e6" /><path d="M280 206H382V240H280Z" fill="#b9cccd" />
        {[[108, 150, 0.75], [168, 150, 0.75], [232, 150, 0.75], [292, 150, 0.75], [82, 188, 1], [160, 188, 1], [240, 188, 1], [318, 188, 1]].map(([x, y, s]) => (
          <g key={`${x}`} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0 0C-44 4-48-26-34-40C-20-56-6-46 0-34C6-50 24-54 34-40C48-24 42 4 0 0Z" fill={C.leaf} /><path d="M0-2C-24-4-26-24-14-34C-4-40 0-30 0-22C2-34 14-38 20-28C28-14 18-2 0-2Z" fill={C.leafLight} />
          </g>
        ))}
      </g>
    ),
  },
  'hydroponics-accessories': {
    bg: '#dceccb',
    draw: (
      <g>
        {[[120, 118, 1.1], [286, 156, 0.85]].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <Shadow x={6} y={120} rx={56} /><path d="M-58 0L-36 116H36L58 0Z" fill={C.black} />
            {[-1, 0, 1].map((c) => [24, 56, 88].map((r) => <path key={`${c}${r}`} d={`M${c * (30 - r / 9) - 9} ${r}h18l-1 20h-16Z`} fill={C.soilLight} />))}
            <path d="M-68-10H68V6H-68Z" fill={C.blackLight} /><ellipse cx="0" cy="-10" rx="68" ry="13" fill={C.black} /><ellipse cx="0" cy="-9" rx="54" ry="9" fill={C.soilLight} /><Sprout x={0} y={-8} s={1.4} />
          </g>
        ))}
      </g>
    ),
  },
  'vermi-compost': { bg: '#e9dcc0', draw: <g><Heap color="#3b271b" light="#5a3a26" /><Sack x={130} label="Vermi compost" front="#5d9f46" side="#3f7a2e"><Sprout x={-7} y={162} s={0.8} /></Sack><path d="M284 190q10-12 20 0t20 0" stroke="#d98a80" strokeWidth="6" fill="none" strokeLinecap="round" /></g> },
  'top-soil': { bg: '#efe0cb', draw: <g><Heap color="#7a4a2c" light="#9a6440" /><Sack x={130} label="Top soil" front="#d98b3a" side="#b06a22"><path d="M-36 160q14-26 29-26t29 26Z" fill={C.soilLight} /></Sack></g> },
  'coco-peat': {
    bg: '#e3ecd0',
    draw: (
      <g>
        <Shadow x={160} y={250} rx={140} ry={14} />
        <path d="M34 130L170 98L268 128L128 166Z" fill="#b98455" /><path d="M34 130L128 166V246L34 204Z" fill="#8d5c36" /><path d="M128 166L268 128V204L128 246Z" fill="#a06d43" />
        <path d="M48 150l20 8M74 178l26 10M46 186l16 8M150 184l34-9M200 160l40-10M170 220l40-11M226 196l28-8M100 128l30-8M160 118l34 8" stroke="#d2a273" strokeWidth="4" strokeLinecap="round" />
        <path d="M262 250Q258 176 322 172Q384 178 382 250Z" fill="#6b4526" /><path d="M276 240Q274 190 322 186Q368 190 368 240Q322 262 276 240Z" fill="#fff" /><path d="M322 186Q368 190 368 240Q350 249 330 250Q350 220 322 186Z" fill="#dfe6dc" />
      </g>
    ),
  },
  'vermi-bed': {
    bg: '#dbe7cf',
    draw: (
      <g>
        <Shadow x={204} y={258} rx={176} ry={14} />
        <path d="M92 124H342L384 176H24Z" fill="#3b271b" /><path d="M110 132H326L352 168H58Z" fill="#5a3a26" />
        <path d="M24 176H384V252H24Z" fill="#1f7fb0" /><path d="M296 176H384V252H296Z" fill="#155e85" /><path d="M24 176H384V188H24Z" fill="#3ba0d1" />
        {[92, 164, 236].map((x) => <rect key={x} x={x - 14} y="206" width="28" height="22" rx="3" fill="#a5d3ea" />)}
        <path d="M118 152q12-14 24 0t24 0M224 148q12-14 24 0t24 0M178 164q10-10 20 0t20 0" stroke="#e39a90" strokeWidth="6" fill="none" strokeLinecap="round" />
        <Sprout x={84} y={156} s={0.7} /><Sprout x={308} y={156} s={0.7} />
      </g>
    ),
  },
  'mist-chamber': {
    bg: '#cbe4e6',
    draw: (
      <g>
        <path d="M0 230H400V300H0Z" fill="#8fb58a" />
        <Tunnel cover="#d5ecee" line={C.steelDark}>
          {[56, 80, 104, 128].map((x) => <Sprout key={x} x={x} y={222} s={0.62} />)}<path d="M42 222H144V234H42Z" fill={C.black} /><path d="M50 100H136" stroke={C.black} strokeWidth="5" />
          {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={48 + ((i * 37) % 92)} cy={112 + ((i * 29) % 76)} r={1.6 + (i % 2)} fill={C.water} />)}
        </Tunnel>
      </g>
    ),
  },
  'solar-dryer': {
    bg: '#ffe2ad',
    draw: (
      <g>
        <circle cx="338" cy="56" r="34" fill={C.orange} /><path d="M0 236H400V300H0Z" fill="#d6b27a" />
        <Shadow x={196} y={262} rx={150} ry={14} /><path d="M72 246V262M320 246V262" stroke={C.black} strokeWidth="10" />
        <path d="M54 168H336V248H54Z" fill={C.leafDark} /><path d="M264 168H336V248H264Z" fill="#1f5227" /><path d="M54 168L120 84H288L336 168Z" fill="#eaf6f7" /><path d="M54 168L120 84H176L132 168Z" fill="#fff" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${110 + i * 28} 156q10-26 16-6`} stroke="#c8321f" strokeWidth="9" fill="none" strokeLinecap="round" />)}
        <path d="M54 168L120 84H288L336 168Z" fill="none" stroke={C.steelDark} strokeWidth="5" /><path d="M194 84V60H214V84Z" fill={C.steelDark} />
      </g>
    ),
  },
  'poly-carbonate-solar-dryer': {
    bg: '#ffd9a0',
    draw: (
      <g>
        <circle cx="356" cy="46" r="26" fill={C.orange} /><path d="M0 228H400V300H0Z" fill="#c9a46c" />
        <Tunnel cover="#cfe6ea" line="#6b7a78">{[134, 172, 210].map((y) => <g key={y}><path d={`M44 ${y}H142`} stroke={C.soilLight} strokeWidth="6" />{[56, 76, 96, 116, 132].map((x) => <circle key={x} cx={x} cy={y - 8} r="7" fill="#c8321f" />)}</g>)}</Tunnel>
      </g>
    ),
  },
  'agronomy-consulting': {
    bg: '#dfeecb',
    draw: (
      <g>
        <path d="M0 176H400V300H0Z" fill={C.soilLight} /><path d="M0 214H400V300H0Z" fill={C.soil} /><path d="M0 262H400V300H0Z" fill="#3a2517" />
        <Plant x={128} y={178} s={1.7} /><path d="M128 178C124 216 100 226 84 252M128 178C132 214 150 232 174 246M128 178V262" stroke="#ecd9bd" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="278" cy="142" r="66" fill="#fff" opacity=".5" /><circle cx="278" cy="142" r="66" fill="none" stroke={C.black} strokeWidth="13" /><path d="M322 192L364 244" stroke={C.orange} strokeWidth="24" strokeLinecap="round" />
        <path d="M278 188C230 172 236 118 278 96C320 118 326 172 278 188Z" fill={C.leaf} /><path d="M278 188C320 172 326 118 278 96Z" fill={C.leafDark} /><path d="M278 188V108" stroke="#cfe6a8" strokeWidth="4" /><circle cx="262" cy="140" r="6" fill="#e9c46a" /><circle cx="294" cy="158" r="5" fill="#e9c46a" />
      </g>
    ),
  },
}

export default function Illustration({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const item = art[slug]
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Illustration of ${title}`} className={className}>
      <rect width="400" height="300" fill={item?.bg ?? '#dfeecb'} />
      {item?.draw ?? <Plant x={200} y={250} s={2} />}
    </svg>
  )
}
