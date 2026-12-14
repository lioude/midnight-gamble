import {guestNames,nickname} from './trio-names.js?v=3.0';
import {b as Button,G as Panel} from './vendor-glass-Dfg-42a_.js';
import {j as ui} from './vendor-react-BgWCUZd2.js';
import {createOrdinaryInvite} from './game-data-D5UDGbwn.js?v=3.0';

const weeklyInvitationRates = [0.2, 0.3, 0.4, 0.5];
const pick = (list,rng) => list[Math.floor(rng()*list.length)];
const supported = partner => !partner.specialType || ['sex_addict','energetic_puppy'].includes(partner.specialType);
const append = (list,id) => id && !list.includes(id) ? [...list,id] : list;

function meetingHistory(state) {
  const latest = new Map(), familiar = new Map(), nights = new Map();
  for (const e of state.history) {
    if (!['skip','encounter'].includes(e.type) || !e.partner?.personaId) continue;
    const id=e.partner.personaId;
    if(!nights.has(id)) nights.set(id,new Set());
    nights.get(id).add(e.dayOffset);
    latest.set(id,e);
    if (e.type==='encounter') familiar.set(e.partner.personaId,e.partner);
  }
  return {latest,familiar,nights};
}

export function offerInvitations(state, previous, firstNight=false, rng=Math.random) {
  const generated=state.currentPartner;
  if (!generated || state.trio || state.ending || state.pendingEvent || state.invitations || state.pendingEndlessCheckup ||
      (!firstNight && (!previous || state.dateCount<=previous.dateCount))) return state;
  const {latest,familiar}=meetingHistory(state);
  const matched=[...familiar.values()].filter(p=>state.config.partnerPref==='any'||p.gender===state.config.partnerPref);
  const eligible=matched.filter(supported);
  const alreadyOffered=state.trioOffered??state.history.some(entry=>entry.trioRound);
  const lastNight=state.dayOffset===27 && state.config.difficulty!=='endless';
  const due=!alreadyOffered && state.dayOffset>=20 && (eligible.length>=2 || lastNight);
  const weekIndex=Math.min(Math.floor(state.dayOffset/7),weeklyInvitationRates.length-1);
  if (!due && (!supported(generated) || rng()>=weeklyInvitationRates[weekIndex])) return state;
  let first=generated, second;
  const pool=due?eligible:matched;
  if (due || (pool.length>=2 && rng()<.3)) {
    const a=pool.length?pick(pool,rng):null;
    const b=pool.length>=2?pick(pool.filter(p=>p.personaId!==a.personaId),rng):null;
    first=createOrdinaryInvite(state,b?.personaId,a,rng);
    if (!first) return state;
    second=createOrdinaryInvite(state,first.personaId,b,rng);
  } else {
    const old=matched.filter(p=>supported(p) && p.personaId!==first.personaId);
    second=createOrdinaryInvite(state,first.personaId,old.length && rng()<.5?pick(old,rng):null,rng);
  }
  if (!first || !second) return state;
  const options=[first,second].map((partner,index)=>{
    const last=latest.get(partner.personaId);
    return {partner:{...partner,id:partner.id+'_'+index},lastNight:last?last.dayOffset+1:null,lastChoice:last?.type,
      familiar:familiar.has(partner.personaId)};
  });
  if (rng()<.5) options.reverse();
  const both=options.every(o=>o.familiar);
  const reserved=options.filter(o=>['guarded','proud'].includes(o.partner.personality)).length;
  const compatible=options.every(o=>supported(o.partner)) && (due || (both && rng()<.85-.15*reserved));
  const prior=firstNight?null:previous;
  const undo=(list,id,old)=>list?.filter(x=>x!==id || old?.includes(x));
  // Undo discoveries made by the ordinary generator until a date is accepted.
  return {...state,currentPartner:null,dateCount:state.dateCount-1,invitations:options,compatible,
    trioOffered:alreadyOffered||compatible,
    lastSpecialDayOffset:generated.specialType?prior?.lastSpecialDayOffset:state.lastSpecialDayOffset,
    urge:generated.specialType==='old_flame'?Math.max(0,state.urge-(generated.arrivalUrgeBonus??0)):state.urge,
    seenSpecialTypes:undo(state.seenSpecialTypes,generated.specialType,prior?.seenSpecialTypes),
    endlessCycleSeenSpecialIds:undo(state.endlessCycleSeenSpecialIds,generated.personaId,prior?.endlessCycleSeenSpecialIds),
    seenPersonaIds:undo(state.seenPersonaIds,generated.personaId,prior?.seenPersonaIds),
    seenPhotoUrls:undo(state.seenPhotoUrls,generated.photos[0],prior?.seenPhotoUrls)};
}

export function acceptInvitation(state,id) {
  if (!state.invitations) return state;
  const joint=id==='both';
  if (joint&&!state.compatible) return state;
  const selected=state.invitations.filter(o=>joint||o.partner.personaId===id).map(o=>o.partner);
  if (!selected.length) return state;
  const first=selected[0], special=selected.some(p=>p.specialType);
  const names=lang=>selected.map(p=>nickname(p)[lang]).join(' + ');
  const next={...state,trioOffered:state.trioOffered||state.compatible,invitations:null,compatible:false,currentPartner:first,dateCount:state.dateCount+1,
    lastSpecialDayOffset:special?state.dayOffset:state.lastSpecialDayOffset,
    urge:first.specialType==='old_flame'?Math.min(100,state.urge+15):state.urge,
    playJournal:[...(state.playJournal??[]),{night:state.dayOffset+1,kind:'invite',
      title:{zh:'接受邀约 · '+names('zh'),en:'Accepted · '+names('en')}}]};
  for (const p of selected) {
    next.seenPersonaIds=append(next.seenPersonaIds,p.personaId);
    next.seenPhotoUrls=append(next.seenPhotoUrls,p.photos[0]);
    if (next.seenSpecialTypes) next.seenSpecialTypes=append(next.seenSpecialTypes,p.specialType);
    if (p.specialType && next.endlessCycleSeenSpecialIds) next.endlessCycleSeenSpecialIds=append(next.endlessCycleSeenSpecialIds,p.personaId);
  }
  if (joint) next.trio={startStats:{score:state.score,urge:state.urge,anxiety:state.anxiety},partners:selected,rounds:[],focus:0,locked:null,notice:null,results:[],roomLit:false};
  return next;
}

function invitationStory(state,lang) {
  const [a,b]=state.invitations.map(o=>o.partner);
  const [A,B]=guestNames([a,b]).map(name=>name[lang]);
  if (state.compatible) {
    if (!state.invitations.every(o=>o.familiar))
      return lang==='zh'? `${A}把桌旁的空椅子拉了出来，${B}顺势坐下。两人聊得投机，转过头一起问你：“今晚要不要三个人一起？”`:
        `${A} pulls out a spare chair for ${B}. They hit it off and ask if you’d like to spend the evening together.`;
    if (['guarded','proud'].includes(b.personality))
      return lang==='zh'?`${B}原本只订了两个人的位置。${A}问起你们上次聊的事，听着听着，反倒是先订座的人开了口：“要不我改成三位？”`:
        `${B} booked for two. When ${A} asks about your last date, the one holding the reservation listens, then offers to change it to three.`;
    return lang==='zh'?`${A}和${B}几乎同时来约你。你正要解释，两位旧识却聊起了上次见你的趣事，最后一起问你：“那今晚三个人？”`:
      `${A} and ${B} both ask for your evening. Before you can explain, they trade stories about your last dates and suggest meeting together.`;
  }
  return lang==='zh'?`${A}先一步递来了邀约。${B}也给你留了今晚的位置，不过想跟你单独见面。`:
    `${A} sends an invitation first. ${B} has saved you a seat too, but would prefer a date for two.`;
}
export function InvitationScreen({Caption,state, locale, onChoose}) {
  const zh = locale === 'zh';
  const {nights}=meetingHistory(state);
  return ui.jsxs('section',{className:'date-invites',children:[
    ui.jsx('p',{className:'date-caption',children:(zh?'第 '+(state.dayOffset+1)+' 夜':'Night '+(state.dayOffset+1))+' · '+state.dateISO}),
    ui.jsx('h1',{className:'font-display date-heading',children:zh?'今晚赴谁的约？':'Whose invitation will you accept?'}),
    (state.compatible||state.invitations.some(o=>o.familiar)) && ui.jsx('p',{className:'date-story surface-recessed',children:invitationStory(state,locale)}),
    state.compatible && ui.jsx(Button,{material:'tinted',className:'min-h-11 bg-rose-600/85 text-white hover:bg-rose-500',onClick:()=>onChoose('both'),children:zh?'接受两人的邀约':'Accept both invitations'}),
    ui.jsx('div',{className:'date-candidates',children:state.invitations.map(({partner,lastNight,lastChoice}) =>
      ui.jsxs(Panel,{optics:{mirror:0},tint:.4,blur:6,className:'date-candidate',children:[
        partner.photos[0] && ui.jsx('img',{src:partner.photos[0],alt:'',className:'date-photo'}),
        ui.jsxs('div',{className:'date-candidate-body',children:[
          ui.jsx(Caption,{partner}),
          ui.jsx('p',{className:'text-xs text-cyan-200',children:lastNight ?
            (zh?'第 '+((nights.get(partner.personaId)?.size??1)+1)+' 次见面 · 第 '+lastNight+' 夜见过 · '+(lastChoice==='skip'?'上次你选择离开':'上次完成了约会'):
              'Meeting '+((nights.get(partner.personaId)?.size??1)+1)+' · Last seen on night '+lastNight+' · '+(lastChoice==='skip'?'You left last time':'You spent the night together')) :
            (zh?'初次邀约':'First invitation')}),
          ui.jsx('p',{className:'text-sm text-slate-300',children:partner.flirtLine[locale]}),
          ui.jsx(Button,{material:'tinted',className:'min-h-11 bg-rose-600/85 text-white hover:bg-rose-500',onClick:()=>onChoose(partner.personaId),children:zh?'接受邀约':'Accept invitation'})
        ]})
      ]},partner.personaId))})
  ]});
}
