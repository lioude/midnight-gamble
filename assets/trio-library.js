import {j as ui,r as React} from './vendor-react-BgWCUZd2.js';
import {storyGroups} from './trio-collection.js?v=3.0';

const hints={
  encore:['第一轮只选一位，等对方主动续约。','Choose one guest in round one and receive an encore.'],
  switch:['前两轮选同一人，另一位接过第三轮。','Pick one guest twice, then the other guest takes over.'],
  merge:['前两轮选同一人，另一位提议一起。','Pick one guest twice, then the other guest joins you both.'],
  leave:['前两轮选同一人，另一位决定先走。','Pick one guest twice and the other guest decides to leave.'],
  finale:['选过「三人一起」并完成三轮，有机会触发。','Choose a group action and complete three rounds for a chance to unlock.'],
  ending:['看完特别第四轮的结算。','See the result of a bonus fourth round.']
};

export function TrioLibrary({archive={},locale}){
  const zh=locale==='zh';
  const [category,setCategory]=React.useState('event');
  const count=g=>Array.from({length:g.count},(_,i)=>archive[g.id+'-'+i]).filter(Boolean).length;
  const groups=storyGroups.filter(g=>g.category===category);
  return ui.jsxs('section',{className:'trio-library',children:[
    ui.jsxs('div',{className:'trio-book-tabs',children:['event','action'].map(key=>{
      const list=storyGroups.filter(g=>g.category===key);
      return ui.jsx('button',{type:'button','aria-pressed':category===key,onClick:()=>setCategory(key),
        children:(key==='event'?(zh?'特殊事件':'Events'):(zh?'三人行动':'Actions'))+' '+list.reduce((n,g)=>n+count(g),0)+' / '+list.reduce((n,g)=>n+g.count,0)},key);
    })}),
    ui.jsx('p',{className:'date-caption',children:zh?'收录首次解锁时的剧情。回看不会改变当前进度。':'Your first version of each story is saved. Reading it won’t change your run.'}),
    ...groups.map(g=>ui.jsxs('article',{className:'surface-recessed trio-book',children:[
      ui.jsxs('h3',{children:[g.title[locale],ui.jsx('span',{children:count(g)+' / '+g.count})]}),
      ui.jsx('p',{className:'date-caption',children:hints[g.id]?.[zh?0:1]??(zh?'同一晚第 1、2、3 次选择此行动，分别收录一段。':'Pick this action up to three times in one night to collect each scene.')}),
      ...Array.from({length:g.count},(_,i)=>{
        const story=archive[g.id+'-'+i],label=String(i+1).padStart(2,'0');
        return story?ui.jsxs('details',{children:[
          ui.jsx('summary',{children:label+'　'+story.names[locale]+' · '+(zh?'第 '+story.night+' 夜':'Night '+story.night)}),
          ui.jsx('p',{children:story.message[locale]})
        ]},i):ui.jsx('div',{className:'trio-locked',children:label+'　'+(zh?'未解锁':'Locked')},i);
      })
    ]},g.id))
  ]});
}

import {personalityRules} from './trio-night.js?v=3.0';
export function TrioGuide({locale,traits}){
  const zh=locale==='zh';
  const headers=zh?['性格','续约','插队','离场','合流']:['Trait','Encore','Cut in','Leave','Join'];
  return ui.jsxs('details',{className:'trio-guide surface-recessed',children:[
    ui.jsx('summary',{children:zh?'三人之夜 · 性格与特殊事件':'Group nights · Traits and events'}),
    ui.jsx('p',{children:zh?'第一轮单独选一人，对方可能续约并占用第二轮。前两轮都选同一人，另一位可能插队或离场。两件事互斥。':'A solo pick can reserve round two for that guest. Pick the same guest twice and the other may cut in or leave. These outcomes are mutually exclusive.'}),
    ui.jsxs('table',{children:[
      ui.jsx('thead',{children:ui.jsx('tr',{children:headers.map(h=>ui.jsx('th',{children:h},h))})}),
      ui.jsx('tbody',{children:Object.entries(personalityRules).map(([trait,row])=>ui.jsxs('tr',{children:[
        ui.jsx('td',{children:traits[trait]}),
        ...['encore','intercept','leave','merge'].map(k=>ui.jsx('td',{children:row[k]+'%'},k))
      ]},trait))})
    ]}),
    ui.jsx('p',{children:zh?'特殊多轮角色的续约率额外增加 10 个百分点。地狱和无尽难度下，续约和插队概率翻倍。':'Guests with extra rounds get 10 percentage points added to encore odds. Hardcore and Endless double encore and cut-in odds.'}),
    ui.jsx('p',{children:zh?'插队后，若有共同选项，按两人中较低的合流率决定是否三人一起。否则换人。有人离场时，第三轮只跟留下的人互动。':'After a cut-in, the lower join rate decides whether all three participate if a shared action is available. Otherwise the other guest takes over. A departure leaves one guest for round three.'}),
    ui.jsx('p',{children:zh?'前三轮中选过「三人一起」，双方条件允许且未提前中断时，有 5% 的概率自动进入无防护第四轮。地狱和无尽为 10%。':'After a group action and three uninterrupted rounds, if both guests allow it, there is a 5% chance of an automatic unprotected fourth round. Hardcore and Endless raise it to 10%.'})
  ]});
}
