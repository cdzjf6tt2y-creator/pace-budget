// Only the assets of this installation are cached. Financial data never enters this cache.
const root = self.registration.scope;
const prefix = "pace-ui:"+root+"@";
const name = prefix+"889bba770a84cb37";
const files = ["index.html","pace.css","pace.js","inter.woff2","alpine.png","night.png","pace-180.png","pace-192.png","pace-512.png","manifest.webmanifest","favicon.svg"];
const checksums = {"index.html":"sha384-38pGk4rguScjDJgKNiW9X274hAeP0JgiUMVVAaBbL/HsCmEPyu+IBDXTbhAHXDB5","pace.css":"sha384-/T/rBD6iE6UK0G7fa+0yAohI9FYDa/2WU52zw3n8bE92kj9UgT7U1JWtGYmnrVWb","pace.js":"sha384-SglBPaU/6sRrnraxsXtU6lziCdFxomfqpsLbIyTEkQz9nTi10BfhXXf/FPT+E40r","inter.woff2":"sha384-VjdtqtXFNhwt2uFBZtfY9nZ9iFngV9b1RRtEn7FULMZ48lSpoOqr4JrGnNeBoS+D","alpine.png":"sha384-MLCptVAI9ivv0fKuh7/1PsGjaMcZB4g2L5lWzNdM86d9/yZsJZ65m/YZBsjVM+tk","night.png":"sha384-0Kllt3pY6wXMnoGnvirevv7HjbxDIGZIurXva/AB+SWSL2anarVh4+dw6m7o5FkF","pace-180.png":"sha384-9FhRi7rYqGlrvpiD9fx8n5h3SmLWLCdD/CojA3ioojWMBpqL/JD/Ms64x4QRfe/p","pace-192.png":"sha384-4IpSpVnP0mR7ZSqbPbcpvcd8BPd3xc/LEFHjrgp8amyJo3DXDLdbXfDxOktpHiEa","pace-512.png":"sha384-UKmu73Zm9mSfNFLRUJAQSwFdJFwkt62MfRv3i/I55z0d+dhmIH/+CGOpoUm9mpvB","manifest.webmanifest":"sha384-c0yG4BmuV7VVSzL7T7eXoTOy+OQ7sS1IGJtVVIZoAJSo/eqmS/svhfz6+cEamiz7","favicon.svg":"sha384-BJuxLKHvSh2IW1GrqrtJHooCVD4hWGNiYguwhggObC+3PBALDKoRZdFnhiSSDbGg"};
const urls = files.map(path=>new URL(path,root).href);
self.addEventListener("install",e=>e.waitUntil((async()=>{
  const cache = await caches.open(name);
  await cache.addAll(urls.map((url,index)=>new Request(url,{integrity:checksums[files[index]],cache:"reload",credentials:"omit",redirect:"error"})));
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for (const key of await caches.keys()) if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const url=r.url===root?urls[0]:r.url;
  if(!urls.includes(url))return;
  e.respondWith((async()=>{
    const cache=await caches.open(name);
    return await cache.match(url)||fetch(url,{integrity:checksums[files[urls.indexOf(url)]],credentials:"omit",redirect:"error"});
  })());
});
