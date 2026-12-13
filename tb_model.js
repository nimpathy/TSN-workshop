'use strict';
// Compartments U (uninfected), L (latent), I (active TB), R (recovered), J (cumulative incident TB).
// All rates per year. The death arrows in the supplied diagram are mu for U,L,R and muTB for I.
// Births b(t)=mu*(U+L+R)+muTB*I, exactly balancing deaths at every instant.
window.runTBModel=function(beta,tau){
 const mu=1/70,rho=.01,gamma=1/6,muTB=1/6,sigma=.0016;
 const N=1000000, maxYears=10000, dt=.25, steps=Math.round(maxYears/dt);
 let state=[N-1,0,1,0,0];
 function derivative(v){const [U,L,I,R]=v,lambda=beta*I/N,births=mu*(U+L+R)+muTB*I,incidence=sigma*L+rho*R;
  return [births-lambda*U-mu*U,lambda*U-(sigma+mu)*L,incidence-(tau+gamma+muTB)*I,(tau+gamma)*I-(rho+mu)*R,incidence];}
 const add=(v,k,f)=>v.map((x,i)=>x+f*k[i]);
 const annual=[{year:0,incidence:0}],snapshots=[];let prevJ=0,previous=null,stable=0,equilibrium=false,end=maxYears;
 for(let j=1;j<=steps;j++){
  const k1=derivative(state),k2=derivative(add(state,k1,dt/2)),k3=derivative(add(state,k2,dt/2)),k4=derivative(add(state,k3,dt));
  state=state.map((x,i)=>x+dt*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6);
  if(j%4===0){const year=j/4;annual.push({year,incidence:Math.max(0,state[4]-prevJ)});prevJ=state[4];if(year%100===0)snapshots.push({year,state:state.slice()});
    const now=state.slice(0,4),inc=annual[annual.length-1].incidence;
    if(previous && year>=50){
      const maxChange=Math.max(...now.map((v,i)=>Math.abs(v-previous.states[i])))/N;
      const incidenceChange=Math.abs(inc-previous.incidence)/N;
      stable=(maxChange<1e-9 && incidenceChange<1e-9)?stable+1:0;
      if(stable>=30){equilibrium=true;end=year;break;}
    }
    previous={states:now,incidence:inc};}
 }
 return {annual,snapshots,N,end,equilibrium,prevalencePercent:100*state[2]/N,equilibriumIncidence:annual[annual.length-1].incidence,params:{mu,rho,gamma,muTB,sigma,beta,tau},finalState:state};
};
