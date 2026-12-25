;(() => {
  const icons = {
    play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
    pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    tick: '<path d="m4 12 5 5L20 6"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    replay: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
    stack: '<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    next: '<path d="M5 5v14l11-7zM19 5v14"/>',
    prev: '<path d="M19 5v14L8 12zM5 5v14"/>',
  }
  function ico(key, size = 18) {
    return (
      '<svg aria-hidden="true" width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      icons[key] +
      '</svg>'
    )
  }
  const q = (s) => document.querySelector(s),
    many = (s) => [...document.querySelectorAll(s)]
  const num = (n) => String(n).padStart(2, '0')
  const name = (t) => tr(...t.name)
  const valueOf = (t) => formatValue(t, values[t.id])
  const siteName = () => tr('切点', 'Cutpoint')
  const mixName = () => tr('组合短片', 'Sequence')
  const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
  const defaults = () => Object.fromEntries(library.map((t) => [t.id, t.value]))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let values = defaults(),
    items = initialMix.slice(),
    filter = 'featured',
    query = '',
    page = 0
  let view,
    selected,
    dispose,
    gridScroll = 0,
    hover,
    hoverStart = 0,
    featuredTile
  let clock = 0,
    paused = reduced.matches,
    lastFrame = 0,
    parts = [],
    total = 0,
    previousTime = -1
  const pageSize = 9,
    storage = storageKey + '-composition-v1'
  try {
    const saved = JSON.parse(localStorage.getItem(storage))
    if (Array.isArray(saved?.items)) {
      items = [...new Set(saved.items.filter((id) => book.has(id)))]
      for (const [id, v] of Object.entries(saved.values || {})) {
        const t = book.get(id)
        if (t && Number.isFinite(v) && v >= t.min && v <= t.max) values[id] = v
      }
    }
  } catch {}
  function save() {
    try {
      localStorage.setItem(storage, JSON.stringify({ items, values }))
    } catch {}
  }
  function btn(action, txt, cls = '', label = '', extra = '') {
    return (
      '<button type="button" data-act="' +
      action +
      '" class="' +
      cls +
      '" ' +
      (label ? 'title="' + esc(label) + '" aria-label="' + esc(label) + '"' : '') +
      ' ' +
      extra +
      '>' +
      txt +
      '</button>'
    )
  }
  const iconBtn = (a, key, label) => btn(a, ico(key), 'icon', label)
  function brand() {
    return (
      '<a class="brand" href="#start">' +
      '<svg width="33" height="27" viewBox="0 0 34 30" fill="currentColor"><path d="M0 3H17L7 27H0ZM21 3H34V27H11Z"/></svg>' +
      '<b>' +
      siteName() +
      '</b></a>'
    )
  }
  function header() {
    return (
      '<header>' +
      brand() +
      '<div class="tabs">' +
      btn('home', tr('术语', 'Terms'), view === 'grid' || view === 'detail' ? 'on' : '') +
      btn('mix', mixName() + '<em class="amount">' + items.length + '</em>', view === 'mix' ? 'on' : '') +
      '</div>' +
      btn(
        'language',
        ico('globe', 16) + tr('中文', 'English'),
        'lang',
        tr('切换到英文', 'Switch to Chinese'),
      ) +
      '</header>'
    )
  }
  function footer() {
    const repo = 'https://github.com/holynova/' + storageKey
    return (
      '<footer><a href="#studio-1">' +
      tr('咖啡店剪辑台', 'Café studio') +
      ' ↗</a><a id="repoLink" target="_blank" rel="noopener noreferrer" href="' +
      repo +
      '">' +
      tr('源代码', 'Source') +
      ' ↗</a></footer>'
    )
  }
  function filters() {
    const buttons = [
      ['featured', tr('精选', 'Featured')],
      ...featureGroups.map((g, k) => ['group-' + k, tr(...g)]),
    ]
    const options = [
      ['all', tr('全部术语', 'All terms')],
      ...categories.filter((g) => !featureGroups.some((f) => g[0] === f[0])).map((g) => [g[0], tr(...g)]),
    ]
    const active = options.some(([k]) => filter === k) && !query
    return (
      '<div class="filters">' +
      buttons.map(([id, label]) => btn('filter:' + id, label, filter === id && !query ? 'on' : '')).join('') +
      '<select id="filter" class="' +
      (active ? 'on' : '') +
      '" aria-label="' +
      tr('分类', 'Category') +
      '"><option disabled ' +
      (!active ? 'selected' : '') +
      '>' +
      tr('更多分类', 'Browse') +
      '</option>' +
      options
        .map(
          ([k, v]) =>
            '<option value="' + k + '" ' + (active && k === filter ? 'selected' : '') + '>' + v + '</option>',
        )
        .join('') +
      '</select></div>'
    )
  }
  function searchBar() {
    const placeholder = tr('搜索术语', 'Search terms')
    return (
      '<label class="search">' +
      ico('search', 17) +
      '<input type="search" id="search" aria-label="' +
      placeholder +
      '" placeholder="' +
      placeholder +
      '" value="' +
      esc(query) +
      '"><kbd>/</kbd></label>'
    )
  }
  function addBtn(t, mini = false) {
    const yes = items.includes(t.id),
      label = yes ? tr('移出组合', 'Remove') : tr('加入组合', 'Add')
    return btn(
      'add:' + t.id,
      ico(yes ? 'tick' : 'plus', 16) + (mini ? '' : yes ? tr('已加入', 'Added') : label),
      (mini ? 'mini ' : 'secondary ') + (yes ? 'chosen' : ''),
      label + ' · ' + name(t),
      'aria-pressed="' + yes + '"',
    )
  }
  function thumb(t) {
    return '<canvas data-thumb="' + t.id + '" width="576" height="240" aria-hidden="true"></canvas>'
  }
  function teaser() {
    const labels = items.map((id) => name(book.get(id)))
    return btn(
      'mix',
      ico('stack', 19) +
        '<strong>' +
        mixName() +
        '</strong><span>' +
        (labels.join(' → ') || tr('挑几个词试试', 'Pick a few terms')) +
        '</span>' +
        ico('right', 16),
      'teaser',
    )
  }
  function tiles() {
    const list = lookup(query, filter),
      pages = Math.ceil(list.length / pageSize)
    page = Math.min(page, Math.max(0, pages - 1))
    if (!list.length)
      return (
        '<div class="empty">' +
        tr('没找到这个词', 'No terms found') +
        btn('reset', tr('显示全部', 'Show all'), 'soft') +
        '</div>'
      )
    const cards = list
      .slice(page * pageSize, (page + 1) * pageSize)
      .map(
        (t) =>
          '<article class="tile"><a class="open" href="#' +
          t.id +
          '"><div class="image">' +
          thumb(t) +
          '</div><div class="caption"><em>' +
          num(library.indexOf(t) + 1) +
          '</em>' +
          name(t) +
          '</div></a>' +
          addBtn(t, true) +
          '</article>',
      )
      .join('')
    return (
      '<div class="tiles">' +
      cards +
      '</div>' +
      (pages > 1
        ? '<div class="paging">' +
          btn('page:-1', ico('left'), 'icon', tr('上一页', 'Previous page'), page ? '' : 'disabled') +
          '<em>' +
          (page + 1) +
          ' / ' +
          pages +
          '</em>' +
          btn(
            'page:1',
            ico('right'),
            'icon',
            tr('下一页', 'Next page'),
            page + 1 === pages ? 'disabled' : '',
          ) +
          '</div>'
        : '')
    )
  }
  function gallery() {
    return (
      '<main class="gallery"><div class="bar">' +
      filters() +
      searchBar() +
      '</div><div id="results">' +
      tiles() +
      '</div>' +
      teaser() +
      '</main>'
    )
  }
  const promptBtn = () => btn('write', ico('copy', 16) + tr('提示词', 'Prompt'), 'primary')
  function tune(t) {
    return (
      '<div class="tune"><label for="value-' +
      t.id +
      '">' +
      tr('时长', 'Duration') +
      '</label><input type="range" id="value-' +
      t.id +
      '" data-value="' +
      t.id +
      '" min="' +
      t.min +
      '" max="' +
      t.max +
      '" step="' +
      t.step +
      '" value="' +
      values[t.id] +
      '"><output data-out="' +
      t.id +
      '">' +
      valueOf(t) +
      '</output>' +
      '</div>'
    )
  }
  function player() {
    const panel = () =>
      '<div class="screen live"><canvas width="1440" height="600" aria-label="' +
      (view === 'mix' ? mixName() : name(selected)) +
      '"></canvas></div>'
    const segments =
      view === 'detail'
        ? segmentsFor(selected).map((label) => [label, 1])
        : parts.map((p) => [name(p.term), p.seconds])
    const cuts =
      segments.length > 1
        ? '<div class="cuts">' +
          segments
            .map(([label, length]) => '<span style="flex:' + length + '">' + label + '</span>')
            .join('') +
          '</div>'
        : ''
    return (
      '<div class="player"><div class="screens">' +
      panel() +
      '</div><div class="transport">' +
      iconBtn('play', paused ? 'play' : 'pause', tr('播放或暂停', 'Play or pause')) +
      iconBtn('replay', 'replay', tr('从头播放', 'Restart')) +
      '<div class="track"><input type="range" min="0" max="1000" id="seek" aria-label="' +
      tr('播放进度', 'Timeline') +
      '">' +
      cuts +
      '</div><time></time>' +
      (iconBtn('prevFrame', 'prev', tr('上一帧', 'Previous frame')) +
        iconBtn('nextFrame', 'next', tr('下一帧', 'Next frame'))) +
      '</div></div>'
    )
  }
  function neighbors() {
    const list = lookup(query, filter)
    return list.includes(selected) ? list : library
  }
  function detail() {
    const t = selected,
      list = neighbors()
    const nav =
      '<div class="navButtons">' +
      iconBtn('back', 'left', tr('上一词', 'Previous term')) +
      '<em>' +
      num(list.indexOf(t) + 1) +
      ' / ' +
      num(list.length) +
      '</em>' +
      iconBtn('next', 'right', tr('下一词', 'Next term')) +
      '</div>'
    return (
      '<main class="gallery"><div class="detail"><div class="bar">' +
      btn('home', ico('grid', 16) + tr('返回图鉴', 'Gallery'), 'soft') +
      nav +
      '</div>' +
      '<div class="headline"><div><h1>' +
      name(t) +
      '</h1><p>' +
      summary(t) +
      '</p></div><div class="actions">' +
      addBtn(t) +
      promptBtn() +
      '</div></div>' +
      player() +
      '<div class="extras"><button hidden id="listen">' +
      tr('试听', 'Listen') +
      '</button>' +
      btn('share', tr('分享词条', 'Share'), '', '', 'id="shareBtn"') +
      '</div>' +
      teaser() +
      '</div></main>'
    )
  }

  function composer() {
    const list = items.map((id) => book.get(id))
    const row = (t, i) => {
      const order =
        '<div class="order">' +
        btn('up:' + t.id, '↑', '', tr('前移', 'Earlier'), i ? '' : 'disabled') +
        btn('down:' + t.id, '↓', '', tr('后移', 'Later'), i + 1 === items.length ? 'disabled' : '') +
        '</div>'
      return (
        '<div class="item" data-part="' +
        t.id +
        '">' +
        thumb(t) +
        '<div class="stackInfo"><b>' +
        name(t) +
        '</b>' +
        tune(t) +
        '</div>' +
        order +
        iconBtn('add:' + t.id, 'close', tr('移除', 'Remove') + ' · ' + name(t)) +
        '</div>'
      )
    }
    const spare = library.filter((t) => t.featured && !items.includes(t.id))
    return (
      '<main class="compose"><div class="comboHead"><h1>' +
      sceneName(list) +
      '</h1>' +
      btn('preset', ico('replay', 15) + tr('恢复示例', 'Reset'), 'soft') +
      (list.length ? promptBtn() : '') +
      '</div>' +
      '<div class="composeGrid"><div class="output">' +
      (list.length
        ? player()
        : '<div class="empty">' + tr('选择术语开始组合', 'Choose a term to begin') + '</div>') +
      '<div class="cue"></div></div><div class="editor">' +
      list.map(row).join('') +
      '<div class="spare">' +
      spare.map((t) => btn('add:' + t.id, ico('plus', 14) + name(t), 'soft')).join('') +
      btn('home', ico('grid', 14) + tr('去选词', 'Browse'), 'soft') +
      '</div></div></div></main>'
    )
  }
  function studio() {
    return (
      '<main class="detail"><div class="bar">' +
      btn('home', ico('grid') + tr('返回图鉴', 'Gallery'), 'soft') +
      '</div><div id="studio"></div></main>'
    )
  }
  function shade(el) {
    el.style.setProperty('--pct', (100 * (+el.value - +el.min)) / (+el.max - +el.min) + '%')
  }
  function drawThumb(el, time) {
    const t = book.get(el.dataset.thumb)
    drawDemo(el, t, time ?? thumbTime(t, values), stageTime(t, values))
  }
  function showThumbs() {
    hover = null
    many('[data-thumb]').forEach((el) => drawThumb(el))
    const cards = many('.tile canvas')
    featuredTile = cards.find((el) => el.dataset.thumb === 'establishing') || cards[0]
  }
  function timeline() {
    parts =
      view === 'mix'
        ? sequence(
            items.map((id) => book.get(id)),
            values,
          )
        : view === 'detail'
          ? [{ term: selected, seconds: stageTime(selected, values), ids: [selected.id] }]
          : []
    total = parts.reduce((sum, p) => sum + p.seconds, 0)
    if (clock >= total) clock = 0
  }
  function paint() {
    if (!total) return
    let t = clock,
      index = 0
    while (index < parts.length - 1 && t >= parts[index].seconds) t -= parts[index++].seconds
    const part = parts[index],
      term = part.term
    const live = q('.live canvas')
    drawDemo(live, term, t, part.seconds)
    const seek = q('#seek')
    seek.value = (1000 * clock) / total
    shade(seek)
    q('time').textContent = clock.toFixed(2) + ' / ' + total.toFixed(1) + tr(' 秒', ' s')

    if (view === 'mix') {
      many('.item').forEach((el) => el.classList.toggle('lit', part.ids.includes(el.dataset.part)))
      const message = cue(part, index, t, values)
      if (q('.cue').textContent !== message) q('.cue').textContent = message
    } else if (!paused) window.fx.sync(term.id, (t * 4) / part.seconds, previousTime)
    previousTime = (t * 4) / part.seconds
  }
  function playback(on) {
    paused = !on
    if (paused) window.fx.stop()
    q('[data-act=play]').innerHTML = ico(paused ? 'play' : 'pause')
  }
  function replay() {
    clock = 0
    previousTime = -1
    playback(true)
    paint()
  }
  function loop(now) {
    const dt = Math.min(0.08, (now - lastFrame) / 1000)
    if (dt >= 1 / 36) {
      lastFrame = now
      if (!document.hidden && !q('dialog[open]')) {
        if (total && !paused) {
          clock = (clock + dt) % total
          paint()
        }
        const tile = hover || featuredTile
        if (view === 'grid' && tile && !reduced.matches) {
          const t = book.get(tile.dataset.thumb)
          drawThumb(tile, ((now - (hover ? hoverStart : 0)) / 1000) % stageTime(t, values))
        }
      }
    }
    requestAnimationFrame(loop)
  }
  function render(scroll = 0) {
    dispose?.()
    dispose = null
    window.fx.stop()
    previousTime = -1
    document.body.classList.toggle('story', view === 'mix')
    document.documentElement.lang = tr('zh-CN', 'en')
    document.title =
      (view === 'detail' ? name(selected) + ' · ' : view === 'mix' ? mixName() + ' · ' : '') + siteName()
    timeline()
    q('#app').innerHTML = header() + { grid: gallery, detail, mix: composer, studio }[view]() + footer()

    showThumbs()
    many('input[type=range]').forEach(shade)
    if (view === 'studio') dispose = window.mountPractice(q('#studio'), !!language, +location.hash.at(-1) - 1)
    if (view === 'detail') window.fx.attach(q('#listen'), selected.id, replay)
    paint()
    window.scrollTo(0, scroll)
  }
  function route() {
    if (view === 'grid') gridScroll = scrollY
    const id = location.hash.slice(1).replace(/^learn-/, '')
    selected = book.get(id)
    view = selected ? 'detail' : id === 'mix' ? 'mix' : /^studio-[1-7]$/.test(id) ? 'studio' : 'grid'
    clock = selected && reduced.matches ? thumbTime(selected, values) : 0
    paused = reduced.matches
    if (view === 'grid' && id === 'start') {
      filter = 'featured'
      query = ''
      page = gridScroll = 0
    }
    render(view === 'grid' ? gridScroll : 0)
  }
  function go(id) {
    if (location.hash === '#' + id) route()
    else location.hash = id
  }
  function toggle(id) {
    if (items.includes(id)) items = items.filter((k) => k !== id)
    else {
      items.push(id)
    }
    save()
    if (view === 'mix') {
      clock = 0
      render(scrollY)
      return
    }
    const t = book.get(id)
    q('[data-act="add:' + id + '"]').outerHTML = addBtn(t, view === 'grid')
    q('.amount').textContent = items.length
    q('.teaser').outerHTML = teaser()
    notify(items.includes(id) ? tr('已加入组合', 'Added') : tr('已移出组合', 'Removed'))
  }
  function notify(text) {
    const el = q('#toast')
    el.textContent = text
    el.classList.add('show')
    clearTimeout(notify.timer)
    notify.timer = setTimeout(() => el.classList.remove('show'), 1200)
  }
  function showPrompt() {
    const mix = view === 'mix'
    const list = mix ? items.map((id) => book.get(id)) : [selected]
    const el = q('#prompt'),
      title = tr('提示词', 'Prompt')
    window.fx.stop()
    el.innerHTML =
      '<div class="bar"><strong id="prompt-title">' +
      title +
      '</strong>' +
      iconBtn('dismiss', 'close', tr('关闭', 'Close')) +
      '</div><textarea spellcheck="false" aria-label="' +
      title +
      '" rows="' +
      Math.min(12, 5 + list.length * 2) +
      '"></textarea>' +
      btn('copy', ico('copy', 16) + tr('复制', 'Copy'), 'primary')
    el.setAttribute('aria-labelledby', 'prompt-title')
    q('textarea').value = makePrompt(list, values, mix)
    el.showModal()
  }
  async function copyPrompt() {
    const el = q('textarea')
    try {
      await navigator.clipboard.writeText(el.value)
    } catch {
      el.select()
      if (!document.execCommand('copy')) {
        q('[data-act=copy]').textContent = tr('请手动复制', 'Copy manually')
        return
      }
    }
    q('#prompt').close()
    notify(tr('已复制', 'Copied'))
  }
  function share() {
    const t = selected,
      i = num(library.indexOf(t) + 1)
    window.fx.stop()
    const service = window.CutShare
    service.open({
      id: t.id,
      en: !!language,
      title: name(t),
      altTitle: '',
      category: tr(...t.category),
      indexLabel: i + ' / ' + library.length,
      numberLabel: i,
      definition: summary(t),
      paramLabel: '',
      paramValue: valueOf(t),
      sourceCanvas: q('.live canvas'),
    })
  }
  function stepFrame(delta) {
    playback(false)
    clock = ((Math.round(clock * 24) + delta + total * 24) % (total * 24)) / 24
    paint()
  }
  function setFilter(key) {
    query = ''
    filter = key
    page = 0
    render()
  }
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-act]')
    if (!button || button.closest('#studio')) return
    const [act, id] = button.dataset.act.split(':')
    switch (act) {
      case 'home':
        if (view === 'grid') setFilter('featured')
        else go('terms')
        break
      case 'mix':
        go('mix')
        break
      case 'language':
        language = 1 - language
        try {
          localStorage.setItem(storageKey + '-language', tr('zh', 'en'))
        } catch {}
        render(scrollY)
        break
      case 'filter':
        setFilter(id)
        break
      case 'reset':
        setFilter('all')
        break
      case 'page':
        page += Number(id)
        render()
        break
      case 'back':
      case 'next': {
        const list = neighbors()
        go(list[(list.indexOf(selected) + (act === 'next' ? 1 : -1) + list.length) % list.length].id)
        break
      }
      case 'play':
        playback(paused)
        break
      case 'replay':
        replay()
        break
      case 'prevFrame':
      case 'nextFrame':
        stepFrame(act === 'nextFrame' ? 1 : -1)
        break
      case 'add':
        toggle(id)
        break
      case 'up':
      case 'down': {
        const i = items.indexOf(id),
          j = i + (act === 'up' ? -1 : 1)
        ;[items[i], items[j]] = [items[j], items[i]]
        clock = items.slice(0, j).reduce((sum, key) => sum + values[key], 0)
        save()
        render(scrollY)
        break
      }
      case 'preset':
        items = initialMix.slice()
        for (const key of items) values[key] = book.get(key).value
        clock = 0
        save()
        render()
        break
      case 'share':
        share()
        break
      case 'write':
        showPrompt()
        break
      case 'dismiss':
        q('#prompt').close()
        break
      case 'copy':
        copyPrompt()
        break
    }
  })
  document.addEventListener('change', (e) => {
    if (e.target.id === 'filter') setFilter(e.target.value)
  })
  document.addEventListener('input', (e) => {
    const el = e.target
    if (el.id === 'search') {
      query = el.value
      page = 0
      q('.filters').outerHTML = filters()
      q('#results').innerHTML = tiles()
      showThumbs()
      return
    }
    if (el.id === 'seek') {
      playback(false)
      clock = Math.min(total - 0.001, (+el.value * total) / 1000)
      paint()
      return
    }
    const id = el.dataset.value
    if (!id) return
    values[id] = +el.value
    const t = book.get(id)
    shade(el)
    save()
    q('[data-out="' + id + '"]').textContent = valueOf(t)
    timeline()
    const idx = parts.findIndex((p) => p.ids.includes(id))
    if (idx >= 0) {
      const start = parts.slice(0, idx).reduce((s, p) => s + p.seconds, 0)
      clock = start + (paused ? Math.min(parts[idx].seconds - 0.001, thumbTime(t, values)) : 0)
      const segment = many('.cuts span')[idx]
      if (segment) segment.style.flex = values[id]
    }
    paint()
  })
  function preview(e) {
    const tile = e.target.closest('.open')?.querySelector('canvas')
    if (tile && tile !== hover) {
      if (featuredTile) drawThumb(featuredTile)
      hover = tile
      hoverStart = performance.now()
    }
  }
  function stopPreview(e) {
    if (hover && (!(e.relatedTarget instanceof Node) || !hover.closest('.open')?.contains(e.relatedTarget))) {
      drawThumb(hover)
      hover = null
    }
  }
  document.addEventListener('pointerover', preview)
  document.addEventListener('pointerout', stopPreview)
  document.addEventListener('focusin', preview)
  document.addEventListener('focusout', stopPreview)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.fx.stop()
  })
  document.addEventListener('keydown', (e) => {
    if (
      q('dialog[open]') ||
      view === 'studio' ||
      e.target.closest('input,select,textarea') ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey
    )
      return
    if (e.key === '/' && q('#search')) {
      e.preventDefault()
      q('#search').focus()
    }
    if (e.key === 'Escape' && view !== 'grid') go('terms')
    if (!total || e.target.closest('button,a')) return
    if (e.key === ' ') {
      e.preventDefault()
      playback(paused)
    }
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      stepFrame(e.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  window.addEventListener('hashchange', route)
  route()
  requestAnimationFrame(loop)
})()
