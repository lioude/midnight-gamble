import {trioActions,trioFinales,transitionGroups} from './trio-actions.js?v=3.0';
import {guestNames} from './trio-names.js?v=3.0';

const text=(zh,en)=>({zh,en});
const badge=(id,icon,zh,en,how,tip)=>({id,icon,title:text(zh,en),description:text(how,tip)});
export const trioBadges=[
  badge('trio_balance','⚖️','雨露均沾','Perfect balance','同一晚的前三轮，分别选过两人各一次和「三人一起」一次。','In the first three rounds, choose each guest once and the group once.'),
  badge('trio_intercept','🙋','偏心现场','Playing favorites','连续两轮选择同一人，引来另一位插队。','Pick the same guest twice and trigger an interruption from the other guest.'),
  badge('trio_finale','🌙','今晚不散场','One more round','触发特别第四轮。','Reach the special fourth round.'),
  badge('trio_reunion','🪩','旧识重逢','Together again','同一局内，再次与同一对角色共度三人之夜。','Start another group night with the same two guests in one run.'),
  badge('trio_chain','🎢','一波三折','What a night','同一晚接连触发续约、插队合流和特别第四轮。','Trigger an encore, a group interception and a fourth round in one night.')
];

export function trioMilestones(state){
  const t=state.trio;
  if(!t) return {};
  const targets=t.rounds.slice(0,3).map(r=>r.target);
  const events=t.rounds.map(r=>r.event);
  const pair=t.partners.map(p=>p.personaId);
  const samePair=state.history.some(h=>h.dayOffset<state.dayOffset&&h.trioPair?.length===2&&pair.every(id=>h.trioPair.includes(id)));
  const finale=t.rounds[3]?.finale===true;
  return {
    trio_balance:[0,1,'both'].every(target=>targets.includes(target))&&!t.rounds.slice(0,3).some(r=>r.interrupted),
    trio_intercept:['merge','switch'].includes(events[1]),
    trio_finale:finale,
    trio_reunion:!!t.rounds.length&&samePair,
    trio_chain:events[0]==='encore'&&events[1]==='merge'&&finale
  };
}

export const storyGroups=[
  ...transitionGroups.map(g=>({...g,category:'event'})),
  {id:'ending',title:text('特别终幕','Final scene'),count:trioFinales.length,category:'event'},
  ...trioActions.map(a=>({id:a.id,title:a.name,count:a.visitCount,category:'action'}))
];
export const storyTotal=storyGroups.reduce((sum,g)=>sum+g.count,0);
const keys=new Set(storyGroups.flatMap(g=>Array.from({length:g.count},(_,i)=>g.id+'-'+i)));
export function readStories(data){
  return Object.fromEntries(Object.entries(data??{}).filter(([id,v])=>keys.has(id)&&Number.isInteger(v?.night)&&
    ['zh','en'].every(l=>typeof v.names?.[l]==='string'&&typeof v.message?.[l]==='string')));
}

// Keep the original bilingual lines. A replay never calls the event or encounter engine.
export function collectStories(archive={},state){
  const t=state.trio;
  if(!t) return archive;
  let next=archive;
  const add=(id,message)=>{
    if(!keys.has(id)||next[id]||!message) return;
    const pair=guestNames(t.partners);
    const names=text(pair.map(n=>n.zh).join('、'),pair.map(n=>n.en).join(' & '));
    next={...next,[id]:{names,night:state.dayOffset+1,message}};
  };
  for(const [i,r] of t.rounds.entries()){
    if(i>(t.readRound??0)) break;
    add(r.storyId,r.feedback?.message);
  }
  if(t.transition?.visible) add(t.transition.feedback.storyId,t.transition.feedback.message);
  return next;
}
