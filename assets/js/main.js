// MentorLink site behaviour
(function(){
  // mobile menu
  var toggle=document.querySelector('.menu-toggle'), menu=document.getElementById('site-menu');
  if(toggle&&menu){
    toggle.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open);
      toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')})});
  }

  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    els.forEach(function(el){io.observe(el)});
  } else { els.forEach(function(el){el.classList.add('in')}); }

  // footer year
  document.querySelectorAll('.year').forEach(function(el){el.textContent=new Date().getFullYear()});

  // enquiry forms (contact and speaking): preselect from the URL, send to Formspree
  var CONTACT=' Please email thabo@mentorlinkadvisory.com or call +260 969 880 384.';
  var q=new URLSearchParams(location.search);
  document.querySelectorAll('form.enquiry').forEach(function(form){
    var pick=q.get('service')||q.get('type')||q.get('format');
    if(pick){
      form.querySelectorAll('option[data-key]').forEach(function(o){if(o.dataset.key===pick) o.selected=true;});
      // consultation and proposal links are not enquiry types, so pass them along in the email
      if(form.elements.request&&(pick==='consultation'||pick==='proposal')) form.elements.request.value=pick;
    }
    var btn=form.querySelector('button[type="submit"]'), err=form.querySelector('.form-error'), btnLabel=btn.innerHTML;
    function showError(msg){err.textContent=msg;err.hidden=false;}
    // the browser runs its own required-field checks before this fires
    form.addEventListener('submit',function(e){
      e.preventDefault();
      err.hidden=true;
      if(form.action.indexOf('YOUR_FORM_ID')>-1){showError('Sorry, this form is not connected yet.'+CONTACT);return;}
      var data=new FormData(form);
      data.set('_subject',form.dataset.subject+': '+data.get(form.dataset.subjectField));
      btn.disabled=true;btn.textContent='Sending...';
      fetch(form.action,{method:'POST',body:data,headers:{'Accept':'application/json'}})
        .then(function(r){
          if(!r.ok) throw new Error('Form service returned '+r.status);
          form.reset();
          form.querySelector('.form-body').style.display='none';
          var ok=form.querySelector('.success');ok.style.display='block';ok.setAttribute('tabindex','-1');ok.focus();
        })
        .catch(function(){showError('Sorry, your enquiry could not be sent.'+CONTACT);})
        .then(function(){btn.disabled=false;btn.innerHTML=btnLabel;});
    });
  });
})();
