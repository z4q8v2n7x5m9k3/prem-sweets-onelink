// Which of our pages stand behind this one in the browser's history. Kept from the first moment by a small
// script in the page's head, so Back can walk back to a page instead of adding a second copy of it.
type Trail = { at: () => number; to: (path: string) => number }
declare global { interface Window { psTrail?: Trail } }

export const trailScript = `(function(){var h=history,K='ps-trail',s={t:[],c:-1};try{s=JSON.parse(sessionStorage.getItem(K))||s}catch(e){}var o=h.state;if(o&&typeof o.ps==='number'){s.c=o.ps}else{s.c++;for(var i=0;i<s.c;i++)s.t[i]=null}s.t.length=Math.max(s.t.length,s.c);var keep=function(){s.t[s.c]=location.pathname;try{sessionStorage.setItem(K,JSON.stringify(s))}catch(e){}};keep();['pushState','replaceState'].forEach(function(n){var f=h[n];h[n]=function(st,ti,u){if(n==='pushState'){s.c++;s.t.length=s.c}f.call(h,Object.assign({},st,{ps:s.c}),ti,u);keep()}});addEventListener('popstate',function(e){if(e.state&&typeof e.state.ps==='number'){s.c=e.state.ps;keep()}});window.psTrail={at:function(){return s.c},to:function(p){for(var i=s.c-1;i>=0;i--)if(s.t[i]===p)return i-s.c;return 0}}})()`
