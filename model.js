'use strict';
window.runModel = function(beta) {
  const p=.25, gamma=.25, N=1000001, dt=.1, days=120;
  const f=v=>{const [S,Ia,Is]=v,inc=beta*S*(.25*Ia+Is)/N;return[-inc,p*inc-gamma*Ia,(1-p)*inc-gamma*Is,gamma*(Ia+Is)]};
  let v=[1000000,1,0,0], peak=0, peakDay=0;
  const series=[{day:0,v:v.slice()}];
  for(let j=1;j<=Math.round(days/dt);j++){
    const k1=f(v),k2=f(v.map((z,i)=>z+dt*k1[i]/2)),k3=f(v.map((z,i)=>z+dt*k2[i]/2)),k4=f(v.map((z,i)=>z+dt*k3[i]));
    v=v.map((z,i)=>z+dt*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6);
    if(v[2]>peak){peak=v[2];peakDay=j*dt}
    if(j%10===0)series.push({day:j*dt,v:v.slice()});
  }
  return {series,peakPercent:peak/N*100,peakDay,N,days};
};
