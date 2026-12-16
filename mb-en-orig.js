/* MyBonus bilingual exam display (2026-12-15):
   Non-English practice-test pages show the English original under the translated
   question/options/explanation. Two independent toggles (English / local language),
   both ON by default and remembered: bilingual, English-only, or local-only.
   English text comes from the English page of the same exam (same bank order). */
(function(){
  if(window.__mbEnOrig) return; window.__mbEnOrig=1;
  var m=location.pathname.match(/^\/(?:([a-z]{2}(?:-[a-z]+)?)\/)?practice-tests\/([a-z0-9-]+)\/?$/);
  if(!m) return;
  var lang=m[1]||'en', isEn=!m[1], slug=m[2], enBank=null, idxByKey=null;
  /* Short version for long exams (>=60 questions): 25-question quick practice,
     pass mark and timer scaled proportionally. Full length stays the default
     official-format mock; short is labelled practice only. */
  var origCFG=(typeof CFG!=='undefined')?{n:CFG.n,minutes:CFG.minutes,pass_n:CFG.pass_n,sections:CFG.sections}:null;
  var isLong=!!(origCFG&&origCFG.n>=60&&!origCFG.sections);
  var SHORT_N=25, shortMode=false;
  try{ shortMode=isLong&&localStorage.getItem('mb-exam-length')==='short'; }catch(e){}
  function applyLength(){
    if(!isLong)return;
    if(shortMode){
      CFG.n=SHORT_N;
      CFG.pass_n=Math.ceil(origCFG.pass_n*SHORT_N/origCFG.n);
      CFG.minutes=origCFG.minutes>0?Math.ceil(origCFG.minutes*SHORT_N/origCFG.n):0;
    }else{
      CFG.n=origCFG.n; CFG.pass_n=origCFG.pass_n; CFG.minutes=origCFG.minutes;
    }
    document.querySelectorAll('.mb-len-full').forEach(function(b){
      b.style.background=shortMode?'#ffffff':'#7A0013'; b.style.color=shortMode?'#7A0013':'#ffffff';
      b.setAttribute('aria-pressed',shortMode?'false':'true');
    });
    document.querySelectorAll('.mb-len-short').forEach(function(b){
      b.style.background=shortMode?'#7A0013':'#ffffff'; b.style.color=shortMode?'#ffffff':'#7A0013';
      b.setAttribute('aria-pressed',shortMode?'true':'false');
    });
    var note=document.querySelector('.mb-len-note');
    if(note)note.textContent=shortMode
      ?('Short practice: '+SHORT_N+' questions, pass '+CFG.pass_n+'/'+SHORT_N+', '+CFG.minutes+' min. Official full length is '+origCFG.n+' questions.')
      :('Full length: '+origCFG.n+' questions (official format). Short '+SHORT_N+'-question practice also available.');
  }
  var showEn=true, showLocal=true;
  try{
    showEn=localStorage.getItem('mb-en-orig-show')!=='0';
    showLocal=localStorage.getItem('mb-local-show')!=='0';
    if(!showEn&&!showLocal){showEn=true;showLocal=true;}
  }catch(e){}
  function isZh(){return typeof ZH!=='undefined'&&ZH;}
  function keyOf(q){return (isZh()?q.q_zh:q.q_en)+'\u0001'+((isZh()?q.options_zh:q.options_en)||[]).join('\u0002');}
  function parseBank(html){
    var i=html.indexOf('var BANK='); if(i<0) return null;
    var s=html.indexOf('[',i), depth=0, inStr=false, esc=false;
    for(var p=s;p<html.length;p++){var c=html[p];
      if(inStr){ if(esc)esc=false; else if(c==='\\')esc=true; else if(c==='"')inStr=false; }
      else if(c==='"')inStr=true;
      else if(c==='[')depth++;
      else if(c===']'){depth--; if(depth===0){ try{return JSON.parse(html.slice(s,p+1));}catch(e){return null;} }}
    }
    return null;
  }
  function enFor(q){
    if(!enBank||!idxByKey) return null;
    var i=idxByKey[keyOf(q)]; return (i==null)?null:enBank[i];
  }
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  function wrapLocalOpts(){
    document.querySelectorAll('#opts .opt').forEach(function(btn){
      if(btn.querySelector('.mb-local-opt'))return;
      var span=document.createElement('span'); span.className='mb-local-opt';
      while(btn.firstChild&&!(btn.firstChild.classList&&btn.firstChild.classList.contains('mb-en-opt'))){
        span.appendChild(btn.firstChild);
      }
      btn.insertBefore(span,btn.firstChild);
    });
  }
  function applyVisibility(){
    /* English pages: the 'local' text IS English — never hide it (a stored
       local-OFF preference from a foreign page blanked stem+options).
       Foreign pages: keep local visible until English original has loaded. */
    var localVisible=showLocal||isEn||!enBank;
    var qt=document.getElementById('qtext');
    if(qt)qt.style.display=localVisible?'':'none';
    document.querySelectorAll('.mb-local-opt').forEach(function(el){el.style.display=localVisible?'':'none';});
    document.querySelectorAll('#result .card').forEach(function(card){
      Array.prototype.forEach.call(card.children,function(ch){
        if(ch.classList&&ch.classList.contains('mb-en-review'))return;
        ch.style.display=localVisible?'':'none';
      });
    });
  }
  function enhanceDraw(){
    try{
      wrapLocalOpts();
      if(showEn&&typeof qs!=='undefined'&&typeof idx!=='undefined'&&qs[idx]){
        var q=qs[idx], en=enFor(q), qt=document.getElementById('qtext');
        if(en&&qt){
          var box=document.getElementById('mb-en-orig');
          if(!box){ box=document.createElement('div'); box.id='mb-en-orig';
            box.setAttribute('lang','en'); box.setAttribute('dir','ltr');
            box.style.cssText='margin:8px 0 4px;padding:10px 12px;background:#f4f6f8;border-left:4px solid #0B2A4A;border-radius:6px;color:#222;font-size:15px;line-height:1.5;text-align:left';
            qt.parentNode.insertBefore(box, qt.nextSibling); }
          box.innerHTML='<div style="font-size:12px;font-weight:700;letter-spacing:.04em;color:#0B2A4A;text-transform:uppercase">English original</div>'+esc(en.q_en);
          var localOpts=isZh()?q.options_zh:q.options_en;
          document.querySelectorAll('#opts .opt').forEach(function(btn,i){
            if(btn.querySelector('.mb-en-opt'))return;
            var origIdx=localOpts?localOpts.indexOf(q._opts[i]):-1;
            var enOpt=(origIdx>=0&&en.options_en)?en.options_en[origIdx]:null;
            if(!enOpt)return;
            var s=document.createElement('span'); s.className='mb-en-opt';
            s.setAttribute('lang','en'); s.setAttribute('dir','ltr');
            s.style.cssText='display:block;font-size:13px;font-weight:400;opacity:.75;margin-top:2px;text-align:left';
            s.textContent=enOpt; btn.appendChild(s);
          });
        }
      }
      applyVisibility();
    }catch(e){}
  }
  function enhanceReview(){
    try{
      if(showEn&&typeof qs!=='undefined'){
        document.querySelectorAll('#result .card').forEach(function(card,i){
          if(card.querySelector('.mb-en-review'))return;
          var q=qs[i], en=q&&enFor(q); if(!en)return;
          var localOpts=isZh()?q.options_zh:q.options_en;
          var html='<div class="mb-en-review" lang="en" dir="ltr" style="margin-top:10px;padding:10px 12px;background:#f4f6f8;border-left:4px solid #0B2A4A;border-radius:6px;color:#222;font-size:14px;line-height:1.5;text-align:left">'
            +'<div style="font-size:12px;font-weight:700;letter-spacing:.04em;color:#0B2A4A;text-transform:uppercase">English original</div>'
            +'<p style="margin:4px 0"><strong>'+esc(en.q_en)+'</strong></p>';
          (q._opts||[]).forEach(function(o,j){
            var origIdx=localOpts?localOpts.indexOf(o):-1;
            var enOpt=(origIdx>=0&&en.options_en)?en.options_en[origIdx]:'';
            html+='<div>'+String.fromCharCode(65+j)+'. '+esc(enOpt)+'</div>';
          });
          if(en.explain_en)html+='<p style="margin:6px 0 0">'+esc(en.explain_en)+'</p>';
          html+='</div>';
          card.insertAdjacentHTML('beforeend',html);
        });
      }
      applyVisibility();
    }catch(e){}
  }
  function refresh(){
    document.querySelectorAll('.mb-toggle-en').forEach(function(b){
      b.textContent='English: '+(showEn?'ON':'OFF');
      b.setAttribute('aria-pressed',showEn?'true':'false');
      b.style.background=showEn?'#0B2A4A':'#ffffff'; b.style.color=showEn?'#ffffff':'#0B2A4A';
    });
    document.querySelectorAll('.mb-toggle-local').forEach(function(b){
      b.textContent=lang.toUpperCase()+': '+(showLocal?'ON':'OFF');
      b.setAttribute('aria-pressed',showLocal?'true':'false');
      b.style.background=showLocal?'#146B3A':'#ffffff'; b.style.color=showLocal?'#ffffff':'#146B3A';
    });
    if(!showEn){
      var box=document.getElementById('mb-en-orig'); if(box)box.remove();
      document.querySelectorAll('.mb-en-opt,.mb-en-review').forEach(function(el){el.remove();});
    }
    var exam=document.getElementById('exam');
    if(exam&&exam.style.display!=='none')enhanceDraw();
    var res=document.getElementById('result');
    if(res&&res.style.display==='block')enhanceReview();
    applyVisibility();
  }
  function addToggles(){
    if(document.querySelector('.mb-toggle-en'))return;
    var wrapEl=document.createElement('div');
    wrapEl.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:10px 0';
    function mk(cls,border,onClick){
      var b=document.createElement('button');
      b.type='button'; b.className=cls;
      b.style.cssText='display:inline-block;padding:9px 16px;border:2px solid '+border+';border-radius:999px;font-size:14px;font-weight:700;cursor:pointer;background:#fff';
      b.addEventListener('click',onClick); return b;
    }
    if(!isEn)wrapEl.appendChild(mk('mb-toggle-en','#0B2A4A',function(){
      if(showEn&&!showLocal)return; /* keep at least one language */
      showEn=!showEn;
      try{localStorage.setItem('mb-en-orig-show',showEn?'1':'0');}catch(e){}
      refresh();
    }));
    if(!isEn)wrapEl.appendChild(mk('mb-toggle-local','#146B3A',function(){
      if(showLocal&&!showEn)return;
      showLocal=!showLocal;
      try{localStorage.setItem('mb-local-show',showLocal?'1':'0');}catch(e){}
      refresh();
    }));
    if(isLong){
      var bf=mk('mb-len-full','#7A0013',function(){shortMode=false;try{localStorage.setItem('mb-exam-length','full');}catch(e){}applyLength();});
      bf.textContent='Full ('+origCFG.n+')'; wrapEl.appendChild(bf);
      var bs=mk('mb-len-short','#7A0013',function(){shortMode=true;try{localStorage.setItem('mb-exam-length','short');}catch(e){}applyLength();});
      bs.textContent='Short ('+SHORT_N+')'; wrapEl.appendChild(bs);
    }
    var host=document.getElementById('startbox')||document.getElementById('exam');
    if(host)host.insertBefore(wrapEl,host.firstChild);
    if(isLong&&host){
      var note=document.createElement('div'); note.className='mb-len-note';
      note.style.cssText='font-size:13px;color:#444;margin:0 0 10px';
      host.insertBefore(note,wrapEl.nextSibling);
    }
    applyLength();
    refresh();
  }
  function wrap(){
    if(typeof draw==='function'&&!draw.__mbWrapped){
      var od=draw; window.draw=function(){od();enhanceDraw();}; window.draw.__mbWrapped=1;
    }
    if(typeof submit==='function'&&!submit.__mbWrapped){
      var os=submit; window.submit=function(){os();enhanceReview();}; window.submit.__mbWrapped=1;
    }
  }
  wrap(); addToggles();
  if(isEn)return;
  fetch('/practice-tests/'+slug+'/',{credentials:'same-origin'})
    .then(function(r){return r.ok?r.text():null;})
    .then(function(html){
      if(!html)return;
      enBank=parseBank(html);
      if(!enBank||typeof BANK==='undefined'||enBank.length!==BANK.length){enBank=null;return;}
      idxByKey={}; BANK.forEach(function(q,i){idxByKey[keyOf(q)]=i;});
      wrap(); refresh();
    })
    .catch(function(){});
})();
