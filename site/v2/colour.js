/* "What colour are you?" - nine answers, three lights, one mixed colour. Answers are kept only in this browser. */
(function(){
var lang=window.BGB_LANG||"en",$=function(i){return document.getElementById(i)};
// Answers score 0 to 3. Anchors: 7-9 h sleep (adult consensus), 5 portions fruit/veg and 150 min activity + 2 strength days (WHO).
var S={en:{
h1:"What colour are you?",sub:"Sleep is red. Food is green. Movement is blue. Tap a light to see what happens without it.",go:"Find my colour",free:"Nine quick questions, free. Your answers stay on this device.",cont:"Back to my week",
n:["Sleep","Food","Movement"],lc:["sleep","food","movement"],
off:{"":"All three on make white light. That is the idea.","0":"Without sleep, training feels harder and snacks look better.","1":"Without good food, there is little to train on or rebuild with.","2":"Without movement, sleep gets lighter and strength fades.","01":"Movement alone. You can't out-train the other two.","02":"Food alone. Your body also needs a reason to use it.","12":"Sleep alone. A good base with nothing built on it yet.","012":"Lights out. Tap one to begin."},
friend:"A friend sent you their colour. What's yours?",of:"of",back:"Back",
q:[["How long do you usually sleep?",["Less than 6 hours",0],["6 to 7 hours",1],["7 to 9 hours",3],["More than 9 hours",2]],
["How many vegetables and fruits did you eat yesterday?",["None or one",0],["Two or three",1],["Four",2],["Five or more",3]],
["How much do you move fast enough to breathe harder?",["Almost never",0],["About an hour a week",1],["About two hours a week",2],["Two and a half hours or more",3]],
["Do you get up at the same time, weekends too?",["Never the same",0],["Only on work days",1],["Within an hour or so",2],["Yes, nearly always",3]],
["How many of your meals have a good source of protein?",["Hardly any",0],["One a day",1],["Two a day",2],["Every main meal",3]],
["How often do you do something that makes you stronger?",["Never",0],["Now and then",1],["Once a week",2],["Twice a week or more",3]],
["How often do you wake up feeling rested?",["Almost never",0],["Some days",1],["Most days",2],["Nearly every day",3]],
["How often do you eat wholegrains, beans or lentils?",["Hardly ever",0],["Once or twice a week",1],["Most days",2],["Every day",3]],
["How long do you sit without getting up?",["Three hours or more",0],["About two hours",1],["About an hour",2],["I'm up all the time",3]]],
you:"Your colour is",c:{white:"white light",grey:"twilight",red:"red",orange:"orange",yellow:"yellow",green:"green",cyan:"turquoise",blue:"blue",violet:"violet",pink:"pink"},
all:"All three lights are on. Keep them there.",level:"Your three lights are level. Turn up any one of them.",best:"Brightest",turn:"Turn up next",and:" and ",
share:"Send my colour",copied:"Link copied",msg:"This is my colour. What's yours?",again:"Start again",
wk:"Your free week",wkp:"One small thing a day. Tick it off and come back tomorrow.",day:"Day",
w:[["Pick one time to get up and set it for all seven days.","Get outside within an hour of waking.","Have your last coffee before lunch.","Dim the lights an hour before bed.","Charge your phone outside the bedroom.","Make the bedroom cool, dark and quiet.","Look back. Which change helped most? Keep that one."],
["Add one portion of vegetables to dinner.","Have some protein at breakfast.","Swap white bread, rice or pasta for wholegrain once.","Put the fruit where you can see it.","Make one meal with beans or lentils.","Cook double and freeze half.","Look back. Which change was easiest? Keep that one."],
["Walk for ten minutes after a meal.","Sit down and stand up from a chair ten times. Rest, then repeat.","Take the stairs all day.","Get up once an hour while you work.","Do ten push-ups against a wall. Rest, then repeat.","Go for a half-hour walk with someone.","Look back. Which one did you enjoy? Keep that one."]],
done:"Seven out of seven. Want to see if your colour changed?",
note:"This is a quick self-check, not a medical test. If tiredness, pain or eating worries you, talk to a doctor.",
whoh:"Who's behind the lights",who:["studies sleep","studies food","studies movement"],whol:"Meet the three of us",
help:"Want company?",helpp:"When a week isn't enough, we can look at your lights with you.",helpl:"See how we work"},
pt:{
h1:"De que cor é?",sub:"O sono é vermelho. A comida é verde. O movimento é azul. Toque numa luz para ver o que acontece sem ela.",go:"Descobrir a minha cor",free:"Nove perguntas rápidas, grátis. As respostas ficam neste dispositivo.",cont:"Voltar à minha semana",
n:["Sono","Comida","Movimento"],lc:["sono","comida","movimento"],
off:{"":"As três juntas dão luz branca. A ideia é essa.","0":"Sem sono, o treino custa mais e os doces chamam mais.","1":"Sem boa comida, falta energia para treinar e material para recuperar.","2":"Sem movimento, o sono fica mais leve e a força vai-se.","01":"Só movimento. O treino não compensa as outras duas.","02":"Só comida. O corpo também precisa de um motivo para a usar.","12":"Só sono. Uma boa base, ainda sem nada em cima.","012":"Tudo apagado. Toque numa luz para começar."},
friend:"Alguém lhe enviou a sua cor. Qual é a sua?",of:"de",back:"Voltar",
q:[["Quanto tempo costuma dormir?",["Menos de 6 horas",0],["6 a 7 horas",1],["7 a 9 horas",3],["Mais de 9 horas",2]],
["Quantas porções de legumes e fruta comeu ontem?",["Nenhuma ou uma",0],["Duas ou três",1],["Quatro",2],["Cinco ou mais",3]],
["Quanto se mexe a ponto de respirar mais depressa?",["Quase nunca",0],["Cerca de uma hora por semana",1],["Cerca de duas horas por semana",2],["Duas horas e meia ou mais",3]],
["Levanta-se à mesma hora, também ao fim de semana?",["Nunca à mesma hora",0],["Só nos dias de trabalho",1],["Com cerca de uma hora de diferença",2],["Sim, quase sempre",3]],
["Quantas das suas refeições têm uma boa fonte de proteína?",["Quase nenhuma",0],["Uma por dia",1],["Duas por dia",2],["Todas as principais",3]],
["Com que frequência faz treino de força?",["Nunca",0],["De vez em quando",1],["Uma vez por semana",2],["Duas vezes por semana ou mais",3]],
["Com que frequência acorda com a sensação de ter descansado?",["Quase nunca",0],["Alguns dias",1],["A maioria dos dias",2],["Quase todos os dias",3]],
["Com que frequência come cereais integrais, feijão ou lentilhas?",["Quase nunca",0],["Uma ou duas vezes por semana",1],["Quase todos os dias",2],["Todos os dias",3]],
["Quanto tempo fica sentado(a) sem se levantar?",["Três horas ou mais",0],["Cerca de duas horas",1],["Cerca de uma hora",2],["Estou sempre a levantar-me",3]]],
you:"A sua cor:",c:{white:"luz branca",grey:"crepúsculo",red:"vermelho",orange:"laranja",yellow:"amarelo",green:"verde",cyan:"turquesa",blue:"azul",violet:"violeta",pink:"rosa"},
all:"As três luzes estão acesas. Mantenha-as assim.",level:"As três luzes estão iguais. Aumente qualquer uma.",best:"Mais forte",turn:"A aumentar",and:" e ",
share:"Enviar a minha cor",copied:"Link copiado",msg:"Esta é a minha cor. Qual é a tua?",again:"Recomeçar",
wk:"A sua semana grátis",wkp:"Uma coisa pequena por dia. Marque-a e volte amanhã.",day:"Dia",
w:[["Escolha uma hora para se levantar e mantenha-a nos sete dias.","Vá à rua na primeira hora depois de acordar.","Beba o último café antes do almoço.","Baixe as luzes uma hora antes de se deitar.","Carregue o telemóvel fora do quarto.","Deixe o quarto fresco, escuro e silencioso.","Olhe para trás. Que mudança ajudou mais? Fique com essa."],
["Junte uma porção de legumes ao jantar.","Coma alguma proteína ao pequeno-almoço.","Troque uma vez o pão, arroz ou massa branca por integral.","Ponha a fruta à vista.","Faça uma refeição com feijão ou lentilhas.","Cozinhe a dobrar e congele metade.","Olhe para trás. Que mudança foi mais fácil? Fique com essa."],
["Ande dez minutos depois de uma refeição.","Sente-se e levante-se de uma cadeira dez vezes. Descanse e repita.","Use sempre as escadas hoje.","Levante-se uma vez por hora enquanto trabalha.","Faça dez flexões contra a parede. Descanse e repita.","Dê um passeio de meia hora com alguém.","Olhe para trás. De qual gostou? Fique com essa."]],
done:"Sete em sete. Quer ver se a sua cor mudou?",
note:"Isto é uma autoavaliação rápida, não um teste médico. Se o cansaço, a dor ou a alimentação o(a) preocupam, fale com um médico.",
whoh:"Quem está por trás das luzes",who:["estuda o sono","estuda a alimentação","estuda o movimento"],whol:"Conheça-nos",
help:"Quer companhia?",helpp:"Quando uma semana não chega, podemos olhar para as suas luzes consigo.",helpl:"Ver como trabalhamos"},
de:{
h1:"Welche Farbe haben Sie?",sub:"Schlaf ist Rot, Essen Grün, Bewegung Blau. Tippen Sie ein Licht an: Was passiert ohne es?",go:"Meine Farbe finden",free:"Neun kurze Fragen, gratis. Ihre Antworten bleiben auf diesem Gerät.",cont:"Zurück zu meiner Woche",
n:["Schlaf","Essen","Bewegung"],lc:["Schlaf","Essen","Bewegung"],
off:{"":"Alle drei zusammen ergeben weißes Licht. Darum geht es.","0":"Ohne Schlaf wird Training mühsamer und Süßes verlockender.","1":"Ohne gutes Essen fehlen Energie fürs Training und Material für die Erholung.","2":"Ohne Bewegung wird der Schlaf leichter und die Kraft weniger.","01":"Nur Bewegung. Training allein gleicht den Rest nicht aus.","02":"Nur Essen. Ihr Körper braucht auch einen Grund, es zu nutzen.","12":"Nur Schlaf. Eine gute Basis, auf der noch nichts steht.","012":"Licht aus. Tippen Sie auf eines, um zu beginnen."},
friend:"Jemand hat Ihnen seine Farbe geschickt. Welche haben Sie?",of:"von",back:"Zurück",
q:[["Wie lange schlafen Sie normalerweise?",["Weniger als 6 Stunden",0],["6 bis 7 Stunden",1],["7 bis 9 Stunden",3],["Mehr als 9 Stunden",2]],
["Wie viele Portionen Gemüse und Obst haben Sie gestern gegessen?",["Keine oder eine",0],["Zwei oder drei",1],["Vier",2],["Fünf oder mehr",3]],
["Wie viel bewegen Sie sich so, dass Sie schneller atmen?",["Fast nie",0],["Etwa eine Stunde pro Woche",1],["Etwa zwei Stunden pro Woche",2],["Zweieinhalb Stunden oder mehr",3]],
["Stehen Sie immer zur selben Zeit auf, auch am Wochenende?",["Jeden Tag anders",0],["Nur an Arbeitstagen",1],["Auf etwa eine Stunde genau",2],["Ja, fast immer",3]],
["Wie viele Ihrer Mahlzeiten enthalten eine gute Eiweißquelle?",["Kaum eine",0],["Eine am Tag",1],["Zwei am Tag",2],["Jede Hauptmahlzeit",3]],
["Wie oft tun Sie etwas, das Sie kräftiger macht?",["Nie",0],["Ab und zu",1],["Einmal pro Woche",2],["Zweimal pro Woche oder öfter",3]],
["Wie oft wachen Sie erholt auf?",["Fast nie",0],["An manchen Tagen",1],["An den meisten Tagen",2],["Fast jeden Tag",3]],
["Wie oft essen Sie Vollkorn, Bohnen oder Linsen?",["Kaum",0],["Ein- bis zweimal pro Woche",1],["An den meisten Tagen",2],["Jeden Tag",3]],
["Wie lange sitzen Sie, ohne aufzustehen?",["Drei Stunden oder mehr",0],["Etwa zwei Stunden",1],["Etwa eine Stunde",2],["Ich stehe ständig auf",3]]],
you:"Ihre Farbe:",c:{white:"weißes Licht",grey:"Dämmerung",red:"Rot",orange:"Orange",yellow:"Gelb",green:"Grün",cyan:"Türkis",blue:"Blau",violet:"Violett",pink:"Pink"},
all:"Alle drei Lichter sind an. Lassen Sie sie leuchten.",level:"Ihre drei Lichter sind gleich hell. Drehen Sie eines davon auf.",best:"Am hellsten",turn:"Als Nächstes aufdrehen",and:" und ",
share:"Meine Farbe schicken",copied:"Link kopiert",msg:"Das ist meine Farbe. Welche hast du?",again:"Neu starten",
wk:"Ihre Gratiswoche",wkp:"Jeden Tag eine Kleinigkeit. Abhaken und morgen wiederkommen.",day:"Tag",
w:[["Legen Sie eine Aufstehzeit fest und bleiben Sie sieben Tage dabei.","Gehen Sie in der ersten Stunde nach dem Aufwachen ins Freie.","Trinken Sie den letzten Kaffee vor dem Mittagessen.","Dimmen Sie das Licht eine Stunde vor dem Schlafengehen.","Laden Sie Ihr Handy außerhalb des Schlafzimmers.","Machen Sie das Schlafzimmer kühl, dunkel und leise.","Blicken Sie zurück. Was hat am meisten geholfen? Dabei bleiben Sie."],
["Essen Sie zum Abendessen eine Portion Gemüse mehr.","Essen Sie zum Frühstück etwas mit Eiweiß.","Nehmen Sie einmal Vollkorn statt Weißbrot, weißem Reis oder hellen Nudeln.","Stellen Sie Obst dorthin, wo Sie es sehen.","Kochen Sie ein Gericht mit Bohnen oder Linsen.","Kochen Sie die doppelte Menge und frieren Sie die Hälfte ein.","Blicken Sie zurück. Was war am leichtesten? Dabei bleiben Sie."],
["Gehen Sie nach einer Mahlzeit zehn Minuten spazieren.","Setzen Sie sich zehnmal auf einen Sessel und stehen Sie wieder auf. Pause, dann noch einmal.","Nehmen Sie heute immer die Stiege.","Stehen Sie bei der Arbeit einmal pro Stunde auf.","Machen Sie zehn Liegestütze an der Wand. Pause, dann noch einmal.","Gehen Sie mit jemandem eine halbe Stunde spazieren.","Blicken Sie zurück. Was hat Spaß gemacht? Dabei bleiben Sie."]],
done:"Sieben von sieben. Möchten Sie sehen, ob sich Ihre Farbe verändert hat?",
note:"Das ist ein kurzer Selbstcheck, kein medizinischer Test. Wenn Müdigkeit, Schmerzen oder Ihr Essverhalten Ihnen Sorgen machen, sprechen Sie mit einer Ärztin oder einem Arzt.",
whoh:"Wer hinter den Lichtern steht",who:["erforscht Schlaf","kennt sich mit Ernährung aus","erforscht Bewegung"],whol:"Lernen Sie uns kennen",
help:"Lieber zu viert?",helpp:"Wenn eine Woche nicht reicht, sehen wir uns Ihre Lichter gemeinsam an.",helpl:"So arbeiten wir"}
}[lang]||null;if(!S)return;
var app=$("app"),st=$("lights"),L=[].slice.call(st.querySelectorAll(".l")),on=[1,1,1],ans=[],i=0,KEY="rgb_colour";
function load(){try{var o=JSON.parse(localStorage.getItem(KEY));return o&&o.s&&o.s.length===3?o:null}catch(e){return null}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
var saved=load();
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
function lit(a){L.forEach(function(l,k){l.style.setProperty("--a",a[k])})}
function score(){var s=[0,0,0];ans.forEach(function(v,k){s[k%3]+=v});return s}
function mix(s){var c=s.map(function(v){return 38+217*v/9}),f=Math.max(1,150/Math.max.apply(0,c));return c.map(function(v){return Math.round(v*f)})}
function dark(c){return .2126*Math.pow(c[0]/255,2.2)+.7152*Math.pow(c[1]/255,2.2)+.0722*Math.pow(c[2]/255,2.2)<.18}
function hex(c){return c.map(function(v){return("0"+v.toString(16)).slice(-2)}).join("")}
function name(c){var M=Math.max.apply(0,c),m=Math.min.apply(0,c),d=M-m;if(d/M<.12)return M>190?"white":"grey";
 var h=M===c[0]?((c[1]-c[2])/d+6)%6:M===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;h*=60;
 return h<14||h>=345?"red":h<44?"orange":h<72?"yellow":h<155?"green":h<200?"cyan":h<250?"blue":h<290?"violet":"pink"}
function mode(m){app.setAttribute("data-mode",m);["hero","quiz","result"].forEach(function(k){$(k).hidden=k!==m})}
function top(id){var h=$(id);h.focus({preventScroll:true});window.scrollTo(0,0)}
// hero: the lights are switches
L.forEach(function(l,k){l.onclick=function(){if(app.getAttribute("data-mode")!=="hero")return;on[k]=on[k]?0:1;l.setAttribute("aria-pressed",!!on[k]);lit(on);
 $("say").textContent=S.off[on.map(function(v,j){return v?"":j}).join("")]}});
function hero(){mode("hero");st.classList.remove("one");on=[1,1,1];lit(on);L.forEach(function(l){l.disabled=false;l.setAttribute("aria-pressed","true")});$("say").textContent=S.sub;$("cont").hidden=!saved}
function begin(){ans=[];i=0;st.classList.remove("one","friend");L.forEach(function(l){l.disabled=true;l.removeAttribute("aria-pressed")});mode("quiz");ask()}
function ask(){var q=S.q[i],b=$("opts");$("num").textContent=(i+1)+" "+S.of+" 9";$("num").className="k"+i%3;$("qh").textContent=q[0];b.textContent="";
 q.slice(1).forEach(function(o){var e=document.createElement("button");e.type="button";e.className="opt k"+i%3;e.textContent=o[0];if(ans[i]===o[1])e.classList.add("was");
  e.onclick=function(){if(e.dataset.d)return;[].forEach.call(b.children,function(x){x.dataset.d=1});e.classList.add("hit");ans[i]=o[1];show();setTimeout(function(){i++;i<9?ask():finish()},320)};b.appendChild(e)});
 show();top("qh")}
function show(){var s=[0,0,0];ans.forEach(function(v,k){s[k%3]+=v});lit(s.map(function(v){return .1+.9*v/9}))}
$("back").onclick=function(){if(i>0){i--;ans.length=i+1;ask()}else hero()};
function finish(){var s=score(),lo=s.indexOf(Math.min.apply(0,s));saved={s:s,w:lo,d:[[],[],[]]};save(saved);count();result()}
function result(){var s=saved.s,c=mix(s),M=Math.max.apply(0,s),m=Math.min.apply(0,s),css="rgb("+c+")";
 L.forEach(function(l){l.disabled=true;l.removeAttribute("aria-pressed")});lit(s.map(function(v){return .1+.9*v/9}));$("mix").style.background=css;app.style.setProperty("--mine",css);app.style.setProperty("--on",dark(c)?"#fff":"#0c0d11");st.classList.remove("friend");
 $("rh").textContent=S.you+" "+S.c[name(c)]+".";
 $("rp").textContent=m>=8?S.all:M===m?S.level:S.best+": "+S.lc.filter(function(x,k){return s[k]===M}).join(S.and)+". "+S.turn+": "+S.lc[s.indexOf(m)]+".";
 [0,1,2].forEach(function(k){$("m"+k).style.width=Math.max(4,s[k]/9*100)+"%"});
 mode("result");week();top("rh");st.classList.remove("one");void st.offsetWidth;setTimeout(function(){st.classList.add("one")},60)}
function week(){var w=saved.w,u=$("days");[0,1,2].forEach(function(k){$("t"+k).setAttribute("aria-pressed",k===w)});u.textContent="";u.className="k"+w;
 S.w[w].forEach(function(x,k){var li=document.createElement("li"),l=document.createElement("label"),b=document.createElement("input"),s=document.createElement("small"),t=document.createElement("span");
  b.type="checkbox";b.id="d"+w+k;b.checked=saved.d[w].indexOf(k)>=0;s.textContent=S.day+" "+(k+1);t.textContent=x;
  b.onchange=function(){var a=saved.d[w],p=a.indexOf(k);if(b.checked&&p<0)a.push(k);if(!b.checked&&p>=0)a.splice(p,1);save(saved);$("done").hidden=a.length<7};
  t.insertBefore(s,t.firstChild);l.appendChild(b);l.appendChild(t);li.appendChild(l);u.appendChild(li)});$("done").hidden=saved.d[w].length<7}
[0,1,2].forEach(function(k){$("t"+k).onclick=function(){saved.w=k;save(saved);week()}});
$("go").onclick=begin;$("again").onclick=begin;$("done").onclick=begin;$("cont").onclick=result;
$("share").onclick=function(){var u=location.origin+location.pathname+"?c="+hex(mix(saved.s)),b=$("share");
 function copy(){var p=navigator.clipboard&&navigator.clipboard.writeText(S.msg+" "+u);p?p.then(function(){b.textContent=S.copied;setTimeout(function(){b.textContent=S.share},1800)},function(){prompt(S.share,u)}):prompt(S.share,u)}
 navigator.share?navigator.share({text:S.msg,url:u}).catch(function(e){if(e.name!=="AbortError")copy()}):copy()};
// counts finished checks (no answers are sent)
function count(){if(location.protocol==="file:"||navigator.doNotTrack==="1")return;try{fetch("https://gfzqvaumziuiwfrwhhes.supabase.co/rest/v1/page_views",{method:"POST",keepalive:true,headers:{apikey:"sb_publishable_NxmiKUulD7hNH6CkUsEwIA_ki8EDWyC","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({page:"v2-check-done",source:"direct",device:matchMedia("(max-width:760px)").matches?"mobile":"desktop"})}).catch(function(){})}catch(e){}}
hero();
var f=(new URLSearchParams(location.search).get("c")||"").toLowerCase();
if(/^[0-9a-f]{6}$/.test(f)){$("mix").style.background="#"+f;st.classList.add("one","friend");$("say").textContent=S.friend;L.forEach(function(l){l.disabled=true})}
})();
