'use strict';
// Four-state TB model with cumulative incidence J. Rates are per year.
// Adaptive-to-parameters fixed RK4 step, chosen anew for each simulation.
window.runTBModel=function(beta,tau){
 const mu=1/70,rho=.01,gamma=1/6,muTB=1/6,sigma=.0016,N=1000000,maxYears=10000;
 if(!Number.isFinite(beta)||!Number.isFinite(tau)||beta<0||tau<0)throw Error('Invalid parameters');
 // RK4 stability margin, including the rapid transmission and treatment flows.
 const fastest=Math.max(beta,tau+gamma+muTB,sigma+mu,rho+mu,4);
 const substeps=Math.ceil(fastest/1.2),dt=1/substeps;
 let state=[N-1,0,1,0,0],prevJ=0,previous=null,stable=0,equilibrium=false,end=maxYears;
 const annual=[{year:0,incidence:0}];
 function f(v){const [U,L,I,R]=v,lambda=beta*I/N,births=mu*(U+L+R)+muTB*I,incidence=sigma*L+rho*R;
 return [births-lambda*U-mu*U,lambda*U-(sigma+mu)*L,incidence-(tau+gamma+muTB)*I,(tau+gamma)*I-(rho+mu)*R,incidence];}
 const add=(v,k,h)=>v.map((x,i)=>x+h*k[i]);
 for(let year=1;year<=maxYears;year++){
   for(let j=0;j<substeps;j++){
     const a=f(state),b=f(add(state,a,dt/2)),c=f(add(state,b,dt/2)),d=f(add(state,c,dt));
     state=state.map((x,i)=>x+dt*(a[i]+2*b[i]+2*c[i]+d[i])/6);
   }
   const inc=state[4]-prevJ;prevJ=state[4];
   if(!state.every(Number.isFinite)||!Number.isFinite(inc))throw Error('Numerical integration failed');
   annual.push({year,incidence:Math.max(0,inc)});
   const now=state.slice(0,4);
   if(previous&&year>=50){
     const change=Math.max(...now.map((v,i)=>Math.abs(v-previous.states[i])))/N;
     const incidenceChange=Math.abs(inc-previous.incidence)/N;
     stable=(change<1e-9&&incidenceChange<1e-9)?stable+1:0;
     if(stable>=30){equilibrium=true;end=year;break;}
   }
   previous={states:now,incidence:inc};
 }
 return {annual,N,end,equilibrium,prevalencePercent:100*state[2]/N,equilibriumIncidence:annual[annual.length-1].incidence,params:{mu,rho,gamma,muTB,sigma,beta,tau},finalState:state,substeps};
};
