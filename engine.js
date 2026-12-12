/* Pure sorting rules, shared by the browser and Node tests. */
(function(root){
"use strict";
const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const sorted=a=>a.every((v,i)=>i===0||a[i-1]<=v);
function parseArray(text){
 const s=text.trim(), a=s.split(/[\s,]+/).map(Number);
 if(!s||a.length<2||a.length>12||a.some(v=>!Number.isInteger(v)||Math.abs(v)>999))throw new Error("Enter 2–12 integers between -999 and 999.");
 return a;
}
function expected(a,mode,i,j){
 const result=a.slice();let target=i;
 if(mode==="insertion"){
  const key=result[i];
  while(target>0&&result[target-1]>key){result[target]=result[target-1];target--;}
  result[target]=key;
 }else if(mode==="bubble"&&result[j]>result[j+1]){
  [result[j],result[j+1]]=[result[j+1],result[j]];
 }
 return {array:result,target};
}
function move(a,mode,from,to){
 const result=a.slice();
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=a.length||to>=a.length)throw new RangeError("Invalid move");
 if(mode==="bubble"){[result[from],result[to]]=[result[to],result[from]];}
 else{const key=result.splice(from,1)[0];result.splice(to,0,key);}
 return result;
}
function nextStep(mode,n,state){
 let {i,j,pass}=state,done=false;
 if(mode==="insertion"){i++;done=i>=n;}
 else if(mode==="bubble"){j++;if(j>=n-pass-1){pass++;j=0;}done=pass>=n-1;}
 return {i,j,pass,done};
}
const api={equal,sorted,parseArray,expected,move,nextStep};
if(typeof module==="object"&&module.exports)module.exports=api;
else root.SortingEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this);
