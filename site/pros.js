/* For professionals: texts, and a short application that lands in the team's Requests list. */
(function(){var S=window.RGB_TEXT,$=function(i){return document.getElementById(i)};
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
document.title=S.pro.nav+" · RGB Health";$("cs").placeholder=S.pro.e;
$("cf").onsubmit=async function(e){e.preventDefault();var b=$("csend");b.disabled=true;$("cmsg").textContent=S.sending;var ok=false;
 try{var r=await fetch("https://gfzqvaumziuiwfrwhhes.supabase.co/rest/v1/contact_requests",{method:"POST",headers:{apikey:"sb_publishable_NxmiKUulD7hNH6CkUsEwIA_ki8EDWyC","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({topic:"pro",sport:$("cs").value.trim(),name:$("cn").value.trim(),email:$("ce").value.trim(),message:$("ct").value.trim(),consent_gdpr:$("cg").checked})});ok=r.ok}catch(x){}
 b.disabled=false;$("cmsg").textContent=ok?S.pro.ok:S.senterr;if(ok)$("cf").reset()};
})();
