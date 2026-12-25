const {test}=require('node:test');
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {app}=require('./src/app');
test('reflected values are literal, rejected access finishes, and size is limited',async t=>{
    const server=app.listen(0,'127.0.0.1');await once(server,'listening');
    t.after(()=>server.close());
    const url='http://127.0.0.1:'+server.address().port;
    const r=await fetch(url+'/api/product/1/review/'+encodeURIComponent('<b>fixture</b>'));
    assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/^text\/plain/);assert.match(await r.text(),/<b>fixture<\/b>/);
    assert.equal((await fetch(url+'/api/user/2/access')).status,403);
    assert.equal((await fetch(url+'/api/product/check',{method:'DELETE'})).status,405);
    const big=await fetch(url+'/api/product',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({x:'x'.repeat(70000)})});
    assert.equal(big.status,413);assert.deepEqual(await big.json(),{msg:'Corpo muito grande'});
});
