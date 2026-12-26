// Only the assets of this installation are cached. Financial data never enters this cache.
const root = self.registration.scope;
const prefix = "pace-ui:"+root+"@";
const name = prefix+"f21f9a5fd563c06d";
const files = ["index.html","pace.css","pace.js","inter.woff2","alpine.png","night.png","pace-180.png","pace-192.png","pace-512.png","manifest.webmanifest","favicon.svg","coast.webp","aurora.webp","harbour.webp","dunes.webp","apple-touch-icon.png"];
const checksums = {"index.html":"sha384-KvDmrUXyR98PgV3/IU+vNYIMKH3+DtrKAy9H9T6Iu+R9k3YZPcgvpXx56fG2z3uN","pace.css":"sha384-VwmUOSeJdpuM10Wn+2tnJBaR7imzRCz6qYLpm8vvPAM+N2Sz5XoxzB3oNMGDMBNU","pace.js":"sha384-lv+Bh4hSg8SSnwy5eK7Psv6r9hEnNFwTwwm4+ydVvgkVBEkQwlPTSN18D6qg/FGf","inter.woff2":"sha384-VjdtqtXFNhwt2uFBZtfY9nZ9iFngV9b1RRtEn7FULMZ48lSpoOqr4JrGnNeBoS+D","alpine.png":"sha384-MLCptVAI9ivv0fKuh7/1PsGjaMcZB4g2L5lWzNdM86d9/yZsJZ65m/YZBsjVM+tk","night.png":"sha384-0Kllt3pY6wXMnoGnvirevv7HjbxDIGZIurXva/AB+SWSL2anarVh4+dw6m7o5FkF","pace-180.png":"sha384-H3NS85T0TUSrACq22Uuj2Z0pT/A5IoBbkoVjHA5y/McmZRWCAhoICkkJZhSzYGje","pace-192.png":"sha384-n2aCyYSMbaWiZL25Ci+0fsWZNNSwmFyb6A+Hcsiq7t5jdUa5P2BVzdtxIcCIcj+K","pace-512.png":"sha384-DCZ2SzF9RgfIyLkW0boXREyUD+MGtpD19/0BSCcatNJVeyvq5mXasZvw/+2zzNFa","manifest.webmanifest":"sha384-GVl/weigkm1/MjqU2Ig/ZMqGriL3SPwJntcDNhh7MNlbEOOFd7QFz+uq5q5Bjfz8","favicon.svg":"sha384-BJuxLKHvSh2IW1GrqrtJHooCVD4hWGNiYguwhggObC+3PBALDKoRZdFnhiSSDbGg","coast.webp":"sha384-1U7WiXePtdY8Sy0CcuMqcqtRFDrDQFgk7SUkFcjMAAjSbaXTEI68UESrSx21ZVu8","aurora.webp":"sha384-QR0Ns13SLiMQo4IDeUBqc7Y/l1bYu874FP4h1HKeX7xqMzCzha1v1aoGl61SpXxE","harbour.webp":"sha384-rGzNPbYfo09eBJpMMCUGiyR5a9YcqoZ1QGu2jl5wDmEldhTzKkq3iXs7Y/VIr4pW","dunes.webp":"sha384-IGDYQAAVGp3OZ+14uWOHdURVZdDmgG0Xc/NRhuj6weBn2/tirSc1GrJlSAnJ/IsU","apple-touch-icon.png":"sha384-H3NS85T0TUSrACq22Uuj2Z0pT/A5IoBbkoVjHA5y/McmZRWCAhoICkkJZhSzYGje"};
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
