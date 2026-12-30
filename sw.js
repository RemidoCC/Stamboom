/* Laat een melding zien als de server er een stuurt. Bewaart niets en houdt geen verkeer tegen.
   Een iPhone doet dat meestal al zelf, uit dezelfde gegevens. */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil((async()=>{let d={};try{d=e.data.json()}catch{}const m=d.notification||{};
 // Eerst de melding: Safari trekt de toestemming in als die uitblijft.
 await registration.showNotification(m.title||'Er is iets ingestuurd',{body:m.body||'',tag:m.tag||'bericht',icon:'icoon/wiel-180.png',lang:'nl',data:{naar:m.navigate||registration.scope}});
 if(d.app_badge)await navigator.setAppBadge?.(d.app_badge).catch(()=>{})})()));
addEventListener('notificationclick',e=>{e.notification.close();const naar=e.notification.data?.naar||registration.scope;
 e.waitUntil((async()=>{const [c]=await clients.matchAll({type:'window',includeUncontrolled:true});if(!c)return clients.openWindow(naar);await c.focus();c.postMessage({naar:new URL(naar).hash})})())});
