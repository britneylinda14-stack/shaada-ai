document.addEventListener('DOMContentLoaded',function(){
  var btn=document.querySelector('.menu-btn'),menu=document.querySelector('.nav ul');
  if(btn&&menu){
    btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')})});
  }
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

  var params=new URLSearchParams(location.search),svc=document.getElementById('service');
  if(svc&&params.get('service')){Array.prototype.forEach.call(svc.options,function(o){if(o.value===params.get('service'))svc.value=o.value})}
  document.querySelectorAll('[data-service]').forEach(function(a){
    a.addEventListener('click',function(){if(svc)svc.value=a.getAttribute('data-service')});
  });

  var form=document.getElementById('inquiry');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var status=form.querySelector('.form-status'),submit=form.querySelector('button[type=submit]');
      status.className='form-status';submit.disabled=true;submit.textContent='Sending…';
      fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)})
        .then(function(r){return r.json()})
        .then(function(d){if(d.success){location.href='/thank-you/'}else{throw new Error(d.message)}})
        .catch(function(){
          status.className='form-status err';
          status.textContent='Something went wrong. Please try again in a moment.';
          submit.disabled=false;submit.textContent='Send inquiry';
        });
    });
  }
});
