const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const src=fs.readFileSync(__dirname+"/youtube.response.js","utf8");
function test(path, bytes){
 const out=[],err=[];
 vm.runInNewContext(src,{$loon:{},$request:{url:"https://youtubei.googleapis.com/youtubei/v1/"+path,headers:{"User-Agent":"com.google.ios.youtube"}},$response:{body:Uint8Array.from(bytes),headers:{}},Uint8Array,ArrayBuffer,TextEncoder,TextDecoder,$persistentStore:{read:()=>null,write:()=>true},$done:r=>out.push(r),console:{log:m=>err.push(m)}},{timeout:1500});
 assert.equal(out.length,1);
 if(bytes[0]!==255)assert.deepEqual(err,[]);
 return out[0].body;
}
assert.deepEqual(Array.from(test("player",[58,0,162,4,0,8,42])),[8,42]);
for(const p of ["browse","player","next","search","get_watch","reel/reel_watch_sequence"]){
 assert.equal(test(p,[255]),undefined);
 assert.equal(test(p,[]),undefined);
}
