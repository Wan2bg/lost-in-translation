const names=['Kpelle','French','Maninka','Susu','Mano','Kono','English'];
const initial=[.85,.8,.6,.5,.45,.4,.15], before=[18,15,4,3,2,2,1], after=[1,2,0,0,0,0,35];
const defaults={kr:.35,kc:.15,ku:.8,tm:.9,tc:.7,sigma:2};
function step(a,h,kr,ku,tm,dt=1/12){if(![a,h,kr,ku,tm,dt].every(Number.isFinite)||a<0||a>1||h<0||h>60||kr<0||ku<0||tm<0||tm>1||dt<0)throw Error('Invalid model input');let x=h/5,b=(kr+ku*x)/(1+x);return b===0?a:1-(kr*tm/(kr+ku*x)+(1-a-kr*tm/(kr+ku*x))*Math.exp(-b*dt));}
function trajectory(i,h=after[i],practice=0,p=defaults,scenario='none'){let a=initial[i],c=Math.min(.99,a+.1),out=[];for(let m=0;m<=360;m++){out.push({m,a,c});let extra=scenario==='early'?2:scenario==='late'&&m>=156?2:scenario==='trip'&&m===156?20:0;let u=h+practice*.5+extra,e=Math.min(60,u*2);a=step(a,u,p.kr,p.ku*(extra>0&&i!==6?p.sigma:1),p.tm);c=step(c,e,p.kc,p.ku,p.tc);}return out;}
if(typeof module!=='undefined')module.exports={step,trajectory,defaults};
