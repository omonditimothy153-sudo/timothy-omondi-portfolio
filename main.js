var S=[["Journalism and Reporting","News writing, news reporting, investigative journalism, research, interviewing, news anchoring, feature writing, documentary storytelling.","Journalism opportunity"],
["Email Copywriting and Email Marketing","Promotional emails, email sequences, welcome sequences, newsletters, sales campaigns, real estate and luxury real estate copywriting, customer engagement campaigns.","Freelance copywriting"],
["Video Production","Videography, documentary and interview production, video scripting and editing, social media video.","Video production"],
["Photography","Creative, event, promotional and digital media photography, and visual storytelling.","Photography"],
["Digital Content Creation","Social media content, brand storytelling, short-form video, content development, creative editing.","Collaboration"],
["Strategic Communication","Communication research, audience engagement, messaging, digital and public communication.","Strategic communication"]];
var P=[["Behind the Smiles: The Silent Mental Health Struggle Among Students","Documentary","A student-focused documentary exploring mental health experiences and challenges within the student community.","Videographer, scriptwriter, interviewer and editor.","https://youtu.be/D8A9hkJxJrQ","assets/behind-the-smiles.jpg"],
["Scarce Classrooms and Chairs at Kabete National Polytechnic","Journalism","An investigative journalism project examining learning infrastructure challenges following increased student admissions.","Contributed to the editorial and production process."],
["Tnews / Mzalendo TV News Bulletin","Broadcasting","Broadcast journalism practice involving news scripting, presentation and anchoring.","Participated in bulletin preparation and production; news presentation and teleprompter practice."],
["Surviving Campus","Video Production","A talk show concept exploring the challenges affecting students, including the rising cost of education."],
["Radio Programme","Broadcasting","Radio presentation, programme research and broadcasting."],
["Email Copywriting Portfolio","Email Copywriting","Commercial email writing, marketing communication and real estate copywriting samples.","","https://tocopywriting.carrd.co/"],
["Prince Tim Media","Digital Content","An independent digital media initiative focused on creative storytelling and content production.","","https://www.youtube.com/@princetimmedia"]];
var V=[["International Strategic Communications","Developing a career in international communication and strategic messaging."],["Global Journalism","Exploring investigative reporting, international affairs and global storytelling."],["Youth Advocacy","Building on international youth exchange experiences and advocacy."],["African Storytelling","Documenting African communities, experiences and perspectives."],["International Development","Interest in communication roles and opportunities with international organizations and institutions."],["Travel Media","Expanding the 47 Counties project into international travel storytelling."]];
var C="Mombasa,Kwale,Kilifi,Tana River,Lamu,Taita-Taveta,Garissa,Wajir,Mandera,Marsabit,Isiolo,Meru,Tharaka-Nithi,Embu,Kitui,Machakos,Makueni,Nyandarua,Nyeri,Kirinyaga,Murang’a,Kiambu,Turkana,West Pokot,Samburu,Trans-Nzoia,Uasin Gishu,Elgeyo-Marakwet,Nandi,Baringo,Laikipia,Nakuru,Narok,Kajiado,Kericho,Bomet,Kakamega,Vihiga,Bungoma,Busia,Siaya,Kisumu,Homa Bay,Migori,Kisii,Nyamira,Nairobi".split(",");
function $(i){return document.getElementById(i)}
function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
$("sv").innerHTML=S.map(function(s,i){return '<div class="card rv"><div class="ph"><i style="--x:'+(i*17+10)+'%">Image placeholder</i></div><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p><a class="btn o" href="#contact" data-enq="'+esc(s[2])+'">Enquire</a></div>'}).join("");
$("vs").innerHTML=V.map(function(v){return '<div class="card rv"><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p></div>'}).join("");
$("co").innerHTML=C.map(function(c,i){return '<div><span>'+(i+1)+'. '+esc(c)+'</span><small>Planned</small></div>'}).join("");
var cats=["All"].concat(Array.from(new Set(P.map(function(p){return p[1]}))));
function draw(f){$("fl").innerHTML=cats.map(function(c){return '<button class="'+(c===f?"on":"")+'" data-f="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
$("pj").innerHTML=P.filter(function(p){return f==="All"||p[1]===f}).map(function(p,i){return '<div class="card'+(i===0&&f==="All"?' big':'')+'"><div class="ph"'+(p[5]?' style="aspect-ratio:16/9"':'')+'>'+(p[5]?'<img src="'+p[5]+'" alt="Poster for the documentary Behind the Smiles" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform .8s">':'<i style="--x:'+(i*23+10)+'%">Cover placeholder</i>')+'</div><span class="tag">'+esc(p[1])+'</span><h3>'+esc(p[0])+'</h3><p>'+esc(p[2])+'</p>'+(p[3]?'<p><strong>My contribution:</strong> '+esc(p[3])+'</p>':'')+(p[4]?'<p><a href="'+esc(p[4])+'" target="_blank" rel="noopener">'+(p[4].indexOf("youtu.be")>-1?"Watch work sample":p[4].indexOf("youtube")>-1?"Visit YouTube channel":"View portfolio")+' ↗</a></p>':'')+'<a class="btn o" href="#contact" data-enq="Other" data-p="'+esc(p[0])+'">Enquire about this project</a></div>'}).join("")}
draw("All");
$("fl").addEventListener("click",function(e){if(e.target.dataset.f)draw(e.target.dataset.f)});
var T=["Journalism opportunity","Media attachment","Freelance copywriting","Photography","Video production","Strategic communication","Collaboration","Speaking opportunity","Other"];
$("ty").innerHTML=T.map(function(t){return '<option>'+t+'</option>'}).join("");
var sub="";
document.addEventListener("click",function(e){var a=e.target.closest("[data-enq]");if(a){$("ty").value=a.dataset.enq;sub=a.dataset.p||"";}
if(e.target.closest("#lk a"))$("lk").classList.remove("open")});
$("mb").onclick=function(){var o=$("lk").classList.toggle("open");this.setAttribute("aria-expanded",o)};
$("cf").addEventListener("submit",function(e){e.preventDefault();var f=e.target;
var b="Name: "+f.n.value+"\nEmail: "+f.e.value+"\nOrganization: "+f.o.value+"\nEnquiry: "+f.t.value+(sub?"\nProject: "+sub:"")+"\n\n"+f.m.value;
location.href="mailto:omonditimothy153@mail.com?subject="+encodeURIComponent("Website enquiry: "+f.t.value)+"&body="+encodeURIComponent(b);
$("st").textContent="Your email app should now open. If it didn’t, write directly to omonditimothy153@mail.com."});
$("th").onclick=function(){var r=document.documentElement,n=r.dataset.theme==="light"?"dark":"light";r.dataset.theme=n;try{localStorage.setItem("th",n)}catch(x){}};
try{var s=localStorage.getItem("th");if(s)document.documentElement.dataset.theme=s}catch(x){}
addEventListener("scroll",function(){$("top").classList.toggle("show",scrollY>600)});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})});
document.querySelectorAll("section h2,.tl>div,.pt").forEach(function(e){e.classList.add("rv")});var bg=document.querySelector(".pt .bgi");if(bg)bg.style.backgroundImage="url("+P[0][5]+")";
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
var hd=document.querySelector("header"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches,ln=document.querySelectorAll("#lk a");
function sp(){hd.classList.toggle("sc",scrollY>40);var cur="#home";ln.forEach(function(a){var s=document.querySelector(a.getAttribute("href"));if(s&&s.getBoundingClientRect().top<=140)cur=a.getAttribute("href");a.classList.remove("act")});var c=document.querySelector('#lk a[href="'+cur+'"]');if(c)c.classList.add("act");if(!rm&&scrollY<900)$("pt").style.transform="translateY("+(scrollY*.06)+"px)"}
addEventListener("scroll",sp,{passive:true});sp();
