import {trioActions,trioStory,trioFinales,trioTransition} from './trio-actions.js?v=3.0';
import {guestNames,nickname} from './trio-names.js?v=3.0';
import {K as probe,L as item,N as encounter,O as nextEvent,U as skip,u as actions,
  advanceTrioNight,finaleContact,trioBonuses} from './game-data-D5UDGbwn.js?v=3.0';
import {recordStep} from './play-journal.js?v=3.0';

const words=(zh,en)=>({zh,en});
const kitNames={
  chat:words('聊天套话','Chat'),observe:words('细致观察','Observe'),
  testkit:words('快检试纸','Rapid test'),lights:words('开灯检查','Room lights'),
  coldShower:words('冰水澡','Cold shower'),pep:words('PEP 阻断','PEP')
};
export {kitNames};
const both='both';
const hard=state=>['hardcore','endless'].includes(state.config.difficulty);
// Percentages for the first two difficulties. An ignored guest can either
// interrupt or leave, never both. The merge roll is conditional on interrupting.
export const personalityRules={
  chill:        {encore:15,intercept:15,leave:0,merge:55},
  guarded:      {encore:10,intercept:10,leave:12,merge:25},
  proud:        {encore:18,intercept:25,leave:4,merge:25},
  reckless:     {encore:25,intercept:20,leave:0,merge:65},
  transactional:{encore:15,intercept:18,leave:5,merge:45},
  naive:        {encore:10,intercept:8,leave:6,merge:35}
};
const rule=p=>personalityRules[p.personality]??personalityRules.chill;
export function trioOdds(state,index){
  const guest=state.trio.partners[index], other=state.trio.partners[1-index];
  const picked=rule(guest),ignored=rule(other);
  const bonus=['sex_addict','energetic_puppy'].includes(guest.specialType)?10:0;
  const scale=hard(state)?2:1;
  return {
    encore:(picked.encore+bonus)*scale/100,
    intercept:ignored.intercept*scale/100,
    leaveThreshold:(ignored.intercept*scale+ignored.leave)/100,
    merge:Math.min(picked.merge,ignored.merge)/100
  };
}

// Older saves may include a streak from earlier dates. At most one count per round.
export function minimalStreak(state){
  return state.trio ? Math.min(state.consecutiveMinimalCount??0,state.trio.rounds.length)
    : state.consecutiveMinimalCount;
}
const limit=n=>Math.max(0,Math.min(100,n));
const enabled=p=>p.actions.filter(a=>!a.disabled).map(a=>a.actionId);
const named=(partner,title)=>words(nickname(partner).zh+' · '+title.zh,nickname(partner).en+' · '+title.en);
const note=(state,title)=>({...state,playJournal:[...(state.playJournal??[]),{night:state.dayOffset+1,kind:'trio',title}]});
const jointLimit=6;

// Derive a stable deal from saved data so viewing another guest never rerolls it.
function dealJointOptions(pool,trio,state){
  if(pool.length<=jointLimit) return pool;
  const key=[state.dateISO,...trio.partners.map(p=>p.id)].join('|');
  let seed=2166136261;
  for(const ch of key) seed=Math.imul(seed^ch.charCodeAt(0),16777619);
  const deck=pool.slice();
  for(let i=deck.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=Math.floor(seed/4294967296*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  const offset=Math.floor(trio.rounds.length*deck.length/3)%deck.length;
  const order=deck.slice(offset).concat(deck.slice(0,offset));
  const shared=order.filter(o=>trio.partners.every(p=>enabled(p).includes(o.id)));
  const previous=trio.rounds.at(-1);
  const repeat=previous?.target===both && pool.find(o=>o.id===previous.choice);
  const selected=new Set(repeat?[repeat]:[]);
  const tiers=new Set();
  for(const option of [...shared,...order]){
    const tier=actions[option.id].riskTier;
    if(!tiers.has(tier)) selected.add(option);
    tiers.add(tier);
  }
  for(const option of order){
    if(selected.size>=jointLimit) break;
    selected.add(option);
  }
  return pool.filter(o=>selected.has(o));
}

export function jointOptions(trio,state) {
  if(trio.departed!=null) return [];
  const pool=trioActions.filter(scene=>trio.partners.every(p=>finaleContact(state,p,[scene.id])));
  return dealJointOptions(pool,trio,state).map(scene=>({...scene,contacts:[scene.id,scene.id]}));
}

export function roundLock(trio,options) {
  // A saved interception from the older menu can refer to a removed group action.
  return trio.locked===both&&!options.length?trio.focus:trio.locked;
}

export function finaleContacts(state) {
  const ids=['vaginal_raw','anal_raw','strapon_raw','scissoring_raw_ff','mutual_oral_mm','cunnilingus_raw','blowjob_raw'];
  return state.trio.partners.map(p=>finaleContact(state,p,ids));
}
export function focusPartner(state,index) {
  if (!state.trio || state.trio.departed===index || ![0,1].includes(index)) return state;
  return {...state,currentPartner:state.trio.partners[index],trio:{...state.trio,focus:index}};
}

function restored(state,trio) {
  return {...state,currentPartner:trio.partners[trio.focus],trio};
}
function nextNight(state,rng) {
  const run=advanceTrioNight({...state,trio:null,consecutiveMinimalCount:0},rng);
  const event=nextEvent(run,rng);
  return event?{...run,pendingEvent:event,lastEventDayOffset:event.dayOffset}:run;
}
export function endTrio(state,rng=Math.random) {
  if (!state.trio) return state;
  const ended=note(state,words('结束三人之夜','Ended the group date'));
  if (state.trio.rounds.length) return nextNight(ended,rng);
  const result=skip({...ended,trio:null},rng,undefined,'end').state;
  const event=nextEvent(result,rng);
  return event?{...result,pendingEvent:event,lastEventDayOffset:event.dayOffset}:result;
}

export function dismissPartner(state,index,rng=Math.random) {
  const trio=state.trio;
  if (!trio || trio.rounds.length || ![0,1].includes(index)) return state;
  const leaving=trio.partners[index];
  const {cost}=skip({...state,currentPartner:leaving},rng,undefined,'dismiss');
  return note({...state,urge:limit(state.urge+cost),currentPartner:trio.partners[1-index],trio:null},
    named(leaving,words('请对方离开 · 欲望 +'+cost,'Dismissed · Urge +'+cost)));
}

export function exploreTrio(state,kind,rng=Math.random,onFeedback) {
  const trio=state.trio;
  if (!trio || trio.rounds.length || !(kind in kitNames)) return state;
  const isProbe=kind==='chat'||kind==='observe';
  if (!isProbe && state.items[kind]<=0) return state;
  if (kind==='lights' && trio.roomLit) return state;
  const partners=[...trio.partners], notices=[];
  let next=state;
  for (const index of kind==='lights'?[0,1]:[trio.focus]) {
    const partner=partners[index];
    // Everyone reacts to the same light. Shared inventory and meter costs are charged once.
    const before={...next,currentPartner:partner,items:state.items,urge:state.urge,anxiety:state.anxiety};
    const result=isProbe?probe(before,kind,rng):item(before,kind,rng);
    onFeedback?.(result,partner);
    if (result.state===before) {
      if(result.feedbackTitle) notices.push(named(partner,result.feedbackTitle));
      continue;
    }
    const after=result.state;
    partners[index]=after.currentPartner;
    const personal=isProbe||kind==='testkit'||kind==='lights';
    const title=personal?named(partner,kitNames[kind]):kitNames[kind];
    const logged=recordStep(before,after,kind,title);
    const step=logged.playJournal.at(-1);
    if (kind==='lights' && index===1 && next.items.lights!==state.items.lights) delete step.used;
    const delta=after.urge-before.urge;
    const urge=isProbe?limit(before.urge+Math.ceil(delta/2)):after.urge;
    next={...after,urge,playJournal:[...(next.playJournal??[]),step]};
    if(kind==='lights' && index===1) {
      next.urge=limit(state.urge+Math.max(0,delta));
      next.anxiety=after.anxiety;
    }
    const message=result.feedbackMessage??result.feedbackTitle??(result.revealedClue?result.revealedClue.text:words('没有新线索','No new clue'));
    if(personal) step.clueIds=partners[index].clues.filter(c=>c.revealed).map(c=>c.id);
    if(result.feedbackTitle) step.details=[result.feedbackTitle];
    const lightClues=step.clues?.map(c=>c.zh).join('、');
    notices.push(personal?named(partner,kind==='lights'?words([result.feedbackTitle?.zh,lightClues].filter(Boolean).join(' · '),[result.feedbackTitle?.en,...(step.clues??[]).map(c=>c.en)].filter(Boolean).join(' · ')):message):message);
    if(next.ending) return {...next,trio:null};
  }
  const departed=partners.map(p=>p.spooked||!enabled(p).length);
  const updated=restored(next,{...trio,partners,results:notices,roomLit:trio.roomLit||(kind==='lights'&&next.items.lights<state.items.lights)});
  if(departed.every(Boolean)) return endTrio(updated,rng);
  if(departed.some(Boolean)) {
    const index=departed.indexOf(true);
    return note({...updated,trio:null,currentPartner:partners[1-index]},named(partners[index],words('离场，转为双人约会','Left; date continues with one partner')));
  }
  return updated;
}

function actionName(id,state,partner) {
  const a=actions[id],pair=(state.config.playerGender==='male'?'M':'F')+'_'+(partner.gender==='male'?'M':'F');
  return a.pairingNames?.[pair]??(partner.gender==='male'?a.malePartnerName:a.femalePartnerName)??a.name;
}
export {actionName};
function resolveRound(state,target,choice,finale,rng) {
  const trio=state.trio, joint=target===both;
  const indices=joint?[0,1]:[target];
  const option=joint?jointOptions(trio,state).find(o=>o.id===choice):null;
  if(joint&&!finale&&!option) return state;
  const ids=finale?finaleContacts(state):joint?option.contacts:[choice];
  if(!indices.every((i,n)=>trio.partners[i]&&(joint?!!ids[n]:enabled(trio.partners[i]).includes(ids[n])))) return state;
  const round=trio.rounds.length+1, entries=[], results=[];
  let infections=state.activeInfections;
  for (const [n,index] of indices.entries()) {
    const partner=trio.partners[index];
    const result=encounter({...state,consecutiveMinimalCount:minimalStreak(state),currentPartner:partner,activeInfections:infections},ids[n],rng,
      {trioRound:true,jointAction:joint,allowUnlistedAction:joint,forceExtraRounds:0,forceExtraRound:false,reliefMult:joint?trioBonuses.relief:1,bonusScoreMult:joint?trioBonuses.score:1});
    if(!result.roundSteps?.length) return state;
    infections=result.state.activeInfections;
    const entry=result.state.history.at(-1);
    entries.push({...entry,id:entry.id+'_r'+round+'_'+index,trioRound:round});
    results.push(result);
  }
  const base=results[0].state;
  const average=fn=>Math.round(results.reduce((sum,result)=>sum+fn(result),0)/results.length);
  const score=average(r=>r.roundSteps[0].scoreDelta);
  const broken=results.find(r=>state.activeRunEffect?.kind==='iron_discipline'&&!r.state.activeRunEffect);
  const penalty=broken?broken.state.score-state.score-broken.roundSteps[0].scoreDelta:0;
  for(let n=0;n<entries.length;n++) entries[n].scoreEarned=n===0?Math.ceil(score/entries.length):Math.floor(score/entries.length);
  const names=guestNames(trio.partners);
  const title=finale?words('特别终幕','Group finale'):joint?option.name:named(trio.partners[target],actionName(choice,state,trio.partners[target]));
  const contacts=entries.map((entry,i)=>({personaId:entry.partner.personaId,actionId:ids[i],
    protection:results[i].condomBroke?'broken':actions[ids[i]].usesCondom?'barrier':actions[ids[i]].isRaw?'raw':'other'}));
  const interrupted=results.some(r=>r.triggeredImpatience||r.wildCaught||r.edgingInterrupted);
  const record={target,choice,contacts,score,finale,interrupted};
  const maxDay=key=>{const days=results.map(r=>r.state[key]).filter(Number.isInteger);return days.length?Math.max(...days):null};
  const blocks=joint?[]:results.map((r,i)=>named(trio.partners[indices[i]],r.feedbackMessage));
  const ending=finale?Math.floor(rng()*trioFinales.length):null;
  if(joint) record.storyId=finale?'ending-'+ending:choice+'-'+trio.rounds.filter(r=>r.target===both&&r.choice===choice).length;
  if(round===1) entries[0].trioPair=trio.partners.map(p=>p.personaId);
  const scene=finale?trioFinales[ending](names):joint?trioStory(option,names,trio.rounds,trio.partners):null;
  if(scene){
    blocks.unshift(scene);
    for(const entry of entries) entry.note=scene;
  }
  const roundTitle=words('第 '+round+' 轮 · '+title.zh,'Round '+round+' · '+title.en);
  const story=joint?[]:results.map((r,i)=>named(trio.partners[indices[i]],r.feedbackBlocks?.story??r.feedbackMessage));
  if(scene) story.unshift(scene);
  const message=words(story.map(v=>v.zh).join('\n\n'),story.map(v=>v.en).join('\n\n'));
  const tiers=['minimal','low','medium','high'];
  const representative=ids.reduce((a,b)=>tiers.indexOf(actions[a].riskTier)>=tiers.indexOf(actions[b].riskTier)?a:b);
  record.feedback={title:roundTitle,message,blocks:{story:message,incidents:results.flatMap((r,i)=>(r.feedbackBlocks?.incidents??[]).map(event=>joint?{...event,label:named(trio.partners[indices[i]],event.label)}:event))},
    actionId:representative,riskTier:actions[representative].riskTier,scoreEarned:score,roundNumber:round,
    partnerName:joint?words(names.map(n=>n.zh).join('、'),names.map(n=>n.en).join(' & ')):names[target],
    partnerPhoto:joint?undefined:entries[0].partner.photos[0],forcedExtraRound:finale||trio.locked!==null,
    urgeDelta:average(r=>r.state.urge)-state.urge,anxietyDelta:average(r=>r.state.anxiety)-state.anxiety};
  const journal={night:state.dayOffset+1,kind:'round',round,contacts,title:roundTitle,
    details:[...(scene?[scene]:[]),...contacts.map((c,i)=>{const detail=actionName(ids[i],state,entries[i].partner);return named(trio.partners[indices[i]],c.protection==='broken'?words(detail.zh+' · 防护失效',detail.en+' · Barrier failed'):detail)})]};
  return {...base,currentPartner:trio.partners[trio.focus],activeInfections:infections,score:Math.max(0,state.score+score+penalty),
    urge:average(r=>r.state.urge),anxiety:average(r=>r.state.anxiety),maxAnxiety:Math.max(state.maxAnxiety,average(r=>r.state.anxiety)),
    activeRunEffect:broken?null:base.activeRunEffect,lastRiskyDayOffset:maxDay('lastRiskyDayOffset'),
    lastHivExposureDay:maxDay('lastHivExposureDay'),pepUsedForExposureDay:results.some(r=>r.state.pepUsedForExposureDay===null)?null:base.pepUsedForExposureDay,
    history:[...state.history,...entries],playJournal:[...(state.playJournal??[]),journal],
    trio:{...trio,rounds:[...trio.rounds,record],results:blocks,locked:null,notice:null,transition:null}};
}

// Older checkpoints predate startStats. Show round totals only when the deltas are known.
export function trioSummary(state){
  const {partners,rounds,startStats}=state.trio;
  const ids=new Set(rounds.flatMap(r=>r.contacts.map(c=>c.personaId)));
  const names=guestNames(partners.filter(p=>ids.has(p.personaId)));
  const total=(key,delta)=>startStats?state[key]-startStats[key]:
    rounds.reduce((n,r)=>n+(key==='score'?r.score:r.feedback?.[delta]),0);
  const score=total('score'),urge=total('urge','urgeDelta'),anxiety=total('anxiety','anxietyDelta');
  const signed=n=>(n>0?'+':'')+n;
  const stats=(zh)=>[
    Number.isFinite(score)&&(zh?'得分 ':'Score ')+signed(score),
    Number.isFinite(urge)&&(zh?'欲望 ':'Urge ')+signed(urge)+'%',
    Number.isFinite(anxiety)&&(zh?'焦虑 ':'Anxiety ')+signed(anxiety)+'%'
  ].filter(Boolean).join('  ·  ');
  return words(
    (startStats?'今晚合计':'行动合计')+' · '+rounds.length+' 轮 · 接触过'+names.map(n=>n.zh).join('、')+'\n'+stats(true),
    (startStats?'Tonight':'Actions')+' · '+rounds.length+' rounds · '+names.map(n=>n.en).join(' & ')+'\n'+stats(false)
  );
}

export function actTrio(state,target,choice,rng=Math.random) {
  const t=state.trio;
  if(!t||t.done||t.rounds.length>=3) return state;
  const locked=roundLock(t,jointOptions(t,state));
  if(locked!==null&&locked!==target) return state;
  let next=resolveRound(state,target,choice,false,rng);
  if(next===state) return state;
  const trio=next.trio;
  const odds=target===both?null:trioOdds(state,target);
  if(trio.rounds.at(-1).interrupted){
    trio.done=true;
    trio.notice=words('刚才的互动提前结束了今晚的约会。','The interruption brings tonight’s date to an early close.');
    return note(next,trio.notice);
  }
  if(trio.rounds.length===1 && target!==both && rng()<odds.encore) {
    trio.locked=target;
    trio.notice=named(t.partners[target],words('主动续约，占用第二轮','Asks for an encore and takes round two'));
  } else if(trio.rounds.length===2 && target!==both && trio.rounds[0].target===target) {
    const other=1-target, roll=rng();
    if(roll<odds.intercept){
      trio.locked=jointOptions(trio,next).length && rng()<odds.merge?both:other;
      trio.notice=named(t.partners[other],trio.locked===both?words('加入第三轮，三人合流','Joins the third round together'):words('上前争邀，接过第三轮','Steps in and takes the third round'));
    }else if(roll<odds.leaveThreshold){
      trio.departed=other;
      trio.focus=target;
      trio.locked=target;
      trio.notice=named(t.partners[other],words('提前离场，第三轮只剩一位对象','Left early. One guest remains for round three.'));
    }
  } else if(trio.rounds.length===3) {
    if(trio.rounds.some(r=>r.target===both) && finaleContacts(next).every(Boolean) && rng()<(hard(state)?.10:.05)) {
      const third=next.trio.results;
      next=resolveRound(next,both,'raw',true,rng);
      next.trio.results=[...third,...next.trio.results];
    }
    next.trio.done=true;
  }
  // Draw only after the event roll. Save the text and the position between results.
  const final=next.trio.rounds.length===4;
  if(final || trio.locked!==null){
    const kind=final?'finale':trio.departed!=null?'leave':trio.rounds.length===1?'encore':trio.locked===both?'merge':'switch';
    const actor=final?(target===both?Math.floor(rng()*2):1-target):kind==='encore'?target:1-target;
    next.trio.rounds[trio.rounds.length-1].event=kind;
    next.trio.transition={after:trio.rounds.length,kind,
      feedback:trioTransition(kind,t.partners,guestNames(t.partners),actor,rng)};
  }
  if(next.trio.notice) next=note(next,next.trio.notice);
  return restored(next,next.trio);
}
