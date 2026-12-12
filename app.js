"use strict";
const E=SortingEngine,$=id=>document.getElementById(id);
let original=[7,3,8,2,6,4,5],base=[],arr=[],i=1,j=0,pass=0,correct=0,wrong=0,selected=-1,done=false,steps=0,moveLog=[];
const mode=()=>$("mode").value;
function msg(text,status=""){const el=$("feedback");el.textContent=text;el.className=status;}
function reset(){
 base=original.slice();arr=base.slice();i=1;j=0;pass=0;correct=0;wrong=0;steps=0;selected=-1;done=false;moveLog=[];
 render();msg("Make your first move. If no change is needed, submit as is.");
}
function render(focusIndex){
 const board=$("board");board.replaceChildren();
 const min=Math.min(0,...arr),max=Math.max(0,...arr);
 arr.forEach((v,k)=>{
  const tile=document.createElement("button");tile.type="button";tile.className="tile";tile.dataset.index=k;
  if(done||(mode()==="insertion"&&k<i)||(mode()==="bubble"&&k>=arr.length-pass))tile.classList.add("sorted");
  if(!done&&((mode()==="insertion"&&k===i)||(mode()==="bubble"&&(k===j||k===j+1))))tile.classList.add("current");
  tile.setAttribute("aria-label","Value "+v+", index "+k);tile.setAttribute("aria-pressed",String(k===selected));tile.disabled=done;
  const bar=document.createElement("span");bar.className="bar";bar.style.height=(35+135*(v-min)/(max-min||1))+"px";bar.textContent=v;
  const index=document.createElement("span");index.className="idx";index.textContent=k;tile.append(bar,index);board.append(tile);
  tile.addEventListener("pointerdown",e=>{
   if(e.button!==0||done)return;e.preventDefault();const x=e.clientX,y=e.clientY;
   tile.setPointerCapture(e.pointerId);
   const cleanup=()=>{tile.removeEventListener("pointerup",end);tile.removeEventListener("pointercancel",cleanup);};
   const end=ev=>{cleanup();if(Math.hypot(ev.clientX-x,ev.clientY-y)>9){
    const target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".tile");
    if(target&&board.contains(target))makeMove(k,Number(target.dataset.index));else{selected=-1;render();}
   }else tap(k);};
   tile.addEventListener("pointerup",end);tile.addEventListener("pointercancel",cleanup);
  });
  tile.addEventListener("click",e=>{if(e.detail===0)tap(k,true);});
 });
 if(Number.isInteger(focusIndex))board.children[focusIndex]?.focus();
 $("correct").textContent=correct;$("wrong").textContent=wrong;
 const total=mode()==="insertion"?arr.length-1:arr.length*(arr.length-1)/2;
 $("progress").textContent=(done?100:mode()==="free"?0:Math.round(steps/total*100))+"%";
 $("task").textContent=done?"Completed — array sorted!":mode()==="insertion"?"Pass "+i+": Insert "+base[i]+" into the sorted left portion.":mode()==="bubble"?"Pass "+(pass+1)+": Compare "+base[j]+" and "+base[j+1]+".":"Arrange all values in ascending order.";
 for(const id of ["check","undo","hint"])$(id).disabled=done;
}
function tap(k,keyboard=false){
 if(done)return;
 if(selected<0){selected=k;render(keyboard?k:undefined);}
 else if(selected===k){selected=-1;render(keyboard?k:undefined);}
 else makeMove(selected,k,keyboard);
}
function makeMove(from,to,keyboard=false){
 if(done)return;
 if(from!==to){arr=E.move(arr,mode(),from,to);moveLog.push({from,to});}
 selected=-1;render(keyboard?to:undefined);msg("Move recorded. Check your answer when ready.");
}
$("check").onclick=()=>{
 if(done)return;
 if(mode()==="free"){
  if(E.sorted(arr)){done=true;correct++;msg("Correct! Your entire array is in ascending order.","good");}
  else{wrong++;const k=arr.findIndex((v,k)=>k>0&&arr[k-1]>v);msg("Not sorted yet: "+arr[k-1]+" is greater than "+arr[k]+".","bad");}
  render();return;
 }
 const e=E.expected(base,mode(),i,j);
 // Validate both the resulting array and the actual gesture, not just equivalent permutations.
 const needsMove=mode()==="insertion"?e.target!==i:base[j]>base[j+1];
 const m=moveLog[0];
 const validGesture=!needsMove?moveLog.length===0:moveLog.length===1&&(mode()==="insertion"?m.from===i&&m.to===e.target:(m.from===j&&m.to===j+1)||(m.from===j+1&&m.to===j));
 if(!E.equal(arr,e.array)||!validGesture){
  wrong++;render();msg(mode()==="insertion"?"Incorrect insertion. Move only the current key to its correct position, or leave it if already ordered. Undo and try again.":"Incorrect comparison. Swap only the highlighted adjacent pair if the left value is greater. Undo and try again.","bad");return;
 }
 correct++;steps++;base=arr.slice();selected=-1;moveLog=[];
 ({i,j,pass,done}=E.nextStep(mode(),arr.length,{i,j,pass}));
 render();msg(done?"Well done! Sorted correctly in "+correct+" steps with "+wrong+" mistakes.":"Correct! Continue to the next step.","good");
};
$("undo").onclick=()=>{arr=base.slice();selected=-1;moveLog=[];render();msg("Restored the beginning of this step.");};
$("hint").onclick=()=>{
 if(mode()==="insertion"){const e=E.expected(base,mode(),i,j);msg(e.target===i?base[i]+" is already in the right position. Submit without moving it.":"Move "+base[i]+" from index "+i+" to index "+e.target+". Larger elements shift right.");}
 else if(mode()==="bubble")msg(base[j]>base[j+1]?"Swap "+base[j]+" and "+base[j+1]+".":"The pair is already ordered. Submit without swapping.");
 else msg("Find the smallest remaining value and move it toward the left.");
};
$("custom").addEventListener("submit",e=>{e.preventDefault();try{original=E.parseArray($("numbers").value);reset();}catch(err){msg(err.message,"bad");}});
$("shuffle").onclick=()=>{
 original=original.slice();
 for(let k=original.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[original[k],original[r]]=[original[r],original[k]];}
 $("numbers").value=original.join(", ");reset();
};
$("reset").onclick=reset;$("mode").onchange=reset;reset();
