/* [TGP11] Cân Gà Pro không còn Trại Gà Pro. Tệp này gỡ bộ đệm Trại cũ ở /can-ga-pro/trai/ rồi tự huỷ.
   Chỉ xoá các mục thuộc đúng phạm vi này trong kho "trai-*" — kho đó dùng chung với Trại của Gà Nòi QT/QTC. */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  var pham = self.registration.scope;
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k.indexOf("trai-") === 0; }).map(function(k){
      return caches.open(k).then(function(c){
        return c.keys().then(function(rs){
          return Promise.all(rs.map(function(r){ return r.url.indexOf(pham) === 0 ? c.delete(r) : null; }));
        });
      });
    }));
  }).catch(function(){}).then(function(){ return self.registration.unregister(); }).catch(function(){}));
});
