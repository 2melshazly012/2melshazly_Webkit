var CACHE_NAME='the-mz-kit-v3';
self.addEventListener('install',function(event){event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',function(event){event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(event){
  var request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  var documentRequest=request.destination==='document'||/\.html?$/i.test(url.pathname)||/cache\.manifest$/i.test(url.pathname);
  event.respondWith(caches.open(CACHE_NAME).then(function(cache){
    function remember(response){if(response&&response.ok){cache.put(request,response.clone());}return response;}
    if(documentRequest){return fetch(request,{cache:'no-store'}).then(remember).catch(function(){return cache.match(request).then(function(hit){return hit||caches.match(request);});});}
    return cache.match(request).then(function(hit){if(hit)return hit;return fetch(request).then(remember);});
  }));
});
