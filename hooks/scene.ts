import type { Mood } from '../types'

// A desk at night. The room holds still, and only small parts move: the wheel, the
// hamster, a clock's pendulum. A scene that moves across the whole window freezes in the app.

const many = (count: number, draw: (index: number) => string): string =>
  Array.from({ length: count }, (_, index) => draw(index)).join('')

type Light = { wall: string; low: string; desk: string; edge: string; thing: string; dim: string; bulb: string; leaf: string }
const MOONLIT: Light = { wall: '#1a2344', low: '#141b36', desk: '#232b4d', edge: '#36416c', thing: '#2c3763', dim: '#202a50', bulb: '#46527e', leaf: '#28486a' }
const LAMPLIT: Light = { wall: '#6b3d22', low: '#4f2b1a', desk: '#8a4f2a', edge: '#b87440', thing: '#a5613a', dim: '#7f4529', bulb: '#ffe9a8', leaf: '#5d7a3c' }

const BULBS = many(11, i => {
  const t = i / 10
  return `${Math.round(60 + t * 960)},${Math.round(92 + 4 * 62 * t * (1 - t))} `
}).trim().split(' ').map(at => at.split(',').map(Number))

const room = (c: Light, isLit: boolean): string => `<rect width="1600" height="1000" fill="${c.wall}"/><rect y="560" width="1600" height="240" fill="${c.low}"/>
${isLit ? '<circle cx="1368" cy="330" r="780" fill="url(#lamp)"/>' : ''}
<rect x="150" y="210" width="290" height="330" rx="10" fill="${c.edge}"/><rect x="166" y="226" width="258" height="298" fill="url(#night)"/>
<circle cx="350" cy="300" r="34" fill="#f1ecd2"/><circle cx="338" cy="292" r="7" fill="#d9d2b2"/>
${[[200, 260], [240, 330], [285, 270], [215, 420], [390, 400], [320, 450], [265, 490]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#e6ecff"/>`).join('')}
<path d="M295 226V524M166 375H424" stroke="${c.edge}" stroke-width="10"/><rect x="132" y="536" width="326" height="18" rx="6" fill="${c.thing}"/>
<path d="M60 92Q540 216 1020 92" fill="none" stroke="${c.dim}" stroke-width="4"/>
${BULBS.map(([x, y]) => `${isLit ? `<circle cx="${x}" cy="${(y ?? 0) + 12}" r="30" fill="url(#bulb)"/>` : ''}<ellipse cx="${x}" cy="${(y ?? 0) + 12}" rx="8" ry="11" fill="${c.bulb}"/>`).join('')}
<rect x="560" y="470" width="330" height="14" rx="4" fill="${c.edge}"/>
${[[580, 96, 30], [614, 116, 24], [642, 88, 34], [680, 108, 26]].map(([x, h, w], i) => `<rect x="${x}" y="${470 - (h ?? 0)}" width="${w}" height="${h}" rx="3" fill="${i % 2 ? c.thing : c.dim}"/>`).join('')}
<path d="M800 440q-44-20-40-66q38 10 42 52q-2-56 26-82q22 40-8 84q16-32 46-34q-6 42-50 46z" fill="${c.leaf}"/><path d="M776 432H842L832 470H786Z" fill="${c.thing}"/>
<rect x="992" y="250" width="104" height="210" rx="10" fill="${c.thing}"/><rect x="1006" y="352" width="76" height="94" rx="6" fill="${c.dim}"/><circle cx="1044" cy="302" r="38" fill="#efe4cc"/><path d="M1044 302V276M1044 302L1062 312" stroke="#3a2c2a" stroke-width="5" stroke-linecap="round"/>
<rect y="770" width="1600" height="230" fill="${c.desk}"/><rect y="770" width="1600" height="12" fill="${c.edge}"/>
<ellipse cx="1368" cy="806" rx="220" ry="16" fill="#000" opacity=".22"/>
<path d="M1368 420L1250 796M1368 420L1486 796" stroke="${c.dim}" stroke-width="18" stroke-linecap="round"/><path d="M1226 798H1510" stroke="${c.edge}" stroke-width="18" stroke-linecap="round"/>
<ellipse cx="1080" cy="806" rx="72" ry="10" fill="#000" opacity=".2"/><path d="M1016 768H1144Q1138 806 1106 806H1054Q1022 806 1016 768Z" fill="${c.thing}"/>
${[[1040, 762], [1062, 754], [1084, 760], [1106, 754], [1122, 762], [1190, 812]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" transform="rotate(${i * 31 - 40} ${x} ${y})" fill="#d8c49a"/>`).join('')}`

const PENDULUM = `<g class="pendulum"><path d="M0 0V58" stroke="#d9b06a" stroke-width="4"/><circle cy="62" r="11" fill="#e9c27a"/></g>`

const wheel = (kind: string): string => `<g transform="translate(1368 420)"><g class="${kind}">
<circle r="204" fill="#fff" opacity=".05"/><circle r="204" fill="none" stroke="#c2703f" stroke-width="22"/><circle r="193" fill="none" stroke="#e09a62" stroke-width="5"/>
${many(12, i => `<path d="M0 -196V-212" stroke="#a95d33" stroke-width="6" transform="rotate(${i * 30})"/>`)}
${many(5, i => `<path d="M0 0V-192" stroke="#b9774c" stroke-width="7" transform="rotate(${i * 72})"/>`)}</g>
<circle r="20" fill="#e09a62"/><circle r="8" fill="#7c4426"/></g>`

const FUR = '#eab067'
const DARK = '#cc8b45'
const CREAM = '#fff1da'
const INK = '#33211c'
const PINK = '#f2a59a'

/** One leg, hung from its hip so it can swing. */
const leg = (x: number, y: number, name: string, color: string): string =>
  `<g transform="translate(${x} ${y})"><g class="${name}"><path d="M-12 -8Q-14 24 -4 38H18Q22 30 12 27Q14 8 12 -8Z" fill="${color}"/><path d="M-4 38H18Q22 30 12 27L-6 30Z" fill="${PINK}"/></g></g>`
const RUNNING = `<g transform="translate(1372 524) rotate(-4)"><g class="bob">
${leg(-34, 32, 'legB', DARK)}${leg(56, 32, 'legA', DARK)}
<circle cx="-102" cy="6" r="11" fill="${PINK}"/>
<path d="M-102 12C-104 -44 -52 -68 4 -62C22 -84 74 -92 104 -58C126 -44 136 -22 128 -8C120 14 100 22 88 28C70 56 -8 58 -52 52C-84 48 -101 36 -102 12Z" fill="${FUR}"/>
<path d="M-76 -36C-48 -66 -14 -66 4 -62C-6 -44 -46 -34 -76 -36Z" fill="${DARK}"/>
<path d="M128 -8C120 14 100 22 88 28C70 56 -8 58 -52 52C-30 34 22 38 48 18C60 -4 96 -14 128 -8Z" fill="${CREAM}"/>
<circle cx="42" cy="-74" r="20" fill="${DARK}"/><circle cx="44" cy="-72" r="11" fill="${PINK}"/>
<circle cx="92" cy="-36" r="9.5" fill="${INK}"/><circle cx="95" cy="-39.5" r="3.2" fill="#fff"/><ellipse cx="78" cy="-12" rx="13" ry="8" fill="${PINK}" opacity=".6"/>
<ellipse cx="129" cy="-22" rx="6.5" ry="5" fill="#d9776e"/><path d="M124 -10Q116 0 106 -4" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<path d="M108 -14L74 -4M108 -10L80 6" stroke="#fff" stroke-width="1.6" opacity=".7"/>
${leg(-56, 34, 'legA', FUR)}${leg(40, 36, 'legB', FUR)}</g></g>
<path class="drop" d="M1306 416q-9 14 0 19q9-5 0-19z" fill="#a9defa" opacity=".9"/><path class="drop late" d="M1278 446q-7 11 0 15q7-4 0-15z" fill="#a9defa" opacity=".9"/>`

const SITTING = `<g transform="translate(1368 608)">
<ellipse cx="-38" cy="-4" rx="25" ry="11" fill="${PINK}"/><ellipse cx="38" cy="-4" rx="25" ry="11" fill="${PINK}"/>
<g class="breathe"><path d="M0 -190C52 -190 74 -156 74 -122C96 -92 98 -50 80 -22C62 2 -62 2 -80 -22C-98 -50 -96 -92 -74 -122C-74 -156 -52 -190 0 -190Z" fill="${FUR}"/>
<circle cx="-54" cy="-176" r="21" fill="${DARK}"/><circle cx="-54" cy="-174" r="12" fill="${PINK}"/><circle cx="54" cy="-176" r="21" fill="${DARK}"/><circle cx="54" cy="-174" r="12" fill="${PINK}"/>
<path d="M0 -188C14 -188 20 -164 12 -150H-12C-20 -164 -14 -188 0 -188Z" fill="${DARK}"/>
<ellipse cy="-42" rx="56" ry="40" fill="${CREAM}"/><ellipse cx="-24" cy="-110" rx="34" ry="25" fill="${CREAM}"/><ellipse cx="24" cy="-110" rx="34" ry="25" fill="${CREAM}"/>
<g class="blink"><circle cx="-32" cy="-138" r="10" fill="${INK}"/><circle cx="32" cy="-138" r="10" fill="${INK}"/><circle cx="-29" cy="-142" r="3.4" fill="#fff"/><circle cx="35" cy="-142" r="3.4" fill="#fff"/></g>
<ellipse cy="-122" rx="7" ry="5" fill="#d9776e"/><path d="M-10 -108Q-5 -102 0 -109Q5 -102 10 -108" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="-52" cy="-112" rx="12" ry="8" fill="${PINK}" opacity=".6"/><ellipse cx="52" cy="-112" rx="12" ry="8" fill="${PINK}" opacity=".6"/></g>
<g class="nibble"><path d="M0 -92Q17 -74 0 -56Q-17 -74 0 -92Z" fill="#4c4038"/><path d="M0 -88V-60M-6 -80V-68M6 -80V-68" stroke="#e9dcc0" stroke-width="2.4"/>
<ellipse cx="-19" cy="-70" rx="15" ry="11" fill="${DARK}"/><ellipse cx="19" cy="-70" rx="15" ry="11" fill="${DARK}"/></g></g>`

const DEFS = `<defs><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1433"/><stop offset="1" stop-color="#34508c"/></linearGradient>
<radialGradient id="lamp"><stop offset="0" stop-color="#ffc36b" stop-opacity=".6"/><stop offset="1" stop-color="#ffc36b" stop-opacity="0"/></radialGradient>
<radialGradient id="bulb"><stop offset="0" stop-color="#ffe08a" stop-opacity=".7"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>`

const STYLE = `<style>
.spin{animation:spin 3.6s linear infinite}
.slow{animation:slow 2.4s ease-out}
.bob{animation:bob .25s ease-in-out infinite alternate}
.legA{transform:rotate(-24deg);animation:swing .25s ease-in-out infinite alternate}
.legB{transform:rotate(24deg);animation:swing .25s ease-in-out infinite alternate-reverse}
.drop{animation:drop 1.4s ease-out infinite}
.late{animation-delay:-.7s}
.pendulum{transform:translate(1044px,366px);animation:tick 1.2s ease-in-out infinite alternate}
.breathe{animation:breathe 2.2s ease-in-out infinite alternate}
.blink{transform-origin:0 -138px;animation:blink 4.6s linear infinite}
.nibble{animation:nibble 5s ease-in-out infinite}
.wake{animation:appear .9s ease-out}
.sleep{animation:vanish 1.6s ease-in}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slow{from{transform:rotate(-250deg)}}
@keyframes bob{from{transform:translateY(-4px) rotate(-1.5deg)}to{transform:translateY(4px) rotate(1.5deg)}}
@keyframes swing{from{transform:rotate(42deg)}to{transform:rotate(-42deg)}}
@keyframes drop{from{opacity:.95;transform:translate(0,0)}to{opacity:0;transform:translate(-64px,-26px)}}
@keyframes tick{from{transform:translate(1044px,366px) rotate(16deg)}to{transform:translate(1044px,366px) rotate(-16deg)}}
@keyframes breathe{from{transform:scale(1)}to{transform:scale(1.02,.985)}}
@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes nibble{0%,55%,100%{transform:translateY(0)}62%,74%,86%{transform:translateY(-12px)}68%,80%{transform:translateY(-8px)}}
@keyframes appear{from{opacity:0}}
@keyframes vanish{from{opacity:1}}
</style>`

const svg = (body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMax slice">${STYLE}${DEFS}${body}</svg>`

const NIGHT = room(MOONLIT, false)
const LIT = room(LAMPLIT, true)

export const SCENES: Record<Mood, string> = {
  sitting: svg(`${NIGHT}${PENDULUM}${wheel('rest')}${SITTING}`),
  running: svg(`${NIGHT}<g class="wake">${LIT}</g>${PENDULUM}${wheel('spin')}${RUNNING}`),
  stopping: svg(`${NIGHT}<g class="sleep" opacity="0">${LIT}</g>${PENDULUM}${wheel('slow')}${SITTING}`),
}
