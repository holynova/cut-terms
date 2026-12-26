const initialMix = ['establishing', 'medium-shot', 'close-up', 'insert']
const featureGroups = [
  ['景别', 'Framing'],
  ['机位', 'Camera'],
  ['剪辑', 'Editing'],
]
const featureIds =
  'establishing medium-shot close-up dolly-in high-angle locked action-cut insert fade-out'.split(' ')
const featureData = [
  [
    '建立镜头',
    'Establishing shot',
    '先交代故事发生在哪儿。',
    'Show where the story takes place.',
    '清晨，远看咖啡馆，门上的营业牌轻轻晃动。',
    'Open on the café at dawn. The sign swings in the doorway.',
    2,
  ],
  [
    '中景',
    'Medium shot',
    '拍到腰部附近，看清人物的表情和动作。',
    'Frame the waist up to show gestures and expression.',
    '从腰部以上拍咖啡师，她在柜台后和人打招呼。',
    'Frame the barista from the waist up as she greets someone.',
    2,
  ],
  [
    '特写',
    'Close-up',
    '让一个细节占满画面。',
    'Fill the frame with a single detail.',
    '贴近青瓷杯，拍咖啡流入杯口。',
    'Fill the frame with coffee pouring into the teal cup.',
    2,
  ],
  [
    '推镜头',
    'Push-in',
    '靠近主体，把视线引到它身上。',
    'Move closer to draw attention to the subject.',
    '向柜台上的青瓷杯缓慢推进，让杯子逐渐挡住后面的货架。',
    'Move slowly toward the cup so it hides more of the shelves behind it.',
    2.5,
  ],
  [
    '俯拍',
    'High angle',
    '从上往下拍，看清桌面上的布局。',
    'Look down to show how objects are arranged.',
    '从正上方拍桌面，拉花在右，咖啡豆在左。',
    'Look straight down on the latte with coffee beans to its left.',
    1.5,
  ],
  [
    '固定镜头',
    'Locked shot',
    '机位不动，留意画面里有什么在变。',
    'Keep the camera still and let the subject move.',
    '固定机位拍墙上的钟，只有秒针在走。',
    'Hold on the wall clock as its second hand ticks.',
    3,
  ],
  [
    '动作衔接',
    'Match on action',
    '在动作中间切镜，让动作接着完成。',
    'Cut mid-action and continue it from a new angle.',
    '倒咖啡到一半切到杯口特写，水流和液面接上前一镜。',
    'Cut closer mid-pour, keeping the stream and coffee level continuous.',
    2.5,
  ],
  [
    '插入镜头',
    'Insert shot',
    '单独切出一个细节，交代关键线索。',
    'Cut to a detail that reveals a clue.',
    '插入杯边的字条，上面写着「老陈，照旧」。',
    'Insert a close view of the note by the cup, “Your usual, Chen.”',
    2,
  ],
  [
    '淡出',
    'Fade-out',
    '让画面慢慢暗下来，结束这一段。',
    'Gradually darken the image to close the scene.',
    '让杯口的热气缓缓消失在黑场里。',
    'Fade the steam above the cup to black.',
    1.5,
  ],
]

let active
function drawDemo(el, term, t, seconds) {
  const out = el.getContext('2d')
  const progress = Math.min(0.99999, Math.max(0, t / seconds))
  active = term
  ctx.save()
  try {
    ctx.clearRect(0, 0, 1440, 600)
    ctx.beginPath()
    if (term.featured) window.cafeFrame(term.slot, progress)
    else term.render(progress * 4)
    out.drawImage(canvas, 0, 0, el.width, el.height)
  } finally {
    ctx.restore()
  }
}
function buildTerm(row, slot) {
  const id = featureIds[slot]
  return {
    id,
    slot,
    featured: true,
    name: row.slice(0, 2),
    definition: row.slice(2, 4),
    prompt: row.slice(4, 6),
    category: featureGroups[Math.floor(slot / 3)],
    value: row[6],
    min: 0.5,
    max: 4,
    step: 0.5,
  }
}
function describe(term, seconds) {
  const text = tr(...term.prompt)
  if (term.featured || seconds === 4) return text
  return (
    text +
    tr(
      ' 将这段演示等比调整为 ' + seconds + ' 秒。',
      ' Scale this sequence proportionally to ' + seconds + ' seconds.',
    )
  )
}
function formatValue(term, value) {
  return value + tr(' 秒', ' s')
}
function sequence(list, values) {
  return list.map((term) => ({ term, seconds: values[term.id], ids: [term.id] }))
}
function sceneName(list) {
  return list.every((t) => t.featured) ? tr('熟客的早晨', 'The regular') : tr('我的短片', 'My sequence')
}
function cue(segment, index, t) {
  return (
    String(index + 1).padStart(2, '0') +
    '　' +
    (segment.term.featured ? tr(...segment.term.prompt) : summary(segment.term))
  )
}
function makePrompt(list, values, mix) {
  const intro = list.every((t) => t.featured)
    ? tr(
        '拍一段咖啡馆短片，保持清晨暖光和同一只青瓷杯。',
        'Film a café scene with consistent morning light and the same teal cup.',
      )
    : tr(
        '按以下顺序剪辑，统一角色外观与画幅。',
        'Edit the following shots in order, keeping characters and aspect ratio consistent.',
      )
  return (
    (mix || list[0].featured ? intro + '\n\n' : '') +
    list
      .map((term, n) =>
        [
          (mix ? String(n + 1).padStart(2, '0') + '  ' : '') +
            tr(...term.name) +
            ' · ' +
            formatValue(term, values[term.id]),
          describe(term, values[term.id]),
        ].join('\n'),
      )
      .join('\n\n')
  )
}
// Poster times use the four-second source clock even after the viewer retimes a clip.
const posters = {
  match: 1.84,
  hard: 2.6,
  jump: 3.3,
  parallel: 2.5,
  fade: 2.45,
  freeze: 2.2,
  wipe: 2,
  push: 2.16,
  dissolve: 2.16,
  'cold-open': 0.53,
  montage: 3.65,
  sequence: 3.42,
  'b-roll': 2.46,
  'a-roll': 1.12,
  continuity: 2.68,
  'cross-axis': 2.6,
  'reverse-shot': 2.74,
  reaction: 3.56,
  eyeline: 2.73,
  undercrank: 2.89,
  overcrank: 3.1,
  timelapse: 3.25,
  tilt: 2.53,
  truck: 0.83,
  'zoom-in': 2.84,
  'dolly-out': 0.47,
  dutch: 2.95,
  'lead-room': 2.75,
  thirds: 2.72,
  'rack-focus': 2.92,
  'focal-length': 2.45,
  bokeh: 3,
  'fill-light': 3,
  'rim-light': 3,
  silhouette: 3,
  'split-toning': 3.25,
  iso: 2.4,
  'chroma-key': 2.85,
  mask: 3.58,
  feather: 3.34,
  'blend-mode': 3.5,
  'j-cut': 1.78,
  'l-cut': 2.5,
  'sync-sound': 2.04,
  'audio-fade': 3,
  foley: 2.2,
}
function thumbTime(term, values) {
  if (term.featured) return values[term.id] * [0.36, 0.41, 0.39, 0.68, 0.35, 0.74, 0.37, 0.36, 0.6][term.slot]
  const second = posters[term.id] ?? (term.category[1] === 'Timeline editing' ? 3.25 : 1.45)
  return (values[term.id] * second) / 4
}
function stageTime(term, values) {
  return values[term.id]
}
function segmentsFor(term) {
  return term.featured
    ? term.id === 'action-cut'
      ? tr(['平视', '特写'], ['Medium', 'Detail'])
      : []
    : tr(...term.blocks).split('|')
}

// The full library keeps its IDs. Featured examples share the same setting.
const storageKey = 'cut-terms'
let language = 0
try {
  language = Number(localStorage.getItem(storageKey + '-language') === 'en')
} catch {}
const tr = (zh, en) => (language ? en : zh)
const library = featureData.map(buildTerm)
for (const t of terms) {
  if (featureIds.includes(t.id)) continue
  library.push({ ...t, value: 4, min: 0.5, max: 4, step: 0.5 })
}
const book = new Map(library.map((t) => [t.id, t]))
const categories = [...new Map(terms.map((t) => [t.category[0], t.category])).values()]
const original = new Map(terms.map((t) => [t.id, t]))
const normalize = (s) => s.toLowerCase().replace(/[\s‐‑–—-]/g, '')
function lookup(query) {
  const q = normalize(query)
  if (q) {
    const pinned = new Set()
    for (const [words, ids] of aliases) {
      if (words.split(' ').some((w) => normalize(w).includes(q) || q.includes(normalize(w))))
        for (const id of ids.split(' ')) pinned.add(id)
    }
    const found = library.filter((t) =>
      [t.id, ...t.name, ...t.category, ...t.definition, ...(original.get(t.id)?.name || [])].some((s) =>
        normalize(s).includes(q),
      ),
    )
    const exact = found.filter((t) => [t.id, ...t.name].some((x) => normalize(x) === q))
    return [...new Set([...exact, ...[...pinned].map((id) => book.get(id)).filter(Boolean), ...found])]
  }
  return library
}
function summary(t) {
  if (!language && t.id === 'iso') return '进光量相同时，提高感光度通常会让画面更亮。'
  const s = tr(...t.definition)
  return s.match(/^.*?(?:[。！？]|[.!?](?=\s|$))/)?.[0] || s
}
