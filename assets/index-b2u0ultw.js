var zh=Object.defineProperty;var uu=n=>{throw TypeError(n)};var kh=(n,e,t)=>e in n?zh(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Tt=(n,e,t)=>kh(n,typeof e!="symbol"?e+"":e,t),So=(n,e,t)=>e.has(n)||uu("Cannot "+t);var K=(n,e,t)=>(So(n,e,"read from private field"),t?t.call(n):e.get(n)),et=(n,e,t)=>e.has(n)?uu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),Yt=(n,e,t,i)=>(So(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),He=(n,e,t)=>(So(n,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const B1=!1;var z1=Array.isArray,Hh=Array.prototype.indexOf,rs=Array.prototype.includes,so=Array.from,k1=Object.defineProperty,Qi=Object.getOwnPropertyDescriptor,H1=Object.getOwnPropertyDescriptors,Vh=Object.prototype,Gh=Array.prototype,Ac=Object.getPrototypeOf,fu=Object.isExtensible;const Wh=()=>{};function Xh(n){return n()}function dl(n){for(var e=0;e<n.length;e++)n[e]()}function qh(){var n,e,t=new Promise((i,r)=>{n=i,e=r});return{promise:t,resolve:n,reject:e}}const Ze=2,fr=4,ao=8,Yh=1<<24,kn=16,dn=32,ci=64,V1=128,wc=256,Ft=512,Ht=1024,It=2048,tn=4096,Kt=8192,Wt=16384,Oi=32768,ws=1<<25,Yr=65536,za=1<<17,$h=1<<18,ks=1<<19,G1=1<<20,nn=1<<25,$r=1<<21,Pi=1<<22,pn=1<<23,Jh=1<<27,Tn=1<<26,Or=Symbol("$state"),W1=Symbol("component"),Ca=Symbol("attributes"),pl=Symbol("class"),ml=Symbol("style"),_s=Symbol("text"),Pa=Symbol("form reset"),N6=Symbol("hmr anchor"),Kh=1,Zh=2,jh=16,Qh=1,X1={},Jt=Symbol("uninitialized"),ed="http://www.w3.org/1999/xhtml";function td(){console.warn("https://svelte.dev/e/derived_inert")}function nd(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function q1(n){return n===this.v}function id(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function Y1(n){return!id(n,this.v)}function rd(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function sd(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function ad(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function od(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function ld(n){throw new Error("https://svelte.dev/e/effect_orphan")}function cd(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function $1(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function ud(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function fd(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function hd(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function dd(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let J1=!1,Hs=!1,pd=!1,Rc=!1;function md(){Hs=!0}let nr=[];function K1(){var n=nr;nr=[],dl(n)}function Z1(n){if(nr.length===0&&!Ss){var e=nr;queueMicrotask(()=>{e===nr&&K1()})}nr.push(n)}function _d(){for(;nr.length>0;)K1()}const gd=-7169;function En(n,e){n.f=n.f&gd|e}function Vs(n){(n.f&Ft)!==0||n.edges===null?En(n,Ht):En(n,tn)}let xt=null;function ka(n){xt=n}function oo(n,e=!1,t){xt={p:xt,i:!1,c:null,e:null,s:n,x:null,r:ht,l:Hs&&!e?{s:null,u:null,$:[]}:null}}function lo(n){var e=xt,t=e.e;if(t!==null){e.e=null;for(var i of t)xf(i)}return e.i=!0,xt=e.p,Cc(n)}function Cc(n={}){return k1(n,W1,{value:!0}),n}function Gs(){return!Hs||xt!==null&&xt.l===null}let j1=null;function vd(n,e,t,i){var r=e.map(Gs()?Pc:Q1);{i(r);return}}function xd(n){for(;n.merged!==null;)n=n.merged;return n}function Pc(n){var e=Ze|It;return ht!==null&&(ht.f|=ks),{ctx:xt,deps:null,dv:null,edges:null,effects:null,equals:q1,f:e,fn:n,reactions:null,rv:0,v:Jt,wv:0,parent:ht,ac:null}}const hu=Symbol("obsolete");function Q1(n){const e=Pc(n);return e.equals=Y1,e}function Md(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)Hn(e[t])}}function co(n){var e=ht,t=n.parent;if(!pi&&t!==null&&n.v!==Jt&&(t.f&(Wt|Kt))!==0)return td(),Vs(n),n.v;zi(t);try{return Md(n),Lf(n)}finally{zi(e)}}function Rs(n){var e=n;if(Bc(e)){var t=Et==null?void 0:Et.records,i=t==null?void 0:t.get(e);i!==void 0&&Ya(i.deps,i.dv)?(t.delete(e),If(e,i)):co(e)}}function Ha(n){var c;var e=ln,t=e.get(n);if(t!==void 0||Gt!==null&&(n.f&Ft)===0&&(t=op(n),t!==void 0))return t;var i=Ds,r=Et,s=Xe.get(n),a=s??n,o=s===void 0?(n.f&Tn)!==0:s.assigned,l=r.get_record(n);return o&&!Oc((l??n).deps,a.wv)?t=a:l!==void 0&&Ya(l.deps,l.dv)?t=l:s===void 0&&!o&&n.dv!==null&&Ya(n.deps,n.dv)?t=n:(co(n),t=((c=r.records)==null?void 0:c.get(n))??n),(n.f&Ft)!==0?e.set(n,t):Gt!==null&&lp(n,t,i),t}function Sd(n){var e;if(n.effects!==null)for(const t of n.effects)(t.teardown||(t.f&Jh)!==0)&&((e=t.teardown)==null||e.call(t),t.fn!==null&&(t.teardown=Wh),zc(t),Ic(t))}function ef(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&Us(e)}let Li=null,_r=null,st=null,js=null,tt=null;function _l(n){tt=n}function Va(n){var e=tt={reverted_values:new Map(tt==null?void 0:tt.reverted_values),derived_cache:new Map,parent:tt};for(const[t,i]of n??[])e.reverted_values.set(t,i);return e}function tf(n){for(var e=tt;e!==null;e=e.parent)e.reverted_values.delete(n),e.derived_cache.clear()}let Xe=null,ln=null,Et=null,gl=null;var yo=new Set;let Ss=!1,ys=null,Es=null;var du=0,Gi=null,Eo=0;let yd=1,To=null;var Ns,Fs,Mn,Vn,Hr,Ln,Dn,Ai,wi,Ec,no,we,vl,La,nf,xl,rf,Ed,sf,af,of,Ml,gs,Ki,Td,Sl,yl,El,bd,vs;const io=class io{constructor(){et(this,we);Tt(this,"id",yd++);Tt(this,"started",!1);Tt(this,"linked",!0);Tt(this,"prev",null);Tt(this,"next",null);Tt(this,"async_deriveds",new Map);Tt(this,"current",new Map);Tt(this,"previous",new Map);Tt(this,"records",null);Tt(this,"folded",[]);et(this,Ns,new Map);et(this,Fs,new Map);et(this,Mn,new Map);et(this,Vn,[]);et(this,Hr,null);et(this,Ln,new Map);et(this,Dn,[]);et(this,Ai,new Set);et(this,wi,new Set);Tt(this,"is_fork",!1);Tt(this,"merged",null);Tt(this,"merge_requests",new Set);et(this,Ec,!1);et(this,no,!1);_r===null?Li=_r=this:(_r.next=this,this.prev=_r),_r=this}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(He(this,we,La).call(this,t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){K(this,Ai).add(e),K(this,wi).delete(e)}unskip_effect(e){(K(this,Ai).delete(e)||!K(this,wi).has(e)&&((e.f&nn)!==0||this.folded.some(t=>K(t,Ai).has(e))))&&this.revalidate_branch(e),K(this,wi).add(e)}unskip_new_effect(e){K(this,wi).add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var i=t.f;(i&(Wt|Kt))===0&&!He(this,we,La).call(this,t)&&((i&(dn|ci|za))===0&&t.fn!==null&&this.schedule(t,tn),this.revalidate_branch(t))}}capture(e,t,i,r=!1,s=null){var a=this.previous.get(e),o=Pd(this,e);a===void 0&&(a=o==null?void 0:o.previous.get(e),a===void 0&&(e.v!==Jt||(e.f&(Ze|Pi))===0)&&(a={v:e.v,wv:e.wv,e:(e.f&pn)!==0,assigned:(e.f&Tn)!==0}),a!==void 0&&this.previous.set(e,a)),pi?tf(e):a!==void 0&&(tt==null||tt.reverted_values.set(e,a),tt==null||tt.derived_cache.clear());var l={v:t,wv:i?e.wv:Fc(),e:r,assigned:(e.f&Ze)!==0,async:(e.f&Pi)!==0};this.current.set(e,l),Qs&&(Ei??(Ei=new Set)).add(e),Xe==null||Xe.set(e,l),i&&Nc(),ln==null||ln.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,l),!this.is_fork&&!i&&o===null&&Ld(e,l),i||(Gi=null,Eo=0,this.mark(e,It,s),Gi=null)}deactivate(){st=js=Xe=ln=Et=null}flush(){var t;var e=Va(this.previous);try{if(He(this,we,xl).call(this),yo.size>0)for(const i of yo)yo.delete(i),i.linked&&!K(i,no)&&He(t=i,we,xl).call(t)}finally{du=0,gl=null,ys=null,Es=null,tt=e.parent,this.deactivate()}}discard(){var e;He(this,we,Sl).call(this,K(this,Fs));for(const t of this.async_deriveds.values())t.reject(hu);He(this,we,vs).call(this),(e=K(this,Hr))==null||e.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){K(this,Ns).set(e,Sn!=null&&Sn.size?Sn:null)}ondiscard(e){K(this,Fs).set(e,Sn!=null&&Sn.size?Sn:null)}settled(){return(K(this,Hr)??Yt(this,Hr,qh())).promise}static ensure(){if(st===null){const e=st=new io;js===null&&!Ss&&Z1(()=>{e.started||e.flush()})}return st}activate(){st=this,Et=this,To!==this.id&&(To=null);{Xe=ln=null;return}}get_record(e){var r,s;for(var t=(r=this.records)==null?void 0:r.get(e),i=this.folded.length;t===void 0&&i--;)t=(s=this.folded[i].records)==null?void 0:s.get(e);return t}mark(e,t,i=null){var r=e.reactions;if(r!==null){var s=Gs(),a=r.length;if(Eo+=a,Eo>1e5&&Gi===null&&(Gi=new Set),Gi!==null){if(Gi.has(e))return;Gi.add(e)}for(var o=0;o<a;o++){var l=r[o],c=l.f;if(!(!s&&l===ht)){var u=(c&It)===0;if((c&Ze)!==0){u&&En(l,t);var f=l;ln==null||ln.delete(f),this.mark(f,tn,i)}else if(u){var d=l;(c&kn)!==0&&on!==null&&(En(d,t),on.add(d)),i!==null?(En(d,t),i.push(d)):this.schedule(d,t)}}}}}schedule(e,t){if(gl=e,Et!==null&&Et!==this&&e!==Ke){He(this,we,gs).call(this,e,(e.f&$r)!==0?t:tn);return}if(js!==this&&Ke===null){if(this.prev!==null||this.next!==null||this.is_fork){He(this,we,gs).call(this,e,tn);return}t=tn}He(this,we,yl).call(this,e,t)}};Ns=new WeakMap,Fs=new WeakMap,Mn=new WeakMap,Vn=new WeakMap,Hr=new WeakMap,Ln=new WeakMap,Dn=new WeakMap,Ai=new WeakMap,wi=new WeakMap,Ec=new WeakMap,no=new WeakMap,we=new WeakSet,vl=function(){return!1},La=function(e){return K(this,Ai).has(e)||(e.f&nn)!==0&&!K(this,wi).has(e)},nf=function(){var e=[];for(const s of K(this,Dn))if(!((s.f&Wt)!==0||(s.f&(It|tn))===0)){for(var t=s,i=!1;t.parent!==null;){t=t.parent;var r=t.f;if((r&(ci|dn))!==0){if((r&Ht)===0){i=!0;break}t.f^=Ht}}i||e.push(t)}return Yt(this,Dn,[]),e},xl=function(){var t;for(var e=this;e!==null;)e=He(t=e,we,rf).call(t)},rf=function(){var _,g,m,h;if(st=js=this,K(this,Vn).length>0){for(const S of K(this,Vn)){var e=K(this,Mn).get(S)??0;e<=1?K(this,Mn).delete(S):K(this,Mn).set(S,e-1)}K(this,Vn).length=0}if(tt==null||tt.derived_cache.clear(),this.started=!0,To=this.id,K(this,Ln).size>0){for(const[S,E]of K(this,Ln))He(this,we,yl).call(this,S,E);K(this,Ln).clear()}this.activate();for(var t=ys=[],i=[],r=Es=[];K(this,Dn).length>0;){du++>1e3&&(He(this,we,vs).call(this),Rd());for(const S of He(this,we,nf).call(this))try{He(this,we,sf).call(this,S,t,i)}catch(E){throw Tl(S,!0),He(this,we,vl).call(this)||this.discard(),E}if(K(this,Dn).length>0){for(const S of i)K(this,Dn).push(S);for(const S of t)K(this,Dn).push(S);i.length=0,t.length=0}}if(st=null,r.length>0){var s=io.ensure();for(const S of r)(S.f&Ht)===0&&s.schedule(S,tn)}if(ys=null,Es=null,this.merge_requests.size>0){const S=Array.from(this.merge_requests,xd).filter(E=>E!==this&&E.linked&&!E.is_fork).sort((E,y)=>E.id-y.id);if(this.merge_requests.clear(),S.length>0){He(this,we,Ki).call(this,i),He(this,we,Ki).call(this,t);for(var a=this,o=S.length;o--;){var l=S[o];l!==a&&(He(_=l,we,Ml).call(_,a),a=l)}return a}}if(He(this,we,vl).call(this)){He(this,we,Ki).call(this,i),He(this,we,Ki).call(this,t);for(const S of K(this,Ai))Tl(S);return r.length>0?st:null}const c=He(this,we,af).call(this);if(c)return He(this,we,Ki).call(this,i),He(this,we,Ki).call(this,t),He(g=c,we,Ml).call(g,this),c;He(this,we,El).call(this,!0),He(this,we,Sl).call(this,K(this,Ns));var u=Qs,f=Ei;try{Qs=!0;var d=pu(i);pu(t,d)}finally{Qs=u,Ei=f}(m=K(this,Hr))==null||m.resolve();var p=st;if(K(this,Mn).size===0&&(K(this,Dn).length===0||p!==null)&&He(this,we,vs).call(this),p!==null&&tt!==null)for(const[S,E]of tt.reverted_values)((h=p.previous.get(S))==null?void 0:h.wv)!==E.wv&&tt.reverted_values.delete(S);return p},Ed=function(e){},sf=function(e,t,i){e.f^=Ht;for(var r=e.first;r!==null;){var s=r.f,a=(s&(dn|ci))!==0,o=a&&(s&Ht)!==0,l=o||(s&(Kt|za))!==0||He(this,we,La).call(this,r);if(!l&&r.fn!==null){a?r.f^=Ht:(s&fr)!==0?t.push(r):Bc(r)&&Us(r);var c=r.first;if(c!==null){r=c;continue}}for(;r!==null;){var u=r.next;if(u!==null){r=u;break}r=r.parent}}},af=function(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&He(this,we,of).call(this,e))return e;return null},of=function(e){for(const t of this.current.keys())if(e.current.has(t))return!0;return!1},Ml=function(e){var i,r,s;for(const a of e.merge_requests)this.merge_requests.add(a);e.merge_requests.clear();for(const[a,o]of e.current){if(!this.previous.has(a)){const l=e.previous.get(a);l&&this.previous.set(a,l)}this.current.set(a,o)}for(const[a,o]of e.async_deriveds){const l=this.async_deriveds.get(a);l&&l!==o&&o.promise.then(l.resolve,l.reject),this.async_deriveds.set(a,o)}for(const[a,o]of e.records??[])(a.f&kn)===0&&((i=this.records)==null||i.get(a),(this.records??(this.records=new Map)).set(a,o),(r=e.records)==null||r.delete(a));if(e.async_deriveds.clear(),K(e,Mn).size>0){for(const[a,o]of K(e,Mn))K(this,Mn).set(a,(K(this,Mn).get(a)??0)+o);K(e,Mn).clear()}if(K(e,Vn).length>0){for(const a of K(e,Vn))K(this,Vn).push(a);K(e,Vn).length=0}if(K(e,Ln).size>0){for(const[a,o]of K(e,Ln))He(this,we,gs).call(this,a,o);K(e,Ln).clear()}const t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,He(s=e,we,vs).call(s)},gs=function(e,t){(t===It||K(this,Ln).get(e)!==It)&&K(this,Ln).set(e,t)},Ki=function(e){for(var t=0;t<e.length;t+=1){var i=e[t],r=i.f&(It|tn);r!==0&&(He(this,we,gs).call(this,i,i.dv===null?tn:r),En(i,Ht))}},Td=function(){},Sl=function(e){ss(()=>{for(const[i,r]of e){if(r===null){i(this);continue}var t=Va();for(const[s,a]of r)t.reverted_values.has(s)&&t.reverted_values.set(s,a);try{i(this)}finally{tt=t.parent}}}),e.clear()},yl=function(e,t){(e.f&It)===0&&En(e,t),K(this,Dn).push(e)},El=function(e=!1){var r,s;var t=this.records;if(t!==null){this.records=null;for(const[a,o]of t)if((a.f&(Ze|Wt))===0){var i=(a.f&Pi)!==0&&Su(o)&&!Su(a);if(e&&!i&&(If(a,o),(a.f&Pi)!==0))for(let l=Li;l!==null;l=l.next)l!==this&&!((r=l.records)!=null&&r.has(a))&&((s=l.async_deriveds.get(a))==null||s.reject(hu));dp(a)}}},bd=function(){},vs=function(){if(this.linked){var e=this.prev,t=this.next;e===null?Li=t:e.next=t,t===null?_r=e:t.prev=e,this.linked=!1,He(this,we,El).call(this)}};let Bi=io,Ad=null;function wd(n){var e=Ss,t=Et!==st?Et:null;Ss=!0;try{for(var i;;){if(_d(),st===null)return i;st.flush()}}finally{Ss=e,Et=t}}function Rd(){try{cd()}catch(n){fo(n,gl)}}var Qs=!1,Ei=null;let on=null,Sn=null;function Cd(n){if((n.f&(fr|Oi))!==fr)return!1;for(var e=n.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(n),!0;return!1}function pu(n,e=null){var t=n.length;if(t===0)return e;for(var i=0;i<t;){var r=n[i++];if((r.f&(Wt|Kt))===0&&!(st!=null&&st.is_skipped(r))&&!Cd(r)&&Bc(r)){on=new Set;var s=Ls;if(Us(r),r.edges===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Sf(r),(on==null?void 0:on.size)>0){var a=tt;e!==null&&Va(e);var o=Sn;Sn=new Map(e);try{for(const c of on){if((c.f&(Wt|Kt))!==0||st!=null&&st.is_skipped(c))continue;const u=[c];let f=c.parent;for(;f!==null;)on.has(f)&&(on.delete(f),u.push(f)),f=f.parent;for(let d=u.length-1;d>=0;d--){const p=u[d];(p.f&(Wt|Kt))!==0||st!=null&&st.is_skipped(p)||Us(p)}}}finally{Sn=o,on==null||on.clear(),tt=a}}if(Ls!==s&&st!==null&&Ei!==null)for(const c of Ei){var l=st.current.get(c);l!==void 0&&l.wv>s&&(e??(e=new Map)).set(c,l)}}Ei==null||Ei.clear()}return on=null,e}function Pd(n,e){for(var t=n.next;t!==null&&(t.is_fork||!t.current.has(e));)t=t.next;return t}function Ld(n,e){Nc(),n.v=e.v,n.wv=e.wv,n.f=e.e?n.f|pn:n.f&~pn,(n.f&Ze)!==0&&(n.f|=Tn,Vs(n))}function Tl(n,e=!1){if(!(!e&&(n.f&dn)!==0&&(n.f&Ht)!==0)){En(n,Ht);for(var t=n.first;t!==null;)Tl(t,e),t=t.next}}function Ga(n,e){var t={f:0,v:n,reactions:null,equals:q1,rv:0,wv:0};return t}function Vt(n,e){const t=Ga(n);return rp(t),t}function lf(n,e=!1,t=!0){var r;const i=Ga(n);return e||(i.equals=Y1),Hs&&t&&xt!==null&&xt.l!==null&&((r=xt.l).s??(r.s=[])).push(i),i}function Ts(n){Ke!==null&&(!Fn||(Ke.f&za)!==0)&&Gs()&&(Ke.f&(Ze|kn|Pi|za))!==0&&($n===null||!$n.has(n))&&hd()}function gt(n,e,t=!1){return Ts(n),Si(n,e,t)}function Si(n,e,t=!1){let i=t?Ti(e):e;return Wa(n,i,Es)}function Dd(n,e){return Ts(n),Wa(n,e,Es)}function Wa(n,e,t=null){var i=n.equals(e)&&(n.f&pn)===0,r=Xe==null?void 0:Xe.get(n);if(!i||r!==void 0&&(r.e||!n.equals.call(r,e))){var s=Bi.ensure();(n.f&(Ze|It|Tn))===(Ze|It)&&co(n),s.capture(n,e,i,!1,t),Gs()&&ht!==null&&(ht.f&Ht)!==0&&(ht.f&(dn|ci))===0&&(xn===null?sp([n]):xn.push(n))}else pi&&tf(n);return e}function Ud(n,e=1){var t=ce(n),i=e===1?t++:t--;return Dd(n,t),i}function mu(n){Si(n,n.v+1)}function bo(n){return((Xe==null?void 0:Xe.get(n))??n).v}function _u(n){var e=pi&&n.wv<=ho?tt==null?void 0:tt.reverted_values.get(n):void 0;return(e??(Xe==null?void 0:Xe.get(n))??n).v}function Ti(n){if(typeof n!="object"||n===null||Or in n||W1 in n)return n;const e=Ac(n);if(e!==Vh&&e!==Gh)return n;var t=new Map,i=z1(n),r=Vt(0),s=ur,a=l=>{if(ur===s)return l();var c=Ke,u=ur;Kn(null),Mu(s);var f=l();return Kn(c),Mu(u),f};i&&t.set("length",Vt(n.length));var o=(l,c)=>a(()=>{var u=c!=null&&c.writable?c.value:Jt,f=Vt(u);try{f.v=Ti(u)}catch{}return f});return new Proxy(n,{defineProperty(l,c,u){(!("value"in u)||u.configurable===!1||u.enumerable===!1||u.writable===!1)&&ud(),Ts(r);var f=t.get(c);return f===void 0?a(()=>{var d=Vt(u.value);return t.set(c,d),d}):Si(f,u.value,!0),!0},deleteProperty(l,c){Ts(r);var u=t.get(c);return u===void 0&&c in l&&(u=o(c,Qi(l,c)),t.set(c,u)),u!==void 0&&(Si(u,Jt),mu(r)),!0},get(l,c,u){var _;if(c===Or)return n;var f=t.get(c),d=c in l;if(f===void 0&&(!d||(_=Qi(l,c))!=null&&_.writable)&&(f=a(()=>{var g=Ti(d?l[c]:Jt),m=Vt(g);return m}),t.set(c,f)),f!==void 0){var p=ce(f);return p===Jt?void 0:p}return Reflect.get(l,c,u)},getOwnPropertyDescriptor(l,c){var p;(p=this.has)==null||p.call(this,l,c);var u=Reflect.getOwnPropertyDescriptor(l,c),f=t.get(c);if(f!==void 0){var d=ce(f);if(d===Jt)return;if(u&&"value"in u)u.value=d;else return{enumerable:!0,configurable:!0,value:d,writable:!0}}return u},has(l,c){var p;if(c===Or)return!0;var u=t.get(c),f=u===void 0&&Reflect.has(l,c);if(u!==void 0||(ht!==null||Ke!==null)&&(!f||(p=Qi(l,c))!=null&&p.writable)){u===void 0&&(u=a(()=>{var _=f?Ti(l[c]):Jt,g=Vt(_);return g}),t.set(c,u));var d=ce(u);return d!==Jt}return f},set(l,c,u,f){Ts(r);var d=t.get(c),p=c in l;if(i&&c==="length")for(var _=u;_<bo(d);_+=1){var g=t.get(_+"");g===void 0&&_ in l&&(g=o(_+"",Qi(l,_)),t.set(_+"",g)),g!==void 0&&Si(g,Jt)}var m=Qi(l,c);if(d===void 0)(!p||m!=null&&m.writable)&&(d=o(c,m),Si(d,Ti(u)),t.set(c,d));else{p=bo(d)!==Jt;var h=a(()=>Ti(u));Si(d,h)}if(m!=null&&m.set&&m.set.call(f,u),!p){if(i&&typeof c=="string"){var S=t.get("length"),E=Number(c);Number.isInteger(E)&&E>=bo(S)&&Si(S,E+1)}mu(r)}return!0},ownKeys(l){ce(r);var c=Reflect.ownKeys(l).filter(d=>{var p=t.get(d);return p===void 0||_u(p)!==Jt});for(var[u,f]of t)_u(f)!==Jt&&!(u in l)&&c.push(u);return c},setPrototypeOf(){fd()}})}var gu,cf=$1,uf=$1;function Id(){if(gu===void 0){gu=window;var n=Element.prototype,e=Node.prototype,t=Text.prototype;cf=Qi(e,"firstChild").get,uf=Qi(e,"nextSibling").get,fu(n)&&(n[pl]=void 0,n[Ca]=null,n[ml]=void 0,n.__e=void 0),fu(t)&&(t[_s]=void 0)}}function Cs(){return document.createTextNode("")}function Ps(n){return cf.call(n)}function Ws(n){return uf.call(n)}function ut(n,e){return Ps(n)}function Nd(n,e=!1){{var t=Ps(n);return zd(t)&&_f(t)===""?Ws(t):t}}function Ut(n,e=!1){return Ps(n)}function We(n,e=1,t=!1){let i=n;for(;e--;)i=Ws(i);return i}function Fd(n){n.textContent=""}function ff(){if(Sn===null)return!1;var n=ht.f;return(n&Oi)!==0}function Od(n,e,t){return t?document.createElement(n,{is:t}):document.createElement(n)}function bl(){return document.createDocumentFragment()}function Bd(n,e,t=""){if(e.startsWith("xlink:")){n.setAttributeNS("http://www.w3.org/1999/xlink",e,t);return}return n.setAttribute(e,t)}function zd(n){return n instanceof Comment}function hf(n){return n.nodeName}function df(n){return n.lastChild}function pf(n){return n.parentNode}function Jr(n,e){return n.appendChild(e)}function uo(n,e){n.before(e)}function mf(n){n.remove()}function kd(n,e){return n.removeChild(e)}function Hd(n,e){n.nodeValue=e}function _f(n){return n.nodeValue}function Vd(n,e){return n.getAttribute(e)}function Lc(n,e){n.removeAttribute(e)}function Gd(n,e){n.innerHTML=e}function Wd(n,e){return document.importNode(n,e)}function gf(n,e,t,i){n.addEventListener(e,t,i)}function Xd(n,e,t,i){n.removeEventListener(e,t,i)}function qd(n,e){n.style.cssText=e}function Yd(n,e,t){n.classList.toggle(e,t)}function $d(n){var e=ht;if(e===null)return n;if((e.f&Oi)===0&&(e.f&fr)===0)throw n;fo(n,e)}function fo(n,e){if(n===X1)throw n;if(!(e!==null&&(e.f&Wt)!==0)){for(;e!==null;){if((e.f&V1)!==0&&(e.f&(Wt|ws))===0){if((e.f&Oi)===0)throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function vf(n){ht===null&&(Ke===null&&ld(),od()),pi&&ad()}function Jd(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function di(n,e){var t=ht;t!==null&&(t.f&Kt)!==0&&(n|=Kt);var i={ctx:xt,deps:null,dv:null,edges:null,nodes:null,f:n|It|Ft,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null,r:j1},r=i;if((n&fr)!==0)ys!==null?ys.push(i):Bi.ensure().schedule(i,It);else if(e!==null){try{Us(i)}catch(a){throw Hn(i),a}r.edges===null&&r.teardown===null&&r.nodes===null&&r.first===r.last&&(r.f&ks)===0&&(r=r.first,(n&kn)!==0&&(n&Yr)!==0&&r!==null&&(r.f|=Yr))}if(r!==null&&(r.parent=t,t!==null&&Jd(r,t),Ke!==null&&(Ke.f&Ze)!==0&&(n&ci)===0)){var s=Ke;(s.effects??(s.effects=[])).push(r)}return i}function Kd(){return Ke!==null&&!Fn}function Zd(n){const e=di(ao,null);return En(e,Ht),e.teardown=n,e}function Xa(n){vf();var e=ht.f,t=!Ke&&(e&dn)!==0&&xt!==null&&!xt.i;if(t){var i=xt;(i.e??(i.e=[])).push(n)}else return xf(n)}function xf(n){return di(fr|G1,n)}function jd(n){return vf(),di(ao|G1,n)}function Qd(n){Bi.ensure();const e=di(ci|ks,n);return(t={})=>new Promise(i=>{t.outro?Kr(e,()=>{Hn(e),i(void 0)}):(Hn(e),i(void 0))})}function ep(n){return di(fr,n)}function Dc(n,e=0){return di(ao|e,n)}function yn(n,e=[],t=[],i=[]){vd(i,e,t,r=>{di(ao,()=>{n(...r.map(ce))})})}function Uc(n,e=0){var t=di(kn|e,n);return t}function Di(n){return di(dn|ks,n)}function Mf(n){var e=n.teardown;if(e!==null){const t=pi,i=ho,r=tt,s=Ke;xu(!0),Kn(null);try{e.call(null)}catch(a){fo(a,n.parent)}finally{xu(t,i),_l(r),Kn(s)}}}function Ic(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){var i=t.next;(t.f&ci)!==0?t.parent=null:Hn(t,e),t=i}}function tp(n){for(var e=n.first;e!==null;){var t=e.next;(e.f&dn)===0&&Hn(e),e=t}}function Hn(n,e=!0){var t=!1;try{(e||(n.f&$h)!==0)&&n.nodes!==null&&n.nodes.end!==null&&(np(n.nodes.start,n.nodes.end),t=!0),n.f|=ws,Ic(n,e&&!t),zc(n);var i=n.nodes&&n.nodes.t;if(i!==null)for(const s of i)s.stop();Mf(n)}finally{}n.f^=ws,n.f|=Wt;var r=n.parent;r!==null&&r.first!==null&&Sf(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.dv=n.edges=n.fn=n.nodes=n.ac=n.b=n.r=null}function np(n,e){for(;n!==null;){var t=n===e?null:Ws(n);mf(n),n=t}}function Sf(n){var e=n.parent,t=n.prev,i=n.next;t!==null&&(t.next=i),i!==null&&(i.prev=t),e!==null&&(e.first===n&&(e.first=i),e.last===n&&(e.last=t))}function Kr(n,e,t=!0){var i=[];n.f|=wc,yf(n,i,!0);var r=()=>{t&&Hn(n),e&&e()},s=i.length;if(s>0){var a=tt,o=()=>{if(!--s){var c=tt;try{a&&(a.derived_cache.clear(),_l(a)),r()}finally{a&&_l(c)}}};for(var l of i)l.out(o)}else r()}function yf(n,e,t){if((n.f&Kt)===0){n.f^=Kt;var i=n.nodes&&n.nodes.t;if(i!==null)for(const o of i)(o.is_global||t)&&e.push(o);for(var r=n.first;r!==null;){var s=r.next;if((r.f&ci)===0){var a=(r.f&Yr)!==0||(r.f&dn)!==0&&(n.f&kn)!==0;yf(r,e,a?t:!1)}r=s}}}function qa(n){n.f&=~wc,Ef(n,!0)}function Ef(n,e){if((n.f&wc)===0&&(n.f&Kt)!==0){n.f^=Kt;var t=J1;((n.f&Ht)===0||t)&&Bi.ensure().schedule(n,tn);for(var i=n.first;i!==null;){var r=i.next,s=(i.f&Yr)!==0||(i.f&dn)!==0;Ef(i,s?e:!1),i=r}var a=n.nodes&&n.nodes.t;if(a!==null)for(const o of a)(o.is_global||e)&&o.in()}}function Tf(n,e){if(n.nodes)try{for(var t=n.nodes.start,i=n.nodes.end;t!==null;){var r=t===i?null:Ws(t);Jr(e,t),t=r}}finally{}}let vu=!1;function ip(){vu||(vu=!0,gf(document,"reset",n=>{Promise.resolve().then(()=>{var e;if(!n.defaultPrevented)for(const t of n.target.elements)(e=t[Pa])==null||e.call(t)})},{capture:!0}))}function bf(n){var e=Ke,t=ht;Kn(null),zi(null);try{return n()}finally{Kn(e),zi(t)}}function Af(n,e,t,i=t){n.addEventListener(e,()=>bf(t));const r=n[Pa];r?n[Pa]=()=>{r(),i(!0)}:n[Pa]=()=>i(!0),ip()}let pi=!1,ho=0;function xu(n,e=Ls){pi=n,ho=e}let wf={v:void 0,wv:0,e:!1,assigned:!1},Ke=null,Fn=!1;function Kn(n){Ke=n}let ht=null;function zi(n){ht=n}let $n=null;function rp(n){Ke!==null&&((Ke.f&$r)!==0||(Ke.f&Ze)!==0)&&($n??($n=new Set)).add(n)}let bt=null,hn=0,Ui=null,xn=null;function sp(n){xn=n}let Ls=1,ir=0,ur=ir;function Mu(n){ur=n}let Jn=0,Gt=null,Ds=0;function Nc(){Jn!==0&&(Gt==null||Gt.clear(),Ds++)}function ap(){Jn=0,Gt=null}function op(n){if(Gt!==null){var e=Gt.get(n);if(e&&e.entry.wv===e.wv)return e.entry}}function lp(n,e,t){Gt!==null&&t===Ds&&Gt.set(n,{entry:e,wv:e.wv})}function Fc(n=!1){return n||Nc(),++Ls}function Rf(n){return Xe===null?(Rs(n),n.wv):(n.f&Ze)!==0?Ha(n).wv:(Xe.get(n)??n).wv}function Ya(n,e){if(n!==null){Jn!==0&&Xe!==null&&(Jn+=e.length,Jn>1e5&&(Gt??(Gt=new Map)));for(var t=0;t<e.length;t++)if(Rf(n[t])!==e[t])return!1}return!0}function Oc(n,e,t=null){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];if((r.f&Ze)===0){if(Rf(r)>e)return!0;continue}var s=r;if(Xe===null?Rs(r):s=Ha(r),s.wv>e){var a=s===r?(r.f&Tn)!==0:!("dv"in s);if(a)return!0;if(t===null)t=new Set;else if(t.has(s))continue;if(Oc(s.deps,e,t))return!0;t.add(s)}}return!1}function Cf(n){return(n.f&(kn|Pi))!==0&&(Et==null?void 0:Et.get_record(n))||n}function Bc(n){var e=n.f;if((e&(It|tn))===0)return!1;if((e&Tn)!==0){if(Oc(n.deps,n.wv))return!0}else{if((e&It)!==0)return!0;var t=Cf(n),i=t.deps,r=t.dv;if(r===null)return!0;if(Xe===null){var s=Jn!==0,a=Ds;if(s&&(Jn+=r.length,Jn>1e5&&(Gt??(Gt=new Map),(e&Ft)===0&&Gt.get(n)===null)))return!1;for(var o=0,l=r.length;o<l;o++){var c=i[o];if(Rs(c),c.wv!==r[o])return!0}s&&(e&(Ft|Ze))===Ze&&a===Ds&&(Gt==null||Gt.set(n,null))}else if(!Ya(i,r))return!0}return(e&Ft)!==0&&En(n,Ht),!1}function Pf(n,e,t){var i=n.reactions;if(i!==null&&!($n!==null&&$n.has(n)))for(var r=0;r<i.length;r++){var s=i[r];if((s.f&Ze)!==0){var a=s;if(t??(t=new Set),t.has(a))continue;t.add(a),Pf(a,e,t)}else if(e===s){var o=st;o.schedule(e,t===void 0?It:tn)}}}let yi=null;function Su({deps:n,dv:e}){return e===null||e.some((t,i)=>n[i].wv!==t)}function cp(n){return(n&Pi)===0&&(n&(kn|Oi))!==(kn|Oi)?!1:Et!==null&&Et===st}function Lf(n){var e=bt,t=hn,i=Ui,r=xn,s=Ke,a=$n,o=xt,l=Fn,c=ur,u=n.f;bt=null,hn=0,Ui=null,xn=null,Ke=(u&(dn|ci))===0?n:null,$n=null,ka(n.ctx),Fn=!1,ur=++ir;var f=yi;yi=null;try{n.f|=$r;var d=n.fn,p=d();if(n.f|=Oi,yu(n,u,p,!1),Gs()&&xn!==null&&!Fn&&(bt!==null||hn>0)&&(n.f&(Ze|tn|It))===0)for(var _=0;_<xn.length;_++)Pf(xn[_],n);if(s!==null&&s!==n){if(ir++,s.deps!==null)for(let m=0;m<t;m+=1)s.deps[m].rv=ir;if(e!==null)for(const m of e)m.rv=ir;xn!==null&&(r===null?r=xn:r.push(...xn))}return p}catch(m){var g=m;try{g=$d(m)}finally{yu(n,u,g,g===m)}return g}finally{yi==null||yi.signal,n.f^=$r,bt=e,hn=t,Ui=i,xn=r,Ke=s,$n=a,ka(o),Fn=l,ur=c,yi=f}}function yu(n,e,t,i){var r=n.deps,s=hn+(bt===null?0:bt.length),a=n.dv;if((n.f&Wt)===0){if((e&Ze)!==0&&pi){for(var o=0,l=0;l<s;l++){var c=l<hn?r[l]:bt[l-hn];o=Math.max(o,zf(c))}wf={v:t,wv:o,e:i,assigned:(e&Tn)!==0};return}if((e&Ze)!==0&&Xe===null&&Li!==null&&Li.next!==null&&Uf(n,e),bt===null&&Xe===null&&a!==null&&s===(r==null?void 0:r.length)&&n.edges===r&&(e&(kn|Pi))===0){for(var u=0;u<s;u++)a[u]=r[u].wv;a.length!==s&&(a.length=s),(e&Ze)!==0&&Df(n,t,i);return}up(n,e,s,t,i)}}function Df(n,e,t){var i=n.f&~Tn;(t||(i&pn)!==0||!n.equals(e))&&(n.v=e,n.wv=Fc(!0),i=t?i|pn:i&~pn),n.f=i,Vs(n)}function up(n,e,t,i,r){var E,y,R;var s=cp(e);if(Xe!==null&&(e&Ze)!==0){var a=Xe.get(n);a!==void 0&&a.wv!==n.wv&&(s=!0)}var o=n.deps,l=o;(bt!==null||hn!==(o==null?void 0:o.length))&&(l=hn===0?bt:o.slice(0,hn).concat(bt??[]));for(var c=!s&&Xe===null&&n.dv!==null?n.dv:[],u=0;u<t;u++){var f=l[u];c[u]=fp(f),Xe!==null&&(e&Ze)!==0&&(c[u]!==f.wv||(f.f&(Ze|Ht))===Ze)&&(s=!0)}c.length!==t&&(c.length=t),!s&&Xe!==null&&(e&Ze)!==0&&Uf(n,e);var d=s||Nf(n),p=Kd()&&(n.f&Ft)!==0,_=n.edges;if(s&&_!==null){if(bt!==null){n.edges=_=_.slice();for(f of bt)rs.call(_,f)||(_.push(f),p&&(f.reactions??(f.reactions=[])).push(n))}}else if(!d&&_===o){if(_!==null)for(u=hn;u<_.length;u++)$a(n,_[u]);if(p&&bt!==null)for(f of bt)(f.reactions??(f.reactions=[])).push(n);n.edges=l}else{var g=new Set(l);if(d)for(var m=Li;m!==null;m=m.next)for(f of((y=(E=m.records)==null?void 0:E.get(n))==null?void 0:y.deps)??[])g.add(f);var h=d?Array.from(g):l;for(f of _??[])g.delete(f)||$a(n,f);if(p)for(f of g)(f.reactions??(f.reactions=[])).push(n);n.edges=h}if(s){var S=Et;(S.records??(S.records=new Map)).set(n,(e&Ze)!==0?{deps:l,dv:c,v:i,e:r,wv:hp(n,S,i,r),ac:yi}:{deps:l,dv:c,ac:yi})}else n.deps=l,n.dv=c,(e&Ze)!==0&&(Df(n,i,r),(R=Et==null?void 0:Et.records)==null||R.delete(n))}function Uf(n,e){var s;var t=n.dv;if(!(t===null||t.length===0||(e&Tn)!==0))for(var i,r=Li;r!==null;r=r.next)r!==Et&&!((s=r.records)!=null&&s.has(n))&&(i??(i={deps:n.deps,dv:t.slice(),v:n.v,wv:n.wv,e:(e&pn)!==0}),(r.records??(r.records=new Map)).set(n,i))}function fp(n){if(Xe===null)return n.wv;if((n.f&Ze)!==0){var e=ln,t=e.get(n);return t!==void 0?t.wv:(Ui==null?void 0:Ui.get(n))??-1}return(Xe.get(n)??n).wv}function hp(n,e,t,i){if(!i){var r=e.get_record(n);if(r!==void 0&&!r.e&&n.equals.call(r,t))return r.wv;if((n.f&pn)===0&&n.equals(t))return n.wv}return Fc(!0)}function If(n,e){if(n.deps=e.deps,n.dv=(n.f&Ze)!==0?e.dv.slice():e.dv,(n.f&Ze)!==0){var t=n;t.v=e.v,t.wv=e.wv,t.f=(e.e?t.f|pn:t.f&~pn)&~Tn,Vs(t)}n.ac=e.ac??null,e.ac=null}function Nf(n){var t;for(var e=Li;e!==null;e=e.next)if((t=e.records)!=null&&t.has(n))return!0;return!1}function dp(n){var e=n.edges,t=n.deps;if(!(e===t||Nf(n))){for(var i of e)(t===null||!rs.call(t,i))&&$a(n,i);n.edges=t}}function Ff(n,e){var t=n.reactions??(n.reactions=[]);rs.call(t,e)||t.push(e)}function $a(n,e){let t=e.reactions;if(t!==null){var i=Hh.call(t,n);if(i!==-1){var r=t.length-1;r===0?t=e.reactions=null:(t[i]=t[r],t.pop())}}if(t===null&&(e.f&Ze)!==0&&(bt===null||!rs.call(bt,e))){var s=e;(s.f&Ft)!==0&&(s.f^=Ft,ln==null||ln.delete(s)),s.v!==Jt&&Vs(s),Sd(s),zc(s)}}function zc(n){var e=n.edges;if(e!==null)for(var t=0;t<e.length;t++)$a(n,e[t])}function Us(n){var e=n.f;if((e&Wt)===0){En(n,Ht);var t=ht;ht=n;try{(e&(kn|Yh))!==0?tp(n):Ic(n),Mf(n);var i=Lf(n);n.teardown=typeof i=="function"?i:null,n.wv=Ls;var r;B1&&pd&&(n.f&It)!==0&&n.edges}finally{ht=t}}}async function pp(){await Promise.resolve(),wd()}function ce(n){var e=n.f,t=(e&Ze)!==0,i=!1,r=null;if(Ke!==null&&!Fn){var s=ht!==null&&(ht.f&Wt)!==0;if(!s&&($n===null||!$n.has(n))){i=t&&(n.f&Ft)===0&&(Ke.f&Ft)!==0;var a=Ke.deps;if((Ke.f&$r)!==0)n.rv<ir&&(n.rv=ir,bt===null&&a!==null&&a[hn]===n?hn++:bt===null?bt=[n]:bt.push(n));else{r=Ke;var o=Ke.edges;(o===null||!rs.call(o,n))&&(Ke.edges=o===null?[n]:[...o,n]),Ff(n,Ke)}}}if(pi){var l=Bf(n);if(l!==void 0){if(l.e)throw l.v;return l.v}}var c;if(t){var u=n,f=(u.f&Oi)===0;if(i&&(u.f|=Ft),(e&Ft)===0&&!f&&Jn===0){Jn=1;try{Xe===null?Rs(u):c=Ha(u)}finally{ap()}}else Xe===null?Rs(u):c=Ha(u);if(c!==void 0&&(u.f&Ft)===0&&Ke!==null&&!Fn&&(Ke.f&$r)!==0){var d=(Ui??(Ui=new Map)).get(u);Ui.set(u,d===void 0||d===c.wv?c.wv:-1)}i&&!f&&(ef(u),Of(u))}else Xe!==null&&(c=Xe.get(n));if(r!==null&&mp(r,n,c===void 0?n.wv:c.wv),c!==void 0&&c!==n){if(c.e)throw c.v;return c.v}if((n.f&pn)!==0)throw n.v;return n.v}function mp(n,e,t){var i=Cf(n),r=i.deps;i.dv!==null&&(r===null||!rs.call(r,e))&&(i.deps=r===null?[e]:[...r,e],i.dv.push(t))}function Of(n){if(n.f|=Ft,n.edges!==null)for(const e of n.edges)Ff(e,n),(e.f&Ze)!==0&&(e.f&Ft)===0&&(ef(e),Of(e))}function Bf(n){var e=n.wv>ho||tt==null?void 0:tt.reverted_values.get(n);if((n.f&Ze)===0)return e;var t=n,i=(tt??Va()).derived_cache,r=i.get(t);if(r!==void 0)return r;var s=e??(Xe==null?void 0:Xe.get(t)),a=s===void 0?(t.f&Tn)!==0:s.assigned,o=s===void 0&&!a?t.dv:null,l=t.deps??[],c=a||o!==null,u=(o==null?void 0:o.length)??l.length;s??(s={v:t.v,wv:t.wv,e:(t.f&pn)!==0,assigned:(t.f&Tn)!==0});for(var f=0;c&&f<u;f++){var d=zf(l[f]);c=o===null?d<=s.wv:d===o[f]}return c?r=s:(co(t),r=wf,s.wv<r.wv&&!s.e&&!r.e&&t.equals.call(s,r.v)&&(r.wv=s.wv)),i.set(t,r),r}function zf(n){return(Bf(n)??(Xe==null?void 0:Xe.get(n))??n).wv}function ss(n){var e=Fn;try{return Fn=!0,n()}finally{Fn=e}}function _p(n){if(!(typeof n!="object"||!n||n instanceof EventTarget)){if(Or in n)Al(n);else if(!Array.isArray(n))for(let e in n){const t=n[e];typeof t=="object"&&t&&Or in t&&Al(t)}}}function Al(n,e=new Set){if(typeof n=="object"&&n!==null&&!(n instanceof EventTarget)&&!e.has(n)){e.add(n),n instanceof Date&&n.getTime();for(let i in n)try{Al(n[i],e)}catch{}const t=Ac(n);if(t!==Object.prototype&&t!==Array.prototype&&t!==Map.prototype&&t!==Set.prototype&&t!==Date.prototype){const i=H1(t);for(let r in i){const s=i[r].get;if(s)try{s.call(n)}catch{}}}}}const gp=["touchstart","touchmove"];function vp(n){return gp.includes(n)}const rr=Symbol("events"),Da=Symbol("propagation stopped at"),kf=new Set,wl=new Set;function xp(n,e,t,i={}){function r(...s){var a=s[0];if(i.capture||Cl.call(e,a),i.capture||a[Da]!==e)return bf(()=>t==null?void 0:t.call(this,a))}return gf(e,n,r,i),r}function Rl(n,e,t,i,r){var s={capture:i,passive:r},a=xp(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&Zd(()=>{Xd(e,n,a,s)})}function ai(n,e,t){(e[rr]??(e[rr]={}))[n]=t}function Hf(n){for(var e=0;e<n.length;e++)kf.add(n[e]);for(var t of wl)t(n)}const ea=new Map;function Mp(n){var e=new Set,t=i=>{for(var r=0;r<i.length;r++){var s=i[r];if(!e.has(s)){e.add(s);var a=vp(s);for(const c of[n,document]){var o=ea.get(c);o===void 0&&(o=new Map,ea.set(c,o));var l=o.get(s);l===void 0?(c.addEventListener(s,Cl,{passive:a}),o.set(s,1)):o.set(s,l+1)}}}};return t(so(kf)),wl.add(t),()=>{for(var i of e)for(const a of[n,document]){var r=ea.get(a),s=r.get(i);--s==0?(a.removeEventListener(i,Cl),r.delete(i),r.size===0&&ea.delete(a)):r.set(i,s)}wl.delete(t)}}let Ao=null,wo=!1;function Cl(n){var m,h;var e=this,t=n.cancelBubble;if(!(t&&n[Da]===e)){t||delete n[Da];var i=e.ownerDocument,r=n.type,s=((m=n.composedPath)==null?void 0:m.call(n))||[],a=s[0]||n.target;Ao=n,wo||(wo=!0,setTimeout(()=>{wo=!1,Ao=null}));var o=0,l=Ao===n&&n[rr];if(l){var c=s.indexOf(l);if(c!==-1&&(e===document||e===window)){n[rr]=e;return}var u=s.indexOf(e);if(u===-1)return;c<=u&&(o=c)}if(a=s[o]||n.target,a!==e){k1(n,"currentTarget",{configurable:!0,get(){return a||i}});var f=Ke,d=ht;Kn(null),zi(null);try{for(var p,_=[];a!==null&&a!==e;){try{var g=(h=a[rr])==null?void 0:h[r];g!=null&&(!a.disabled||n.target===a)&&g.call(a,n)}catch(S){p?_.push(S):p=S}if(n.cancelBubble){t||(n[Da]=e);break}o++,a=o<s.length?s[o]:null}if(p){for(let S of _)queueMicrotask(()=>{throw S});throw p}}finally{a=null,n[rr]=e,delete n.currentTarget,Kn(f),zi(d)}}}}var F1;const Ro=((F1=globalThis==null?void 0:globalThis.window)==null?void 0:F1.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function Sp(n){return(Ro==null?void 0:Ro.createHTML(n))??n}function yp(n){var e=Od("template");return Gd(e,Sp(n.replaceAll("<!>","<!---->"))),e.content}function Eu(n,e){var t=ht;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function mn(n,e){var t=(e&Qh)!==0,i,r=!n.startsWith("<!>");return()=>{i===void 0&&(i=yp(r?n:"<!>"+n),t||(i=Ps(i)));var s=Wd(i,!0);if(t){var a=Ps(s),o=df(s);Eu(a,o)}else Eu(s,s);return s}}function cn(n,e){n!==null&&uo(n,e)}var Ep=Yr|ks,Ri,Tc,Ci,Vr,Gn,Gr,Wr,lr,Xr,bc,qr,Xt,bp,Ap,Vf,Pl,wp,Ll,Gf,Rp;class Tp{constructor(e,t,i,r){et(this,Xt);Tt(this,"parent");Tt(this,"is_pending",!1);Tt(this,"transform_error");et(this,Ri);et(this,Tc,null);et(this,Ci);et(this,Vr);et(this,Gn);et(this,Gr,null);et(this,Wr,null);et(this,lr,null);et(this,Xr,null);Tt(this,"local_pending_count",0);et(this,bc,!1);et(this,qr,[]);Tt(this,"effect_pending",null);Tt(this,"effect_pending_subscriber",null);var s;Yt(this,Ri,e),Yt(this,Ci,t),Yt(this,Vr,a=>{var o=ht;o.b=this,o.f|=V1,i(a)}),this.parent=ht.b,this.transform_error=r??((s=this.parent)==null?void 0:s.transform_error)??(a=>a),Yt(this,Gn,Uc(()=>{He(this,Xt,Ll).call(this)},Ep))}defer_effect(e){K(this,qr).push(e)}is_ready(e){return e.is_boundary_ready(K(this,Gr))}reveal(){if(this.is_pending=!1,K(this,Wr)&&Kr(K(this,Wr),()=>{Yt(this,Wr,null)}),K(this,Xr))try{uo(K(this,Ri),K(this,Xr)),Yt(this,Xr,null)}finally{}}queue_effects(e){for(const t of K(this,qr))En(t,It),e.push(t);K(this,qr).length=0}update_effect_pending(e){}error(e){throw e}}Ri=new WeakMap,Tc=new WeakMap,Ci=new WeakMap,Vr=new WeakMap,Gn=new WeakMap,Gr=new WeakMap,Wr=new WeakMap,lr=new WeakMap,Xr=new WeakMap,bc=new WeakMap,qr=new WeakMap,Xt=new WeakSet,bp=function(){try{Yt(this,Gr,Di(()=>K(this,Vr).call(this,K(this,Ri))))}catch(e){this.error(e)}},Ap=function(e){const t=K(this,Ci).failed,{reset:i,invoke_onerror:r}=He(this,Xt,Vf).call(this,e);Z1(r),t&&Yt(this,lr,Di(()=>{t(K(this,Ri),()=>e,()=>i)}))},Vf=function(e){var t=!1,i=!1;const r=()=>{if(!He(this,Xt,Pl).call(this)){if(t){nd();return}t=!0,i&&dd(),K(this,lr)!==null&&Kr(K(this,lr),()=>{Yt(this,lr,null)}),He(this,Xt,Gf).call(this,()=>{He(this,Xt,Ll).call(this)})}};return{reset:r,invoke_onerror:()=>{var a,o;if(!He(this,Xt,Pl).call(this))try{i=!0,(o=(a=K(this,Ci)).onerror)==null||o.call(a,e,r),i=!1}catch(l){fo(l,K(this,Gn)&&K(this,Gn).parent)}}}},Pl=function(){return(K(this,Gn).f&(Wt|ws))!==0},wp=function(){K(this,Ci).pending},Ll=function(){try{this.local_pending_count=0,Yt(this,Gr,Di(()=>{K(this,Vr).call(this,K(this,Ri))}));const i=J1?K(this,Ci).pending:void 0;var e=Bi.ensure(),t;i&&this.is_ready(e)}catch(i){this.error(i)}},Gf=function(e){var t=ht,i=Ke,r=xt;zi(K(this,Gn)),Kn(K(this,Gn)),ka(K(this,Gn).ctx);try{return Bi.ensure(),e()}finally{zi(t),Kn(i),ka(r)}},Rp=function(e){};function Rt(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[_s]??(n[_s]=_f(n)))&&(n[_s]=t,Hd(n,`${t}`))}function Cp(n,e){return Pp(n,e)}function Pp(n,e){return Lp(n,e)}function Lp(n,{target:e,anchor:t,props:i={},events:r,context:s,intro:a=!0,transformError:o,renderer:l}){var c=void 0,u=Qd(()=>{var f=t??Jr(e,Cs());new Tp(f,{pending:()=>{}},p=>{oo({});var _=xt;s&&(_.c=s),r&&(i.$$events=r),c=n(p,i)||Cc(),lo()},o);var d=l?null:Mp(e);return()=>{if(d==null||d(),f!==t){var p=pf(f);p&&kd(p,f)}}});return Dp.set(c,u),c}let Dp=new WeakMap;var Wn,Xn,Un,cr,Os,ro,Bs,zs;class Up{constructor(e,t=!0){Tt(this,"anchor");et(this,Wn,new Map);et(this,Xn,new Map);et(this,Un,new Map);et(this,cr,new Set);et(this,Os,!0);et(this,ro,null);et(this,Bs,e=>{if(K(this,Wn).has(e))try{var t=K(this,Wn).get(e),i=K(this,Xn).get(t);if(i)qa(i),K(this,cr).delete(t);else{var r=K(this,Un).get(t);r&&(qa(r.effect),K(this,Xn).set(t,r.effect),K(this,Un).delete(t),mf(df(r.fragment)),uo(this.anchor,r.fragment),i=r.effect,i.f&=~nn)}K(this,zs).call(this,e);for(const[s,a]of K(this,Xn)){if(s===t||K(this,cr).has(s))continue;const o=()=>{if(Array.from(K(this,Wn).values()).includes(s)){var c=bl();Tf(a,c),Jr(c,Cs()),K(this,Un).set(s,{effect:a,fragment:c})}else Hn(a);K(this,cr).delete(s),K(this,Xn).delete(s)};K(this,Os)||!i?(K(this,cr).add(s),Kr(a,o,!1)):o()}}finally{}});et(this,zs,e=>{for(const i of K(this,Wn).keys())(i===e||!i.linked)&&K(this,Wn).delete(i);const t=Array.from(K(this,Wn).values());for(const[i,r]of K(this,Un))t.includes(i)||(Hn(r.effect),K(this,Un).delete(i))});this.anchor=e,Yt(this,Os,t),Yt(this,ro,j1)}ensure(e,t){var i=st,r=ff();if(t&&!K(this,Xn).has(e)&&!K(this,Un).has(e))if(r){var s=bl(),a=Cs();Jr(s,a);var o=Di(()=>t(a));o.f|=nn,i.unskip_new_effect(o),K(this,Un).set(e,{effect:o,fragment:s})}else K(this,Xn).set(e,Di(()=>t(this.anchor)));if(K(this,Wn).set(i,e),r){for(const[l,c]of K(this,Xn))l===e?i.unskip_effect(c):i.skip_effect(c);for(const[l,c]of K(this,Un))l===e?i.unskip_effect(c.effect):i.skip_effect(c.effect);i.oncommit(K(this,Bs)),i.ondiscard(K(this,zs))}else K(this,Bs).call(this,i)}}Wn=new WeakMap,Xn=new WeakMap,Un=new WeakMap,cr=new WeakMap,Os=new WeakMap,ro=new WeakMap,Bs=new WeakMap,zs=new WeakMap;function Dl(n,e,t=!1){var i=new Up(n),r=t?Yr:0;function s(a,o){i.ensure(a,o)}Uc(()=>{var a=!1;e((o,l=0)=>{a=!0,s(l,o)}),a||s(-1,null)},r)}const Tu=[...` 	
\r\f \v\uFEFF`];function Ip(n,e,t){var i=n==null?"":""+n;if(t){for(var r of Object.keys(t))if(t[r])i=i?i+" "+r:r;else if(i.length)for(var s=r.length,a=0;(a=i.indexOf(r,a))>=0;){var o=a+s;(a===0||Tu.includes(i[a-1]))&&(o===i.length||Tu.includes(i[o]))?i=(a===0?"":i.substring(0,a))+i.substring(o+1):a=o}}return i===""?null:i}function Np(n,e){return n==null?null:String(n)}function Dr(n,e){return e}function Fp(n,e,t){for(var i=[],r=e.length,s,a=0;a<r;a++){let u=e[a];Kr(u,()=>{if(s){if(s.pending.delete(u),s.done.add(u),s.pending.size===0){var f=n.outrogroups;Ul(n,so(s.done)),f.delete(s),f.size===0&&(n.outrogroups=null)}}else i.push(u)},!1)}if(i.length===r){var o=t!==null&&n.pending.size===0;if(o){var l=t,c=pf(l);Fd(c),Jr(c,l),n.items.clear()}Ul(n,e,!o)}else{s={pending:new Set(e),done:new Set(i)};for(const u of i)s.pending.delete(u);(n.outrogroups??(n.outrogroups=new Set)).add(s)}}function Wf(n){var e=new Set;for(const t of n.pending.values())for(const i of t)e.add(n.items.get(i).e);return e}function Ul(n,e,t=!0){for(var i=n.pending.size>0?Wf(n):void 0,r=0;r<e.length;r++){var s=e[r];if(i!=null&&i.has(s)){s.f|=nn;const a=bl();Tf(s,a),s!==n.effect.last&&(Pn(n,s.prev,s.next),Pn(n,n.effect.last,s),Pn(n,s,null))}else Hn(e[r],t)}}function Op(n,e){if(n.outrogroups!==null){for(const t of n.outrogroups)if(t.pending.has(e)||t.done.has(e))return!0}return!1}var bu=new WeakMap,Au={};function wu(){var n=bu.get(Au);if(n)return n;var e=Cs();return bu.set(Au,e),e}function Ur(n,e,t,i,r,s=null){var a=n,o=new Map;{var l=n;a=Jr(l,Cs())}var c=null,u=Q1(()=>{var S=t();return z1(S)?S:S==null?[]:so(S)}),f=new Map,d=!0;function p(S){if((h.effect.f&Wt)===0){try{h.pending.delete(S);var E=ce(u);h.fallback=c,Bp(h,E,a,e,i),c!==null&&(E.length===0?(c.f&nn)===0?qa(c):(c.f^=nn,xs(c,null,a)):Kr(c,()=>{c=null}))}finally{}g()}}function _(S){h.pending.delete(S),(h.effect.f&Wt)===0&&g()}function g(){for(var S,E=h.effect.last;E!==null;){var y=E.prev;if((E.f&dn)!==0&&E!==c){if((E.f&nn)===0)break;S??(S=Wf(h)),!S.has(E)&&!Op(h,E)&&Hn(E)}E=y}}var m=Uc(()=>{for(var S=ce(u),E=S.length,y=new Set,R=st,A=ff(),w=0;w<E;w+=1){var L=S[w],T=i(L,w),x=d?null:o.get(T);x?(x.v&&Wa(x.v,L),x.i&&Wa(x.i,w),A&&R.unskip_effect(x.e)):(x=zp(o,d?a:wu(),L,T,w,r,e,t),d||(x.e.f|=nn,A&&R.unskip_new_effect(x.e)),o.set(T,x)),y.add(T)}if(E===0&&s&&!c&&(d?c=Di(()=>s(a)):(c=Di(()=>s(wu())),c.f|=nn,A&&R.unskip_new_effect(c))),A&&c!==null&&(E===0?R.unskip_effect(c):R.skip_effect(c)),E>y.size&&sd(),!d)if(f.set(R,y),A){for(const[P,H]of o)y.has(P)||R.skip_effect(H.e);R.oncommit(p),R.ondiscard(_)}else p(R);ce(u)}),h={effect:m,flags:e,items:o,pending:f,outrogroups:null,fallback:c};d=!1}function cs(n){for(;n!==null&&(n.f&dn)===0;)n=n.next;return n}function Bp(n,e,t,i,r){var L;var s=e.length,a=n.items,o=cs(n.effect.first),l,c=null,u=[],f=[],d,p,_,g;for(g=0;g<s;g+=1){if(d=e[g],p=r(d,g),_=a.get(p).e,n.outrogroups!==null)for(const T of n.outrogroups)T.pending.delete(_),T.done.delete(_);if((_.f&Kt)!==0&&qa(_),(_.f&nn)!==0)if(_.f^=nn,_===o)xs(_,null,t);else{var m=c?c.next:o;_===n.effect.last&&(n.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),Pn(n,c,_),Pn(n,_,m),xs(_,m,t),c=_,u=[],f=[],o=cs(c.next);continue}if(_!==o){if(l!==void 0&&l.has(_)){if(u.length<f.length){var h=f[0],S;c=h.prev;var E=u[0],y=u[u.length-1];for(S=0;S<u.length;S+=1)xs(u[S],h,t);for(S=0;S<f.length;S+=1)l.delete(f[S]);Pn(n,E.prev,y.next),Pn(n,c,E),Pn(n,y,h),o=h,c=y,g-=1,u=[],f=[]}else l.delete(_),xs(_,o,t),Pn(n,_.prev,_.next),Pn(n,_,c===null?n.effect.first:c.next),Pn(n,c,_),c=_;continue}for(u=[],f=[];o!==null&&o!==_;)(l??(l=new Set)).add(o),f.push(o),o=cs(o.next);if(o===null)continue}(_.f&nn)===0&&u.push(_),c=_,o=cs(_.next)}if(n.outrogroups!==null){for(const T of n.outrogroups)T.pending.size===0&&(Ul(n,so(T.done)),(L=n.outrogroups)==null||L.delete(T));n.outrogroups.size===0&&(n.outrogroups=null)}if(o!==null||l!==void 0){var R=[];if(l!==void 0)for(_ of l)(_.f&Kt)===0&&R.push(_);for(;o!==null;)(o.f&Kt)===0&&o!==n.fallback&&R.push(o),o=cs(o.next);var A=R.length;if(A>0){var w=s===0?t:null;Fp(n,R,w)}}}function zp(n,e,t,i,r,s,a,o){var l=(a&Kh)!==0?(a&jh)===0?lf(t,!1,!1):Ga(t):null,c=(a&Zh)!==0?Ga(r):null;return{v:l,i:c,e:Di(()=>(s(e,l??t,c??r,o),()=>{n.delete(i)}))}}function xs(n,e,t){if(n.nodes)for(var i=n.nodes.start,r=n.nodes.end,s=e&&(e.f&nn)===0?e.nodes.start:t;i!==null;){var a=Ws(i);if(uo(s,i),i===r)return;i=a}}function Pn(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function Il(n,e,t,i,r,s){var a=n[pl];if(a!==t||a===void 0||Rc){var o=Ip(t,i,s);o==null?Lc(n,"class"):n.className=o,n[pl]=t}else if(s&&r!==s)for(var l in s){var c=!!s[l];(r==null||c!==!!r[l])&&Yd(n,l,c)}return s}function Ru(n,e,t,i){var r=n[ml];if(r!==e||Rc){var s=Np(e);s==null?Lc(n,"style"):qd(n,s),n[ml]=e}return i}const kp=Symbol("is custom element"),Hp=Symbol("is html");function ta(n,e,t,i){var r=Vp(n),s=r[e];s!==(r[e]=t)&&(t==null?Lc(n,e):typeof t!="string"&&Gp(n).has(e)?n[e]=t:Bd(n,e,t))}function Vp(n){return n[Ca]??(n[Ca]={[kp]:hf(n).includes("-"),[Hp]:n.namespaceURI===ed})}var Cu=new Map;function Gp(n){var e=Vd(n,"is"),t=e||hf(n),i=Cu.get(t);if(i)return i;i=new Set,(!customElements||!(e||t.includes("-"))||customElements.get(e||t.toLowerCase()))&&Cu.set(t,i);for(var r,s=n,a=Element.prototype;a!==s;){r=H1(s);for(var o in r)r[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&i.add(o);s=Ac(s)}return i}function Wp(n,e,t=e){var i=new WeakSet;Af(n,"input",async r=>{var s=r?n.defaultValue:n.value;if(s=Co(n)?Po(s):s,t(s),st!==null&&i.add(st),await pp(),s!==(s=e())){var a=n.selectionStart,o=n.selectionEnd,l=n.value.length;if(n.value=s??"",o!==null){var c=n.value.length;a===o&&o===l&&c>l?(n.selectionStart=c,n.selectionEnd=c):(n.selectionStart=a,n.selectionEnd=Math.min(o,c))}}}),ss(e)==null&&n.value&&(t(Co(n)?Po(n.value):n.value),st!==null&&i.add(st)),Dc(()=>{var r=e();n===document.activeElement&&i.has(Et)||Co(n)&&r===Po(n.value)||n.type==="date"&&!r&&!n.value||r!==n.value&&(n.value=r??"")})}function Xp(n,e,t=e){Af(n,"change",i=>{var r=i?n.defaultChecked:n.checked;t(r)}),ss(e)==null&&t(n.checked),Dc(()=>{var i=e();n.checked=!!i})}function Co(n){var e=n.type;return e==="number"||e==="range"}function Po(n){return n===""?null:+n}function Lo(n,e){return n===e||(n==null?void 0:n[Or])===e}function kc(n=Cc(),e,t,i){var r=xt.r,s=ht;return ep(()=>{var a,o;return Dc(()=>{a=o,o=[],ss(()=>{Lo(t(...o),n)||(e(n,...o),a&&Lo(t(...a),n)&&e(null,...a))})}),()=>{let l=s;for(;l!==r&&l.parent!==null&&l.parent.f&ws;)l=l.parent;const c=()=>{o&&Lo(t(...o),n)&&e(null,...o)},u=l.teardown;l.teardown=()=>{c(),u==null||u()}}}),n}function qp(n=!1){const e=xt,t=e.l.u;if(!t)return;let i=()=>_p(e.s);if(n){let r=0,s={};const a=Pc(()=>{let o=!1;const l=e.s;for(const c in l)l[c]!==s[c]&&(s[c]=l[c],o=!0);return o&&r++,r});i=()=>ce(a)}t.b.length&&jd(()=>{Pu(e,i),dl(t.b)}),Xa(()=>{const r=ss(()=>t.m.map(Xh));return()=>{for(const s of r)typeof s=="function"&&s()}}),t.a.length&&Xa(()=>{Pu(e,i),dl(t.a)})}function Pu(n,e){if(n.l.s)for(const t of n.l.s)ce(t);e()}function Xf(n){xt===null&&rd(),Hs&&xt.l!==null?Yp(xt).m.push(n):Xa(()=>{const e=ss(n);if(typeof e=="function")return e})}function Yp(n){var e=n.l;return e.u??(e.u={a:[],b:[],m:[]})}Id();const $p="5";var O1;typeof window<"u"&&((O1=globalThis.__svelte??(globalThis.__svelte={})).v??(O1.v=new Set)).add($p);md();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hc="171",Jp=0,Lu=1,Kp=2,qf=1,Zp=2,si=3,ki=0,Zt=1,In=2,Ii=0,Br=1,Ja=2,Du=3,Uu=4,jp=5,er=100,Qp=101,e2=102,t2=103,n2=104,i2=200,r2=201,s2=202,a2=203,Nl=204,Fl=205,o2=206,l2=207,c2=208,u2=209,f2=210,h2=211,d2=212,p2=213,m2=214,Ol=0,Bl=1,zl=2,Zr=3,kl=4,Hl=5,Vl=6,Gl=7,Yf=0,_2=1,g2=2,Ni=0,v2=1,x2=2,M2=3,S2=4,y2=5,E2=6,T2=7,$f=300,jr=301,Qr=302,Wl=303,Xl=304,po=306,ql=1e3,sr=1001,Yl=1002,Bn=1003,b2=1004,na=1005,Yn=1006,Do=1007,ar=1008,fi=1009,Jf=1010,Kf=1011,Is=1012,Vc=1013,hr=1014,oi=1015,Xs=1016,Gc=1017,Wc=1018,es=1020,Zf=35902,jf=1021,Qf=1022,On=1023,eh=1024,th=1025,zr=1026,ts=1027,nh=1028,Xc=1029,ih=1030,qc=1031,Yc=1033,Ua=33776,Ia=33777,Na=33778,Fa=33779,$l=35840,Jl=35841,Kl=35842,Zl=35843,jl=36196,Ql=37492,ec=37496,tc=37808,nc=37809,ic=37810,rc=37811,sc=37812,ac=37813,oc=37814,lc=37815,cc=37816,uc=37817,fc=37818,hc=37819,dc=37820,pc=37821,Oa=36492,mc=36494,_c=36495,rh=36283,gc=36284,vc=36285,xc=36286,A2=3200,w2=3201,sh=0,R2=1,bi="",un="srgb",ns="srgb-linear",Ka="linear",ft="srgb",gr=7680,Iu=519,C2=512,P2=513,L2=514,ah=515,D2=516,U2=517,I2=518,N2=519,Nu=35044,Fu="300 es",li=2e3,Za=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uo=Math.PI/180,Mc=180/Math.PI;function qs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function F2(n,e){return(n%e+e)%e}function Io(n,e,t){return(1-t)*n+t*e}function us(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,i,r,s,a,o,l,c){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],_=i[8],g=r[0],m=r[3],h=r[6],S=r[1],E=r[4],y=r[7],R=r[2],A=r[5],w=r[8];return s[0]=a*g+o*S+l*R,s[3]=a*m+o*E+l*A,s[6]=a*h+o*y+l*w,s[1]=c*g+u*S+f*R,s[4]=c*m+u*E+f*A,s[7]=c*h+u*y+f*w,s[2]=d*g+p*S+_*R,s[5]=d*m+p*E+_*A,s[8]=d*h+p*y+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,p=c*s-a*l,_=t*f+i*d+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(o*i-r*a)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const No=new ze;function oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function O2(){const n=ja("canvas");return n.style.display="block",n}const Ou={};function Lr(n){n in Ou||(Ou[n]=!0,console.warn(n))}function B2(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function z2(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function k2(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Bu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H2(){const n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?Ka:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}const nt=H2();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let vr;class V2{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vr===void 0&&(vr=ja("canvas")),vr.width=e.width,vr.height=e.height;const i=vr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ja("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let G2=0;class lh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Fo(r[a].image)):s.push(Fo(r[a]))}else s=Fo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Fo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?V2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let W2=0;class jt extends as{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=sr,r=sr,s=Yn,a=ar,o=On,l=fi,c=jt.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=qs(),this.name="",this.source=new lh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ql:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ql:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=$f;jt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,i=0,r=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],_=l[9],g=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(p+1)/2,R=(h+1)/2,A=(u+d)/4,w=(f+g)/4,L=(_+m)/4;return E>y&&E>R?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=A/i,s=w/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=L/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=w/s,r=L/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-g)/S,this.z=(d-u)/S,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class X2 extends as{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new lh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dr extends X2{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ch extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class q2 extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ys{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[a+0],p=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=g;return}if(f!==g||l!==d||c!==p||u!==_){let m=1-o;const h=l*d+c*p+u*_+f*g,S=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const R=Math.sqrt(E),A=Math.atan2(R,h*S);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}const y=o*S;if(l=l*m+d*y,c=c*m+p*y,u=u*m+_*y,f=f*m+g*y,m===1-o){const R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],d=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+u*f+l*p-c*d,e[t+1]=l*_+u*d+c*f-o*p,e[t+2]=c*_+u*p+o*d-l*f,e[t+3]=u*_-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),d=l(i/2),p=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*p*_,this._y=c*p*f-d*u*_,this._z=c*u*_+d*p*f,this._w=c*u*f-d*p*_;break;case"YXZ":this._x=d*u*f+c*p*_,this._y=c*p*f-d*u*_,this._z=c*u*_-d*p*f,this._w=c*u*f+d*p*_;break;case"ZXY":this._x=d*u*f-c*p*_,this._y=c*p*f+d*u*_,this._z=c*u*_+d*p*f,this._w=c*u*f-d*p*_;break;case"ZYX":this._x=d*u*f-c*p*_,this._y=c*p*f+d*u*_,this._z=c*u*_-d*p*f,this._w=c*u*f+d*p*_;break;case"YZX":this._x=d*u*f+c*p*_,this._y=c*p*f+d*u*_,this._z=c*u*_-d*p*f,this._w=c*u*f-d*p*_;break;case"XZY":this._x=d*u*f-c*p*_,this._y=c*p*f-d*u*_,this._z=c*u*_+d*p*f,this._w=c*u*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new D,ku=new Ys;class $s{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(s,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),ra.subVectors(this.max,fs),xr.subVectors(e.a,fs),Mr.subVectors(e.b,fs),Sr.subVectors(e.c,fs),mi.subVectors(Mr,xr),_i.subVectors(Sr,Mr),Wi.subVectors(xr,Sr);let t=[0,-mi.z,mi.y,0,-_i.z,_i.y,0,-Wi.z,Wi.y,mi.z,0,-mi.x,_i.z,0,-_i.x,Wi.z,0,-Wi.x,-mi.y,mi.x,0,-_i.y,_i.x,0,-Wi.y,Wi.x,0];return!Bo(t,xr,Mr,Sr,ra)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,xr,Mr,Sr,ra))?!1:(sa.crossVectors(mi,_i),t=[sa.x,sa.y,sa.z],Bo(t,xr,Mr,Sr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ei=[new D,new D,new D,new D,new D,new D,new D,new D],wn=new D,ia=new $s,xr=new D,Mr=new D,Sr=new D,mi=new D,_i=new D,Wi=new D,fs=new D,ra=new D,sa=new D,Xi=new D;function Bo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xi.fromArray(n,s);const o=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=i.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Y2=new $s,hs=new D,zo=new D;class Js{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Y2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(hs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(zo)),this.expandByPoint(hs.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new D,ko=new D,aa=new D,gi=new D,Ho=new D,oa=new D,Vo=new D;class $c{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ko.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(ko);const s=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=gi.dot(this.direction),l=-gi.dot(aa),c=gi.lengthSq(),u=Math.abs(1-a*a);let f,d,p,_;if(u>0)if(f=a*l-o,d=a*o-l,_=s*u,f>=0)if(d>=-_)if(d<=_){const g=1/u;f*=g,d*=g,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ko).addScaledVector(aa,d),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);const i=ti.dot(this.direction),r=ti.dot(ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,r,s){Ho.subVectors(t,e),oa.subVectors(i,e),Vo.crossVectors(Ho,oa);let a=this.direction.dot(Vo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,e);const l=o*this.direction.dot(oa.crossVectors(gi,oa));if(l<0)return null;const c=o*this.direction.dot(Ho.cross(gi));if(c<0||l+c>a)return null;const u=-o*gi.dot(Vo);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,i,r,s,a,o,l,c,u,f,d,p,_,g,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,d,p,_,g,m)}set(e,t,i,r,s,a,o,l,c,u,f,d,p,_,g,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=_,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),s=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*u,p=a*f,_=o*u,g=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,_=c*u,g=c*f;t[0]=d+g*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,_=c*u,g=c*f;t[0]=d-g*o,t[4]=-a*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*f,_=o*u,g=o*f;t[0]=l*u,t[4]=_*c-p,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-d*f,t[8]=_*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+_,t[10]=d-g*f}else if(e.order==="XZY"){const d=a*l,p=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=a*u,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($2,e,J2)}lookAt(e,t,i){const r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),vi.crossVectors(i,sn),vi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),vi.crossVectors(i,sn)),vi.normalize(),la.crossVectors(sn,vi),r[0]=vi.x,r[4]=la.x,r[8]=sn.x,r[1]=vi.y,r[5]=la.y,r[9]=sn.y,r[2]=vi.z,r[6]=la.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],_=i[2],g=i[6],m=i[10],h=i[14],S=i[3],E=i[7],y=i[11],R=i[15],A=r[0],w=r[4],L=r[8],T=r[12],x=r[1],P=r[5],H=r[9],B=r[13],W=r[2],Y=r[6],G=r[10],j=r[14],F=r[3],ne=r[7],ae=r[11],ve=r[15];return s[0]=a*A+o*x+l*W+c*F,s[4]=a*w+o*P+l*Y+c*ne,s[8]=a*L+o*H+l*G+c*ae,s[12]=a*T+o*B+l*j+c*ve,s[1]=u*A+f*x+d*W+p*F,s[5]=u*w+f*P+d*Y+p*ne,s[9]=u*L+f*H+d*G+p*ae,s[13]=u*T+f*B+d*j+p*ve,s[2]=_*A+g*x+m*W+h*F,s[6]=_*w+g*P+m*Y+h*ne,s[10]=_*L+g*H+m*G+h*ae,s[14]=_*T+g*B+m*j+h*ve,s[3]=S*A+E*x+y*W+R*F,s[7]=S*w+E*P+y*Y+R*ne,s[11]=S*L+E*H+y*G+R*ae,s[15]=S*T+E*B+y*j+R*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],_=e[3],g=e[7],m=e[11],h=e[15];return _*(+s*l*f-r*c*f-s*o*d+i*c*d+r*o*p-i*l*p)+g*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*u-s*l*u)+m*(+t*c*f-t*o*p-s*a*f+i*a*p+s*o*u-i*c*u)+h*(-r*o*u-t*l*f+t*o*d+r*a*f-i*a*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],_=e[12],g=e[13],m=e[14],h=e[15],S=f*m*c-g*d*c+g*l*p-o*m*p-f*l*h+o*d*h,E=_*d*c-u*m*c-_*l*p+a*m*p+u*l*h-a*d*h,y=u*g*c-_*f*c+_*o*p-a*g*p-u*o*h+a*f*h,R=_*f*l-u*g*l-_*o*d+a*g*d+u*o*m-a*f*m,A=t*S+i*E+r*y+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=S*w,e[1]=(g*d*s-f*m*s-g*r*p+i*m*p+f*r*h-i*d*h)*w,e[2]=(o*m*s-g*l*s+g*r*c-i*m*c-o*r*h+i*l*h)*w,e[3]=(f*l*s-o*d*s-f*r*c+i*d*c+o*r*p-i*l*p)*w,e[4]=E*w,e[5]=(u*m*s-_*d*s+_*r*p-t*m*p-u*r*h+t*d*h)*w,e[6]=(_*l*s-a*m*s-_*r*c+t*m*c+a*r*h-t*l*h)*w,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*p+t*l*p)*w,e[8]=y*w,e[9]=(_*f*s-u*g*s-_*i*p+t*g*p+u*i*h-t*f*h)*w,e[10]=(a*g*s-_*o*s+_*i*c-t*g*c-a*i*h+t*o*h)*w,e[11]=(u*o*s-a*f*s-u*i*c+t*f*c+a*i*p-t*o*p)*w,e[12]=R*w,e[13]=(u*g*r-_*f*r+_*i*d-t*g*d-u*i*m+t*f*m)*w,e[14]=(_*o*r-a*g*r-_*i*l+t*g*l+a*i*m-t*o*m)*w,e[15]=(a*f*r-u*o*r+u*i*l-t*f*l-a*i*d+t*o*d)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,d=s*c,p=s*u,_=s*f,g=a*u,m=a*f,h=o*f,S=l*c,E=l*u,y=l*f,R=i.x,A=i.y,w=i.z;return r[0]=(1-(g+h))*R,r[1]=(p+y)*R,r[2]=(_-E)*R,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(d+h))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(_+E)*w,r[9]=(m-S)*w,r[10]=(1-(d+g))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=yr.set(r[0],r[1],r[2]).length();const a=yr.set(r[4],r[5],r[6]).length(),o=yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Rn.copy(this);const c=1/s,u=1/a,f=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,t.setFromRotationMatrix(Rn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=li){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let p,_;if(o===li)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Za)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=li){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(a-s),d=(t+e)*c,p=(i+r)*u;let _,g;if(o===li)_=(a+s)*f,g=-2*f;else if(o===Za)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const yr=new D,Rn=new mt,$2=new D(0,0,0),J2=new D(1,1,1),vi=new D,la=new D,sn=new D,Hu=new mt,Vu=new Ys;class Zn{constructor(e=0,t=0,i=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let K2=0;const Gu=new D,Er=new Ys,ni=new mt,ca=new D,ds=new D,Z2=new D,j2=new Ys,Wu=new D(1,0,0),Xu=new D(0,1,0),qu=new D(0,0,1),Yu={type:"added"},Q2={type:"removed"},Tr={type:"childadded",child:null},Go={type:"childremoved",child:null};class Ct extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new D,t=new Zn,i=new Ys,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new ze}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ds,ca,this.up):ni.lookAt(ca,ds,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ni),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q2),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,j2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new D(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new D,ii=new D,Wo=new D,ri=new D,br=new D,Ar=new D,$u=new D,Xo=new D,qo=new D,Yo=new D,$o=new yt,Jo=new yt,Ko=new yt;class Nn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Cn.subVectors(e,t),r.cross(Cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Cn.subVectors(r,t),ii.subVectors(i,t),Wo.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(ii),l=Cn.dot(Wo),c=ii.dot(ii),u=ii.dot(Wo),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-o*u)*d,_=(a*u-o*l)*d;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return $o.setScalar(0),Jo.setScalar(0),Ko.setScalar(0),$o.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,i),Ko.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($o,s.x),a.addScaledVector(Jo,s.y),a.addScaledVector(Ko,s.z),a}static isFrontFacing(e,t,i,r){return Cn.subVectors(i,t),ii.subVectors(e,t),Cn.cross(ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Cn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Nn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;br.subVectors(r,i),Ar.subVectors(s,i),Xo.subVectors(e,i);const l=br.dot(Xo),c=Ar.dot(Xo);if(l<=0&&c<=0)return t.copy(i);qo.subVectors(e,r);const u=br.dot(qo),f=Ar.dot(qo);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(br,a);Yo.subVectors(e,s);const p=br.dot(Yo),_=Ar.dot(Yo);if(_>=0&&p<=_)return t.copy(s);const g=p*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ar,o);const m=u*_-p*f;if(m<=0&&f-u>=0&&p-_>=0)return $u.subVectors(s,r),o=(f-u)/(f-u+(p-_)),t.copy(r).addScaledVector($u,o);const h=1/(m+g+d);return a=g*h,o=d*h,t.copy(i).addScaledVector(br,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Zo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=F2(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Zo(a,s,e+1/3),this.g=Zo(a,s,e),this.b=Zo(a,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const i=fh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return nt.fromWorkingColorSpace(kt.copy(this),e),Math.round(Ye(kt.r*255,0,255))*65536+Math.round(Ye(kt.g*255,0,255))*256+Math.round(Ye(kt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(kt.copy(this),t);const i=kt.r,r=kt.g,s=kt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=un){nt.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,r=kt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(ua);const i=Io(xi.h,ua.h,t),r=Io(xi.s,ua.s,t),s=Io(xi.l,ua.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new $e;$e.NAMES=fh;let e3=0;class pr extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e3++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Br,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fl&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ir extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new D,fa=new ye;class zn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=us(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=us(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=us(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=us(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=us(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}}class hh extends zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class dh extends zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let t3=0;const vn=new mt,jo=new Ct,wr=new D,an=new $s,ps=new $s,Dt=new D;class Ot extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t3++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?dh:hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(an.min,ps.min),an.expandByPoint(Dt),Dt.addVectors(an.max,ps.max),an.expandByPoint(Dt)):(an.expandByPoint(ps.min),an.expandByPoint(ps.max))}an.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Dt.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(e,c),Dt.add(wr)),r=Math.max(r,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new D,l[L]=new D;const c=new D,u=new D,f=new D,d=new ye,p=new ye,_=new ye,g=new D,m=new D;function h(L,T,x){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,x),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,T),_.fromBufferAttribute(s,x),u.sub(c),f.sub(c),p.sub(d),_.sub(d);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),o[L].add(g),o[T].add(g),o[x].add(g),l[L].add(m),l[T].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,T=S.length;L<T;++L){const x=S[L],P=x.start,H=x.count;for(let B=P,W=P+H;B<W;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new D,y=new D,R=new D,A=new D;function w(L){R.fromBufferAttribute(r,L),A.copy(R);const T=o[L];E.copy(T),E.sub(R.multiplyScalar(R.dot(T))).normalize(),y.crossVectors(A,T);const P=y.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,P)}for(let L=0,T=S.length;L<T;++L){const x=S[L],P=x.start,H=x.count;for(let B=P,W=P+H;B<W;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let p=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let h=0;h<u;h++)d[_++]=c[p++]}return new zn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ju=new mt,qi=new $c,ha=new Js,Ku=new D,da=new D,pa=new D,ma=new D,Qo=new D,_a=new D,Zu=new D,ga=new D;class vt extends Ct{constructor(e=new Ot,t=new Ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){_a.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(Qo.fromBufferAttribute(f,e),a?_a.addScaledVector(Qo,u):_a.addScaledVector(Qo.sub(t),u))}t.add(_a)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(ha.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ha,Ku)===null||qi.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(Ju.copy(s).invert(),qi.copy(e.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const m=d[_],h=a[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,R=E;y<R;y+=3){const A=o.getX(y),w=o.getX(y+1),L=o.getX(y+2);r=va(this,h,e,i,c,u,f,A,w,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=_,h=g;m<h;m+=3){const S=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);r=va(this,a,e,i,c,u,f,S,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const m=d[_],h=a[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,R=E;y<R;y+=3){const A=y,w=y+1,L=y+2;r=va(this,h,e,i,c,u,f,A,w,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=_,h=g;m<h;m+=3){const S=m,E=m+1,y=m+2;r=va(this,a,e,i,c,u,f,S,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function n3(n,e,t,i,r,s,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ki,o),l===null)return null;ga.copy(o),ga.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:n}}function va(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,da),n.getVertexPosition(l,pa),n.getVertexPosition(c,ma);const u=n3(n,e,t,i,da,pa,ma,Zu);if(u){const f=new D;Nn.getBarycoord(Zu,da,pa,ma,f),r&&(u.uv=Nn.getInterpolatedAttribute(r,o,l,c,f,new ye)),s&&(u.uv1=Nn.getInterpolatedAttribute(s,o,l,c,f,new ye)),a&&(u.normal=Nn.getInterpolatedAttribute(a,o,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};Nn.getNormal(da,pa,ma,d.normal),u.face=d,u.barycoord=f}return u}class Fi extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function _(g,m,h,S,E,y,R,A,w,L,T){const x=y/w,P=R/L,H=y/2,B=R/2,W=A/2,Y=w+1,G=L+1;let j=0,F=0;const ne=new D;for(let ae=0;ae<G;ae++){const ve=ae*P-B;for(let Ie=0;Ie<Y;Ie++){const je=Ie*x-H;ne[g]=je*S,ne[m]=ve*E,ne[h]=W,c.push(ne.x,ne.y,ne.z),ne[g]=0,ne[m]=0,ne[h]=A>0?1:-1,u.push(ne.x,ne.y,ne.z),f.push(Ie/w),f.push(1-ae/L),j+=1}}for(let ae=0;ae<L;ae++)for(let ve=0;ve<w;ve++){const Ie=d+ve+Y*ae,je=d+ve+Y*(ae+1),X=d+(ve+1)+Y*(ae+1),ie=d+(ve+1)+Y*ae;l.push(Ie,je,ie),l.push(je,X,ie),F+=6}o.addGroup(p,F,T),p+=F,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function is(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=is(n[t]);for(const r in i)e[r]=i[r]}return e}function i3(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ph(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const r3={clone:is,merge:$t};var s3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s3,this.fragmentShader=a3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=i3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class mh extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new D,ju=new ye,Qu=new ye;class fn extends mh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Rr=-90,Cr=1;class o3 extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(Rr,Cr,e,t);r.layers=this.layers,this.add(r);const s=new fn(Rr,Cr,e,t);s.layers=this.layers,this.add(s);const a=new fn(Rr,Cr,e,t);a.layers=this.layers,this.add(a);const o=new fn(Rr,Cr,e,t);o.layers=this.layers,this.add(o);const l=new fn(Rr,Cr,e,t);l.layers=this.layers,this.add(l);const c=new fn(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class _h extends jt{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:jr,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class l3 extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _h(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Fi(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Ii});s.uniforms.tEquirect.value=t;const a=new vt(r,s),o=t.minFilter;return t.minFilter===ar&&(t.minFilter=Yn),new o3(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class gh extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const el=new D,c3=new D,u3=new ze;class Zi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=el.subVectors(i,t).cross(c3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(el),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||u3.getNormalMatrix(e),r=this.coplanarPoint(el).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Js,xa=new D;class Jc{constructor(e=new Zi,t=new Zi,i=new Zi,r=new Zi,s=new Zi,a=new Zi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],h=r[12],S=r[13],E=r[14],y=r[15];if(i[0].setComponents(l-s,d-c,m-p,y-h).normalize(),i[1].setComponents(l+s,d+c,m+p,y+h).normalize(),i[2].setComponents(l+a,d+u,m+_,y+S).normalize(),i[3].setComponents(l-a,d-u,m-_,y-S).normalize(),i[4].setComponents(l-o,d-f,m-g,y-E).normalize(),t===li)i[5].setComponents(l+o,d+f,m+g,y+E).normalize();else if(t===Za)i[5].setComponents(o,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(xa.x=r.normal.x>0?e.max.x:e.min.x,xa.y=r.normal.y>0?e.max.y:e.min.y,xa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kc extends pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qa=new D,eo=new D,e1=new mt,ms=new $c,Ma=new Js,tl=new D,t1=new D;class vh extends Ct{constructor(e=new Ot,t=new Kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Qa.fromBufferAttribute(t,r-1),eo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Qa.distanceTo(eo);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;e1.copy(r).invert(),ms.copy(e.ray).applyMatrix4(e1);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let g=p,m=_-1;g<m;g+=c){const h=u.getX(g),S=u.getX(g+1),E=Sa(this,e,ms,l,h,S);E&&t.push(E)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(p),h=Sa(this,e,ms,l,g,m);h&&t.push(h)}}else{const p=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let g=p,m=_-1;g<m;g+=c){const h=Sa(this,e,ms,l,g,g+1);h&&t.push(h)}if(this.isLineLoop){const g=Sa(this,e,ms,l,_-1,p);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Sa(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(Qa.fromBufferAttribute(a,r),eo.fromBufferAttribute(a,s),t.distanceSqToSegment(Qa,eo,tl,t1)>i)return;tl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(tl);if(!(l<e.near||l>e.far))return{distance:l,point:t1.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const n1=new D,i1=new D;class f3 extends vh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)n1.fromBufferAttribute(t,r),i1.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+n1.distanceTo(i1);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xh extends pr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const r1=new mt,Sc=new $c,ya=new Js,Ea=new D;class h3 extends Ct{constructor(e=new Ot,t=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),ya.radius+=s,e.ray.intersectsSphere(ya)===!1)return;r1.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(r1);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,g=p;_<g;_++){const m=c.getX(_);Ea.fromBufferAttribute(f,m),s1(Ea,m,l,r,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,g=p;_<g;_++)Ea.fromBufferAttribute(f,_),s1(Ea,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function s1(n,e,t,i,r,s,a){const o=Sc.distanceSqToPoint(n);if(o<t){const l=new D;Sc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class or extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}class d3 extends jt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mh extends jt{constructor(e,t,i,r,s,a,o,l,c,u=zr){if(u!==zr&&u!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===zr&&(i=hr),i===void 0&&u===ts&&(i=es),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],d=i[r+1]-u,p=(a-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ye:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new D,r=[],s=[],a=[],o=new D,l=new mt;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ye(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ye(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Zc extends jn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class p3 extends Zc{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let d=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,r(a,o,d,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Ta=new D,nl=new jc,il=new jc,rl=new jc;class m3 extends jn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Ta.subVectors(r[0],r[1]).add(r[0]),c=Ta);const f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ta.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),nl.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,_,g,m),il.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,_,g,m),rl.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),il.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),rl.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(nl.calc(l),il.calc(l),rl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function a1(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function _3(n,e){const t=1-n;return t*t*e}function g3(n,e){return 2*(1-n)*n*e}function v3(n,e){return n*n*e}function bs(n,e,t,i){return _3(n,e)+g3(n,t)+v3(n,i)}function x3(n,e){const t=1-n;return t*t*t*e}function M3(n,e){const t=1-n;return 3*t*t*n*e}function S3(n,e){return 3*(1-n)*n*n*e}function y3(n,e){return n*n*n*e}function As(n,e,t,i,r){return x3(n,e)+M3(n,t)+S3(n,i)+y3(n,r)}class Sh extends jn{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class E3 extends jn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y),As(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yh extends jn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class T3 extends jn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends jn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(bs(e,r.x,s.x,a.x),bs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Th extends jn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(bs(e,r.x,s.x,a.x),bs(e,r.y,s.y,a.y),bs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(a1(o,l.x,c.x,u.x,f.x),a1(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ye().fromArray(r))}return this}}var o1=Object.freeze({__proto__:null,ArcCurve:p3,CatmullRomCurve3:m3,CubicBezierCurve:Sh,CubicBezierCurve3:E3,EllipseCurve:Zc,LineCurve:yh,LineCurve3:T3,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:Th,SplineCurve:bh});class b3 extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new o1[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new o1[r.type]().fromJSON(r))}return this}}class A3 extends b3{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new yh(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Eh(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Sh(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new bh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Zc(e,t,i,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mo extends Ot{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ye(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,f=new D,d=new ye,p=new D,_=new D,g=new D;let m=0,h=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-m,p.z=h*0,_.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(_)}for(let S=0;S<=t;S++){const E=i+S*u*r,y=Math.sin(E),R=Math.cos(E);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*y,f.y=e[A].y,f.z=e[A].x*R,a.push(f.x,f.y,f.z),d.x=S/t,d.y=A/(e.length-1),o.push(d.x,d.y);const w=l[3*A+0]*y,L=l[3*A+1],T=l[3*A+0]*R;c.push(w,L,T)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){const y=E+S*e.length,R=y,A=y+e.length,w=y+e.length+1,L=y+1;s.push(R,A,L),s.push(w,L,A)}this.setIndex(s),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.points,e.segments,e.phiStart,e.phiLength)}}class Qc extends mo{constructor(e=1,t=1,i=4,r=8){const s=new A3;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new Qc(e.radius,e.length,e.capSegments,e.radialSegments)}}class _o extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],p=[];let _=0;const g=[],m=i/2;let h=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2));function S(){const y=new D,R=new D;let A=0;const w=(t-e)/i;for(let L=0;L<=s;L++){const T=[],x=L/s,P=x*(t-e)+e;for(let H=0;H<=r;H++){const B=H/r,W=B*l+o,Y=Math.sin(W),G=Math.cos(W);R.x=P*Y,R.y=-x*i+m,R.z=P*G,f.push(R.x,R.y,R.z),y.set(Y,w,G).normalize(),d.push(y.x,y.y,y.z),p.push(B,1-x),T.push(_++)}g.push(T)}for(let L=0;L<r;L++)for(let T=0;T<s;T++){const x=g[T][L],P=g[T+1][L],H=g[T+1][L+1],B=g[T][L+1];(e>0||T!==0)&&(u.push(x,P,B),A+=3),(t>0||T!==s-1)&&(u.push(P,H,B),A+=3)}c.addGroup(h,A,0),h+=A}function E(y){const R=_,A=new ye,w=new D;let L=0;const T=y===!0?e:t,x=y===!0?1:-1;for(let H=1;H<=r;H++)f.push(0,m*x,0),d.push(0,x,0),p.push(.5,.5),_++;const P=_;for(let H=0;H<=r;H++){const W=H/r*l+o,Y=Math.cos(W),G=Math.sin(W);w.x=T*G,w.y=m*x,w.z=T*Y,f.push(w.x,w.y,w.z),d.push(0,x,0),A.x=Y*.5+.5,A.y=G*.5*x+.5,p.push(A.x,A.y),_++}for(let H=0;H<r;H++){const B=R+H,W=P+H;y===!0?u.push(W,W+1,B):u.push(W+1,W,B),L+=3}c.addGroup(h,L,y===!0?1:2),h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eu extends _o{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new eu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class go extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,d=t/l,p=[],_=[],g=[],m=[];for(let h=0;h<u;h++){const S=h*d-a;for(let E=0;E<c;E++){const y=E*f-s;_.push(y,-S,0),g.push(0,0,1),m.push(E/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){const E=S+c*h,y=S+c*(h+1),R=S+1+c*(h+1),A=S+1+c*h;p.push(E,y,A),p.push(y,R,A)}this.setIndex(p),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.widthSegments,e.heightSegments)}}class tu extends Ot{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let f=e;const d=(t-e)/r,p=new D,_=new ye;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){const h=s+m/i*a;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}f+=d}for(let g=0;g<r;g++){const m=g*(i+1);for(let h=0;h<i;h++){const S=h+m,E=S,y=S+i+1,R=S+i+2,A=S+1;o.push(E,y,A),o.push(y,R,A)}}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Nr extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new D,d=new D,p=[],_=[],g=[],m=[];for(let h=0;h<=i;h++){const S=[],E=h/i;let y=0;h===0&&a===0?y=.5/t:h===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const A=R/t;f.x=-e*Math.cos(r+A*s)*Math.sin(a+E*o),f.y=e*Math.cos(a+E*o),f.z=e*Math.sin(r+A*s)*Math.sin(a+E*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(A+y,1-E),S.push(c++)}u.push(S)}for(let h=0;h<i;h++)for(let S=0;S<t;S++){const E=u[h][S+1],y=u[h][S],R=u[h+1][S],A=u[h+1][S+1];(h!==0||a>0)&&p.push(E,y,A),(h!==i-1||l<Math.PI)&&p.push(y,R,A)}this.setIndex(p),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class to extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new D,f=new D,d=new D;for(let p=0;p<=i;p++)for(let _=0;_<=r;_++){const g=_/r*s,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=r;_++){const g=(r+1)*p+_-1,m=(r+1)*(p-1)+_-1,h=(r+1)*(p-1)+_,S=(r+1)*p+_;a.push(g,m,S),a.push(m,h,S)}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class w3 extends pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class R3 extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class C3 extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ah extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class P3 extends Ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const sl=new mt,l1=new D,c1=new D;class L3{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;l1.setFromMatrixPosition(e.matrixWorld),t.position.copy(l1),c1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c1),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wh extends mh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class D3 extends L3{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class u1 extends Ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new D3}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class U3 extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class I3 extends f3{constructor(e=10,t=10,i=4473924,r=8947848){i=new $e(i),r=new $e(r);const s=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,p=0,_=-o;d<=t;d++,_+=a){l.push(-o,0,_,o,0,_),l.push(_,0,-o,_,0,o);const g=d===s?i:r;g.toArray(c,p),p+=3,g.toArray(c,p),p+=3,g.toArray(c,p),p+=3,g.toArray(c,p),p+=3}const u=new Ot;u.setAttribute("position",new pt(l,3)),u.setAttribute("color",new pt(c,3));const f=new Kc({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function f1(n,e,t,i){const r=N3(i);switch(t){case jf:return n*e;case eh:return n*e;case th:return n*e*2;case nh:return n*e/r.components*r.byteLength;case Xc:return n*e/r.components*r.byteLength;case ih:return n*e*2/r.components*r.byteLength;case qc:return n*e*2/r.components*r.byteLength;case Qf:return n*e*3/r.components*r.byteLength;case On:return n*e*4/r.components*r.byteLength;case Yc:return n*e*4/r.components*r.byteLength;case Ua:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Zl:return Math.max(n,16)*Math.max(e,8)/4;case $l:case Kl:return Math.max(n,8)*Math.max(e,8)/2;case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oa:case mc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rh:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N3(n){switch(n){case fi:case Jf:return{byteLength:1,components:1};case Is:case Kf:case Xs:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case hr:case Vc:case oi:return{byteLength:4,components:1};case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function F3(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){const _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){const g=f[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var O3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,z3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,W3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,q3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,K3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Z3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,j3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Q3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,a0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,l0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,C0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,N0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,q0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,t4=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s4=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,a4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f4=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v4=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,x4=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,M4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S4=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E4=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,T4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b4=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,A4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C4=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,P4=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,L4=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,D4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,N4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O4=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z4=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G4=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,W4=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,X4=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,q4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$4=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J4=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Z4=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j4=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q4=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,om=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:O3,alphahash_pars_fragment:B3,alphamap_fragment:z3,alphamap_pars_fragment:k3,alphatest_fragment:H3,alphatest_pars_fragment:V3,aomap_fragment:G3,aomap_pars_fragment:W3,batching_pars_vertex:X3,batching_vertex:q3,begin_vertex:Y3,beginnormal_vertex:$3,bsdfs:J3,iridescence_fragment:K3,bumpmap_pars_fragment:Z3,clipping_planes_fragment:j3,clipping_planes_pars_fragment:Q3,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:r0,color_vertex:s0,common:a0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:h0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:_0,envmap_pars_fragment:g0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:C0,envmap_vertex:x0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:E0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:b0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:w0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:I0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:Z0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:e4,normal_fragment_maps:t4,normal_pars_fragment:n4,normal_pars_vertex:i4,normal_vertex:r4,normalmap_pars_fragment:s4,clearcoat_normal_fragment_begin:a4,clearcoat_normal_fragment_maps:o4,clearcoat_pars_fragment:l4,iridescence_pars_fragment:c4,opaque_fragment:u4,packing:f4,premultiplied_alpha_fragment:h4,project_vertex:d4,dithering_fragment:p4,dithering_pars_fragment:m4,roughnessmap_fragment:_4,roughnessmap_pars_fragment:g4,shadowmap_pars_fragment:v4,shadowmap_pars_vertex:x4,shadowmap_vertex:M4,shadowmask_pars_fragment:S4,skinbase_vertex:y4,skinning_pars_vertex:E4,skinning_vertex:T4,skinnormal_vertex:b4,specularmap_fragment:A4,specularmap_pars_fragment:w4,tonemapping_fragment:R4,tonemapping_pars_fragment:C4,transmission_fragment:P4,transmission_pars_fragment:L4,uv_pars_fragment:D4,uv_pars_vertex:U4,uv_vertex:I4,worldpos_vertex:N4,background_vert:F4,background_frag:O4,backgroundCube_vert:B4,backgroundCube_frag:z4,cube_vert:k4,cube_frag:H4,depth_vert:V4,depth_frag:G4,distanceRGBA_vert:W4,distanceRGBA_frag:X4,equirect_vert:q4,equirect_frag:Y4,linedashed_vert:$4,linedashed_frag:J4,meshbasic_vert:K4,meshbasic_frag:Z4,meshlambert_vert:j4,meshlambert_frag:Q4,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:rm,meshphong_frag:sm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:um,points_frag:fm,shadow_vert:hm,shadow_frag:dm,sprite_vert:pm,sprite_frag:mm},le={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},qn={basic:{uniforms:$t([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:$t([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:$t([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:$t([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:$t([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:$t([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:$t([le.points,le.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:$t([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:$t([le.common,le.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:$t([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:$t([le.sprite,le.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:$t([le.common,le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:$t([le.lights,le.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};qn.physical={uniforms:$t([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const ba={r:0,b:0,g:0},$i=new Zn,_m=new mt;function gm(n,e,t,i,r,s,a){const o=new $e(0);let l=s===!0?0:1,c,u,f=null,d=0,p=null;function _(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function g(E){let y=!1;const R=_(E);R===null?h(o,l):R&&R.isColor&&(h(R,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const R=_(y);R&&(R.isCubeTexture||R.mapping===po)?(u===void 0&&(u=new vt(new Fi(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:is(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler($i)),u.material.toneMapped=nt.getTransfer(R.colorSpace)!==ft,(f!==R||d!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=R,d=R.version,p=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new vt(new go(2,2),new hi({name:"BackgroundMaterial",uniforms:is(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(R.colorSpace)!==ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=R,d=R.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,y){E.getRGB(ba,ph(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,y,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(o,l)},render:g,addToRenderList:m,dispose:S}}function vm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(x,P,H,B,W){let Y=!1;const G=f(B,H,P);s!==G&&(s=G,c(s.object)),Y=p(x,B,H,W),Y&&_(x,B,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(x,P,H,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function f(x,P,H){const B=H.wireframe===!0;let W=i[x.id];W===void 0&&(W={},i[x.id]=W);let Y=W[P.id];Y===void 0&&(Y={},W[P.id]=Y);let G=Y[B];return G===void 0&&(G=d(l()),Y[B]=G),G}function d(x){const P=[],H=[],B=[];for(let W=0;W<t;W++)P[W]=0,H[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:B,object:x,attributes:{},index:null}}function p(x,P,H,B){const W=s.attributes,Y=P.attributes;let G=0;const j=H.getAttributes();for(const F in j)if(j[F].location>=0){const ae=W[F];let ve=Y[F];if(ve===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor)),ae===void 0||ae.attribute!==ve||ve&&ae.data!==ve.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function _(x,P,H,B){const W={},Y=P.attributes;let G=0;const j=H.getAttributes();for(const F in j)if(j[F].location>=0){let ae=Y[F];ae===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor));const ve={};ve.attribute=ae,ae&&ae.data&&(ve.data=ae.data),W[F]=ve,G++}s.attributes=W,s.attributesNum=G,s.index=B}function g(){const x=s.newAttributes;for(let P=0,H=x.length;P<H;P++)x[P]=0}function m(x){h(x,0)}function h(x,P){const H=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;H[x]=1,B[x]===0&&(n.enableVertexAttribArray(x),B[x]=1),W[x]!==P&&(n.vertexAttribDivisor(x,P),W[x]=P)}function S(){const x=s.newAttributes,P=s.enabledAttributes;for(let H=0,B=P.length;H<B;H++)P[H]!==x[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function E(x,P,H,B,W,Y,G){G===!0?n.vertexAttribIPointer(x,P,H,W,Y):n.vertexAttribPointer(x,P,H,B,W,Y)}function y(x,P,H,B){g();const W=B.attributes,Y=H.getAttributes(),G=P.defaultAttributeValues;for(const j in Y){const F=Y[j];if(F.location>=0){let ne=W[j];if(ne===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor)),ne!==void 0){const ae=ne.normalized,ve=ne.itemSize,Ie=e.get(ne);if(Ie===void 0)continue;const je=Ie.buffer,X=Ie.type,ie=Ie.bytesPerElement,Se=X===n.INT||X===n.UNSIGNED_INT||ne.gpuType===Vc;if(ne.isInterleavedBufferAttribute){const oe=ne.data,Ce=oe.stride,Q=ne.offset;if(oe.isInstancedInterleavedBuffer){for(let $=0;$<F.locationSize;$++)h(F.location+$,oe.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);n.bindBuffer(n.ARRAY_BUFFER,je);for(let $=0;$<F.locationSize;$++)E(F.location+$,ve/F.locationSize,X,ae,Ce*ie,(Q+ve/F.locationSize*$)*ie,Se)}else{if(ne.isInstancedBufferAttribute){for(let oe=0;oe<F.locationSize;oe++)h(F.location+oe,ne.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let oe=0;oe<F.locationSize;oe++)m(F.location+oe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let oe=0;oe<F.locationSize;oe++)E(F.location+oe,ve/F.locationSize,X,ae,ve*ie,ve/F.locationSize*oe*ie,Se)}}else if(G!==void 0){const ae=G[j];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(F.location,ae);break;case 3:n.vertexAttrib3fv(F.location,ae);break;case 4:n.vertexAttrib4fv(F.location,ae);break;default:n.vertexAttrib1fv(F.location,ae)}}}}S()}function R(){L();for(const x in i){const P=i[x];for(const H in P){const B=P[H];for(const W in B)u(B[W].object),delete B[W];delete P[H]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;const P=i[x.id];for(const H in P){const B=P[H];for(const W in B)u(B[W].object),delete B[W];delete P[H]}delete i[x.id]}function w(x){for(const P in i){const H=i[P];if(H[x.id]===void 0)continue;const B=H[x.id];for(const W in B)u(B[W].object),delete B[W];delete H[x.id]}}function L(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function xm(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_];t.update(p,i,1)}function l(c,u,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*d[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==On&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const L=w===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==fi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==oi&&!L)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:R,maxSamples:A}}function Sm(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Zi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const S=s?0:i,E=S*4;let y=h.clippingState||null;l.value=y,y=u(_,d,E,p);for(let R=0;R!==E;++R)y[R]=t[R];h.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const h=p+g*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,y=p;E!==g;++E,y+=4)a.copy(f[E]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function ym(n){let e=new WeakMap;function t(a,o){return o===Wl?a.mapping=jr:o===Xl&&(a.mapping=Qr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Wl||o===Xl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new l3(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Fr=4,h1=[.125,.215,.35,.446,.526,.582],tr=20,al=new wh,d1=new $e;let ol=null,ll=0,cl=0,ul=!1;const ji=(1+Math.sqrt(5))/2,Pr=1/ji,p1=[new D(-ji,Pr,0),new D(ji,Pr,0),new D(-Pr,0,ji),new D(Pr,0,ji),new D(0,ji,-Pr),new D(0,ji,Pr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class m1{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,ll,cl),this._renderer.xr.enabled=ul,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Xs,format:On,colorSpace:ns,depthBuffer:!1},r=_1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_1(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(s)),this._blurMaterial=Tm(s,e,t)}return r}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,al)}_sceneToCubeUV(e,t,i,r){const o=new fn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(d1),u.toneMapping=Ni,u.autoClear=!1;const p=new Ir({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),_=new vt(new Fi,p);let g=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(d1),g=!0);for(let h=0;h<6;h++){const S=h%3;S===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):S===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const E=this._cubeSize;Aa(r,S*E,h>2?E:0,E,E),u.setRenderTarget(r),g&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===jr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=v1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=g1());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Aa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,al)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=p1[(r-s-1)%p1.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new vt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*tr-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):tr;m>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);const h=[];let S=0;for(let w=0;w<tr;++w){const L=w/g,T=Math.exp(-L*L/2);h.push(T),w===0?S+=T:w<m&&(S+=2*T)}for(let w=0;w<h.length;w++)h[w]=h[w]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=_,d.mipInt.value=E-i;const y=this._sizeLods[r],R=3*y*(r>E-Fr?r-E+Fr:0),A=4*(this._cubeSize-y);Aa(t,R,A,3*y,2*y),l.setRenderTarget(t),l.render(f,al)}}function Em(n){const e=[],t=[],i=[];let r=n;const s=n-Fr+1+h1.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Fr?l=h1[a-n+Fr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,_=6,g=3,m=2,h=1,S=new Float32Array(g*_*p),E=new Float32Array(m*_*p),y=new Float32Array(h*_*p);for(let A=0;A<p;A++){const w=A%3*2/3-1,L=A>2?0:-1,T=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];S.set(T,g*_*A),E.set(d,m*_*A);const x=[A,A,A,A,A,A];y.set(x,h*_*A)}const R=new Ot;R.setAttribute("position",new zn(S,g)),R.setAttribute("uv",new zn(E,m)),R.setAttribute("faceIndex",new zn(y,h)),e.push(R),r>Fr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _1(n,e,t){const i=new dr(n,e,t);return i.texture.mapping=po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Tm(n,e,t){const i=new Float32Array(tr),r=new D(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function g1(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function v1(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Wl||l===Xl,u=l===jr||l===Qr;if(c||u){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new m1(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new m1(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Am(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wm(n,e,t,i){const r={},s=new WeakMap;function a(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,_=f.attributes.position;let g=0;if(p!==null){const S=p.array;g=p.version;for(let E=0,y=S.length;E<y;E+=3){const R=S[E+0],A=S[E+1],w=S[E+2];d.push(R,A,A,w,w,R)}}else if(_!==void 0){const S=_.array;g=_.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const R=E+0,A=E+1,w=E+2;d.push(R,A,A,w,w,R)}}else return;const m=new(oh(d)?dh:hh)(d,1);m.version=g;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Rm(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*a),t.update(p,i,1)}function c(d,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,d*a,_),t.update(p,i,_))}function u(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,_);let m=0;for(let h=0;h<_;h++)m+=p[h];t.update(m,i,1)}function f(d,p,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/a,p[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,g,0,_);let h=0;for(let S=0;S<_;S++)h+=p[S]*g[S];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Cm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Pm(n,e,t){const i=new WeakMap,r=new yt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let x=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;_===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const w=new Float32Array(R*A*4*f),L=new ch(w,R,A,f);L.type=oi,L.needsUpdate=!0;const T=y*4;for(let P=0;P<f;P++){const H=h[P],B=S[P],W=E[P],Y=R*A*4*P;for(let G=0;G<H.count;G++){const j=G*T;_===!0&&(r.fromBufferAttribute(H,G),w[Y+j+0]=r.x,w[Y+j+1]=r.y,w[Y+j+2]=r.z,w[Y+j+3]=0),g===!0&&(r.fromBufferAttribute(B,G),w[Y+j+4]=r.x,w[Y+j+5]=r.y,w[Y+j+6]=r.z,w[Y+j+7]=0),m===!0&&(r.fromBufferAttribute(W,G),w[Y+j+8]=r.x,w[Y+j+9]=r.y,w[Y+j+10]=r.z,w[Y+j+11]=W.itemSize===4?r.w:1)}}d={count:f,texture:L,size:new ye(R,A)},i.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Lm(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Ch=new jt,x1=new Mh(1,1),Ph=new ch,Lh=new q2,Dh=new _h,M1=[],S1=[],y1=new Float32Array(16),E1=new Float32Array(9),T1=new Float32Array(4);function os(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=M1[r];if(s===void 0&&(s=new Float32Array(r),M1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vo(n,e){let t=S1[e];t===void 0&&(t=new Int32Array(e),S1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function Fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;T1.set(i),n.uniformMatrix2fv(this.addr,!1,T1),Lt(t,i)}}function Om(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;E1.set(i),n.uniformMatrix3fv(this.addr,!1,E1),Lt(t,i)}}function Bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;y1.set(i),n.uniformMatrix4fv(this.addr,!1,y1),Lt(t,i)}}function zm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function Gm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Ym(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(x1.compareFunction=ah,s=x1):s=Ch,t.setTexture2D(e||s,r)}function $m(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Lh,r)}function Jm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Dh,r)}function Km(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ph,r)}function Zm(n){switch(n){case 5126:return Dm;case 35664:return Um;case 35665:return Im;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}function jm(n,e){n.uniform1fv(this.addr,e)}function Qm(n,e){const t=os(e,this.size,2);n.uniform2fv(this.addr,t)}function e5(n,e){const t=os(e,this.size,3);n.uniform3fv(this.addr,t)}function t5(n,e){const t=os(e,this.size,4);n.uniform4fv(this.addr,t)}function n5(n,e){const t=os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i5(n,e){const t=os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r5(n,e){const t=os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s5(n,e){n.uniform1iv(this.addr,e)}function a5(n,e){n.uniform2iv(this.addr,e)}function o5(n,e){n.uniform3iv(this.addr,e)}function l5(n,e){n.uniform4iv(this.addr,e)}function c5(n,e){n.uniform1uiv(this.addr,e)}function u5(n,e){n.uniform2uiv(this.addr,e)}function f5(n,e){n.uniform3uiv(this.addr,e)}function h5(n,e){n.uniform4uiv(this.addr,e)}function d5(n,e,t){const i=this.cache,r=e.length,s=vo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Ch,s[a])}function p5(n,e,t){const i=this.cache,r=e.length,s=vo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Lh,s[a])}function m5(n,e,t){const i=this.cache,r=e.length,s=vo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Dh,s[a])}function _5(n,e,t){const i=this.cache,r=e.length,s=vo(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ph,s[a])}function g5(n){switch(n){case 5126:return jm;case 35664:return Qm;case 35665:return e5;case 35666:return t5;case 35674:return n5;case 35675:return i5;case 35676:return r5;case 5124:case 35670:return s5;case 35667:case 35671:return a5;case 35668:case 35672:return o5;case 35669:case 35673:return l5;case 5125:return c5;case 36294:return u5;case 36295:return f5;case 36296:return h5;case 35678:case 36198:case 36298:case 36306:case 35682:return d5;case 35679:case 36299:case 36307:return p5;case 35680:case 36300:case 36308:case 36293:return m5;case 36289:case 36303:case 36311:case 36292:return _5}}class v5{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zm(t.type)}}class x5{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g5(t.type)}}class M5{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function b1(n,e){n.seq.push(e),n.map[e.id]=e}function S5(n,e,t){const i=n.name,r=i.length;for(fl.lastIndex=0;;){const s=fl.exec(i),a=fl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){b1(t,c===void 0?new v5(o,n,e):new x5(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new M5(o),b1(t,f)),t=f}}}class Ba{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);S5(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function A1(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const y5=37297;let E5=0;function T5(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const w1=new ze;function b5(n){nt._getMatrix(w1,nt.workingColorSpace,n);const e=`mat3( ${w1.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function R1(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+T5(n.getShaderSource(e),a)}else return r}function A5(n,e){const t=b5(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w5(n,e){let t;switch(e){case v2:t="Linear";break;case x2:t="Reinhard";break;case M2:t="Cineon";break;case S2:t="ACESFilmic";break;case E2:t="AgX";break;case T2:t="Neutral";break;case y2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wa=new D;function R5(){nt.getLuminanceCoefficients(wa);const n=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function P5(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function L5(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ms(n){return n!==""}function C1(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function P1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const D5=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(D5,I5)}const U5=new Map;function I5(n,e){let t=Ge[e];if(t===void 0){const i=U5.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yc(t)}const N5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L1(n){return n.replace(N5,F5)}function F5(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function D1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O5(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function B5(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z5(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qr:e="ENVMAP_MODE_REFRACTION";break}return e}function k5(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yf:e="ENVMAP_BLENDING_MULTIPLY";break;case _2:e="ENVMAP_BLENDING_MIX";break;case g2:e="ENVMAP_BLENDING_ADD";break}return e}function H5(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function V5(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=O5(t),c=B5(t),u=z5(t),f=k5(t),d=H5(t),p=C5(t),_=P5(s),g=r.createProgram();let m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ms).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ms).join(`
`),h.length>0&&(h+=`
`)):(m=[D1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),h=[D1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Ni?w5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,A5("linearToOutputTexel",t.outputColorSpace),R5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),a=yc(a),a=C1(a,t),a=P1(a,t),o=yc(o),o=C1(o,t),o=P1(o,t),a=L1(a),o=L1(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=S+m+a,y=S+h+o,R=A1(r,r.VERTEX_SHADER,E),A=A1(r,r.FRAGMENT_SHADER,y);r.attachShader(g,R),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(P){if(n.debug.checkShaderErrors){const H=r.getProgramInfoLog(g).trim(),B=r.getShaderInfoLog(R).trim(),W=r.getShaderInfoLog(A).trim();let Y=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,A);else{const j=R1(r,R,"vertex"),F=R1(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+j+`
`+F)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||W==="")&&(G=!1);G&&(P.diagnostics={runnable:Y,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:h}})}r.deleteShader(R),r.deleteShader(A),L=new Ba(r,g),T=L5(r,g)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(g,y5)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E5++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=A,this}let G5=0;class W5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new X5(e),t.set(e,i)),i}}class X5{constructor(e){this.id=G5++,this.code=e,this.usedTimes=0}}function q5(n,e,t,i,r,s,a){const o=new uh,l=new W5,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,x,P,H,B){const W=H.fog,Y=B.geometry,G=T.isMeshStandardMaterial?H.environment:null,j=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),F=j&&j.mapping===po?j.image.height:null,ne=_[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ve=ae!==void 0?ae.length:0;let Ie=0;Y.morphAttributes.position!==void 0&&(Ie=1),Y.morphAttributes.normal!==void 0&&(Ie=2),Y.morphAttributes.color!==void 0&&(Ie=3);let je,X,ie,Se;if(ne){const ct=qn[ne];je=ct.vertexShader,X=ct.fragmentShader}else je=T.vertexShader,X=T.fragmentShader,l.update(T),ie=l.getVertexShaderID(T),Se=l.getFragmentShaderID(T);const oe=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Q=B.isInstancedMesh===!0,$=B.isBatchedMesh===!0,ue=!!T.map,_e=!!T.matcap,De=!!j,C=!!T.aoMap,at=!!T.lightMap,Re=!!T.bumpMap,Be=!!T.normalMap,Ee=!!T.displacementMap,it=!!T.emissiveMap,be=!!T.metalnessMap,b=!!T.roughnessMap,v=T.anisotropy>0,O=T.clearcoat>0,J=T.dispersion>0,ee=T.iridescence>0,q=T.sheen>0,Ae=T.transmission>0,se=v&&!!T.anisotropyMap,pe=O&&!!T.clearcoatMap,qe=O&&!!T.clearcoatNormalMap,re=O&&!!T.clearcoatRoughnessMap,xe=ee&&!!T.iridescenceMap,Ue=ee&&!!T.iridescenceThicknessMap,Ne=q&&!!T.sheenColorMap,Me=q&&!!T.sheenRoughnessMap,Je=!!T.specularMap,Ve=!!T.specularColorMap,dt=!!T.specularIntensityMap,U=Ae&&!!T.transmissionMap,fe=Ae&&!!T.thicknessMap,V=!!T.gradientMap,Z=!!T.alphaMap,me=T.alphaTest>0,de=!!T.alphaHash,ke=!!T.extensions;let Mt=Ni;T.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Mt=n.toneMapping);const Bt={shaderID:ne,shaderType:T.type,shaderName:T.name,vertexShader:je,fragmentShader:X,defines:T.defines,customVertexShaderID:ie,customFragmentShaderID:Se,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:$,batchingColor:$&&B._colorsTexture!==null,instancing:Q,instancingColor:Q&&B.instanceColor!==null,instancingMorph:Q&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ns,alphaToCoverage:!!T.alphaToCoverage,map:ue,matcap:_e,envMap:De,envMapMode:De&&j.mapping,envMapCubeUVHeight:F,aoMap:C,lightMap:at,bumpMap:Re,normalMap:Be,displacementMap:d&&Ee,emissiveMap:it,normalMapObjectSpace:Be&&T.normalMapType===R2,normalMapTangentSpace:Be&&T.normalMapType===sh,metalnessMap:be,roughnessMap:b,anisotropy:v,anisotropyMap:se,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:qe,clearcoatRoughnessMap:re,dispersion:J,iridescence:ee,iridescenceMap:xe,iridescenceThicknessMap:Ue,sheen:q,sheenColorMap:Ne,sheenRoughnessMap:Me,specularMap:Je,specularColorMap:Ve,specularIntensityMap:dt,transmission:Ae,transmissionMap:U,thicknessMap:fe,gradientMap:V,opaque:T.transparent===!1&&T.blending===Br&&T.alphaToCoverage===!1,alphaMap:Z,alphaTest:me,alphaHash:de,combine:T.combine,mapUv:ue&&g(T.map.channel),aoMapUv:C&&g(T.aoMap.channel),lightMapUv:at&&g(T.lightMap.channel),bumpMapUv:Re&&g(T.bumpMap.channel),normalMapUv:Be&&g(T.normalMap.channel),displacementMapUv:Ee&&g(T.displacementMap.channel),emissiveMapUv:it&&g(T.emissiveMap.channel),metalnessMapUv:be&&g(T.metalnessMap.channel),roughnessMapUv:b&&g(T.roughnessMap.channel),anisotropyMapUv:se&&g(T.anisotropyMap.channel),clearcoatMapUv:pe&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:qe&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(T.sheenRoughnessMap.channel),specularMapUv:Je&&g(T.specularMap.channel),specularColorMapUv:Ve&&g(T.specularColorMap.channel),specularIntensityMapUv:dt&&g(T.specularIntensityMap.channel),transmissionMapUv:U&&g(T.transmissionMap.channel),thicknessMapUv:fe&&g(T.thicknessMap.channel),alphaMapUv:Z&&g(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Be||v),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(ue||Z),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ie,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ue&&T.map.isVideoTexture===!0&&nt.getTransfer(T.map.colorSpace)===ft,decodeVideoTextureEmissive:it&&T.emissiveMap.isVideoTexture===!0&&nt.getTransfer(T.emissiveMap.colorSpace)===ft,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===In,flipSided:T.side===Zt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function h(T){const x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)x.push(P),x.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(S(x,T),E(x,T),x.push(n.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function S(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function E(T,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){const x=_[T.type];let P;if(x){const H=qn[x];P=r3.clone(H.uniforms)}else P=T.uniforms;return P}function R(T,x){let P;for(let H=0,B=u.length;H<B;H++){const W=u[H];if(W.cacheKey===x){P=W,++P.usedTimes;break}}return P===void 0&&(P=new V5(n,x,T,s),u.push(P)),P}function A(T){if(--T.usedTimes===0){const x=u.indexOf(T);u[x]=u[u.length-1],u.pop(),T.destroy()}}function w(T){l.remove(T)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:L}}function Y5(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function $5(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function U1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function I1(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,d,p,_,g,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=_,h.renderOrder=f.renderOrder,h.z=g,h.group=m),e++,h}function o(f,d,p,_,g,m){const h=a(f,d,p,_,g,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,_,g,m){const h=a(f,d,p,_,g,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||$5),i.length>1&&i.sort(d||U1),r.length>1&&r.sort(d||U1)}function u(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function J5(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new I1,n.set(i,[a])):r>=s.length?(a=new I1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function K5(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Z5(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let j5=0;function Q5(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function e6(n){const e=new K5,t=Z5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new mt,a=new mt;function o(c){let u=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,_=0,g=0,m=0,h=0,S=0,E=0,y=0,R=0,A=0,w=0;c.sort(Q5);for(let T=0,x=c.length;T<x;T++){const P=c[T],H=P.color,B=P.intensity,W=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=H.r*B,f+=H.g*B,d+=H.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],B);w++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,F=t.get(P);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=P.shadow.matrix,S++}i.directional[p]=G,p++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(H).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[g]=G;const j=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,j.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[g]=j.matrix,P.castShadow){const F=t.get(P);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=Y,y++}g++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(H).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=G,m++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const j=P.shadow,F=t.get(P);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,i.pointShadow[_]=F,i.pointShadowMap[_]=Y,i.pointShadowMatrix[_]=P.shadow.matrix,E++}i.point[_]=G,_++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[h]=G,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==p||L.pointLength!==_||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==h||L.numDirectionalShadows!==S||L.numPointShadows!==E||L.numSpotShadows!==y||L.numSpotMaps!==R||L.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,L.directionalLength=p,L.pointLength=_,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=h,L.numDirectionalShadows=S,L.numPointShadows=E,L.numSpotShadows=y,L.numSpotMaps=R,L.numLightProbes=w,i.version=j5++)}function l(c,u){let f=0,d=0,p=0,_=0,g=0;const m=u.matrixWorldInverse;for(let h=0,S=c.length;h<S;h++){const E=c[h];if(E.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(E.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function N1(n){const e=new e6(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function t6(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new N1(n),e.set(r,[o])):s>=a.length?(o=new N1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const n6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function r6(n,e,t){let i=new Jc;const r=new ye,s=new ye,a=new yt,o=new R3({depthPacking:w2}),l=new C3,c={},u=t.maxTextureSize,f={[ki]:Zt,[Zt]:ki,[In]:In},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:n6,fragmentShader:i6}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ot;_.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new vt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let h=this.type;this.render=function(A,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const T=n.getRenderTarget(),x=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ii),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=h!==si&&this.type===si,W=h===si&&this.type!==si;for(let Y=0,G=A.length;Y<G;Y++){const j=A[Y],F=j.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const ne=F.getFrameExtents();if(r.multiply(ne),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,F.mapSize.y=s.y)),F.map===null||B===!0||W===!0){const ve=this.type!==si?{minFilter:Bn,magFilter:Bn}:{};F.map!==null&&F.map.dispose(),F.map=new dr(r.x,r.y,ve),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const ae=F.getViewportCount();for(let ve=0;ve<ae;ve++){const Ie=F.getViewport(ve);a.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),H.viewport(a),F.updateMatrices(j,ve),i=F.getFrustum(),y(w,L,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===si&&S(F,L),F.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(T,x,P)};function S(A,w){const L=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new dr(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,L,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,L,p,g,null)}function E(A,w,L,T){let x=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)x=P;else if(x=L.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const H=x.uuid,B=w.uuid;let W=c[H];W===void 0&&(W={},c[H]=W);let Y=W[B];Y===void 0&&(Y=x.clone(),W[B]=Y,w.addEventListener("dispose",R)),x=Y}if(x.visible=w.visible,x.wireframe=w.wireframe,T===si?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:f[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const H=n.properties.get(x);H.light=L}return x}function y(A,w,L,T,x){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===si)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const B=e.update(A),W=A.material;if(Array.isArray(W)){const Y=B.groups;for(let G=0,j=Y.length;G<j;G++){const F=Y[G],ne=W[F.materialIndex];if(ne&&ne.visible){const ae=E(A,ne,T,x);A.onBeforeShadow(n,A,w,L,B,ae,F),n.renderBufferDirect(L,null,B,ae,A,F),A.onAfterShadow(n,A,w,L,B,ae,F)}}}else if(W.visible){const Y=E(A,W,T,x);A.onBeforeShadow(n,A,w,L,B,Y,null),n.renderBufferDirect(L,null,B,Y,A,null),A.onAfterShadow(n,A,w,L,B,Y,null)}}const H=A.children;for(let B=0,W=H.length;B<W;B++)y(H[B],w,L,T,x)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const T=c[L],x=A.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}}const s6={[Ol]:Bl,[zl]:Vl,[kl]:Gl,[Zr]:Hl,[Bl]:Ol,[Vl]:zl,[Gl]:kl,[Hl]:Zr};function a6(n,e){function t(){let U=!1;const fe=new yt;let V=null;const Z=new yt(0,0,0,0);return{setMask:function(me){V!==me&&!U&&(n.colorMask(me,me,me,me),V=me)},setLocked:function(me){U=me},setClear:function(me,de,ke,Mt,Bt){Bt===!0&&(me*=Mt,de*=Mt,ke*=Mt),fe.set(me,de,ke,Mt),Z.equals(fe)===!1&&(n.clearColor(me,de,ke,Mt),Z.copy(fe))},reset:function(){U=!1,V=null,Z.set(-1,0,0,0)}}}function i(){let U=!1,fe=!1,V=null,Z=null,me=null;return{setReversed:function(de){if(fe!==de){const ke=e.get("EXT_clip_control");fe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const Mt=me;me=null,this.setClear(Mt)}fe=de},getReversed:function(){return fe},setTest:function(de){de?oe(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(de){V!==de&&!U&&(n.depthMask(de),V=de)},setFunc:function(de){if(fe&&(de=s6[de]),Z!==de){switch(de){case Ol:n.depthFunc(n.NEVER);break;case Bl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Vl:n.depthFunc(n.GREATER);break;case Gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=de}},setLocked:function(de){U=de},setClear:function(de){me!==de&&(fe&&(de=1-de),n.clearDepth(de),me=de)},reset:function(){U=!1,V=null,Z=null,me=null,fe=!1}}}function r(){let U=!1,fe=null,V=null,Z=null,me=null,de=null,ke=null,Mt=null,Bt=null;return{setTest:function(ct){U||(ct?oe(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(ct){fe!==ct&&!U&&(n.stencilMask(ct),fe=ct)},setFunc:function(ct,bn,Qn){(V!==ct||Z!==bn||me!==Qn)&&(n.stencilFunc(ct,bn,Qn),V=ct,Z=bn,me=Qn)},setOp:function(ct,bn,Qn){(de!==ct||ke!==bn||Mt!==Qn)&&(n.stencilOp(ct,bn,Qn),de=ct,ke=bn,Mt=Qn)},setLocked:function(ct){U=ct},setClear:function(ct){Bt!==ct&&(n.clearStencil(ct),Bt=ct)},reset:function(){U=!1,fe=null,V=null,Z=null,me=null,de=null,ke=null,Mt=null,Bt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,h=null,S=null,E=null,y=null,R=null,A=null,w=new $e(0,0,0),L=0,T=!1,x=null,P=null,H=null,B=null,W=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=j>=2);let ne=null,ae={};const ve=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),je=new yt().fromArray(ve),X=new yt().fromArray(Ie);function ie(U,fe,V,Z){const me=new Uint8Array(4),de=n.createTexture();n.bindTexture(U,de),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<V;ke++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(fe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return de}const Se={};Se[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(Zr),Re(!1),Be(Lu),oe(n.CULL_FACE),C(Ii);function oe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Ce(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Q(U,fe){return f[U]!==fe?(n.bindFramebuffer(U,fe),f[U]=fe,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function $(U,fe){let V=p,Z=!1;if(U){V=d.get(fe),V===void 0&&(V=[],d.set(fe,V));const me=U.textures;if(V.length!==me.length||V[0]!==n.COLOR_ATTACHMENT0){for(let de=0,ke=me.length;de<ke;de++)V[de]=n.COLOR_ATTACHMENT0+de;V.length=me.length,Z=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,Z=!0);Z&&n.drawBuffers(V)}function ue(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const _e={[er]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[e2]:n.FUNC_REVERSE_SUBTRACT};_e[t2]=n.MIN,_e[n2]=n.MAX;const De={[i2]:n.ZERO,[r2]:n.ONE,[s2]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[f2]:n.SRC_ALPHA_SATURATE,[c2]:n.DST_COLOR,[o2]:n.DST_ALPHA,[a2]:n.ONE_MINUS_SRC_COLOR,[Fl]:n.ONE_MINUS_SRC_ALPHA,[u2]:n.ONE_MINUS_DST_COLOR,[l2]:n.ONE_MINUS_DST_ALPHA,[h2]:n.CONSTANT_COLOR,[d2]:n.ONE_MINUS_CONSTANT_COLOR,[p2]:n.CONSTANT_ALPHA,[m2]:n.ONE_MINUS_CONSTANT_ALPHA};function C(U,fe,V,Z,me,de,ke,Mt,Bt,ct){if(U===Ii){g===!0&&(Ce(n.BLEND),g=!1);return}if(g===!1&&(oe(n.BLEND),g=!0),U!==jp){if(U!==m||ct!==T){if((h!==er||y!==er)&&(n.blendEquation(n.FUNC_ADD),h=er,y=er),ct)switch(U){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ja:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ja:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,E=null,R=null,A=null,w.set(0,0,0),L=0,m=U,T=ct}return}me=me||fe,de=de||V,ke=ke||Z,(fe!==h||me!==y)&&(n.blendEquationSeparate(_e[fe],_e[me]),h=fe,y=me),(V!==S||Z!==E||de!==R||ke!==A)&&(n.blendFuncSeparate(De[V],De[Z],De[de],De[ke]),S=V,E=Z,R=de,A=ke),(Mt.equals(w)===!1||Bt!==L)&&(n.blendColor(Mt.r,Mt.g,Mt.b,Bt),w.copy(Mt),L=Bt),m=U,T=!1}function at(U,fe){U.side===In?Ce(n.CULL_FACE):oe(n.CULL_FACE);let V=U.side===Zt;fe&&(V=!V),Re(V),U.blending===Br&&U.transparent===!1?C(Ii):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const Z=U.stencilWrite;o.setTest(Z),Z&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),it(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){x!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),x=U)}function Be(U){U!==Jp?(oe(n.CULL_FACE),U!==P&&(U===Lu?n.cullFace(n.BACK):U===Kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),P=U}function Ee(U){U!==H&&(G&&n.lineWidth(U),H=U)}function it(U,fe,V){U?(oe(n.POLYGON_OFFSET_FILL),(B!==fe||W!==V)&&(n.polygonOffset(fe,V),B=fe,W=V)):Ce(n.POLYGON_OFFSET_FILL)}function be(U){U?oe(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function b(U){U===void 0&&(U=n.TEXTURE0+Y-1),ne!==U&&(n.activeTexture(U),ne=U)}function v(U,fe,V){V===void 0&&(ne===null?V=n.TEXTURE0+Y-1:V=ne);let Z=ae[V];Z===void 0&&(Z={type:void 0,texture:void 0},ae[V]=Z),(Z.type!==U||Z.texture!==fe)&&(ne!==V&&(n.activeTexture(V),ne=V),n.bindTexture(U,fe||Se[U]),Z.type=U,Z.texture=fe)}function O(){const U=ae[ne];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(U){je.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),je.copy(U))}function Me(U){X.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function Je(U,fe){let V=c.get(fe);V===void 0&&(V=new WeakMap,c.set(fe,V));let Z=V.get(U);Z===void 0&&(Z=n.getUniformBlockIndex(fe,U.name),V.set(U,Z))}function Ve(U,fe){const Z=c.get(fe).get(U);l.get(fe)!==Z&&(n.uniformBlockBinding(fe,Z,U.__bindingPointIndex),l.set(fe,Z))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,ae={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,h=null,S=null,E=null,y=null,R=null,A=null,w=new $e(0,0,0),L=0,T=!1,x=null,P=null,H=null,B=null,W=null,je.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:Q,drawBuffers:$,useProgram:ue,setBlending:C,setMaterial:at,setFlipSided:Re,setCullFace:Be,setLineWidth:Ee,setPolygonOffset:it,setScissorTest:be,activeTexture:b,bindTexture:v,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:xe,texImage3D:Ue,updateUBOMapping:Je,uniformBlockBinding:Ve,texStorage2D:qe,texStorage3D:re,texSubImage2D:q,texSubImage3D:Ae,compressedTexSubImage2D:se,compressedTexSubImage3D:pe,scissor:Ne,viewport:Me,reset:dt}}function o6(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,v){return p?new OffscreenCanvas(b,v):ja("canvas")}function g(b,v,O){let J=1;const ee=be(b);if((ee.width>O||ee.height>O)&&(J=O/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const q=Math.floor(J*ee.width),Ae=Math.floor(J*ee.height);f===void 0&&(f=_(q,Ae));const se=v?_(q,Ae):f;return se.width=q,se.height=Ae,se.getContext("2d").drawImage(b,0,0,q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Ae+")."),se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),b;return b}function m(b){return b.generateMipmaps}function h(b){n.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(b,v,O,J,ee=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=v;if(v===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),v===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),v===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),v===n.RGBA){const Ae=ee?Ka:nt.getTransfer(J);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Ae===ft?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(b,v){let O;return b?v===null||v===hr||v===es?O=n.DEPTH24_STENCIL8:v===oi?O=n.DEPTH32F_STENCIL8:v===Is&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hr||v===es?O=n.DEPTH_COMPONENT24:v===oi?O=n.DEPTH_COMPONENT32F:v===Is&&(O=n.DEPTH_COMPONENT16),O}function R(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Bn&&b.minFilter!==Yn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function A(b){const v=b.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&u.delete(v)}function w(b){const v=b.target;v.removeEventListener("dispose",w),x(v)}function L(b){const v=i.get(b);if(v.__webglInit===void 0)return;const O=b.source,J=d.get(O);if(J){const ee=J[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(b),Object.keys(J).length===0&&d.delete(O)}i.remove(b)}function T(b){const v=i.get(b);n.deleteTexture(v.__webglTexture);const O=b.source,J=d.get(O);delete J[v.__cacheKey],a.memory.textures--}function x(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ee=0;ee<v.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=b.textures;for(let J=0,ee=O.length;J<ee;J++){const q=i.get(O[J]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[J])}i.remove(b)}let P=0;function H(){P=0}function B(){const b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function W(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function Y(b,v){const O=i.get(b);if(b.isVideoTexture&&Ee(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,b,v);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function G(b,v){const O=i.get(b);if(b.version>0&&O.__version!==b.version){X(O,b,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function j(b,v){const O=i.get(b);if(b.version>0&&O.__version!==b.version){X(O,b,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function F(b,v){const O=i.get(b);if(b.version>0&&O.__version!==b.version){ie(O,b,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const ne={[ql]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},ae={[Bn]:n.NEAREST,[b2]:n.NEAREST_MIPMAP_NEAREST,[na]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[ar]:n.LINEAR_MIPMAP_LINEAR},ve={[C2]:n.NEVER,[N2]:n.ALWAYS,[P2]:n.LESS,[ah]:n.LEQUAL,[L2]:n.EQUAL,[I2]:n.GEQUAL,[D2]:n.GREATER,[U2]:n.NOTEQUAL};function Ie(b,v){if(v.type===oi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Yn||v.magFilter===Do||v.magFilter===na||v.magFilter===ar||v.minFilter===Yn||v.minFilter===Do||v.minFilter===na||v.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ne[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ne[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ne[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ae[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ae[v.minFilter]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Bn||v.minFilter!==na&&v.minFilter!==ar||v.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function je(b,v){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",A));const J=v.source;let ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));const q=W(v);if(q!==b.__cacheKey){ee[q]===void 0&&(ee[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[q].usedTimes++;const Ae=ee[b.__cacheKey];Ae!==void 0&&(ee[b.__cacheKey].usedTimes--,Ae.usedTimes===0&&T(v)),b.__cacheKey=q,b.__webglTexture=ee[q].texture}return O}function X(b,v,O){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);const ee=je(b,v),q=v.source;t.bindTexture(J,b.__webglTexture,n.TEXTURE0+O);const Ae=i.get(q);if(q.version!==Ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);const se=nt.getPrimaries(nt.workingColorSpace),pe=v.colorSpace===bi?null:nt.getPrimaries(v.colorSpace),qe=v.colorSpace===bi||se===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let re=g(v.image,!1,r.maxTextureSize);re=it(v,re);const xe=s.convert(v.format,v.colorSpace),Ue=s.convert(v.type);let Ne=E(v.internalFormat,xe,Ue,v.colorSpace,v.isVideoTexture);Ie(J,v);let Me;const Je=v.mipmaps,Ve=v.isVideoTexture!==!0,dt=Ae.__version===void 0||ee===!0,U=q.dataReady,fe=R(v,re);if(v.isDepthTexture)Ne=y(v.format===ts,v.type),dt&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,Ne,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ne,re.width,re.height,0,xe,Ue,null));else if(v.isDataTexture)if(Je.length>0){Ve&&dt&&t.texStorage2D(n.TEXTURE_2D,fe,Ne,Je[0].width,Je[0].height);for(let V=0,Z=Je.length;V<Z;V++)Me=Je[V],Ve?U&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Me.width,Me.height,xe,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,V,Ne,Me.width,Me.height,0,xe,Ue,Me.data);v.generateMipmaps=!1}else Ve?(dt&&t.texStorage2D(n.TEXTURE_2D,fe,Ne,re.width,re.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,xe,Ue,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ne,re.width,re.height,0,xe,Ue,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ve&&dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Ne,Je[0].width,Je[0].height,re.depth);for(let V=0,Z=Je.length;V<Z;V++)if(Me=Je[V],v.format!==On)if(xe!==null)if(Ve){if(U)if(v.layerUpdates.size>0){const me=f1(Me.width,Me.height,v.format,v.type);for(const de of v.layerUpdates){const ke=Me.data.subarray(de*me/Me.data.BYTES_PER_ELEMENT,(de+1)*me/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,de,Me.width,Me.height,1,xe,ke)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,Me.width,Me.height,re.depth,xe,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Ne,Me.width,Me.height,re.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,Me.width,Me.height,re.depth,xe,Ue,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Ne,Me.width,Me.height,re.depth,0,xe,Ue,Me.data)}else{Ve&&dt&&t.texStorage2D(n.TEXTURE_2D,fe,Ne,Je[0].width,Je[0].height);for(let V=0,Z=Je.length;V<Z;V++)Me=Je[V],v.format!==On?xe!==null?Ve?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,Me.width,Me.height,xe,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Ne,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?U&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Me.width,Me.height,xe,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,V,Ne,Me.width,Me.height,0,xe,Ue,Me.data)}else if(v.isDataArrayTexture)if(Ve){if(dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Ne,re.width,re.height,re.depth),U)if(v.layerUpdates.size>0){const V=f1(re.width,re.height,v.format,v.type);for(const Z of v.layerUpdates){const me=re.data.subarray(Z*V/re.data.BYTES_PER_ELEMENT,(Z+1)*V/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,xe,Ue,me)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Ue,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,re.width,re.height,re.depth,0,xe,Ue,re.data);else if(v.isData3DTexture)Ve?(dt&&t.texStorage3D(n.TEXTURE_3D,fe,Ne,re.width,re.height,re.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Ue,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,re.width,re.height,re.depth,0,xe,Ue,re.data);else if(v.isFramebufferTexture){if(dt)if(Ve)t.texStorage2D(n.TEXTURE_2D,fe,Ne,re.width,re.height);else{let V=re.width,Z=re.height;for(let me=0;me<fe;me++)t.texImage2D(n.TEXTURE_2D,me,Ne,V,Z,0,xe,Ue,null),V>>=1,Z>>=1}}else if(Je.length>0){if(Ve&&dt){const V=be(Je[0]);t.texStorage2D(n.TEXTURE_2D,fe,Ne,V.width,V.height)}for(let V=0,Z=Je.length;V<Z;V++)Me=Je[V],Ve?U&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,xe,Ue,Me):t.texImage2D(n.TEXTURE_2D,V,Ne,xe,Ue,Me);v.generateMipmaps=!1}else if(Ve){if(dt){const V=be(re);t.texStorage2D(n.TEXTURE_2D,fe,Ne,V.width,V.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ue,re)}else t.texImage2D(n.TEXTURE_2D,0,Ne,xe,Ue,re);m(v)&&h(J),Ae.__version=q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ie(b,v,O){if(v.image.length!==6)return;const J=je(b,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+O);const q=i.get(ee);if(ee.version!==q.__version||J===!0){t.activeTexture(n.TEXTURE0+O);const Ae=nt.getPrimaries(nt.workingColorSpace),se=v.colorSpace===bi?null:nt.getPrimaries(v.colorSpace),pe=v.colorSpace===bi||Ae===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const qe=v.isCompressedTexture||v.image[0].isCompressedTexture,re=v.image[0]&&v.image[0].isDataTexture,xe=[];for(let Z=0;Z<6;Z++)!qe&&!re?xe[Z]=g(v.image[Z],!0,r.maxCubemapSize):xe[Z]=re?v.image[Z].image:v.image[Z],xe[Z]=it(v,xe[Z]);const Ue=xe[0],Ne=s.convert(v.format,v.colorSpace),Me=s.convert(v.type),Je=E(v.internalFormat,Ne,Me,v.colorSpace),Ve=v.isVideoTexture!==!0,dt=q.__version===void 0||J===!0,U=ee.dataReady;let fe=R(v,Ue);Ie(n.TEXTURE_CUBE_MAP,v);let V;if(qe){Ve&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Je,Ue.width,Ue.height);for(let Z=0;Z<6;Z++){V=xe[Z].mipmaps;for(let me=0;me<V.length;me++){const de=V[me];v.format!==On?Ne!==null?Ve?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,0,0,de.width,de.height,Ne,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,Je,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,0,0,de.width,de.height,Ne,Me,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,Je,de.width,de.height,0,Ne,Me,de.data)}}}else{if(V=v.mipmaps,Ve&&dt){V.length>0&&fe++;const Z=be(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Je,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){Ve?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,xe[Z].width,xe[Z].height,Ne,Me,xe[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Je,xe[Z].width,xe[Z].height,0,Ne,Me,xe[Z].data);for(let me=0;me<V.length;me++){const ke=V[me].image[Z].image;Ve?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,0,0,ke.width,ke.height,Ne,Me,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,Je,ke.width,ke.height,0,Ne,Me,ke.data)}}else{Ve?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ne,Me,xe[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Je,Ne,Me,xe[Z]);for(let me=0;me<V.length;me++){const de=V[me];Ve?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,0,0,Ne,Me,de.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,Je,Ne,Me,de.image[Z])}}}m(v)&&h(n.TEXTURE_CUBE_MAP),q.__version=ee.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Se(b,v,O,J,ee,q){const Ae=s.convert(O.format,O.colorSpace),se=s.convert(O.type),pe=E(O.internalFormat,Ae,se,O.colorSpace),qe=i.get(v),re=i.get(O);if(re.__renderTarget=v,!qe.__hasExternalTextures){const xe=Math.max(1,v.width>>q),Ue=Math.max(1,v.height>>q);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,q,pe,xe,Ue,v.depth,0,Ae,se,null):t.texImage2D(ee,q,pe,xe,Ue,0,Ae,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Be(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,re.__webglTexture,0,Re(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(b,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){const J=v.depthTexture,ee=J&&J.isDepthTexture?J.type:null,q=y(v.stencilBuffer,ee),Ae=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=Re(v);Be(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,q,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,b)}else{const J=v.textures;for(let ee=0;ee<J.length;ee++){const q=J[ee],Ae=s.convert(q.format,q.colorSpace),se=s.convert(q.type),pe=E(q.internalFormat,Ae,se,q.colorSpace),qe=Re(v);O&&Be(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,pe,v.width,v.height):Be(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,pe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,pe,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);const ee=J.__webglTexture,q=Re(v);if(v.depthTexture.format===zr)Be(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(v.depthTexture.format===ts)Be(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Q(b){const v=i.get(b),O=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const J=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=J}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(v.__webglFramebuffer,b)}else if(O){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),oe(v.__webglDepthbuffer[J],b,!1);else{const ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),oe(v.__webglDepthbuffer,b,!1);else{const J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(b,v,O){const J=i.get(b);v!==void 0&&Se(J.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Q(b)}function ue(b){const v=b.texture,O=i.get(b),J=i.get(v);b.addEventListener("dispose",w);const ee=b.textures,q=b.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let pe=0;pe<v.mipmaps.length;pe++)O.__webglFramebuffer[se][pe]=n.createFramebuffer()}else O.__webglFramebuffer[se]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)O.__webglFramebuffer[se]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let se=0,pe=ee.length;se<pe;se++){const qe=i.get(ee[se]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&Be(b)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<ee.length;se++){const pe=ee[se];O.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[se]);const qe=s.convert(pe.format,pe.colorSpace),re=s.convert(pe.type),xe=E(pe.internalFormat,qe,re,pe.colorSpace,b.isXRRenderTarget===!0),Ue=Re(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,xe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,O.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)Se(O.__webglFramebuffer[se][pe],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,pe);else Se(O.__webglFramebuffer[se],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let se=0,pe=ee.length;se<pe;se++){const qe=ee[se],re=i.get(qe);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Ie(n.TEXTURE_2D,qe),Se(O.__webglFramebuffer,b,qe,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),m(qe)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,J.__webglTexture),Ie(se,v),v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)Se(O.__webglFramebuffer[pe],b,v,n.COLOR_ATTACHMENT0,se,pe);else Se(O.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,se,0);m(v)&&h(se),t.unbindTexture()}b.depthBuffer&&Q(b)}function _e(b){const v=b.textures;for(let O=0,J=v.length;O<J;O++){const ee=v[O];if(m(ee)){const q=S(b),Ae=i.get(ee).__webglTexture;t.bindTexture(q,Ae),h(q),t.unbindTexture()}}}const De=[],C=[];function at(b){if(b.samples>0){if(Be(b)===!1){const v=b.textures,O=b.width,J=b.height;let ee=n.COLOR_BUFFER_BIT;const q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(b),se=v.length>1;if(se)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[pe]);const qe=i.get(v[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,O,J,0,0,O,J,ee,n.NEAREST),l===!0&&(De.length=0,C.length=0,De.push(n.COLOR_ATTACHMENT0+pe),b.depthBuffer&&b.resolveDepthBuffer===!1&&(De.push(q),C.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[pe]);const qe=i.get(v[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Re(b){return Math.min(r.maxSamples,b.samples)}function Be(b){const v=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ee(b){const v=a.render.frame;u.get(b)!==v&&(u.set(b,v),b.update())}function it(b,v){const O=b.colorSpace,J=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==ns&&O!==bi&&(nt.getTransfer(O)===ft?(J!==On||ee!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function be(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=$,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Be}function l6(n,e){function t(i,r=bi){let s;const a=nt.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===Gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jf)return n.BYTE;if(i===Kf)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Xs)return n.HALF_FLOAT;if(i===jf)return n.ALPHA;if(i===Qf)return n.RGB;if(i===On)return n.RGBA;if(i===eh)return n.LUMINANCE;if(i===th)return n.LUMINANCE_ALPHA;if(i===zr)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===nh)return n.RED;if(i===Xc)return n.RED_INTEGER;if(i===ih)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===Ua||i===Ia||i===Na||i===Fa)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Jl||i===Kl||i===Zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jl||i===Ql)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ec)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===rc||i===sc||i===ac||i===oc||i===lc||i===cc||i===uc||i===fc||i===hc||i===dc||i===pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oa||i===mc||i===_c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Oa)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===gc||i===vc||i===xc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Oa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const c6={type:"move"};class hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),h=this._getHandJoint(c,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c6)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const u6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h6{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new jt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new hi({vertexShader:u6,fragmentShader:f6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new go(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d6 extends as{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,_=null;const g=new h6,m=t.getContextAttributes();let h=null,S=null;const E=[],y=[],R=new ye;let A=null;const w=new fn;w.viewport=new yt;const L=new fn;L.viewport=new yt;const T=[w,L],x=new U3;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=E[X];return ie===void 0&&(ie=new hl,E[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=E[X];return ie===void 0&&(ie=new hl,E[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=E[X];return ie===void 0&&(ie=new hl,E[X]=ie),ie.getHandSpace()};function B(X){const ie=y.indexOf(X.inputSource);if(ie===-1)return;const Se=E[ie];Se!==void 0&&(Se.update(X.inputSource,X.frame,c||a),Se.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Y);for(let X=0;X<E.length;X++){const ie=y[X];ie!==null&&(y[X]=null,E[X].disconnect(ie))}P=null,H=null,g.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,S=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:On,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Se=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?ts:zr,Se=m.stencil?es:hr);const Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new dr(d.textureWidth,d.textureHeight,{format:On,type:fi,depthTexture:new Mh(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),je.setContext(r),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(X){for(let ie=0;ie<X.removed.length;ie++){const Se=X.removed[ie],oe=y.indexOf(Se);oe>=0&&(y[oe]=null,E[oe].disconnect(Se))}for(let ie=0;ie<X.added.length;ie++){const Se=X.added[ie];let oe=y.indexOf(Se);if(oe===-1){for(let Q=0;Q<E.length;Q++)if(Q>=y.length){y.push(Se),oe=Q;break}else if(y[Q]===null){y[Q]=Se,oe=Q;break}if(oe===-1)break}const Ce=E[oe];Ce&&Ce.connect(Se)}}const G=new D,j=new D;function F(X,ie,Se){G.setFromMatrixPosition(ie.matrixWorld),j.setFromMatrixPosition(Se.matrixWorld);const oe=G.distanceTo(j),Ce=ie.projectionMatrix.elements,Q=Se.projectionMatrix.elements,$=Ce[14]/(Ce[10]-1),ue=Ce[14]/(Ce[10]+1),_e=(Ce[9]+1)/Ce[5],De=(Ce[9]-1)/Ce[5],C=(Ce[8]-1)/Ce[0],at=(Q[8]+1)/Q[0],Re=$*C,Be=$*at,Ee=oe/(-C+at),it=Ee*-C;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(it),X.translateZ(Ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ce[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const be=$+Ee,b=ue+Ee,v=Re-it,O=Be+(oe-it),J=_e*ue/b*be,ee=De*ue/b*be;X.projectionMatrix.makePerspective(v,O,J,ee,be,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ie=X.near,Se=X.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),x.near=L.near=w.near=ie,x.far=L.far=w.far=Se,(P!==x.near||H!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,H=x.far),w.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,x.layers.mask=w.layers.mask|L.layers.mask;const oe=X.parent,Ce=x.cameras;ne(x,oe);for(let Q=0;Q<Ce.length;Q++)ne(Ce[Q],oe);Ce.length===2?F(x,w,L):x.projectionMatrix.copy(w.projectionMatrix),ae(X,x,oe)};function ae(X,ie,Se){Se===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(Se.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Mc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let ve=null;function Ie(X,ie){if(u=ie.getViewerPose(c||a),_=ie,u!==null){const Se=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let oe=!1;Se.length!==x.cameras.length&&(x.cameras.length=0,oe=!0);for(let Q=0;Q<Se.length;Q++){const $=Se[Q];let ue=null;if(p!==null)ue=p.getViewport($);else{const De=f.getViewSubImage(d,$);ue=De.viewport,Q===0&&(e.setRenderTargetTextures(S,De.colorTexture,d.ignoreDepthValues?void 0:De.depthStencilTexture),e.setRenderTarget(S))}let _e=T[Q];_e===void 0&&(_e=new fn,_e.layers.enable(Q),_e.viewport=new yt,T[Q]=_e),_e.matrix.fromArray($.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray($.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ue.x,ue.y,ue.width,ue.height),Q===0&&(x.matrix.copy(_e.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),oe===!0&&x.cameras.push(_e)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Q=f.getDepthInformation(Se[0]);Q&&Q.isValid&&Q.texture&&g.init(e,Q,r.renderState)}}for(let Se=0;Se<E.length;Se++){const oe=y[Se],Ce=E[Se];oe!==null&&Ce!==void 0&&Ce.update(oe,ie,c||a)}ve&&ve(X,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),_=null}const je=new Rh;je.setAnimationLoop(Ie),this.setAnimationLoop=function(X){ve=X},this.dispose=function(){}}}const Ji=new Zn,p6=new mt;function m6(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,ph(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,S,E,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(s(m,h),_(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),g(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,S,E):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Zt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Zt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const S=e.get(h),E=S.envMap,y=S.envMapRotation;E&&(m.envMap.value=E,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(p6.makeRotationFromEuler(Ji)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,S,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=E*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){const S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _6(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){const y=E.program;i.uniformBlockBinding(S,y)}function c(S,E){let y=r[S.id];y===void 0&&(_(S),y=u(S),r[S.id]=y,S.addEventListener("dispose",m));const R=E.program;i.updateUBOMapping(S,R);const A=e.render.frame;s[S.id]!==A&&(d(S),s[S.id]=A)}function u(S){const E=f();S.__bindingPointIndex=E;const y=n.createBuffer(),R=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const E=r[S.id],y=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,w=y.length;A<w;A++){const L=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,x=L.length;T<x;T++){const P=L[T];if(p(P,A,T,R)===!0){const H=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let Y=0;Y<B.length;Y++){const G=B[Y],j=g(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+W,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,E,y,R){const A=S.value,w=E+"_"+y;if(R[w]===void 0)return typeof A=="number"||typeof A=="boolean"?R[w]=A:R[w]=A.clone(),!0;{const L=R[w];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[w]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function _(S){const E=S.uniforms;let y=0;const R=16;for(let w=0,L=E.length;w<L;w++){const T=Array.isArray(E[w])?E[w]:[E[w]];for(let x=0,P=T.length;x<P;x++){const H=T[x],B=Array.isArray(H.value)?H.value:[H.value];for(let W=0,Y=B.length;W<Y;W++){const G=B[W],j=g(G),F=y%R,ne=F%j.boundary,ae=F+ne;y+=ne,ae!==0&&R-ae<j.storage&&(y+=R-ae),H.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=j.storage}}}const A=y%R;return A>0&&(y+=R-A),S.__size=y,S.__cache={},this}function g(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){const E=S.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function h(){for(const S in r)n.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class Uh{constructor(e={}){const{canvas:t=O2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,h=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Ni,this.toneMappingExposure=1;const y=this;let R=!1,A=0,w=0,L=null,T=-1,x=null;const P=new yt,H=new yt;let B=null;const W=new $e(0);let Y=0,G=t.width,j=t.height,F=1,ne=null,ae=null;const ve=new yt(0,0,G,j),Ie=new yt(0,0,G,j);let je=!1;const X=new Jc;let ie=!1,Se=!1;const oe=new mt,Ce=new mt,Q=new D,$=new yt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function De(){return L===null?F:1}let C=i;function at(M,I){return t.getContext(M,I)}try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hc}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",de,!1),C===null){const I="webgl2";if(C=at(I,M),C===null)throw at(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Re,Be,Ee,it,be,b,v,O,J,ee,q,Ae,se,pe,qe,re,xe,Ue,Ne,Me,Je,Ve,dt,U;function fe(){Re=new Am(C),Re.init(),Ve=new l6(C,Re),Be=new Mm(C,Re,e,Ve),Ee=new a6(C,Re),Be.reverseDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),it=new Cm(C),be=new Y5,b=new o6(C,Re,Ee,be,Be,Ve,it),v=new ym(y),O=new bm(y),J=new F3(C),dt=new vm(C,J),ee=new wm(C,J,it,dt),q=new Lm(C,ee,J,it),Ne=new Pm(C,Be,b),re=new Sm(be),Ae=new q5(y,v,O,Re,Be,dt,re),se=new m6(y,be),pe=new J5,qe=new t6(Re),Ue=new gm(y,v,O,Ee,q,p,l),xe=new r6(y,q,Be),U=new _6(C,it,Be,Ee),Me=new xm(C,Re,it),Je=new Rm(C,Re,it),it.programs=Ae.programs,y.capabilities=Be,y.extensions=Re,y.properties=be,y.renderLists=pe,y.shadowMap=xe,y.state=Ee,y.info=it}fe();const V=new d6(y,C);this.xr=V,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(M){M!==void 0&&(F=M,this.setSize(G,j,!1))},this.getSize=function(M){return M.set(G,j)},this.setSize=function(M,I,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,j=I,t.width=Math.floor(M*F),t.height=Math.floor(I*F),z===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(G*F,j*F).floor()},this.setDrawingBufferSize=function(M,I,z){G=M,j=I,F=z,t.width=Math.floor(M*z),t.height=Math.floor(I*z),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(ve)},this.setViewport=function(M,I,z,k){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,I,z,k),Ee.viewport(P.copy(ve).multiplyScalar(F).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,I,z,k){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,I,z,k),Ee.scissor(H.copy(Ie).multiplyScalar(F).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){Ee.setScissorTest(je=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){ae=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(M=!0,I=!0,z=!0){let k=0;if(M){let N=!1;if(L!==null){const te=L.texture.format;N=te===Yc||te===qc||te===Xc}if(N){const te=L.texture.type,he=te===fi||te===hr||te===Is||te===es||te===Gc||te===Wc,ge=Ue.getClearColor(),Te=Ue.getClearAlpha(),Fe=ge.r,Oe=ge.g,Pe=ge.b;he?(_[0]=Fe,_[1]=Oe,_[2]=Pe,_[3]=Te,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=Fe,g[1]=Oe,g[2]=Pe,g[3]=Te,C.clearBufferiv(C.COLOR,0,g))}else k|=C.COLOR_BUFFER_BIT}I&&(k|=C.DEPTH_BUFFER_BIT),z&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ue.dispose(),pe.dispose(),qe.dispose(),be.dispose(),v.dispose(),O.dispose(),q.dispose(),dt.dispose(),U.dispose(),Ae.dispose(),V.dispose(),V.removeEventListener("sessionstart",iu),V.removeEventListener("sessionend",ru),Hi.stop()};function Z(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=it.autoReset,I=xe.enabled,z=xe.autoUpdate,k=xe.needsUpdate,N=xe.type;fe(),it.autoReset=M,xe.enabled=I,xe.autoUpdate=z,xe.needsUpdate=k,xe.type=N}function de(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ke(M){const I=M.target;I.removeEventListener("dispose",ke),Mt(I)}function Mt(M){Bt(M),be.remove(M)}function Bt(M){const I=be.get(M).programs;I!==void 0&&(I.forEach(function(z){Ae.releaseProgram(z)}),M.isShaderMaterial&&Ae.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,z,k,N,te){I===null&&(I=ue);const he=N.isMesh&&N.matrixWorld.determinant()<0,ge=Ih(M,I,z,k,N);Ee.setMaterial(k,he);let Te=z.index,Fe=1;if(k.wireframe===!0){if(Te=ee.getWireframeAttribute(z),Te===void 0)return;Fe=2}const Oe=z.drawRange,Pe=z.attributes.position;let Qe=Oe.start*Fe,ot=(Oe.start+Oe.count)*Fe;te!==null&&(Qe=Math.max(Qe,te.start*Fe),ot=Math.min(ot,(te.start+te.count)*Fe)),Te!==null?(Qe=Math.max(Qe,0),ot=Math.min(ot,Te.count)):Pe!=null&&(Qe=Math.max(Qe,0),ot=Math.min(ot,Pe.count));const At=ot-Qe;if(At<0||At===1/0)return;dt.setup(N,k,ge,z,Te);let St,rt=Me;if(Te!==null&&(St=J.get(Te),rt=Je,rt.setIndex(St)),N.isMesh)k.wireframe===!0?(Ee.setLineWidth(k.wireframeLinewidth*De()),rt.setMode(C.LINES)):rt.setMode(C.TRIANGLES);else if(N.isLine){let Le=k.linewidth;Le===void 0&&(Le=1),Ee.setLineWidth(Le*De()),N.isLineSegments?rt.setMode(C.LINES):N.isLineLoop?rt.setMode(C.LINE_LOOP):rt.setMode(C.LINE_STRIP)}else N.isPoints?rt.setMode(C.POINTS):N.isSprite&&rt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Le=N._multiDrawStarts,Nt=N._multiDrawCounts,lt=N._multiDrawCount,An=Te?J.get(Te).bytesPerElement:1,mr=be.get(k).currentProgram.getUniforms();for(let rn=0;rn<lt;rn++)mr.setValue(C,"_gl_DrawID",rn),rt.render(Le[rn]/An,Nt[rn])}else if(N.isInstancedMesh)rt.renderInstances(Qe,At,N.count);else if(z.isInstancedBufferGeometry){const Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Nt=Math.min(z.instanceCount,Le);rt.renderInstances(Qe,At,Nt)}else rt.render(Qe,At)};function ct(M,I,z){M.transparent===!0&&M.side===In&&M.forceSinglePass===!1?(M.side=Zt,M.needsUpdate=!0,Zs(M,I,z),M.side=ki,M.needsUpdate=!0,Zs(M,I,z),M.side=In):Zs(M,I,z)}this.compile=function(M,I,z=null){z===null&&(z=M),h=qe.get(z),h.init(I),E.push(h),z.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),M!==z&&M.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();const k=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){const ge=te[he];ct(ge,z,N),k.add(ge)}else ct(te,z,N),k.add(te)}),E.pop(),h=null,k},this.compileAsync=function(M,I,z=null){const k=this.compile(M,I,z);return new Promise(N=>{function te(){if(k.forEach(function(he){be.get(he).currentProgram.isReady()&&k.delete(he)}),k.size===0){N(M);return}setTimeout(te,10)}Re.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let bn=null;function Qn(M){bn&&bn(M)}function iu(){Hi.stop()}function ru(){Hi.start()}const Hi=new Rh;Hi.setAnimationLoop(Qn),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(M){bn=M,V.setAnimationLoop(M),M===null?Hi.stop():Hi.start()},V.addEventListener("sessionstart",iu),V.addEventListener("sessionend",ru),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(I),I=V.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,I,L),h=qe.get(M,E.length),h.init(I),E.push(h),Ce.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(Ce),Se=this.localClippingEnabled,ie=re.init(this.clippingPlanes,Se),m=pe.get(M,S.length),m.init(),S.push(m),V.enabled===!0&&V.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&xo(te,I,-1/0,y.sortObjects)}xo(M,I,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ne,ae),_e=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,_e&&Ue.addToRenderList(m,M),this.info.render.frame++,ie===!0&&re.beginShadows();const z=h.state.shadowsArray;xe.render(z,M,I),ie===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,N=m.transmissive;if(h.setupLights(),I.isArrayCamera){const te=I.cameras;if(N.length>0)for(let he=0,ge=te.length;he<ge;he++){const Te=te[he];au(k,N,M,Te)}_e&&Ue.render(M);for(let he=0,ge=te.length;he<ge;he++){const Te=te[he];su(m,M,Te,Te.viewport)}}else N.length>0&&au(k,N,M,I),_e&&Ue.render(M),su(m,M,I);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,I),dt.resetDefaultState(),T=-1,x=null,E.pop(),E.length>0?(h=E[E.length-1],ie===!0&&re.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function xo(M,I,z,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)h.pushLight(M),M.castShadow&&h.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||X.intersectsSprite(M)){k&&$.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ce);const he=q.update(M),ge=M.material;ge.visible&&m.push(M,he,ge,z,$.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||X.intersectsObject(M))){const he=q.update(M),ge=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),$.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),$.copy(he.boundingSphere.center)),$.applyMatrix4(M.matrixWorld).applyMatrix4(Ce)),Array.isArray(ge)){const Te=he.groups;for(let Fe=0,Oe=Te.length;Fe<Oe;Fe++){const Pe=Te[Fe],Qe=ge[Pe.materialIndex];Qe&&Qe.visible&&m.push(M,he,Qe,z,$.z,Pe)}}else ge.visible&&m.push(M,he,ge,z,$.z,null)}}const te=M.children;for(let he=0,ge=te.length;he<ge;he++)xo(te[he],I,z,k)}function su(M,I,z,k){const N=M.opaque,te=M.transmissive,he=M.transparent;h.setupLightsView(z),ie===!0&&re.setGlobalState(y.clippingPlanes,z),k&&Ee.viewport(P.copy(k)),N.length>0&&Ks(N,I,z),te.length>0&&Ks(te,I,z),he.length>0&&Ks(he,I,z),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function au(M,I,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[k.id]===void 0&&(h.state.transmissionRenderTarget[k.id]=new dr(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Xs:fi,minFilter:ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const te=h.state.transmissionRenderTarget[k.id],he=k.viewport||P;te.setSize(he.z,he.w);const ge=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(W),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),_e&&Ue.render(z);const Te=y.toneMapping;y.toneMapping=Ni;const Fe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),h.setupLightsView(k),ie===!0&&re.setGlobalState(y.clippingPlanes,k),Ks(M,z,k),b.updateMultisampleRenderTarget(te),b.updateRenderTargetMipmap(te),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Pe=0,Qe=I.length;Pe<Qe;Pe++){const ot=I[Pe],At=ot.object,St=ot.geometry,rt=ot.material,Le=ot.group;if(rt.side===In&&At.layers.test(k.layers)){const Nt=rt.side;rt.side=Zt,rt.needsUpdate=!0,ou(At,z,k,St,rt,Le),rt.side=Nt,rt.needsUpdate=!0,Oe=!0}}Oe===!0&&(b.updateMultisampleRenderTarget(te),b.updateRenderTargetMipmap(te))}y.setRenderTarget(ge),y.setClearColor(W,Y),Fe!==void 0&&(k.viewport=Fe),y.toneMapping=Te}function Ks(M,I,z){const k=I.isScene===!0?I.overrideMaterial:null;for(let N=0,te=M.length;N<te;N++){const he=M[N],ge=he.object,Te=he.geometry,Fe=k===null?he.material:k,Oe=he.group;ge.layers.test(z.layers)&&ou(ge,I,z,Te,Fe,Oe)}}function ou(M,I,z,k,N,te){M.onBeforeRender(y,I,z,k,N,te),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(y,I,z,k,M,te),N.transparent===!0&&N.side===In&&N.forceSinglePass===!1?(N.side=Zt,N.needsUpdate=!0,y.renderBufferDirect(z,I,k,N,M,te),N.side=ki,N.needsUpdate=!0,y.renderBufferDirect(z,I,k,N,M,te),N.side=In):y.renderBufferDirect(z,I,k,N,M,te),M.onAfterRender(y,I,z,k,N,te)}function Zs(M,I,z){I.isScene!==!0&&(I=ue);const k=be.get(M),N=h.state.lights,te=h.state.shadowsArray,he=N.state.version,ge=Ae.getParameters(M,N.state,te,I,z),Te=Ae.getProgramCacheKey(ge);let Fe=k.programs;k.environment=M.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(M.isMeshStandardMaterial?O:v).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Fe===void 0&&(M.addEventListener("dispose",ke),Fe=new Map,k.programs=Fe);let Oe=Fe.get(Te);if(Oe!==void 0){if(k.currentProgram===Oe&&k.lightsStateVersion===he)return cu(M,ge),Oe}else ge.uniforms=Ae.getUniforms(M),M.onBeforeCompile(ge,y),Oe=Ae.acquireProgram(ge,Te),Fe.set(Te,Oe),k.uniforms=ge.uniforms;const Pe=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=re.uniform),cu(M,ge),k.needsLights=Fh(M),k.lightsStateVersion=he,k.needsLights&&(Pe.ambientLightColor.value=N.state.ambient,Pe.lightProbe.value=N.state.probe,Pe.directionalLights.value=N.state.directional,Pe.directionalLightShadows.value=N.state.directionalShadow,Pe.spotLights.value=N.state.spot,Pe.spotLightShadows.value=N.state.spotShadow,Pe.rectAreaLights.value=N.state.rectArea,Pe.ltc_1.value=N.state.rectAreaLTC1,Pe.ltc_2.value=N.state.rectAreaLTC2,Pe.pointLights.value=N.state.point,Pe.pointLightShadows.value=N.state.pointShadow,Pe.hemisphereLights.value=N.state.hemi,Pe.directionalShadowMap.value=N.state.directionalShadowMap,Pe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pe.spotShadowMap.value=N.state.spotShadowMap,Pe.spotLightMatrix.value=N.state.spotLightMatrix,Pe.spotLightMap.value=N.state.spotLightMap,Pe.pointShadowMap.value=N.state.pointShadowMap,Pe.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Oe,k.uniformsList=null,Oe}function lu(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Ba.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function cu(M,I){const z=be.get(M);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function Ih(M,I,z,k,N){I.isScene!==!0&&(I=ue),b.resetTextureUnits();const te=I.fog,he=k.isMeshStandardMaterial?I.environment:null,ge=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ns,Te=(k.isMeshStandardMaterial?O:v).get(k.envMap||he),Fe=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Oe=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pe=!!z.morphAttributes.position,Qe=!!z.morphAttributes.normal,ot=!!z.morphAttributes.color;let At=Ni;k.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(At=y.toneMapping);const St=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,rt=St!==void 0?St.length:0,Le=be.get(k),Nt=h.state.lights;if(ie===!0&&(Se===!0||M!==x)){const qt=M===x&&k.id===T;re.setState(k,M,qt)}let lt=!1;k.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Nt.state.version||Le.outputColorSpace!==ge||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==Te||k.fog===!0&&Le.fog!==te||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==Fe||Le.vertexTangents!==Oe||Le.morphTargets!==Pe||Le.morphNormals!==Qe||Le.morphColors!==ot||Le.toneMapping!==At||Le.morphTargetsCount!==rt)&&(lt=!0):(lt=!0,Le.__version=k.version);let An=Le.currentProgram;lt===!0&&(An=Zs(k,I,N));let mr=!1,rn=!1,ls=!1;const _t=An.getUniforms(),_n=Le.uniforms;if(Ee.useProgram(An.program)&&(mr=!0,rn=!0,ls=!0),k.id!==T&&(T=k.id,rn=!0),mr||x!==M){Ee.buffers.depth.getReversed()?(oe.copy(M.projectionMatrix),z2(oe),k2(oe),_t.setValue(C,"projectionMatrix",oe)):_t.setValue(C,"projectionMatrix",M.projectionMatrix),_t.setValue(C,"viewMatrix",M.matrixWorldInverse);const Qt=_t.map.cameraPosition;Qt!==void 0&&Qt.setValue(C,Q.setFromMatrixPosition(M.matrixWorld)),Be.logarithmicDepthBuffer&&_t.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_t.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,rn=!0,ls=!0)}if(N.isSkinnedMesh){_t.setOptional(C,N,"bindMatrix"),_t.setOptional(C,N,"bindMatrixInverse");const qt=N.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),_t.setValue(C,"boneTexture",qt.boneTexture,b))}N.isBatchedMesh&&(_t.setOptional(C,N,"batchingTexture"),_t.setValue(C,"batchingTexture",N._matricesTexture,b),_t.setOptional(C,N,"batchingIdTexture"),_t.setValue(C,"batchingIdTexture",N._indirectTexture,b),_t.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&_t.setValue(C,"batchingColorTexture",N._colorsTexture,b));const gn=z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Ne.update(N,z,An),(rn||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,_t.setValue(C,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(_n.envMap.value=Te,_n.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(_n.envMapIntensity.value=I.environmentIntensity),rn&&(_t.setValue(C,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&Nh(_n,ls),te&&k.fog===!0&&se.refreshFogUniforms(_n,te),se.refreshMaterialUniforms(_n,k,F,j,h.state.transmissionRenderTarget[M.id]),Ba.upload(C,lu(Le),_n,b)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ba.upload(C,lu(Le),_n,b),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_t.setValue(C,"center",N.center),_t.setValue(C,"modelViewMatrix",N.modelViewMatrix),_t.setValue(C,"normalMatrix",N.normalMatrix),_t.setValue(C,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const qt=k.uniformsGroups;for(let Qt=0,Mo=qt.length;Qt<Mo;Qt++){const Vi=qt[Qt];U.update(Vi,An),U.bind(Vi,An)}}return An}function Nh(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Fh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,I,z){be.get(M.texture).__webglTexture=I,be.get(M.depthTexture).__webglTexture=z;const k=be.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){const z=be.get(M);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,z=0){L=M,A=I,w=z;let k=!0,N=null,te=!1,he=!1;if(M){const Te=be.get(M);if(Te.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(Te.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(Te.__hasExternalTextures)b.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Pe=M.depthTexture;if(Te.__boundDepthTexture!==Pe){if(Pe!==null&&be.has(Pe)&&(M.width!==Pe.image.width||M.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}const Fe=M.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(he=!0);const Oe=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Oe[I])?N=Oe[I][z]:N=Oe[I],te=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?N=be.get(M).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[z]:N=Oe,P.copy(M.viewport),H.copy(M.scissor),B=M.scissorTest}else P.copy(ve).multiplyScalar(F).floor(),H.copy(Ie).multiplyScalar(F).floor(),B=je;if(Ee.bindFramebuffer(C.FRAMEBUFFER,N)&&k&&Ee.drawBuffers(M,N),Ee.viewport(P),Ee.scissor(H),Ee.setScissorTest(B),te){const Te=be.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,Te.__webglTexture,z)}else if(he){const Te=be.get(M.texture),Fe=I||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.__webglTexture,z||0,Fe)}T=-1},this.readRenderTargetPixels=function(M,I,z,k,N,te,he){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){Ee.bindFramebuffer(C.FRAMEBUFFER,ge);try{const Te=M.texture,Fe=Te.format,Oe=Te.type;if(!Be.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&z>=0&&z<=M.height-N&&C.readPixels(I,z,k,N,Ve.convert(Fe),Ve.convert(Oe),te)}finally{const Te=L!==null?be.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(C.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,I,z,k,N,te,he){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){const Te=M.texture,Fe=Te.format,Oe=Te.type;if(!Be.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-k&&z>=0&&z<=M.height-N){Ee.bindFramebuffer(C.FRAMEBUFFER,ge);const Pe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.bufferData(C.PIXEL_PACK_BUFFER,te.byteLength,C.STREAM_READ),C.readPixels(I,z,k,N,Ve.convert(Fe),Ve.convert(Oe),0);const Qe=L!==null?be.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(C.FRAMEBUFFER,Qe);const ot=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await B2(C,ot,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,te),C.deleteBuffer(Pe),C.deleteSync(ot),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,z=0){M.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);const k=Math.pow(2,-z),N=Math.floor(M.image.width*k),te=Math.floor(M.image.height*k),he=I!==null?I.x:0,ge=I!==null?I.y:0;b.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,he,ge,N,te),Ee.unbindTexture()};const Oh=C.createFramebuffer(),Bh=C.createFramebuffer();this.copyTextureToTexture=function(M,I,z=null,k=null,N=0,te=null){M.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],I=arguments[2],te=arguments[3]||0,z=null),te===null&&(N!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let he,ge,Te,Fe,Oe,Pe,Qe,ot,At;const St=M.isCompressedTexture?M.mipmaps[te]:M.image;if(z!==null)he=z.max.x-z.min.x,ge=z.max.y-z.min.y,Te=z.isBox3?z.max.z-z.min.z:1,Fe=z.min.x,Oe=z.min.y,Pe=z.isBox3?z.min.z:0;else{const gn=Math.pow(2,-N);he=Math.floor(St.width*gn),ge=Math.floor(St.height*gn),M.isDataArrayTexture?Te=St.depth:M.isData3DTexture?Te=Math.floor(St.depth*gn):Te=1,Fe=0,Oe=0,Pe=0}k!==null?(Qe=k.x,ot=k.y,At=k.z):(Qe=0,ot=0,At=0);const rt=Ve.convert(I.format),Le=Ve.convert(I.type);let Nt;I.isData3DTexture?(b.setTexture3D(I,0),Nt=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(b.setTexture2DArray(I,0),Nt=C.TEXTURE_2D_ARRAY):(b.setTexture2D(I,0),Nt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const lt=C.getParameter(C.UNPACK_ROW_LENGTH),An=C.getParameter(C.UNPACK_IMAGE_HEIGHT),mr=C.getParameter(C.UNPACK_SKIP_PIXELS),rn=C.getParameter(C.UNPACK_SKIP_ROWS),ls=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,St.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pe);const _t=M.isDataArrayTexture||M.isData3DTexture,_n=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const gn=be.get(M),qt=be.get(I),Qt=be.get(gn.__renderTarget),Mo=be.get(qt.__renderTarget);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let Vi=0;Vi<Te;Vi++)_t&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,be.get(M).__webglTexture,N,Pe+Vi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,be.get(I).__webglTexture,te,At+Vi)),C.blitFramebuffer(Fe,Oe,he,ge,Qe,ot,he,ge,C.DEPTH_BUFFER_BIT,C.NEAREST);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||be.has(M)){const gn=be.get(M),qt=be.get(I);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,Oh),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,Bh);for(let Qt=0;Qt<Te;Qt++)_t?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gn.__webglTexture,N,Pe+Qt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gn.__webglTexture,N),_n?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qt.__webglTexture,te,At+Qt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qt.__webglTexture,te),N!==0?C.blitFramebuffer(Fe,Oe,he,ge,Qe,ot,he,ge,C.COLOR_BUFFER_BIT,C.NEAREST):_n?C.copyTexSubImage3D(Nt,te,Qe,ot,At+Qt,Fe,Oe,he,ge):C.copyTexSubImage2D(Nt,te,Qe,ot,Fe,Oe,he,ge);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _n?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Nt,te,Qe,ot,At,he,ge,Te,rt,Le,St.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(Nt,te,Qe,ot,At,he,ge,Te,rt,St.data):C.texSubImage3D(Nt,te,Qe,ot,At,he,ge,Te,rt,Le,St):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,te,Qe,ot,he,ge,rt,Le,St.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,te,Qe,ot,St.width,St.height,rt,St.data):C.texSubImage2D(C.TEXTURE_2D,te,Qe,ot,he,ge,rt,Le,St);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,An),C.pixelStorei(C.UNPACK_SKIP_PIXELS,mr),C.pixelStorei(C.UNPACK_SKIP_ROWS,rn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ls),te===0&&I.generateMipmaps&&C.generateMipmap(Nt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(M,I,z=null,k=null,N=0){return M.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,M=arguments[2],I=arguments[3],N=arguments[4]||0),Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,z,k,N)},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),Ee.unbindTexture()},this.resetState=function(){A=0,w=0,L=null,Ee.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Ra=JSON.parse("[83.11,-34.27,82.92,-66.73,82.64,-46.67,82.47,-79.13,82.37,-26.61,81.95,-39.01,81.8,-71.47,81.55,-51.41,81.4,-83.87,81.32,-31.34,81.17,-63.8,80.95,-43.74,80.92,93.77,80.81,-76.2,80.72,-23.68,80.59,-56.14,80.43,48.91,80.37,-36.08,80.04,-48.48,79.91,-80.94,79.84,-28.42,79.76,24.11,79.71,-60.88,79.59,-93.34,79.52,-40.82,79.49,96.69,79.44,11.71,79.32,-20.75,79.21,-53.21,79.02,-33.15,78.95,19.37,78.9,-65.61,78.79,-98.07,78.72,-45.55,78.61,-78.01,78.54,-25.49,78.5,-110.47,78.43,-57.95,78.32,-90.41,78.26,-37.89,78.19,14.64,78.15,-70.35,77.98,-50.29,77.87,-82.75,77.81,-30.23,77.75,22.3,77.71,-62.69,77.61,-95.15,77.54,-42.62,77.38,-22.56,77.28,-55.02,77.18,-87.48,77.12,-34.96,77.1,102.55,77.08,-119.95,77.02,-67.42,76.87,-47.36,76.77,-79.82,76.71,-27.3,76.69,110.21,76.62,-59.76,76.52,-92.22,76.47,-39.7,76.35,65.35,76.22,-52.1,76.08,-32.03,76.06,105.47,75.84,-44.43,75.82,93.07,75.73,60.61,75.7,-24.37,75.68,113.14,75.61,-56.83,75.52,-89.29,75.47,-36.77,75.45,100.74,75.24,-49.17,75.17,140.86,75.15,-81.63,75.14,55.88,75.1,-29.11,75.08,108.4,74.93,-94.03,74.88,-41.51,74.86,96,74.81,148.52,74.75,-21.44,74.66,-53.91,74.58,-86.37,74.53,-33.84,74.51,103.66,74.32,-46.24,74.3,91.27,74.19,-26.18,73.98,-38.58,73.96,98.93,73.95,-123.56,73.77,-50.98,73.76,86.53,73.68,54.07,73.65,-30.92,73.63,106.59,73.61,-115.9,73.51,126.65,73.49,-95.84,73.44,-43.32,73.43,94.19,73.32,-23.25,73.3,114.25,73.23,81.79,73.17,-88.18,73.12,-35.65,73.11,101.86,73.09,-120.64,72.99,121.92,72.97,-100.57,72.93,-48.05,72.91,89.46,72.81,-27.99,72.79,109.52,72.78,-112.97,72.61,-40.39,72.6,97.12,72.48,117.18,72.47,-105.31,72.42,-52.79,72.41,84.72,72.35,-85.25,72.31,-32.73,72.29,104.78,72.28,-117.71,72.22,72.32,72.18,124.84,72.16,-97.65,72.12,-45.12,72.1,92.38,72.06,144.91,72.05,-77.59,72,-25.06,71.99,112.45,71.97,-110.05,71.92,79.98,71.86,-89.98,71.82,-37.46,71.8,100.05,71.79,-122.45,71.69,120.11,71.64,-49.86,71.62,87.65,71.58,140.17,71.57,-82.32,71.55,55.19,71.52,-29.8,71.51,107.71,71.5,-114.78,71.44,75.25,71.4,127.77,71.39,-94.72,71.36,-179.7,71.34,-42.2,71.33,95.31,71.29,147.83,71.28,-74.66,71.23,-22.14,71.22,115.37,71.21,-107.12,71.15,82.91,71.11,135.43,71.1,-87.06,71.06,-34.53,71.04,102.97,70.98,70.51,70.94,123.04,70.88,-46.93,70.87,90.57,70.83,143.1,70.81,-79.39,70.77,-26.87,70.76,110.64,70.75,-111.86,70.73,25.65,70.69,78.18,70.65,130.7,70.6,-39.27,70.59,98.24,70.55,150.76,70.53,-71.73,70.51,-156.72,70.48,118.3,70.47,-104.19,70.43,-51.67,70.42,85.84,70.38,138.36,70.36,-84.13,70.32,-31.61,70.31,105.9,70.27,158.42,70.23,-149.05,70.21,125.96,70.15,-44.01,70.14,93.5,70.1,146.02,70.09,-76.47,70.06,-161.45,70.05,-23.94,70.04,113.56,70.03,-108.93,70.01,28.58,69.97,81.1,69.94,133.63,69.88,-36.34,69.87,101.16,69.83,153.69,69.82,-68.8,69.81,68.7,69.79,-153.79,69.77,121.23,69.76,-101.27,69.73,173.75,69.72,-48.74,69.71,88.77,69.67,141.29,69.62,-28.68,69.6,108.83,69.59,-113.66,69.58,23.84,69.54,76.37,69.53,-146.13,69.5,128.89,69.49,-93.6,69.45,-41.08,69.44,96.43,69.43,-126.06,69.4,148.95,69.39,-73.54,69.38,63.97,69.36,-158.52,69.34,116.49,69.33,-106,69.31,31.51,69.28,84.03,69.27,-138.46,69.24,136.55,69.19,-33.42,69.18,104.09,69.15,19.11,69.14,156.61,69.12,71.63,69.1,-150.86,69.08,124.15,69.07,-98.34,69.04,176.68,69.03,-45.82,69.02,91.69,69.01,-130.8,68.98,144.22,68.94,-163.26,68.92,111.75,68.91,-110.74,68.89,26.77,68.88,164.28,68.86,79.29,68.85,-143.2,68.82,131.82,68.81,-90.68,68.77,-38.15,68.76,99.36,68.75,-123.14,68.72,151.88,68.71,-70.61,68.69,-155.6,68.66,119.42,68.64,34.43,68.63,171.94,68.61,-50.55,68.6,86.96,68.59,-135.54,68.57,139.48,68.55,-83.01,68.52,-30.49,68.51,107.02,68.49,-115.47,68.48,22.03,68.47,159.54,68.45,74.56,68.43,-147.93,68.41,127.08,68.37,179.6,68.36,-42.89,68.35,94.62,68.34,-127.87,68.31,147.14,68.29,62.16,68.28,-160.33,68.26,114.68,68.24,-107.81,68.23,29.7,68.22,167.21,68.2,82.22,68.18,-140.27,68.16,134.74,68.11,-35.23,68.1,102.28,68.09,-120.21,68.08,17.3,68.07,154.81,68.05,-67.69,68.04,69.82,68.03,-152.67,68.01,122.34,67.98,37.36,67.97,174.87,67.96,-47.62,67.95,89.88,67.94,-132.61,67.91,142.41,67.89,57.42,67.85,109.95,67.83,24.96,67.82,162.47,67.8,77.48,67.78,-145.01,67.76,130.01,67.75,-92.48,67.74,45.02,67.73,-177.47,67.71,-39.96,67.7,97.55,67.69,-124.95,67.67,150.07,67.66,-72.42,67.64,65.09,67.63,-157.41,67.61,117.61,67.6,-104.88,67.59,32.62,67.58,170.13,67.56,-52.36,67.55,85.15,67.54,-137.34,67.52,137.67,67.51,-84.82,67.49,52.69,67.46,105.21,67.45,-117.28,67.44,20.23,67.43,157.73,67.41,-64.76,67.39,-149.74,67.37,125.27,67.36,-97.22,67.35,40.29,67.33,177.8,67.32,-44.7,67.31,92.81,67.3,-129.68,67.28,145.33,67.25,60.35,67.24,-162.14,67.22,112.87,67.21,-109.62,67.2,27.89,67.19,165.4,67.16,80.41,67.15,-142.08,67.13,132.93,67.12,-89.56,67.08,-37.03,67.07,100.47,67.06,-122.02,67.05,15.49,67.04,153,67.03,-69.5,67.02,68.01,67,-154.48,66.98,120.54,66.97,-101.96,66.96,35.55,66.95,173.06,66.94,-49.43,66.93,88.07,66.91,-134.42,66.89,140.6,66.87,55.61,66.84,108.14,66.82,-114.36,66.81,23.15,66.8,160.66,66.78,75.68,66.77,-146.82,66.75,128.2,66.74,-94.29,66.71,-179.28,66.7,-41.77,66.69,95.74,66.68,-126.75,66.66,148.26,66.63,63.28,66.62,-159.22,66.6,115.8,66.59,-106.69,66.58,30.82,66.57,168.32,66.55,83.34,66.54,-139.15,66.51,135.86,66.5,-86.63,66.49,50.88,66.48,-171.61,66.46,103.4,66.45,-119.09,66.44,18.42,66.42,155.92,66.41,-66.57,66.4,70.94,66.39,-151.55,66.37,123.46,66.36,-99.03,66.35,38.48,66.34,175.99,66.33,-46.51,66.31,91,66.3,-131.49,66.28,143.52,66.26,58.54,66.25,-163.95,66.23,111.06,66.22,-111.43,66.21,26.08,66.19,163.59,66.17,78.6,66.16,-143.89,66.14,131.13,66.13,-91.37,66.12,46.14,66.11,-176.35,66.1,-38.84,66.09,98.66,66.07,-123.83,66.06,13.68,66.05,151.19,66.04,-71.3,66.03,66.2,66.02,-156.29,66.01,-18.78,66,118.73,65.99,-103.77,65.98,33.74,65.97,171.25,65.96,-51.24,65.94,86.27,65.93,-136.23,65.91,138.79,65.89,53.8,65.86,106.33,65.85,-116.16,65.84,21.34,65.83,158.85,65.81,-63.64,65.8,73.87,65.79,-148.63,65.77,126.39,65.76,-96.1,65.75,41.41,65.74,178.91,65.73,-43.58,65.72,93.93,65.71,-128.56,65.69,146.45,65.66,61.47,65.65,-161.02,65.64,-23.52,65.63,113.99,65.62,-108.5,65.61,29.01,65.6,166.51,65.58,81.53,65.57,-140.96,65.55,134.05,65.54,-88.44,65.53,49.07,65.52,-173.42,65.49,101.59,65.48,-120.9,65.47,16.61,65.46,154.11,65.45,-68.38,65.44,69.13,65.43,-153.36,65.42,-15.85,65.41,121.65,65.4,-100.84,65.38,174.18,65.37,-48.32,65.36,89.19,65.35,-133.3,65.32,141.72,65.3,56.73,65.29,-165.76,65.27,109.25,65.26,-113.24,65.24,161.78,65.22,76.79,65.21,-145.7,65.19,129.32,65.18,-93.18,65.17,44.33,65.15,-40.65,65.14,96.86,65.12,-125.64,65.11,11.87,65.1,149.38,65.09,-73.11,65.08,64.39,65.07,-158.1,65.06,-20.59,65.05,116.92,65.04,-105.57,65.03,31.93,65.02,169.44,65,84.46,64.99,-138.04,64.97,136.98,64.96,-85.51,64.95,52,64.92,104.52,64.91,-117.97,64.9,19.53,64.89,157.04,64.86,72.06,64.85,-150.43,64.83,124.58,64.82,-97.91,64.8,177.1,64.79,-45.39,64.78,92.12,64.77,-130.37,64.75,144.64,64.74,-77.85,64.73,59.66,64.72,-162.83,64.7,112.18,64.69,-110.31,64.68,27.2,64.67,164.71,64.65,79.72,64.64,-142.77,64.62,132.24,64.61,-90.25,64.6,47.26,64.57,99.78,64.55,-122.71,64.54,14.8,64.53,152.31,64.52,-70.19,64.51,67.32,64.5,-155.17,64.49,-17.66,64.48,119.84,64.47,-102.65,64.46,34.86,64.45,172.37,64.44,-50.12,64.43,87.38,64.42,-135.11,64.4,139.91,64.39,-82.59,64.38,54.92,64.35,107.45,64.34,-115.05,64.32,159.97,64.3,74.98,64.29,-147.51,64.27,127.51,64.26,-94.98,64.25,42.52,64.23,-42.46,64.22,95.05,64.21,-127.45,64.2,10.06,64.19,147.57,64.17,62.59,64.16,-159.91,64.14,115.11,64.13,-107.38,64.12,30.12,64.11,167.63,64.09,82.65,64.08,-139.84,64.06,135.17,64.04,50.19,64.01,102.71,64,-119.78,63.99,17.73,63.98,155.23,63.97,-67.26,63.96,70.25,63.95,-152.24,63.93,122.77,63.92,-99.72,63.91,37.79,63.9,175.3,63.89,-47.2,63.88,90.31,63.87,-132.18,63.85,142.83,63.83,57.85,63.8,110.37,63.79,-112.12,63.78,25.39,63.77,162.9,63.75,77.91,63.74,-144.58,63.72,130.43,63.71,-92.06,63.7,45.45,63.67,97.97,63.66,-124.52,63.65,12.99,63.64,150.5,63.62,65.51,63.61,-156.98,63.6,-19.47,63.59,118.04,63.58,-104.46,63.57,33.05,63.56,170.56,63.54,85.57,63.53,-136.92,63.51,138.1,63.5,-84.39,63.49,53.11,63.46,105.64,63.45,-116.86,63.43,158.16,63.41,73.18,63.4,-149.32,63.38,125.7,63.37,-96.79,63.36,40.71,63.35,178.22,63.34,-44.27,63.33,93.24,63.32,-129.25,63.31,8.25,63.3,145.76,63.28,60.78,63.27,-161.72,63.25,113.3,63.24,-109.19,63.23,28.32,63.22,165.82,63.2,80.84,63.19,-141.65,63.17,133.36,63.15,48.38,63.13,100.9,63.12,-121.59,63.11,15.92,63.1,153.42,63.09,-69.07,63.08,68.44,63.07,-154.05,63.05,120.96,63.04,-101.53,63.03,35.98,63.02,173.49,63.01,-49.01,63,88.5,62.99,-133.99,62.97,141.02,62.95,56.04,62.92,108.56,62.91,-113.93,62.9,23.58,62.89,161.09,62.87,76.1,62.86,-146.39,62.84,128.63,62.83,-93.87,62.82,43.64,62.8,96.16,62.79,-126.33,62.78,11.18,62.77,148.69,62.75,63.7,62.74,-158.79,62.72,116.23,62.71,-106.27,62.7,31.24,62.69,168.75,62.67,83.77,62.66,-138.73,62.64,136.29,62.62,51.3,62.59,103.83,62.58,-118.66,62.57,156.35,62.55,71.37,62.54,-151.13,62.52,123.89,62.51,-98.6,62.5,38.91,62.49,176.41,62.48,-46.08,62.47,91.43,62.46,-131.06,62.45,6.44,62.44,143.95,62.42,58.97,62.41,-163.52,62.39,111.49,62.38,-111,62.37,26.51,62.35,79.03,62.34,-143.46,62.32,131.55,62.3,46.57,62.27,99.09,62.26,-123.4,62.25,14.11,62.24,151.62,62.22,66.63,62.21,-155.86,62.19,119.15,62.18,-103.34,62.18,34.17,62.17,171.68,62.15,86.69,62.14,-135.8,62.12,139.22,62.1,54.23,62.07,106.75,62.06,-115.74,62.05,21.77,62.04,159.28,62.02,74.29,62.02,-148.2,62,126.82,61.99,-95.68,61.98,41.83,61.96,-43.15,61.95,94.36,61.94,-128.14,61.93,9.37,61.92,146.88,61.91,-75.61,61.9,61.89,61.89,-160.6,61.87,114.42,61.87,-108.07,61.86,29.43,61.85,166.94,61.83,81.96,61.82,-140.54,61.8,134.48,61.78,49.5,61.75,102.02,61.74,-120.47,61.73,17.03,61.73,154.54,61.71,69.56,61.7,-152.93,61.68,122.08,61.67,-100.41,61.66,37.1,61.64,-47.89,61.63,89.62,61.62,-132.87,61.6,142.14,61.59,57.16,61.58,-165.33,61.56,109.68,61.55,-112.81,61.54,24.7,61.53,162.21,61.51,77.22,61.5,-145.27,61.48,129.74,61.47,44.76,61.44,97.28,61.43,-125.21,61.42,12.3,61.41,149.81,61.4,-72.69,61.39,64.82,61.38,-157.67,61.36,117.34,61.36,-105.15,61.35,32.36,61.34,169.87,61.32,84.88,61.31,-137.61,61.29,137.41,61.27,52.42,61.25,104.95,61.24,-117.55,61.2,72.48,61.19,-150.01,61.17,125.01,61.16,-97.48,61.15,40.02,61.14,-44.96,61.13,92.55,61.12,-129.95,61.11,7.56,61.1,145.07,61.09,-77.42,61.08,60.09,61.07,-162.41,61.05,112.61,61.04,-109.88,61.04,27.62,61.03,165.13,61.01,80.15,61,-142.34,60.98,132.67,60.96,47.69,60.94,100.21,60.93,-122.28,60.92,15.23,60.91,152.73,60.9,-69.76,60.89,67.75,60.88,-154.74,60.86,120.27,60.85,-102.22,60.84,35.29,60.82,87.81,60.81,-134.68,60.79,140.33,60.77,55.35,60.75,107.87,60.74,-114.62,60.73,22.89,60.72,160.4,60.7,75.41,60.67,127.93,60.66,-94.56,60.66,42.95,60.63,95.47,60.62,-127.02,60.61,10.49,60.6,148,60.59,-74.5,60.58,63.01,60.57,-159.48,60.56,115.54,60.55,-106.96,60.54,30.55,60.53,168.06,60.51,83.07,60.5,-139.42,60.48,135.6,60.47,50.61,60.44,103.14,60.43,-119.36,60.42,18.15,60.4,70.68,60.37,123.2,60.36,-99.29,60.35,38.21,60.32,90.74,60.32,-131.75,60.31,5.75,60.3,143.26,60.28,58.28,60.27,-164.22,60.25,110.8,60.24,-111.69,60.23,163.32,60.21,78.34,60.2,-144.15,60.18,130.86,60.16,45.88,60.14,98.4,60.13,-124.09,60.12,13.42,60.11,150.92,60.1,-71.57,60.09,65.94,60.08,-156.55,60.07,118.46,60.06,-104.03,60.05,33.48,60.02,86,60.01,-136.49,60,138.52,59.98,53.54,59.95,106.06,59.94,-116.43,59.91,73.6,59.9,-148.89,59.88,126.13,59.87,-96.37,59.86,41.14,59.84,93.66,59.83,-128.83,59.82,8.68,59.81,146.19,59.8,-76.3,59.79,61.2,59.79,-161.29,59.77,113.73,59.76,-108.77,59.75,28.74,59.72,81.27,59.7,133.79,59.68,48.8,59.65,101.33,59.65,-121.16,59.64,16.34,59.63,153.85,59.61,68.87,59.6,-153.63,59.58,121.39,59.58,-101.1,59.57,36.41,59.54,88.93,59.53,-133.56,59.52,141.45,59.5,56.47,59.47,108.99,59.46,-113.5,59.45,161.51,59.43,76.53,59.4,129.05,59.39,44.07,59.36,96.59,59.35,-125.9,59.34,11.61,59.32,-73.38,59.32,64.13,59.31,-158.36,59.29,116.65,59.28,-105.84,59.27,31.67,59.25,84.19,59.24,-138.3,59.22,136.72,59.2,51.73,59.18,104.25,59.17,-118.24,59.14,-65.71,59.14,71.79,59.11,124.32,59.1,-98.18,59.09,39.33,59.07,91.86,59.06,-130.64,59.05,6.87,59.03,-78.11,59.02,59.39,59,111.92,58.99,-110.57,58.98,26.93,58.96,79.46,58.93,131.98,58.91,47,58.89,99.52,58.88,-122.97,58.87,14.53,58.86,152.04,58.85,-70.45,58.84,67.06,58.84,-155.43,58.82,119.58,58.81,-102.91,58.8,34.6,58.78,87.12,58.77,-135.37,58.75,139.64,58.73,54.66,58.71,107.18,58.7,-115.31,58.68,159.71,58.67,74.72,58.64,127.24,58.63,-95.25,58.62,42.26,58.6,94.78,58.59,-127.71,58.56,-75.19,58.56,62.32,58.53,114.84,58.52,-107.65,58.51,29.86,58.49,82.38,58.46,134.91,58.45,49.92,58.42,102.45,58.41,-120.05,58.38,69.98,58.35,122.51,58.35,-99.98,58.34,37.52,58.31,90.05,58.3,-132.45,58.27,57.59,58.24,110.11,58.24,-112.38,58.23,25.12,58.2,77.65,58.18,130.17,58.16,45.19,58.14,97.71,58.13,-124.78,58.12,12.73,58.1,-72.26,58.09,65.25,58.09,-157.24,58.07,117.77,58.06,-104.72,58.05,32.79,58.03,85.31,58,137.83,57.99,52.85,57.96,105.37,57.95,-117.12,57.94,157.9,57.93,-64.6,57.92,72.91,57.89,125.43,57.89,-97.06,57.88,40.45,57.85,92.97,57.84,-129.52,57.82,-77,57.81,60.51,57.79,113.04,57.78,-109.46,57.77,28.05,57.75,80.57,57.73,-4.41,57.72,133.1,57.7,48.11,57.68,100.64,57.67,-121.86,57.66,15.65,57.65,-69.33,57.64,68.18,57.61,120.7,57.61,-101.79,57.6,35.71,57.57,88.24,57.53,55.78,57.51,108.3,57.5,-114.19,57.48,160.82,57.47,75.84,57.44,128.36,57.43,-94.13,57.42,43.38,57.4,95.9,57.39,-126.59,57.37,-74.07,57.36,63.44,57.33,115.96,57.33,-106.53,57.32,30.98,57.29,83.5,57.27,136.02,57.25,51.04,57.23,103.56,57.22,-118.93,57.2,-66.41,57.19,71.1,57.16,123.63,57.16,-98.87,57.15,38.64,57.12,91.16,57.12,-131.33,57.08,58.7,57.06,111.23,57.05,-111.27,57.04,26.24,57.02,78.77,56.99,131.29,56.99,-91.2,56.98,46.3,56.95,98.83,56.95,-123.66,56.94,13.84,56.92,-71.14,56.91,66.37,56.89,118.89,56.88,-103.6,56.87,33.91,56.85,86.43,56.81,53.97,56.78,106.49,56.78,-116,56.77,21.51,56.76,159.01,56.75,-63.48,56.74,74.03,56.72,126.55,56.71,-95.94,56.7,41.57,56.68,94.09,56.67,-128.4,56.66,9.11,56.65,-75.88,56.64,61.63,56.62,114.15,56.61,-108.34,56.6,29.17,56.58,81.69,56.56,-3.29,56.55,134.22,56.54,-88.28,56.54,49.23,56.51,101.75,56.5,-120.74,56.48,-68.21,56.47,69.29,56.45,121.82,56.44,-100.68,56.43,36.83,56.41,89.36,56.37,56.89,56.34,109.42,56.34,-113.07,56.33,24.43,56.32,161.94,56.3,76.96,56.28,129.48,56.27,-93.01,56.26,44.5,56.24,97.02,56.23,-125.47,56.21,-72.95,56.2,64.56,56.18,117.08,56.17,-105.41,56.16,32.1,56.14,84.62,56.11,137.14,56.1,52.16,56.07,104.68,56.07,-117.81,56.05,157.21,56.04,-65.29,56.03,72.22,56.01,124.74,56,-97.75,56,39.76,55.97,92.28,55.96,-130.21,55.93,59.82,55.91,112.34,55.9,-110.15,55.89,27.36,55.87,79.88,55.85,-5.1,55.85,132.41,55.84,-90.09,55.83,47.42,55.81,99.95,55.8,-122.55,55.78,-70.02,55.77,67.48,55.74,120.01,55.74,-102.48,55.73,35.02,55.7,87.55,55.67,55.09,55.64,107.61,55.63,-114.88,55.63,22.62,55.62,160.13,55.61,-62.36,55.6,75.15,55.58,127.67,55.57,-94.82,55.56,42.69,55.54,95.21,55.53,-127.28,55.51,-74.76,55.5,62.75,55.48,115.27,55.47,-107.22,55.46,30.29,55.44,82.81,55.42,-2.17,55.42,135.33,55.41,-87.16,55.4,50.35,55.38,102.87,55.37,-119.62,55.35,-67.1,55.34,70.41,55.32,122.93,55.31,-99.56,55.3,37.95,55.28,90.47,55.24,58.01,55.22,110.54,55.21,-111.96,55.2,25.55,55.18,78.07,55.16,-6.91,55.15,130.6,55.15,-91.89,55.14,45.61,55.11,98.14,55.11,-124.36,55.08,-71.83,55.08,65.68,55.05,118.2,55.05,-104.29,55.04,33.21,55.01,85.74,54.98,-84.23,54.98,53.28,54.95,105.8,54.95,-116.69,54.94,20.82,54.93,158.32,54.92,-64.17,54.92,73.34,54.89,125.86,54.88,-96.63,54.88,40.88,54.85,93.4,54.85,-129.09,54.82,-76.57,54.82,60.94,54.79,113.46,54.78,-109.03,54.78,28.48,54.75,81,54.74,-3.98,54.73,133.53,54.72,-88.97,54.72,48.54,54.69,101.06,54.69,-121.43,54.66,-68.91,54.66,68.6,54.63,121.13,54.62,-101.37,54.62,36.14,54.59,88.66,54.56,56.2,54.53,108.73,54.53,-113.77,54.52,23.74,54.5,-61.24,54.5,76.27,54.47,128.79,54.47,-93.7,54.46,43.8,54.43,96.33,54.43,-126.16,54.4,-73.64,54.4,63.87,54.37,116.39,54.37,-106.1,54.36,31.41,54.34,83.93,54.32,-1.06,54.31,136.45,54.31,-86.04,54.3,51.47,54.28,103.99,54.27,-118.5,54.26,19.01,54.25,156.51,54.25,-65.98,54.24,71.53,54.22,124.05,54.21,-98.44,54.2,39.07,54.18,91.59,54.15,-78.38,54.14,59.13,54.12,111.65,54.11,-110.84,54.1,26.67,54.09,-58.32,54.08,79.19,54.06,131.72,54.05,-90.78,54.04,46.73,54.02,99.25,54.01,-123.24,53.99,-70.71,53.98,66.79,53.96,119.32,53.95,-103.18,53.95,34.33,53.92,86.86,53.9,139.38,53.89,-83.11,53.89,54.39,53.86,106.92,53.86,-115.57,53.85,21.93,53.84,159.44,53.83,-63.05,53.83,74.46,53.8,126.98,53.8,-95.51,53.79,42,53.77,94.52,53.76,-127.97,53.75,9.53,53.74,-75.45,53.73,62.06,53.71,114.58,53.7,-107.91,53.69,29.6,53.67,82.12,53.65,-2.86,53.65,134.64,53.64,-87.85,53.63,49.66,53.61,102.18,53.6,-120.31,53.59,17.2,53.58,-67.79,53.57,69.72,53.55,122.24,53.54,-100.25,53.54,37.26,53.51,89.78,53.51,-132.71,53.49,142.31,53.48,57.32,53.45,109.84,53.45,-112.65,53.44,24.86,53.42,-60.12,53.42,77.38,53.4,-7.6,53.39,129.91,53.39,-92.59,53.38,44.92,53.36,97.45,53.35,-125.05,53.34,12.46,53.33,-72.52,53.32,64.98,53.3,117.51,53.29,-104.98,53.28,32.52,53.26,85.05,53.25,0.06,53.24,137.57,53.23,-84.92,53.22,52.59,53.2,105.11,53.2,-117.38,53.19,20.12,53.18,157.63,53.17,-64.86,53.17,72.65,53.14,125.17,53.14,-97.32,53.13,40.19,53.11,92.71,53.09,7.73,53.08,-77.26,53.07,60.25,53.05,112.77,53.04,-109.72,53.03,27.79,53.02,-57.2,53.01,80.31,53,-4.67,52.99,132.83,52.98,-89.66,52.98,47.85,52.95,100.37,52.95,-122.12,52.94,15.39,52.92,-69.6,52.92,67.91,52.89,120.43,52.89,-102.06,52.88,35.45,52.86,87.97,52.84,140.5,52.83,-82,52.82,55.51,52.8,108.04,52.79,-114.46,52.79,23.05,52.77,-61.93,52.76,75.57,52.74,128.1,52.73,-94.39,52.73,43.11,52.71,95.64,52.7,-126.86,52.69,10.65,52.68,-74.33,52.67,63.18,52.65,115.7,52.64,-106.79,52.63,30.71,52.61,83.24,52.6,-1.75,52.59,135.76,52.58,-86.73,52.57,50.78,52.55,103.3,52.55,-119.19,52.54,18.32,52.52,-66.67,52.52,70.84,52.49,123.36,52.49,-99.13,52.48,38.38,52.46,90.9,52.45,-131.59,52.44,5.92,52.42,58.44,52.4,110.96,52.39,-111.53,52.39,25.98,52.37,-59.01,52.36,78.5,52.34,131.03,52.34,-91.47,52.33,46.04,52.31,98.56,52.3,-123.93,52.29,13.58,52.28,-71.41,52.27,66.1,52.25,118.63,52.24,-103.87,52.24,33.64,52.21,86.16,52.2,1.18,52.19,138.69,52.18,-83.8,52.18,53.7,52.16,106.23,52.15,-116.27,52.14,21.24,52.13,-63.74,52.12,73.77,52.1,126.29,52.09,-96.2,52.08,41.3,52.06,93.83,52.05,8.84,52.03,-76.14,52.03,61.37,52.01,113.89,52,-108.6,51.99,28.91,51.98,-56.08,51.97,81.43,51.96,-3.56,51.95,133.95,51.94,-88.54,51.93,48.97,51.91,101.49,51.91,-121,51.9,16.51,51.88,-68.48,51.88,69.03,51.86,121.55,51.85,-100.94,51.84,36.57,51.82,89.09,51.81,4.11,51.79,-80.88,51.78,56.63,51.76,109.15,51.76,-113.34,51.75,24.17,51.73,-60.82,51.73,76.69,51.71,129.22,51.7,-93.28,51.69,44.23,51.67,96.75,51.66,-125.74,51.66,11.77,51.64,-73.21,51.63,64.29,51.61,116.82,51.61,-105.68,51.6,31.83,51.58,84.36,51.56,-0.63,51.56,136.88,51.55,-85.61,51.54,51.89,51.52,104.42,51.51,-118.07,51.51,19.43,51.5,156.94,51.49,-65.55,51.49,71.96,51.46,124.48,51.46,-98.01,51.45,39.5,51.43,92.02,51.42,7.03,51.4,-77.95,51.39,59.56,51.37,112.08,51.37,-110.41,51.36,27.1,51.34,-57.89,51.34,79.62,51.32,132.14,51.31,-90.35,51.3,47.16,51.28,99.68,51.27,-122.81,51.27,14.7,51.25,-70.29,51.25,67.22,51.22,119.74,51.22,-102.75,51.21,34.76,51.19,87.28,51.17,139.81,51.16,-82.69,51.15,54.82,51.13,107.34,51.13,-115.15,51.12,22.36,51.11,-62.62,51.1,74.88,51.08,127.41,51.07,-95.09,51.06,42.42,51.04,94.95,51.03,-127.55,51.03,9.96,51.01,-75.02,51.01,62.48,50.99,115.01,50.98,-107.48,50.97,30.02,50.95,82.55,50.94,-2.44,50.93,135.07,50.92,-87.42,50.92,50.09,50.9,102.61,50.89,-119.88,50.88,17.62,50.87,-67.36,50.86,70.15,50.84,122.67,50.83,-99.82,50.83,37.69,50.8,90.21,50.79,5.23,50.78,142.73,50.78,-79.76,50.77,57.75,50.75,110.27,50.74,-112.22,50.73,25.29,50.72,-59.7,50.71,77.81,50.69,130.33,50.69,-92.16,50.68,45.35,50.66,97.87,50.65,-124.62,50.64,12.89,50.63,-72.1,50.62,65.41,50.6,117.94,50.6,-104.56,50.59,32.95,50.57,85.47,50.55,138,50.54,-84.5,50.53,53.01,50.51,105.54,50.51,-116.96,50.5,20.55,50.48,-64.43,50.48,73.07,50.46,125.6,50.45,-96.89,50.44,40.61,50.42,93.14,50.41,8.15,50.39,-76.83,50.39,60.68,50.37,113.2,50.36,-109.29,50.35,28.21,50.34,-56.77,50.33,80.74,50.32,-4.25,50.31,133.26,50.3,-89.23,50.3,48.28,50.28,100.8,50.27,-121.69,50.26,15.82,50.25,-69.17,50.24,68.34,50.22,120.86,50.22,-101.63,50.21,35.88,50.19,88.4,50.17,3.42,50.16,-81.57,50.15,55.94,50.13,108.46,50.13,-114.03,50.12,23.48,50.11,-61.51,50.1,76,50.08,128.53,50.07,-93.97,50.06,43.54,50.04,96.06,50.04,-126.43,50.03,11.08,50.02,-73.91,50.01,63.6,49.99,116.13,49.98,-106.37,49.97,31.14,49.95,83.66,49.93,136.19,49.93,-86.3,49.92,51.2,49.9,103.73,49.89,-118.77,49.89,18.74,49.87,71.27,49.84,123.79,49.84,-98.7,49.83,38.8,49.81,91.33,49.8,6.34,49.79,143.85,49.78,-78.64,49.78,58.87,49.76,111.39,49.75,-111.1,49.74,26.41,49.72,78.93,49.7,131.45,49.69,-91.04,49.69,46.47,49.67,98.99,49.66,-123.5,49.65,14.01,49.64,-70.98,49.63,66.53,49.61,119.05,49.61,-103.44,49.6,34.07,49.58,86.59,49.57,1.61,49.56,139.12,49.55,-83.38,49.54,54.13,49.52,106.65,49.52,-115.84,49.51,21.67,49.5,-63.31,49.49,74.19,49.47,126.72,49.46,-95.78,49.46,41.73,49.44,94.25,49.42,9.27,49.41,-75.71,49.4,61.79,49.38,114.32,49.38,-108.18,49.37,29.33,49.35,-55.65,49.35,81.86,49.33,134.38,49.32,-88.11,49.31,49.39,49.29,101.92,49.29,-120.57,49.28,16.93,49.27,-68.05,49.26,69.46,49.24,121.98,49.23,-100.51,49.23,37,49.21,89.52,49.19,4.53,49.19,142.04,49.18,-80.45,49.17,57.06,49.15,109.58,49.15,-112.91,49.14,24.6,49.12,77.12,49.1,129.64,49.09,-92.85,49.09,44.66,49.06,97.18,49.06,-125.31,49.05,12.2,49.04,-72.79,49.03,64.72,49.01,117.24,49,-105.25,49,32.26,48.98,84.78,48.96,-0.2,48.96,137.31,48.95,-85.19,48.94,52.32,48.92,104.84,48.92,-117.65,48.91,19.86,48.9,-65.12,48.89,72.38,48.87,124.91,48.86,-97.59,48.86,39.92,48.84,92.45,48.82,7.46,48.81,-77.52,48.8,59.98,48.78,112.51,48.78,-109.98,48.77,27.52,48.76,-57.46,48.75,80.05,48.73,132.57,48.72,-89.92,48.72,47.59,48.7,100.11,48.69,-122.38,48.68,15.12,48.67,-69.86,48.66,67.65,48.64,120.17,48.64,-102.32,48.63,35.19,48.61,87.71,48.6,2.73,48.58,-82.26,48.58,55.25,48.56,107.77,48.55,-114.72,48.54,22.79,48.52,75.31,48.5,127.83,48.5,-94.66,48.49,42.85,48.47,95.37,48.46,10.39,48.44,-74.6,48.44,62.91,48.42,115.44,48.41,-107.06,48.4,30.45,48.39,-54.53,48.38,82.97,48.37,-2.01,48.36,135.5,48.36,-87,48.35,50.51,48.33,103.04,48.32,-119.46,48.32,18.05,48.3,-66.93,48.3,70.57,48.28,123.1,48.27,-99.39,48.26,38.11,48.24,90.64,48.23,5.65,48.22,-79.33,48.21,58.18,48.19,110.7,48.18,-111.79,48.18,25.71,48.16,78.24,48.14,130.76,48.13,-91.73,48.13,45.78,48.11,98.3,48.1,-124.19,48.09,13.32,48.08,-71.67,48.07,65.84,48.05,118.36,48.05,-104.13,48.04,33.38,48.02,85.9,48.01,0.92,48,138.42,47.99,-84.07,47.99,53.44,47.97,105.96,47.96,-116.53,47.95,20.98,47.93,73.5,47.91,126.03,47.91,-96.47,47.9,41.04,47.88,93.56,47.87,8.58,47.86,-76.41,47.85,61.1,47.83,113.63,47.82,-108.87,47.82,28.64,47.8,-56.34,47.8,81.16,47.78,133.69,47.77,-88.8,47.76,48.7,47.74,101.23,47.74,-121.27,47.73,16.24,47.72,-68.74,47.71,68.77,47.69,121.29,47.68,-101.2,47.68,36.3,47.66,88.83,47.65,3.84,47.63,-81.14,47.63,56.37,47.61,108.89,47.6,-113.6,47.59,23.91,47.57,76.43,47.55,128.95,47.55,-93.54,47.54,43.97,47.52,96.49,47.51,11.51,47.5,-73.48,47.49,64.03,47.47,116.55,47.46,-105.94,47.46,31.57,47.44,-53.42,47.44,84.09,47.42,-0.89,47.42,136.62,47.41,-85.88,47.4,51.63,47.38,104.15,47.38,-118.34,47.37,19.17,47.36,-65.81,47.35,71.69,47.33,124.22,47.33,-98.28,47.32,39.23,47.3,91.75,47.29,6.77,47.27,-78.21,47.27,59.29,47.25,111.82,47.24,-110.68,47.23,26.83,47.22,79.36,47.2,131.88,47.19,-90.61,47.18,46.89,47.16,99.42,47.16,-123.07,47.15,14.43,47.13,66.96,47.11,119.48,47.11,-103.01,47.1,34.5,47.08,87.02,47.07,2.03,47.05,-82.95,47.05,54.56,47.03,107.08,47.02,-115.41,47.01,22.1,47,74.62,46.98,127.14,46.97,-95.35,46.96,42.16,46.94,94.68,46.93,9.7,46.92,-75.29,46.91,62.22,46.89,114.74,46.89,-107.75,46.88,29.76,46.86,82.28,46.84,134.81,46.83,-87.69,46.83,49.82,46.81,102.34,46.8,-120.15,46.8,17.36,46.78,-67.62,46.78,69.88,46.76,122.41,46.75,-100.09,46.72,89.95,46.71,4.96,46.71,142.47,46.7,-80.02,46.69,57.48,46.67,110.01,46.67,-112.48,46.66,25.02,46.64,77.55,46.62,130.07,46.62,-92.42,46.61,45.09,46.59,97.61,46.58,12.62,46.56,-72.36,46.56,65.15,46.54,117.67,46.53,-104.82,46.53,32.69,46.51,85.21,46.49,0.23,46.49,137.73,46.48,-84.76,46.46,105.27,46.45,-117.22,46.44,20.29,46.43,-64.7,46.42,72.81,46.4,125.33,46.4,-97.16,46.39,40.35,46.37,92.87,46.36,7.89,46.35,-77.1,46.34,60.41,46.32,112.94,46.31,-109.56,46.31,27.95,46.29,80.47,46.27,133,46.26,-89.5,46.26,48.01,46.24,100.54,46.23,-121.96,46.23,15.55,46.21,-69.43,46.21,68.07,46.19,120.6,46.18,-101.89,46.16,88.14,46.14,3.15,46.13,-81.83,46.12,55.68,46.1,108.2,46.1,-114.29,46.09,23.21,46.07,75.74,46.05,128.26,46.05,-94.23,46.04,43.28,46.02,95.8,46.01,10.82,46,-74.17,45.99,63.34,45.97,115.86,45.96,-106.63,45.94,83.4,45.92,135.92,45.91,-86.57,45.89,103.46,45.88,-119.03,45.88,18.48,45.86,-66.51,45.86,71,45.84,123.53,45.83,-98.97,45.83,38.54,45.81,91.06,45.79,6.08,45.78,-78.91,45.77,58.6,45.76,111.13,45.75,-111.37,45.74,26.14,45.72,78.66,45.71,131.19,45.7,-91.3,45.69,46.2,45.67,98.73,45.67,-123.77,45.66,13.74,45.65,-71.24,45.64,66.27,45.62,118.79,45.62,-103.7,45.61,33.8,45.59,86.33,45.58,1.34,45.57,-83.64,45.56,53.87,45.54,106.39,45.54,-116.1,45.53,21.41,45.52,-63.58,45.51,73.93,45.49,126.45,45.48,-96.04,45.48,41.47,45.46,93.99,45.45,9.01,45.43,-75.98,45.43,61.53,45.41,114.05,45.4,-108.44,45.4,29.07,45.38,81.59,45.36,134.12,45.35,-88.38,45.33,101.65,45.32,-120.84,45.32,16.67,45.3,-68.31,45.3,69.19,45.28,121.72,45.27,-100.78,45.25,89.25,45.23,4.27,45.22,-80.71,45.22,56.79,45.2,109.32,45.19,-113.18,45.18,24.33,45.17,76.86,45.15,129.38,45.14,-93.11,45.13,44.39,45.12,96.92,45.1,11.93,45.09,-73.05,45.08,64.46,45.07,116.98,45.06,-105.51,45.03,84.52,45.02,-0.47,45.01,-85.45,45,52.06,44.98,104.58,44.98,-117.91,44.97,19.6,44.95,72.12,44.93,124.64,44.93,-97.85,44.92,39.66,44.9,92.18,44.89,7.2,44.88,-77.79,44.87,59.72,44.85,112.24,44.85,-110.25,44.84,27.26,44.82,79.78,44.8,132.31,44.8,-90.19,44.77,99.85,44.77,-122.65,44.75,-70.12,44.74,67.38,44.72,119.91,44.72,-102.59,44.69,87.45,44.68,2.46,44.67,-82.52,44.66,54.98,44.64,107.51,44.64,-114.98,44.63,22.52,44.61,75.05,44.59,127.57,44.59,-94.92,44.58,42.59,44.56,95.11,44.55,10.12,44.54,-74.86,44.53,62.65,44.51,115.17,44.51,-107.32,44.48,82.71,44.46,135.23,44.46,-87.26,44.43,102.77,44.43,-119.72,44.42,17.79,44.4,70.31,44.38,122.83,44.38,-99.66,44.35,90.37,44.34,5.39,44.33,142.9,44.33,-79.6,44.32,57.91,44.3,110.44,44.3,-112.06,44.29,25.45,44.27,77.97,44.25,130.5,44.25,-92,44.24,45.51,44.22,98.04,44.2,-71.93,44.19,65.57,44.17,118.1,44.17,-104.39,44.14,85.64,44.13,0.65,44.12,-84.33,44.11,53.18,44.09,105.7,44.09,-116.79,44.08,20.71,44.06,73.24,44.04,125.76,44.04,-96.73,44.03,40.78,44.01,93.3,43.99,-76.67,43.98,60.84,43.97,113.36,43.96,-109.13,43.95,28.38,43.93,80.9,43.92,133.42,43.91,-89.07,43.89,100.96,43.88,-121.53,43.87,15.98,43.85,68.5,43.84,121.03,43.83,-101.47,43.81,88.56,43.79,3.58,43.78,-81.4,43.78,56.1,43.76,108.63,43.75,-113.87,43.74,23.64,43.73,76.16,43.71,128.69,43.7,-93.8,43.7,43.7,43.68,96.23,43.67,11.24,43.65,-73.74,43.65,63.77,43.63,116.29,43.62,-106.2,43.6,83.83,43.59,-1.16,43.57,-86.14,43.57,51.37,43.55,103.89,43.54,-118.6,43.54,18.91,43.52,71.43,43.5,123.95,43.5,-98.54,43.47,91.49,43.46,6.51,43.45,144.01,43.45,-78.48,43.44,59.03,43.42,111.55,43.42,-110.94,43.41,26.57,43.39,79.09,43.38,-5.89,43.37,131.62,43.37,-90.88,43.36,46.63,43.34,99.15,43.34,-123.34,43.32,-70.81,43.31,66.69,43.3,119.22,43.29,-103.28,43.26,86.75,43.25,1.77,43.24,-83.21,43.23,54.29,43.22,106.82,43.21,-115.68,43.2,21.83,43.19,74.36,43.17,126.88,43.16,-95.61,43.16,41.89,43.14,94.42,43.11,-75.55,43.11,61.96,43.09,114.48,43.08,-108.01,43.06,82.02,43.05,-2.97,43.04,-87.95,43.01,102.08,43.01,-120.41,42.98,69.62,42.96,122.14,42.96,-100.35,42.93,89.68,42.91,142.21,42.91,-80.29,42.9,57.22,42.88,109.74,42.88,-112.75,42.87,24.76,42.85,77.28,42.84,-7.7,42.84,129.81,42.83,-92.69,42.82,44.82,42.81,97.35,42.79,12.36,42.78,-72.62,42.78,64.88,42.76,117.41,42.75,-105.09,42.73,84.95,42.72,-0.04,42.7,-85.02,42.68,105.01,42.67,-117.48,42.67,20.02,42.65,72.55,42.63,125.07,42.63,-97.42,42.6,92.61,42.58,-77.36,42.57,60.15,42.55,112.67,42.55,-109.82,42.54,27.69,42.52,80.21,42.51,-4.77,42.5,-89.76,42.5,47.75,42.48,100.27,42.47,-122.22,42.45,67.81,42.43,120.33,42.42,-102.16,42.4,87.87,42.39,2.89,42.38,140.4,42.38,-82.1,42.37,55.41,42.35,107.94,42.35,-114.56,42.34,22.95,42.32,75.47,42.3,128,42.3,-94.5,42.29,43.01,42.27,95.54,42.25,-74.43,42.24,63.07,42.23,115.6,42.22,-106.89,42.2,83.14,42.18,-1.85,42.17,-86.83,42.15,103.2,42.14,-119.29,42.12,70.74,42.1,123.26,42.1,-99.23,42.07,90.8,42.05,-79.17,42.04,58.34,42.02,110.86,42.02,-111.63,42.01,25.88,41.99,78.4,41.98,-6.58,41.97,-91.57,41.97,45.94,41.95,98.46,41.94,-124.03,41.94,13.48,41.92,-71.51,41.92,66,41.9,118.53,41.89,-103.97,41.89,33.54,41.87,86.06,41.86,1.08,41.85,-83.9,41.82,106.13,41.82,-116.37,41.81,21.14,41.79,73.66,41.78,126.19,41.77,-96.3,41.75,93.73,41.73,8.74,41.72,-76.24,41.72,61.27,41.7,113.79,41.69,-108.7,41.67,81.33,41.66,-3.66,41.65,-88.64,41.62,101.39,41.62,-121.1,41.59,68.93,41.58,121.45,41.57,-101.04,41.55,88.99,41.52,-80.98,41.52,56.53,41.5,109.05,41.49,-113.44,41.49,24.07,41.47,76.59,41.46,-8.39,41.45,129.12,41.45,-93.38,41.44,44.13,41.42,96.65,41.4,-73.31,41.39,64.19,41.38,116.72,41.37,-105.78,41.36,31.73,41.35,84.25,41.33,-0.73,41.32,-85.71,41.3,104.32,41.29,-118.18,41.27,71.86,41.25,124.38,41.25,-98.11,41.22,91.92,41.2,-78.05,41.19,59.46,41.18,111.98,41.17,-110.51,41.16,27,41.15,79.52,41.13,-5.47,41.12,-90.45,41.12,47.06,41.1,99.58,41.09,-122.91,41.09,14.6,41.07,67.12,41.05,119.64,41.05,-102.85,41.04,34.66,41.02,87.18,41,-82.79,40.99,54.72,40.98,107.24,40.97,-115.25,40.97,22.26,40.95,74.78,40.93,127.31,40.92,-95.19,40.92,42.32,40.9,94.85,40.88,-75.12,40.87,62.38,40.85,114.91,40.85,-107.59,40.84,29.92,40.83,82.45,40.81,-2.54,40.8,-87.52,40.78,102.51,40.77,-119.98,40.77,17.52,40.75,70.05,40.73,122.57,40.73,-99.92,40.72,37.59,40.7,90.11,40.68,-79.86,40.67,57.65,40.66,110.17,40.65,-112.32,40.63,77.71,40.62,-7.27,40.6,-92.26,40.6,45.25,40.58,97.77,40.55,65.31,40.53,117.83,40.53,-104.66,40.52,32.85,40.51,85.37,40.49,0.39,40.48,-84.6,40.48,52.91,40.46,105.44,40.45,-117.06,40.45,20.45,40.43,72.97,40.41,125.5,40.41,-96.99,40.4,40.51,40.38,93.04,40.36,-76.93,40.36,60.57,40.34,113.1,40.33,-109.39,40.33,28.11,40.31,80.64,40.3,-4.35,40.29,-89.33,40.28,48.18,40.26,100.7,40.26,-121.79,40.25,15.71,40.23,68.24,40.21,-101.73,40.21,35.78,40.19,88.3,40.17,140.82,40.16,-81.67,40.16,55.84,40.14,108.36,40.14,-114.13,40.13,23.38,40.11,75.9,40.09,-94.07,40.08,43.44,40.07,95.96,40.04,63.5,40.02,116.03,40.01,-106.47,40.01,31.04,39.99,83.56,39.98,-1.42,39.97,-86.4,39.95,103.63,39.94,-118.87,39.92,71.16,39.9,123.69,39.89,-98.8,39.89,38.7,39.87,91.23,39.85,-78.74,39.84,58.77,39.83,111.29,39.82,-111.2,39.8,78.83,39.79,-6.16,39.77,-91.14,39.77,46.37,39.75,98.89,39.74,-123.6,39.72,66.43,39.7,118.95,39.7,-103.54,39.69,33.97,39.68,86.49,39.65,-83.48,39.65,54.03,39.63,106.55,39.62,-115.94,39.62,21.57,39.6,74.09,39.58,126.62,39.58,-95.88,39.57,41.63,39.56,94.15,39.54,9.17,39.53,-75.81,39.53,61.69,39.51,114.22,39.5,-108.28,39.5,29.23,39.48,81.76,39.47,-3.23,39.46,-88.21,39.45,49.29,39.44,101.82,39.43,-120.68,39.42,16.83,39.41,69.36,39.39,121.88,39.38,-100.61,39.38,36.89,39.36,89.42,39.34,-80.55,39.33,56.96,39.32,109.48,39.31,-113.01,39.29,77.02,39.28,-7.97,39.27,-92.95,39.26,44.56,39.24,97.08,39.21,64.62,39.2,117.14,39.19,-105.35,39.19,32.16,39.17,84.68,39.16,-0.3,39.15,-85.29,39.12,104.74,39.12,-117.75,39.09,72.28,39.07,-97.69,39.07,39.82,39.05,92.35,39.03,-77.62,39.02,59.88,39,112.41,39,-110.09,38.99,27.42,38.98,79.95,38.96,-5.04,38.95,-90.02,38.95,47.48,38.93,100.01,38.92,-122.48,38.9,67.55,38.88,-102.42,38.87,35.09,38.86,87.61,38.84,140.13,38.83,-82.36,38.83,55.15,38.81,107.67,38.81,-114.82,38.8,22.69,38.78,75.21,38.77,127.73,38.76,-94.76,38.75,42.75,38.74,95.27,38.71,62.81,38.69,115.33,38.69,-107.16,38.68,30.35,38.66,82.87,38.65,-2.11,38.64,-87.1,38.62,102.94,38.61,-119.56,38.59,70.47,38.57,-99.49,38.56,38.01,38.55,90.54,38.52,-79.43,38.52,58.07,38.5,110.6,38.5,-111.89,38.47,78.14,38.46,-6.85,38.45,-91.83,38.44,45.68,38.43,98.2,38.4,65.74,38.38,-104.23,38.37,33.28,38.35,85.8,38.33,-84.17,38.31,105.86,38.3,-116.63,38.28,73.4,38.26,125.92,38.26,-96.57,38.25,40.94,38.24,93.46,38.21,-76.51,38.21,61,38.19,113.53,38.19,-108.97,38.18,28.54,38.16,81.06,38.15,-3.92,38.14,-88.9,38.14,48.6,38.12,101.13,38.11,-121.37,38.11,16.14,38.09,68.66,38.07,-101.3,38.06,36.2,38.05,88.73,38.02,-81.24,38.02,56.27,38,108.79,38,-113.7,37.99,23.8,37.97,76.33,37.96,-8.66,37.95,-93.64,37.95,43.87,37.93,96.39,37.9,63.93,37.88,116.45,37.88,-106.04,37.87,31.47,37.86,83.99,37.84,-0.99,37.83,-85.98,37.81,104.05,37.81,-118.44,37.78,71.59,37.76,-98.38,37.76,39.13,37.74,91.65,37.72,-78.31,37.71,59.19,37.69,111.72,37.69,-110.78,37.67,79.26,37.66,-5.73,37.64,-90.71,37.64,46.79,37.62,99.32,37.61,14.33,37.59,66.86,37.57,-103.11,37.57,34.39,37.55,86.92,37.53,139.44,37.53,-83.05,37.52,54.46,37.51,106.98,37.5,-115.51,37.49,22,37.48,74.52,37.46,127.04,37.46,-95.45,37.45,42.06,37.43,94.58,37.41,62.12,37.39,114.64,37.38,-107.85,37.38,29.66,37.36,82.18,37.35,-2.8,37.34,-87.79,37.33,49.72,37.32,102.24,37.31,-120.25,37.29,69.78,37.27,122.31,37.27,-100.19,37.26,37.32,37.24,89.85,37.22,-80.12,37.22,57.38,37.2,109.91,37.19,-112.59,37.17,77.45,37.16,-7.54,37.15,-92.52,37.14,44.98,37.13,97.51,37.1,65.05,37.08,117.57,37.08,-104.92,37.07,32.59,37.06,85.11,37.03,-84.86,37.01,105.17,37.01,-117.32,36.98,72.71,36.96,-97.26,36.96,40.25,36.94,92.77,36.92,-77.2,36.91,60.31,36.9,112.83,36.89,-109.66,36.89,27.85,36.87,80.37,36.86,-4.61,36.85,-89.6,36.84,47.91,36.82,100.44,36.82,-122.06,36.8,67.97,36.78,120.5,36.78,-101.99,36.77,35.51,36.75,88.04,36.74,3.05,36.74,140.56,36.73,-81.93,36.73,55.57,36.71,108.1,36.7,-114.39,36.68,75.64,36.67,128.16,36.66,-94.33,36.65,43.18,36.64,95.7,36.63,10.71,36.61,63.24,36.59,115.76,36.59,-106.73,36.57,83.3,36.54,-86.67,36.54,50.84,36.52,103.36,36.52,-119.13,36.5,70.9,36.47,-99.07,36.47,38.44,36.45,90.96,36.44,5.98,36.43,-79.01,36.42,58.5,36.41,111.03,36.4,-111.47,36.38,78.56,36.36,-91.4,36.35,46.1,36.34,98.63,36.31,66.16,36.29,118.69,36.29,-103.8,36.28,33.7,36.27,86.23,36.25,1.24,36.25,138.75,36.24,-83.74,36.24,53.77,36.22,106.29,36.22,-116.2,36.19,73.83,36.17,-96.14,36.17,41.37,36.15,93.89,36.14,8.91,36.13,-76.08,36.12,61.43,36.11,113.95,36.1,-108.54,36.08,81.49,36.06,-88.48,36.05,49.03,36.04,101.55,36.03,-120.94,36.01,69.09,35.99,-100.88,35.98,36.63,35.97,89.15,35.95,4.17,35.94,-80.81,35.94,56.69,35.92,109.22,35.92,-113.28,35.89,76.76,35.88,129.28,35.87,-93.21,35.87,44.29,35.85,96.82,35.82,64.36,35.81,116.88,35.8,-105.61,35.78,84.42,35.77,-0.57,35.76,136.94,35.76,-85.55,35.75,51.96,35.74,104.48,35.73,-118.01,35.71,72.02,35.69,-97.95,35.68,39.56,35.67,92.08,35.66,7.1,35.64,-77.89,35.64,59.62,35.62,112.14,35.62,-110.35,35.6,79.68,35.58,-5.3,35.57,-90.29,35.57,47.22,35.55,99.74,35.53,67.28,35.5,-102.69,35.48,87.35,35.47,2.36,35.47,139.87,35.46,-82.62,35.45,54.88,35.44,107.41,35.43,-115.08,35.41,74.95,35.4,127.47,35.39,-95.02,35.38,42.48,35.37,95.01,35.36,10.02,35.34,62.55,35.33,115.07,35.32,-107.42,35.3,82.61,35.28,135.13,35.28,-87.36,35.27,50.15,35.25,102.67,35.25,-119.82,35.23,70.21,35.21,-99.76,35.2,37.75,35.18,90.27,35.17,5.29,35.16,-79.7,35.16,57.81,35.14,110.33,35.14,-112.16,35.13,25.35,35.11,77.87,35.09,-92.1,35.09,45.41,35.07,97.94,35.04,65.47,35.03,118,35.02,-104.49,35.02,33.01,35,85.54,34.99,0.55,34.99,138.06,34.98,-84.43,34.97,53.07,34.96,105.6,34.95,-116.89,34.93,73.14,34.91,-96.83,34.9,40.68,34.89,93.2,34.88,8.21,34.87,-76.77,34.86,60.74,34.85,113.26,34.84,-109.23,34.82,80.8,34.81,-4.18,34.8,133.32,34.8,-89.17,34.79,48.34,34.78,100.86,34.75,68.4,34.73,-101.57,34.71,88.46,34.7,3.48,34.68,-81.51,34.68,56,34.66,108.53,34.66,-113.97,34.64,76.06,34.62,-93.9,34.61,43.6,34.59,96.13,34.57,63.67,34.55,116.19,34.55,-106.3,34.52,83.73,34.51,-1.26,34.51,136.25,34.5,-86.24,34.5,51.27,34.48,103.79,34.48,-118.7,34.45,71.33,34.43,-98.64,34.43,38.87,34.41,91.39,34.4,6.41,34.39,-78.58,34.39,58.93,34.37,111.45,34.36,-111.04,34.34,78.99,34.33,-5.99,34.33,131.51,34.32,-90.98,34.32,46.53,34.3,99.05,34.27,66.59,34.26,119.12,34.25,-103.38,34.23,86.65,34.22,1.67,34.21,-83.31,34.2,54.19,34.19,106.72,34.18,-115.78,34.16,74.26,34.14,-95.71,34.13,41.79,34.12,94.32,34.11,9.33,34.09,61.86,34.08,114.38,34.07,-108.11,34.05,81.92,34.04,-3.07,34.03,134.44,34.03,-88.05,34.02,49.46,34.01,101.98,33.98,69.52,33.96,-100.45,33.95,37.06,33.94,89.58,33.93,4.6,33.92,-80.39,33.91,57.12,33.9,109.64,33.89,-112.85,33.87,77.18,33.85,-92.79,33.84,44.72,33.83,97.24,33.8,64.78,33.78,117.31,33.78,-105.19,33.76,84.85,33.75,-0.14,33.74,-85.12,33.73,52.38,33.71,104.91,33.71,-117.58,33.69,72.45,33.67,-97.52,33.66,39.98,33.65,92.51,33.64,7.52,33.62,60.05,33.6,112.57,33.6,-109.92,33.58,80.11,33.57,-4.88,33.56,132.63,33.56,-89.86,33.55,47.65,33.53,100.17,33.51,67.71,33.49,120.23,33.49,-102.26,33.47,87.77,33.46,2.79,33.45,-82.2,33.44,55.31,33.42,107.83,33.42,-114.66,33.4,75.37,33.38,-94.6,33.37,42.91,33.36,95.44,33.34,10.45,33.33,62.97,33.31,115.5,33.31,-106.99,33.29,83.04,33.28,-1.95,33.27,-86.93,33.26,50.57,33.24,103.1,33.22,70.64,33.2,-99.33,33.19,38.18,33.18,90.7,33.17,5.71,33.15,-79.27,33.15,58.24,33.13,110.76,33.13,-111.73,33.11,78.3,33.1,-6.68,33.09,130.82,33.09,-91.67,33.08,45.84,33.07,98.36,33.04,65.9,33.02,118.42,33.02,-104.07,33,85.96,32.99,0.98,32.98,-84.01,32.97,53.5,32.96,106.03,32.95,-116.47,32.93,73.56,32.91,-96.4,32.9,41.1,32.89,93.63,32.88,8.64,32.86,61.17,32.84,113.69,32.84,-108.8,32.82,81.23,32.81,-3.76,32.8,-88.74,32.79,48.77,32.78,101.29,32.75,68.83,32.73,-101.14,32.72,36.37,32.71,88.89,32.7,3.91,32.69,-81.08,32.68,56.43,32.67,108.95,32.66,-113.54,32.64,76.49,32.63,-8.49,32.62,-93.48,32.61,44.03,32.6,96.55,32.59,11.57,32.57,64.09,32.56,116.62,32.55,-105.88,32.53,84.15,32.52,-0.83,32.51,-85.81,32.5,51.69,32.49,104.22,32.46,71.76,32.44,-98.21,32.44,39.29,32.42,91.82,32.41,6.83,32.39,59.36,32.38,111.88,32.37,-110.61,32.35,79.42,32.34,-5.57,32.33,-90.55,32.33,46.96,32.31,99.48,32.3,14.5,32.29,67.02,32.27,119.54,32.26,-102.95,32.24,87.08,32.23,2.1,32.22,-82.89,32.22,54.62,32.2,107.14,32.2,-115.35,32.19,22.16,32.18,74.68,32.16,-95.29,32.15,42.22,32.13,94.74,32.12,9.76,32.11,62.28,32.09,114.81,32.09,-107.69,32.07,82.35,32.06,-2.64,32.05,-87.62,32.04,49.88,32.03,102.41,32,69.95,31.98,-100.02,31.97,37.48,31.96,90.01,31.95,5.02,31.93,57.55,31.92,110.07,31.91,-112.42,31.89,77.61,31.88,-7.38,31.87,-92.36,31.86,45.15,31.85,97.67,31.84,12.69,31.82,65.21,31.81,117.73,31.8,-104.76,31.78,85.27,31.77,0.29,31.76,-84.7,31.76,52.81,31.74,105.33,31.73,20.35,31.71,72.87,31.69,-97.1,31.69,40.41,31.67,92.94,31.66,7.95,31.65,60.47,31.63,113,31.63,-109.49,31.6,80.54,31.59,-4.45,31.58,-89.43,31.58,48.07,31.56,100.6,31.55,15.61,31.54,68.14,31.52,120.66,31.52,-101.83,31.51,35.68,31.5,88.2,31.49,3.21,31.48,-81.77,31.47,55.74,31.45,108.26,31.44,23.28,31.43,75.8,31.42,-9.18,31.41,-94.17,31.4,43.34,31.39,95.86,31.38,10.88,31.36,63.4,31.35,115.92,31.34,-106.57,31.34,30.94,31.32,83.46,31.31,-1.52,31.3,-86.51,31.29,51,31.28,103.53,31.25,71.06,31.23,-98.9,31.23,38.6,31.21,91.13,31.2,6.14,31.19,58.67,31.17,111.19,31.17,-111.3,31.16,26.2,31.15,78.73,31.14,-6.26,31.12,-91.24,31.12,46.27,31.1,98.79,31.09,13.8,31.08,66.33,31.06,118.85,31.06,-103.64,31.04,86.39,31.03,1.41,31.02,-83.58,31.01,53.93,31,106.45,30.99,-116.04,30.99,21.47,30.97,73.99,30.95,-95.98,30.94,41.53,30.93,94.05,30.92,9.07,30.9,61.59,30.89,114.12,30.88,-108.38,30.88,29.13,30.86,81.65,30.85,-3.33,30.84,-88.31,30.84,49.19,30.82,101.72,30.81,16.73,30.8,69.26,30.78,-100.71,30.77,36.79,30.75,89.32,30.74,4.33,30.73,56.86,30.71,109.38,30.71,-113.11,30.7,24.39,30.69,76.92,30.68,-8.07,30.67,-93.05,30.66,44.46,30.65,96.98,30.64,12,30.62,64.52,30.61,117.04,30.6,-105.45,30.6,32.06,30.58,84.58,30.57,-0.4,30.56,-85.39,30.56,52.12,30.54,104.64,30.53,19.66,30.51,72.18,30.49,-97.79,30.49,39.72,30.47,92.24,30.46,7.26,30.45,59.78,30.43,112.31,30.43,-110.19,30.42,27.32,30.41,79.85,30.4,-5.14,30.39,-90.12,30.38,47.38,30.37,99.91,30.36,14.92,30.34,67.45,30.32,119.97,30.32,-102.52,30.31,34.98,30.3,87.51,30.29,2.52,30.28,-82.46,30.27,55.05,30.26,107.57,30.25,-114.92,30.25,22.59,30.23,75.11,30.21,-94.86,30.21,42.65,30.19,95.17,30.18,10.19,30.17,62.71,30.15,115.23,30.15,-107.26,30.14,30.25,30.13,82.77,30.12,-2.21,30.1,50.31,30.09,102.83,30.08,17.85,30.06,70.37,30.04,-99.6,30.03,37.91,30.02,90.44,30.01,5.45,29.99,57.97,29.98,110.5,29.97,-111.99,29.97,25.51,29.95,78.04,29.94,-6.95,29.93,-91.93,29.93,45.58,29.91,98.1,29.9,13.11,29.89,65.64,29.87,118.16,29.87,-104.33,29.86,33.18,29.85,85.7,29.84,0.71,29.82,53.24,29.81,105.76,29.8,20.78,29.78,73.3,29.76,-96.67,29.75,40.84,29.74,93.36,29.73,8.38,29.71,60.9,29.7,113.42,29.69,-109.07,29.69,28.44,29.67,80.96,29.66,-4.02,29.63,101.03,29.62,16.04,29.61,68.56,29.59,121.09,29.59,-101.4,29.58,36.1,29.57,88.63,29.56,3.64,29.55,-81.34,29.54,56.17,29.53,108.69,29.52,23.7,29.5,76.23,29.49,-8.76,29.48,43.77,29.46,96.29,29.45,11.3,29.44,63.83,29.42,116.35,29.42,-106.14,29.41,31.37,29.39,83.89,29.38,-1.09,29.37,51.43,29.35,103.95,29.34,18.97,29.33,71.49,29.31,-98.48,29.3,39.03,29.29,91.55,29.28,6.57,29.26,59.09,29.25,111.62,29.24,-110.88,29.24,26.63,29.22,79.15,29.21,-5.83,29.2,-90.81,29.2,46.69,29.18,99.22,29.17,14.23,29.16,66.76,29.14,119.28,29.14,-103.21,29.13,34.29,29.12,86.82,29.11,1.83,29.09,54.36,29.08,106.88,29.07,21.89,29.05,74.42,29.03,-95.55,29.03,41.96,29.01,94.48,29,9.5,28.99,62.02,28.97,114.54,28.97,-107.95,28.96,29.56,28.95,82.08,28.94,-2.9,28.91,102.14,28.9,17.16,28.88,69.68,28.86,-100.29,28.86,37.22,28.84,89.74,28.83,4.76,28.81,57.28,28.8,109.81,28.79,24.82,28.77,77.35,28.76,-7.64,28.75,44.88,28.73,97.41,28.72,12.42,28.71,64.95,28.69,117.47,28.69,-105.02,28.68,32.48,28.67,85.01,28.66,0.02,28.64,52.55,28.63,105.07,28.62,20.09,28.6,72.61,28.58,-97.36,28.58,40.15,28.56,92.67,28.55,7.69,28.54,60.21,28.52,112.73,28.52,-109.76,28.51,27.75,28.5,80.27,28.49,-4.71,28.47,47.81,28.46,100.33,28.45,15.35,28.43,67.87,28.42,120.4,28.41,-102.1,28.41,35.41,28.39,87.94,28.38,2.95,28.37,-82.03,28.37,55.47,28.35,108,28.34,23.01,28.33,75.54,28.32,-9.45,28.3,43.08,28.29,95.6,28.28,10.61,28.26,63.14,28.25,115.66,28.24,-106.83,28.24,30.68,28.22,83.2,28.21,-1.79,28.18,103.26,28.17,18.28,28.16,70.8,28.14,-99.17,28.13,38.34,28.12,90.86,28.11,5.88,28.09,58.4,28.08,110.92,28.07,25.94,28.05,78.46,28.04,-6.52,28.03,46,28.01,98.53,28,13.54,27.99,66.06,27.97,118.59,27.97,-103.9,27.96,33.6,27.95,86.13,27.94,1.14,27.92,53.67,27.91,106.19,27.9,21.2,27.88,73.73,27.87,-11.26,27.86,41.27,27.84,93.79,27.83,8.8,27.82,61.33,27.8,113.85,27.8,-108.64,27.79,28.87,27.78,81.39,27.77,-3.59,27.74,101.45,27.73,16.47,27.71,68.99,27.69,-100.98,27.69,36.53,27.67,89.05,27.66,4.07,27.65,-80.92,27.65,56.59,27.63,109.12,27.63,-113.38,27.62,24.13,27.61,76.65,27.6,-8.33,27.58,44.19,27.57,96.72,27.56,11.73,27.54,64.26,27.53,116.78,27.52,-105.71,27.52,31.79,27.5,84.32,27.5,-0.67,27.47,104.38,27.46,19.39,27.44,71.92,27.43,-13.07,27.42,-98.05,27.42,39.46,27.4,91.98,27.39,7,27.38,59.52,27.36,112.04,27.36,-110.45,27.35,27.06,27.34,79.58,27.33,-5.4,27.31,47.12,27.3,99.64,27.29,14.66,27.27,67.18,27.26,119.71,27.25,-102.79,27.23,87.24,27.22,2.26,27.21,54.78,27.19,107.31,27.18,22.32,27.17,74.85,27.16,-10.14,27.14,42.38,27.13,94.91,27.12,9.92,27.1,62.45,27.09,114.97,27.08,-107.52,27.08,29.99,27.06,82.51,27.05,-2.48,27.02,102.57,27.01,17.59,27,70.11,26.98,-99.86,26.97,37.65,26.96,90.17,26.95,5.19,26.93,57.71,26.92,110.23,26.92,-112.26,26.91,25.25,26.9,77.77,26.89,-7.21,26.87,45.31,26.86,97.83,26.85,12.85,26.83,65.37,26.82,117.9,26.81,-104.6,26.81,32.91,26.79,85.44,26.78,0.45,26.75,105.5,26.74,20.51,26.73,73.04,26.72,-11.95,26.7,40.58,26.69,93.1,26.68,8.11,26.66,60.64,26.65,113.16,26.64,-109.33,26.64,28.18,26.62,80.7,26.61,-4.29,26.6,48.24,26.58,100.76,26.57,15.78,26.56,68.3,26.54,-101.67,26.52,88.36,26.51,3.38,26.5,-81.61,26.48,108.42,26.47,23.44,26.46,75.96,26.45,-9.02,26.43,43.5,26.42,96.03,26.41,11.04,26.39,63.56,26.38,116.09,26.37,-106.4,26.37,31.1,26.35,83.63,26.34,-1.36,26.31,103.69,26.3,18.7,26.29,71.23,26.28,-13.76,26.27,-98.74,26.26,38.77,26.25,91.29,26.24,6.3,26.23,58.83,26.21,111.35,26.2,26.37,26.19,78.89,26.18,-6.09,26.16,46.43,26.15,98.95,26.14,13.97,26.12,66.49,26.11,119.01,26.1,-103.48,26.1,34.03,26.08,86.55,26.07,1.57,26.04,106.62,26.03,21.63,26.02,74.15,26.01,-10.83,25.99,41.69,25.98,94.22,25.97,9.23,25.96,61.76,25.94,114.28,25.94,-108.21,25.93,29.29,25.92,81.82,25.91,-3.17,25.89,49.36,25.88,101.88,25.87,16.89,25.85,69.42,25.83,-100.55,25.83,36.96,25.81,89.48,25.8,4.5,25.79,-80.49,25.77,109.54,25.76,24.56,25.75,77.08,25.74,-7.9,25.73,44.62,25.71,97.14,25.7,12.16,25.69,64.68,25.67,117.21,25.67,-105.29,25.66,32.22,25.65,84.74,25.64,-0.24,25.61,104.81,25.6,19.82,25.58,72.35,25.57,-12.64,25.56,-97.62,25.56,39.88,25.54,92.41,25.53,7.42,25.52,59.95,25.51,112.47,25.5,27.49,25.48,80.01,25.47,-4.98,25.46,47.55,25.44,100.07,25.43,15.09,25.42,67.61,25.4,-102.36,25.38,87.67,25.37,2.69,25.34,107.73,25.33,22.75,25.31,75.27,25.31,-9.71,25.29,42.81,25.28,95.33,25.27,10.35,25.25,62.87,25.24,115.4,25.23,-107.1,25.23,30.41,25.21,82.94,25.2,-2.05,25.19,50.47,25.17,103,25.16,18.01,25.15,70.54,25.14,-14.45,25.13,-99.43,25.12,38.08,25.11,90.6,25.1,5.61,25.07,110.66,25.07,-111.83,25.06,25.68,25.05,78.2,25.04,-6.79,25.02,45.74,25.01,98.26,25,13.28,24.97,118.32,24.96,-104.17,24.96,33.34,24.94,85.86,24.94,0.88,24.91,105.92,24.9,20.94,24.88,73.46,24.87,-11.52,24.86,41,24.84,93.53,24.83,8.54,24.8,113.59,24.79,28.6,24.78,81.13,24.77,-3.86,24.76,48.67,24.74,101.19,24.73,16.2,24.72,68.73,24.7,121.25,24.7,-101.24,24.68,88.79,24.67,3.8,24.65,56.33,24.64,108.85,24.63,23.87,24.61,76.39,24.61,-8.59,24.59,43.93,24.58,96.45,24.57,11.47,24.54,116.51,24.53,-105.98,24.53,31.53,24.51,84.05,24.5,-0.93,24.47,104.12,24.46,19.13,24.45,71.65,24.44,-13.33,24.43,-98.31,24.43,39.19,24.41,91.72,24.4,6.73,24.37,111.78,24.37,-110.71,24.36,26.79,24.35,79.32,24.34,-5.67,24.32,46.86,24.31,99.38,24.3,14.39,24.27,-103.05,24.26,34.46,24.25,86.98,24.24,2,24.22,54.52,24.21,107.04,24.2,22.06,24.18,74.58,24.17,-10.4,24.16,42.12,24.15,94.64,24.14,9.66,24.11,114.71,24.1,29.72,24.08,82.24,24.07,-2.74,24.06,49.78,24.04,102.31,24.03,17.32,24.02,69.85,24.01,-15.14,24,-100.12,23.98,89.91,23.97,4.92,23.94,109.97,23.93,24.99,23.92,77.51,23.91,-7.48,23.89,45.05,23.88,97.57,23.87,12.59,23.84,-104.86,23.83,32.65,23.82,85.17,23.81,0.19,23.79,52.71,23.78,105.23,23.77,20.25,23.75,72.77,23.75,-12.21,23.73,40.31,23.72,92.83,23.71,7.85,23.68,112.9,23.67,27.91,23.65,80.44,23.64,-4.55,23.63,47.97,23.62,100.5,23.61,15.51,23.58,120.56,23.57,-101.93,23.55,88.1,23.54,3.11,23.53,55.64,23.51,108.16,23.5,23.18,23.49,75.7,23.48,-9.29,23.47,43.24,23.45,95.76,23.44,10.78,23.41,115.82,23.4,30.84,23.39,83.36,23.38,-1.62,23.37,50.9,23.35,103.42,23.34,18.44,23.33,70.96,23.32,-14.02,23.31,-99.01,23.29,91.03,23.28,6.04,23.26,58.56,23.25,111.09,23.24,26.1,23.23,78.63,23.22,-6.36,23.2,46.17,23.19,98.69,23.18,13.7,23.14,-103.74,23.14,33.77,23.13,86.29,23.12,1.3,23.1,53.83,23.09,106.35,23.08,21.37,23.06,73.89,23.05,-11.09,23.04,41.43,23.02,93.95,23.02,8.97,22.99,114.01,22.98,29.03,22.96,81.55,22.95,-3.43,22.94,49.09,22.92,101.62,22.91,16.63,22.89,-15.83,22.88,-100.81,22.86,89.22,22.85,4.23,22.84,-80.75,22.84,56.76,22.82,109.28,22.81,24.29,22.8,76.82,22.79,-8.17,22.78,44.36,22.76,96.88,22.75,11.9,22.72,-105.55,22.71,31.96,22.7,84.48,22.69,-0.5,22.68,52.02,22.66,104.54,22.65,19.56,22.64,72.08,22.63,-12.9,22.62,-97.89,22.61,39.62,22.6,92.14,22.59,7.16,22.58,59.68,22.56,112.21,22.55,27.22,22.54,79.74,22.53,-5.24,22.51,47.28,22.5,99.81,22.49,14.82,22.46,-102.62,22.45,34.88,22.44,87.41,22.43,2.42,22.41,54.95,22.4,107.47,22.39,22.49,22.38,75.01,22.37,-9.98,22.35,42.55,22.34,95.07,22.33,10.09,22.29,30.15,22.28,82.67,22.27,-2.31,22.25,50.21,22.24,102.73,22.23,17.75,22.21,70.27,22.2,-14.71,22.19,-99.7,22.18,90.33,22.17,5.35,22.16,-79.63,22.15,57.87,22.14,110.4,22.13,25.41,22.11,77.94,22.1,-7.05,22.09,45.47,22.08,98,22.07,13.01,22.03,-104.43,22.03,33.08,22.01,85.6,22,0.61,21.99,-84.37,21.99,53.14,21.98,105.66,21.97,20.68,21.95,73.2,21.94,-11.79,21.93,40.74,21.91,93.26,21.9,8.28,21.87,28.34,21.85,80.86,21.84,-4.12,21.83,48.4,21.81,100.92,21.8,15.94,21.78,-16.52,21.77,-101.51,21.77,36,21.75,88.53,21.74,3.54,21.73,56.06,21.71,108.59,21.7,23.6,21.69,76.13,21.68,-8.86,21.67,43.67,21.65,96.19,21.64,11.2,21.61,31.27,21.59,83.79,21.58,-1.2,21.57,51.33,21.55,103.85,21.54,18.87,21.53,71.39,21.52,-13.59,21.51,-98.58,21.48,6.47,21.47,-78.52,21.47,58.99,21.44,26.53,21.43,79.05,21.42,-5.93,21.41,46.59,21.39,99.12,21.38,14.13,21.35,-103.31,21.34,34.19,21.33,86.72,21.32,1.73,21.31,54.26,21.29,106.78,21.28,21.79,21.27,74.32,21.26,-10.67,21.25,41.86,21.23,94.38,21.22,9.4,21.18,29.46,21.17,81.98,21.16,-3,21.15,-87.99,21.15,49.52,21.13,102.04,21.12,17.06,21.1,-15.4,21.09,-100.39,21.08,37.12,21.06,4.66,21.05,57.18,21.03,109.71,21.02,24.72,21.01,77.24,21,-7.74,20.99,44.78,20.97,97.31,20.96,12.32,20.93,-105.12,20.92,32.38,20.91,84.91,20.9,-0.08,20.89,52.45,20.87,104.97,20.86,19.99,20.84,-12.48,20.83,-97.46,20.82,40.05,20.81,92.57,20.8,7.59,20.79,-77.4,20.76,27.65,20.75,80.17,20.74,-4.81,20.73,-89.8,20.73,47.71,20.71,100.23,20.7,15.25,20.67,-102.2,20.66,35.31,20.64,2.85,20.63,55.37,20.6,22.91,20.59,75.44,20.58,-9.55,20.57,42.97,20.55,95.5,20.54,10.51,20.5,30.58,20.49,83.1,20.48,-1.89,20.47,50.64,20.45,103.16,20.44,18.18,20.42,-14.29,20.41,-99.27,20.38,5.78,20.34,25.84,20.33,78.36,20.32,-6.62,20.31,45.9,20.29,98.42,20.28,13.44,20.25,-104.01,20.25,33.5,20.23,86.03,20.22,1.04,20.21,53.56,20.19,106.09,20.18,21.1,20.17,73.63,20.16,-11.36,20.15,41.17,20.13,93.69,20.12,8.7,20.11,-76.28,20.09,28.77,20.07,81.29,20.06,-3.7,20.05,-88.68,20.05,48.83,20.03,101.35,20.03,16.37,20,-16.09,19.99,-101.08,19.99,36.43,19.96,3.97,19.95,56.49,19.93,24.03,19.91,76.55,19.9,-8.43,19.89,44.09,19.88,96.62,19.87,11.63,19.83,31.69,19.81,84.22,19.81,-0.77,19.79,51.76,19.78,104.28,19.77,19.29,19.74,-13.17,19.73,-98.15,19.71,6.9,19.67,26.96,19.66,79.48,19.65,-5.5,19.64,-90.49,19.63,47.02,19.62,99.54,19.61,14.56,19.6,-70.43,19.59,-155.41,19.58,-102.89,19.57,34.62,19.55,2.16,19.53,54.68,19.51,22.22,19.5,74.74,19.49,-10.24,19.47,42.28,19.46,94.81,19.45,9.82,19.41,29.88,19.4,82.41,19.39,-2.58,19.38,-87.56,19.37,49.95,19.36,102.47,19.35,17.49,19.33,-14.98,19.32,-99.96,19.29,5.09,19.28,57.61,19.26,110.13,19.25,25.15,19.24,77.67,19.23,-7.31,19.22,45.21,19.2,97.73,19.19,12.75,19.18,-72.24,19.16,32.81,19.13,0.35,19.12,52.87,19.1,105.4,19.09,20.41,19.08,72.94,19.07,-12.05,19.06,-97.03,19.03,8.01,19,28.08,18.98,80.6,18.97,-4.39,18.96,-89.37,18.96,48.14,18.95,100.66,18.94,15.68,18.93,-69.31,18.9,-101.77,18.9,35.74,18.88,3.28,18.86,55.8,18.84,23.34,18.82,75.86,18.81,-9.12,18.8,43.4,18.79,95.92,18.78,10.94,18.74,31,18.73,83.53,18.72,-1.46,18.7,51.06,18.69,103.59,18.68,18.6,18.66,-13.86,18.65,-98.84,18.62,6.2,18.58,26.27,18.57,78.79,18.56,-6.19,18.55,-91.18,18.55,46.33,18.53,98.85,18.52,13.87,18.51,-71.12,18.49,-103.58,18.48,33.93,18.46,1.47,18.45,53.99,18.42,21.53,18.41,74.05,18.4,-10.93,18.39,-95.92,18.39,41.59,18.36,9.13,18.33,29.19,18.31,81.72,18.3,-3.27,18.29,-88.25,18.29,49.26,18.28,101.78,18.27,16.79,18.24,-15.67,18.24,121.84,18.23,-100.65,18.23,36.86,18.21,4.4,18.17,24.46,18.16,76.98,18.15,-8,18.14,-92.99,18.13,44.52,18.12,97.04,18.11,12.06,18.07,32.12,18.05,-0.34,18.03,52.18,18.02,104.71,18.01,19.72,17.99,-12.74,17.98,-97.72,17.95,7.32,17.94,-77.66,17.91,27.38,17.9,79.91,17.89,-5.08,17.88,-90.06,17.88,47.45,17.86,99.97,17.85,14.99,17.82,35.05,17.79,2.59,17.78,55.11,17.76,22.65,17.74,75.17,17.73,-9.81,17.72,-94.8,17.72,42.71,17.71,95.23,17.7,10.25,17.66,30.31,17.65,82.83,17.64,-2.15,17.62,50.37,17.61,102.9,17.6,17.91,17.58,-14.55,17.57,-99.53,17.56,37.97,17.54,5.51,17.5,25.58,17.49,78.1,17.48,-6.89,17.47,-91.87,17.47,45.64,17.45,98.16,17.44,13.18,17.41,33.24,17.38,0.78,17.37,53.3,17.35,105.82,17.35,20.84,17.33,73.36,17.32,-11.62,17.31,-96.61,17.29,8.44,17.25,28.5,17.23,81.03,17.23,-3.96,17.22,-88.94,17.21,48.56,17.2,101.09,17.19,16.1,17.16,121.15,17.15,36.17,17.13,3.7,17.09,23.77,17.08,76.29,17.07,-8.69,17.06,-93.68,17.05,43.83,17.04,96.35,17.03,11.37,16.99,31.43,16.97,-1.03,16.96,51.49,16.94,104.01,16.93,19.03,16.91,-13.43,16.9,-98.42,16.87,6.63,16.84,26.69,16.82,79.22,16.81,-5.77,16.81,-90.75,16.8,46.76,16.79,99.28,16.78,14.29,16.74,34.36,16.72,1.9,16.69,106.94,16.68,21.96,16.67,74.48,16.66,-10.5,16.65,-95.49,16.63,94.54,16.62,9.56,16.58,29.62,16.57,82.14,16.56,-2.84,16.55,49.68,16.53,102.21,16.53,17.22,16.5,-15.24,16.5,122.27,16.49,37.28,16.47,4.82,16.43,24.88,16.41,77.41,16.41,-7.58,16.4,-92.56,16.39,44.95,16.38,97.47,16.37,12.49,16.33,32.55,16.31,0.09,16.28,105.13,16.27,20.15,16.25,-12.31,16.24,-97.3,16.21,7.75,16.18,27.81,16.16,80.33,16.15,-4.65,16.14,-89.63,16.14,47.87,16.13,100.4,16.12,15.41,16.09,120.46,16.08,35.47,16.06,3.01,16.03,108.06,16.02,23.08,16.01,75.6,16,-9.39,15.98,43.14,15.97,95.66,15.96,10.68,15.92,30.74,15.9,-1.72,15.89,50.8,15.87,103.32,15.86,18.34,15.84,-14.12,15.83,38.4,15.8,5.94,15.77,26,15.75,78.53,15.75,-6.46,15.74,-91.44,15.73,46.06,15.72,98.59,15.71,13.6,15.67,33.67,15.65,1.2,15.62,106.25,15.61,21.27,15.59,-11.19,15.55,8.87,15.52,28.93,15.49,-3.53,15.48,-88.52,15.48,48.99,15.47,101.51,15.46,16.53,15.43,-15.93,15.42,36.59,15.4,4.13,15.36,24.19,15.35,76.72,15.34,-8.27,15.32,44.26,15.3,11.79,15.26,31.86,15.24,-0.6,15.23,-85.59,15.21,104.44,15.21,19.46,15.18,-13,15.17,39.52,15.15,7.06,15.11,27.12,15.1,79.64,15.09,-5.34,15.08,-90.33,15.07,47.18,15.06,99.71,15.05,14.72,15.01,34.78,14.99,2.32,14.96,107.37,14.95,22.38,14.94,74.91,14.93,-10.08,14.89,9.99,14.86,30.05,14.84,-2.41,14.83,-87.4,14.81,102.63,14.8,17.65,14.78,-14.81,14.76,37.71,14.74,5.25,14.7,25.31,14.69,77.83,14.68,-7.15,14.67,-92.13,14.67,45.37,14.65,97.9,14.64,12.91,14.61,32.97,14.59,0.51,14.58,-84.47,14.56,105.56,14.55,20.58,14.53,-11.89,14.51,40.64,14.49,8.18,14.45,28.24,14.43,-4.22,14.42,-89.21,14.42,48.3,14.4,100.82,14.39,15.84,14.37,-16.62,14.37,120.89,14.36,35.9,14.33,3.44,14.31,108.49,14.3,23.5,14.28,76.03,14.28,-8.96,14.26,43.56,14.24,11.1,14.2,31.17,14.18,-1.3,14.17,-86.28,14.15,103.75,14.14,18.77,14.12,-13.69,14.11,38.83,14.08,6.37,14.05,26.43,14.03,78.95,14.03,-6.03,14.02,-91.02,14.01,46.49,14,99.01,13.99,14.03,13.95,34.09,13.93,1.63,13.9,106.68,13.89,21.69,13.87,-10.77,13.86,41.76,13.83,9.29,13.8,29.36,13.78,-3.1,13.77,-88.09,13.75,101.94,13.74,16.96,13.72,-15.5,13.7,37.02,13.68,4.56,13.64,24.62,13.63,77.14,13.62,-7.84,13.61,44.68,13.59,12.22,13.55,32.28,13.53,-0.18,13.52,-85.16,13.5,104.87,13.49,19.88,13.47,-12.58,13.45,39.95,13.43,7.49,13.39,27.55,13.38,80.07,13.37,-4.91,13.34,15.15,13.3,35.21,13.28,2.75,13.25,107.8,13.24,22.81,13.23,75.33,13.22,-9.65,13.18,10.41,13.15,30.47,13.12,-1.99,13.11,-86.97,13.1,103.06,13.09,18.08,13.06,-14.39,13.05,38.14,13.03,5.68,12.99,25.74,12.98,78.26,12.97,-6.72,12.93,13.34,12.9,33.4,12.87,0.94,12.87,-84.04,12.85,105.99,12.84,21,12.82,-11.46,12.8,41.06,12.78,8.6,12.74,28.67,12.72,-3.8,12.69,101.25,12.68,16.27,12.66,-16.19,12.66,121.31,12.65,36.33,12.63,3.87,12.6,108.91,12.59,23.93,12.58,76.45,12.57,-8.53,12.53,11.53,12.5,31.59,12.47,-0.87,12.46,-85.85,12.45,104.18,12.44,19.19,12.41,-13.27,12.4,39.26,12.38,6.79,12.34,26.86,12.33,79.38,12.32,-5.6,12.29,99.44,12.28,14.46,12.25,34.52,12.22,2.06,12.2,107.1,12.19,22.12,12.17,-10.34,12.15,42.18,12.13,9.72,12.09,29.78,12.07,-2.68,12.03,17.38,12.01,-15.08,12,37.45,11.98,4.99,11.94,25.05,11.93,77.57,11.92,-7.41,11.88,12.65,11.87,-72.34,11.85,32.71,11.82,0.25,11.81,-84.74,11.8,105.3,11.79,20.31,11.76,-12.15,11.76,125.36,11.75,40.37,11.73,7.91,11.69,27.97,11.67,-4.49,11.63,15.58,11.6,35.64,11.58,3.18,11.55,108.22,11.54,23.24,11.53,75.76,11.52,-9.22,11.48,10.84,11.45,30.9,11.42,-1.56,11.41,50.96,11.4,103.49,11.39,18.5,11.36,-13.96,11.35,38.56,11.33,6.1,11.29,26.17,11.28,78.69,11.27,-6.3,11.24,98.75,11.23,13.77,11.2,33.83,11.18,1.37,11.15,106.41,11.14,21.43,11.12,-11.03,11.1,41.49,11.08,9.03,11.05,29.09,11.02,-3.37,11.01,49.15,10.99,16.69,10.95,36.76,10.93,4.29,10.89,24.36,10.88,76.88,10.87,-8.1,10.83,11.96,10.83,-73.03,10.8,32.02,10.78,-0.44,10.77,-85.43,10.75,104.6,10.74,19.62,10.72,-12.84,10.7,39.68,10.68,7.22,10.65,27.28,10.63,79.81,10.62,-5.18,10.61,47.35,10.59,14.88,10.58,-70.1,10.55,34.95,10.53,2.49,10.49,22.55,10.47,-9.91,10.46,42.61,10.44,10.15,10.43,-74.84,10.4,30.21,10.38,-2.25,10.36,50.27,10.34,17.81,10.33,-67.17,10.31,122.86,10.31,37.87,10.28,5.41,10.25,25.47,10.23,78,10.22,-6.99,10.21,45.54,10.19,13.08,10.18,-71.91,10.15,33.14,10.13,0.68,10.12,-84.31,10.1,105.72,10.09,20.74,10.09,-64.25,10.07,-11.72,10.06,40.8,10.04,8.34,10,28.4,9.98,-4.06,9.96,48.46,9.94,16,9.93,-68.98,9.91,36.06,9.88,3.6,9.85,23.67,9.83,-8.8,9.81,43.73,9.79,11.27,9.78,-73.72,9.75,31.33,9.73,-1.13,9.7,18.93,9.69,-66.06,9.67,-13.53,9.66,38.99,9.64,6.53,9.6,26.59,9.58,-5.87,9.57,46.65,9.55,99.18,9.54,14.19,9.54,-70.79,9.51,34.26,9.49,1.79,9.48,-83.19,9.45,21.86,9.44,-63.13,9.43,-10.6,9.41,41.92,9.39,9.46,9.38,-75.53,9.36,29.52,9.33,-2.94,9.32,49.58,9.3,17.12,9.29,-67.86,9.26,37.18,9.24,4.72,9.21,24.78,9.19,77.31,9.18,-7.68,9.17,44.85,9.15,12.38,9.14,-72.6,9.11,32.45,9.09,-0.01,9.06,105.03,9.05,20.05,9.04,-64.94,9.03,-12.41,9.02,40.11,9,7.65,8.96,27.71,8.95,80.23,8.94,-4.75,8.92,47.77,8.9,15.31,8.89,-69.67,8.87,35.37,8.84,2.91,8.83,-82.07,8.81,22.97,8.8,-62.01,8.79,-9.49,8.77,43.04,8.75,10.58,8.74,-74.41,8.71,30.64,8.69,-1.82,8.66,18.24,8.65,-66.75,8.62,38.3,8.6,5.84,8.56,25.9,8.54,-6.56,8.53,45.96,8.51,98.49,8.5,13.5,8.5,-71.48,8.47,33.56,8.45,1.1,8.41,21.17,8.4,-63.82,8.39,-11.3,8.38,126.21,8.38,41.23,8.35,8.77,8.34,-76.22,8.32,28.83,8.3,81.35,8.3,-3.63,8.28,48.89,8.26,16.43,8.25,-68.56,8.22,36.49,8.2,4.03,8.19,-80.95,8.17,24.09,8.16,-60.89,8.14,-8.37,8.13,44.15,8.11,11.69,8.1,-73.29,8.07,31.76,8.05,-0.71,8.01,19.36,8.01,-65.63,7.99,124.4,7.98,39.42,7.96,6.96,7.95,-78.03,7.92,27.02,7.9,-5.44,7.89,47.08,7.87,99.6,7.86,14.62,7.85,-70.36,7.83,34.68,7.81,2.22,7.77,22.28,7.76,-62.7,7.75,-10.18,7.73,42.35,7.71,9.88,7.7,-75.1,7.68,29.95,7.65,-2.51,7.62,17.55,7.61,-67.44,7.59,122.59,7.58,37.61,7.56,5.15,7.53,25.21,7.52,-59.77,7.5,-7.25,7.49,45.27,7.47,12.81,7.46,-72.17,7.43,32.87,7.41,0.41,7.37,20.47,7.37,-64.51,7.35,-11.99,7.35,125.52,7.34,40.54,7.32,8.08,7.31,-76.91,7.28,28.14,7.27,80.66,7.26,-4.32,7.25,48.2,7.22,15.74,7.21,-69.25,7.19,35.8,7.17,3.34,7.13,23.4,7.12,-61.58,7.11,-9.06,7.09,43.46,7.07,11,7.06,-73.98,7.04,31.06,7.01,-1.4,6.98,18.67,6.97,-66.32,6.94,38.73,6.92,6.27,6.89,26.33,6.88,-58.66,6.86,-6.13,6.85,46.39,6.83,13.93,6.82,-71.06,6.79,33.99,6.77,1.53,6.73,21.59,6.73,-63.39,6.71,-10.87,6.7,41.65,6.68,9.19,6.67,-75.79,6.64,29.26,6.62,-3.21,6.61,49.32,6.58,16.86,6.58,-68.13,6.55,36.92,6.53,4.46,6.49,24.52,6.48,-60.46,6.47,-7.94,6.46,44.58,6.43,12.12,6.42,-72.86,6.41,117.17,6.4,32.18,6.38,-0.28,6.34,19.78,6.33,-65.2,6.31,124.83,6.3,39.85,6.28,7.38,6.25,27.45,6.24,-57.54,6.22,-5.01,6.21,47.51,6.19,15.05,6.18,-69.94,6.15,35.11,6.1,22.71,6.09,-62.27,6.07,-9.75,6.06,42.77,6.04,10.31,6.03,-74.67,6,30.37,5.98,-2.09,5.95,17.97,5.94,-67.01,5.91,38.04,5.89,5.58,5.85,25.64,5.84,-59.35,5.83,-6.82,5.82,45.7,5.79,13.24,5.79,-71.75,5.76,33.3,5.7,20.9,5.69,-64.08,5.67,40.96,5.64,8.5,5.64,-76.48,5.61,28.56,5.6,-56.42,5.59,-3.9,5.57,48.63,5.56,101.15,5.55,16.17,5.54,-68.82,5.52,36.23,5.46,23.83,5.45,-61.16,5.44,-8.63,5.42,43.89,5.4,11.43,5.39,-73.56,5.37,116.48,5.37,31.49,5.36,-53.49,5.34,-0.97,5.31,19.09,5.3,-65.89,5.27,39.15,5.25,6.69,5.21,26.76,5.21,-58.23,5.19,-5.71,5.18,46.82,5.16,14.36,5.15,-70.63,5.12,34.42,5.06,22.02,5.06,-62.96,5.03,42.08,5.01,9.62,5,-75.36,4.97,29.68,4.96,-55.3,4.92,102.27,4.91,17.28,4.9,-67.7,4.88,37.35,4.82,24.95,4.81,-60.04,4.8,-7.51,4.79,45.01,4.77,97.53,4.76,12.55,4.75,-72.44,4.74,117.59,4.73,32.61,4.72,-52.37,4.67,20.21,4.66,-64.77,4.64,40.27,4.61,7.81,4.6,-77.17,4.58,27.87,4.57,-57.11,4.54,47.94,4.52,15.47,4.51,-69.51,4.48,35.54,4.43,23.14,4.42,-61.85,4.39,43.2,4.37,10.74,4.36,-74.25,4.34,115.79,4.33,30.8,4.33,-54.18,4.29,103.39,4.28,18.4,4.27,-66.58,4.24,38.46,4.18,26.06,4.18,-58.92,4.15,46.13,4.13,13.67,4.12,-71.32,4.09,33.73,4.03,21.33,4.03,-63.66,4,41.39,3.98,8.93,3.97,-76.05,3.95,113.98,3.94,28.99,3.93,-55.99,3.89,101.58,3.88,16.59,3.87,-68.39,3.85,36.65,3.79,24.26,3.78,-60.73,3.76,44.32,3.74,96.84,3.73,11.86,3.72,-73.13,3.71,116.9,3.7,31.92,3.69,-53.07,3.64,19.52,3.63,-65.46,3.61,39.58,3.55,27.18,3.54,-57.8,3.49,14.78,3.48,-70.2,3.46,34.85,3.4,22.45,3.39,-62.54,3.36,42.51,3.34,10.05,3.33,-74.94,3.31,115.09,3.31,30.11,3.3,-54.87,3.26,102.7,3.25,17.71,3.24,-67.27,3.21,37.77,3.16,25.37,3.15,-59.61,3.12,45.44,3.11,97.96,3.1,12.97,3.09,-72.01,3.06,33.04,3.05,-51.95,3.01,20.64,3,-64.35,2.97,40.7,2.94,-76.75,2.92,113.29,2.91,28.3,2.9,-56.68,2.86,15.9,2.85,-69.08,2.82,35.96,2.76,23.56,2.75,-61.42,2.73,43.63,2.71,11.17,2.7,-73.82,2.68,116.21,2.67,31.23,2.66,-53.76,2.61,18.83,2.6,-66.16,2.58,38.89,2.53,111.48,2.52,26.49,2.51,-58.49,2.47,99.08,2.46,14.09,2.45,-70.89,2.43,34.15,2.42,-50.83,2.37,21.76,2.36,-63.23,2.33,41.82,2.3,-75.63,2.29,114.4,2.28,29.42,2.27,-55.57,2.22,17.02,2.21,-67.96,2.18,37.08,2.13,24.68,2.12,-60.3,2.09,44.74,2.07,12.28,2.06,-72.7,2.04,117.33,2.03,32.35,2.03,-52.64,1.98,19.95,1.97,-65.04,1.94,40.01,1.91,-77.44,1.89,112.59,1.88,27.61,1.88,-57.37,1.84,100.2,1.83,15.21,1.82,-69.77,1.79,35.27,1.73,22.87,1.73,-62.11,1.71,127.92,1.7,42.94,1.68,10.47,1.67,-74.51,1.65,115.52,1.64,30.54,1.63,-54.45,1.59,103.12,1.58,18.14,1.58,-66.85,1.55,38.2,1.5,110.79,1.49,25.8,1.48,-59.18,1.43,13.4,1.43,-71.58,1.4,33.46,1.39,-51.52,1.34,21.06,1.33,-63.92,1.31,41.13,1.28,-76.32,1.26,113.71,1.25,28.73,1.24,-56.26,1.2,101.31,1.19,16.33,1.18,-68.66,1.16,36.39,1.1,23.99,1.09,-60.99,1.06,44.05,1.04,11.59,1.03,-73.39,1.02,116.64,1.01,31.65,1,-53.33,0.95,19.26,0.94,-65.73,0.92,124.3,0.91,39.32,0.88,-78.13,0.87,111.9,0.86,26.92,0.85,-58.07,0.81,99.5,0.8,14.52,0.79,-70.46,0.76,34.58,0.76,-50.4,0.71,22.18,0.7,-62.8,0.67,42.24,0.65,9.78,0.64,-75.2,0.62,114.83,0.61,29.85,0.61,-55.14,0.57,102.43,0.56,17.45,0.55,-67.54,0.53,122.49,0.52,37.51,0.49,-79.94,0.47,110.09,0.47,25.11,0.46,-59.87,0.41,12.71,0.4,-72.27,0.37,32.77,0.36,-52.21,0.32,20.37,0.31,-64.61,0.28,40.44,0.25,-77.01,0.23,113.02,0.22,28.04,0.21,-56.95,0.17,100.62,0.17,15.64,0.16,-69.35,0.13,35.7,0.07,23.3,0.06,-61.68,0.02,10.9,0.01,-74.08,-0.01,115.95,-0.02,30.96,-0.03,-54.02,-0.07,103.55,-0.08,18.56,-0.09,-66.42,-0.11,38.63,-0.14,-78.82,-0.16,111.21,-0.17,26.23,-0.18,-58.76,-0.23,13.83,-0.24,-71.16,-0.26,33.89,-0.27,-51.09,-0.32,21.49,-0.33,-63.49,-0.35,41.55,-0.38,9.09,-0.39,-75.89,-0.4,114.14,-0.41,29.15,-0.42,-55.83,-0.46,101.74,-0.47,16.76,-0.48,-68.23,-0.5,36.82,-0.55,109.4,-0.56,24.42,-0.57,-60.57,-0.62,12.02,-0.63,-72.96,-0.65,117.07,-0.65,32.08,-0.66,-52.9,-0.71,19.68,-0.72,-65.3,-0.75,39.74,-0.78,-77.7,-0.8,112.33,-0.8,27.35,-0.81,-57.64,-0.83,132.39,-0.86,14.95,-0.87,-70.04,-0.89,119.99,-0.9,35.01,-0.91,-49.98,-0.95,22.61,-0.96,-62.37,-1.01,10.21,-1.02,-74.77,-1.04,115.26,-1.05,30.27,-1.06,-54.71,-1.1,102.86,-1.1,17.87,-1.11,-67.11,-1.14,37.94,-1.15,-47.05,-1.17,-79.51,-1.19,110.52,-1.2,25.54,-1.21,-59.45,-1.25,13.14,-1.26,-71.85,-1.29,33.2,-1.3,-51.78,-1.35,20.8,-1.36,-64.18,-1.38,40.86,-1.41,-76.58,-1.43,113.45,-1.44,28.46,-1.45,-56.52,-1.47,133.51,-1.49,101.05,-1.5,16.06,-1.51,-68.92,-1.52,121.11,-1.53,36.13,-1.54,-48.86,-1.59,23.73,-1.6,-61.26,-1.65,11.33,-1.66,-73.66,-1.67,116.38,-1.68,31.39,-1.69,-53.59,-1.73,103.98,-1.74,18.99,-1.75,-65.99,-1.77,39.05,-1.78,-45.93,-1.81,-78.39,-1.82,111.64,-1.83,26.65,-1.84,-58.33,-1.89,14.26,-1.9,-70.73,-1.92,119.3,-1.92,34.32,-1.93,-50.67,-1.98,21.92,-1.99,-63.07,-2.04,9.52,-2.05,-75.46,-2.07,114.57,-2.07,29.58,-2.08,-55.4,-2.12,102.17,-2.13,17.18,-2.14,-67.8,-2.17,37.24,-2.18,-47.74,-2.2,-80.2,-2.22,24.85,-2.23,-60.14,-2.28,12.45,-2.29,-72.54,-2.32,32.51,-2.33,-52.48,-2.34,137.56,-2.37,105.09,-2.37,20.11,-2.38,-64.87,-2.41,40.17,-2.42,-44.81,-2.44,-77.27,-2.46,112.76,-2.47,27.77,-2.48,-57.21,-2.52,15.37,-2.53,-69.61,-2.55,120.42,-2.56,35.44,-2.57,-49.55,-2.59,140.48,-2.62,23.04,-2.63,-61.95,-2.67,10.64,-2.68,-74.35,-2.7,115.68,-2.71,30.7,-2.72,-54.28,-2.76,103.29,-2.77,18.3,-2.78,-66.68,-2.8,38.36,-2.81,-46.62,-2.83,-79.08,-2.85,110.95,-2.86,25.96,-2.87,-59.02,-2.92,13.56,-2.93,-71.42,-2.95,33.63,-2.96,-51.36,-2.98,138.67,-3.01,21.23,-3.02,-63.76,-3.05,-43.69,-3.08,-76.16,-3.09,113.88,-3.1,28.89,-3.11,-56.09,-3.13,133.94,-3.16,16.49,-3.17,-68.49,-3.19,121.54,-3.19,36.55,-3.2,-48.43,-3.22,141.6,-3.25,24.15,-3.26,-60.83,-3.28,129.2,-3.3,-40.77,-3.31,11.76,-3.32,-73.23,-3.35,31.82,-3.35,-53.17,-3.37,136.86,-3.39,104.4,-3.4,19.42,-3.41,-65.57,-3.44,39.48,-3.45,-45.5,-3.47,-77.96,-3.5,27.08,-3.5,-57.9,-3.55,14.68,-3.56,152.19,-3.56,-70.3,-3.58,119.73,-3.59,34.74,-3.6,-50.24,-3.61,139.79,-3.65,22.35,-3.65,-62.64,-3.69,-42.58,-3.71,-75.04,-3.73,114.99,-3.74,30.01,-3.75,-54.98,-3.76,135.06,-3.79,102.59,-3.8,17.61,-3.8,-67.37,-3.83,37.67,-3.84,-47.31,-3.86,142.72,-3.86,-79.77,-3.89,25.27,-3.9,-59.71,-3.93,-39.65,-3.95,12.87,-3.95,-72.11,-3.98,32.94,-3.99,-52.05,-4.01,137.98,-4.03,105.52,-4.04,20.54,-4.05,-64.45,-4.08,-44.39,-4.1,-76.85,-4.13,28.2,-4.14,-56.78,-4.19,15.8,-4.2,-69.18,-4.22,35.86,-4.23,-49.12,-4.25,140.91,-4.28,23.46,-4.29,-61.52,-4.33,-41.46,-4.35,-73.92,-4.37,31.13,-4.38,-53.86,-4.4,136.17,-4.42,103.71,-4.43,18.73,-4.44,-66.26,-4.47,38.79,-4.48,-46.19,-4.49,143.84,-4.5,-78.66,-4.52,26.39,-4.53,-58.59,-4.57,-38.53,-4.58,13.99,-4.59,-70.99,-4.62,34.05,-4.63,-50.93,-4.64,139.1,-4.67,21.65,-4.68,-63.33,-4.72,-43.27,-4.74,-75.73,-4.77,29.32,-4.78,-55.67,-4.83,16.92,-4.83,-68.07,-4.86,36.98,-4.87,-48,-4.89,142.03,-4.89,-80.46,-4.92,24.58,-4.93,-60.4,-4.96,-40.34,-4.98,12.18,-4.98,-72.8,-5.01,32.24,-5.02,-52.74,-5.04,137.29,-5.06,104.83,-5.07,19.85,-5.08,-65.14,-5.11,-45.08,-5.13,144.95,-5.14,-77.54,-5.16,27.51,-5.17,-57.48,-5.21,-37.41,-5.22,15.11,-5.23,-69.87,-5.25,120.16,-5.25,35.17,-5.26,-49.81,-5.28,140.22,-5.31,22.77,-5.32,-62.21,-5.36,-42.15,-5.38,-74.61,-5.41,30.44,-5.41,-54.55,-5.46,18.04,-5.47,-66.95,-5.5,38.1,-5.51,-46.89,-5.52,143.15,-5.53,-79.35,-5.56,25.7,-5.56,-59.28,-5.6,-39.22,-5.61,13.3,-5.62,150.81,-5.62,-71.68,-5.65,33.36,-5.66,-51.62,-5.68,138.41,-5.71,20.96,-5.72,-64.02,-5.75,-43.96,-5.77,146.07,-5.77,-76.42,-5.8,28.63,-5.81,-56.36,-5.84,-36.3,-5.86,16.23,-5.87,-68.76,-5.89,36.29,-5.9,-48.69,-5.92,141.34,-5.95,23.89,-5.96,-61.09,-5.99,-41.03,-6.01,149,-6.02,-73.49,-6.04,31.55,-6.05,-53.43,-6.1,19.15,-6.11,-65.83,-6.14,-45.77,-6.16,144.26,-6.17,-78.23,-6.19,26.82,-6.2,-58.17,-6.24,-38.1,-6.25,14.42,-6.26,-70.57,-6.29,34.48,-6.3,-50.5,-6.31,139.53,-6.34,107.07,-6.34,22.08,-6.35,-62.9,-6.39,-42.84,-6.41,147.19,-6.41,-75.3,-6.44,29.74,-6.45,-55.24,-6.48,-35.18,-6.5,17.35,-6.5,-67.64,-6.53,37.41,-6.54,-47.58,-6.56,142.45,-6.56,-80.04,-6.59,25.01,-6.6,-59.98,-6.63,-39.91,-6.65,12.61,-6.65,-72.37,-6.68,32.67,-6.69,-52.31,-6.74,20.27,-6.75,-64.71,-6.78,-44.65,-6.8,145.38,-6.81,-77.11,-6.83,27.94,-6.84,-57.05,-6.88,-36.99,-6.89,15.54,-6.9,-69.45,-6.93,35.6,-6.93,-49.39,-6.95,140.65,-6.97,108.18,-6.98,23.2,-6.99,-61.78,-7.03,-41.72,-7.05,-74.18,-7.08,30.86,-7.09,-54.12,-7.13,18.46,-7.14,-66.52,-7.17,38.53,-7.18,-46.46,-7.2,143.57,-7.2,-78.92,-7.22,111.11,-7.23,26.13,-7.24,-58.86,-7.27,-38.8,-7.29,13.73,-7.29,-71.26,-7.32,33.79,-7.33,-51.19,-7.35,138.84,-7.38,21.39,-7.39,-63.59,-7.42,-43.53,-7.44,146.5,-7.45,-75.99,-7.47,29.05,-7.48,-55.93,-7.52,-35.87,-7.53,16.65,-7.54,-68.33,-7.57,36.72,-7.57,-48.27,-7.59,141.76,-7.61,109.3,-7.62,24.32,-7.63,-60.67,-7.67,-40.6,-7.69,-73.07,-7.72,31.98,-7.73,-53,-7.77,19.58,-7.78,-65.4,-7.82,-45.34,-7.84,-77.8,-7.86,112.23,-7.87,27.24,-7.88,-57.74,-7.91,-37.68,-7.93,14.85,-7.93,-70.14,-7.96,34.91,-7.97,-50.08,-7.99,139.95,-8.02,22.51,-8.03,-62.48,-8.06,-42.41,-8.08,147.62,-8.09,-74.87,-8.11,30.17,-8.12,-54.81,-8.17,17.77,-8.18,-67.21,-8.2,122.82,-8.21,37.83,-8.22,-47.15,-8.23,142.88,-8.26,25.44,-8.27,-59.55,-8.31,-39.49,-8.33,-71.95,-8.35,118.08,-8.36,33.1,-8.37,-51.89,-8.38,138.15,-8.42,20.7,-8.42,-64.28,-8.46,-44.22,-8.48,-76.68,-8.51,28.36,-8.52,-56.62,-8.55,-36.56,-8.57,15.96,-8.58,-69.02,-8.59,121.01,-8.6,36.03,-8.61,-48.96,-8.63,141.07,-8.66,23.63,-8.67,-61.36,-8.71,-41.3,-8.73,-73.76,-8.75,31.29,-8.76,-53.69,-8.81,18.89,-8.82,-66.09,-8.85,38.95,-8.86,-46.03,-8.88,-78.49,-8.91,26.55,-8.91,-58.43,-8.95,-38.37,-8.96,14.15,-8.97,-70.83,-9,34.22,-9.01,-50.77,-9.06,21.82,-9.07,-63.17,-9.1,-43.1,-9.12,146.93,-9.12,-75.57,-9.15,29.48,-9.16,-55.5,-9.2,-35.44,-9.21,17.08,-9.22,-67.9,-9.25,37.14,-9.25,-47.84,-9.3,24.74,-9.31,-60.24,-9.35,-40.18,-9.37,-72.64,-9.4,32.41,-9.41,-52.58,-9.46,20.01,-9.46,-64.98,-9.5,-44.91,-9.52,-77.37,-9.55,27.67,-9.56,-57.31,-9.59,-37.25,-9.61,15.27,-9.62,-69.71,-9.63,120.32,-9.64,35.33,-9.65,-49.65,-9.7,22.94,-9.71,160.44,-9.71,-62.05,-9.75,-41.99,-9.76,148.04,-9.77,-74.45,-9.79,30.6,-9.8,-54.39,-9.85,18.2,-9.86,-66.78,-9.89,38.26,-9.9,-46.72,-9.95,25.86,-9.96,-59.12,-9.99,-39.06,-10.01,13.46,-10.01,-71.52,-10.04,33.53,-10.05,-51.46,-10.1,21.13,-10.11,-63.86,-10.14,-43.8,-10.17,-76.26,-10.19,28.79,-10.2,-56.19,-10.25,16.39,-10.26,-68.59,-10.29,36.45,-10.3,-48.53,-10.35,24.05,-10.35,161.56,-10.35,-60.93,-10.39,-40.87,-10.41,-73.33,-10.44,31.72,-10.45,-53.27,-10.5,19.32,-10.51,-65.67,-10.53,39.38,-10.54,-45.6,-10.59,26.98,-10.6,-58,-10.64,-37.94,-10.65,14.58,-10.66,-70.4,-10.69,34.64,-10.7,-50.34,-10.74,22.24,-10.75,-62.74,-10.79,-42.68,-10.81,-75.14,-10.84,29.91,-10.85,-55.08,-10.9,17.51,-10.91,-67.48,-10.93,37.57,-10.94,-47.41,-10.96,142.62,-10.99,25.17,-11,-59.81,-11.04,-39.75,-11.06,-72.21,-11.09,32.84,-11.09,-52.15,-11.14,20.44,-11.15,-64.55,-11.19,-44.49,-11.21,-76.95,-11.24,28.1,-11.25,-56.89,-11.3,15.7,-11.31,-69.28,-11.33,35.76,-11.34,-49.22,-11.39,23.36,-11.4,-61.62,-11.44,-41.56,-11.46,-74.02,-11.49,31.03,-11.49,-53.96,-11.54,18.63,-11.55,-66.36,-11.58,38.69,-11.59,-46.3,-11.64,26.29,-11.65,-58.69,-11.68,-38.63,-11.7,13.89,-11.71,-71.09,-11.73,33.95,-11.74,-51.03,-11.79,21.55,-11.8,-63.43,-11.84,-43.37,-11.86,-75.83,-11.89,29.22,-11.9,-55.77,-11.94,16.82,-11.95,-68.17,-11.98,36.88,-11.99,-48.1,-12.01,141.93,-12.04,24.48,-12.05,-60.5,-12.08,-40.44,-12.11,-72.9,-12.13,32.14,-12.14,-52.84,-12.19,19.74,-12.2,-65.24,-12.23,39.81,-12.24,-45.18,-12.29,27.41,-12.3,-57.58,-12.31,132.45,-12.35,15.01,-12.36,-69.98,-12.38,35.07,-12.39,-49.91,-12.44,22.67,-12.45,-62.31,-12.49,-42.25,-12.51,-74.71,-12.54,30.34,-12.54,-54.65,-12.56,135.38,-12.59,17.94,-12.6,-67.05,-12.63,38,-12.64,-46.99,-12.66,143.04,-12.69,25.6,-12.7,-59.39,-12.72,130.65,-12.73,-39.32,-12.75,13.2,-12.76,-71.78,-12.78,33.26,-12.79,-51.72,-12.84,20.86,-12.85,-64.12,-12.89,-44.06,-12.91,-76.52,-12.94,28.53,-12.95,-56.46,-12.96,133.57,-13,16.13,-13.01,-68.86,-13.03,36.19,-13.04,-48.8,-13.09,23.79,-13.1,-61.19,-13.14,-41.13,-13.16,-73.59,-13.19,31.45,-13.2,-53.53,-13.25,19.05,-13.25,-65.93,-13.28,39.12,-13.29,-45.87,-13.34,26.72,-13.35,-58.27,-13.37,131.76,-13.4,14.32,-13.41,-70.67,-13.44,34.38,-13.44,-50.6,-13.49,21.98,-13.5,-63,-13.54,-42.94,-13.56,-75.4,-13.59,29.64,-13.6,-55.34,-13.62,134.69,-13.63,49.71,-13.65,17.24,-13.66,-67.74,-13.69,37.31,-13.69,-47.68,-13.71,142.35,-13.74,24.91,-13.75,-60.08,-13.77,129.95,-13.79,-40.01,-13.8,12.51,-13.81,-72.48,-13.84,32.57,-13.85,-52.41,-13.9,20.17,-13.91,-64.81,-13.93,40.23,-13.94,-44.75,-13.99,27.84,-14,-57.15,-14.02,132.88,-14.05,15.44,-14.06,-69.55,-14.09,35.5,-14.1,-49.49,-14.15,23.1,-14.16,-61.89,-14.19,-41.82,-14.22,-74.28,-14.24,30.76,-14.25,-54.22,-14.3,18.36,-14.31,-66.62,-14.34,38.43,-14.35,-46.56,-14.37,143.47,-14.4,26.03,-14.41,-58.96,-14.43,131.07,-14.46,13.63,-14.47,-71.36,-14.49,33.69,-14.5,-51.3,-14.55,21.29,-14.56,-63.69,-14.58,126.34,-14.6,-43.63,-14.65,28.95,-14.66,-56.03,-14.68,134,-14.69,49.02,-14.71,16.55,-14.72,-68.43,-14.74,36.62,-14.75,-48.37,-14.77,141.66,-14.8,24.22,-14.81,-60.77,-14.85,-40.71,-14.87,-73.17,-14.9,31.88,-14.91,-53.1,-14.96,19.48,-14.97,-65.5,-15,39.54,-15,-45.44,-15.02,144.59,-15.05,27.14,-15.06,-57.84,-15.08,132.19,-15.09,47.21,-15.11,14.75,-15.12,-70.24,-15.15,34.81,-15.16,-50.18,-15.21,22.41,-15.22,-62.58,-15.24,127.45,-15.26,-42.51,-15.28,-74.98,-15.31,30.07,-15.31,-54.91,-15.33,135.12,-15.34,50.13,-15.37,17.67,-15.37,-67.31,-15.4,37.73,-15.41,-47.25,-15.43,142.78,-15.46,25.34,-15.47,-59.65,-15.49,130.38,-15.51,-39.59,-15.52,12.94,-15.53,-72.05,-15.56,33,-15.57,-51.99,-15.62,20.6,-15.63,-64.39,-15.64,125.65,-15.66,-44.32,-15.71,28.26,-15.72,-56.72,-15.74,133.31,-15.75,48.32,-15.77,15.86,-15.78,-69.12,-15.81,35.93,-15.82,-49.06,-15.87,23.53,-15.88,-61.46,-15.9,128.57,-15.91,-41.4,-15.94,-73.86,-15.96,31.19,-15.97,-53.8,-15.99,136.24,-16.02,18.79,-16.03,-66.19,-16.06,38.85,-16.07,-46.13,-16.09,143.9,-16.12,26.45,-16.13,-58.53,-16.15,131.5,-16.16,46.52,-16.18,14.05,-16.19,-70.93,-16.22,34.12,-16.23,-50.87,-16.28,21.72,-16.29,-63.27,-16.3,126.76,-16.32,-43.21,-16.37,29.38,-16.38,-55.6,-16.4,134.43,-16.41,49.44,-16.43,16.98,-16.44,-68,-16.47,37.04,-16.48,-47.94,-16.5,142.09,-16.53,24.64,-16.54,-60.34,-16.56,129.69,-16.57,44.71,-16.58,-40.28,-16.59,12.25,-16.6,-72.74,-16.63,32.31,-16.64,-52.68,-16.65,137.35,-16.69,19.91,-16.7,-65.08,-16.71,124.95,-16.73,-45.01,-16.75,145.02,-16.78,27.57,-16.79,-57.41,-16.81,132.62,-16.82,47.63,-16.84,15.17,-16.85,-69.81,-16.88,35.23,-16.89,-49.75,-16.94,22.84,-16.95,-62.15,-16.97,127.88,-16.99,-42.09,-17.04,30.5,-17.05,-54.49,-17.06,135.54,-17.1,18.1,-17.11,-66.89,-17.12,123.15,-17.13,38.16,-17.14,-46.82,-17.16,143.21,-17.19,25.76,-17.2,-59.22,-17.22,130.81,-17.23,45.82,-17.25,13.36,-17.26,-71.62,-17.29,33.43,-17.3,-51.56,-17.32,138.47,-17.35,21.03,-17.36,-63.96,-17.38,126.07,-17.4,-43.9,-17.45,28.69,-17.46,-56.3,-17.47,133.74,-17.48,48.75,-17.51,16.29,-17.52,-68.69,-17.54,36.35,-17.55,-48.63,-17.57,141.4,-17.6,23.95,-17.61,-61.03,-17.63,129,-17.64,44.02,-17.65,-40.97,-17.7,31.62,-17.71,-53.37,-17.73,136.66,-17.76,19.22,-17.77,-65.77,-17.79,124.26,-17.81,-45.71,-17.83,144.33,-17.86,26.88,-17.87,-58.1,-17.89,131.93,-17.9,46.94,-17.92,14.48,-17.93,-70.5,-17.96,34.54,-17.96,-50.44,-17.98,139.59,-18.02,22.14,-18.03,-62.84,-18.04,127.19,-18.06,-42.78,-18.11,29.81,-18.12,-55.18,-18.14,134.85,-18.17,17.41,-18.18,-67.58,-18.2,122.45,-18.22,-47.51,-18.24,142.52,-18.27,25.07,-18.28,-59.91,-18.3,130.12,-18.31,45.13,-18.32,-39.85,-18.33,12.67,-18.37,32.73,-18.38,-52.25,-18.4,137.78,-18.43,20.34,-18.44,-64.65,-18.46,125.38,-18.48,-44.59,-18.49,145.44,-18.53,28,-18.54,-56.99,-18.55,133.04,-18.56,48.06,-18.59,15.6,-18.6,-69.39,-18.62,35.66,-18.63,-49.32,-18.65,140.71,-18.68,23.26,-18.69,-61.72,-18.71,128.31,-18.73,-41.66,-18.78,30.93,-18.79,-54.06,-18.81,135.97,-18.84,18.53,-18.85,-66.46,-18.87,123.57,-18.89,-46.4,-18.91,143.63,-18.94,26.19,-18.95,-58.8,-18.97,131.24,-18.98,46.25,-19,13.79,-19.04,33.85,-19.05,-51.13,-19.07,138.9,-19.1,21.45,-19.11,-63.53,-19.13,126.5,-19.15,-43.47,-19.16,146.56,-19.2,29.12,-19.21,-55.87,-19.23,134.16,-19.26,16.72,-19.27,-68.27,-19.29,121.76,-19.3,-48.21,-19.32,141.83,-19.36,24.38,-19.37,-60.6,-19.38,129.43,-19.4,-40.54,-19.45,32.04,-19.46,-52.94,-19.48,137.09,-19.51,19.64,-19.52,-65.34,-19.54,124.69,-19.56,-45.28,-19.58,144.75,-19.61,27.31,-19.62,-57.68,-19.64,132.35,-19.65,47.37,-19.67,14.91,-19.68,-70.08,-19.72,-50.01,-19.74,140.02,-19.77,22.57,-19.78,-62.41,-19.8,127.62,-19.82,-42.35,-19.84,147.68,-19.87,30.23,-19.88,-54.75,-19.9,135.28,-19.93,17.84,-19.94,-67.15,-19.96,122.88,-19.98,-47.09,-20,142.94,-20.03,25.5,-20.04,-59.49,-20.06,130.54,-20.07,45.56,-20.09,13.1,-20.13,33.16,-20.14,-51.82,-20.16,138.21,-20.19,20.76,-20.2,-64.22,-20.22,125.81,-20.24,-44.16,-20.26,145.87,-20.29,28.43,-20.3,-56.56,-20.32,133.47,-20.33,48.49,-20.35,16.03,-20.36,-68.96,-20.38,121.07,-20.4,-48.9,-20.42,141.13,-20.45,23.69,-20.46,-61.3,-20.48,128.74,-20.5,-41.23,-20.55,31.35,-20.56,-53.63,-20.58,136.4,-20.61,18.95,-20.62,-66.03,-20.64,124,-20.66,-45.97,-20.67,144.06,-20.71,26.62,-20.72,-58.37,-20.74,131.66,-20.74,46.68,-20.77,14.22,-20.8,119.26,-20.81,34.28,-20.82,-50.71,-20.83,139.33,-20.87,21.88,-20.88,-63.1,-20.9,126.93,-20.91,-43.04,-20.93,146.99,-20.97,29.54,-20.98,-55.44,-20.99,134.59,-21.03,17.14,-21.04,-67.84,-21.06,122.19,-21.08,-47.78,-21.09,142.25,-21.13,24.81,-21.14,-60.18,-21.16,129.85,-21.16,44.87,-21.22,117.45,-21.23,32.47,-21.24,-52.51,-21.25,137.52,-21.29,20.07,-21.3,-64.91,-21.32,125.12,-21.34,-44.85,-21.35,145.18,-21.39,27.73,-21.39,165.24,-21.4,-57.25,-21.42,132.78,-21.43,47.8,-21.45,15.34,-21.46,-69.65,-21.48,120.38,-21.5,-49.59,-21.52,140.44,-21.55,23,-21.56,-61.99,-21.58,128.04,-21.6,-41.92,-21.61,148.11,-21.64,115.65,-21.65,30.66,-21.66,-54.32,-21.68,135.71,-21.71,18.26,-21.72,-66.72,-21.74,123.31,-21.76,-46.66,-21.78,143.37,-21.81,25.93,-21.82,-59.06,-21.84,130.97,-21.85,45.99,-21.9,118.57,-21.91,33.59,-21.92,-51.4,-21.94,138.63,-21.97,21.19,-21.98,-63.8,-22,126.24,-22.02,-43.73,-22.04,146.3,-22.07,28.85,-22.08,166.36,-22.08,-56.13,-22.1,133.9,-22.13,16.45,-22.14,-68.53,-22.16,121.5,-22.18,-48.47,-22.2,141.56,-22.23,24.12,-22.24,-60.87,-22.26,129.16,-22.27,44.18,-22.3,149.22,-22.32,116.76,-22.33,31.78,-22.34,-53.21,-22.36,136.83,-22.39,19.38,-22.4,-65.6,-22.42,124.43,-22.44,-45.54,-22.46,144.49,-22.49,27.04,-22.5,-57.94,-22.52,132.09,-22.53,47.11,-22.56,14.64,-22.58,119.69,-22.59,34.71,-22.6,-50.28,-22.62,139.75,-22.66,22.31,-22.67,-62.68,-22.69,127.35,-22.7,-42.62,-22.72,147.42,-22.75,114.95,-22.76,29.97,-22.77,-55.01,-22.79,135.02,-22.82,17.57,-22.83,-67.41,-22.85,122.62,-22.87,-47.35,-22.89,142.68,-22.92,25.23,-22.93,-59.75,-22.95,130.28,-22.96,45.3,-22.99,150.34,-23.01,117.88,-23.02,32.9,-23.03,-52.09,-23.05,137.94,-23.08,20.5,-23.09,-64.49,-23.11,125.54,-23.13,-44.42,-23.15,145.61,-23.18,28.16,-23.19,-56.82,-23.21,133.21,-23.25,15.76,-23.25,-69.22,-23.27,120.81,-23.29,-49.16,-23.31,140.87,-23.35,23.43,-23.36,-61.56,-23.37,128.47,-23.41,148.53,-23.44,116.07,-23.45,31.09,-23.46,-53.9,-23.48,136.13,-23.51,18.69,-23.52,-66.3,-23.54,123.74,-23.56,-46.23,-23.58,143.8,-23.61,26.35,-23.62,-58.63,-23.64,131.4,-23.65,46.41,-23.7,119,-23.71,34.02,-23.72,-50.97,-23.74,139.06,-23.77,21.62,-23.78,-63.37,-23.8,126.66,-23.84,146.72,-23.87,114.26,-23.88,29.28,-23.88,-55.71,-23.9,134.33,-23.94,16.88,-23.95,-68.1,-23.97,121.93,-23.99,-48.04,-24.01,141.99,-24.04,24.54,-24.05,-60.44,-24.07,129.59,-24.08,44.61,-24.11,149.65,-24.13,117.19,-24.14,32.21,-24.15,-52.78,-24.17,137.25,-24.2,19.81,-24.21,-65.18,-24.23,124.85,-24.27,144.92,-24.3,27.47,-24.31,-57.51,-24.33,132.52,-24.37,15.07,-24.38,-69.91,-24.4,120.12,-24.42,-49.85,-24.44,140.18,-24.47,22.73,-24.48,-62.25,-24.5,127.78,-24.54,147.84,-24.56,115.38,-24.57,30.4,-24.58,-54.59,-24.6,135.44,-24.63,18,-24.64,-66.99,-24.66,123.04,-24.7,143.11,-24.74,25.66,-24.75,-59.32,-24.77,130.71,-24.77,45.72,-24.8,150.77,-24.83,118.31,-24.84,33.32,-24.85,-51.66,-24.87,138.37,-24.9,20.93,-24.91,-64.06,-24.93,125.97,-24.97,146.03,-25,28.59,-25.01,-56.4,-25.03,133.63,-25.07,16.19,-25.08,-68.8,-25.1,121.24,-25.12,-48.73,-25.13,141.3,-25.17,23.85,-25.18,-61.13,-25.2,128.9,-25.24,148.96,-25.26,116.5,-25.27,31.52,-25.28,-53.47,-25.3,136.56,-25.33,19.12,-25.34,-65.87,-25.36,124.16,-25.4,144.22,-25.44,26.78,-25.45,-58.21,-25.47,131.83,-25.51,151.89,-25.51,-70.6,-25.53,119.43,-25.55,-50.54,-25.57,139.49,-25.6,22.04,-25.61,-62.94,-25.63,127.09,-25.67,147.15,-25.7,114.69,-25.71,29.71,-25.72,-55.28,-25.73,134.75,-25.77,17.31,-25.78,-67.68,-25.8,122.35,-25.84,142.42,-25.87,24.97,-25.88,-60.01,-25.9,130.02,-25.94,150.08,-25.97,117.62,-25.98,-52.35,-26,137.68,-26.04,20.23,-26.05,-64.75,-26.07,125.28,-26.11,145.34,-26.14,27.9,-26.15,-57.09,-26.17,132.94,-26.21,15.5,-26.21,153.01,-26.22,-69.49,-26.24,120.54,-26.25,-49.42,-26.27,140.61,-26.31,23.16,-26.32,-61.82,-26.34,128.21,-26.38,148.27,-26.4,115.81,-26.41,30.82,-26.42,-54.16,-26.44,135.87,-26.48,18.43,-26.49,-66.56,-26.51,123.47,-26.55,143.53,-26.58,26.09,-26.59,-58.9,-26.61,131.13,-26.65,151.2,-26.67,118.74,-26.69,-51.23,-26.71,138.8,-26.75,21.35,-26.76,-63.63,-26.78,126.4,-26.82,146.46,-26.84,114,-26.85,29.02,-26.86,-55.97,-26.88,134.06,-26.92,16.62,-26.93,-68.37,-26.94,121.66,-26.98,141.73,-27.02,24.28,-27.03,-60.71,-27.05,129.33,-27.09,149.39,-27.11,116.93,-27.12,31.94,-27.13,-53.04,-27.15,136.99,-27.19,19.54,-27.2,-65.44,-27.22,124.59,-27.26,144.65,-27.29,27.21,-27.3,-57.78,-27.32,132.25,-27.36,152.32,-27.37,-70.18,-27.39,119.85,-27.41,-50.12,-27.43,139.92,-27.46,22.47,-27.47,-62.51,-27.49,127.52,-27.53,147.58,-27.55,115.12,-27.56,30.13,-27.57,-54.85,-27.59,135.18,-27.63,17.73,-27.64,-67.25,-27.66,122.78,-27.7,142.84,-27.73,25.4,-27.74,-59.59,-27.76,130.44,-27.8,150.51,-27.83,118.04,-27.85,-51.92,-27.87,138.11,-27.9,20.66,-27.91,-64.32,-27.93,125.71,-27.97,145.77,-28.01,28.32,-28.02,-56.66,-28.04,133.37,-28.07,15.93,-28.08,153.43,-28.08,-69.06,-28.1,120.97,-28.12,-49,-28.14,141.03,-28.18,23.59,-28.19,-61.4,-28.21,128.63,-28.25,148.7,-28.27,116.24,-28.28,31.25,-28.29,-53.73,-28.31,136.3,-28.35,18.85,-28.36,-66.13,-28.38,123.9,-28.42,143.96,-28.45,26.52,-28.46,-58.47,-28.48,131.56,-28.52,151.62,-28.53,-70.87,-28.55,119.16,-28.57,-50.81,-28.59,139.23,-28.62,21.78,-28.63,-63.21,-28.65,126.83,-28.69,146.89,-28.73,29.44,-28.74,-55.54,-28.76,134.49,-28.79,17.04,-28.8,-67.94,-28.82,122.09,-28.87,142.15,-28.9,24.71,-28.91,-60.28,-28.93,129.75,-28.97,149.82,-29,117.35,-29.02,-52.62,-29.04,137.42,-29.07,19.97,-29.08,-65.01,-29.1,125.02,-29.14,145.08,-29.18,27.63,-29.19,-57.35,-29.21,132.68,-29.25,152.74,-29.25,-69.75,-29.27,120.28,-29.29,-49.69,-29.31,140.34,-29.35,22.9,-29.36,-62.09,-29.38,127.94,-29.42,148.01,-29.45,115.54,-29.46,30.56,-29.47,-54.42,-29.49,135.61,-29.52,18.16,-29.53,-66.82,-29.55,123.21,-29.59,143.27,-29.63,25.82,-29.64,-59.16,-29.66,130.87,-29.7,150.93,-29.72,118.47,-29.74,-51.5,-29.76,138.53,-29.8,21.09,-29.81,-63.9,-29.83,126.13,-29.87,146.2,-29.91,28.75,-29.92,-56.23,-29.94,133.8,-29.98,-68.63,-30,121.4,-30.04,141.46,-30.08,24.02,-30.09,-60.97,-30.11,129.06,-30.15,149.12,-30.18,116.66,-30.2,-53.31,-30.22,136.73,-30.25,19.28,-30.26,-65.71,-30.28,124.33,-30.32,144.39,-30.36,26.94,-30.37,-58.04,-30.39,131.99,-30.43,152.05,-30.44,-70.44,-30.46,119.59,-30.48,-50.38,-30.5,139.65,-30.53,22.21,-30.54,-62.78,-30.57,127.25,-30.61,147.32,-30.64,29.87,-30.65,-55.11,-30.67,134.92,-30.72,-67.51,-30.74,122.52,-30.78,142.58,-30.82,25.13,-30.83,-59.85,-30.85,130.18,-30.89,150.24,-30.91,117.78,-30.93,-52.19,-30.96,137.84,-30.99,20.4,-31,-64.59,-31.02,125.44,-31.06,145.51,-31.1,28.06,-31.11,-56.92,-31.13,133.11,-31.18,-69.32,-31.2,120.71,-31.24,140.77,-31.27,23.32,-31.28,-61.66,-31.31,128.37,-31.35,148.43,-31.37,115.97,-31.39,-54,-31.41,136.03,-31.45,18.59,-31.46,-66.4,-31.48,123.64,-31.52,143.7,-31.56,26.25,-31.57,-58.73,-31.63,151.36,-31.64,-71.13,-31.66,118.9,-31.7,138.96,-31.73,21.52,-31.74,-63.47,-31.77,126.56,-31.81,146.62,-31.84,29.18,-31.85,-55.81,-31.87,134.23,-31.92,-68.21,-31.94,121.83,-31.98,141.89,-32.02,24.44,-32.03,-60.54,-32.09,149.55,-32.12,117.09,-32.14,-52.88,-32.16,137.15,-32.2,19.71,-32.21,-65.28,-32.23,124.75,-32.27,144.82,-32.31,27.37,-32.32,-57.61,-32.38,152.48,-32.38,-70.01,-32.41,120.02,-32.45,140.08,-32.48,22.63,-32.49,-62.35,-32.56,147.74,-32.6,-54.69,-32.62,135.34,-32.67,-67.09,-32.69,122.94,-32.73,143.01,-32.77,25.56,-32.78,-59.42,-32.84,150.67,-32.87,118.21,-32.91,138.27,-32.95,20.82,-32.96,-64.16,-33.02,145.93,-33.07,-56.5,-33.14,-68.9,-33.16,121.14,-33.2,141.2,-33.24,23.75,-33.25,-61.23,-33.31,148.86,-33.34,116.4,-33.36,-53.57,-33.38,136.46,-33.42,19.02,-33.43,-65.97,-33.49,144.12,-33.54,-58.31,-33.61,-70.71,-33.63,119.33,-33.67,139.39,-33.71,21.94,-33.72,-63.04,-33.78,147.05,-33.83,-55.38,-33.9,-67.78,-33.92,122.25,-33.96,142.32,-34.01,-60.11,-34.08,149.98,-34.1,117.52,-34.15,137.58,-34.18,20.13,-34.19,-64.85,-34.26,145.24,-34.31,-57.19,-34.37,-69.59,-34.44,140.51,-34.49,-61.92,-34.55,148.17,-34.6,-54.26,-34.62,135.77,-34.67,-66.66,-34.73,143.43,-34.78,-59,-34.85,-71.4,-34.92,138.7,-34.96,-63.73,-35.03,146.36,-35.15,-68.47,-35.21,141.62,-35.26,-60.81,-35.33,149.29,-35.44,-65.54,-35.51,144.55,-35.56,-57.88,-35.63,-70.28,-35.69,139.82,-35.74,-62.61,-35.81,147.48,-35.93,-67.35,-35.99,142.74,-36.04,-59.69,-36.11,-72.09,-36.23,-64.42,-36.29,145.67,-36.41,-69.16,-36.48,140.93,-36.53,-61.5,-36.59,148.6,-36.71,-66.23,-36.78,143.86,-36.83,-58.57,-36.9,-70.97,-37.02,-63.31,-37.08,146.79,-37.21,-68.04,-37.27,142.05,-37.32,-60.38,-37.39,149.71,-37.39,-72.78,-37.51,-65.11,-37.58,144.98,-37.63,-57.45,-37.7,-69.85,-37.82,-62.19,-37.88,147.91,-38.01,-66.92,-38.05,175.63,-38.07,143.17,-38.12,-59.26,-38.2,-71.66,-38.32,-64,-38.38,146.1,-38.51,-68.73,-38.62,-61.07,-38.82,-65.81,-38.86,176.75,-39.01,-70.54,-39.13,-62.88,-39.32,-67.61,-39.36,174.94,-39.52,-72.35,-39.64,-64.69,-39.83,-69.42,-40.15,-66.5,-40.19,176.06,-40.34,-71.23,-40.47,-63.57,-40.66,-68.31,-40.86,-73.04,-40.98,-65.38,-41.18,-70.11,-41.22,172.44,-41.38,147.64,-41.5,-67.19,-41.55,175.37,-41.7,-71.92,-41.9,145.83,-42.03,-69,-42.07,173.56,-42.23,-73.73,-42.36,-66.07,-42.56,-70.81,-42.6,171.75,-42.76,146.95,-42.89,-67.88,-43.1,-72.61,-43.22,-64.95,-43.43,-69.69,-43.76,-66.76,-43.97,-71.5,-44.01,171.06,-44.31,-68.57,-44.52,-73.31,-44.56,169.25,-44.65,-65.64,-44.86,-70.38,-45.12,167.44,-45.2,-67.45,-45.42,-72.19,-45.46,170.37,-45.76,-69.26,-45.98,-74,-46.02,168.56,-46.33,-71.07,-46.68,-68.14,-46.9,-72.88,-47.25,-69.95,-47.48,-74.69,-47.61,-67.02,-47.84,-71.76,-48.2,-68.83,-48.42,-73.57,-48.79,-70.64,-49.02,-75.38,-49.16,-67.72,-49.17,69.79,-49.39,-72.45,-49.76,-69.52,-50,-74.26,-50.37,-71.33,-50.99,-73.14,-51.38,-70.22,-51.62,-74.95,-51.92,-59.63,-52.01,-72.02,-52.65,-73.83,-53.06,-70.91,-53.71,-72.72,-54.13,-69.79,-54.54,-66.86,-55.22,-68.67,-64.93,-62.65,-65.87,-64.46,-66.05,113.17,-66.39,55.91,-66.75,136.16,-66.77,51.17,-66.8,103.7,-66.85,-66.27,-66.89,123.76,-66.98,143.82,-67.04,111.36,-67.13,131.42,-67.19,98.96,-67.28,119.02,-67.33,86.56,-67.37,139.09,-67.39,54.1,-67.43,106.62,-67.52,126.69,-67.58,94.23,-67.67,114.29,-67.73,81.83,-67.76,134.35,-67.78,49.37,-67.82,101.89,-67.91,121.95,-67.97,89.49,-68.01,142.01,-68.03,57.03,-68.07,109.55,-68.16,129.61,-68.18,44.63,-68.22,97.15,-68.28,64.69,-68.31,117.21,-68.37,84.75,-68.41,137.28,-68.43,52.29,-68.47,104.82,-68.52,-65.15,-68.57,124.88,-68.63,92.42,-68.66,144.94,-68.69,59.96,-68.72,112.48,-68.78,80.02,-68.82,132.54,-68.85,47.56,-68.88,100.08,-68.92,152.6,-68.94,67.62,-68.98,120.14,-69.01,35.16,-69.04,87.68,-69.08,140.2,-69.1,55.22,-69.14,107.74,-69.24,127.8,-69.27,42.82,-69.3,95.34,-69.34,147.87,-69.36,62.88,-69.4,115.41,-69.47,82.94,-69.5,135.47,-69.53,50.48,-69.57,103.01,-69.6,155.53,-69.62,-66.96,-69.67,123.07,-69.69,38.08,-69.73,90.61,-69.77,143.13,-69.79,58.15,-69.83,110.67,-69.9,78.21,-69.94,130.73,-69.96,45.75,-70,98.27,-70.03,13.29,-70.04,150.79,-70.05,-71.7,-70.06,65.81,-70.1,118.33,-70.13,33.35,-70.17,85.87,-70.21,138.39,-70.23,53.41,-70.27,105.93,-70.3,20.95,-70.31,158.46,-70.32,-64.04,-70.34,73.47,-70.38,126,-70.4,41.01,-70.44,93.53,-70.47,8.55,-70.48,146.06,-70.51,61.07,-70.55,113.6,-70.57,28.61,-70.61,81.14,-70.65,133.66,-70.68,48.67,-70.72,101.2,-70.75,16.21,-70.76,153.72,-70.77,-68.77,-70.79,68.74,-70.83,121.26,-70.85,36.28,-70.9,88.8,-70.92,3.81,-70.94,141.32,-70.96,56.34,-71,108.86,-71.03,23.88,-71.04,161.38,-71.07,76.4,-71.11,128.92,-71.14,43.94,-71.18,96.46,-71.21,11.48,-71.22,148.98,-71.23,-73.51,-71.25,64,-71.29,116.52,-71.32,31.54,-71.33,169.05,-71.36,84.06,-71.39,-0.92,-71.4,136.59,-71.43,51.6,-71.47,104.12,-71.5,19.14,-71.51,156.65,-71.52,-65.84,-71.58,124.19,-71.61,39.2,-71.65,91.73,-71.68,6.74,-71.69,144.25,-71.72,59.26,-71.76,111.79,-71.79,26.8,-71.8,164.31,-71.83,79.33,-71.86,-5.66,-71.88,131.85,-71.9,46.87,-71.95,99.39,-71.97,14.4,-71.99,151.91,-72,-70.58,-72.02,66.93,-72.06,119.45,-72.09,34.47,-72.13,86.99,-72.16,2.01,-72.18,139.51,-72.2,54.53,-72.25,107.05,-72.28,22.07,-72.29,159.57,-72.31,-62.92,-72.32,74.59,-72.35,-10.39,-72.36,127.11,-72.39,42.13,-72.44,94.65,-72.47,9.67,-72.48,147.18,-72.51,62.19,-72.55,114.71,-72.58,29.73,-72.6,167.24,-72.63,82.25,-72.66,-2.73,-72.67,134.78,-72.7,49.79,-72.75,102.32,-72.78,17.33,-72.79,154.84,-72.81,-67.65,-72.82,69.85,-72.87,122.38,-72.88,-100.11,-72.9,37.39,-72.94,89.92,-72.97,4.93,-72.99,142.44,-73.02,57.46,-73.06,109.98,-73.09,24.99,-73.11,162.5,-73.14,77.52,-73.17,-7.47,-73.18,130.04,-73.2,-92.45,-73.21,45.06,-73.26,97.58,-73.29,12.6,-73.3,150.1,-73.34,65.12,-73.38,117.64,-73.41,32.66,-73.46,85.18,-73.49,0.2,-73.51,137.7,-73.52,-84.79,-73.54,52.72,-73.58,105.24,-73.61,20.26,-73.63,157.77,-73.65,-64.73,-73.66,72.78,-73.69,-12.2,-73.71,125.3,-73.72,-97.19,-73.74,40.32,-73.79,92.84,-73.82,7.86,-73.83,145.37,-73.85,-77.13,-73.87,60.38,-73.91,112.91,-73.95,27.92,-73.96,165.43,-73.99,80.44,-74.03,-4.54,-74.04,132.97,-74.06,-89.52,-74.07,47.98,-74.12,100.51,-74.15,15.52,-74.17,153.03,-74.19,-69.46,-74.2,68.05,-74.25,120.57,-74.28,35.58,-74.33,88.11,-74.37,3.12,-74.38,140.63,-74.4,-81.86,-74.41,55.65,-74.46,108.17,-74.48,-114.32,-74.5,23.19,-74.51,160.69,-74.55,75.71,-74.58,-9.28,-74.6,128.23,-74.61,-94.26,-74.63,43.25,-74.68,95.77,-74.7,-126.72,-74.71,10.79,-74.73,148.29,-74.75,-74.2,-74.76,63.31,-74.81,115.83,-74.85,30.85,-74.9,83.37,-74.93,-1.61,-74.95,135.89,-74.97,-86.6,-74.98,50.91,-75.03,103.43,-75.05,-119.06,-75.07,18.45,-75.08,155.96,-75.1,-66.54,-75.12,70.97,-75.15,-14.01,-75.17,123.5,-75.19,-99,-75.2,38.51,-75.26,91.03,-75.27,-131.46,-75.29,6.05,-75.31,143.56,-75.33,-78.93,-75.34,58.57,-75.4,111.1,-75.41,-111.4,-75.43,26.11,-75.45,163.62,-75.48,78.64,-75.5,-143.86,-75.52,-6.35,-75.54,131.16,-75.55,-91.33,-75.57,46.17,-75.62,98.7,-75.64,-123.79,-75.66,13.71,-75.68,151.22,-75.7,-71.27,-75.71,66.24,-75.75,-18.75,-75.77,118.76,-75.79,-103.73,-75.8,33.78,-75.86,86.3,-75.88,-136.19,-75.89,1.31,-75.91,138.82,-75.93,-83.67,-75.95,53.84,-76,106.36,-76.02,-116.13,-76.04,21.38,-76.06,158.88,-76.09,73.9,-76.13,-11.09,-76.15,126.42,-76.17,-96.07,-76.19,41.44,-76.24,93.96,-76.26,-128.53,-76.28,8.98,-76.3,146.48,-76.32,-76.01,-76.33,61.5,-76.37,-23.48,-76.39,114.02,-76.41,-108.47,-76.43,29.04,-76.48,81.56,-76.5,-140.93,-76.52,-3.42,-76.54,134.09,-76.56,-88.41,-76.58,49.1,-76.64,101.62,-76.66,-120.87,-76.67,16.64,-76.69,154.15,-76.73,69.16,-76.77,-15.82,-76.79,121.69,-76.81,-100.81,-76.83,36.7,-76.89,89.23,-76.91,-133.27,-76.93,4.24,-76.94,141.75,-76.96,-80.74,-76.98,56.76,-77.02,-28.22,-77.04,109.29,-77.06,-113.2,-77.08,24.3,-77.1,161.81,-77.14,76.83,-77.16,-145.67,-77.18,-8.16,-77.2,129.35,-77.22,-93.14,-77.24,44.37,-77.3,96.89,-77.32,-125.6,-77.34,11.9,-77.36,149.41,-77.4,64.43,-77.42,-158.06,-77.44,-20.56,-77.46,116.95,-77.48,-105.54,-77.5,31.97,-77.56,84.49,-77.58,-138,-77.61,-0.49,-77.63,137.01,-77.65,-85.48,-77.67,52.03,-77.73,104.55,-77.75,-117.94,-77.77,19.57,-77.79,157.07,-77.83,72.09,-77.85,-150.4,-77.87,-12.89,-77.9,124.61,-77.92,-97.88,-77.94,39.63,-78,92.15,-78.02,-130.34,-78.04,7.17,-78.07,144.68,-78.09,-77.82,-78.11,59.69,-78.15,-25.29,-78.17,112.21,-78.19,-110.28,-78.22,27.23,-78.24,164.74,-78.28,79.75,-78.3,-142.74,-78.32,-5.23,-78.35,132.28,-78.37,-90.22,-78.39,47.29,-78.46,99.82,-78.48,-122.68,-78.5,14.83,-78.52,152.34,-78.57,67.35,-78.59,-155.14,-78.61,-17.63,-78.63,119.88,-78.66,-102.61,-78.68,34.89,-78.75,87.42,-78.77,-135.08,-78.79,2.43,-78.81,139.94,-78.84,-82.55,-78.86,54.96,-78.9,-30.03,-78.93,107.48,-78.95,-115.01,-78.97,22.49,-79,160,-79.04,75.02,-79.07,-147.47,-79.09,-9.97,-79.11,127.54,-79.14,-94.95,-79.16,42.56,-79.23,95.08,-79.25,-127.41,-79.28,10.1,-79.3,147.6,-79.35,62.62,-79.37,-159.87,-79.4,-22.37,-79.42,115.14,-79.44,-107.35,-79.47,30.16,-79.54,82.68,-79.56,-139.81,-79.59,-2.3,-79.61,135.2,-79.64,-87.29,-79.66,50.22,-79.74,102.74,-79.76,-119.75,-79.79,17.76,-79.81,155.27,-79.86,70.28,-79.91,-14.7,-79.94,122.8,-79.96,-99.69,-79.99,37.82,-80.04,-47.16,-80.06,90.34,-80.09,-132.15,-80.11,5.36,-80.14,142.87,-80.17,-79.63,-80.19,57.88,-80.24,-27.1,-80.27,110.41,-80.3,-112.09,-80.32,25.42,-80.4,77.94,-80.43,-144.55,-80.45,-7.04,-80.48,130.47,-80.51,-92.02,-80.53,45.48,-80.61,98.01,-80.64,-124.49,-80.67,13.02,-80.7,150.53,-80.72,-71.96,-80.75,65.55,-80.81,-19.44,-80.83,118.07,-80.86,-104.42,-80.89,33.08,-80.95,-51.9,-80.97,85.61,-81,-136.88,-81.03,0.62,-81.06,138.13,-81.09,-84.36,-81.11,53.15,-81.17,-31.84,-81.2,105.67,-81.23,-116.82,-81.26,20.69,-81.29,158.19,-81.35,73.21,-81.38,-149.28,-81.4,-11.78,-81.43,125.73,-81.46,-96.76,-81.49,40.75,-81.58,93.27,-81.61,-129.22,-81.64,8.29,-81.67,145.79,-81.7,-76.7,-81.74,60.81,-81.8,-24.18,-81.83,113.33,-81.86,-109.16,-81.89,28.35,-81.98,80.87,-82.02,-141.62,-82.05,-4.11,-82.08,133.39,-82.11,-89.1,-82.14,48.41,-82.21,-36.57,-82.24,100.93,-82.27,-121.56,-82.31,15.95,-82.34,153.46,-82.37,-69.04,-82.41,68.47,-82.47,-16.51,-82.51,121,-82.54,-101.5,-82.58,36.01,-82.64,-48.97,-82.68,88.53,-82.71,-133.96,-82.75,3.55,-82.78,141.06,-82.82,-81.43,-82.85,56.07,-82.92,-28.91,-82.96,108.6,-83,-113.9,-83.03,23.61,-83.07,161.12,-83.11,-61.37,-83.14,76.14,-83.18,-146.36,-83.22,-8.85,-83.25,128.66,-83.29,-93.83,-83.33,43.67,-83.41,-41.31,-83.44,96.2,-83.48,-126.29,-83.52,11.21,-83.56,148.72,-83.6,-73.77,-83.64,63.74,-83.72,-21.25,-83.76,116.26,-83.8,-106.23,-83.84,31.28,-83.88,168.78,-83.93,-53.71,-83.97,83.8,-84.01,-138.69,-84.05,-1.19,-84.09,136.32,-84.14,-86.17,-84.18,51.34,-84.22,-171.15,-84.27,-33.65,-84.31,103.86,-84.36,-118.63,-84.4,18.88,-84.45,156.38,-84.49,-66.11,-84.54,71.4,-84.63,-13.59,-84.68,123.92,-84.73,-98.57,-84.78,38.94,-84.82,176.45,-84.87,-46.05,-84.92,91.46,-84.97,-131.03,-85.02,6.48,-85.07,143.98,-85.13,-78.51,-85.18,59,-85.23,-163.49,-85.28,-25.98,-85.34,111.52,-85.39,-110.97,-85.45,26.54,-85.5,164.05,-85.56,-58.45,-85.62,79.06,-85.68,-143.43,-85.73,-5.92,-85.79,131.59,-85.86,-90.91,-85.92,46.6,-85.98,-175.89,-86.04,-38.38,-86.11,99.12,-86.17,-123.37,-86.24,14.14,-86.31,151.65,-86.38,-70.84,-86.45,66.66,-86.52,-155.83,-86.59,-18.32,-86.67,119.19,-86.74,-103.31,-86.82,34.2,-86.9,171.71,-86.98,-50.78,-87.07,86.73,-87.16,-135.77,-87.25,1.74,-87.34,139.25,-87.44,-83.24,-87.54,54.26,-87.64,-168.23,-87.75,-30.72,-87.87,106.79,-87.99,-115.7,-88.12,21.8,-88.26,159.31,-88.41,-63.18,-88.58,74.33,-88.77,-148.17,-88.99,-10.66,-89.29,126.85,-90,-180]");var g6=mn('<canvas class="globe svelte-ab6q5o" aria-label="A dotted globe showing studios in ten cities that use Mesha, linked to Coventry. Drag to spin." role="img"></canvas>');function v6(n,e){oo(e,!1);let t=lf();const i=matchMedia("(prefers-reduced-motion: reduce)").matches,r=(o,l,c)=>{const u=(90-o)*Math.PI/180,f=(l+180)*Math.PI/180;return new D(-c*Math.sin(u)*Math.cos(f),c*Math.cos(u),c*Math.sin(u)*Math.sin(f))},s=[[52.41,-1.51],[40.71,-74],[35.68,139.69],[-33.87,151.21],[37.77,-122.42],[48.85,2.35],[1.35,103.82],[-23.55,-46.63],[55.75,37.62],[19.08,72.88]];Xf(()=>{const o=new Uh({canvas:ce(t),antialias:!0,alpha:!0});o.setPixelRatio(Math.min(devicePixelRatio,2));const l=new gh,c=new fn(40,1,.1,100);c.position.set(0,0,4.3);const u=new or;u.rotation.set(.35,-1.9,0),l.add(u),u.add(new vt(new Nr(.985,64,64),new Ir({color:461336})));const f=new Float32Array(Ra.length/2*3);for(let F=0;F<Ra.length;F+=2)r(Ra[F],Ra[F+1],1).toArray(f,F/2*3);const d=new Ot;d.setAttribute("position",new zn(f,3));const p=(()=>{const F=document.createElement("canvas");F.width=F.height=64;const ne=F.getContext("2d"),ae=ne.createRadialGradient(32,32,0,32,32,32);return ae.addColorStop(0,"#fff"),ae.addColorStop(.4,"#cfe0ff"),ae.addColorStop(1,"rgba(160,190,255,0)"),ne.fillStyle=ae,ne.fillRect(0,0,64,64),new d3(F)})(),_=new h3(d,new xh({size:.028,map:p,transparent:!0,depthWrite:!1,blending:Ja,color:12571903}));u.add(_);const g=new vt(new Nr(1.16,64,64),new hi({side:Zt,transparent:!0,blending:Ja,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float i=pow(0.72-dot(n,vec3(0,0,1.)),3.);gl_FragColor=vec4(0.45,0.35,1.,1.)*i*1.6;}"}));l.add(g);const m=[],h=r(...s[0],1);s.slice(1).forEach((F,ne)=>{const ae=r(...F,1),ve=h.clone().add(ae).multiplyScalar(.5);ve.normalize().multiplyScalar(1+h.distanceTo(ae)*.45);const Ie=new Th(h,ve,ae),je=new vh(new Ot().setFromPoints(Ie.getPoints(64)),new Kc({color:10639871,transparent:!0,opacity:.35})),X=new vt(new Nr(.014,8,8),new Ir({color:15787775}));u.add(je,X),m.push({curve:Ie,pulse:X,off:ne*.13});const ie=new vt(new Nr(.012,8,8),new Ir({color:13215999}));ie.position.copy(ae),u.add(ie)});const S=new vt(new tu(.02,.032,24),new Ir({color:16777215,side:In}));S.position.copy(h.clone().multiplyScalar(1.002)),S.lookAt(h.clone().multiplyScalar(2)),u.add(S);function E(){const F=ce(t).clientWidth,ne=ce(t).clientHeight;o.setSize(F,ne,!1),c.aspect=F/ne,c.updateProjectionMatrix()}const y=new ResizeObserver(E);y.observe(ce(t));let R=!1,A=0,w=0,L=i?0:.0016,T=0;const x=F=>{R=!0,A=F.clientX,w=F.clientY,ce(t).setPointerCapture(F.pointerId)},P=F=>{R&&(L=(F.clientX-A)*.0045,T=(F.clientY-w)*.0045,A=F.clientX,w=F.clientY)},H=()=>{R=!1};ce(t).addEventListener("pointerdown",x),ce(t).addEventListener("pointermove",P),ce(t).addEventListener("pointerup",H);let B=!0,W;const Y=new IntersectionObserver(([F])=>{B=F.isIntersecting});Y.observe(ce(t));const G=performance.now(),j=()=>{if(W=requestAnimationFrame(j),!B)return;u.rotation.y+=L,u.rotation.x=Math.max(-.8,Math.min(.9,u.rotation.x+T)),R||(L+=((i?0:.0016)-L)*.03,T*=.9);const F=(performance.now()-G)/1e3;m.forEach(ne=>{ne.pulse.position.copy(ne.curve.getPoint((F*.25+ne.off)%1))}),S.scale.setScalar(1+Math.sin(F*3)*.25),o.render(l,c)};return j(),()=>{cancelAnimationFrame(W),y.disconnect(),Y.disconnect(),o.dispose()}}),qp();var a=g6();kc(a,o=>gt(t,o),()=>ce(t)),cn(n,a),lo()}class x6{parse(e){let t="",i=0,r=0,s=0;const a=new D,o=new $e,l=new D,c=new ye,u=[];function f(_){let g=0,m=0,h=0;const S=_.geometry,E=new ze,y=S.getAttribute("position"),R=S.getAttribute("normal"),A=S.getAttribute("uv"),w=S.getIndex();if(t+="o "+_.name+`
`,_.material&&_.material.name&&(t+="usemtl "+_.material.name+`
`),y!==void 0)for(let L=0,T=y.count;L<T;L++,g++)a.fromBufferAttribute(y,L),a.applyMatrix4(_.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z+`
`;if(A!==void 0)for(let L=0,T=A.count;L<T;L++,h++)c.fromBufferAttribute(A,L),t+="vt "+c.x+" "+c.y+`
`;if(R!==void 0){E.getNormalMatrix(_.matrixWorld);for(let L=0,T=R.count;L<T;L++,m++)l.fromBufferAttribute(R,L),l.applyMatrix3(E).normalize(),t+="vn "+l.x+" "+l.y+" "+l.z+`
`}if(w!==null)for(let L=0,T=w.count;L<T;L+=3){for(let x=0;x<3;x++){const P=w.getX(L+x)+1;u[x]=i+P+(R||A?"/"+(A?r+P:"")+(R?"/"+(s+P):""):"")}t+="f "+u.join(" ")+`
`}else for(let L=0,T=y.count;L<T;L+=3){for(let x=0;x<3;x++){const P=L+x+1;u[x]=i+P+(R||A?"/"+(A?r+P:"")+(R?"/"+(s+P):""):"")}t+="f "+u.join(" ")+`
`}i+=g,r+=h,s+=m}function d(_){let g=0;const m=_.geometry,h=_.type,S=m.getAttribute("position");if(t+="o "+_.name+`
`,S!==void 0)for(let E=0,y=S.count;E<y;E++,g++)a.fromBufferAttribute(S,E),a.applyMatrix4(_.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z+`
`;if(h==="Line"){t+="l ";for(let E=1,y=S.count;E<=y;E++)t+=i+E+" ";t+=`
`}if(h==="LineSegments")for(let E=1,y=E+1,R=S.count;E<R;E+=2,y=E+1)t+="l "+(i+E)+" "+(i+y)+`
`;i+=g}function p(_){let g=0;const m=_.geometry,h=m.getAttribute("position"),S=m.getAttribute("color");if(t+="o "+_.name+`
`,h!==void 0){for(let E=0,y=h.count;E<y;E++,g++)a.fromBufferAttribute(h,E),a.applyMatrix4(_.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z,S!==void 0&&(o.fromBufferAttribute(S,E),nt.fromWorkingColorSpace(o,un),t+=" "+o.r+" "+o.g+" "+o.b),t+=`
`;t+="p ";for(let E=1,y=h.count;E<=y;E++)t+=i+E+" ";t+=`
`}i+=g}return e.traverse(function(_){_.isMesh===!0&&f(_),_.isLine===!0&&d(_),_.isPoints===!0&&p(_)}),t}}var M6=mn('<button type="button" class="chip svelte-s8967g"> </button>'),S6=mn('<p class="note svelte-s8967g" role="status"> </p>'),y6=mn("<li> </li>"),E6=mn('<div class="demo svelte-s8967g"><form class="prompt svelte-s8967g"><label for="p" class="sr">Describe a 3D model</label> <span class="mono svelte-s8967g">/imagine</span> <input id="p" placeholder="Describe a model, e.g. a ceramic vase" autocomplete="off" maxlength="120" class="svelte-s8967g"/> <button class="btn"> </button></form> <div class="chips svelte-s8967g" aria-label="Sample prompts"></div> <!> <div class="viewer svelte-s8967g"><canvas aria-label="3D preview of the generated model. Drag to rotate." role="img" class="svelte-s8967g"></canvas> <ol class="steps svelte-s8967g" aria-live="polite"></ol> <div class="hud mono svelte-s8967g"><span> </span><span> </span><span> </span></div> <div class="tools svelte-s8967g"><label class="tog svelte-s8967g"><input type="checkbox" class="svelte-s8967g"/> Wireframe</label> <button type="button" class="btn ghost sm">Download .obj</button></div></div></div>');function T6(n,e){oo(e,!0);const t=[{key:"vase",prompt:"a ceramic vase with a wide lip, matte glaze",words:/vase|pot|jar|urn|ceramic/},{key:"tree",prompt:"a low-poly pine tree for a mobile game",words:/tree|pine|forest|plant/},{key:"crate",prompt:"a sci-fi supply crate with metal corners",words:/crate|box|chest|container|cargo/},{key:"donut",prompt:"a glazed donut with sprinkles",words:/donut|doughnut|ring|torus|bagel/}],i=["Reading the prompt","Blocking out the shape","Retopology to quads","Baking materials"];let r,s=Vt(Ti(t[0].prompt)),a=Vt(!1),o=Vt(-1),l=Vt(""),c=Vt(!1),u=Vt(Ti({v:0,t:0,ms:0})),f,d,p,_,g;const m=matchMedia("(prefers-reduced-motion: reduce)").matches;function h(Q,$={}){return new w3({color:Q,roughness:.55,metalness:.05,flatShading:!1,...$})}function S(Q){const $=new or;if(Q==="vase"){const ue=[[0,-1],[.55,-1],[.62,-.85],[.75,-.3],[.7,.2],[.42,.6],[.36,.82],[.58,1],[.6,1.04],[.3,.88]].map(([_e,De])=>new ye(_e,De));$.add(new vt(new mo(ue,48),h(7311295,{roughness:.85,side:In})))}else if(Q==="tree"){const ue=h(3116891,{flatShading:!0});[[.95,.9,-.1],[.75,.75,.45],[.5,.6,.92]].forEach(([De,C,at])=>{const Re=new vt(new eu(De,C,7),ue);Re.position.y=at,$.add(Re)});const _e=new vt(new _o(.12,.16,.6,6),h(8014634,{flatShading:!0}));_e.position.y=-.78,$.add(_e)}else if(Q==="crate"){$.add(new vt(new Fi(1.5,1.1,1.1),h(3883607,{metalness:.4,roughness:.4})));const ue=h(15246141,{metalness:.7,roughness:.3});for(const De of[-.75,.75])for(const C of[-.55,.55])for(const at of[-.55,.55]){const Re=new vt(new Fi(.22,.22,.22),ue);Re.position.set(De,C,at),$.add(Re)}const _e=new vt(new Fi(1.52,.12,1.12),h(10639871,{emissive:5907120,emissiveIntensity:.8}));$.add(_e)}else{$.add(new vt(new to(.72,.36,32,64),h(14262620)));const ue=new vt(new to(.72,.37,32,64,Math.PI*2),h(16096184,{roughness:.3}));ue.scale.set(1.01,1.01,.72),ue.position.z=.08,$.add(ue);const _e=[16777215,8377328,16769126,9166987];for(let De=0;De<60;De++){const C=Math.random()*Math.PI*2,at=.72+(Math.random()-.5)*.5,Re=new vt(new Qc(.02,.09,2,6),h(_e[De%4]));Re.position.set(Math.cos(C)*at,Math.sin(C)*at,.36),Re.rotation.z=Math.random()*3,Re.rotation.x=Math.PI/2,$.add(Re)}$.rotation.x=-.9}return $}function E(Q){let $=0,ue=0;return Q.traverse(_e=>{if(_e.isMesh){const De=_e.geometry.attributes.position.count;$+=De,ue+=_e.geometry.index?_e.geometry.index.count/3:De/3}}),{v:$,t:Math.round(ue)}}function y(Q){g==null||g.traverse($=>{$.isMesh&&($.material.wireframe=Q)})}Xa(()=>y(ce(c)));async function R(Q){if(Q==null||Q.preventDefault(),ce(a))return;const $=ce(s).trim().toLowerCase(),ue=t.find(C=>C.words.test($));if(!ue){gt(l,"This demo runs in your browser and knows four shapes. Try a vase, a tree, a crate or a donut.");return}gt(l,""),gt(a,!0);const _e=performance.now();g&&_.remove(g);const De=S(ue.key);for(gt(o,0);ce(o)<i.length;Ud(o))ce(o)===1&&(g=De,_.add(g),y(!0),g.scale.setScalar(.01)),await new Promise(C=>setTimeout(C,m?50:650));y(ce(c)),gt(u,{...E(g),ms:Math.round(performance.now()-_e)},!0),gt(a,!1),gt(o,-1)}function A(){if(!g)return;const Q=new Blob([new x6().parse(g)],{type:"text/plain"}),$=document.createElement("a");$.href=URL.createObjectURL(Q),$.download="mesha-model.obj",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),1e3)}Xf(()=>{p=new Uh({canvas:r,antialias:!0,alpha:!0}),p.setPixelRatio(Math.min(devicePixelRatio,2)),f=new gh,d=new fn(35,1,.1,50),d.position.set(0,.7,7.2),d.lookAt(0,0,0),f.add(new P3(14140159,1053215,1.4));const Q=new u1(16777215,2.4);Q.position.set(3,4,5),f.add(Q);const $=new u1(10639871,3);$.position.set(-4,2,-3),f.add($);const ue=new I3(8,16,3877478,1776947);ue.position.y=-1.25,f.add(ue),_=new or,f.add(_);const _e=()=>{const b=r.clientWidth,v=r.clientHeight;p.setSize(b,v,!1),d.aspect=b/v,d.updateProjectionMatrix()},De=new ResizeObserver(_e);De.observe(r);let C=null,at=.006,Re=0;r.addEventListener("pointerdown",b=>{C=[b.clientX,b.clientY],r.setPointerCapture(b.pointerId)}),r.addEventListener("pointermove",b=>{C&&(at=(b.clientX-C[0])*.01,Re=(b.clientY-C[1])*.01,C=[b.clientX,b.clientY])}),r.addEventListener("pointerup",()=>{C=null});let Be,Ee=!0;const it=new IntersectionObserver(([b])=>{Ee=b.isIntersecting});it.observe(r);const be=()=>{Be=requestAnimationFrame(be),Ee&&(_.rotation.y+=at,_.rotation.x=Math.max(-.6,Math.min(.6,_.rotation.x+Re)),C||(at+=((m?0:.006)-at)*.04,Re*=.9),g&&g.scale.x<1&&g.scale.setScalar(Math.min(1,g.scale.x+.03)),p.render(f,d))};return be(),R(),()=>{cancelAnimationFrame(Be),De.disconnect(),it.disconnect(),p.dispose()}});var w=E6(),L=ut(w),T=We(ut(L),4),x=We(T,2),P=Ut(x,!0),H=We(L,2);Ur(H,21,()=>t,Dr,(Q,$)=>{var ue=M6(),_e=Ut(ue,!0);yn(()=>{ue.disabled=ce(a),Rt(_e,ce($).prompt)}),ai("click",ue,()=>{gt(s,ce($).prompt,!0),R()}),cn(Q,ue)});var B=We(H,2);{var W=Q=>{var $=S6(),ue=Ut($,!0);yn(()=>Rt(ue,ce(l))),cn(Q,$)};Dl(B,Q=>{ce(l)&&Q(W)})}var Y=We(B,2),G=ut(Y);kc(G,Q=>r=Q,()=>r);var j=We(G,2);Ur(j,21,()=>i,Dr,(Q,$,ue)=>{var _e=y6();let De;var C=Ut(_e,!0);yn(()=>{De=Il(_e,1,"svelte-s8967g",null,De,{on:ue===ce(o),done:ce(o)>ue||ce(o)===-1&&ce(u).v}),Rt(C,ce($))}),cn(Q,_e)});var F=We(j,2),ne=ut(F),ae=Ut(ne),ve=We(ne),Ie=Ut(ve),je=We(ve),X=Ut(je),ie=We(F,2),Se=ut(ie),oe=ut(Se),Ce=We(Se,2);yn((Q,$,ue)=>{x.disabled=ce(a),Rt(P,ce(a)?"Generating…":"Generate"),Rt(ae,`${Q??""} verts`),Rt(Ie,`${$??""} tris`),Rt(X,`${ue??""} s`),Ce.disabled=ce(a)||!ce(u).v},[()=>ce(u).v.toLocaleString(),()=>ce(u).t.toLocaleString(),()=>(ce(u).ms/1e3).toFixed(1)]),Rl("submit",L,R),Wp(T,()=>ce(s),Q=>gt(s,Q)),Xp(oe,()=>ce(c),Q=>gt(c,Q)),ai("click",Ce,A),cn(n,w),lo()}Hf(["click"]);var b6=mn('<img alt="" width="40" height="40"/>'),A6=mn('<figure class="quote"><blockquote> </blockquote> <figcaption><img alt="" width="56" height="56" loading="lazy"/><span><b> </b> </span></figcaption></figure>'),w6=mn('<p class="tiny"> </p>'),R6=mn("<li> </li>"),C6=mn('<article><h3> </h3><p class="pd"> </p> <p class="pp"><b> </b><span> </span></p> <!> <ul></ul> <a href="#contact"> </a></article>'),P6=mn(`<div class="ok" role="status"><h3> </h3><p>Your message is in. We'll reply to your email within one working day.</p><button class="btn ghost">Send another</button></div>`),L6=mn('<form novalidate=""><label>Name<input name="name" autocomplete="name"/></label> <label>Work email<input name="email" type="email" autocomplete="email"/></label> <label class="full">Message<textarea name="msg" rows="4"></textarea></label> <p class="err full" role="alert"> </p> <button class="btn full">Send message</button></form>'),D6=mn('<a class="skip" href="#main">Skip to content</a> <div class="shell"><header class="top"><a href="#main" class="logo" aria-label="Mesha home"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M16 3 28 9.5v13L16 29 4 22.5v-13L16 3Z" fill="#f2f2f7"></path><path d="M16 3 28 9.5 16 16 4 9.5 16 3Z" fill="#fff"></path><path d="M16 16v13l12-6.5v-13L16 16Z" fill="#9aa0b8"></path></svg> <span>Mesha</span></a> <nav aria-label="Main" class="tabs"><a href="#demo">Try it</a><a href="#features">Features</a><a href="#pricing">Pricing</a></nav> <div class="auth"><a class="btn ghost" href="#contact">Log in</a><a class="btn" href="#pricing">Sign up</a></div></header> <main id="main"><section class="hero"><aside class="side"><h2 class="h-side">Get in touch</h2> <p><a href="mailto:hello@mesha.example">hello@mesha.example</a></p> <p>Studio in the Canal Basin, Coventry</p> <p class="tiny">Replies within one working day.</p></aside> <div class="screen"><div class="globe-wrap"><!></div> <div class="hero-copy"><p class="eyebrow mono">Text-to-3D for game and product designers</p> <h1>Turn a sentence into a 3D model in under a minute.</h1> <p class="lede">Describe a prop, a product or a scene. Mesha builds a clean quad mesh with materials, ready for Blender, Unity or your slicer.</p></div></div> <div class="cards"><a class="hc blue" href="#testimonials"><b>12,400+</b><span>designers in 61 countries generate with Mesha every month</span><i>→</i></a> <a class="hc blue" href="#testimonials"><b>Testimonials</b><span class="faces"></span><i>→</i></a> <a class="hc blue tall" href="#demo"><b>Automated 3D modeling</b><span>Generate detailed models from a sentence. Retopology, UVs and materials are done for you, so you can spend your time on the parts only you can make.</span><i>→</i></a></div> <div class="swipe"><button class="knob" aria-label="Get started: jump to the live demo">→</button> <span>Swipe to get started</span></div></section> <section id="demo" class="block"><div class="head"><h2>Try the generator</h2><p>This demo runs right in your browser with four sample shapes. Drag the model to turn it, switch to wireframe and download the mesh.</p></div> <!></section> <section id="features" class="block"><div class="head"><h2>From prompt to production mesh</h2></div> <div class="feat"><article><span class="num mono">01</span><h3>Clean quad topology</h3><p>Every model is retopologised into quads with sensible edge flow, so it subdivides and rigs without clean-up.</p></article> <article><span class="num mono">02</span><h3>Real-world scale</h3><p>Say “a 30 cm vase” and the mesh comes out at 30 cm. Units carry over to Blender, Unity and Unreal.</p></article> <article><span class="num mono">03</span><h3>Trained on your style</h3><p>Studio plans can upload 50 of their own models. Mesha learns the proportions and material palette.</p></article></div></section> <section id="testimonials" class="block"><div class="head"><h2>What designers say</h2></div> <div class="quotes"></div></section> <section id="pricing" class="block"><div class="head row"><h2>Pricing</h2> <div class="toggle" role="group" aria-label="Billing period"><button>Monthly</button> <button>Yearly <em>−20%</em></button></div></div> <div class="plans"></div></section> <section id="contact" class="block"><div class="contact"><div class="head"><h2>Talk to the team</h2><p>Questions about plans, studio onboarding or style training? Send a note and a person replies within one working day.</p></div> <!></div></section></main> <footer class="foot"><p><b>Mesha</b> · Canal Basin, Coventry · hello@mesha.example</p> <p class="tiny">Layout and portraits from <a href="https://www.figma.com/community/file/1400533971357091155" rel="noopener">“Ai 3D Website Design”</a> by Muhammad Aqsam, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>. Globe data: Natural Earth. Built by <a href="https://soheilsohrabi.com">Soheil Sohrabi</a>.</p></footer></div>',1);function U6(n,e){oo(e,!0);let t,i=Vt(0),r=!1,s=0;function a(Q){r=!0,s=t.clientWidth-56,t.setPointerCapture(Q.pointerId)}function o(Q){r&&gt(i,Math.max(0,Math.min(s,Q.clientX-t.getBoundingClientRect().left-28)),!0)}function l(){r&&(r=!1,ce(i)>s*.8?(gt(i,s,!0),c(),setTimeout(()=>gt(i,0),900)):gt(i,0))}const c=()=>document.getElementById("demo").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});let u=Vt(!1);const f=[{name:"Starter",m:0,desc:"For trying ideas",items:["20 generations a month","OBJ export","Community licence"]},{name:"Pro",m:18,desc:"For solo designers",items:["600 generations a month","OBJ, GLB and FBX export","Quad retopology","Commercial licence"],hot:!0},{name:"Studio",m:49,desc:"For teams of up to 10",items:["Unlimited generations","Shared asset library","Style training on your models","Priority support"]}],d=Q=>Q.m===0?"£0":"£"+(ce(u)?Math.round(Q.m*.8):Q.m),p=[{img:"amir",name:"Amir Qureshi",role:"Indie developer, Leeds",q:"I blocked out every prop for our first level in an afternoon. The quad topology means I can actually rig what comes out."},{img:"freya",name:"Freya Lindqvist",role:"Product designer, Malmö",q:"We use it for packaging mock-ups before a single sample is cut. Clients see the shape in the first meeting."},{img:"callum",name:"Callum Reid",role:"3D artist, Glasgow",q:"It does the boring 70% and leaves me the sculpting. My turnaround on background assets halved."},{img:"marco",name:"Marco Bellini",role:"Art director, Milan",q:"Style training on our own library was the reason we switched. The output already looks like our game."}];let _=Vt(""),g=Vt("");function m(Q){Q.preventDefault();const $=new FormData(Q.currentTarget);if(!String($.get("name")).trim())return gt(g,"Please add your name.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String($.get("email"))))return gt(g,"That email address looks incomplete.");if(String($.get("msg")).trim().length<10)return gt(g,"Tell us a little more, at least ten characters.");gt(g,"");const ue=JSON.parse(localStorage.getItem("mesha-messages")||"[]");ue.push({...Object.fromEntries($),at:Date.now()}),localStorage.setItem("mesha-messages",JSON.stringify(ue)),gt(_,String($.get("name")).split(" ")[0],!0),Q.currentTarget.reset()}var h=D6(),S=We(Nd(h),2),E=We(ut(S),2),y=ut(E),R=We(ut(y),2),A=ut(R),w=ut(A);v6(w,{});var L=We(R,2),T=We(ut(L),2),x=We(ut(T));Ur(x,21,()=>p,Dr,(Q,$)=>{var ue=b6();yn(()=>ta(ue,"src",`/img/${ce($).img??""}.webp`)),cn(Q,ue)});var P=We(L,2),H=ut(P),B=We(H,2);kc(P,Q=>t=Q,()=>t);var W=We(y,2),Y=We(ut(W),2);T6(Y,{});var G=We(W,4),j=We(ut(G),2);Ur(j,21,()=>p,Dr,(Q,$)=>{var ue=A6(),_e=ut(ue),De=Ut(_e),C=We(_e,2),at=ut(C),Re=We(at),Be=ut(Re),Ee=Ut(Be,!0),it=We(Be,1,!0);yn(()=>{Rt(De,`“${ce($).q??""}”`),ta(at,"src",`/img/${ce($).img??""}.webp`),Rt(Ee,ce($).name),Rt(it,ce($).role)}),cn(Q,ue)});var F=We(G,2),ne=ut(F),ae=We(ut(ne),2),ve=ut(ae),Ie=We(ve,2),je=We(ne,2);Ur(je,21,()=>f,Dr,(Q,$)=>{var ue=C6();let _e;var De=ut(ue),C=Ut(De,!0),at=We(De),Re=Ut(at,!0),Be=We(at,2),Ee=ut(Be),it=Ut(Ee,!0),be=We(Ee),b=Ut(be,!0),v=We(Be,2);{var O=se=>{var pe=w6(),qe=Ut(pe);yn(re=>Rt(qe,`Billed £${re??""} a year`),[()=>Math.round(ce($).m*.8)*12]),cn(se,pe)};Dl(v,se=>{ce(u)&&ce($).m&&se(O)})}var J=We(v,2);Ur(J,21,()=>ce($).items,Dr,(se,pe)=>{var qe=R6(),re=Ut(qe,!0);yn(()=>Rt(re,ce(pe))),cn(se,qe)});var ee=We(J,2);let q;var Ae=Ut(ee,!0);yn(se=>{_e=Il(ue,1,"plan",null,_e,{hot:ce($).hot}),Rt(C,ce($).name),Rt(Re,ce($).desc),Rt(it,se),Rt(b,ce($).m?"/ month":"forever"),q=Il(ee,1,"btn",null,q,{ghost:!ce($).hot}),Rt(Ae,ce($).m?`Start ${ce($).name}`:"Start free")},[()=>d(ce($))]),cn(Q,ue)});var X=We(F,2),ie=ut(X),Se=We(ut(ie),2);{var oe=Q=>{var $=P6(),ue=ut($),_e=Ut(ue),De=We(ue,2);yn(()=>Rt(_e,`Thanks, ${ce(_)??""}.`)),ai("click",De,()=>gt(_,"")),cn(Q,$)},Ce=Q=>{var $=L6(),ue=We(ut($),6),_e=Ut(ue,!0);yn(()=>Rt(_e,ce(g))),Rl("submit",$,m),cn(Q,$)};Dl(Se,Q=>{ce(_)?Q(oe):Q(Ce,-1)})}yn(()=>{Ru(H,`transform:translateX(${ce(i)??""}px)`),Ru(B,`opacity:${1-ce(i)/300}`),ta(ve,"aria-pressed",!ce(u)),ta(Ie,"aria-pressed",ce(u))}),ai("pointerdown",P,a),ai("pointermove",P,o),ai("pointerup",P,l),Rl("pointercancel",P,l),ai("click",H,c),ai("click",ve,()=>gt(u,!1)),ai("click",Ie,()=>gt(u,!0)),cn(n,h),lo()}Hf(["pointerdown","pointermove","pointerup","click"]);Cp(U6,{target:document.getElementById("app")});
