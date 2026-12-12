const test=require("node:test");
const assert=require("node:assert/strict");
const E=require("../engine.js");
test("insertion shifts all larger predecessors",()=>assert.deepEqual(E.expected([3,5,8,2],"insertion",3,0),{array:[2,3,5,8],target:0}));
test("insertion preserves equal keys and skips an ordered key",()=>assert.deepEqual(E.expected([2,2,3],"insertion",1,0),{array:[2,2,3],target:1}));
test("bubble swaps adjacent inversions only",()=>{assert.deepEqual(E.expected([5,3,8],"bubble",1,0).array,[3,5,8]);assert.deepEqual(E.expected([3,5,8],"bubble",1,1).array,[3,5,8]);});
test("drag insertion versus bubble swap",()=>{assert.deepEqual(E.move([3,5,8,2],"insertion",3,0),[2,3,5,8]);assert.deepEqual(E.move([3,5,8,2],"bubble",3,0),[2,5,8,3]);});
test("parse custom arrays",()=>{assert.deepEqual(E.parseArray("3, -2, 0 3"),[3,-2,0,3]);for(const bad of ["","1","1,NaN","1000,2","1.2,2"])assert.throws(()=>E.parseArray(bad));});
for(const mode of ["insertion","bubble"]){
 test(mode+" completes arrays with duplicates, negatives, and reverse order",()=>{
  for(const initial of [[7,3,8,2,6,4,5],[3,2,1],[1,2],[0,-3,0,-1],[2,2,2]]){
   let arr=initial.slice(),state={i:1,j:0,pass:0,done:false},count=0;
   while(!state.done){arr=E.expected(arr,mode,state.i,state.j).array;state=E.nextStep(mode,arr.length,state);count++;assert.ok(count<=initial.length**2);}
   assert.deepEqual(arr,initial.slice().sort((a,b)=>a-b));
   assert.equal(count,mode==="insertion"?arr.length-1:arr.length*(arr.length-1)/2);
  }
 });
}
