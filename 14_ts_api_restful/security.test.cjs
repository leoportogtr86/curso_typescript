const {test}=require('node:test');
const {once}=require('node:events');
const assert=require('node:assert/strict');
const mongoose=require('mongoose');
const {createApp}=require('./src/app');
const {MovieModel}=require('./src/models/Movie');
const fixture={title:'Synthetic fixture',rating:8,description:'fixture description',director:'fixture director',poster:'https://example.com/fixture.jpg',stars:['fixture']};
async function startup(t){
 const server=createApp().listen(0,'127.0.0.1');await once(server,'listening');
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const base='http://127.0.0.1:'+server.address().port+'/api/movie';
 return (suffix='',method='GET',body)=>fetch(base+suffix,{method,headers:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
}
test('invalid ids and unknown fields are rejected before DB access',async t=>{
 const request=await startup(t);
 assert.equal((await request('/invalid')).status,422);
 assert.equal((await request('','POST',{...fixture,unexpected:'fixture'})).status,422);
 assert.equal((await request('/0123456789abcdef01234567','PATCH',{...fixture,$set:{title:'unexpected'}})).status,422);
});
test('disposable MongoDB CRUD', {skip:process.env.MONGO_TEST_DISPOSABLE!=='1'}, async t=>{
 const uri=process.env.MONGO_TEST_URI;
 assert.match(uri,/^mongodb:\/\/127\.0\.0\.1:27017\/security_fixture_/);
 await mongoose.connect(uri);
 t.after(async()=>{await mongoose.connection.dropDatabase();await mongoose.disconnect();});
 const request=await startup(t);
 const created=await request('','POST',fixture);
 assert.equal(created.status,201);const id=(await created.json())._id;
 assert.equal((await request('/'+id)).status,200);
 const updated=await request('/'+id,'PATCH',{...fixture,title:'Synthetic updated'});
 assert.equal(updated.status,200);assert.equal((await updated.json()).title,'Synthetic updated');
 assert.equal((await request('/'+id,'DELETE')).status,201);
 assert.equal((await request('/'+id)).status,404);
});
