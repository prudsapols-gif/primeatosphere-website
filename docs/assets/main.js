(function(){
  var h=document.documentElement;
  function setLang(l){h.dataset.lang=l;h.lang=l;try{localStorage.setItem('pa-lang',l)}catch(e){}}
  try{var s=localStorage.getItem('pa-lang');if(s)setLang(s)}catch(e){}
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.set)})});
  var f=document.getElementById('rfq');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var lines=[],data={};f.querySelectorAll('input,select,textarea').forEach(function(el){
      if(!el.name||el.type==='checkbox'&&el.name==='botcheck')return;
      var lab=el.closest('label');var name=lab&&lab.querySelector('span[lang="en"]')?lab.querySelector('span[lang="en"]').textContent:el.name;
      if(el.value){lines.push(name+': '+el.value);data[name]=el.value;}});
    var key=f.dataset.key,st=document.getElementById('rfq-status'),btn=f.querySelector('button[type="submit"]');
    function show(cls){st.className='rfq-status '+cls;st.hidden=false;st.querySelectorAll('[data-s]').forEach(function(x){x.hidden=x.dataset.s!==cls})}
    if(!key){location.href='mailto:'+f.dataset.mailto+'?subject='+encodeURIComponent('Website enquiry — Prime Atosphere')+'&body='+encodeURIComponent(lines.join('\n'));return;}
    if(f.querySelector('[name="botcheck"]').checked)return;
    btn.disabled=true;show('sending');
    data.access_key=key;data.subject='Website enquiry — Prime Atosphere';data.from_name='primeatosphere.com';
    if(data.Email)data.replyto=data.Email;
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json()}).then(function(j){if(j.success){show('ok');f.reset();}else show('err')})
      .catch(function(){show('err')}).then(function(){btn.disabled=false});
  });}
})();
