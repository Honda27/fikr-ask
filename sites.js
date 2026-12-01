(function(){
var S=[["أولامي","النواة الرئيسية","https://awlamyhome.blogspot.com","master"],
["عوالم TV","وثائقيات وأخبار العالم","https://awalemtv.blogspot.com","tv"],
["شوف","كرتون وأنيميشن","https://shoofcartoon.blogspot.com","shoof"],
["المتجر","منتجات مختارة","https://awlamy.blogspot.com","store"],
["أولامي AI","أدوات ذكية مجانية","https://awlamyai.blogspot.com","ai"],
["أولامي بلاي","ألعاب وتطبيقات عربية","https://awlamygames.blogspot.com","play"],
["شبكة أولامي","تواصل اجتماعي","https://honda27.github.io/awlami-network/","social"],
["فكر","اسأل بالعربي","https://honda27.github.io/fikr-ask/","master"],
["أولامي ID","حساب ونقاط","https://honda27.github.io/awlami-id/","master"],
["أولامي ستوديو","إعلانات وبنرات","https://awlamyhome.blogspot.com/p/blog-page_29.html","master"]];
var root=document.getElementById("sites");if(!root||!window.__SI)return;
var ic={};window.__SI.join("").split(";").forEach(function(p){var i=p.indexOf("=");if(i>0)ic[p.slice(0,i)]="data:image/png;base64,"+p.slice(i+1)});
var h=document.createElement("h2");h.textContent="مواقعنا";root.appendChild(h);
var g=document.createElement("div");g.className="sites-grid";
S.forEach(function(s){var a=document.createElement("a");a.className="site";a.href=s[2];a.target="_blank";a.rel="noopener";
var im=document.createElement("img");im.alt="";im.width=44;im.height=44;im.src=ic[s[3]];
var t=document.createElement("span");t.className="st";var n=document.createElement("b");n.textContent=s[0];t.appendChild(n);var d=document.createElement("small");d.textContent=s[1];t.appendChild(d);
a.appendChild(im);a.appendChild(t);g.appendChild(a)});
root.appendChild(g)})();
