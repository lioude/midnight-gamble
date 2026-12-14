import {trioClosing} from './trio-actions.js?v=3.0';
import {guestNames,nickname,identityLabel} from './trio-names.js?v=3.0';
import {r as React,j as ui} from './vendor-react-BgWCUZd2.js';
import {trioCardPreview,u as actionData} from './game-data-D5UDGbwn.js?v=3.0';
import {trioSummary,focusPartner,finaleContacts,jointOptions,roundLock,exploreTrio,actTrio,dismissPartner,endTrio,actionName} from './trio-night.js?v=3.0';

import {b as Button,G as Panel,c as Dialog,e as DialogBody,f as DialogTitle,g as DialogText,j as Segmented} from './vendor-glass-Dfg-42a_.js';

const Lightbox=React.lazy(()=>import('./PortraitLightbox-DZ-1JEvp.js?v=3.0').then(module=>({default:module.P})));

function GuestCard({Caption,partner,locale,rounds,state}) {
  const [open,setOpen]=React.useState(false),[failedPhoto,setFailedPhoto]=React.useState(null);
  const zh=locale==='zh',name=identityLabel(partner)[locale],photo=partner.photos?.[0];
  const last=rounds.findLastIndex(r=>r.contacts.some(c=>c.personaId===partner.personaId));
  const contact=last<0?null:rounds[last].contacts.find(c=>c.personaId===partner.personaId);
  const kit=partner.testKitResult;
  const photos=(partner.photos??[]).map(src=>({src,title:name,subtitle:partner.venue[locale]}));
  const image=photo&&photo!==failedPhoto?ui.jsx('img',{src:photo,alt:'',onError:()=>setFailedPhoto(photo)}):partner.avatar;
  return ui.jsxs('article',{className:'date-guest surface-etched','aria-label':name,children:[
    photo?ui.jsx('button',{type:'button',className:'date-guest-photo',onClick:()=>setOpen(true),
      'aria-label':(zh?'查看立绘 · ':'View portrait · ')+name,children:image}):ui.jsx('div',{className:'date-guest-photo',children:image}),
    ui.jsxs('div',{className:'date-guest-info',children:[
      ui.jsx(Caption,{partner,heading:'h3'}),
      ui.jsx('p',{className:kit?.isPositive?'text-rose-300':'text-slate-300',children:kit?(kit.isPositive?(zh?'快检阳性':'Test positive'):(zh?'快检阴性':'Test negative')):(zh?'未快检':'Not tested')}),
      ui.jsx('p',{className:'text-slate-300',children:(zh?'已发现线索 ':'Clues found · ')+partner.clues.filter(c=>c.revealed).length}),
      rounds.length>0&&ui.jsx('p',{className:'text-cyan-200',children:contact?
        (zh?'第 '+(last+1)+' 轮 · ':'Round '+(last+1)+' · ')+actionName(contact.actionId,state,partner)[locale]:(zh?'今晚尚未接触':'No contact tonight')})
    ]}),
    open&&ui.jsx(React.Suspense,{fallback:null,children:ui.jsx(Lightbox,{open:true,slides:photos,avatar:partner.avatar,title:name,onClose:()=>setOpen(false)})})
  ]});
}

export function TrioScreen({Caption,state,locale,onUpdate,wide,tab,setTab,portrait,kit,clues,actions,showProbe,roundModal,confirmGroup,navigation}) {
  const [decision,setDecision]=React.useState(null);
  const t=state.trio,round=t.rounds.length;
  const say=(zh,en)=>locale==='zh'?zh:en;
  const options=jointOptions(t,state),locked=roundLock(t,options);
  const target=locked??(t.actionTab==='both'&&!options.length?t.focus:t.actionTab)??t.focus;
  const names=guestNames(t.partners);
  const name=i=>names[i][locale];
  const both=say('三人一起','All three');
  const change=more=>onUpdate({...state,trio:{...t,...more}});
  const choose=actionTab=>change({actionTab});
  const view=index=>{
    const next=focusPartner(state,index);
    onUpdate({...next,trio:{...next.trio,actionTab:t.actionTab??target}});
  };
  const perform=(i,id)=>{
    setDecision(null);
    const next=actTrio(state,i,id);
    if(next!==state) onUpdate({...next,trio:{...next.trio,actionTab:next.trio.locked??i}});
  };
  const probe=kind=>{
    const feedback=[];
    const next=exploreTrio(state,kind,Math.random,(result,partner)=>feedback.push({result,partner}));
    onUpdate(next);
    if(feedback.length) showProbe(kind,feedback);
  };
  const result=round>0 && (t.readRound??0)<round;
  // Older local saves only contain the combined result for rounds three and four.
  const index=t.rounds[t.readRound??0]?.feedback?(t.readRound??0):round-1;
  const last=index===round-1,done=last&&t.done;
  const transition=t.transition?.after===index+1?t.transition:null;
  const advance=()=>{
    if(transition&&!transition.visible){
      change({transition:{...transition,visible:true}});
      return;
    }
    if(done){onUpdate(endTrio(state));return}
    change({readRound:index+1,transition:transition?null:t.transition});setTab('actions');
  };
  const targets=ui.jsx(Segmented,{'aria-label':say('行动对象','Action target'),className:'date-target-selector',highlightClassName:'bg-rose-500/35',itemClassName:'date-target-option',value:String(target),
    onValueChange:value=>choose(value==='both'?value:Number(value)),options:[0,1,'both'].filter(i=>(locked===null||i===locked)&&(i!=='both'||options.length)).map(i=>
      ({value:String(i),label:i==='both'?both:say('只跟'+name(i)+'做','Only with '+name(i))}))});
  const groupSlots=options.map(option=>({...trioCardPreview(state,option.contacts),option,
    description:say('这次三人互动包含高风险接触。','This group scene includes higher-risk contact.')}));
  const viewer=ui.jsxs('div',{className:'date-stack',children:[ui.jsx('h2',{className:'text-sm font-semibold',children:say('查看角色','View guest')}),ui.jsx(Segmented,{'aria-label':say('查看角色','View guest'),className:'date-target-selector',highlightClassName:'bg-cyan-500/35',itemClassName:'date-target-option',value:String(t.focus),
    onValueChange:value=>view(Number(value)),options:names.map((n,i)=>({value:String(i),label:n[locale]})).filter(o=>Number(o.value)!==t.departed)})]});
  const guestCard=ui.jsx('section',{className:'date-guests','aria-label':say('查看角色资料','Guest profile'),children:
    ui.jsx(GuestCard,{Caption,partner:t.partners[t.focus],locale,rounds:t.rounds,state},t.partners[t.focus].id)});
  const actionPanel=ui.jsxs(Panel,{optics:{mirror:0},tint:.4,blur:6,className:'date-panel',children:[
    ui.jsx('h2',{className:'font-display',children:say('第 '+(result?index+1:round+1)+' 轮 · 选择行动','Round '+(result?index+1:round+1)+' · Choose an action')}),
    targets,
    target!=='both'&&target!==t.focus&&ui.jsx('p',{role:'status',className:'date-target-note',
      children:say('正在查看'+name(t.focus)+'，本轮只跟'+name(target)+'互动。','Viewing '+name(t.focus)+'. This action is with '+name(target)+' only.')}),
    target==='both'&&!t.rounds.some(r=>r.target==='both')&&finaleContacts(state).every(Boolean)&&ui.jsx('p',{className:'date-caption',children:say('选择三人行动并完成三轮后，有','After a group action and three full rounds, there is a ')+(['hardcore','endless'].includes(state.config.difficulty)?'10%':'5%')+say(' 概率自动进入无防护的第四轮。',' chance of an automatic unprotected fourth round.')}),
    actions({group:target==='both'?groupSlots:null,selectGroup:(option,disguised)=>{
      if(!disguised&&option.contacts.some(id=>actionData[id].requiresSlideConfirm)) setDecision(option);
      else perform('both',option.id);
    },act:id=>perform(target,id)})
  ]});
  const exploration=ui.jsxs('section',{className:'date-stack',children:[portrait({probe}),ui.jsx(Button,{material:'clear',size:'sm',onClick:()=>setDecision('dismiss'),children:say('请'+name(t.focus)+'离开','Dismiss '+name(t.focus))})]});
  const tools=ui.jsxs('section',{className:'date-stack',children:[ui.jsx('p',{className:'date-caption',children:say('快检对象 · '+name(t.focus)+'　/　开灯检查两人','Test · '+name(t.focus)+'　/　Lights check both guests')}),kit(probe)]});
  const step=t.rounds[index];
  const feedback=result?{...(step.feedback??{title:{zh:'第 '+round+' 轮结算',en:'Round '+round+' results'},
    message:{zh:t.results.map(m=>m.zh).join('\n\n'),en:t.results.map(m=>m.en).join('\n\n')},scoreEarned:step.score}),
    subtitle:!transition&&last&&t.notice?t.notice:undefined,roundNumber:index+1,totalRounds:Math.max(3,round),hasNextRound:!done,
    nightSummary:done?trioSummary(state):undefined,
    customNextButtonLabel:done?{zh:'进入下一夜',en:'Continue to next night'}:undefined}:null;
  if(feedback && done) feedback.blocks={
    story:feedback.message,incidents:[],...feedback.blocks,partnerQuote:trioClosing(t,index,names)
  };
  return ui.jsxs('section',{className:'date-stack',children:[
    ui.jsx('h1',{className:'font-display date-heading',children:say('三人之夜','A night for three')}),
    !result&&t.notice&&ui.jsx('p',{className:'surface-recessed rounded-xl border border-amber-400/45 bg-amber-500/15 px-3 py-2 text-sm text-amber-100',role:'status',children:t.notice[locale]}),
    (wide?ui.jsxs('div',{className:'date-columns',children:[
      ui.jsxs('aside',{className:'date-stack',children:[viewer,round?guestCard:exploration,!round&&tools,round>0&&clues]}),
      ui.jsxs('div',{className:'date-stack',children:[!round&&clues,actionPanel]})]}):
      ui.jsxs(React.Fragment,{children:[viewer,round||tab==='actions'?ui.jsxs(React.Fragment,{children:[guestCard,actionPanel]}):tab==='kit'?ui.jsxs(React.Fragment,{children:[guestCard,tools]}):
        ui.jsxs(React.Fragment,{children:[exploration,clues]}),!round&&navigation]})),
    result&&roundModal(transition?.visible?transition.feedback:feedback,advance),
    decision?.contacts&&confirmGroup({slot:groupSlots.find(slot=>slot.option.id===decision.id),
      cancel:()=>setDecision(null),confirm:()=>perform('both',decision.id)}),
    decision==='dismiss'&&ui.jsx(Dialog,{open:true,onOpenChange:open=>{if(!open)setDecision(null)},children:
      ui.jsxs(DialogBody,{dim:.55,tint:.82,blur:4,className:'w-[min(28rem,calc(100%-2rem))]! space-y-3 text-slate-100',children:[
        ui.jsx(DialogTitle,{children:say('请'+name(t.focus)+'离开？','Dismiss '+name(t.focus)+'?')}),
        ui.jsx(DialogText,{children:say('欲望按单人跳过增加。今晚将和'+name(1-t.focus)+'单独继续。','The usual skip cost applies. Continue tonight with '+name(1-t.focus)+'.')}),
        ui.jsxs('div',{className:'flex justify-end gap-2',children:[
          ui.jsx(Button,{material:'clear',onClick:()=>setDecision(null),children:say('取消','Cancel')}),
          ui.jsx(Button,{material:'tinted',onClick:()=>{setDecision(null);onUpdate(dismissPartner(state,t.focus))},children:say('确认','Confirm')})]})]})})
  ]});
}


export function showGroupExploration(kind,reports,notice,setEffect,audio,animation) {
  const effects=[];
  for(const {result,partner} of reports){
    const prefix=text=>({zh:nickname(partner).zh+' · '+text.zh,en:nickname(partner).en+' · '+text.en});
    if(result.blockedByDailyLimit||result.blockedByDualOverload){
      notice({id:'group-item-'+Date.now(),title:result.feedbackTitle,message:result.feedbackMessage,tone:'warning'});
    }else if(result.tacticalEffect){
      const effect=result.tacticalEffect;
      effects.push({...effect,groupItem:true,headline:prefix(effect.headline)});
    }else if(!result.alreadyProbed){
      audio.playSfx(result.revealedClue?'clue':'tap');
      if(!result.revealedClue) notice({id:'group-probe-'+Date.now(),tone:'neutral',
        title:prefix(kind==='chat'?{zh:'聊天套话',en:'Chat'}:{zh:'细致观察',en:'Observe'}),
        message:{zh:'没有发现新的线索。',en:'No new clues surfaced.'}});
    }
  }
  if(!effects.length) return;
  const first=effects[0];
  audio.playSfx(kind==='lights'?'lightsOn':kind==='coldShower'?'coldShower':kind==='pep'?'pep':first.outcome==='positive'?'hospitalPositive':'hospitalNegative');
  if(kind==='coldShower'||(kind==='testkit'&&first.outcome==='positive')) animation.play(kind==='coldShower'?'cold_shower':'testkit_positive',{delayMs:0});
  setEffect(effects.reduceRight((next,effect)=>({...effect,nextGroupEffect:next}),null));
}
