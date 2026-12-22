// Book a Session page: live calendar when a link is set, otherwise a request form
(function(){
  var section=document.getElementById('request');
  if(!section) return;

  // WhatsApp button: shown only once a number is set
  var wa=(section.getAttribute('data-whatsapp')||'').replace(/\D/g,'');
  if(wa){
    section.querySelectorAll('.whatsapp').forEach(function(a){
      a.href='https://wa.me/'+wa+'?text='+encodeURIComponent('Hello MentorLink, I would like to book a session.');
      a.hidden=false;
    });
  }

  var url=(section.getAttribute('data-booking-url')||'').trim();
  if(/^https:\/\//i.test(url)){
    var frame=document.createElement('iframe');
    frame.src=url;
    frame.title='Booking calendar';
    document.getElementById('calendarFrame').appendChild(frame);
    document.getElementById('calendarLink').href=url;
    document.getElementById('requestView').hidden=true;
    document.getElementById('requestView').style.display='none';
    document.getElementById('calendarView').hidden=false;
    return;
  }

  var form=document.getElementById('bookingForm'), topic=document.getElementById('bk-topic'),
      date1=document.getElementById('bk-date1'), date2=document.getElementById('bk-date2'),
      time2=document.getElementById('bk-time2'), btn=document.getElementById('bookingSend'),
      err=document.getElementById('bookingError'), btnLabel=btn.innerHTML;

  function pick(value){
    if([].some.call(topic.options,function(o){return o.value===value})) topic.value=value;
  }
  pick(new URLSearchParams(location.search).get('service'));
  document.querySelectorAll('[data-topic]').forEach(function(a){
    a.addEventListener('click',function(){pick(a.getAttribute('data-topic'))});
  });

  // earliest date is tomorrow, in the visitor's own calendar
  var t=new Date(); t.setDate(t.getDate()+1);
  var min=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);
  date1.min=date2.min=min;

  // an alternative needs both a date and a time of day
  function pairAlternative(){date2.required=!!time2.value;time2.required=!!date2.value;}
  date2.addEventListener('change',pairAlternative);
  time2.addEventListener('change',pairAlternative);

  function requestData(){
    var data=new FormData(form), name=topic.options[topic.selectedIndex].text;
    data.set('session',name);
    data.set('_subject','New session request: '+name);
    return data;
  }
  // every failure offers the same request as a ready-written email
  function showError(message,data){
    var lines=[];
    data.forEach(function(v,k){if(v&&k.charAt(0)!=='_') lines.push(k.replace(/_/g,' ')+': '+v)});
    var link=document.createElement('a');
    link.href='mailto:thabo@mentorlinkadvisory.com?subject='+encodeURIComponent(data.get('_subject'))+'&body='+encodeURIComponent(lines.join('\r\n'));
    link.textContent='Send this request by email instead';
    err.textContent=message+' ';
    err.appendChild(link);
    err.hidden=false;
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    err.hidden=true;
    var data=requestData();
    if(form.action.indexOf('YOUR_FORM_ID')>-1){showError('Online requests are not available yet.',data);return;}
    btn.disabled=true;btn.textContent='Sending...';
    fetch(form.action,{method:'POST',body:data,headers:{'Accept':'application/json'}})
      .then(function(r){
        if(!r.ok) throw new Error('not sent');
        document.getElementById('bookingFields').style.display='none';
        var ok=document.getElementById('bookingSuccess');ok.style.display='block';ok.focus();
      })
      .catch(function(){showError('Sorry, your request could not be sent.',data)})
      .then(function(){btn.disabled=false;btn.innerHTML=btnLabel});
  });
})();
