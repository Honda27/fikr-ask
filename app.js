(function(){
 // No keys, no server: the page asks Arabic Wikipedia's public API directly.
 var WIKI="https://ar.wikipedia.org/w/api.php";
 var DAILY=["ما هو الثقب الأسود؟","كيف بُنيت الأهرامات؟","ما تاريخ قناة السويس؟","ما سبب المد والجزر؟","كيف تتكون السحب؟","ما هي الطاقة الشمسية؟","من هو ابن الهيثم؟","ما هو الذكاء الاصطناعي؟","ما هي المجموعة الشمسية؟","ما هو نهر النيل؟","كيف يعمل الإنترنت؟","ما هي الجاذبية؟","من هو نجيب محفوظ؟","ما هو الذهب؟"];
 var LIMIT=20; // new questions per visitor per day (browser-side)
 var STOP="ما ماذا من متي كيف لماذا اين هل هو هي هم هذا هذه ذلك الي علي عن في مع كان كانت يكون تكون الذي التي ثم او و ان اذا بين حول قبل بعد كم اي".split(" ");
 var $=function(i){return document.getElementById(i)},out=$("out");
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 function nz(s){return s.normalize("NFKC").replace(/[\u064B-\u065F\u0640]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase()}
 function stem(w){w=w.replace(/^(وال|بال|لل|كال|فال|ال|و)(?=.{3,})/,"");if(w.length>4)w=w.replace(/(ها|ون|ين|ات|ان|ت|ه)$/,"");return w}
 function kw(q){return nz(q).replace(/[^\u0621-\u064Aa-z0-9\s]/g," ").split(/\s+/).filter(function(w){return w.length>1&&STOP.indexOf(w)<0}).map(stem)}
 function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
 function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
 function day(){return new Date().toISOString().slice(0,10)}
 function wiki(params){var u=WIKI+"?origin=*&format=json&formatversion=2&"+Object.keys(params).map(function(k){return k+"="+encodeURIComponent(params[k])}).join("&");return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
 function search(s){return wiki({action:"query",generator:"search",gsrsearch:s,gsrlimit:5,gsrnamespace:0,prop:"extracts|info",exintro:1,explaintext:1,exchars:1500,exlimit:5,inprop:"url"}).then(function(d){return ((d.query&&d.query.pages)||[]).sort(function(a,b){return a.index-b.index})})}
 function has(txt,k){var n=nz(txt);return n.split(/[^\u0621-\u064Aa-z0-9]+/).some(function(w){return stem(w)===k})}
 var LIVE=/(اليوم|الان|حاليا|اخر اخبار|الاخبار|سعر|اسعار|الطقس|نتيجه مباراه|مباراه)/;
 function full(id){return wiki({action:"query",pageids:id,prop:"extracts",explaintext:1,exchars:9000}).then(function(d){return d.query.pages[0].extract||""}).catch(function(){return ""})}
 function sents(x){return x.replace(/\n+/g," ").replace(/==+[^=]*==+/g," ").split(/(?<=[.!؟۔])\s+/).filter(function(s){return s.length>25&&s.length<420})}
 function answer(q){
  var ks=kw(q);if(!ks.length||LIVE.test(nz(q)))return Promise.resolve({live:1});
  var need=Math.min(2,ks.length),when=/(^|\s)(متي|كم|في اي عام|متي)(\s|$)/.test(nz(q));
  return search(ks.join(" ")).then(function(p){return p.length?p:search(q)}).then(function(pages){
   pages=pages.filter(function(p){return p.extract&&!/توضيح/.test(p.title)});if(!pages.length)return null;
   var top=pages[0],titleHit=ks.filter(function(k){return has(top.title,k)}).length;
   return (titleHit?full(top.pageid):Promise.resolve("")).then(function(ft){
    var cand=[];
    function add(pg,txt,pi,isTop){sents(txt).forEach(function(s,si){
     var hit=ks.filter(function(k){return has(s,k)}).length;
     var def=isTop&&si===0&&titleHit>0;
     var min=isTop?need:ks.length;if(pi>0&&ks.length<2)return;
     if(hit<min&&!def)return;
     var sc=hit+(def?1.5:0)+(when&&/\d{3,4}/.test(s)?1:0)-pi*0.5;
     cand.push({s:s,pg:pg,sc:sc,pi:pi,si:si})})}
    add(top,ft||top.extract,0,true);
    pages.slice(1,3).forEach(function(pg,i){add(pg,pg.extract,i+1,false)});
    var per={};cand.sort(function(a,b){return b.sc-a.sc});
    var picks=cand.filter(function(c){per[c.pi]=(per[c.pi]||0)+1;return per[c.pi]<=3}).slice(0,4);
    picks.sort(function(a,b){return a.pi-b.pi||a.si-b.si});
    if(!picks.length)return null;
    var srcs=[],map={};
    picks.forEach(function(x){if(!(x.pg.pageid in map)){srcs.push({n:srcs.length+1,title:x.pg.title+" - ويكيبيديا",url:x.pg.fullurl,date:(x.pg.touched||"").slice(0,10)});map[x.pg.pageid]=srcs.length}});
    return {sentences:picks.map(function(x){return {text:x.s,sources:[map[x.pg.pageid]]}}),sources:srcs}
   })
  })
 }
 function render(a,msg){
  out.textContent="";
  if(!a){out.appendChild(el("div","card msg",msg||"لم أجد مصادر كافية للإجابة عن هذا السؤال، ولن أخمّن. جرّب صياغة أخرى."));return}
  var c=el("div","card");
  a.sentences.forEach(function(s){var p=el("p",null,s.text+" ");s.sources.forEach(function(n){var sp=el("sup");var l=el("a",null,"["+n+"]");l.href="#s"+n;sp.appendChild(l);p.appendChild(sp)});c.appendChild(p)});
  c.appendChild(el("h2",null,"المصادر"));
  var ol=el("ol");a.sources.forEach(function(s){var li=el("li");li.id="s"+s.n;var l=el("a",null,s.title);l.href=/^https:\/\/ar\.wikipedia\.org\//.test(s.url)?s.url:"#";l.target="_blank";l.rel="noopener";li.appendChild(l);li.appendChild(el("small",null,s.date?"آخر تعديل "+s.date:"التاريخ غير متاح"));ol.appendChild(li)});
  c.appendChild(ol);out.appendChild(c)
 }
 function run(q){
  q=(q||"").trim();if(q.length<3||q.length>200)return;$("q").value=q;
  var cache=load("ask_cache",{}),key=nz(q).replace(/[؟?]+$/,"").trim();
  try{history.replaceState(null,"","?q="+encodeURIComponent(q))}catch(e){}
  if(cache[key]&&cache[key].t===day()){render(cache[key].a);remember(q);return}
  var u=load("ask_use",{d:day(),n:0});if(u.d!==day())u={d:day(),n:0};
  if(u.n>=LIMIT){render(null,"وصلت للحد اليومي من الأسئلة. عُد غدًا.");return}
  $("go").disabled=true;out.textContent="";out.appendChild(el("div","card msg","جارٍ البحث في المصادر…"));
  answer(q).then(function(a){if(a&&a.live){render(null,"لا أغطي الأخبار والأسعار اللحظية، لأن المصدر موسوعة لا تتحدث لحظيًا. اسأل عن معلومة عامة.");return}u.n++;save("ask_use",u);if(a){cache[key]={t:day(),a:a};save("ask_cache",cache);remember(q)}render(a)})
   .catch(function(){render(null,"تعذّر الاتصال بالمصدر. حاول لاحقًا.")}).then(function(){$("go").disabled=false})
 }
 function remember(q){var r=load("ask_recent",[]).filter(function(x){return x!==q});r.unshift(q);save("ask_recent",r.slice(0,10));paint()}
 function paint(){var rc=$("recent");if(!rc)return;var l=load("ask_recent",[]);var box=rc.querySelector(".chips");box.textContent="";if(!l.length)return;l.forEach(function(x){var b=el("button","chip",x);b.type="button";b.onclick=function(){run(x)};box.appendChild(b)});rc.hidden=false}
 $("f").addEventListener("submit",function(e){e.preventDefault();run($("q").value)});
 var d=$("daily");if(d){var dq=DAILY[Math.floor(Date.now()/864e5)%DAILY.length];var b=d.querySelector("button");b.textContent=dq;b.onclick=function(){run(dq)};d.hidden=false}
 paint();
 var m=location.search.match(/[?&]q=([^&]+)/);if(m){try{run(decodeURIComponent(m[1]))}catch(e){}}
 window.__askAnswer=answer;
})();
