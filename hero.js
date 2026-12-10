(function(){
  var opens=document.querySelectorAll('[data-open]');
  function find(id){return document.getElementById(id);}
  Array.prototype.forEach.call(opens,function(b){
    b.addEventListener('click',function(){var d=find(b.getAttribute('data-open'));
      if(d&&typeof d.showModal==='function'){d.showModal();}});
  });
  Array.prototype.forEach.call(document.querySelectorAll('dialog'),function(d){
    Array.prototype.forEach.call(d.querySelectorAll('[data-close]'),function(c){c.addEventListener('click',function(){d.close();});});
    d.addEventListener('click',function(ev){if(ev.target===d){d.close();}});
  });
})();
