import {j as jsx} from './vendor-react-BgWCUZd2.js';

const labels = {
  chat: ['聊天套话', 'Chat'], observe: ['细致观察', 'Observe'],
  testkit: ['快检试纸', 'Rapid test'], lights: ['开灯检查', 'Turn on the lights'],
  coldShower: ['冰水澡', 'Cold shower'], pep: ['PEP 阻断', 'PEP'],
  skip: ['离开', 'Leave'], hospital: ['医院排查', 'Clinic visit']
};

export function recordStep(before, after, kind, title) {
  if (!before || before === after) return after;
  const entry = {night: before.dayOffset + 1, kind, title};
  if (kind === 'chat' || kind === 'observe' || kind === 'lights') {
    const partner = before.currentPartner;
    const updated = after.currentPartner;
    if (partner && updated?.id === partner.id) {
      const seen = new Set(partner.clues.filter(c => c.revealed).map(c => c.id));
      entry.clues = updated.clues.filter(c => c.revealed && !seen.has(c.id)).map(c => c.text);
    }
  }
  if (before.items && kind in before.items) {
    const used = before.items[kind] - after.items[kind];
    if (used > 0) entry.used = used;
  }
  return {...after, playJournal: [...(before.playJournal ?? []), entry]};
}

function label(entry, locale) {
  return entry.title?.[locale] ?? labels[entry.kind]?.[locale === 'zh' ? 0 : 1] ?? entry.kind;
}

export function Journal({entries, locale, compact = false, onOpen}) {
  if (!entries?.length) return null;
  const zh = locale === 'zh';
  const last = entries[entries.length - 1];
  const heading = night => zh ? '第 ' + night + ' 夜' : 'Night ' + night;
  if (compact) {
    const lines = entries.filter(entry => entry.night === last.night).slice(-3);
    const message = heading(last.night) + ' · ' + lines.map(entry => label(entry, locale)).join(' → ');
    return jsx.jsx(onOpen ? 'button' : 'p', {
      ...(onOpen ? {type:'button', onClick:onOpen} : {}),
      className:'rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-slate-200',
      children:(zh ? '操作回顾　' : 'Recent choices · ') + message
    });
  }
  const groups = new Map();
  for (const entry of entries) {
    if (!groups.has(entry.night)) groups.set(entry.night, []);
    groups.get(entry.night).push(entry);
  }
  return jsx.jsxs('section', {className:'mb-3 space-y-2', children:[
    jsx.jsx('h3', {className:'text-sm font-bold text-white', children:zh ? '操作回顾' : 'Choice history'}),
    ...Array.from(groups).reverse().map(([night, steps]) => jsx.jsxs('details', {
      open:night === last.night, children:[
        jsx.jsx('summary', {className:'cursor-pointer text-sm text-cyan-200', children:heading(night)}),
        jsx.jsx('ol', {className:'ml-5 list-decimal space-y-1 text-xs leading-relaxed text-slate-200', children:
          steps.map((step, index) => jsx.jsxs('li', {children:[
            label(step,locale), step.used ? ' (−' + step.used + ')' : '',
            ...(step.details ?? []).map((detail,i)=>jsx.jsx("p",{children:detail[locale]},"detail"+i)),
            ...(step.clues ?? []).map((clue, i) => jsx.jsx('blockquote',{className:'ml-1 text-slate-300', children:clue[locale]},i))
          ]},index))
        })
      ]
    },night))
  ]});
}
