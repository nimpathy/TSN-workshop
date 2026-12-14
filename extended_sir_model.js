'use strict';
window.runExtendedSIR=function(beta,mu,gammaA,gammaS,p,epsilon){
 const initialN=1000001,days=180,dt=.05;let v=[1000000,0,1,0,0,0];
 function f(x){const [S,E,Ia,Is,R]=x,N=S+E+Ia+Is+R,force=N>0?beta*(Is+.5*Ia)/N:0,inc=force*S,prog=epsilon*E;return[-inc,inc-prog,(1-p)*prog-gammaA*Ia,p*prog-(gammaS+mu)*Is,gammaA*Ia+gammaS*Is,mu*Is]}
 const add=(x,k,h)=>x.map((z,i)=>z+h*k[i]);let peak=0,peakDay=0;const series=[{t:0,v:v.slice()}];
 for(let j=1;j<=Math.round(days/dt);j++){const a=f(v),b=f(add(v,a,dt/2)),c=f(add(v,b,dt/2)),d=f(add(v,c,dt));v=v.map((z,i)=>z+dt*(a[i]+2*b[i]+2*c[i]+d[i])/6);if(v[3]>peak){peak=v[3];peakDay=j*dt}if(j%20===0)series.push({t:j*dt,v:v.slice()})}
 return {series,initialN,days,peakSymptomaticPercent:100*peak/initialN,peakDay,final:v};
};
