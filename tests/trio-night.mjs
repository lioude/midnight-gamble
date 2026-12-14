import {test} from 'node:test';
import assert from 'node:assert/strict';
import {J as start, U as skip, trioCardPreview, u as actions} from '../assets/game-data-D5UDGbwn.js';
import {offerInvitations,acceptInvitation} from '../assets/date-invitations.js';
import {trioSummary,actTrio,dismissPartner,endTrio,exploreTrio,focusPartner,jointOptions} from '../assets/trio-night.js';

const fixed=n=>()=>n;
function fixture(difficulty='standard') {
  const config={difficulty,partnerPref:'female',playerGender:'male',startDateISO:'2026-12-11'};
  const initial=start(config,fixed(.54));
  const offer=offerInvitations(initial,null,true,fixed(.1));
  for(const [i,{partner:p}] of offer.invitations.entries()){
    Object.assign(p,{specialType:null,clues:[],personality:'chill',diseases:i?['HIV']:[],
      actions:['kissing','vaginal_raw','vaginal_condom'].map(actionId=>({actionId,disabled:false}))});
  }
  return acceptInvitation({...offer,compatible:true},'both');
}
test('day 21 guarantees a joint invitation even after a failed double-familiar roll',()=>{
  const s=fixture(), [a,b]=s.trio.partners;
  const history=[a,b].map(partner=>({partner,type:'encounter',dayOffset:2}));
  const late={...s,trio:null,dayOffset:20,dualFamiliarSeen:true,trioOffered:undefined,history};
  const previous={...late,dateCount:late.dateCount-1};
  const offer=offerInvitations(late,previous,false,fixed(.95));
  assert.deepEqual(new Set(offer.invitations.map(o=>o.partner.personaId)),new Set([a.personaId,b.personaId]));
  assert(offer.trioOffered);assert(offer.compatible);
  const solo=acceptInvitation(JSON.parse(JSON.stringify(offer)),offer.invitations[0].partner.personaId);
  assert(solo.trioOffered);assert(!solo.trio);
  assert(!offerInvitations({...solo,dayOffset:27,dateCount:solo.dateCount+1},solo,false,fixed(.99)).invitations);
  assert(!offerInvitations({...late,history:[history[0],{...history[1],type:'skip'}]},previous,false,fixed(.95)).invitations);
});
test('individual kit, shared lights, full dismissal cost and same-day continuation',()=>{
  const s=fixture(),b=focusPartner(s,1);
  const kit=exploreTrio(b,'testkit',fixed(.99));assert(kit.trio.partners[1].testedWithKit);assert(!kit.trio.partners[0].testedWithKit);
  assert.equal(kit.items.testkit,s.items.testkit-1);
  const lit=exploreTrio(s,'lights',fixed(.99));assert(lit.trio.partners.every(p=>p.lightsOn));
  assert.equal(lit.items.lights,s.items.lights-1);assert.equal(exploreTrio(lit,'lights'),lit);
  const cost=skip({...s,currentPartner:s.trio.partners[0]},fixed(.5),undefined,'dismiss').cost;
  const solo=dismissPartner(s,0,fixed(.5));assert.equal(solo.urge,Math.min(100,s.urge+cost));assert.equal(solo.currentPartner.id,s.trio.partners[1].id);assert.equal(solo.dayOffset,s.dayOffset);
});
test('exposures follow actual targets and repeated infections are deduplicated',()=>{
  let s=fixture();const b=s.trio.partners[1];s=actTrio(s,0,'vaginal_raw',fixed(.9));assert.equal(s.activeInfections.length,0);
  s=actTrio(s,1,'vaginal_raw',fixed(0));s=actTrio(s,1,'vaginal_raw',fixed(0));
  assert.deepEqual(s.activeInfections.map(i=>[i.syndromeId,i.sourcePartnerId]),[['HIV',b.id]]);assert.equal(s.trio.rounds.length,3);
});
for(const [difficulty,baseRate,bonusRate,finale] of [['casual',.15,.25,.05],['standard',.15,.25,.05],['hardcore',.3,.5,.1],['endless',.3,.5,.1]]){
  test(difficulty+' ordinary and special guests can reserve round two after any solo action',()=>{
    const s=fixture(difficulty);
    for(const type of [null,'sex_addict','energetic_puppy']){
      s.trio.partners[1].specialType=type;
      const chance=type?bonusRate:baseRate;
      for(const choice of ['kissing','vaginal_condom','vaginal_raw']){
        assert.equal(actTrio(s,1,choice,fixed(chance)).trio.locked,null);
        assert.equal(actTrio(s,1,choice,fixed(chance-.001)).trio.locked,1);
      }
    }
    assert.equal(actTrio(s,'both','kissing',fixed(.001)).trio.locked,null);
  });
  test(difficulty+' round two and three have independent thresholds',()=>{
    let s=fixture(difficulty);s.trio.partners[0].specialType='sex_addict';
    s=actTrio(s,0,'vaginal_raw',fixed(baseRate-.001));assert.equal(s.trio.locked,0);
    assert.equal(actTrio(s,1,'kissing'),s);
    assert.equal(actTrio(s,0,'kissing',fixed(baseRate)).trio.locked,null);
    s=actTrio(s,0,'kissing',fixed(baseRate-.001));assert.equal(s.trio.locked,'both');
    assert.equal(endTrio(s,fixed(.75)).dayOffset,1);
  });
  test(difficulty+' automatic finale uses the configured probability exactly once',()=>{
    let s=fixture(difficulty);
    for(const p of s.trio.partners) p.actions=p.actions.filter(a=>a.actionId!=='vaginal_raw');
    s=actTrio(s,'both','kissing',fixed(.9));s=actTrio(s,0,'vaginal_condom',fixed(.9));
    assert.equal(actTrio(s,1,'kissing',fixed(finale)).trio.rounds.length,3);
    const done=actTrio(JSON.parse(JSON.stringify(s)),1,'kissing',fixed(finale-.001));
    assert.deepEqual(done.trio.rounds.map(r=>r.feedback.roundNumber),[1,2,3,4]);
    assert.equal(done.trio.rounds[3].feedback.forcedExtraRound,true);
    assert.deepEqual(JSON.parse(JSON.stringify(done.trio.rounds)).map(r=>r.feedback.scoreEarned),done.trio.rounds.map(r=>r.score));
    assert.equal(done.trio.rounds.length,4);assert.equal(done.trio.rounds[3].contacts.length,2);
    assert.equal(done.trio.rounds[3].contacts.every(c=>c.protection==='raw'),true);
    assert.equal(actTrio(done,0,'kissing'),done);assert.equal(endTrio(done,fixed(.7)).dayOffset,1);
  });
}
test('group bonus uses one shared payout, and both actual exposures retain their sources',()=>{
  let s=fixture();s.urge=85;
  s.trio.partners[0].diseases=['SYPHILIS'];
  const a=actTrio(s,0,'vaginal_raw',fixed(0)),b=actTrio(s,1,'vaginal_raw',fixed(0));
  const group=actTrio(s,'both','vaginal_raw',fixed(0));
  assert(group.score>Math.round((a.score+b.score)/2));assert(group.score<a.score+b.score);
  assert(group.urge<Math.round((a.urge+b.urge)/2));assert.equal(group.dayOffset,0);
  assert.deepEqual(group.activeInfections.map(i=>i.sourcePartnerId),s.trio.partners.map(p=>p.id));
  assert.equal(group.history.reduce((sum,e)=>sum+e.scoreEarned,0),group.score-s.score);
});
test('a barrier-only agreement excludes the automatic unprotected finale',()=>{
  let s=fixture();
  s.trio.partners[1].clues=[{id:'boundary',constraint:'condom_only'}];
  s=actTrio(s,'both','vaginal_condom',fixed(.9));s=actTrio(s,0,'vaginal_condom',fixed(.9));
  s=actTrio(s,1,'vaginal_condom',fixed(0));
  assert.equal(s.trio.rounds.length,3);assert(s.trio.done);
});
test('ending the last group date settles day 28 once',()=>{
  let s={...fixture(),dayOffset:27};
  s=actTrio(s,0,'vaginal_condom',fixed(.8));const finished=endTrio(s,fixed(.8));
  assert(finished.ending);assert.equal(finished.dayOffset,28);assert.equal(endTrio(finished),finished);
});
test('encore and interception only change action availability, keeping the viewed guest',()=>{
  let state=focusPartner(fixture(),1);
  const viewed=state.currentPartner.id;
  state.trio.partners[0].specialType='sex_addict';
  state=actTrio(state,0,'vaginal_raw',fixed(.01));
  assert.equal(state.trio.locked,0);
  assert.equal(state.currentPartner.id,viewed);
  state=focusPartner(state,0);
  state=actTrio(state,0,'kissing',fixed(.01));
  assert.equal(state.trio.locked,'both');
  assert.equal(state.currentPartner.id,state.trio.partners[0].id);
});
for(const id of ['vaginal_condom','vaginal_raw','anal_condom','anal_raw']){
  test(id+' is a distinct group scene with matching protection, route and bonuses',()=>{
    const s=fixture();s.urge=95;
    for(const p of s.trio.partners) p.actions=[{actionId:id,disabled:false}];
    assert(jointOptions(s.trio,s).some(o=>o.id===id));
    const group=actTrio(s,'both',id,fixed(.95));
    const solo=actTrio(s,0,id,fixed(.95));
    const round=group.trio.rounds[0];
    assert.deepEqual(round.contacts.map(c=>c.actionId),[id,id]);
    assert(round.contacts.every(c=>c.protection===(id.endsWith('raw')?'raw':'barrier')));
    assert.match(round.feedback.message.zh,id.startsWith('anal')?/肛交/:/阴道交/);
    assert(group.score>solo.score);assert(group.urge<solo.urge);
    const repeated=actTrio(actTrio(group,'both',id,fixed(.95)),'both',id,fixed(.95));
    for(const locale of ['zh','en']){
      assert.equal(new Set(repeated.trio.rounds.map(r=>r.feedback.message[locale])).size,3);
    }
    s.trio.partners[1].actions[0].disabled=true;
    assert(!jointOptions(s.trio,s).some(o=>o.id===id));
    assert.equal(actTrio(s,'both',id),s);
  });
}

test('a missed compatibility roll does not consume the guarantee',()=>{
  const s=fixture();
  const history=s.trio.partners.map(partner=>({partner,type:'encounter',dayOffset:2}));
  const run={...s,trio:null,history,dayOffset:12,trioOffered:false};
  const rolls=[.1,.1];
  const offer=offerInvitations(run,{...run,dateCount:0},false,()=>rolls.shift()??.99);
  assert(offer.invitations.every(o=>o.familiar));assert(!offer.compatible);assert(!offer.trioOffered);
  const picked=acceptInvitation(offer,offer.invitations[0].partner.personaId);
  const due={...picked,dayOffset:20,dateCount:picked.dateCount+1};
  assert.equal(offerInvitations({...due,pendingEvent:{}},picked,false,fixed(.99)).trioOffered,false);
  assert(offerInvitations({...due,dayOffset:21},picked,false,fixed(.99)).compatible);
});
test('last night fills missing places without marking strangers as familiar',()=>{
  const s=fixture();
  for(const count of [0,1]){
    const history=s.trio.partners.slice(0,count).map(partner=>({partner,type:'encounter',dayOffset:2}));
    const late={...s,trio:null,trioOffered:false,dayOffset:27,history};
    const offer=offerInvitations(late,{...late,dateCount:0},false,fixed(.99));
    assert(offer.compatible);
    assert.equal(offer.invitations.filter(o=>o.familiar).length,count);
    assert.equal(new Set(acceptInvitation(offer,'both').trio.partners.map(p=>p.personaId)).size,2);
  }
});

test('first night uses the normal invitation roll and retains the chosen opening',()=>{
  for(const difficulty of ['casual','standard','hardcore','endless']){
    const config={difficulty,partnerPref:'female',playerGender:'male',startDateISO:'2026-12-11'};
    const initial=start(config,fixed(.54));
    const solo=offerInvitations(initial,null,true,fixed(.2));
    assert.equal(solo,initial);
    assert.equal(offerInvitations(solo,initial,false,fixed(0)),solo);
    const pair=offerInvitations(initial,null,true,fixed(.199));
    assert.equal(pair.invitations.length,2);
    assert.equal(pair.compatible,false);
    assert.equal(offerInvitations(pair,null,true,fixed(.99)),pair);
    assert.equal(acceptInvitation(pair,pair.invitations[0].partner.personaId).dateCount,initial.dateCount);
  }
});

test('ordinary invitations use the current night and cap at 50% in endless mode',()=>{
  const initial=start({difficulty:'standard',partnerPref:'female',playerGender:'male',startDateISO:'2026-12-11'},fixed(.54));
  for(const [night,rate] of [[7,.2],[8,.3],[14,.3],[15,.4],[21,.4],[22,.5],[28,.5],[29,.5],[64,.5]]){
    const config=night>28?{...initial.config,difficulty:'endless'}:initial.config;
    const run={...initial,config,dayOffset:night-1,dateCount:2,trioOffered:true};
    assert.equal(offerInvitations(run,initial,false,fixed(rate)),run);
    assert.equal(offerInvitations(run,initial,false,fixed(rate-.001)).invitations.length,2);
  }
});

import {trioActions,trioStory,trioFinales} from '../assets/trio-actions.js';
const guests=[{zh:'阿禾',en:'He'},{zh:'小满',en:'Man'}];
test('all group choices have three distinct bilingual scenes and count only matching group rounds',()=>{
  assert.equal(trioActions.length,14);
  assert.equal(new Set(trioActions.map(o=>o.name.zh)).size,14);
  for(const option of trioActions){
    const rounds=[{target:0,choice:option.id},{target:'both',choice:'other'}];
    const variants=Array.from({length:3},()=>{
      const scene=trioStory(option,guests,rounds);
      rounds.push({target:'both',choice:option.id});
      return scene;
    });
    assert.deepEqual(variants[0],option.story(...guests));
    for(const lang of ['zh','en']){
      assert.equal(new Set(variants.map(v=>v[lang])).size,3);
      for(const v of variants){
        assert.ok(v[lang]?.length>30);
        assert.doesNotMatch(v[lang],/undefined|\{[ab]\}/);
      }
    }
  }
});
test('personality introductions play once and the lead remains stable across repeats',()=>{
  const keys=['chill','guarded','proud','reckless','transactional','naive','unfathomable','synthetic'];
  const option=trioActions[0],single=[{target:0,choice:option.id}],shared=[{target:'both',choice:option.id}];
  const scenes=keys.flatMap(a=>keys.map(b=>{
    const partners=[{personality:a},{personality:b}];
    const repeat=trioStory(option,guests,shared,partners);
    assert(!repeat.zh.includes('\n'));
    assert(!repeat.en.includes('\n'));
    return trioStory(option,guests,single,partners);
  }));
  for(const lang of ['zh','en']) assert.equal(new Set(scenes.map(s=>s[lang])).size,64);
  const pair=[{personality:'guarded'},{personality:'reckless'}];
  assert.deepEqual(trioStory(option,guests,shared,pair),option.story(guests[1],guests[0],1));
  assert.equal(trioStory(option,guests,[],pair).zh.split('\n')[1],option.story(guests[1],guests[0]).zh);
  const state=fixture();
  assert.match(actTrio(state,'both','kissing',fixed(.95)).trio.rounds[0].feedback.message.zh,/就我一个人紧张吗/);
});
test('each finale identifies both guests and the protection outcome',()=>{
  assert.equal(trioFinales.length,3);
  for(const render of trioFinales){
    const scene=render(guests);
    assert.match(scene.zh,/无防护|没有使用防护/);
    assert.match(scene.en,/unprotected/);
    for(const guest of guests) for(const lang of ['zh','en']) assert.ok(scene[lang].includes(guest[lang]));
  }
});

test('joint menu is capped, varied by tier, stable on reload and enforced at resolution',()=>{
  const s=fixture();
  const ids=state=>jointOptions(state.trio,state).map(o=>o.id);
  const menu=ids(s);
  assert.equal(menu.length,6);
  assert.equal(new Set(menu.map(id=>actions[id].riskTier)).size,4);
  assert.deepEqual(ids(focusPartner(s,1)),menu);
  assert.deepEqual(ids(JSON.parse(JSON.stringify(s))),menu);
  const hidden=trioActions.find(o=>!menu.includes(o.id)&&actions[o.id].allowedPairings.includes('M_F'));
  assert.equal(actTrio(s,'both',hidden.id),s);
  const next=actTrio(s,'both','kissing',fixed(.95));
  assert(ids(next).includes('kissing'));
  assert.equal(ids(next).length,6);
  assert.notDeepEqual(ids(next),menu);
  for(const p of s.trio.partners) p.toolLockedOut=true;
  assert.deepEqual(ids(s),['kissing','vaginal_condom','vaginal_raw']);
});

test('joint anxiety increases the normal gain after calm and matches preview, feedback and cap',()=>{
  for(const id of ['kissing','vaginal_condom','vaginal_raw']){
    for(const calm of [0,2]){
      const s={...fixture(),calmCarryOverNights:calm,anxiety:0};
      const solo=actTrio(s,0,id,fixed(.95));
      const gain=Math.max(solo.anxiety+1,Math.round(solo.anxiety*1.25));
      for(const anxiety of [0,99]){
        const state={...s,anxiety};
        const card=trioCardPreview(state,[id,id]);
        const group=actTrio(state,'both',id,fixed(.95));
        assert.equal(card.anxiety,Math.min(gain,100-anxiety));
        assert.equal(group.anxiety,anxiety+card.anxiety);
        assert.equal(group.trio.rounds[0].feedback.anxietyDelta,card.anxiety);
        assert(group.maxAnxiety>=group.anxiety);
      }
    }
  }
});

test('trio impatience counts only this night, survives a reload and ends with the date',()=>{
  let s={...fixture(),consecutiveMinimalCount:2};
  s=actTrio(s,'both','kissing',fixed(.9));
  assert.equal(s.consecutiveMinimalCount,1);
  assert(!s.trio.done);
  s=actTrio(JSON.parse(JSON.stringify(s)),0,'kissing',fixed(.9));
  assert.equal(s.consecutiveMinimalCount,2);
  assert(!s.trio.done);
  assert.equal(endTrio(s,fixed(.9)).consecutiveMinimalCount,0);
  assert(actTrio(s,1,'kissing',fixed(.9)).trio.rounds[2].interrupted);
  assert(!actTrio(s,1,'vaginal_condom',fixed(.9)).trio.rounds[2].interrupted);
});

import {trioTransition} from '../assets/trio-actions.js';
test('transitions identify the initiating guest, not the viewed guest, and survive JSON saves',()=>{
  const s=fixture();
  s.trio.partners.forEach((p,i)=>p.photos=['guest'+i]);
  const one=actTrio(focusPartner(s,1),0,'vaginal_condom',fixed(.1));
  const merge=actTrio(one,0,'vaginal_condom',fixed(.1));
  const four=actTrio(merge,'both','kissing',fixed(.01));
  for(const [state,after,kind,photo] of [[one,1,'encore','guest0'],[merge,2,'merge','guest1'],[four,3,'finale','guest0']]){
    const t=state.trio.transition;
    assert.equal(t.after,after);assert.equal(t.kind,kind);
    assert.equal(t.feedback.partnerPhoto,photo);
    assert.deepEqual(JSON.parse(JSON.stringify(t)),t);
  }
  assert.equal(four.trio.rounds.length,4);
  let draws=0;
  const baseline=actTrio(one,0,'vaginal_condom',()=>{draws++;return .1});
  assert.equal(baseline.trio.locked,'both');
  let n=0;
  const swapped=actTrio(one,0,'vaginal_condom',()=>++n===draws-1?.9:.1);
  assert.equal(swapped.trio.locked,1);
  assert.equal(swapped.trio.transition.kind,'switch');
  assert.equal(swapped.trio.transition.feedback.partnerPhoto,'guest1');
  assert(!actTrio(s,0,'kissing',fixed(.9)).trio.transition);
});
test('all transition variants localize the initiator and the other guest',()=>{
  const partners=fixture().trio.partners;
  for(const kind of ['encore','switch','merge','leave','finale']){
    const messages=new Set();
    for(const roll of [.01,.21,.41,.61,.81]){
      const event=trioTransition(kind,partners,guests,1,fixed(roll));
      for(const lang of ['zh','en']){
        assert(event.message[lang].includes(guests[1][lang]));
        assert(event.message[lang].includes(guests[0][lang]));
        assert.doesNotMatch(JSON.stringify(event),/undefined|\{[ab]\}/);
      }
      messages.add(event.message.zh);
    }
    assert.equal(messages.size,4);
  }
});

import {guestNames,nickname,identityLabel} from '../assets/trio-names.js';
import {readFileSync} from 'node:fs';
test('all guests have distinct nicknames independent of order and date',()=>{
  const source=readFileSync(new URL('../assets/game-data-D5UDGbwn.js',import.meta.url),'utf8');
  const roster=[...source.matchAll(/\{id:"([^"]+)",gender:"(?:male|female)",([^{}]*?)persona:\{zh:"([^"]+)"/g)]
    .map(([,personaId,,zh])=>({personaId,persona:{zh,en:''}}));
  assert.equal(roster.length,192);
  const names=guestNames(roster);
  for(const lang of ['zh','en']) assert.equal(new Set(names.map(n=>n[lang])).size,names.length);
  assert(names.every(n=>n.zh.length<=5&&n.en.length>0));
  assert.deepEqual(guestNames(roster.reverse()).reverse(),names);
  const coaches=['m_ski_instructor','m_sailing_coach','f_swim_coach'].map(personaId=>({personaId}));
  assert.deepEqual(guestNames(coaches).map(n=>n.zh),['阿雪','阿帆','小澜']);
});

test('solo, returning guest and group labels agree without rewriting identity',()=>{
  const original=fixture().trio.partners[0];
  const restored=JSON.parse(JSON.stringify(original));
  const name=nickname(original);
  assert.deepEqual(guestNames([restored])[0],name);
  assert.deepEqual(nickname({...restored,id:'another-date'}),name);
  for(const lang of ['zh','en']){
    const label=identityLabel(restored)[lang];
    assert(label.includes(name[lang]));
    assert(label.includes(original.persona[lang]));
  }
  assert.deepEqual(restored.persona,original.persona);
  const legacy={...restored,personaId:'unknown'};
  assert.deepEqual(identityLabel(legacy),original.persona);
});

test('night summary counts contacts only once and uses net changes since accepting',()=>{
  const s=fixture();
  const first=actTrio({...s,urge:75,anxiety:15},0,'vaginal_condom',fixed(.95));
  const next=actTrio(first,0,'vaginal_condom',fixed(.95));
  const [a,b]=guestNames(next.trio.partners);
  const summary=trioSummary(next);
  assert(summary.zh.includes(a.zh));
  assert(!summary.zh.includes(b.zh));
  assert(summary.en.includes('2 rounds'));
  const group=actTrio(next,'both','kissing',fixed(.95));
  const full=trioSummary(group).zh;
  assert(full.includes(a.zh+'、'+b.zh));
  assert(full.includes('得分 +'+(group.score-s.score)));
  assert(full.includes('焦虑 +'+(group.anxiety-s.anxiety)+'%'));
  delete group.trio.startStats;
  assert.match(trioSummary(group).zh,/行动合计/);
});
test('3.0 entry and dynamically imported screens share module URLs',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/月抛模拟器 3\.0/);
  assert.match(html,/Midnight Gamble 3\.0/);
  assert(!html.includes('2.3'));
  const entry=html.match(/src="\.\/assets\/(index-[^"]+\.js\?v=3\.0)"/)[1];
  const dialog=readFileSync(new URL('../assets/FeedbackAndAutopsyModal-DJLTI2_S.js',import.meta.url),'utf8');
  assert(dialog.includes('./'+entry));
});

import {trioOdds,personalityRules} from '../assets/trio-night.js';
import {trioMilestones,trioBadges,collectStories,readStories,storyTotal} from '../assets/trio-collection.js';

test('trio badges use three distinct targets and the same two people on different nights',()=>{
  let s=fixture();
  assert.equal(trioBadges.length,5);
  s=actTrio(s,0,'vaginal_condom',fixed(.95));
  s=actTrio(s,1,'vaginal_condom',fixed(.95));
  s=actTrio(s,'both','kissing',fixed(.95));
  assert(trioMilestones(s).trio_balance);
  assert(!trioMilestones(s).trio_reunion);
  const again=fixture();
  again.dayOffset=12;
  again.history=s.history;
  again.trio.partners.reverse();
  assert(!trioMilestones(again).trio_reunion);
  const played=actTrio(again,0,'kissing',fixed(.95));
  assert(trioMilestones(played).trio_reunion);
  played.trio.partners[1]={...played.trio.partners[1],personaId:'another'};
  assert(!trioMilestones(played).trio_reunion);
});

test('archive stores the first displayed version, including transitions and automatic finale',()=>{
  assert.equal(storyTotal,65);
  let s=fixture(),archive={};
  const advance=(id,target,roll)=>{
    s=actTrio(s,target,id,fixed(roll));
    archive=collectStories(archive,s);
    s.trio.transition.visible=true;
    archive=collectStories(archive,s);
    s.trio.readRound=s.trio.transition.after;
    s.trio.transition=null;
  };
  advance('vaginal_condom',0,.1);
  advance('vaginal_condom',0,.1);
  advance('kissing','both',.01);
  const badges=trioMilestones(s);
  assert(badges.trio_intercept&&badges.trio_finale&&badges.trio_chain);
  assert.equal(Object.keys(archive).length,4);
  archive=collectStories(archive,s);
  assert.equal(Object.keys(archive).length,5);
  assert.deepEqual(archive['ending-0'].message,s.trio.rounds[3].feedback.message);
  assert.deepEqual(readStories(JSON.parse(JSON.stringify(archive))),archive);
  assert.equal(collectStories(archive,{...s,dayOffset:4}),archive);
  assert.deepEqual(readStories({'unknown':{},'merge-0':{night:1}}),{});
});

test('a guarded guest may leave without a third contact, forced merge or phantom achievement',()=>{
  let s=fixture();
  s.trio.partners[1].personality='guarded';
  s=actTrio(focusPartner(s,1),0,'vaginal_condom',fixed(.9));
  assert.equal(actTrio(s,0,'vaginal_condom',fixed(.22)).trio.locked,null);
  const left=actTrio(s,0,'vaginal_condom',fixed(.10));
  assert.equal(left.trio.transition.kind,'leave');
  assert.equal(left.trio.departed,1);
  assert.equal(left.trio.focus,0);
  assert.equal(focusPartner(left,1),left);
  assert.equal(left.trio.locked,0);
  assert.equal(jointOptions(left.trio,left).length,0);
  assert(!trioMilestones(left).trio_intercept);
  assert.equal(actTrio(left,1,'kissing'),left);
  const done=actTrio(JSON.parse(JSON.stringify(left)),0,'kissing',fixed(0));
  assert.equal(done.trio.rounds.length,3);
  assert(done.trio.done);
  assert.equal(new Set(done.history.map(h=>h.partner.personaId)).size,1);
  assert.equal(endTrio(done,fixed(.9)).dayOffset,1);
});

test('each trait affects its own decision and only encore and interception double',()=>{
  for(const [trait,row] of Object.entries(personalityRules)){
    for(const difficulty of ['casual','standard','hardcore','endless']){
      const s=fixture(difficulty);
      s.trio.partners[1].personality=trait;
      const multiplier=['hardcore','endless'].includes(difficulty)?2:1;
      const ignored=trioOdds(s,0);
      assert.equal(ignored.intercept,row.intercept*multiplier/100);
      assert.equal(ignored.leaveThreshold,(row.intercept*multiplier+row.leave)/100);
      assert.equal(ignored.merge,Math.min(row.merge,55)/100);
      assert.equal(trioOdds(s,1).encore,row.encore*multiplier/100);
      s.trio.partners[1].specialType='sex_addict';
      assert.equal(trioOdds(s,1).encore,(row.encore+10)*multiplier/100);
    }
  }
});

import {trioClosing} from '../assets/trio-actions.js';
test('only the final result shows a stable bilingual closing across reloads',()=>{
  let s=fixture();
  for(let i=0;i<2;i++) s=actTrio(s,0,'vaginal_condom',fixed(.1));
  const names=guestNames(s.trio.partners);
  assert.equal(trioClosing(s.trio,1,names),undefined);
  for(const roll of [.01,.9]){
    const t=actTrio(s,'both','kissing',fixed(roll)).trio;
    const last=roll===.01?3:2;
    assert.equal(t.rounds.length,last+1);
    for(let i=0;i<last;i++) assert.equal(trioClosing(t,i,names),undefined);
    const quote=trioClosing(t,last,names);
    assert.deepEqual(trioClosing(JSON.parse(JSON.stringify(t)),last,names),quote);
    for(const lang of ['zh','en'])for(const name of names) assert(quote[lang].includes(name[lang]));
    assert.equal(quote.zh.includes('天快亮了'),last===3);
  }
});
test('closing respects the guest who stepped in, left or stopped early',()=>{
  const names=[{zh:'小甲',en:'Alice'},{zh:'小乙',en:'Beth'}];
  const t={partners:fixture().trio.partners,done:true,rounds:[{target:0},{target:0,event:'switch'},{target:1}]};
  assert.match(trioClosing(t,2,names).zh,/看过来的小乙/);
  t.rounds[1].event='merge';t.rounds[2].target='both';
  assert.match(trioClosing(t,2,names).zh,/小乙还得/);
  t.rounds[1].event='leave';t.departed=1;t.rounds[2].target=0;
  for(const interrupted of [false,true]){
    t.rounds[2].interrupted=interrupted;
    const quote=trioClosing(t,2,names);
    assert(!quote.zh.includes('小乙')&&!quote.en.includes('Beth'));
  }
  const early={...t,departed:null,rounds:[{target:1,interrupted:true}]};
  assert.match(trioClosing(early,0,names).zh,/小乙先往后/);
});
