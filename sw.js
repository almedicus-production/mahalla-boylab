// Lets phone browsers install the game. It stores nothing: every request goes to the network as usual, so updates arrive at once.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
