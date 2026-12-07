/* ---- Settings: edit these ---- */
var FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"; /* create a form at formspree.io and paste its URL */
var UNI_EMAIL_DOMAIN = ""; /* e.g. "uni.ac.lk". If set, emails must end with it (basic check only). */
var FACULTIES = ["Arts","Medicine","Engineering","Science","Management","Agriculture","Dental Sciences","Veterinary Medicine","Allied Health Sciences","Other"];
var ROLES = ["Lecturer","Alumnus / alumna","Postgraduate","Senior student","Industry professional"];
var MENTORS = [ /* sample data: replace with real, approved mentors */
 {name:"Dr. A. Perera",role:"Lecturer",faculty:"Engineering",tags:["Research methods","Final-year projects","Postgraduate study"],bio:"Happy to help with research proposals and choosing a project supervisor."},
 {name:"N. Fernando",role:"Alumnus / alumna",faculty:"Management",tags:["Internships","CV review","Career planning"],bio:"Working in consulting. Ask me about interviews and first jobs."},
 {name:"Dr. S. Jayasinghe",role:"Lecturer",faculty:"Science",tags:["Lab skills","Scholarships","Publishing"],bio:"Can guide you through applying for scholarships and writing your first paper."},
 {name:"K. Silva",role:"Postgraduate",faculty:"Arts",tags:["Thesis writing","Time management"],bio:"Currently finishing an MPhil. Glad to share what worked for me."}
];
var BRAND = ["#1FA6A0","#E8707A","#0B3C49","#D9961A"]; /* card accent colours */

function $(id){return document.getElementById(id)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function fill(sel,list){list.forEach(function(v){var o=document.createElement("option");o.value=o.textContent=v;sel.appendChild(o)})}
["ff","fac","jf"].forEach(function(id){fill($(id),FACULTIES)});
["fr","jr"].forEach(function(id){fill($(id),ROLES)});
if(UNI_EMAIL_DOMAIN){$("emnote").textContent="Use your university email (@"+UNI_EMAIL_DOMAIN+").";}

function refreshMentorSelect(){
  var s=$("mentor"),f=$("fac").value;s.length=1;
  MENTORS.forEach(function(m){if(!f||m.faculty===f){var o=document.createElement("option");o.value=m.name;o.textContent=m.name+" ("+m.faculty+")";s.appendChild(o)}});
}
$("fac").addEventListener("change",refreshMentorSelect);refreshMentorSelect();

function initials(n){return n.replace(/^(Dr\.|Prof\.)\s*/,"").split(/\s+/).map(function(p){return p[0]}).slice(0,2).join("").toUpperCase()}

function render(){
  var q=$("s").value.trim().toLowerCase(),f=$("ff").value,r=$("fr").value,g=$("grid"),n=0;
  g.textContent="";
  MENTORS.forEach(function(m,i){
    var hay=(m.name+" "+m.bio+" "+m.tags.join(" ")+" "+m.faculty).toLowerCase();
    if((q&&hay.indexOf(q)<0)||(f&&m.faculty!==f)||(r&&m.role!==r))return;
    n++;
    var c=el("article","card");c.style.setProperty("--c",BRAND[i%BRAND.length]);
    var w=el("div","who");w.appendChild(el("div","av",initials(m.name)));
    var d=el("div");d.appendChild(el("h3","",m.name));
    var meta=el("div","meta");meta.appendChild(el("span","badge",m.role));meta.appendChild(document.createTextNode(m.faculty));
    d.appendChild(meta);w.appendChild(d);c.appendChild(w);
    var t=el("div","tags");m.tags.forEach(function(x){t.appendChild(el("span","tag",x))});c.appendChild(t);
    c.appendChild(el("p","",m.bio));
    var b=el("button","btn sm","Connect");b.type="button";
    b.addEventListener("click",function(){$("fac").value=m.faculty;refreshMentorSelect();$("mentor").value=m.name;$("ask").scrollIntoView({behavior:"smooth"});$("em").focus({preventScroll:true})});
    c.appendChild(b);g.appendChild(c);
  });
  $("none").hidden=n>0;
}
["s","ff","fr"].forEach(function(id){$(id).addEventListener("input",render)});render();

$("anon").addEventListener("change",function(){$("nf").hidden=this.checked;if(this.checked)$("nm").value=""});

function emailOk(v){
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return false;
  return !UNI_EMAIL_DOMAIN||v.toLowerCase().slice(-UNI_EMAIL_DOMAIN.length-1)==="@"+UNI_EMAIL_DOMAIN.toLowerCase();
}
function wire(form,required,okMsg,after){
  var st=form.querySelector(".status"),btn=form.querySelector("button");
  form.addEventListener("submit",function(e){
    e.preventDefault();st.className="status";
    var bad=required.some(function(n){return !form.elements[n].value.trim()})||!emailOk(form.elements.email.value.trim());
    if(bad){st.className="status err";st.textContent=UNI_EMAIL_DOMAIN?"Please fill in every field and use your @"+UNI_EMAIL_DOMAIN+" email.":"Please fill in every field and enter a valid email.";return}
    btn.disabled=true;st.textContent="Sending…";
    fetch(FORM_ENDPOINT,{method:"POST",headers:{"Accept":"application/json"},body:new FormData(form)})
      .then(function(r){if(!r.ok)throw 0;st.className="status ok";st.textContent=okMsg;form.reset();if(after)after()})
      .catch(function(){st.className="status err";st.textContent="We couldn't send that. Please try again in a moment."})
      .then(function(){btn.disabled=false});
  });
}
wire($("f1"),["faculty","question"],"Sent. A mentor will reply to your email.",function(){$("nf").hidden=false;refreshMentorSelect()});
wire($("f2"),["name","role","faculty","expertise","bio"],"Thank you. We'll review your profile and be in touch.");
