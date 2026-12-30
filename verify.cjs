let fs=require('fs'),assert=require('assert'),elements={},ctx=new Proxy({getImageData:()=>({data:[120,150,200]}),createImageData:(a,b)=>({data:new Uint8ClampedArray(a*b*4)})},{get:(o,k)=>o[k]||(()=>{})}),document={body:{classList:{add(){},remove(){}}},getElementById:i=>elements[i]??={get valueAsNumber(){return +this.value},validity:{valid:true},getContext:()=>ctx,showModal(){},close(){},value:'全部动态',children:[]}},data,localStorage={getItem:()=>data,setItem:(k,v)=>data=v},confirm=()=>true,alert=()=>{throw Error('load')}
eval(fs.readFileSync('AI-World-War-v0.4.html','utf8').split('<script>')[1].split('</script>')[0]+ `
;(async()=>{
assert.equal(w,null);assert.equal(data,undefined)
let p=owners.slice();preview();assert.deepEqual(p,owners);$('seed').value=34567;preview();assert.notDeepEqual(p,owners)
for(let n of [2,5,7,50]){
lobby();$('n').value=n;form();$('first').value=456;$('name').value='新宇宙';$('seed').value=67890;$('commerce').checked=false;$('risk').selectedIndex=0;createWorld();assert.equal(w.a.length,n);assert.equal(w.t,0);assert.equal(w.first,456);assert.equal(w.log.length,1);assert(w.a.every(c=>c.gold===100));assert.equal(new Set(owners).size,n+1)
for(let i=0;i<20;i++)step()
assert(!w.log.some(e=>e[1]==='外交往来'||e[2].includes('旱灾')));assert(valid(JSON.parse(data)));assert.equal(w.t,20)
let backup=data;step();$('file').files=[{size:backup.length,text:async()=>backup}];await $('file').onchange();assert.equal(w.t,20)
console.log(n,'ok')
}
$('speed').value=250;start();await new Promise(r=>setTimeout(r,650));pause();assert(w.t>20)
$('event').onclick();$('desc').value='旱灾';$('attr').selectedIndex=4;$('who').selectedIndex=0;$('delta').value=-20;$('publish').onclick();assert(w.a.every(c=>c.v[4]<=80));console.log('event, run OK')
let example='{"action":6,"target":0}', replies=[{choices:[{message:{content:example}}]},{candidates:[{content:{parts:[{text:example}]}}]},{content:[{type:'text',text:example}]},{message:{content:example}},{output:[{content:[{type:'output_text',text:example}]}]}]
for(let k=0;k<5;k++){
let c={k,model:'demo',key:'fake-key-abc',url:'https://example.invalid/test',free:true}
configs.push(c)
assert(wire(c,'abc').body.includes('abc'))
assert.equal(decision(parseReply(k,replies[k]),0)[0],6)
}
bindings=[1,2,3,4,5]
let idx=0,turn=w.t
global.fetch=async()=>({ok:true,json:async()=>replies[idx++]})
await step();assert.equal(w.t,turn+1);assert(!data.includes('fake-key-abc'))
global.fetch=async()=>({ok:false,status:429})
let before=JSON.stringify(w);await step();assert.equal(JSON.stringify(w),before);assert($('aiStatus').textContent.includes('429'))
assert.throws(()=>decision('{"action":5,"target":1}',0))
assert.throws(()=>decision('{"action":-1}',0))
limit=calls;await step();assert.equal(JSON.stringify(w),before)
$('free').checked=false;assert.throws(()=>config())
console.log('5 protocols, key exclusion, 429, budget, invalid actions OK')
})()`)
