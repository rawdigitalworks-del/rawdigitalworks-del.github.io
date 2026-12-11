'use strict';
const target=10000000, money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
const el=id=>document.getElementById(id);
async function updateCounter(){
 try {
  const response=await fetch('challenge-data.json?t='+Date.now(),{cache:'no-store'});
  if(!response.ok)throw new Error('Data unavailable');
  const data=await response.json();
  if(!Number.isSafeInteger(data.amountPaise)||data.amountPaise<0||data.source!=='owner-reported'||(data.updatedAt!==null&& !Number.isFinite(Date.parse(data.updatedAt))))throw new Error('Invalid update');
  if(data.updatedAt===null){el('collection').textContent='Not reported';el('percentage').textContent='Target: ₹1 crore';el('updated').textContent='No update published';el('progress').value=0;}
  else {const amount=data.amountPaise/100,pct=amount/target*100;el('collection').textContent=money.format(amount);el('percentage').textContent=pct.toFixed(2)+'% of target';el('progress').value=Math.min(100,pct);el('updated').textContent='Updated '+new Date(data.updatedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST';}
  el('data-status').textContent='Owner-reported · Not independently verified';el('owner-note').textContent=typeof data.note==='string'?data.note:'';
 }catch(error){el('data-status').textContent='Latest update unavailable. Any displayed figure may be out of date. Please try again later.';}
}
updateCounter();setInterval(updateCounter,15000);
let timerId;
el('start-preview').addEventListener('click',()=>{
 if(timerId)return;
 const end=Date.now()+300000;el('start-preview').disabled=true;el('start-preview').textContent='Preview running';el('session-label').textContent='Demo timer active';
 function tick(){const seconds=Math.max(0,Math.ceil((end-Date.now())/1000));el('timer').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');if(seconds===0){clearInterval(timerId);timerId=null;el('session-label').textContent='Demo session ended';el('start-preview').textContent='Restart free preview';el('start-preview').disabled=false;}}
 tick();timerId=setInterval(tick,250);
});
