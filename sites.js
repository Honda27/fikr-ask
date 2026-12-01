(function(){
var S=[["أولامي","awlamyhome.blogspot.com","https://awlamyhome.blogspot.com","master"],
["شوف كرتون","shoofcartoon.blogspot.com","https://shoofcartoon.blogspot.com","shoof"],
["عوالم","awalemtv.blogspot.com","https://awalemtv.blogspot.com","tv"],
["المتجر","awlamy.blogspot.com","https://awlamy.blogspot.com","store"],
["أدوات AI","awlamyai.blogspot.com","https://awlamyai.blogspot.com","ai"],
["الألعاب","awlamygames.blogspot.com","https://awlamygames.blogspot.com","play"],
["شبكة أولامي","honda27.github.io/awlami-network","https://honda27.github.io/awlami-network/","social"],
["فكر","honda27.github.io/fikr-ask","https://honda27.github.io/fikr-ask/","master"],
["أولامي ID","honda27.github.io/awlami-id","https://honda27.github.io/awlami-id/","master"]];
var root=document.getElementById("sites");if(!root||!window.__SI)return;
var ic={};window.__SI.join("").split(";").forEach(function(p){var i=p.indexOf("=");if(i>0)ic[p.slice(0,i)]="data:image/png;base64,"+p.slice(i+1)});
var h=document.createElement("h2");h.textContent="مواقعنا";root.appendChild(h);
var g=document.createElement("div");g.className="sites-grid";
S.forEach(function(s){var a=document.createElement("a");a.className="site";a.href=s[2];a.target="_blank";a.rel="noopener";
var im=document.createElement("img");im.alt="";im.width=44;im.height=44;im.src=ic[s[3]];
var t=document.createElement("span");t.className="st";var n=document.createElement("b");n.textContent=s[0];t.appendChild(n);
a.appendChild(im);a.appendChild(t);g.appendChild(a)});
root.appendChild(g)})();
