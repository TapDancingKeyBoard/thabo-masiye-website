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

  // enquiry form: preselect topic from ?service= or ?type=, send to Formspree
  var form=document.getElementById('enquiry');
  if(form){
    var q=new URLSearchParams(location.search), pick=q.get('service')||q.get('type'), sel=document.getElementById('topic');
    if(pick&&sel&&sel.querySelector('option[value="'+pick+'"]')) sel.value=pick;
    var btn=document.getElementById('sendBtn'), err=document.getElementById('formError'), btnLabel=btn?btn.innerHTML:'';
    function showError(msg){err.textContent=msg;err.hidden=false;}
    form.addEventListener('submit',function(e){
      e.preventDefault();
      err.hidden=true;
      if(!form.checkValidity()){form.reportValidity();return;}
      if(form.action.indexOf('YOUR_FORM_ID')>-1){showError('Sorry, our enquiry form is not connected yet. Please try again later.');return;}
      var data=new FormData(form);
      // send the readable topic name rather than its short code
      if(sel){data.set('topic',sel.options[sel.selectedIndex].text);data.set('_subject','New website enquiry: '+sel.options[sel.selectedIndex].text);}
      btn.disabled=true;btn.textContent='Sending...';
      fetch(form.action,{method:'POST',body:data,headers:{'Accept':'application/json'}})
        .then(function(r){
          if(r.ok){
            form.reset();
            document.getElementById('formBody').style.display='none';
            var ok=document.getElementById('success');ok.style.display='block';ok.setAttribute('tabindex','-1');ok.focus();
            return;
          }
          return r.json().then(function(j){
            var m=j&&j.errors?j.errors.map(function(x){return x.message}).join(' '):'';
            showError('Sorry, your enquiry could not be sent. '+(m||'Please try again in a moment.'));
          });
        })
        .catch(function(){showError('Sorry, your enquiry could not be sent. Please check your connection and try again.');})
        .then(function(){btn.disabled=false;btn.innerHTML=btnLabel;});
    });
  }
})();
