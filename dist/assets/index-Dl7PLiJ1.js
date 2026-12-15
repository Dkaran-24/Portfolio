var _s=o=>{throw TypeError(o)};var Ol=(o,e,r)=>e.has(o)||_s("Cannot "+r);var xs=(o,e,r)=>e.has(o)?_s("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(o):e.set(o,r);var ze=(o,e,r)=>(Ol(o,e,"access private method"),r);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&t(a)}).observe(document,{childList:!0,subtree:!0});function r(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function t(i){if(i.ep)return;i.ep=!0;const n=r(i);fetch(i.href,n)}})();function nr(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function oo(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Pt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Zi={duration:.5,overwrite:!1,delay:0},Xa,Fe,le,Dt=1e8,ie=1/Dt,ya=Math.PI*2,Ll=ya/4,Bl=0,lo=Math.sqrt,$l=Math.cos,Fl=Math.sin,Ie=function(e){return typeof e=="string"},_e=function(e){return typeof e=="function"},fr=function(e){return typeof e=="number"},Ha=function(e){return typeof e>"u"},Jt=function(e){return typeof e=="object"},ut=function(e){return e!==!1},Ya=function(){return typeof window<"u"},mn=function(e){return _e(e)||Ie(e)},co=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Qe=Array.isArray,Ul=/random\([^)]+\)/g,Nl=/,\s*/g,vs=/(?:-?\.?\d|\.)+/gi,fo=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ui=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,aa=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,uo=/[+-]=-?[.\d]+/,Vl=/[^,'"\[\]\s]+/gi,Xl=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ue,Yt,ba,Wa,zt={},Un={},po,ho=function(e){return(Un=bi(e,zt))&&mt},Ga=function(e,r){return console.warn("Invalid property",e,"set to",r,"Missing plugin? gsap.registerPlugin()")},en=function(e,r){return!r&&console.warn(e)},mo=function(e,r){return e&&(zt[e]=r)&&Un&&(Un[e]=r)||zt},tn=function(){return 0},Hl={suppressEvents:!0,isStart:!0,kill:!1},Cn={suppressEvents:!0,kill:!1},Yl={suppressEvents:!0},qa={},Tr=[],wa={},go,bt={},sa={},ys=30,En=[],Ka="",Qa=function(e){var r=e[0],t,i;if(Jt(r)||_e(r)||(e=[e]),!(t=(r._gsap||{}).harness)){for(i=En.length;i--&&!En[i].targetTest(r););t=En[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Bo(e[i],t)))||e.splice(i,1);return e},Hr=function(e){return e._gsap||Qa(Rt(e))[0]._gsap},_o=function(e,r,t){return(t=e[r])&&_e(t)?e[r]():Ha(t)&&e.getAttribute&&e.getAttribute(r)||t},dt=function(e,r){return(e=e.split(",")).forEach(r)||e},be=function(e){return Math.round(e*1e5)/1e5||0},fe=function(e){return Math.round(e*1e7)/1e7||0},hi=function(e,r){var t=r.charAt(0),i=parseFloat(r.substr(2));return e=parseFloat(e),t==="+"?e+i:t==="-"?e-i:t==="*"?e*i:e/i},Wl=function(e,r){for(var t=r.length,i=0;e.indexOf(r[i])<0&&++i<t;);return i<t},Nn=function(){var e=Tr.length,r=Tr.slice(0),t,i;for(wa={},Tr.length=0,t=0;t<e;t++)i=r[t],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Ja=function(e){return!!(e._initted||e._startAt||e.add)},xo=function(e,r,t,i){Tr.length&&!Fe&&Nn(),e.render(r,t,!!(Fe&&r<0&&Ja(e))),Tr.length&&!Fe&&Nn()},vo=function(e){var r=parseFloat(e);return(r||r===0)&&(e+"").match(Vl).length<2?r:Ie(e)?e.trim():e},yo=function(e){return e},Ct=function(e,r){for(var t in r)t in e||(e[t]=r[t]);return e},Gl=function(e){return function(r,t){for(var i in t)i in r||i==="duration"&&e||i==="ease"||(r[i]=t[i])}},bi=function(e,r){for(var t in r)e[t]=r[t];return e},bs=function o(e,r){for(var t in r)t!=="__proto__"&&t!=="constructor"&&t!=="prototype"&&(e[t]=Jt(r[t])?o(e[t]||(e[t]={}),r[t]):r[t]);return e},Vn=function(e,r){var t={},i;for(i in e)i in r||(t[i]=e[i]);return t},Ni=function(e){var r=e.parent||ue,t=e.keyframes?Gl(Qe(e.keyframes)):Ct;if(ut(e.inherit))for(;r;)t(e,r.vars.defaults),r=r.parent||r._dp;return e},ql=function(e,r){for(var t=e.length,i=t===r.length;i&&t--&&e[t]===r[t];);return t<0},bo=function(e,r,t,i,n){var a=e[i],s;if(n)for(s=r[n];a&&a[n]>s;)a=a._prev;return a?(r._next=a._next,a._next=r):(r._next=e[t],e[t]=r),r._next?r._next._prev=r:e[i]=r,r._prev=a,r.parent=r._dp=e,r},ea=function(e,r,t,i){t===void 0&&(t="_first"),i===void 0&&(i="_last");var n=r._prev,a=r._next;n?n._next=a:e[t]===r&&(e[t]=a),a?a._prev=n:e[i]===r&&(e[i]=n),r._next=r._prev=r.parent=null},Cr=function(e,r){e.parent&&(!r||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Yr=function(e,r){if(e&&(!r||r._end>e._dur||r._start<0))for(var t=e;t;)t._dirty=1,t=t.parent;return e},Kl=function(e){for(var r=e.parent;r&&r.parent;)r._dirty=1,r.totalDuration(),r=r.parent;return e},ka=function(e,r,t,i){return e._startAt&&(Fe?e._startAt.revert(Cn):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(r,!0,i))},Ql=function o(e){return!e||e._ts&&o(e.parent)},ws=function(e){return e._repeat?wi(e._tTime,e=e.duration()+e._rDelay)*e:0},wi=function(e,r){var t=Math.floor(e=fe(e/r));return e&&t===e?t-1:t},Xn=function(e,r){return(e-r._start)*r._ts+(r._ts>=0?0:r._dirty?r.totalDuration():r._tDur)},ta=function(e){return e._end=fe(e._start+(e._tDur/Math.abs(e._ts||e._rts||ie)||0))},ra=function(e,r){var t=e._dp;return t&&t.smoothChildTiming&&e._ts&&(e._start=fe(t._time-(e._ts>0?r/e._ts:((e._dirty?e.totalDuration():e._tDur)-r)/-e._ts)),ta(e),t._dirty||Yr(t,e)),e},wo=function(e,r){var t;if((r._time||!r._dur&&r._initted||r._start<e._time&&(r._dur||!r.add))&&(t=Xn(e.rawTime(),r),(!r._dur||un(0,r.totalDuration(),t)-r._tTime>ie)&&r.render(t,!0)),Yr(e,r)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(t=e;t._dp;)t.rawTime()>=0&&t.totalTime(t._tTime),t=t._dp;e._zTime=-ie}},Gt=function(e,r,t,i){return r.parent&&Cr(r),r._start=fe((fr(t)?t:!t&&Hn(r)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:t||e!==ue?Mt(e,t,r):e._time)+r._delay),r._end=fe(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),bo(e,r,"_first","_last",e._sort?"_start":0),Hn(r)||(e._recent=r),i||wo(e,r),e._ts<0&&ra(e,e._tTime),e},ko=function(e,r){return(zt.ScrollTrigger||Ga("scrollTrigger",r))&&zt.ScrollTrigger.create(r,e)},To=function(e,r,t,i,n){if(es(e,r,n),!e._initted)return 1;if(!t&&e._pt&&!Fe&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&go!==kt.frame)return Tr.push(e),e._lazy=[n,i],1},Jl=function o(e){var r=e.parent;return r&&r._ts&&r._initted&&!r._lock&&(r.rawTime()<0||o(r))},Hn=function(e){var r=e.data;return r==="isFromStart"||r==="isStart"},Zl=function(e,r,t,i){var n=e.ratio,a=r<0||!r&&(!e._start&&Jl(e)&&!(!e._initted&&Hn(e))||(e._ts<0||e._dp._ts<0)&&!Hn(e))?0:1,s=e._rDelay,l=0,f,c,d;if(s&&e._repeat&&(l=un(0,e._tDur,r),c=wi(l,s),e._yoyo&&c&1&&(a=1-a),c!==wi(e._tTime,s)&&(n=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==n||Fe||i||e._zTime===ie||!r&&e._zTime){if(!e._initted&&To(e,r,i,t,l))return;for(d=e._zTime,e._zTime=r||(t?ie:0),t||(t=r&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,f=e._pt;f;)f.r(a,f.d),f=f._next;r<0&&ka(e,r,t,!0),e._onUpdate&&!t&&Tt(e,"onUpdate"),l&&e._repeat&&!t&&e.parent&&Tt(e,"onRepeat"),(r>=e._tDur||r<0)&&e.ratio===a&&(a&&Cr(e,1),!t&&!Fe&&(Tt(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=r)},ec=function(e,r,t){var i;if(t>r)for(i=e._first;i&&i._start<=t;){if(i.data==="isPause"&&i._start>r)return i;i=i._next}else for(i=e._last;i&&i._start>=t;){if(i.data==="isPause"&&i._start<r)return i;i=i._prev}},ki=function(e,r,t,i){var n=e._repeat,a=fe(r)||0,s=e._tTime/e._tDur;return s&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=n?n<0?1e10:fe(a*(n+1)+e._rDelay*n):a,s>0&&!i&&ra(e,e._tTime=e._tDur*s),e.parent&&ta(e),t||Yr(e.parent,e),e},ks=function(e){return e instanceof ct?Yr(e):ki(e,e._dur)},tc={_start:0,endTime:tn,totalDuration:tn},Mt=function o(e,r,t){var i=e.labels,n=e._recent||tc,a=e.duration()>=Dt?n.endTime(!1):e._dur,s,l,f;return Ie(r)&&(isNaN(r)||r in i)?(l=r.charAt(0),f=r.substr(-1)==="%",s=r.indexOf("="),l==="<"||l===">"?(s>=0&&(r=r.replace(/=/,"")),(l==="<"?n._start:n.endTime(n._repeat>=0))+(parseFloat(r.substr(1))||0)*(f?(s<0?n:t).totalDuration()/100:1)):s<0?(r in i||(i[r]=a),i[r]):(l=parseFloat(r.charAt(s-1)+r.substr(s+1)),f&&t&&(l=l/100*(Qe(t)?t[0]:t).totalDuration()),s>1?o(e,r.substr(0,s-1),t)+l:a+l)):r==null?a:+r},Vi=function(e,r,t){var i=fr(r[1]),n=(i?2:1)+(e<2?0:1),a=r[n],s,l;if(i&&(a.duration=r[1]),a.parent=t,e){for(s=a,l=t;l&&!("immediateRender"in s);)s=l.vars.defaults||{},l=ut(l.vars.inherit)&&l.parent;a.immediateRender=ut(s.immediateRender),e<2?a.runBackwards=1:a.startAt=r[n-1]}return new Se(r[0],a,r[n+1])},jr=function(e,r){return e||e===0?r(e):r},un=function(e,r,t){return t<e?e:t>r?r:t},qe=function(e,r){return!Ie(e)||!(r=Xl.exec(e))?"":r[1]},rc=function(e,r,t){return jr(t,function(i){return un(e,r,i)})},Ta=[].slice,So=function(e,r){return e&&Jt(e)&&"length"in e&&(!r&&!e.length||e.length-1 in e&&Jt(e[0]))&&!e.nodeType&&e!==Yt},ic=function(e,r,t){return t===void 0&&(t=[]),e.forEach(function(i){var n;return Ie(i)&&!r||So(i,1)?(n=t).push.apply(n,Rt(i)):t.push(i)})||t},Rt=function(e,r,t){return le&&!r&&le.selector?le.selector(e):Ie(e)&&!t&&(ba||!Ti())?Ta.call((r||Wa).querySelectorAll(e),0):Qe(e)?ic(e,t):So(e)?Ta.call(e,0):e?[e]:[]},Sa=function(e){return e=Rt(e)[0]||en("Invalid scope")||{},function(r){var t=e.current||e.nativeElement||e;return Rt(r,t.querySelectorAll?t:t===e?en("Invalid scope")||Wa.createElement("div"):e)}},Po=function(e){return e.sort(function(){return .5-Math.random()})},zo=function(e){if(_e(e))return e;var r=Jt(e)?e:{each:e},t=Wr(r.ease),i=r.from||0,n=parseFloat(r.base)||0,a={},s=i>0&&i<1,l=isNaN(i)||s,f=r.axis,c=i,d=i;return Ie(i)?c=d={center:.5,edges:.5,end:1}[i]||0:!s&&l&&(c=i[0],d=i[1]),function(p,u,m){var h=(m||r).length,x=a[h],_,v,S,w,P,M,b,E,y;if(!x){if(y=r.grid==="auto"?0:(r.grid||[1,Dt])[1],!y){for(b=-Dt;b<(b=m[y++].getBoundingClientRect().left)&&y<h;);y<h&&y--}for(x=a[h]=[],_=l?Math.min(y,h)*c-.5:i%y,v=y===Dt?0:l?h*d/y-.5:i/y|0,b=0,E=Dt,M=0;M<h;M++)S=M%y-_,w=v-(M/y|0),x[M]=P=f?Math.abs(f==="y"?w:S):lo(S*S+w*w),P>b&&(b=P),P<E&&(E=P);i==="random"&&Po(x),x.max=b-E,x.min=E,x.v=h=(parseFloat(r.amount)||parseFloat(r.each)*(y>h?h-1:f?f==="y"?h/y:y:Math.max(y,h/y))||0)*(i==="edges"?-1:1),x.b=h<0?n-h:n,x.u=qe(r.amount||r.each)||0,t=t&&h<0?gc(t):t}return h=(x[p]-x.min)/x.max||0,fe(x.b+(t?t(h):h)*x.v)+x.u}},Pa=function(e){var r=Math.pow(10,((e+"").split(".")[1]||"").length);return function(t){var i=fe(Math.round(parseFloat(t)/e)*e*r);return(i-i%1)/r+(fr(t)?0:qe(t))}},Co=function(e,r){var t=Qe(e),i,n;return!t&&Jt(e)&&(i=t=e.radius||Dt,e.values?(e=Rt(e.values),(n=!fr(e[0]))&&(i*=i)):e=Pa(e.increment)),jr(r,t?_e(e)?function(a){return n=e(a),Math.abs(n-a)<=i?n:a}:function(a){for(var s=parseFloat(n?a.x:a),l=parseFloat(n?a.y:0),f=Dt,c=0,d=e.length,p,u;d--;)n?(p=e[d].x-s,u=e[d].y-l,p=p*p+u*u):p=Math.abs(e[d]-s),p<f&&(f=p,c=d);return c=!i||f<=i?e[c]:a,n||c===a||fr(a)?c:c+qe(a)}:Pa(e))},Eo=function(e,r,t,i){return jr(Qe(e)?!r:t===!0?!!(t=0):!i,function(){return Qe(e)?e[~~(Math.random()*e.length)]:(t=t||1e-5)&&(i=t<1?Math.pow(10,(t+"").length-2):1)&&Math.floor(Math.round((e-t/2+Math.random()*(r-e+t*.99))/t)*t*i)/i})},nc=function(){for(var e=arguments.length,r=new Array(e),t=0;t<e;t++)r[t]=arguments[t];return function(i){return r.reduce(function(n,a){return a(n)},i)}},ac=function(e,r){return function(t){return e(parseFloat(t))+(r||qe(t))}},sc=function(e,r,t){return Ao(e,r,0,1,t)},Mo=function(e,r,t){return jr(t,function(i){return e[~~r(i)]})},oc=function o(e,r,t){var i=r-e;return Qe(e)?Mo(e,o(0,e.length),r):jr(t,function(n){return(i+(n-e)%i)%i+e})},lc=function o(e,r,t){var i=r-e,n=i*2;return Qe(e)?Mo(e,o(0,e.length-1),r):jr(t,function(a){return a=(n+(a-e)%n)%n||0,e+(a>i?n-a:a)})},rn=function(e){return e.replace(Ul,function(r){var t=r.indexOf("[")+1,i=r.substring(t||7,t?r.indexOf("]"):r.length-1).split(Nl);return Eo(t?i:+i[0],t?0:+i[1],+i[2]||1e-5)})},Ao=function(e,r,t,i,n){var a=r-e,s=i-t;return jr(n,function(l){return t+((l-e)/a*s||0)})},cc=function o(e,r,t,i){var n=isNaN(e+r)?0:function(u){return(1-u)*e+u*r};if(!n){var a=Ie(e),s={},l,f,c,d,p;if(t===!0&&(i=1)&&(t=null),a)e={p:e},r={p:r};else if(Qe(e)&&!Qe(r)){for(c=[],d=e.length,p=d-2,f=1;f<d;f++)c.push(o(e[f-1],e[f]));d--,n=function(m){m*=d;var h=Math.min(p,~~m);return c[h](m-h)},t=r}else i||(e=bi(Qe(e)?[]:{},e));if(!c){for(l in r)Za.call(s,e,l,"get",r[l]);n=function(m){return is(m,s)||(a?e.p:e)}}}return jr(t,n)},Ts=function(e,r,t){var i=e.labels,n=Dt,a,s,l;for(a in i)s=i[a]-r,s<0==!!t&&s&&n>(s=Math.abs(s))&&(l=a,n=s);return l},Tt=function(e,r,t){var i=e.vars,n=i[r],a=le,s=e._ctx,l,f,c;if(n)return l=i[r+"Params"],f=i.callbackScope||e,t&&Tr.length&&Nn(),s&&(le=s),c=l?n.apply(f,l):n.call(f),le=a,c},Ri=function(e){return Cr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Fe),e.progress()<1&&Tt(e,"onInterrupt"),e},di,jo=[],Do=function(e){if(e)if(e=!e.name&&e.default||e,Ya()||e.headless){var r=e.name,t=_e(e),i=r&&!t&&e.init?function(){this._props=[]}:e,n={init:tn,render:is,add:Za,kill:Pc,modifier:Sc,rawVars:0},a={targetTest:0,get:0,getSetter:rs,aliases:{},register:0};if(Ti(),e!==i){if(bt[r])return;Ct(i,Ct(Vn(e,n),a)),bi(i.prototype,bi(n,Vn(e,a))),bt[i.prop=r]=i,e.targetTest&&(En.push(i),qa[r]=1),r=(r==="css"?"CSS":r.charAt(0).toUpperCase()+r.substr(1))+"Plugin"}mo(r,i),e.register&&e.register(mt,i,pt)}else jo.push(e)},se=255,Ii={aqua:[0,se,se],lime:[0,se,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,se],navy:[0,0,128],white:[se,se,se],olive:[128,128,0],yellow:[se,se,0],orange:[se,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[se,0,0],pink:[se,192,203],cyan:[0,se,se],transparent:[se,se,se,0]},oa=function(e,r,t){return e+=e<0?1:e>1?-1:0,(e*6<1?r+(t-r)*e*6:e<.5?t:e*3<2?r+(t-r)*(2/3-e)*6:r)*se+.5|0},Ro=function(e,r,t){var i=e?fr(e)?[e>>16,e>>8&se,e&se]:0:Ii.black,n,a,s,l,f,c,d,p,u,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ii[e])i=Ii[e];else if(e.charAt(0)==="#"){if(e.length<6&&(n=e.charAt(1),a=e.charAt(2),s=e.charAt(3),e="#"+n+n+a+a+s+s+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&se,i&se,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&se,e&se]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(vs),!r)l=+i[0]%360/360,f=+i[1]/100,c=+i[2]/100,a=c<=.5?c*(f+1):c+f-c*f,n=c*2-a,i.length>3&&(i[3]*=1),i[0]=oa(l+1/3,n,a),i[1]=oa(l,n,a),i[2]=oa(l-1/3,n,a);else if(~e.indexOf("="))return i=e.match(fo),t&&i.length<4&&(i[3]=1),i}else i=e.match(vs)||Ii.transparent;i=i.map(Number)}return r&&!m&&(n=i[0]/se,a=i[1]/se,s=i[2]/se,d=Math.max(n,a,s),p=Math.min(n,a,s),c=(d+p)/2,d===p?l=f=0:(u=d-p,f=c>.5?u/(2-d-p):u/(d+p),l=d===n?(a-s)/u+(a<s?6:0):d===a?(s-n)/u+2:(n-a)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(f*100+.5),i[2]=~~(c*100+.5)),t&&i.length<4&&(i[3]=1),i},Io=function(e){var r=[],t=[],i=-1;return e.split(Sr).forEach(function(n){var a=n.match(ui)||[];r.push.apply(r,a),t.push(i+=a.length+1)}),r.c=t,r},Ss=function(e,r,t){var i="",n=(e+i).match(Sr),a=r?"hsla(":"rgba(",s=0,l,f,c,d;if(!n)return e;if(n=n.map(function(p){return(p=Ro(p,r,1))&&a+(r?p[0]+","+p[1]+"%,"+p[2]+"%,"+p[3]:p.join(","))+")"}),t&&(c=Io(e),l=t.c,l.join(i)!==c.c.join(i)))for(f=e.replace(Sr,"1").split(ui),d=f.length-1;s<d;s++)i+=f[s]+(~l.indexOf(s)?n.shift()||a+"0,0,0,0)":(c.length?c:n.length?n:t).shift());if(!f)for(f=e.split(Sr),d=f.length-1;s<d;s++)i+=f[s]+n[s];return i+f[d]},Sr=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ii)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),fc=/hsl[a]?\(/,Oo=function(e){var r=e.join(" "),t;if(Sr.lastIndex=0,Sr.test(r))return t=fc.test(r),e[1]=Ss(e[1],t),e[0]=Ss(e[0],t,Io(e[1])),!0},nn,kt=(function(){var o=Date.now,e=500,r=33,t=o(),i=t,n=1e3/240,a=n,s=[],l,f,c,d,p,u,m=function h(x){var _=o()-i,v=x===!0,S,w,P,M;if((_>e||_<0)&&(t+=_-r),i+=_,P=i-t,S=P-a,(S>0||v)&&(M=++d.frame,p=P-d.time*1e3,d.time=P=P/1e3,a+=S+(S>=n?0:n-S),w=1),v||(l=f(h)),w)for(u=0;u<s.length;u++)s[u](P,p,M,x)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(x){return p/(1e3/(x||60))},wake:function(){po&&(!ba&&Ya()&&(Yt=ba=window,Wa=Yt.document||{},zt.gsap=mt,(Yt.gsapVersions||(Yt.gsapVersions=[])).push(mt.version),ho(Un||Yt.GreenSockGlobals||!Yt.gsap&&Yt||{}),jo.forEach(Do)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),f=c||function(x){return setTimeout(x,a-d.time*1e3+1|0)},nn=1,m(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),nn=0,f=tn},lagSmoothing:function(x,_){e=x||1/0,r=Math.min(_||33,e)},fps:function(x){n=1e3/(x||240),a=d.time*1e3+n},add:function(x,_,v){var S=_?function(w,P,M,b){x(w,P,M,b),d.remove(S)}:x;return d.remove(x),s[v?"unshift":"push"](S),Ti(),S},remove:function(x,_){~(_=s.indexOf(x))&&s.splice(_,1)&&u>=_&&u--},_listeners:s},d})(),Ti=function(){return!nn&&kt.wake()},Q={},uc=/^[\d.\-M][\d.\-,\s]/,dc=/["']/g,pc=function(e){for(var r={},t=e.substr(1,e.length-3).split(":"),i=t[0],n=1,a=t.length,s,l,f;n<a;n++)l=t[n],s=n!==a-1?l.lastIndexOf(","):l.length,f=l.substr(0,s),r[i]=isNaN(f)?f.replace(dc,"").trim():+f,i=l.substr(s+1).trim();return r},hc=function(e){var r=e.indexOf("(")+1,t=e.indexOf(")"),i=e.indexOf("(",r);return e.substring(r,~i&&i<t?e.indexOf(")",t+1):t)},mc=function(e){var r=(e+"").split("("),t=Q[r[0]];return t&&r.length>1&&t.config?t.config.apply(null,~e.indexOf("{")?[pc(r[1])]:hc(e).split(",").map(vo)):Q._CE&&uc.test(e)?Q._CE("",e):t},gc=function(e){return function(r){return 1-e(1-r)}},Wr=function(e,r){return e&&(_e(e)?e:Q[e]||mc(e))||r},ti=function(e,r,t,i){t===void 0&&(t=function(l){return 1-r(1-l)}),i===void 0&&(i=function(l){return l<.5?r(l*2)/2:1-r((1-l)*2)/2});var n={easeIn:r,easeOut:t,easeInOut:i},a;return dt(e,function(s){Q[s]=zt[s]=n,Q[a=s.toLowerCase()]=t;for(var l in n)Q[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Q[s+"."+l]=n[l]}),n},Lo=function(e){return function(r){return r<.5?(1-e(1-r*2))/2:.5+e((r-.5)*2)/2}},la=function o(e,r,t){var i=r>=1?r:1,n=(t||(e?.3:.45))/(r<1?r:1),a=n/ya*(Math.asin(1/i)||0),s=function(c){return c===1?1:i*Math.pow(2,-10*c)*Fl((c-a)*n)+1},l=e==="out"?s:e==="in"?function(f){return 1-s(1-f)}:Lo(s);return n=ya/n,l.config=function(f,c){return o(e,f,c)},l},ca=function o(e,r){r===void 0&&(r=1.70158);var t=function(a){return a?--a*a*((r+1)*a+r)+1:0},i=e==="out"?t:e==="in"?function(n){return 1-t(1-n)}:Lo(t);return i.config=function(n){return o(e,n)},i};dt("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var r=e<5?e+1:e;ti(o+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(t*2,r)/2:1-Math.pow((1-t)*2,r)/2})});Q.Linear.easeNone=Q.none=Q.Linear.easeIn;ti("Elastic",la("in"),la("out"),la());(function(o,e){var r=1/e,t=2*r,i=2.5*r,n=function(s){return s<r?o*s*s:s<t?o*Math.pow(s-1.5/e,2)+.75:s<i?o*(s-=2.25/e)*s+.9375:o*Math.pow(s-2.625/e,2)+.984375};ti("Bounce",function(a){return 1-n(1-a)},n)})(7.5625,2.75);ti("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});ti("Circ",function(o){return-(lo(1-o*o)-1)});ti("Sine",function(o){return o===1?1:-$l(o*Ll)+1});ti("Back",ca("in"),ca("out"),ca());Q.SteppedEase=Q.steps=zt.SteppedEase={config:function(e,r){e===void 0&&(e=1);var t=1/e,i=e+(r?0:1),n=r?1:0,a=1-ie;return function(s){return((i*un(0,a,s)|0)+n)*t}}};Zi.ease=Q["quad.out"];dt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return Ka+=o+","+o+"Params,"});var Bo=function(e,r){this.id=Bl++,e._gsap=this,this.target=e,this.harness=r,this.get=r?r.get:_o,this.set=r?r.getSetter:rs},an=(function(){function o(r){this.vars=r,this._delay=+r.delay||0,(this._repeat=r.repeat===1/0?-2:r.repeat||0)&&(this._rDelay=r.repeatDelay||0,this._yoyo=!!r.yoyo||!!r.yoyoEase),this._ts=1,ki(this,+r.duration,1,1),this.data=r.data,le&&(this._ctx=le,le.data.push(this)),nn||kt.wake()}var e=o.prototype;return e.delay=function(t){return t||t===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},e.duration=function(t){return arguments.length?this.totalDuration(this._repeat>0?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},e.totalDuration=function(t){return arguments.length?(this._dirty=0,ki(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(t,i){if(Ti(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(ra(this,t),!n._dp||n.parent||wo(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&t<this._tDur||this._ts<0&&t>0||!this._tDur&&!t)&&Gt(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ie||!this._initted&&this._dur&&t||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),xo(this,t,i)),this},e.time=function(t,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+ws(this))%(this._dur+this._rDelay)||(t?this._dur:0),i):this._time},e.totalProgress=function(t,i){return arguments.length?this.totalTime(this.totalDuration()*t,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(t,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-t:t)+ws(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(t,i){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*n,i):this._repeat?wi(this._tTime,n)+1:1},e.timeScale=function(t,i){if(!arguments.length)return this._rts===-ie?0:this._rts;if(this._rts===t)return this;var n=this.parent&&this._ts?Xn(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+t||0,this._ts=this._ps||t===-ie?0:this._rts;var s=this.totalDuration();return(a!==this._rts<0||n>0&&n<s)&&this.totalTime(un(-Math.abs(this._delay),s,n),i!==!1),ta(this),Kl(this)},e.paused=function(t){if(!arguments.length)return this._ps;if(this._ps!==t)if(this._ps=t,t)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ti(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==ie,a;if(n)for(this._tTime-=ie,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+ie){n=!1;break}a=a._next}this.totalTime(i,n)}return this},e.startTime=function(t){if(arguments.length){this._start=fe(t);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Gt(i,this,this._start-this._delay),this}return this._start},e.endTime=function(t){return this._start+(ut(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(t){var i=this.parent||this._dp;return i?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Xn(i.rawTime(t),this):this._tTime:this._tTime},e.revert=function(t){t===void 0&&(t=Yl);var i=Fe;return Fe=t,Ja(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),this.data!=="nested"&&t.kill!==!1&&this.kill(),Fe=i,this},e.globalTime=function(t){for(var i=this,n=arguments.length?t:i.rawTime();i;)n=i._start+n/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(t):n},e.repeat=function(t){return arguments.length?(this._repeat=t===1/0?-2:t,ks(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(t){if(arguments.length){var i=this._time;return this._rDelay=t,ks(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(t){return arguments.length?(this._yoyo=t,this):this._yoyo},e.seek=function(t,i){return this.totalTime(Mt(this,t),ut(i))},e.restart=function(t,i){return this.play().totalTime(t?-this._delay:0,ut(i)),this._dur||(this._zTime=-ie),this},e.play=function(t,i){return t!=null&&this.seek(t,i),this.reversed(!1).paused(!1)},e.reverse=function(t,i){return t!=null&&this.seek(t||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(t,i){return t!=null&&this.seek(t,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-ie:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-ie,this},e.isActive=function(){var t=this.parent||this._dp,i=this._start,n;return!!(!t||this._ts&&this._initted&&t.isActive()&&(n=t.rawTime(!0))>=i&&n<this.endTime(!0)-ie)},e.eventCallback=function(t,i,n){var a=this.vars;return arguments.length>1?(i?(a[t]=i,n&&(a[t+"Params"]=n),t==="onUpdate"&&(this._onUpdate=i)):delete a[t],this):a[t]},e.then=function(t){var i=this,n=i._prom;return new Promise(function(a){var s=_e(t)?t:yo,l=function(){var c=i.then;i.then=null,n&&n(),_e(s)&&(s=s(i))&&(s.then||s===i)&&(i.then=c),a(s),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ri(this)},o})();Ct(an.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ie,_prom:0,_ps:!1,_rts:1});var ct=(function(o){oo(e,o);function e(t,i){var n;return t===void 0&&(t={}),n=o.call(this,t)||this,n.labels={},n.smoothChildTiming=!!t.smoothChildTiming,n.autoRemoveChildren=!!t.autoRemoveChildren,n._sort=ut(t.sortChildren),ue&&Gt(t.parent||ue,nr(n),i),t.reversed&&n.reverse(),t.paused&&n.paused(!0),t.scrollTrigger&&ko(nr(n),t.scrollTrigger),n}var r=e.prototype;return r.to=function(i,n,a){return Vi(0,arguments,this),this},r.from=function(i,n,a){return Vi(1,arguments,this),this},r.fromTo=function(i,n,a,s){return Vi(2,arguments,this),this},r.set=function(i,n,a){return n.duration=0,n.parent=this,Ni(n).repeatDelay||(n.repeat=0),n.immediateRender=!!n.immediateRender,new Se(i,n,Mt(this,a),1),this},r.call=function(i,n,a){return Gt(this,Se.delayedCall(0,i,n),a)},r.staggerTo=function(i,n,a,s,l,f,c){return a.duration=n,a.stagger=a.stagger||s,a.onComplete=f,a.onCompleteParams=c,a.parent=this,new Se(i,a,Mt(this,l)),this},r.staggerFrom=function(i,n,a,s,l,f,c){return a.runBackwards=1,Ni(a).immediateRender=ut(a.immediateRender),this.staggerTo(i,n,a,s,l,f,c)},r.staggerFromTo=function(i,n,a,s,l,f,c,d){return s.startAt=a,Ni(s).immediateRender=ut(s.immediateRender),this.staggerTo(i,n,s,l,f,c,d)},r.render=function(i,n,a){var s=this._time,l=this._dirty?this.totalDuration():this._tDur,f=this._dur,c=i<=0?0:fe(i),d=this._zTime<0!=i<0&&(this._initted||!f),p,u,m,h,x,_,v,S,w,P,M,b;if(this!==ue&&c>l&&i>=0&&(c=l),c!==this._tTime||a||d){if(s!==this._time&&f&&(c+=this._time-s,i+=this._time-s),p=c,w=this._start,S=this._ts,_=!S,d&&(f||(s=this._zTime),(i||!n)&&(this._zTime=i)),this._repeat){if(M=this._yoyo,x=f+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(x*100+i,n,a);if(p=fe(c%x),c===l?(h=this._repeat,p=f):(P=fe(c/x),h=~~P,h&&h===P&&(p=f,h--),p>f&&(p=f)),P=wi(this._tTime,x),!s&&this._tTime&&P!==h&&this._tTime-P*x-this._dur<=0&&(P=h),M&&h&1&&(p=f-p,b=1),h!==P&&!this._lock){var E=M&&P&1,y=E===(M&&h&1);if(h<P&&(E=!E),s=E?0:c%f?f:c,this._lock=1,this.render(s||(b?0:fe(h*x)),n,!f)._lock=0,this._tTime=c,!n&&this.parent&&Tt(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,P=h),s&&s!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(f=this._dur,l=this._tDur,y&&(this._lock=2,s=E?f:-1e-4,this.render(s,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=ec(this,fe(s),fe(p)),v&&(c-=p-(p=v._start))),this._tTime=c,this._time=p,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,s=0),!s&&c&&f&&!n&&!P&&(Tt(this,"onStart"),this._tTime!==c))return this;if(p>=s&&i>=0)for(u=this._first;u;){if(m=u._next,(u._act||p>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,n,a);if(u.render(u._ts>0?(p-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(p-u._start)*u._ts,n,a),p!==this._time||!this._ts&&!_){v=0,m&&(c+=this._zTime=-ie);break}}u=m}else{u=this._last;for(var T=i<0?i:p;u;){if(m=u._prev,(u._act||T<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,n,a);if(u.render(u._ts>0?(T-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(T-u._start)*u._ts,n,a||Fe&&Ja(u)),p!==this._time||!this._ts&&!_){v=0,m&&(c+=this._zTime=T?-ie:ie);break}}u=m}}if(v&&!n&&(this.pause(),v.render(p>=s?0:-ie)._zTime=p>=s?1:-1,this._ts))return this._start=w,ta(this),this.render(i,n,a);this._onUpdate&&!n&&Tt(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&s)&&(w===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!f)&&(c===l&&this._ts>0||!c&&this._ts<0)&&Cr(this,1),!n&&!(i<0&&!s)&&(c||s||!l)&&(Tt(this,c===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},r.add=function(i,n){var a=this;if(fr(n)||(n=Mt(this,n,i)),!(i instanceof an)){if(Qe(i))return i.forEach(function(s){return a.add(s,n)}),this;if(Ie(i))return this.addLabel(i,n);if(_e(i))i=Se.delayedCall(0,i);else return this}return this!==i?Gt(this,i,n):this},r.getChildren=function(i,n,a,s){i===void 0&&(i=!0),n===void 0&&(n=!0),a===void 0&&(a=!0),s===void 0&&(s=-Dt);for(var l=[],f=this._first;f;)f._start>=s&&(f instanceof Se?n&&l.push(f):(a&&l.push(f),i&&l.push.apply(l,f.getChildren(!0,n,a)))),f=f._next;return l},r.getById=function(i){for(var n=this.getChildren(1,1,1),a=n.length;a--;)if(n[a].vars.id===i)return n[a]},r.remove=function(i){return Ie(i)?this.removeLabel(i):_e(i)?this.killTweensOf(i):(i.parent===this&&ea(this,i),i===this._recent&&(this._recent=this._last),Yr(this))},r.totalTime=function(i,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=fe(kt.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),o.prototype.totalTime.call(this,i,n),this._forcing=0,this):this._tTime},r.addLabel=function(i,n){return this.labels[i]=Mt(this,n),this},r.removeLabel=function(i){return delete this.labels[i],this},r.addPause=function(i,n,a){var s=Se.delayedCall(0,n||tn,a);return s.data="isPause",this._hasPause=1,Gt(this,s,Mt(this,i))},r.removePause=function(i){var n=this._first;for(i=Mt(this,i);n;)n._start===i&&n.data==="isPause"&&Cr(n),n=n._next},r.killTweensOf=function(i,n,a){for(var s=this.getTweensOf(i,a),l=s.length;l--;)vr!==s[l]&&s[l].kill(i,n);return this},r.getTweensOf=function(i,n){for(var a=[],s=Rt(i),l=this._first,f=fr(n),c;l;)l instanceof Se?Wl(l._targets,s)&&(f?(!vr||l._initted&&l._ts)&&l.globalTime(0)<=n&&l.globalTime(l.totalDuration())>n:!n||l.isActive())&&a.push(l):(c=l.getTweensOf(s,n)).length&&a.push.apply(a,c),l=l._next;return a},r.tweenTo=function(i,n){n=n||{};var a=this,s=Mt(a,i),l=n,f=l.startAt,c=l.onStart,d=l.onStartParams,p=l.immediateRender,u,m=Se.to(a,Ct({ease:n.ease||"none",lazy:!1,immediateRender:!1,time:s,overwrite:"auto",duration:n.duration||Math.abs((s-(f&&"time"in f?f.time:a._time))/a.timeScale())||ie,onStart:function(){if(a.pause(),!u){var x=n.duration||Math.abs((s-(f&&"time"in f?f.time:a._time))/a.timeScale());m._dur!==x&&ki(m,x,0,1).render(m._time,!0,!0),u=1}c&&c.apply(m,d||[])}},n));return p?m.render(0):m},r.tweenFromTo=function(i,n,a){return this.tweenTo(n,Ct({startAt:{time:Mt(this,i)}},a))},r.recent=function(){return this._recent},r.nextLabel=function(i){return i===void 0&&(i=this._time),Ts(this,Mt(this,i))},r.previousLabel=function(i){return i===void 0&&(i=this._time),Ts(this,Mt(this,i),1)},r.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ie)},r.shiftChildren=function(i,n,a){a===void 0&&(a=0);var s=this._first,l=this.labels,f;for(i=fe(i);s;)s._start>=a&&(s._start+=i,s._end+=i),s=s._next;if(n)for(f in l)l[f]>=a&&(l[f]+=i);return Yr(this)},r.invalidate=function(i){var n=this._first;for(this._lock=0;n;)n.invalidate(i),n=n._next;return o.prototype.invalidate.call(this,i)},r.clear=function(i){i===void 0&&(i=!0);for(var n=this._first,a;n;)a=n._next,this.remove(n),n=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Yr(this)},r.totalDuration=function(i){var n=0,a=this,s=a._last,l=Dt,f,c,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;s;)f=s._prev,s._dirty&&s.totalDuration(),c=s._start,c>l&&a._sort&&s._ts&&!a._lock?(a._lock=1,Gt(a,s,c-s._delay,1)._lock=0):l=c,c<0&&s._ts&&(n-=c,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=fe(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),s._end>n&&s._ts&&(n=s._end),s=f;ki(a,a===ue&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(ue._ts&&(xo(ue,Xn(i,ue)),go=kt.frame),kt.frame>=ys){ys+=Pt.autoSleep||120;var n=ue._first;if((!n||!n._ts)&&Pt.autoSleep&&kt._listeners.length<2){for(;n&&!n._ts;)n=n._next;n||kt.sleep()}}},e})(an);Ct(ct.prototype,{_lock:0,_hasPause:0,_forcing:0});var _c=function(e,r,t,i,n,a,s){var l=new pt(this._pt,e,r,0,1,Vo,null,n),f=0,c=0,d,p,u,m,h,x,_,v;for(l.b=t,l.e=i,t+="",i+="",(_=~i.indexOf("random("))&&(i=rn(i)),a&&(v=[t,i],a(v,e,r),t=v[0],i=v[1]),p=t.match(aa)||[];d=aa.exec(i);)m=d[0],h=i.substring(f,d.index),u?u=(u+1)%5:h.substr(-5)==="rgba("&&(u=1),m!==p[c++]&&(x=parseFloat(p[c-1])||0,l._pt={_next:l._pt,p:h||c===1?h:",",s:x,c:m.charAt(1)==="="?hi(x,m)-x:parseFloat(m)-x,m:u&&u<4?Math.round:0},f=aa.lastIndex);return l.c=f<i.length?i.substring(f,i.length):"",l.fp=s,(uo.test(i)||_)&&(l.e=0),this._pt=l,l},Za=function(e,r,t,i,n,a,s,l,f,c){_e(i)&&(i=i(n||0,e,a));var d=e[r],p=t!=="get"?t:_e(d)?f?e[r.indexOf("set")||!_e(e["get"+r.substr(3)])?r:"get"+r.substr(3)](f):e[r]():d,u=_e(d)?f?wc:Uo:ts,m;if(Ie(i)&&(~i.indexOf("random(")&&(i=rn(i)),i.charAt(1)==="="&&(m=hi(p,i)+(qe(p)||0),(m||m===0)&&(i=m))),!c||p!==i||za)return!isNaN(p*i)&&i!==""?(m=new pt(this._pt,e,r,+p||0,i-(p||0),typeof d=="boolean"?Tc:No,0,u),f&&(m.fp=f),s&&m.modifier(s,this,e),this._pt=m):(!d&&!(r in e)&&Ga(r,i),_c.call(this,e,r,p,i,u,l||Pt.stringFilter,f))},xc=function(e,r,t,i,n){if(_e(e)&&(e=Xi(e,n,r,t,i)),!Jt(e)||e.style&&e.nodeType||Qe(e)||co(e))return Ie(e)?Xi(e,n,r,t,i):e;var a={},s;for(s in e)a[s]=Xi(e[s],n,r,t,i);return a},$o=function(e,r,t,i,n,a){var s,l,f,c;if(bt[e]&&(s=new bt[e]).init(n,s.rawVars?r[e]:xc(r[e],i,n,a,t),t,i,a)!==!1&&(t._pt=l=new pt(t._pt,n,e,0,1,s.render,s,0,s.priority),t!==di))for(f=t._ptLookup[t._targets.indexOf(n)],c=s._props.length;c--;)f[s._props[c]]=l;return s},vr,za,es=function o(e,r,t){var i=e.vars,n=i.ease,a=i.startAt,s=i.immediateRender,l=i.lazy,f=i.onUpdate,c=i.runBackwards,d=i.yoyoEase,p=i.keyframes,u=i.autoRevert,m=e._dur,h=e._startAt,x=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:x,S=e._overwrite==="auto"&&!Xa,w=e.timeline,P=i.easeReverse||d,M,b,E,y,T,z,C,j,R,O,B,I,F;if(w&&(!p||!n)&&(n="none"),e._ease=Wr(n,Zi.ease),e._rEase=P&&(Wr(P)||e._ease),e._from=!w&&!!i.runBackwards,e._from&&(e.ratio=1),!w||p&&!i.stagger){if(j=x[0]?Hr(x[0]).harness:0,I=j&&i[j.prop],M=Vn(i,qa),h&&(h._zTime<0&&h.progress(1),r<0&&c&&s&&!u?h.render(-1,!0):h.revert(c&&m?Cn:Hl),h._lazy=0),a){if(Cr(e._startAt=Se.set(x,Ct({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&ut(l),startAt:null,delay:0,onUpdate:f&&function(){return Tt(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,r<0&&(Fe||!s&&!u)&&e._startAt.revert(Cn),s&&m&&r<=0&&t<=0){r&&(e._zTime=r);return}}else if(c&&m&&!h){if(r&&(s=!1),E=Ct({overwrite:!1,data:"isFromStart",lazy:s&&!h&&ut(l),immediateRender:s,stagger:0,parent:_},M),I&&(E[j.prop]=I),Cr(e._startAt=Se.set(x,E)),e._startAt._dp=0,e._startAt._sat=e,r<0&&(Fe?e._startAt.revert(Cn):e._startAt.render(-1,!0)),e._zTime=r,!s)o(e._startAt,ie,ie);else if(!r)return}for(e._pt=e._ptCache=0,l=m&&ut(l)||l&&!m,b=0;b<x.length;b++){if(T=x[b],C=T._gsap||Qa(x)[b]._gsap,e._ptLookup[b]=O={},wa[C.id]&&Tr.length&&Nn(),B=v===x?b:v.indexOf(T),j&&(R=new j).init(T,I||M,e,B,v)!==!1&&(e._pt=y=new pt(e._pt,T,R.name,0,1,R.render,R,0,R.priority),R._props.forEach(function(G){O[G]=y}),R.priority&&(z=1)),!j||I)for(E in M)bt[E]&&(R=$o(E,M,e,B,T,v))?R.priority&&(z=1):O[E]=y=Za.call(e,T,E,"get",M[E],B,v,0,i.stringFilter);e._op&&e._op[b]&&e.kill(T,e._op[b]),S&&e._pt&&(vr=e,ue.killTweensOf(T,O,e.globalTime(r)),F=!e.parent,vr=0),e._pt&&l&&(wa[C.id]=1)}z&&Xo(e),e._onInit&&e._onInit(e)}e._onUpdate=f,e._initted=(!e._op||e._pt)&&!F,p&&r<=0&&w.render(Dt,!0,!0)},vc=function(e,r,t,i,n,a,s,l){var f=(e._pt&&e._ptCache||(e._ptCache={}))[r],c,d,p,u;if(!f)for(f=e._ptCache[r]=[],p=e._ptLookup,u=e._targets.length;u--;){if(c=p[u][r],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==r&&c.fp!==r;)c=c._next;if(!c)return za=1,e.vars[r]="+=0",es(e,s),za=0,l?en(r+" not eligible for reset. Try splitting into individual properties"):1;f.push(c)}for(u=f.length;u--;)d=f[u],c=d._pt||d,c.s=(i||i===0)&&!n?i:c.s+(i||0)+a*c.c,c.c=t-c.s,d.e&&(d.e=be(t)+qe(d.e)),d.b&&(d.b=c.s+qe(d.b))},yc=function(e,r){var t=e[0]?Hr(e[0]).harness:0,i=t&&t.aliases,n,a,s,l;if(!i)return r;n=bi({},r);for(a in i)if(a in n)for(l=i[a].split(","),s=l.length;s--;)n[l[s]]=n[a];return n},bc=function(e,r,t,i){var n=r.ease||i||"power1.inOut",a,s;if(Qe(r))s=t[e]||(t[e]=[]),r.forEach(function(l,f){return s.push({t:f/(r.length-1)*100,v:l,e:n})});else for(a in r)s=t[a]||(t[a]=[]),a==="ease"||s.push({t:parseFloat(e),v:r[a],e:n})},Xi=function(e,r,t,i,n){return _e(e)?e.call(r,t,i,n):Ie(e)&&~e.indexOf("random(")?rn(e):e},Yn=Ka+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Fo={};dt(Yn+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return Fo[o]=1});Yn=Yn.split(",");var Se=(function(o){oo(e,o);function e(t,i,n,a){var s;typeof i=="number"&&(n.duration=i,i=n,n=null),s=o.call(this,a?i:Ni(i))||this;var l=s.vars,f=l.duration,c=l.delay,d=l.immediateRender,p=l.stagger,u=l.overwrite,m=l.keyframes,h=l.defaults,x=l.scrollTrigger,_=i.parent||ue,v=(Qe(t)||co(t)?fr(t[0]):"length"in i)?[t]:Rt(t),S,w,P,M,b,E,y,T;if(s._targets=v.length?Qa(v):en("GSAP target "+t+" not found. https://gsap.com",!Pt.nullTargetWarn)||[],s._ptLookup=[],s._overwrite=u,m||p||mn(f)||mn(c)){i=s.vars;var z=i.easeReverse||i.yoyoEase;if(S=s.timeline=new ct({data:"nested",defaults:h||{},targets:_&&_.data==="nested"?_.vars.targets:v}),S.kill(),S.parent=S._dp=nr(s),S._start=0,p||mn(f)||mn(c)){if(M=v.length,y=p&&zo(p),Jt(p))for(b in p)~Yn.indexOf(b)&&(T||(T={}),T[b]=p[b]);for(w=0;w<M;w++)P=Vn(i,Fo),P.stagger=0,z&&(P.easeReverse=z),T&&bi(P,T),E=v[w],P.duration=+Xi(f,nr(s),w,E,v),P.delay=(+Xi(c,nr(s),w,E,v)||0)-s._delay,!p&&M===1&&P.delay&&(s._delay=c=P.delay,s._start+=c,P.delay=0),S.to(E,P,y?y(w,E,v):0),S._ease=Q.none;S.duration()?f=c=0:s.timeline=0}else if(m){Ni(Ct(S.vars.defaults,{ease:"none"})),S._ease=Wr(m.ease||i.ease||"none");var C=0,j,R,O;if(Qe(m))m.forEach(function(B){return S.to(v,B,">")}),S.duration();else{P={};for(b in m)b==="ease"||b==="easeEach"||bc(b,m[b],P,m.easeEach);for(b in P)for(j=P[b].sort(function(B,I){return B.t-I.t}),C=0,w=0;w<j.length;w++)R=j[w],O={ease:R.e,duration:(R.t-(w?j[w-1].t:0))/100*f},O[b]=R.v,S.to(v,O,C),C+=O.duration;S.duration()<f&&S.to({},{duration:f-S.duration()})}}f||s.duration(f=S.duration())}else s.timeline=0;return u===!0&&!Xa&&(vr=nr(s),ue.killTweensOf(v),vr=0),Gt(_,nr(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),(d||!f&&!m&&s._start===fe(_._time)&&ut(d)&&Ql(nr(s))&&_.data!=="nested")&&(s._tTime=-ie,s.render(Math.max(0,-c)||0)),x&&ko(nr(s),x),s}var r=e.prototype;return r.render=function(i,n,a){var s=this._time,l=this._tDur,f=this._dur,c=i<0,d=i>l-ie&&!c?l:i<ie?0:i,p,u,m,h,x,_,v,S;if(!f)Zl(this,i,n,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(p=d,S=this.timeline,this._repeat){if(h=f+this._rDelay,this._repeat<-1&&c)return this.totalTime(h*100+i,n,a);if(p=fe(d%h),d===l?(m=this._repeat,p=f):(x=fe(d/h),m=~~x,m&&m===x?(p=f,m--):p>f&&(p=f)),_=this._yoyo&&m&1,_&&(p=f-p),x=wi(this._tTime,h),p===s&&!a&&this._initted&&m===x)return this._tTime=d,this;m!==x&&this.vars.repeatRefresh&&!_&&!this._lock&&p!==h&&this._initted&&(this._lock=a=1,this.render(fe(h*m),!0).invalidate()._lock=0)}if(!this._initted){if(To(this,c?i:p,a,n,d))return this._tTime=0,this;if(s!==this._time&&!(a&&this.vars.repeatRefresh&&m!==x))return this;if(f!==this._dur)return this.render(i,n,a)}if(this._rEase){var w=p<s;if(w!==this._inv){var P=w?s:f-s;this._inv=w,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=s,this._invRecip=P?(w?-1:1)/P:0,this._invScale=w?-this.ratio:1-this.ratio,this._invEase=w?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((p-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(p/f);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=p,!this._act&&this._ts&&(this._act=1,this._lazy=0),!s&&d&&!n&&!x&&(Tt(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;S&&S.render(i<0?i:S._dur*S._ease(p/this._dur),n,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!n&&(c&&ka(this,i,n,a),Tt(this,"onUpdate")),this._repeat&&m!==x&&this.vars.onRepeat&&!n&&this.parent&&Tt(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(c&&!this._onUpdate&&ka(this,i,!0,!0),(i||!f)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Cr(this,1),!n&&!(c&&!s)&&(d||s||_)&&(Tt(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},r.targets=function(){return this._targets},r.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),o.prototype.invalidate.call(this,i)},r.resetTo=function(i,n,a,s,l){nn||kt.wake(),this._ts||this.play();var f=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||es(this,f),c=this._ease(f/this._dur),vc(this,i,n,a,s,c,f,l)?this.resetTo(i,n,a,s,1):(ra(this,0),this.parent||bo(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},r.kill=function(i,n){if(n===void 0&&(n="all"),!i&&(!n||n==="all"))return this._lazy=this._pt=0,this.parent?Ri(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Fe),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,n,vr&&vr.vars.overwrite!==!0)._first||Ri(this),this.parent&&a!==this.timeline.totalDuration()&&ki(this,this._dur*this.timeline._tDur/a,0,1),this}var s=this._targets,l=i?Rt(i):s,f=this._ptLookup,c=this._pt,d,p,u,m,h,x,_;if((!n||n==="all")&&ql(s,l))return n==="all"&&(this._pt=0),Ri(this);for(d=this._op=this._op||[],n!=="all"&&(Ie(n)&&(h={},dt(n,function(v){return h[v]=1}),n=h),n=yc(s,n)),_=s.length;_--;)if(~l.indexOf(s[_])){p=f[_],n==="all"?(d[_]=n,m=p,u={}):(u=d[_]=d[_]||{},m=n);for(h in m)x=p&&p[h],x&&((!("kill"in x.d)||x.d.kill(h)===!0)&&ea(this,x,"_pt"),delete p[h]),u!=="all"&&(u[h]=1)}return this._initted&&!this._pt&&c&&Ri(this),this},e.to=function(i,n){return new e(i,n,arguments[2])},e.from=function(i,n){return Vi(1,arguments)},e.delayedCall=function(i,n,a,s){return new e(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:n,onReverseComplete:n,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:s})},e.fromTo=function(i,n,a){return Vi(2,arguments)},e.set=function(i,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new e(i,n)},e.killTweensOf=function(i,n,a){return ue.killTweensOf(i,n,a)},e})(an);Ct(Se.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});dt("staggerTo,staggerFrom,staggerFromTo",function(o){Se[o]=function(){var e=new ct,r=Ta.call(arguments,0);return r.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,r)}});var ts=function(e,r,t){return e[r]=t},Uo=function(e,r,t){return e[r](t)},wc=function(e,r,t,i){return e[r](i.fp,t)},kc=function(e,r,t){return e.setAttribute(r,t)},rs=function(e,r){return _e(e[r])?Uo:Ha(e[r])&&e.setAttribute?kc:ts},No=function(e,r){return r.set(r.t,r.p,Math.round((r.s+r.c*e)*1e6)/1e6,r)},Tc=function(e,r){return r.set(r.t,r.p,!!(r.s+r.c*e),r)},Vo=function(e,r){var t=r._pt,i="";if(!e&&r.b)i=r.b;else if(e===1&&r.e)i=r.e;else{for(;t;)i=t.p+(t.m?t.m(t.s+t.c*e):Math.round((t.s+t.c*e)*1e4)/1e4)+i,t=t._next;i+=r.c}r.set(r.t,r.p,i,r)},is=function(e,r){for(var t=r._pt;t;)t.r(e,t.d),t=t._next},Sc=function(e,r,t,i){for(var n=this._pt,a;n;)a=n._next,n.p===i&&n.modifier(e,r,t),n=a},Pc=function(e){for(var r=this._pt,t,i;r;)i=r._next,r.p===e&&!r.op||r.op===e?ea(this,r,"_pt"):r.dep||(t=1),r=i;return!t},zc=function(e,r,t,i){i.mSet(e,r,i.m.call(i.tween,t,i.mt),i)},Xo=function(e){for(var r=e._pt,t,i,n,a;r;){for(t=r._next,i=n;i&&i.pr>r.pr;)i=i._next;(r._prev=i?i._prev:a)?r._prev._next=r:n=r,(r._next=i)?i._prev=r:a=r,r=t}e._pt=n},pt=(function(){function o(r,t,i,n,a,s,l,f,c){this.t=t,this.s=n,this.c=a,this.p=i,this.r=s||No,this.d=l||this,this.set=f||ts,this.pr=c||0,this._next=r,r&&(r._prev=this)}var e=o.prototype;return e.modifier=function(t,i,n){this.mSet=this.mSet||this.set,this.set=zc,this.m=t,this.mt=n,this.tween=i},o})();dt(Ka+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return qa[o]=1});zt.TweenMax=zt.TweenLite=Se;zt.TimelineLite=zt.TimelineMax=ct;ue=new ct({sortChildren:!1,defaults:Zi,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Pt.stringFilter=Oo;var Gr=[],Mn={},Cc=[],Ps=0,Ec=0,fa=function(e){return(Mn[e]||Cc).map(function(r){return r()})},sn=function(){var e=Date.now(),r=[];e-Ps>2&&(fa("matchMediaInit"),Gr.forEach(function(t){var i=t.queries,n=t.conditions,a,s,l,f;for(s in i)a=Yt.matchMedia(i[s]).matches,a&&(l=1),a!==n[s]&&(n[s]=a,f=1);f&&(t.revert(),l&&r.push(t))}),fa("matchMediaRevert"),r.forEach(function(t){return t.onMatch(t,function(i){return t.add(null,i)})}),Ps=e,fa("matchMedia"))},Ho=(function(){function o(r,t){this.selector=t&&Sa(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ec++,r&&this.add(r)}var e=o.prototype;return e.add=function(t,i,n){_e(t)&&(n=i,i=t,t=_e);var a=this,s=function(){var f=le,c=a.selector,d;return f&&f!==a&&f.data.push(a),n&&(a.selector=Sa(n)),le=a,d=i.apply(a,arguments),_e(d)&&a._r.push(d),le=f,a.selector=c,a.isReverted=!1,d};return a.last=s,t===_e?s(a,function(l){return a.add(null,l)}):t?a[t]=s:s},e.ignore=function(t){var i=le;le=null,t(this),le=i},e.getTweens=function(){var t=[];return this.data.forEach(function(i){return i instanceof o?t.push.apply(t,i.getTweens()):i instanceof Se&&!(i.parent&&i.parent.data==="nested")&&t.push(i)}),t},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(t,i){var n=this;if(t?(function(){for(var s=n.getTweens(),l=n.data.length,f;l--;)f=n.data[l],f.data==="isFlip"&&(f.revert(),f.getChildren(!0,!0,!1).forEach(function(c){return s.splice(s.indexOf(c),1)}));for(s.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,d){return d.g-c.g||-1/0}).forEach(function(c){return c.t.revert(t)}),l=n.data.length;l--;)f=n.data[l],f instanceof ct?f.data!=="nested"&&(f.scrollTrigger&&f.scrollTrigger.revert(),f.kill()):!(f instanceof Se)&&f.revert&&f.revert(t);n._r.forEach(function(c){return c(t,n)}),n.isReverted=!0})():this.data.forEach(function(s){return s.kill&&s.kill()}),this.clear(),i){for(var a=Gr.length;a--;)Gr[a].id===this.id&&Gr.splice(a,1);this._mqs&&this._mqs.forEach(function(s){return s.removeListener?s.removeListener(sn):s.removeEventListener("change",sn)}),this._mqs=null}},e.revert=function(t){this.kill(t||{})},o})(),Mc=(function(){function o(r){this.contexts=[],this.scope=r,le&&le.data.push(this)}var e=o.prototype;return e.add=function(t,i,n){Jt(t)||(t={matches:t});var a=new Ho(0,n||this.scope),s=a.conditions={},l,f,c;le&&!a.selector&&(a.selector=le.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=t;for(f in t)f==="all"?c=1:(l=Yt.matchMedia(t[f]),l&&(Gr.indexOf(a)<0&&Gr.push(a),(s[f]=l.matches)&&(c=1),l.addListener?l.addListener(sn):l.addEventListener("change",sn),(a._mqs||(a._mqs=[])).push(l)));return c&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(t){this.kill(t||{})},e.kill=function(t){this.contexts.forEach(function(i){return i.kill(t,!0)})},o})(),Wn={registerPlugin:function(){for(var e=arguments.length,r=new Array(e),t=0;t<e;t++)r[t]=arguments[t];r.forEach(function(i){return Do(i)})},timeline:function(e){return new ct(e)},getTweensOf:function(e,r){return ue.getTweensOf(e,r)},getProperty:function(e,r,t,i){Ie(e)&&(e=Rt(e)[0]);var n=Hr(e||{}).get,a=t?yo:vo;return t==="native"&&(t=""),e&&(r?a((bt[r]&&bt[r].get||n)(e,r,t,i)):function(s,l,f){return a((bt[s]&&bt[s].get||n)(e,s,l,f))})},quickSetter:function(e,r,t){if(e=Rt(e),e.length>1){var i=e.map(function(c){return mt.quickSetter(c,r,t)}),n=i.length;return function(c){for(var d=n;d--;)i[d](c)}}e=e[0]||{};var a=bt[r],s=Hr(e),l=s.harness&&(s.harness.aliases||{})[r]||r,f=a?function(c){var d=new a;di._pt=0,d.init(e,t?c+t:c,di,0,[e]),d.render(1,d),di._pt&&is(1,di)}:s.set(e,l);return a?f:function(c){return f(e,l,t?c+t:c,s,1)}},quickTo:function(e,r,t){var i,n=mt.to(e,Ct((i={},i[r]="+=0.1",i.paused=!0,i.stagger=0,i),t||{})),a=function(l,f,c){return n.resetTo(r,l,f,c)};return a.tween=n,a},isTweening:function(e){return ue.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Wr(e.ease,Zi.ease)),bs(Zi,e||{})},config:function(e){return bs(Pt,e||{})},registerEffect:function(e){var r=e.name,t=e.effect,i=e.plugins,n=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(s){return s&&!bt[s]&&!zt[s]&&en(r+" effect requires "+s+" plugin.")}),sa[r]=function(s,l,f){return t(Rt(s),Ct(l||{},n),f)},a&&(ct.prototype[r]=function(s,l,f){return this.add(sa[r](s,Jt(l)?l:(f=l)&&{},this),f)})},registerEase:function(e,r){Q[e]=Wr(r)},parseEase:function(e,r){return arguments.length?Wr(e,r):Q},getById:function(e){return ue.getById(e)},exportRoot:function(e,r){e===void 0&&(e={});var t=new ct(e),i,n;for(t.smoothChildTiming=ut(e.smoothChildTiming),ue.remove(t),t._dp=0,t._time=t._tTime=ue._time,i=ue._first;i;)n=i._next,(r||!(!i._dur&&i instanceof Se&&i.vars.onComplete===i._targets[0]))&&Gt(t,i,i._start-i._delay),i=n;return Gt(ue,t,0),t},context:function(e,r){return e?new Ho(e,r):le},matchMedia:function(e){return new Mc(e)},matchMediaRefresh:function(){return Gr.forEach(function(e){var r=e.conditions,t,i;for(i in r)r[i]&&(r[i]=!1,t=1);t&&e.revert()})||sn()},addEventListener:function(e,r){var t=Mn[e]||(Mn[e]=[]);~t.indexOf(r)||t.push(r)},removeEventListener:function(e,r){var t=Mn[e],i=t&&t.indexOf(r);i>=0&&t.splice(i,1)},utils:{wrap:oc,wrapYoyo:lc,distribute:zo,random:Eo,snap:Co,normalize:sc,getUnit:qe,clamp:rc,splitColor:Ro,toArray:Rt,selector:Sa,mapRange:Ao,pipe:nc,unitize:ac,interpolate:cc,shuffle:Po},install:ho,effects:sa,ticker:kt,updateRoot:ct.updateRoot,plugins:bt,globalTimeline:ue,core:{PropTween:pt,globals:mo,Tween:Se,Timeline:ct,Animation:an,getCache:Hr,_removeLinkedListItem:ea,reverting:function(){return Fe},context:function(e){return e&&le&&(le.data.push(e),e._ctx=le),le},suppressOverwrites:function(e){return Xa=e}}};dt("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return Wn[o]=Se[o]});kt.add(ct.updateRoot);di=Wn.to({},{duration:0});var Ac=function(e,r){for(var t=e._pt;t&&t.p!==r&&t.op!==r&&t.fp!==r;)t=t._next;return t},jc=function(e,r){var t=e._targets,i,n,a;for(i in r)for(n=t.length;n--;)a=e._ptLookup[n][i],a&&(a=a.d)&&(a._pt&&(a=Ac(a,i)),a&&a.modifier&&a.modifier(r[i],e,t[n],i))},ua=function(e,r){return{name:e,headless:1,rawVars:1,init:function(i,n,a){a._onInit=function(s){var l,f;if(Ie(n)&&(l={},dt(n,function(c){return l[c]=1}),n=l),r){l={};for(f in n)l[f]=r(n[f]);n=l}jc(s,n)}}}},mt=Wn.registerPlugin({name:"attr",init:function(e,r,t,i,n){var a,s,l;this.tween=t;for(a in r)l=e.getAttribute(a)||"",s=this.add(e,"setAttribute",(l||0)+"",r[a],i,n,0,0,a),s.op=a,s.b=l,this._props.push(a)},render:function(e,r){for(var t=r._pt;t;)Fe?t.set(t.t,t.p,t.b,t):t.r(e,t.d),t=t._next}},{name:"endArray",headless:1,init:function(e,r){for(var t=r.length;t--;)this.add(e,t,e[t]||0,r[t],0,0,0,0,0,1)}},ua("roundProps",Pa),ua("modifiers"),ua("snap",Co))||Wn;Se.version=ct.version=mt.version="3.15.1";po=1;Ya()&&Ti();Q.Power0;Q.Power1;Q.Power2;Q.Power3;Q.Power4;Q.Linear;Q.Quad;Q.Cubic;Q.Quart;Q.Quint;Q.Strong;Q.Elastic;Q.Back;Q.SteppedEase;Q.Bounce;Q.Sine;Q.Expo;Q.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var zs,yr,mi,ns,Vr,Cs,as,Dc=function(){return typeof window<"u"},ur={},Fr=180/Math.PI,gi=Math.PI/180,ai=Math.atan2,Es=1e8,ss=/([A-Z])/g,Rc=/(left|right|width|margin|padding|x)/i,Ic=/[\s,\(]\S/,qt={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ca=function(e,r){return r.set(r.t,r.p,Math.round((r.s+r.c*e)*1e4)/1e4+r.u,r)},Oc=function(e,r){return r.set(r.t,r.p,e===1?r.e:Math.round((r.s+r.c*e)*1e4)/1e4+r.u,r)},Lc=function(e,r){return r.set(r.t,r.p,e?Math.round((r.s+r.c*e)*1e4)/1e4+r.u:r.b,r)},Bc=function(e,r){return r.set(r.t,r.p,e===1?r.e:e?Math.round((r.s+r.c*e)*1e4)/1e4+r.u:r.b,r)},$c=function(e,r){var t=r.s+r.c*e;r.set(r.t,r.p,~~(t+(t<0?-.5:.5))+r.u,r)},Yo=function(e,r){return r.set(r.t,r.p,e?r.e:r.b,r)},Wo=function(e,r){return r.set(r.t,r.p,e!==1?r.b:r.e,r)},Fc=function(e,r,t){return e.style[r]=t},Uc=function(e,r,t){return e.style.setProperty(r,t)},Nc=function(e,r,t){return e._gsap[r]=t},Vc=function(e,r,t){return e._gsap.scaleX=e._gsap.scaleY=t},Xc=function(e,r,t,i,n){var a=e._gsap;a.scaleX=a.scaleY=t,a.renderTransform(n,a)},Hc=function(e,r,t,i,n){var a=e._gsap;a[r]=t,a.renderTransform(n,a)},de="transform",ht=de+"Origin",Yc=function o(e,r){var t=this,i=this.target,n=i.style,a=i._gsap;if(e in ur&&n){if(this.tfm=this.tfm||{},e!=="transform")e=qt[e]||e,~e.indexOf(",")?e.split(",").forEach(function(s){return t.tfm[s]=sr(i,s)}):this.tfm[e]=a.x?a[e]:sr(i,e),e===ht&&(this.tfm.zOrigin=a.zOrigin);else return qt.transform.split(",").forEach(function(s){return o.call(t,s,r)});if(this.props.indexOf(de)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ht,r,"")),e=de}(n||r)&&this.props.push(e,r,n[e])},Go=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Wc=function(){var e=this.props,r=this.target,t=r.style,i=r._gsap,n,a;for(n=0;n<e.length;n+=3)e[n+1]?e[n+1]===2?r[e[n]](e[n+2]):r[e[n]]=e[n+2]:e[n+2]?t[e[n]]=e[n+2]:t.removeProperty(e[n].substr(0,2)==="--"?e[n]:e[n].replace(ss,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),r.setAttribute("data-svg-origin",this.svgo||"")),n=as(),(!n||!n.isStart)&&!t[de]&&(Go(t),i.zOrigin&&t[ht]&&(t[ht]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},qo=function(e,r){var t={target:e,props:[],revert:Wc,save:Yc};return e._gsap||mt.core.getCache(e),r&&e.style&&e.nodeType&&r.split(",").forEach(function(i){return t.save(i)}),t},Ko,Ea=function(e,r){var t=yr.createElementNS?yr.createElementNS((r||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):yr.createElement(e);return t&&t.style?t:yr.createElement(e)},St=function o(e,r,t){var i=getComputedStyle(e);return i[r]||i.getPropertyValue(r.replace(ss,"-$1").toLowerCase())||i.getPropertyValue(r)||!t&&o(e,Si(r)||r,1)||""},Ms="O,Moz,ms,Ms,Webkit".split(","),Si=function(e,r,t){var i=r||Vr,n=i.style,a=5;if(e in n&&!t)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ms[a]+e in n););return a<0?null:(a===3?"ms":a>=0?Ms[a]:"")+e},Ma=function(){Dc()&&window.document&&(zs=window,yr=zs.document,mi=yr.documentElement,Vr=Ea("div")||{style:{}},Ea("div"),de=Si(de),ht=de+"Origin",Vr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ko=!!Si("perspective"),as=mt.core.reverting,ns=1)},As=function(e){var r=e.ownerSVGElement,t=Ea("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),n;i.style.display="block",t.appendChild(i),mi.appendChild(t);try{n=i.getBBox()}catch{}return t.removeChild(i),mi.removeChild(t),n},js=function(e,r){for(var t=r.length;t--;)if(e.hasAttribute(r[t]))return e.getAttribute(r[t])},Qo=function(e){var r,t;try{r=e.getBBox()}catch{r=As(e),t=1}return r&&(r.width||r.height)||t||(r=As(e)),r&&!r.width&&!r.x&&!r.y?{x:+js(e,["x","cx","x1"])||0,y:+js(e,["y","cy","y1"])||0,width:0,height:0}:r},Jo=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Qo(e))},Er=function(e,r){if(r){var t=e.style,i;r in ur&&r!==ht&&(r=de),t.removeProperty?(i=r.substr(0,2),(i==="ms"||r.substr(0,6)==="webkit")&&(r="-"+r),t.removeProperty(i==="--"?r:r.replace(ss,"-$1").toLowerCase())):t.removeAttribute(r)}},br=function(e,r,t,i,n,a){var s=new pt(e._pt,r,t,0,1,a?Wo:Yo);return e._pt=s,s.b=i,s.e=n,e._props.push(t),s},Ds={deg:1,rad:1,turn:1},Gc={grid:1,flex:1},Mr=function o(e,r,t,i){var n=parseFloat(t)||0,a=(t+"").trim().substr((n+"").length)||"px",s=Vr.style,l=Rc.test(r),f=e.tagName.toLowerCase()==="svg",c=(f?"client":"offset")+(l?"Width":"Height"),d=100,p=i==="px",u=i==="%",m,h,x,_;if(i===a||!n||Ds[i]||Ds[a])return n;if(a!=="px"&&!p&&(n=o(e,r,t,"px")),_=e.getCTM&&Jo(e),(u||a==="%")&&(ur[r]||~r.indexOf("adius")))return m=_?e.getBBox()[l?"width":"height"]:e[c],be(u?n/m*d:n/100*m);if(s[l?"width":"height"]=d+(p?a:i),h=i!=="rem"&&~r.indexOf("adius")||i==="em"&&e.appendChild&&!f?e:e.parentNode,_&&(h=(e.ownerSVGElement||{}).parentNode),(!h||h===yr||!h.appendChild)&&(h=yr.body),x=h._gsap,x&&u&&x.width&&l&&x.time===kt.time&&!x.uncache)return be(n/x.width*d);if(u&&(r==="height"||r==="width")){var v=e.style[r];e.style[r]=d+i,m=e[c],v?e.style[r]=v:Er(e,r)}else(u||a==="%")&&!Gc[St(h,"display")]&&(s.position=St(e,"position")),h===e&&(s.position="static"),h.appendChild(Vr),m=Vr[c],h.removeChild(Vr),s.position="absolute";return l&&u&&(x=Hr(h),x.time=kt.time,x.width=h[c]),be(p?m*n/d:m&&n?d/m*n:0)},sr=function(e,r,t,i){var n;return ns||Ma(),r in qt&&r!=="transform"&&(r=qt[r],~r.indexOf(",")&&(r=r.split(",")[0])),ur[r]&&r!=="transform"?(n=ln(e,i),n=r!=="transformOrigin"?n[r]:n.svg?n.origin:qn(St(e,ht))+" "+n.zOrigin+"px"):(n=e.style[r],(!n||n==="auto"||i||~(n+"").indexOf("calc("))&&(n=Gn[r]&&Gn[r](e,r,t)||St(e,r)||_o(e,r)||(r==="opacity"?1:0))),t&&!~(n+"").trim().indexOf(" ")?Mr(e,r,n,t)+t:n},qc=function(e,r,t,i){if(!t||t==="none"){var n=Si(r,e,1),a=n&&St(e,n,1);a&&a!==t?(r=n,t=a):r==="borderColor"&&(t=St(e,"borderTopColor"))}var s=new pt(this._pt,e.style,r,0,1,Vo),l=0,f=0,c,d,p,u,m,h,x,_,v,S,w,P;if(s.b=t,s.e=i,t+="",i+="",i.substring(0,6)==="var(--"&&(i=St(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(h=e.style[r],e.style[r]=i,i=St(e,r)||i,h?e.style[r]=h:Er(e,r)),c=[t,i],Oo(c),t=c[0],i=c[1],p=t.match(ui)||[],P=i.match(ui)||[],P.length){for(;d=ui.exec(i);)x=d[0],v=i.substring(l,d.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),x!==(h=p[f++]||"")&&(u=parseFloat(h)||0,w=h.substr((u+"").length),x.charAt(1)==="="&&(x=hi(u,x)+w),_=parseFloat(x),S=x.substr((_+"").length),l=ui.lastIndex-S.length,S||(S=S||Pt.units[r]||w,l===i.length&&(i+=S,s.e+=S)),w!==S&&(u=Mr(e,r,h,S)||0),s._pt={_next:s._pt,p:v||f===1?v:",",s:u,c:_-u,m:m&&m<4||r==="zIndex"?Math.round:0});s.c=l<i.length?i.substring(l,i.length):""}else s.r=r==="display"&&i==="none"?Wo:Yo;return uo.test(i)&&(s.e=0),this._pt=s,s},Rs={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Kc=function(e){var r=e.split(" "),t=r[0],i=r[1]||"50%";return(t==="top"||t==="bottom"||i==="left"||i==="right")&&(e=t,t=i,i=e),r[0]=Rs[t]||t,r[1]=Rs[i]||i,r.join(" ")},Qc=function(e,r){if(r.tween&&r.tween._time===r.tween._dur){var t=r.t,i=t.style,n=r.u,a=t._gsap,s,l,f;if(n==="all"||n===!0)i.cssText="",l=1;else for(n=n.split(","),f=n.length;--f>-1;)s=n[f],ur[s]&&(l=1,s=s==="transformOrigin"?ht:de),Er(t,s);l&&(Er(t,de),a&&(a.svg&&t.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ln(t,1),a.uncache=1,Go(i)))}},Gn={clearProps:function(e,r,t,i,n){if(n.data!=="isFromStart"){var a=e._pt=new pt(e._pt,r,t,0,0,Qc);return a.u=i,a.pr=-10,a.tween=n,e._props.push(t),1}}},on=[1,0,0,1,0,0],Zo={},el=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Is=function(e){var r=St(e,de);return el(r)?on:r.substr(7).match(fo).map(be)},os=function(e,r){var t=e._gsap||Hr(e),i=e.style,n=Is(e),a,s,l,f;return t.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,n=[l.a,l.b,l.c,l.d,l.e,l.f],n.join(",")==="1,0,0,1,0,0"?on:n):(n===on&&!e.offsetParent&&e!==mi&&!t.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(f=1,s=e.nextElementSibling,mi.appendChild(e)),n=Is(e),l?i.display=l:Er(e,"display"),f&&(s?a.insertBefore(e,s):a?a.appendChild(e):mi.removeChild(e))),r&&n.length>6?[n[0],n[1],n[4],n[5],n[12],n[13]]:n)},Aa=function(e,r,t,i,n,a){var s=e._gsap,l=n||os(e,!0),f=s.xOrigin||0,c=s.yOrigin||0,d=s.xOffset||0,p=s.yOffset||0,u=l[0],m=l[1],h=l[2],x=l[3],_=l[4],v=l[5],S=r.split(" "),w=parseFloat(S[0])||0,P=parseFloat(S[1])||0,M,b,E,y;t?l!==on&&(b=u*x-m*h)&&(E=w*(x/b)+P*(-h/b)+(h*v-x*_)/b,y=w*(-m/b)+P*(u/b)-(u*v-m*_)/b,w=E,P=y):(M=Qo(e),w=M.x+(~S[0].indexOf("%")?w/100*M.width:w),P=M.y+(~(S[1]||S[0]).indexOf("%")?P/100*M.height:P)),i||i!==!1&&s.smooth?(_=w-f,v=P-c,s.xOffset=d+(_*u+v*h)-_,s.yOffset=p+(_*m+v*x)-v):s.xOffset=s.yOffset=0,s.xOrigin=w,s.yOrigin=P,s.smooth=!!i,s.origin=r,s.originIsAbsolute=!!t,e.style[ht]="0px 0px",a&&(br(a,s,"xOrigin",f,w),br(a,s,"yOrigin",c,P),br(a,s,"xOffset",d,s.xOffset),br(a,s,"yOffset",p,s.yOffset)),e.setAttribute("data-svg-origin",w+" "+P)},ln=function(e,r){var t=e._gsap||new Bo(e);if("x"in t&&!r&&!t.uncache)return t;var i=e.style,n=t.scaleX<0,a="px",s="deg",l=getComputedStyle(e),f=St(e,ht)||"0",c,d,p,u,m,h,x,_,v,S,w,P,M,b,E,y,T,z,C,j,R,O,B,I,F,G,g,ne,Je,Ot,pe,Oe;return c=d=p=h=x=_=v=S=w=0,u=m=1,t.svg=!!(e.getCTM&&Jo(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[de]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[de]!=="none"?l[de]:"")),i.scale=i.rotate=i.translate="none"),b=os(e,t.svg),t.svg&&(t.uncache?(F=e.getBBox(),f=t.xOrigin-F.x+"px "+(t.yOrigin-F.y)+"px",I=""):I=!r&&e.getAttribute("data-svg-origin"),Aa(e,I||f,!!I||t.originIsAbsolute,t.smooth!==!1,b)),P=t.xOrigin||0,M=t.yOrigin||0,b!==on&&(z=b[0],C=b[1],j=b[2],R=b[3],c=O=b[4],d=B=b[5],b.length===6?(u=Math.sqrt(z*z+C*C),m=Math.sqrt(R*R+j*j),h=z||C?ai(C,z)*Fr:0,v=j||R?ai(j,R)*Fr+h:0,v&&(m*=Math.abs(Math.cos(v*gi))),t.svg&&(c-=P-(P*z+M*j),d-=M-(P*C+M*R))):(Oe=b[6],Ot=b[7],g=b[8],ne=b[9],Je=b[10],pe=b[11],c=b[12],d=b[13],p=b[14],E=ai(Oe,Je),x=E*Fr,E&&(y=Math.cos(-E),T=Math.sin(-E),I=O*y+g*T,F=B*y+ne*T,G=Oe*y+Je*T,g=O*-T+g*y,ne=B*-T+ne*y,Je=Oe*-T+Je*y,pe=Ot*-T+pe*y,O=I,B=F,Oe=G),E=ai(-j,Je),_=E*Fr,E&&(y=Math.cos(-E),T=Math.sin(-E),I=z*y-g*T,F=C*y-ne*T,G=j*y-Je*T,pe=R*T+pe*y,z=I,C=F,j=G),E=ai(C,z),h=E*Fr,E&&(y=Math.cos(E),T=Math.sin(E),I=z*y+C*T,F=O*y+B*T,C=C*y-z*T,B=B*y-O*T,z=I,O=F),x&&Math.abs(x)+Math.abs(h)>359.9&&(x=h=0,_=180-_),u=be(Math.sqrt(z*z+C*C+j*j)),m=be(Math.sqrt(B*B+Oe*Oe)),E=ai(O,B),v=Math.abs(E)>2e-4?E*Fr:0,w=pe?1/(pe<0?-pe:pe):0),t.svg&&(I=e.getAttribute("transform"),t.forceCSS=e.setAttribute("transform","")||!el(St(e,de)),I&&e.setAttribute("transform",I))),Math.abs(v)>90&&Math.abs(v)<270&&(n?(u*=-1,v+=h<=0?180:-180,h+=h<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),r=r||t.uncache,t.x=c-((t.xPercent=c&&(!r&&t.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*t.xPercent/100:0)+a,t.y=d-((t.yPercent=d&&(!r&&t.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*t.yPercent/100:0)+a,t.z=p+a,t.scaleX=be(u),t.scaleY=be(m),t.rotation=be(h)+s,t.rotationX=be(x)+s,t.rotationY=be(_)+s,t.skewX=v+s,t.skewY=S+s,t.transformPerspective=w+a,(t.zOrigin=parseFloat(f.split(" ")[2])||!r&&t.zOrigin||0)&&(i[ht]=qn(f)),t.xOffset=t.yOffset=0,t.force3D=Pt.force3D,t.renderTransform=t.svg?Zc:Ko?tl:Jc,t.uncache=0,t},qn=function(e){return(e=e.split(" "))[0]+" "+e[1]},da=function(e,r,t){var i=qe(r);return be(parseFloat(r)+parseFloat(Mr(e,"x",t+"px",i)))+i},Jc=function(e,r){r.z="0px",r.rotationY=r.rotationX="0deg",r.force3D=0,tl(e,r)},Br="0deg",Ai="0px",$r=") ",tl=function(e,r){var t=r||this,i=t.xPercent,n=t.yPercent,a=t.x,s=t.y,l=t.z,f=t.rotation,c=t.rotationY,d=t.rotationX,p=t.skewX,u=t.skewY,m=t.scaleX,h=t.scaleY,x=t.transformPerspective,_=t.force3D,v=t.target,S=t.zOrigin,w="",P=_==="auto"&&e&&e!==1||_===!0;if(S&&(d!==Br||c!==Br)){var M=parseFloat(c)*gi,b=Math.sin(M),E=Math.cos(M),y;M=parseFloat(d)*gi,y=Math.cos(M),a=da(v,a,b*y*-S),s=da(v,s,-Math.sin(M)*-S),l=da(v,l,E*y*-S+S)}x!==Ai&&(w+="perspective("+x+$r),(i||n)&&(w+="translate("+i+"%, "+n+"%) "),(P||a!==Ai||s!==Ai||l!==Ai)&&(w+=l!==Ai||P?"translate3d("+a+", "+s+", "+l+") ":"translate("+a+", "+s+$r),f!==Br&&(w+="rotate("+f+$r),c!==Br&&(w+="rotateY("+c+$r),d!==Br&&(w+="rotateX("+d+$r),(p!==Br||u!==Br)&&(w+="skew("+p+", "+u+$r),(m!==1||h!==1)&&(w+="scale("+m+", "+h+$r),v.style[de]=w||"translate(0, 0)"},Zc=function(e,r){var t=r||this,i=t.xPercent,n=t.yPercent,a=t.x,s=t.y,l=t.rotation,f=t.skewX,c=t.skewY,d=t.scaleX,p=t.scaleY,u=t.target,m=t.xOrigin,h=t.yOrigin,x=t.xOffset,_=t.yOffset,v=t.forceCSS,S=parseFloat(a),w=parseFloat(s),P,M,b,E,y;l=parseFloat(l),f=parseFloat(f),c=parseFloat(c),c&&(c=parseFloat(c),f+=c,l+=c),l||f?(l*=gi,f*=gi,P=Math.cos(l)*d,M=Math.sin(l)*d,b=Math.sin(l-f)*-p,E=Math.cos(l-f)*p,f&&(c*=gi,y=Math.tan(f-c),y=Math.sqrt(1+y*y),b*=y,E*=y,c&&(y=Math.tan(c),y=Math.sqrt(1+y*y),P*=y,M*=y)),P=be(P),M=be(M),b=be(b),E=be(E)):(P=d,E=p,M=b=0),(S&&!~(a+"").indexOf("px")||w&&!~(s+"").indexOf("px"))&&(S=Mr(u,"x",a,"px"),w=Mr(u,"y",s,"px")),(m||h||x||_)&&(S=be(S+m-(m*P+h*b)+x),w=be(w+h-(m*M+h*E)+_)),(i||n)&&(y=u.getBBox(),S=be(S+i/100*y.width),w=be(w+n/100*y.height)),y="matrix("+P+","+M+","+b+","+E+","+S+","+w+")",u.setAttribute("transform",y),v&&(u.style[de]=y)},ef=function(e,r,t,i,n){var a=360,s=Ie(n),l=parseFloat(n)*(s&&~n.indexOf("rad")?Fr:1),f=l-i,c=i+f+"deg",d,p;return s&&(d=n.split("_")[1],d==="short"&&(f%=a,f!==f%(a/2)&&(f+=f<0?a:-a)),d==="cw"&&f<0?f=(f+a*Es)%a-~~(f/a)*a:d==="ccw"&&f>0&&(f=(f-a*Es)%a-~~(f/a)*a)),e._pt=p=new pt(e._pt,r,t,i,f,Oc),p.e=c,p.u="deg",e._props.push(t),p},Os=function(e,r){for(var t in r)e[t]=r[t];return e},tf=function(e,r,t){var i=Os({},t._gsap),n="perspective,force3D,transformOrigin,svgOrigin",a=t.style,s,l,f,c,d,p,u,m;i.svg?(f=t.getAttribute("transform"),t.setAttribute("transform",""),a[de]=r,s=ln(t,1),Er(t,de),t.setAttribute("transform",f)):(f=getComputedStyle(t)[de],a[de]=r,s=ln(t,1),a[de]=f);for(l in ur)f=i[l],c=s[l],f!==c&&n.indexOf(l)<0&&(u=qe(f),m=qe(c),d=u!==m?Mr(t,l,f,m):parseFloat(f),p=parseFloat(c),e._pt=new pt(e._pt,s,l,d,p-d,Ca),e._pt.u=m||0,e._props.push(l));Os(s,i)};dt("padding,margin,Width,Radius",function(o,e){var r="Top",t="Right",i="Bottom",n="Left",a=(e<3?[r,t,i,n]:[r+n,r+t,i+t,i+n]).map(function(s){return e<2?o+s:"border"+s+o});Gn[e>1?"border"+o:o]=function(s,l,f,c,d){var p,u;if(arguments.length<4)return p=a.map(function(m){return sr(s,m,f)}),u=p.join(" "),u.split(p[0]).length===5?p[0]:u;p=(c+"").split(" "),u={},a.forEach(function(m,h){return u[m]=p[h]=p[h]||p[(h-1)/2|0]}),s.init(l,u,d)}});var rl={name:"css",register:Ma,targetTest:function(e){return e.style&&e.nodeType},init:function(e,r,t,i,n){var a=this._props,s=e.style,l=t.vars.startAt,f,c,d,p,u,m,h,x,_,v,S,w,P,M,b,E,y;ns||Ma(),this.styles=this.styles||qo(e),E=this.styles.props,this.tween=t;for(h in r)if(h!=="autoRound"&&(c=r[h],!(bt[h]&&$o(h,r,t,i,e,n)))){if(u=typeof c,m=Gn[h],u==="function"&&(c=c.call(t,i,e,n),u=typeof c),u==="string"&&~c.indexOf("random(")&&(c=rn(c)),m)m(this,e,h,c,t)&&(b=1);else if(h.substr(0,2)==="--")f=(getComputedStyle(e).getPropertyValue(h)+"").trim(),c+="",Sr.lastIndex=0,Sr.test(f)||(x=qe(f),_=qe(c),_?x!==_&&(f=Mr(e,h,f,_)+_):x&&(c+=x)),this.add(s,"setProperty",f,c,i,n,0,0,h),a.push(h),E.push(h,0,s[h]);else if(u!=="undefined"){if(l&&h in l?(f=typeof l[h]=="function"?l[h].call(t,i,e,n):l[h],Ie(f)&&~f.indexOf("random(")&&(f=rn(f)),qe(f+"")||f==="auto"||(f+=Pt.units[h]||qe(sr(e,h))||""),(f+"").charAt(1)==="="&&(f=sr(e,h))):f=sr(e,h),p=parseFloat(f),v=u==="string"&&c.charAt(1)==="="&&c.substr(0,2),v&&(c=c.substr(2)),d=parseFloat(c),h in qt&&(h==="autoAlpha"&&(p===1&&sr(e,"visibility")==="hidden"&&d&&(p=0),E.push("visibility",0,s.visibility),br(this,s,"visibility",p?"inherit":"hidden",d?"inherit":"hidden",!d)),h!=="scale"&&h!=="transform"&&(h=qt[h],~h.indexOf(",")&&(h=h.split(",")[0]))),S=h in ur,S){if(this.styles.save(h),y=c,u==="string"&&c.substring(0,6)==="var(--"){if(c=St(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var T=e.style.perspective;e.style.perspective=c,c=St(e,"perspective"),T?e.style.perspective=T:Er(e,"perspective")}d=parseFloat(c)}if(w||(P=e._gsap,P.renderTransform&&!r.parseTransform||ln(e,r.parseTransform),M=r.smoothOrigin!==!1&&P.smooth,w=this._pt=new pt(this._pt,s,de,0,1,P.renderTransform,P,0,-1),w.dep=1),h==="scale")this._pt=new pt(this._pt,P,"scaleY",P.scaleY,(v?hi(P.scaleY,v+d):d)-P.scaleY||0,Ca),this._pt.u=0,a.push("scaleY",h),h+="X";else if(h==="transformOrigin"){E.push(ht,0,s[ht]),c=Kc(c),P.svg?Aa(e,c,0,M,0,this):(_=parseFloat(c.split(" ")[2])||0,_!==P.zOrigin&&br(this,P,"zOrigin",P.zOrigin,_),br(this,s,h,qn(f),qn(c)));continue}else if(h==="svgOrigin"){Aa(e,c,1,M,0,this);continue}else if(h in Zo){ef(this,P,h,p,v?hi(p,v+c):c);continue}else if(h==="smoothOrigin"){br(this,P,"smooth",P.smooth,c);continue}else if(h==="force3D"){P[h]=c;continue}else if(h==="transform"){tf(this,c,e);continue}}else h in s||(h=Si(h)||h);if(S||(d||d===0)&&(p||p===0)&&!Ic.test(c)&&h in s)x=(f+"").substr((p+"").length),d||(d=0),_=qe(c)||(h in Pt.units?Pt.units[h]:x),x!==_&&(p=Mr(e,h,f,_)),this._pt=new pt(this._pt,S?P:s,h,p,(v?hi(p,v+d):d)-p,!S&&(_==="px"||h==="zIndex")&&r.autoRound!==!1?$c:Ca),this._pt.u=_||0,S&&y!==c?(this._pt.b=f,this._pt.e=y,this._pt.r=Bc):x!==_&&_!=="%"&&(this._pt.b=f,this._pt.r=Lc);else if(h in s)qc.call(this,e,h,f,v?v+c:c);else if(h in e)this.add(e,h,f||e[h],v?v+c:c,i,n);else if(h!=="parseTransform"){Ga(h,c);continue}S||(h in s?E.push(h,0,s[h]):typeof e[h]=="function"?E.push(h,2,e[h]()):E.push(h,1,f||e[h])),a.push(h)}}b&&Xo(this)},render:function(e,r){if(r.tween._time||!as())for(var t=r._pt;t;)t.r(e,t.d),t=t._next;else r.styles.revert()},get:sr,aliases:qt,getSetter:function(e,r,t){var i=qt[r];return i&&i.indexOf(",")<0&&(r=i),r in ur&&r!==ht&&(e._gsap.x||sr(e,"x"))?t&&Cs===t?r==="scale"?Vc:Nc:(Cs=t||{})&&(r==="scale"?Xc:Hc):e.style&&!Ha(e.style[r])?Fc:~r.indexOf("-")?Uc:rs(e,r)},core:{_removeProperty:Er,_getMatrix:os}};mt.utils.checkPrefix=Si;mt.core.getStyleSaver=qo;(function(o,e,r,t){var i=dt(o+","+e+","+r,function(n){ur[n]=1});dt(e,function(n){Pt.units[n]="deg",Zo[n]=1}),qt[i[13]]=o+","+e,dt(t,function(n){var a=n.split(":");qt[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");dt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){Pt.units[o]="px"});mt.registerPlugin(rl);var Ee=mt.registerPlugin(rl)||mt;Ee.core.Tween;function rf(o,e){for(var r=0;r<e.length;r++){var t=e[r];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(o,t.key,t)}}function nf(o,e,r){return e&&rf(o.prototype,e),o}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $e,An,ft,wr,kr,_i,il,Ur,xi,nl,lr,Nt,al,sl=function(){return $e||typeof window<"u"&&($e=window.gsap)&&$e.registerPlugin&&$e},ol=1,pi=[],W=[],Qt=[],Hi=Date.now,ja=function(e,r){return r},af=function(){var e=xi.core,r=e.bridge||{},t=e._scrollers,i=e._proxies;t.push.apply(t,W),i.push.apply(i,Qt),W=t,Qt=i,ja=function(a,s){return r[a](s)}},Pr=function(e,r){return~Qt.indexOf(e)&&Qt[Qt.indexOf(e)+1][r]},Yi=function(e){return!!~nl.indexOf(e)},rt=function(e,r,t,i,n){return e.addEventListener(r,t,{passive:i!==!1,capture:!!n})},tt=function(e,r,t,i){return e.removeEventListener(r,t,!!i)},gn="scrollLeft",_n="scrollTop",Da=function(){return lr&&lr.isPressed||W.cache++},Kn=function(e,r){var t=function i(n){if(n||n===0){ol&&ft.history.scrollRestoration!=="manual"&&(ft.history.scrollRestoration="manual");var a=lr&&lr.isPressed;n=i.v=Math.round(n)||(lr&&lr.iOS?1:0),e(n),i.cacheID=W.cache,a&&ja("ss",n)}else(r||W.cache!==i.cacheID||ja("ref"))&&(i.cacheID=W.cache,i.v=e());return i.v+i.offset};return t.offset=0,e&&t},st={s:gn,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Kn(function(o){return arguments.length?ft.scrollTo(o,Me.sc()):ft.pageXOffset||wr[gn]||kr[gn]||_i[gn]||0})},Me={s:_n,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:st,sc:Kn(function(o){return arguments.length?ft.scrollTo(st.sc(),o):ft.pageYOffset||wr[_n]||kr[_n]||_i[_n]||0})},lt=function(e,r){return(r&&r._ctx&&r._ctx.selector||$e.utils.toArray)(e)[0]||(typeof e=="string"&&$e.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},sf=function(e,r){for(var t=r.length;t--;)if(r[t]===e||r[t].contains(e))return!0;return!1},Ar=function(e,r){var t=r.s,i=r.sc;Yi(e)&&(e=wr.scrollingElement||kr);var n=W.indexOf(e),a=i===Me.sc?1:2;!~n&&(n=W.push(e)-1),W[n+a]||rt(e,"scroll",Da);var s=W[n+a],l=s||(W[n+a]=Kn(Pr(e,t),!0)||(Yi(e)?i:Kn(function(f){return arguments.length?e[t]=f:e[t]})));return l.target=e,s||(l.smooth=$e.getProperty(e,"scrollBehavior")==="smooth"),l},Ra=function(e,r,t){var i=e,n=e,a=Hi(),s=a,l=r||50,f=Math.max(500,l*3),c=function(m,h){var x=Hi();h||x-a>l?(n=i,i=m,s=a,a=x):t?i+=m:i=n+(m-n)/(x-s)*(a-s)},d=function(){n=i=t?0:i,s=a=0},p=function(m){var h=s,x=n,_=Hi();return(m||m===0)&&m!==i&&c(m),a===s||_-s>f?0:(i+(t?x:-x))/((t?_:a)-h)*1e3};return{update:c,reset:d,getVelocity:p}},ji=function(e,r){return r&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Ls=function(e){var r=Math.max.apply(Math,e),t=Math.min.apply(Math,e);return Math.abs(r)>=Math.abs(t)?r:t},ll=function(){xi=$e.core.globals().ScrollTrigger,xi&&xi.core&&af()},cl=function(e){return $e=e||sl(),!An&&$e&&typeof document<"u"&&document.body&&(ft=window,wr=document,kr=wr.documentElement,_i=wr.body,nl=[ft,wr,kr,_i],$e.utils.clamp,al=$e.core.context||function(){},Ur="onpointerenter"in _i?"pointer":"mouse",il=we.isTouch=ft.matchMedia&&ft.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ft||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Nt=we.eventTypes=("ontouchstart"in kr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in kr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ol=0},500),An=1),xi||ll(),An};st.op=Me;W.cache=0;var we=(function(){function o(r){this.init(r)}var e=o.prototype;return e.init=function(t){An||cl($e)||console.warn("Please gsap.registerPlugin(Observer)"),xi||ll();var i=t.tolerance,n=t.dragMinimum,a=t.type,s=t.target,l=t.lineHeight,f=t.debounce,c=t.preventDefault,d=t.onStop,p=t.onStopDelay,u=t.ignore,m=t.wheelSpeed,h=t.event,x=t.onDragStart,_=t.onDragEnd,v=t.onDrag,S=t.onPress,w=t.onRelease,P=t.onRight,M=t.onLeft,b=t.onUp,E=t.onDown,y=t.onChangeX,T=t.onChangeY,z=t.onChange,C=t.onToggleX,j=t.onToggleY,R=t.onHover,O=t.onHoverEnd,B=t.onMove,I=t.ignoreCheck,F=t.isNormalizer,G=t.onGestureStart,g=t.onGestureEnd,ne=t.onWheel,Je=t.onEnable,Ot=t.onDisable,pe=t.onClick,Oe=t.scrollSpeed,Ue=t.capture,he=t.allowClicks,Ze=t.lockAxis,Ne=t.onLockAxis;this.target=s=lt(s)||kr,this.vars=t,u&&(u=$e.utils.toArray(u)),i=i||1e-9,n=n||0,m=m||1,Oe=Oe||1,a=a||"wheel,touch,pointer",f=f!==!1,l||(l=parseFloat(ft.getComputedStyle(_i).lineHeight)||22);var dr,Ve,et,J,xe,ot,gt,k=this,_t=0,Zt=0,pr=t.passive||!c&&t.passive!==!1,me=Ar(s,st),er=Ar(s,Me),hr=me(),Dr=er(),Ae=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Nt[0]==="pointerdown",mr=Yi(s),ve=s.ownerDocument||wr,Lt=[0,0,0],Et=[0,0,0],tr=0,zi=function(){return tr=Hi()},ke=function($,Z){return(k.event=$)&&u&&sf($.target,u)||Z&&Ae&&$.pointerType!=="touch"||I&&I($,Z)},dn=function(){k._vx.reset(),k._vy.reset(),Ve.pause(),d&&d(k)},rr=function(){var $=k.deltaX=Ls(Lt),Z=k.deltaY=Ls(Et),A=Math.abs($)>=i,U=Math.abs(Z)>=i;z&&(A||U)&&z(k,$,Z,Lt,Et),A&&(P&&k.deltaX>0&&P(k),M&&k.deltaX<0&&M(k),y&&y(k),C&&k.deltaX<0!=_t<0&&C(k),_t=k.deltaX,Lt[0]=Lt[1]=Lt[2]=0),U&&(E&&k.deltaY>0&&E(k),b&&k.deltaY<0&&b(k),T&&T(k),j&&k.deltaY<0!=Zt<0&&j(k),Zt=k.deltaY,Et[0]=Et[1]=Et[2]=0),(J||et)&&(B&&B(k),et&&(x&&et===1&&x(k),v&&v(k),et=0),J=!1),ot&&!(ot=!1)&&Ne&&Ne(k),xe&&(ne(k),xe=!1),dr=0},ri=function($,Z,A){Lt[A]+=$,Et[A]+=Z,k._vx.update($),k._vy.update(Z),f?dr||(dr=requestAnimationFrame(rr)):rr()},ii=function($,Z){Ze&&!gt&&(k.axis=gt=Math.abs($)>Math.abs(Z)?"x":"y",ot=!0),gt!=="y"&&(Lt[2]+=$,k._vx.update($,!0)),gt!=="x"&&(Et[2]+=Z,k._vy.update(Z,!0)),f?dr||(dr=requestAnimationFrame(rr)):rr()},gr=function($){if(!ke($,1)){$=ji($,c);var Z=$.clientX,A=$.clientY,U=Z-k.x,L=A-k.y,N=k.isDragging;k.x=Z,k.y=A,(N||(U||L)&&(Math.abs(k.startX-Z)>=n||Math.abs(k.startY-A)>=n))&&(et||(et=N?2:1),N||(k.isDragging=!0),ii(U,L))}},Rr=k.onPress=function(V){ke(V,1)||V&&V.button||(k.axis=gt=null,Ve.pause(),k.isPressed=!0,V=ji(V),_t=Zt=0,k.startX=k.x=V.clientX,k.startY=k.y=V.clientY,k._vx.reset(),k._vy.reset(),rt(F?s:ve,Nt[1],gr,pr,!0),k.deltaX=k.deltaY=0,S&&S(k))},q=k.onRelease=function(V){if(!ke(V,1)){tt(F?s:ve,Nt[1],gr,!0);var $=!isNaN(k.y-k.startY),Z=k.isDragging,A=Z&&(Math.abs(k.x-k.startX)>3||Math.abs(k.y-k.startY)>3),U=ji(V);!A&&$&&(k._vx.reset(),k._vy.reset(),c&&he&&$e.delayedCall(.08,function(){if(Hi()-tr>300&&!V.defaultPrevented){if(V.target.click)V.target.click();else if(ve.createEvent){var L=ve.createEvent("MouseEvents");L.initMouseEvent("click",!0,!0,ft,1,U.screenX,U.screenY,U.clientX,U.clientY,!1,!1,!1,!1,0,null),V.target.dispatchEvent(L)}}})),k.isDragging=k.isGesturing=k.isPressed=!1,d&&Z&&!F&&Ve.restart(!0),et&&rr(),_&&Z&&_(k),w&&w(k,A)}},Ir=function($){return $.touches&&$.touches.length>1&&(k.isGesturing=!0)&&G($,k.isDragging)},Bt=function(){return(k.isGesturing=!1)||g(k)},$t=function($){if(!ke($)){var Z=me(),A=er();ri((Z-hr)*Oe,(A-Dr)*Oe,1),hr=Z,Dr=A,d&&Ve.restart(!0)}},Ft=function($){if(!ke($)){$=ji($,c),ne&&(xe=!0);var Z=($.deltaMode===1?l:$.deltaMode===2?ft.innerHeight:1)*m;ri($.deltaX*Z,$.deltaY*Z,0),d&&!F&&Ve.restart(!0)}},Or=function($){if(!ke($)){var Z=$.clientX,A=$.clientY,U=Z-k.x,L=A-k.y;k.x=Z,k.y=A,J=!0,d&&Ve.restart(!0),(U||L)&&ii(U,L)}},ni=function($){k.event=$,R(k)},ir=function($){k.event=$,O(k)},Ci=function($){return ke($)||ji($,c)&&pe(k)};Ve=k._dc=$e.delayedCall(p||.25,dn).pause(),k.deltaX=k.deltaY=0,k._vx=Ra(0,50,!0),k._vy=Ra(0,50,!0),k.scrollX=me,k.scrollY=er,k.isDragging=k.isGesturing=k.isPressed=!1,al(this),k.enable=function(V){return k.isEnabled||(rt(mr?ve:s,"scroll",Da),a.indexOf("scroll")>=0&&rt(mr?ve:s,"scroll",$t,pr,Ue),a.indexOf("wheel")>=0&&rt(s,"wheel",Ft,pr,Ue),(a.indexOf("touch")>=0&&il||a.indexOf("pointer")>=0)&&(rt(s,Nt[0],Rr,pr,Ue),rt(ve,Nt[2],q),rt(ve,Nt[3],q),he&&rt(s,"click",zi,!0,!0),pe&&rt(s,"click",Ci),G&&rt(ve,"gesturestart",Ir),g&&rt(ve,"gestureend",Bt),R&&rt(s,Ur+"enter",ni),O&&rt(s,Ur+"leave",ir),B&&rt(s,Ur+"move",Or)),k.isEnabled=!0,k.isDragging=k.isGesturing=k.isPressed=J=et=!1,k._vx.reset(),k._vy.reset(),hr=me(),Dr=er(),V&&V.type&&Rr(V),Je&&Je(k)),k},k.disable=function(){k.isEnabled&&(pi.filter(function(V){return V!==k&&Yi(V.target)}).length||tt(mr?ve:s,"scroll",Da),k.isPressed&&(k._vx.reset(),k._vy.reset(),tt(F?s:ve,Nt[1],gr,!0)),tt(mr?ve:s,"scroll",$t,Ue),tt(s,"wheel",Ft,Ue),tt(s,Nt[0],Rr,Ue),tt(ve,Nt[2],q),tt(ve,Nt[3],q),tt(s,"click",zi,!0),tt(s,"click",Ci),tt(ve,"gesturestart",Ir),tt(ve,"gestureend",Bt),tt(s,Ur+"enter",ni),tt(s,Ur+"leave",ir),tt(s,Ur+"move",Or),k.isEnabled=k.isPressed=k.isDragging=!1,Ot&&Ot(k))},k.kill=k.revert=function(){k.disable();var V=pi.indexOf(k);V>=0&&pi.splice(V,1),lr===k&&(lr=0)},pi.push(k),F&&Yi(s)&&(lr=k),k.enable(h)},nf(o,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),o})();we.version="3.15.1";we.create=function(o){return new we(o)};we.register=cl;we.getAll=function(){return pi.slice()};we.getById=function(o){return pi.filter(function(e){return e.vars.id===o})[0]};sl()&&$e.registerPlugin(we);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var D,ci,Y,re,wt,ee,ls,Qn,cn,Wi,Oi,xn,We,ia,Ia,nt,Bs,$s,fi,fl,pa,ul,it,Oa,dl,pl,xr,La,cs,vi,fs,zr,Ba,ha,vn=1,Ge=Date.now,ma=Ge(),It=0,Li=0,Fs=function(e,r,t){var i=yt(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return t["_"+r+"Clamp"]=i,i?e.substr(6,e.length-7):e},Us=function(e,r){return r&&(!yt(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},of=function o(){return Li&&requestAnimationFrame(o)},Ns=function(){return ia=1},Vs=function(){return ia=0},Wt=function(e){return e},Bi=function(e){return Math.round(e*1e5)/1e5||0},hl=function(){return typeof window<"u"},ml=function(){return D||hl()&&(D=window.gsap)&&D.registerPlugin&&D},Jr=function(e){return!!~ls.indexOf(e)},gl=function(e){return(e==="Height"?fs:Y["inner"+e])||wt["client"+e]||ee["client"+e]},_l=function(e){return Pr(e,"getBoundingClientRect")||(Jr(e)?function(){return On.width=Y.innerWidth,On.height=fs,On}:function(){return or(e)})},lf=function(e,r,t){var i=t.d,n=t.d2,a=t.a;return(a=Pr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(r?gl(n):e["client"+n])||0}},cf=function(e,r){return!r||~Qt.indexOf(e)?_l(e):function(){return On}},Kt=function(e,r){var t=r.s,i=r.d2,n=r.d,a=r.a;return Math.max(0,(t="scroll"+i)&&(a=Pr(e,t))?a()-_l(e)()[n]:Jr(e)?(wt[t]||ee[t])-gl(i):e[t]-e["offset"+i])},yn=function(e,r){for(var t=0;t<fi.length;t+=3)(!r||~r.indexOf(fi[t+1]))&&e(fi[t],fi[t+1],fi[t+2])},yt=function(e){return typeof e=="string"},Ke=function(e){return typeof e=="function"},$i=function(e){return typeof e=="number"},Nr=function(e){return typeof e=="object"},Di=function(e,r,t){return e&&e.progress(r?0:1)&&t&&e.pause()},si=function(e,r,t){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return r(e,t)}):r(e,t);i&&i.totalTime&&(e.callbackAnimation=i)}},oi=Math.abs,xl="left",vl="top",us="right",ds="bottom",qr="width",Kr="height",Gi="Right",qi="Left",Ki="Top",Qi="Bottom",Te="padding",At="margin",Pi="Width",ps="Height",Ce="px",jt=function(e){return Y.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},ff=function(e){var r=jt(e).position;e.style.position=r==="absolute"||r==="fixed"?r:"relative"},Xs=function(e,r){for(var t in r)t in e||(e[t]=r[t]);return e},or=function(e,r){var t=r&&jt(e)[Ia]!=="matrix(1, 0, 0, 1, 0, 0)"&&D.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return t&&t.progress(0).kill(),i},Jn=function(e,r){var t=r.d2;return e["offset"+t]||e["client"+t]||0},yl=function(e){var r=[],t=e.labels,i=e.duration(),n;for(n in t)r.push(t[n]/i);return r},uf=function(e){return function(r){return D.utils.snap(yl(e),r)}},hs=function(e){var r=D.utils.snap(e),t=Array.isArray(e)&&e.slice(0).sort(function(i,n){return i-n});return t?function(i,n,a){a===void 0&&(a=.001);var s;if(!n)return r(i);if(n>0){for(i-=a,s=0;s<t.length;s++)if(t[s]>=i)return t[s];return t[s-1]}else for(s=t.length,i+=a;s--;)if(t[s]<=i)return t[s];return t[0]}:function(i,n,a){a===void 0&&(a=.001);var s=r(i);return!n||Math.abs(s-i)<a||s-i<0==n<0?s:r(n<0?i-e:i+e)}},df=function(e){return function(r,t){return hs(yl(e))(r,t.direction)}},bn=function(e,r,t,i){return t.split(",").forEach(function(n){return e(r,n,i)})},Re=function(e,r,t,i,n){return e.addEventListener(r,t,{passive:!i,capture:!!n})},De=function(e,r,t,i){return e.removeEventListener(r,t,!!i)},wn=function(e,r,t){t=t&&t.wheelHandler,t&&(e(r,"wheel",t),e(r,"touchmove",t))},Hs={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},kn={toggleActions:"play",anticipatePin:0},Zn={top:0,left:0,center:.5,bottom:1,right:1},jn=function(e,r){if(yt(e)){var t=e.indexOf("="),i=~t?+(e.charAt(t-1)+1)*parseFloat(e.substr(t+1)):0;~t&&(e.indexOf("%")>t&&(i*=r/100),e=e.substr(0,t-1)),e=i+(e in Zn?Zn[e]*r:~e.indexOf("%")?parseFloat(e)*r/100:parseFloat(e)||0)}return e},Tn=function(e,r,t,i,n,a,s,l){var f=n.startColor,c=n.endColor,d=n.fontSize,p=n.indent,u=n.fontWeight,m=re.createElement("div"),h=Jr(t)||Pr(t,"pinType")==="fixed",x=e.indexOf("scroller")!==-1,_=h?ee:t.tagName==="IFRAME"?t.contentDocument.body:t,v=e.indexOf("start")!==-1,S=v?f:c,w="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return w+="position:"+((x||l)&&h?"fixed;":"absolute;"),(x||l||!h)&&(w+=(i===Me?us:ds)+":"+(a+parseFloat(p))+"px;"),s&&(w+="box-sizing:border-box;text-align:left;width:"+s.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(r?" marker-"+r:"")),m.style.cssText=w,m.innerText=r||r===0?e+"-"+r:e,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],Dn(m,0,i,v),m},Dn=function(e,r,t,i){var n={display:"block"},a=t[i?"os2":"p2"],s=t[i?"p2":"os2"];e._isFlipped=i,n[t.a+"Percent"]=i?-100:0,n[t.a]=i?"1px":0,n["border"+a+Pi]=1,n["border"+s+Pi]=0,n[t.p]=r+"px",D.set(e,n)},H=[],$a={},fn,Ys=function(){return Ge()-It>34&&(fn||(fn=requestAnimationFrame(cr)))},li=function(){(!it||!it.isPressed||it.startX>ee.clientWidth)&&(W.cache++,it?fn||(fn=requestAnimationFrame(cr)):cr(),It||ei("scrollStart"),It=Ge())},ga=function(){pl=Y.innerWidth,dl=Y.innerHeight},Fi=function(e){W.cache++,(e===!0||!We&&!ul&&!re.fullscreenElement&&!re.webkitFullscreenElement&&(!Oa||pl!==Y.innerWidth||Math.abs(Y.innerHeight-dl)>Y.innerHeight*.25))&&Qn.restart(!0)},Zr={},pf=[],bl=function o(){return De(X,"scrollEnd",o)||Xr(!0)},ei=function(e){return Zr[e]&&Zr[e].map(function(r){return r()})||pf},vt=[],wl=function(e){for(var r=0;r<vt.length;r+=5)(!e||vt[r+4]&&vt[r+4].query===e)&&(vt[r].style.cssText=vt[r+1],vt[r].getBBox&&vt[r].setAttribute("transform",vt[r+2]||""),vt[r+3].uncache=1)},kl=function(){W.cache++,W.forEach(function(e){return Ke(e)&&(e.rec=e())})},ms=function(e,r){var t;for(nt=0;nt<H.length;nt++)t=H[nt],t&&(!r||t._ctx===r)&&(e?t.kill(1):t.revert(!0,!0));zr=!0,r&&wl(r),r||ei("revert")},Tl=function(e,r){W.cache++,(r||!at)&&W.forEach(function(t){return Ke(t)&&t.cacheID++&&(t.rec=0)}),yt(e)&&(cs=e,Y.history.scrollRestoration!==e&&(Y.history.scrollRestoration=e))},at,Qr=0,Ws,hf=function(){if(Ws!==Qr){var e=Ws=Qr;requestAnimationFrame(function(){return e===Qr&&Xr(!0)})}},Sl=function(){ee.appendChild(vi),fs=!it&&vi.offsetHeight||Y.innerHeight,ee.removeChild(vi)},Gs=function(e){return cn(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r){return r.style.display=e?"none":"block"})},Xr=function(e,r){if(wt=re.documentElement,ee=re.body,ls=[Y,re,wt,ee],It&&!e&&!zr){Re(X,"scrollEnd",bl);return}Sl(),at=X.isRefreshing=!0,zr||kl();var t=ei("refreshInit");fl&&X.sort(),r||ms(),W.forEach(function(i){Ke(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),H.slice(0).forEach(function(i){return i.refresh()}),zr=!1,H.forEach(function(i){if(i._subPinOffset&&i.pin){var n=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[n];i.revert(!0,1),i.adjustPinSpacing(i.pin[n]-a),i.refresh()}}),Ba=1,Gs(!0),H.forEach(function(i){var n=Kt(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>n,s=i._startClamp&&i.start>=n;(a||s)&&i.setPositions(s?n-1:i.start,a?Math.max(s?n:i.start+1,n):i.end,!0)}),Gs(!1),Ba=0,t.forEach(function(i){return i&&i.render&&i.render(-1)}),W.forEach(function(i){Ke(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Tl(cs,1),Qn.pause(),Qr++,at=2,cr(2),H.forEach(function(i){return Ke(i.vars.onRefresh)&&i.vars.onRefresh(i)}),at=X.isRefreshing=!1,ei("refresh")},Fa=0,Rn=1,Ji,cr=function(e){if(e===2||!at&&!zr){X.isUpdating=!0,Ji&&Ji.update(0);var r=H.length,t=Ge(),i=t-ma>=50,n=r&&H[0].scroll();if(Rn=Fa>n?-1:1,at||(Fa=n),i&&(It&&!ia&&t-It>200&&(It=0,ei("scrollEnd")),Oi=ma,ma=t),Rn<0){for(nt=r;nt-- >0;)H[nt]&&H[nt].update(0,i);Rn=1}else for(nt=0;nt<r;nt++)H[nt]&&H[nt].update(0,i);X.isUpdating=!1}fn=0},Ua=[xl,vl,ds,us,At+Qi,At+Gi,At+Ki,At+qi,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],In=Ua.concat([qr,Kr,"boxSizing","max"+Pi,"max"+ps,"position",At,Te,Te+Ki,Te+Gi,Te+Qi,Te+qi]),mf=function(e,r,t){yi(t);var i=e._gsap;if(i.spacerIsNative)yi(i.spacerState);else if(e._gsap.swappedIn){var n=r.parentNode;n&&(n.insertBefore(e,r),n.removeChild(r))}e._gsap.swappedIn=!1},_a=function(e,r,t,i){if(!e._gsap.swappedIn){for(var n=Ua.length,a=r.style,s=e.style,l;n--;)l=Ua[n],a[l]=t[l];a.position=t.position==="absolute"?"absolute":"relative",t.display==="inline"&&(a.display="inline-block"),s[ds]=s[us]="auto",a.flexBasis=t.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[qr]=Jn(e,st)+Ce,a[Kr]=Jn(e,Me)+Ce,a[Te]=s[At]=s[vl]=s[xl]="0",yi(i),s[qr]=s["max"+Pi]=t[qr],s[Kr]=s["max"+ps]=t[Kr],s[Te]=t[Te],e.parentNode!==r&&(e.parentNode.insertBefore(r,e),r.appendChild(e)),e._gsap.swappedIn=!0}},gf=/([A-Z])/g,yi=function(e){if(e){var r=e.t.style,t=e.length,i=0,n,a;for((e.t._gsap||D.core.getCache(e.t)).uncache=1;i<t;i+=2)a=e[i+1],n=e[i],a?r[n]=a:r[n]&&r.removeProperty(n.replace(gf,"-$1").toLowerCase())}},Sn=function(e){for(var r=In.length,t=e.style,i=[],n=0;n<r;n++)i.push(In[n],t[In[n]]);return i.t=e,i},_f=function(e,r,t){for(var i=[],n=e.length,a=t?8:0,s;a<n;a+=2)s=e[a],i.push(s,s in r?r[s]:e[a+1]);return i.t=e.t,i},On={left:0,top:0},qs=function(e,r,t,i,n,a,s,l,f,c,d,p,u,m){Ke(e)&&(e=e(l)),yt(e)&&e.substr(0,3)==="max"&&(e=p+(e.charAt(4)==="="?jn("0"+e.substr(3),t):0));var h=u?u.time():0,x,_,v;if(u&&u.seek(0),isNaN(e)||(e=+e),$i(e))u&&(e=D.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,p,e)),s&&Dn(s,t,i,!0);else{Ke(r)&&(r=r(l));var S=(e||"0").split(" "),w,P,M,b;v=lt(r,l)||ee,w=or(v)||{},(!w||!w.left&&!w.top)&&jt(v).display==="none"&&(b=v.style.display,v.style.display="block",w=or(v),b?v.style.display=b:v.style.removeProperty("display")),P=jn(S[0],w[i.d]),M=jn(S[1]||"0",t),e=w[i.p]-f[i.p]-c+P+n-M,s&&Dn(s,M,i,t-M<20||s._isStart&&M>20),t-=t-M}if(m&&(l[m]=e||-.001,e<0&&(e=0)),a){var E=e+t,y=a._isStart;x="scroll"+i.d2,Dn(a,E,i,y&&E>20||!y&&(d?Math.max(ee[x],wt[x]):a.parentNode[x])<=E+1),d&&(f=or(s),d&&(a.style[i.op.p]=f[i.op.p]-i.op.m-a._offset+Ce))}return u&&v&&(x=or(v),u.seek(p),_=or(v),u._caScrollDist=x[i.p]-_[i.p],e=e/u._caScrollDist*p),u&&u.seek(h),u?e:Math.round(e)},xf=/(webkit|moz|length|cssText|inset)/i,Ks=function(e,r,t,i){if(e.parentNode!==r){var n=e.style,a,s;if(r===ee){e._stOrig=n.cssText,s=jt(e);for(a in s)!+a&&!xf.test(a)&&s[a]&&typeof n[a]=="string"&&a!=="0"&&(n[a]=s[a]);n.top=t,n.left=i}else n.cssText=e._stOrig;D.core.getCache(e).uncache=1,r.appendChild(e)}},Pl=function(e,r,t){var i=r,n=i;return function(a){var s=Math.round(e());return s!==i&&s!==n&&Math.abs(s-i)>3&&Math.abs(s-n)>3&&(a=s,t&&t()),n=i,i=Math.round(a),i}},Pn=function(e,r,t){var i={};i[r.p]="+="+t,D.set(e,i)},Qs=function(e,r){var t=Ar(e,r),i="_scroll"+r.p2,n=function a(s,l,f,c,d){var p=a.tween,u=l.onComplete,m={};f=f||t();var h=Pl(t,f,function(){p.kill(),a.tween=0});return d=c&&d||0,c=c||s-f,p&&p.kill(),l[i]=s,l.inherit=!1,l.modifiers=m,m[i]=function(){return h(f+c*p.ratio+d*p.ratio*p.ratio)},l.onUpdate=function(){W.cache++,a.tween&&cr()},l.onComplete=function(){a.tween=0,u&&u.call(p)},p=a.tween=D.to(e,l),p};return e[i]=t,t.wheelHandler=function(){return n.tween&&n.tween.kill()&&(n.tween=0)},Re(e,"wheel",t.wheelHandler),X.isTouch&&Re(e,"touchmove",t.wheelHandler),n},X=(function(){function o(r,t){ci||o.register(D)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),La(this),this.init(r,t)}var e=o.prototype;return e.init=function(t,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Li){this.update=this.refresh=this.kill=Wt;return}t=Xs(yt(t)||$i(t)||t.nodeType?{trigger:t}:t,kn);var n=t,a=n.onUpdate,s=n.toggleClass,l=n.id,f=n.onToggle,c=n.onRefresh,d=n.scrub,p=n.trigger,u=n.pin,m=n.pinSpacing,h=n.invalidateOnRefresh,x=n.anticipatePin,_=n.onScrubComplete,v=n.onSnapComplete,S=n.once,w=n.snap,P=n.pinReparent,M=n.pinSpacer,b=n.containerAnimation,E=n.fastScrollEnd,y=n.preventOverlaps,T=t.horizontal||t.containerAnimation&&t.horizontal!==!1?st:Me,z=!d&&d!==0,C=lt(t.scroller||Y),j=D.core.getCache(C),R=Jr(C),O=("pinType"in t?t.pinType:Pr(C,"pinType")||R&&"fixed")==="fixed",B=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],I=z&&t.toggleActions.split(" "),F="markers"in t?t.markers:kn.markers,G=R?0:parseFloat(jt(C)["border"+T.p2+Pi])||0,g=this,ne=t.onRefreshInit&&function(){return t.onRefreshInit(g)},Je=lf(C,R,T),Ot=cf(C,R),pe=0,Oe=0,Ue=0,he=Ar(C,T),Ze,Ne,dr,Ve,et,J,xe,ot,gt,k,_t,Zt,pr,me,er,hr,Dr,Ae,mr,ve,Lt,Et,tr,zi,ke,dn,rr,ri,ii,gr,Rr,q,Ir,Bt,$t,Ft,Or,ni,ir;if(g._startClamp=g._endClamp=!1,g._dir=T,x*=45,g.scroller=C,g.scroll=b?b.time.bind(b):he,Ve=he(),zr&&he.rec==null&&(he.rec=Ve),g.vars=t,i=i||t.animation,"refreshPriority"in t&&(fl=1,t.refreshPriority===-9999&&(Ji=g)),j.tweenScroll=j.tweenScroll||{top:Qs(C,Me),left:Qs(C,st)},g.tweenTo=Ze=j.tweenScroll[T.p],g.scrubDuration=function(A){Ir=$i(A)&&A,Ir?q?q.duration(A):q=D.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ir,paused:!0,onComplete:function(){return _&&_(g)}}):(q&&q.progress(1).kill(),q=0)},i&&(i.vars.lazy=!1,i._initted&&!g.isReverted||i.vars.immediateRender!==!1&&t.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),g.animation=i.pause(),i.scrollTrigger=g,g.scrubDuration(d),gr=0,l||(l=i.vars.id)),w&&((!Nr(w)||w.push)&&(w={snapTo:w}),"scrollBehavior"in ee.style&&D.set(R?[ee,wt]:C,{scrollBehavior:"auto"}),W.forEach(function(A){return Ke(A)&&A.target===(R?re.scrollingElement||wt:C)&&(A.smooth=!1)}),dr=Ke(w.snapTo)?w.snapTo:w.snapTo==="labels"?uf(i):w.snapTo==="labelsDirectional"?df(i):w.directional!==!1?function(A,U){return hs(w.snapTo)(A,Ge()-Oe<500?0:U.direction)}:D.utils.snap(w.snapTo),Bt=w.duration||{min:.1,max:2},Bt=Nr(Bt)?Wi(Bt.min,Bt.max):Wi(Bt,Bt),$t=D.delayedCall(w.delay||Ir/2||.1,function(){var A=he(),U=Ge()-Oe<500,L=Ze.tween;if((U||Math.abs(g.getVelocity())<10)&&!L&&!ia&&pe!==A){var N=(A-J)/me,je=i&&!z?i.totalProgress():N,K=U?0:(je-Rr)/(Ge()-Oi)*1e3||0,ye=D.utils.clamp(-N,1-N,oi(K/2)*K/.185),Xe=N+(w.inertia===!1?0:ye),ge,oe,ae=w,Ut=ae.onStart,ce=ae.onInterrupt,xt=ae.onComplete;if(ge=dr(Xe,g),$i(ge)||(ge=Xe),oe=Math.max(0,Math.round(J+ge*me)),A<=xe&&A>=J&&oe!==A){if(L&&!L._initted&&L.data<=oi(oe-A))return;w.inertia===!1&&(ye=ge-N),Ze(oe,{duration:Bt(oi(Math.max(oi(Xe-je),oi(ge-je))*.185/K/.05||0)),ease:w.ease||"power3",data:oi(oe-A),onInterrupt:function(){return $t.restart(!0)&&ce&&si(g,ce)},onComplete:function(){g.update(),pe=he(),i&&!z&&(q?q.resetTo("totalProgress",ge,i._tTime/i._tDur):i.progress(ge)),gr=Rr=i&&!z?i.totalProgress():g.progress,v&&v(g),xt&&si(g,xt)}},A,ye*me,oe-A-ye*me),Ut&&si(g,Ut,Ze.tween)}}else g.isActive&&pe!==A&&$t.restart(!0)}).pause()),l&&($a[l]=g),p=g.trigger=lt(p||u!==!0&&u),ir=p&&p._gsap&&p._gsap.stRevert,ir&&(ir=ir(g)),u=u===!0?p:lt(u),yt(s)&&(s={targets:p,className:s}),u&&(m===!1||m===At||(m=!m&&u.parentNode&&u.parentNode.style&&jt(u.parentNode).display==="flex"?!1:Te),g.pin=u,Ne=D.core.getCache(u),Ne.spacer?er=Ne.pinState:(M&&(M=lt(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),Ne.spacerIsNative=!!M,M&&(Ne.spacerState=Sn(M))),Ne.spacer=Ae=M||re.createElement("div"),Ae.classList.add("pin-spacer"),l&&Ae.classList.add("pin-spacer-"+l),Ne.pinState=er=Sn(u)),t.force3D!==!1&&D.set(u,{force3D:!0}),g.spacer=Ae=Ne.spacer,ii=jt(u),zi=ii[m+T.os2],ve=D.getProperty(u),Lt=D.quickSetter(u,T.a,Ce),_a(u,Ae,ii),Dr=Sn(u)),F){Zt=Nr(F)?Xs(F,Hs):Hs,k=Tn("scroller-start",l,C,T,Zt,0),_t=Tn("scroller-end",l,C,T,Zt,0,k),mr=k["offset"+T.op.d2];var Ci=lt(Pr(C,"content")||C);ot=this.markerStart=Tn("start",l,Ci,T,Zt,mr,0,b),gt=this.markerEnd=Tn("end",l,Ci,T,Zt,mr,0,b),b&&(ni=D.quickSetter([ot,gt],T.a,Ce)),!O&&!(Qt.length&&Pr(C,"fixedMarkers")===!0)&&(ff(R?ee:C),D.set([k,_t],{force3D:!0}),dn=D.quickSetter(k,T.a,Ce),ri=D.quickSetter(_t,T.a,Ce))}if(b){var V=b.vars.onUpdate,$=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){g.update(0,0,1),V&&V.apply(b,$||[])})}if(g.previous=function(){return H[H.indexOf(g)-1]},g.next=function(){return H[H.indexOf(g)+1]},g.revert=function(A,U){if(!U)return g.kill(!0);var L=A!==!1||!g.enabled,N=We;L!==g.isReverted&&(L&&(Ft=Math.max(he(),g.scroll.rec||0),Ue=g.progress,Or=i&&i.progress()),ot&&[ot,gt,k,_t].forEach(function(je){return je.style.display=L?"none":"block"}),L&&(We=g,g.update(L)),u&&(!P||!g.isActive)&&(L?mf(u,Ae,er):_a(u,Ae,jt(u),ke)),L||g.update(L),We=N,g.isReverted=L)},g.refresh=function(A,U,L,N){if(!((We||!g.enabled)&&!U)){if(u&&A&&It){Re(o,"scrollEnd",bl);return}!at&&ne&&ne(g),We=g,Ze.tween&&!L&&(Ze.tween.kill(),Ze.tween=0),q&&q.pause(),h&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(_r){return _r.vars.immediateRender&&_r.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),g.isReverted||g.revert(!0,!0),g._subPinOffset=!1;var je=Je(),K=Ot(),ye=b?b.duration():Kt(C,T),Xe=me<=.01||!me,ge=0,oe=N||0,ae=Nr(L)?L.end:t.end,Ut=t.endTrigger||p,ce=Nr(L)?L.start:t.start||(t.start===0||!p?0:u?"0 0":"0 100%"),xt=g.pinnedContainer=t.pinnedContainer&&lt(t.pinnedContainer,g),Vt=p&&Math.max(0,H.indexOf(g))||0,Le=Vt,Be,He,Lr,pn,Ye,Pe,Xt,na,gs,Ei,Ht,Mi,hn;for(F&&Nr(L)&&(Mi=D.getProperty(k,T.p),hn=D.getProperty(_t,T.p));Le-- >0;)Pe=H[Le],Pe.end||Pe.refresh(0,1)||(We=g),Xt=Pe.pin,Xt&&(Xt===p||Xt===u||Xt===xt)&&!Pe.isReverted&&(Ei||(Ei=[]),Ei.unshift(Pe),Pe.revert(!0,!0)),Pe!==H[Le]&&(Vt--,Le--);for(Ke(ce)&&(ce=ce(g)),ce=Fs(ce,"start",g),J=qs(ce,p,je,T,he(),ot,k,g,K,G,O,ye,b,g._startClamp&&"_startClamp")||(u?-.001:0),Ke(ae)&&(ae=ae(g)),yt(ae)&&!ae.indexOf("+=")&&(~ae.indexOf(" ")?ae=(yt(ce)?ce.split(" ")[0]:"")+ae:(ge=jn(ae.substr(2),je),ae=yt(ce)?ce:(b?D.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,J):J)+ge,Ut=p)),ae=Fs(ae,"end",g),xe=Math.max(J,qs(ae||(Ut?"100% 0":ye),Ut,je,T,he()+ge,gt,_t,g,K,G,O,ye,b,g._endClamp&&"_endClamp"))||-.001,ge=0,Le=Vt;Le--;)Pe=H[Le]||{},Xt=Pe.pin,Xt&&Pe.start-Pe._pinPush<=J&&!b&&Pe.end>0&&(Be=Pe.end-(g._startClamp?Math.max(0,Pe.start):Pe.start),(Xt===p&&Pe.start-Pe._pinPush<J||Xt===xt)&&isNaN(ce)&&(ge+=Be*(1-Pe.progress)),Xt===u&&(oe+=Be));if(J+=ge,xe+=ge,g._startClamp&&(g._startClamp+=ge),g._endClamp&&!at&&(g._endClamp=xe||-.001,xe=Math.min(xe,Kt(C,T))),me=xe-J||(J-=.01)&&.001,Xe&&(Ue=D.utils.clamp(0,1,D.utils.normalize(J,xe,Ft))),g._pinPush=oe,ot&&ge&&(Be={},Be[T.a]="+="+ge,xt&&(Be[T.p]="-="+he()),D.set([ot,gt],Be)),u&&!(Ba&&g.end>=Kt(C,T)))Be=jt(u),pn=T===Me,Lr=he(),Et=parseFloat(ve(T.a))+oe,!ye&&xe>1&&(Ht=(R?re.scrollingElement||wt:C).style,Ht={style:Ht,value:Ht["overflow"+T.a.toUpperCase()]},R&&jt(ee)["overflow"+T.a.toUpperCase()]!=="scroll"&&(Ht.style["overflow"+T.a.toUpperCase()]="scroll")),_a(u,Ae,Be),Dr=Sn(u),He=or(u,!0),na=O&&Ar(C,pn?st:Me)(),m?(ke=[m+T.os2,me+oe+Ce],ke.t=Ae,Le=m===Te?Jn(u,T)+me+oe:0,Le&&(ke.push(T.d,Le+Ce),Ae.style.flexBasis!=="auto"&&(Ae.style.flexBasis=Le+Ce)),yi(ke),xt&&H.forEach(function(_r){_r.pin===xt&&_r.vars.pinSpacing!==!1&&(_r._subPinOffset=!0)}),O&&he(Ft)):(Le=Jn(u,T),Le&&Ae.style.flexBasis!=="auto"&&(Ae.style.flexBasis=Le+Ce)),O&&(Ye={top:He.top+(pn?Lr-J:na)+Ce,left:He.left+(pn?na:Lr-J)+Ce,boxSizing:"border-box",position:"fixed"},Ye[qr]=Ye["max"+Pi]=Math.ceil(He.width)+Ce,Ye[Kr]=Ye["max"+ps]=Math.ceil(He.height)+Ce,Ye[At]=Ye[At+Ki]=Ye[At+Gi]=Ye[At+Qi]=Ye[At+qi]="0",Ye[Te]=Be[Te],Ye[Te+Ki]=Be[Te+Ki],Ye[Te+Gi]=Be[Te+Gi],Ye[Te+Qi]=Be[Te+Qi],Ye[Te+qi]=Be[Te+qi],hr=_f(er,Ye,P),at&&he(0)),i?(gs=i._initted,pa(1),i.render(i.duration(),!0,!0),tr=ve(T.a)-Et+me+oe,rr=Math.abs(me-tr)>1,O&&rr&&hr.splice(hr.length-2,2),i.render(0,!0,!0),gs||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),pa(0)):tr=me,Ht&&(Ht.value?Ht.style["overflow"+T.a.toUpperCase()]=Ht.value:Ht.style.removeProperty("overflow-"+T.a));else if(p&&he()&&!b)for(He=p.parentNode;He&&He!==ee;)He._pinOffset&&(J-=He._pinOffset,xe-=He._pinOffset),He=He.parentNode;Ei&&Ei.forEach(function(_r){return _r.revert(!1,!0)}),g.start=J,g.end=xe,Ve=et=at?Ft:he(),!b&&!at&&!zr&&(Ve<Ft&&he(Ft),g.scroll.rec=0),g.revert(!1,!0),Oe=Ge(),$t&&(pe=-1,$t.restart(!0)),We=0,i&&z&&(i._initted||Or)&&i.progress()!==Or&&i.progress(Or||0,!0).render(i.time(),!0,!0),(Xe||Ue!==g.progress||b||h||i&&!i._initted)&&(i&&!z&&(i._initted||Ue||i.vars.immediateRender!==!1)&&i.totalProgress(b&&J<-.001&&!Ue?D.utils.normalize(J,xe,0):Ue,!0),g.progress=Xe||(Ve-J)/me===Ue?0:Ue),u&&m&&(Ae._pinOffset=Math.round(g.progress*tr)),q&&q.invalidate(),isNaN(Mi)||(Mi-=D.getProperty(k,T.p),hn-=D.getProperty(_t,T.p),Pn(k,T,Mi),Pn(ot,T,Mi-(N||0)),Pn(_t,T,hn),Pn(gt,T,hn-(N||0))),Xe&&!at&&g.update(),c&&!at&&!pr&&(pr=!0,c(g),pr=!1)}},g.getVelocity=function(){return(he()-et)/(Ge()-Oi)*1e3||0},g.endAnimation=function(){Di(g.callbackAnimation),i&&(q?q.progress(1):i.paused()?z||Di(i,g.direction<0,1):Di(i,i.reversed()))},g.labelToScroll=function(A){return i&&i.labels&&(J||g.refresh()||J)+i.labels[A]/i.duration()*me||0},g.getTrailing=function(A){var U=H.indexOf(g),L=g.direction>0?H.slice(0,U).reverse():H.slice(U+1);return(yt(A)?L.filter(function(N){return N.vars.preventOverlaps===A}):L).filter(function(N){return g.direction>0?N.end<=J:N.start>=xe})},g.update=function(A,U,L){if(!(b&&!L&&!A)){var N=at===!0?Ft:g.scroll(),je=A?0:(N-J)/me,K=je<0?0:je>1?1:je||0,ye=g.progress,Xe,ge,oe,ae,Ut,ce,xt,Vt;if(U&&(et=Ve,Ve=b?he():N,w&&(Rr=gr,gr=i&&!z?i.totalProgress():K)),x&&u&&!We&&!vn&&It&&(!K&&J<N+(N-et)/(Ge()-Oi)*x?K=1e-4:K===1&&xe>N+(N-et)/(Ge()-Oi)*x&&(K=.9999)),K!==ye&&g.enabled){if(Xe=g.isActive=!!K&&K<1,ge=!!ye&&ye<1,ce=Xe!==ge,Ut=ce||!!K!=!!ye,g.direction=K>ye?1:-1,g.progress=K,Ut&&!We&&(oe=K&&!ye?0:K===1?1:ye===1?2:3,z&&(ae=!ce&&I[oe+1]!=="none"&&I[oe+1]||I[oe],Vt=i&&(ae==="complete"||ae==="reset"||ae in i))),y&&(ce||Vt)&&(Vt||d||!i)&&(Ke(y)?y(g):g.getTrailing(y).forEach(function(Lr){return Lr.endAnimation()})),z||(q&&!We&&!vn?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",K,i._tTime/i._tDur):(q.vars.totalProgress=K,q.invalidate().restart())):i&&i.totalProgress(K,!!(We&&(Oe||A)))),u){if(A&&m&&(Ae.style[m+T.os2]=zi),!O)Lt(Bi(Et+tr*K));else if(Ut){if(xt=!A&&K>ye&&xe+1>N&&N+1>=Kt(C,T),P)if(!A&&(Xe||xt)){var Le=or(u,!0),Be=N-J;Ks(u,ee,Le.top+(T===Me?Be:0)+Ce,Le.left+(T===Me?0:Be)+Ce)}else Ks(u,Ae);yi(Xe||xt?hr:Dr),rr&&K<1&&Xe||Lt(Et+(K===1&&!xt?tr:0))}}w&&!Ze.tween&&!We&&!vn&&$t.restart(!0),s&&(ce||S&&K&&(K<1||!ha))&&cn(s.targets).forEach(function(Lr){return Lr.classList[Xe||S?"add":"remove"](s.className)}),a&&!z&&!A&&a(g),Ut&&!We?(z&&(Vt&&(ae==="complete"?i.pause().totalProgress(1):ae==="reset"?i.restart(!0).pause():ae==="restart"?i.restart(!0):i[ae]()),a&&a(g)),(ce||!ha)&&(f&&ce&&si(g,f),B[oe]&&si(g,B[oe]),S&&(K===1?g.kill(!1,1):B[oe]=0),ce||(oe=K===1?1:3,B[oe]&&si(g,B[oe]))),E&&!Xe&&Math.abs(g.getVelocity())>($i(E)?E:2500)&&(Di(g.callbackAnimation),q?q.progress(1):Di(i,ae==="reverse"?1:!K,1))):z&&a&&!We&&a(g)}if(ri){var He=b?N/b.duration()*(b._caScrollDist||0):N;dn(He+(k._isFlipped?1:0)),ri(He)}ni&&ni(-N/b.duration()*(b._caScrollDist||0))}},g.enable=function(A,U){g.enabled||(g.enabled=!0,Re(C,"resize",Fi),R||Re(C,"scroll",li),ne&&Re(o,"refreshInit",ne),A!==!1&&(g.progress=Ue=0,Ve=et=pe=he()),U!==!1&&g.refresh())},g.getTween=function(A){return A&&Ze?Ze.tween:q},g.setPositions=function(A,U,L,N){if(b){var je=b.scrollTrigger,K=b.duration(),ye=je.end-je.start;A=je.start+ye*A/K,U=je.start+ye*U/K}g.refresh(!1,!1,{start:Us(A,L&&!!g._startClamp),end:Us(U,L&&!!g._endClamp)},N),g.update()},g.adjustPinSpacing=function(A){if(ke&&A){var U=ke.indexOf(T.d)+1;ke[U]=parseFloat(ke[U])+A+Ce,ke[1]=parseFloat(ke[1])+A+Ce,yi(ke)}},g.disable=function(A,U){if(A!==!1&&g.revert(!0,!0),g.enabled&&(g.enabled=g.isActive=!1,U||q&&q.pause(),Ft=0,Ne&&(Ne.uncache=1),ne&&De(o,"refreshInit",ne),$t&&($t.pause(),Ze.tween&&Ze.tween.kill()&&(Ze.tween=0)),!R)){for(var L=H.length;L--;)if(H[L].scroller===C&&H[L]!==g)return;De(C,"resize",Fi),R||De(C,"scroll",li)}},g.kill=function(A,U){g.disable(A,U),q&&!U&&q.kill(),l&&delete $a[l];var L=H.indexOf(g);L>=0&&H.splice(L,1),L===nt&&Rn>0&&nt--,L=0,H.forEach(function(N){return N.scroller===g.scroller&&(L=1)}),L||at||zr||(g.scroll.rec=0),i&&(i.scrollTrigger=null,A&&i.revert({kill:!1}),U||i.kill()),ot&&[ot,gt,k,_t].forEach(function(N){return N.parentNode&&N.parentNode.removeChild(N)}),Ji===g&&(Ji=0),u&&(Ne&&(Ne.uncache=1),L=0,H.forEach(function(N){return N.pin===u&&L++}),L||(Ne.spacer=0)),t.onKill&&t.onKill(g)},H.push(g),g.enable(!1,!1),ir&&ir(g),i&&i.add&&!me){var Z=g.update;g.update=function(){g.update=Z,W.cache++,J||xe||g.refresh()},D.delayedCall(.01,g.update),me=.01,J=xe=0}else g.refresh();u&&hf()},o.register=function(t){return ci||(D=t||ml(),hl()&&window.document&&o.enable(),ci=Li),ci},o.defaults=function(t){if(t)for(var i in t)kn[i]=t[i];return kn},o.disable=function(t,i){Li=0,H.forEach(function(a){return a[i?"kill":"disable"](t)}),De(Y,"wheel",li),De(re,"scroll",li),clearInterval(xn),De(re,"touchcancel",Wt),De(ee,"touchstart",Wt),bn(De,re,"pointerdown,touchstart,mousedown",Ns),bn(De,re,"pointerup,touchend,mouseup",Vs),Qn.kill(),yn(De);for(var n=0;n<W.length;n+=3)wn(De,W[n],W[n+1]),wn(De,W[n],W[n+2])},o.enable=function(){if(Y=window,re=document,wt=re.documentElement,ee=re.body,D){if(cn=D.utils.toArray,Wi=D.utils.clamp,La=D.core.context||Wt,pa=D.core.suppressOverwrites||Wt,cs=Y.history.scrollRestoration||"auto",Fa=Y.pageYOffset||0,D.core.globals("ScrollTrigger",o),ee){Li=1,vi=document.createElement("div"),vi.style.height="100vh",vi.style.position="absolute",Sl(),of(),we.register(D),o.isTouch=we.isTouch,xr=we.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Oa=we.isTouch===1,Re(Y,"wheel",li),ls=[Y,re,wt,ee],D.matchMedia?(o.matchMedia=function(c){var d=D.matchMedia(),p;for(p in c)d.add(p,c[p]);return d},D.addEventListener("matchMediaInit",function(){kl(),ms()}),D.addEventListener("matchMediaRevert",function(){return wl()}),D.addEventListener("matchMedia",function(){Xr(0,1),ei("matchMedia")}),D.matchMedia().add("(orientation: portrait)",function(){return ga(),ga})):console.warn("Requires GSAP 3.11.0 or later"),ga(),Re(re,"scroll",li);var t=ee.hasAttribute("style"),i=ee.style,n=i.borderTopStyle,a=D.core.Animation.prototype,s,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",s=or(ee),Me.m=Math.round(s.top+Me.sc())||0,st.m=Math.round(s.left+st.sc())||0,n?i.borderTopStyle=n:i.removeProperty("border-top-style"),t||(ee.setAttribute("style",""),ee.removeAttribute("style")),xn=setInterval(Ys,250),D.delayedCall(.5,function(){return vn=0}),Re(re,"touchcancel",Wt),Re(ee,"touchstart",Wt),bn(Re,re,"pointerdown,touchstart,mousedown",Ns),bn(Re,re,"pointerup,touchend,mouseup",Vs),Ia=D.utils.checkPrefix("transform"),In.push(Ia),ci=Ge(),Qn=D.delayedCall(.2,Xr).pause(),fi=[re,"visibilitychange",function(){var c=Y.innerWidth,d=Y.innerHeight;re.hidden?(Bs=c,$s=d):(Bs!==c||$s!==d)&&Fi()},re,"DOMContentLoaded",Xr,Y,"load",Xr,Y,"resize",Fi],yn(Re),H.forEach(function(c){return c.enable(0,1)}),l=0;l<W.length;l+=3)wn(De,W[l],W[l+1]),wn(De,W[l],W[l+2])}else if(re){var f=function c(){o.enable(),re.removeEventListener("DOMContentLoaded",c)};re.addEventListener("DOMContentLoaded",f)}}},o.config=function(t){"limitCallbacks"in t&&(ha=!!t.limitCallbacks);var i=t.syncInterval;i&&clearInterval(xn)||(xn=i)&&setInterval(Ys,i),"ignoreMobileResize"in t&&(Oa=o.isTouch===1&&t.ignoreMobileResize),"autoRefreshEvents"in t&&(yn(De)||yn(Re,t.autoRefreshEvents||"none"),ul=(t.autoRefreshEvents+"").indexOf("resize")===-1)},o.scrollerProxy=function(t,i){var n=lt(t),a=W.indexOf(n),s=Jr(n);~a&&W.splice(a,s?6:2),i&&(s?Qt.unshift(Y,i,ee,i,wt,i):Qt.unshift(n,i))},o.clearMatchMedia=function(t){H.forEach(function(i){return i._ctx&&i._ctx.query===t&&i._ctx.kill(!0,!0)})},o.isInViewport=function(t,i,n){var a=(yt(t)?lt(t):t).getBoundingClientRect(),s=a[n?qr:Kr]*i||0;return n?a.right-s>0&&a.left+s<Y.innerWidth:a.bottom-s>0&&a.top+s<Y.innerHeight},o.positionInViewport=function(t,i,n){yt(t)&&(t=lt(t));var a=t.getBoundingClientRect(),s=a[n?qr:Kr],l=i==null?s/2:i in Zn?Zn[i]*s:~i.indexOf("%")?parseFloat(i)*s/100:parseFloat(i)||0;return n?(a.left+l)/Y.innerWidth:(a.top+l)/Y.innerHeight},o.killAll=function(t){if(H.slice(0).forEach(function(n){return n.vars.id!=="ScrollSmoother"&&n.kill()}),t!==!0){var i=Zr.killAll||[];Zr={},i.forEach(function(n){return n()})}},o})();X.version="3.15.1";X.saveStyles=function(o){return o?cn(o).forEach(function(e){if(e&&e.style){var r=vt.indexOf(e);r>=0&&vt.splice(r,5),vt.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),D.core.getCache(e),La())}}):vt};X.revert=function(o,e){return ms(!o,e)};X.create=function(o,e){return new X(o,e)};X.refresh=function(o){return o?Fi(!0):(ci||X.register())&&Xr(!0)};X.update=function(o){return++W.cache&&cr(o===!0?2:0)};X.clearScrollMemory=Tl;X.maxScroll=function(o,e){return Kt(o,e?st:Me)};X.getScrollFunc=function(o,e){return Ar(lt(o),e?st:Me)};X.getById=function(o){return $a[o]};X.getAll=function(){return H.filter(function(o){return o.vars.id!=="ScrollSmoother"})};X.isScrolling=function(){return!!It};X.snapDirectional=hs;X.addEventListener=function(o,e){var r=Zr[o]||(Zr[o]=[]);~r.indexOf(e)||r.push(e)};X.removeEventListener=function(o,e){var r=Zr[o],t=r&&r.indexOf(e);t>=0&&r.splice(t,1)};X.batch=function(o,e){var r=[],t={},i=e.interval||.016,n=e.batchMax||1e9,a=function(f,c){var d=[],p=[],u=D.delayedCall(i,function(){c(d,p),d=[],p=[]}).pause();return function(m){d.length||u.restart(!0),d.push(m.trigger),p.push(m),n<=d.length&&u.progress(1)}},s;for(s in e)t[s]=s.substr(0,2)==="on"&&Ke(e[s])&&s!=="onRefreshInit"?a(s,e[s]):e[s];return Ke(n)&&(n=n(),Re(X,"refresh",function(){return n=e.batchMax()})),cn(o).forEach(function(l){var f={};for(s in t)f[s]=t[s];f.trigger=l,r.push(X.create(f))}),r};var Js=function(e,r,t,i){return r>i?e(i):r<0&&e(0),t>i?(i-r)/(t-r):t<0?r/(r-t):1},xa=function o(e,r){r===!0?e.style.removeProperty("touch-action"):e.style.touchAction=r===!0?"auto":r?"pan-"+r+(we.isTouch?" pinch-zoom":""):"none",e===wt&&o(ee,r)},zn={auto:1,scroll:1},vf=function(e){var r=e.event,t=e.target,i=e.axis,n=(r.changedTouches?r.changedTouches[0]:r).target,a=n._gsap||D.core.getCache(n),s=Ge(),l;if(!a._isScrollT||s-a._isScrollT>2e3){for(;n&&n!==ee&&(n.scrollHeight<=n.clientHeight&&n.scrollWidth<=n.clientWidth||!(zn[(l=jt(n)).overflowY]||zn[l.overflowX]));)n=n.parentNode;a._isScroll=n&&n!==t&&!Jr(n)&&(zn[(l=jt(n)).overflowY]||zn[l.overflowX]),a._isScrollT=s}(a._isScroll||i==="x")&&(r.stopPropagation(),r._gsapAllow=!0)},zl=function(e,r,t,i){return we.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:r,onWheel:i=i&&vf,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return t&&Re(re,we.eventTypes[0],eo,!1,!0)},onDisable:function(){return De(re,we.eventTypes[0],eo,!0)}})},yf=/(input|label|select|textarea)/i,Zs,eo=function(e){var r=yf.test(e.target.tagName);(r||Zs)&&(e._gsapAllow=!0,Zs=r)},bf=function(e){Nr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var r=e,t=r.normalizeScrollX,i=r.momentum,n=r.allowNestedScroll,a=r.onRelease,s,l,f=lt(e.target)||wt,c=D.core.globals().ScrollSmoother,d=c&&c.get(),p=xr&&(e.content&&lt(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),u=Ar(f,Me),m=Ar(f,st),h=1,x=(we.isTouch&&Y.visualViewport?Y.visualViewport.scale*Y.visualViewport.width:Y.outerWidth)/Y.innerWidth,_=0,v=Ke(i)?function(){return i(s)}:function(){return i||2.8},S,w,P=zl(f,e.type,!0,n),M=function(){return w=!1},b=Wt,E=Wt,y=function(){l=Kt(f,Me),E=Wi(xr?1:0,l),t&&(b=Wi(0,Kt(f,st))),S=Qr},T=function(){p._gsap.y=Bi(parseFloat(p._gsap.y)+u.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},z=function(){if(w){requestAnimationFrame(M);var F=Bi(s.deltaY/2),G=E(u.v-F);if(p&&G!==u.v+u.offset){u.offset=G-u.v;var g=Bi((parseFloat(p&&p._gsap.y)||0)-u.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+g+", 0, 1)",p._gsap.y=g+"px",u.cacheID=W.cache,cr()}return!0}u.offset&&T(),w=!0},C,j,R,O,B=function(){y(),C.isActive()&&C.vars.scrollY>l&&(u()>l?C.progress(1)&&u(l):C.resetTo("scrollY",l))};return p&&D.set(p,{y:"+=0"}),e.ignoreCheck=function(I){return xr&&I.type==="touchmove"&&z()||h>1.05&&I.type!=="touchstart"||s.isGesturing||I.touches&&I.touches.length>1},e.onPress=function(){w=!1;var I=h;h=Bi((Y.visualViewport&&Y.visualViewport.scale||1)/x),C.pause(),I!==h&&xa(f,h>1.01?!0:t?!1:"x"),j=m(),R=u(),y(),S=Qr},e.onRelease=e.onGestureStart=function(I,F){if(u.offset&&T(),!F)O.restart(!0);else{W.cache++;var G=v(),g,ne;t&&(g=m(),ne=g+G*.05*-I.velocityX/.227,G*=Js(m,g,ne,Kt(f,st)),C.vars.scrollX=b(ne)),g=u(),ne=g+G*.05*-I.velocityY/.227,G*=Js(u,g,ne,Kt(f,Me)),C.vars.scrollY=E(ne),C.invalidate().duration(G).play(.01),(xr&&C.vars.scrollY>=l||g>=l-1)&&D.to({},{onUpdate:B,duration:G})}a&&a(I)},e.onWheel=function(){C._ts&&C.pause(),Ge()-_>1e3&&(S=0,_=Ge())},e.onChange=function(I,F,G,g,ne){if(Qr!==S&&y(),F&&t&&m(b(g[2]===F?j+(I.startX-I.x):m()+F-g[1])),G){u.offset&&T();var Je=ne[2]===G,Ot=Je?R+I.startY-I.y:u()+G-ne[1],pe=E(Ot);Je&&Ot!==pe&&(R+=pe-Ot),u(pe)}(G||F)&&cr()},e.onEnable=function(){xa(f,t?!1:"x"),X.addEventListener("refresh",B),Re(Y,"resize",B),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=m.smooth=!1),P.enable()},e.onDisable=function(){xa(f,!0),De(Y,"resize",B),X.removeEventListener("refresh",B),P.kill()},e.lockAxis=e.lockAxis!==!1,s=new we(e),s.iOS=xr,xr&&!u()&&u(1),xr&&D.ticker.add(Wt),O=s._dc,C=D.to(s,{ease:"power4",paused:!0,inherit:!1,scrollX:t?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Pl(u,u(),function(){return C.pause()})},onUpdate:cr,onComplete:O.vars.onComplete}),s};X.sort=function(o){if(Ke(o))return H.sort(o);var e=Y.pageYOffset||0;return X.getAll().forEach(function(r){return r._sortY=r.trigger?e+r.trigger.getBoundingClientRect().top:r.start+Y.innerHeight}),H.sort(o||function(r,t){return(r.vars.refreshPriority||0)*-1e6+(r.vars.containerAnimation?1e6:r._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})};X.observe=function(o){return new we(o)};X.normalizeScroll=function(o){if(typeof o>"u")return it;if(o===!0&&it)return it.enable();if(o===!1){it&&it.kill(),it=o;return}var e=o instanceof we?o:bf(o);return it&&it.target===e.target&&it.kill(),Jr(e.target)&&(it=e),e};X.core={_getVelocityProp:Ra,_inputObserver:zl,_scrollers:W,_proxies:Qt,bridge:{ss:function(){It||ei("scrollStart"),It=Ge()},ref:function(){return We}}};ml()&&D.registerPlugin(X);/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const El=([o,e,r])=>{const t=document.createElementNS("http://www.w3.org/2000/svg",o);return Object.keys(e).forEach(i=>{t.setAttribute(i,String(e[i]))}),r!=null&&r.length&&r.forEach(i=>{const n=El(i);t.appendChild(n)}),t},wf=(o,e={})=>{const t={...Cl,...e};return El(["svg",t,o])};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kf=(...o)=>{const e=new Set;for(const r of o)if(typeof r=="string")for(const t of r.split(/\s+/))t&&e.add(t);return[...e].join(" ")};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=o=>{if(o==null||typeof o!="object")return!1;for(const e in o)if(Object.prototype.hasOwnProperty.call(o,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&o[e]!=null)return!0;return!1};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=o=>{let e="",r=!1;for(const t of o){if(t==="-"||t==="_"||t<=" "){r=e.length>0;continue}e.length===0?e+=t.toLowerCase():e+=r?t.toUpperCase():t,r=!1}return e};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pf=o=>{const e=Sf(o);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zf=o=>Array.from(o.attributes).reduce((e,r)=>(e[r.name]=r.value,e),{}),to=o=>typeof o=="string"?o.split(" ").filter(Boolean):!o||!o.class?[]:o.class&&typeof o.class=="string"?o.class.split(" ").filter(Boolean):o.class&&Array.isArray(o.class)?o.class.filter(Boolean):[],ro=(o,{nameAttr:e,icons:r,attrs:t})=>{var m;const i=o.getAttribute(e);if(i==null)return;const n=Pf(i),a=r[n];if(!a)return console.warn(`${o.outerHTML} icon name was not found in the provided icons object.`);const s=zf(o),l=Tf(s)?{}:{"aria-hidden":"true"},f={...Cl,"data-lucide":i,...l,...t,...s},c=to(s),d=to(t),p=kf("lucide",`lucide-${i}`,...c,...d);p&&Object.assign(f,{class:p});const u=wf(a,f);return(m=o.parentNode)==null?void 0:m.replaceChild(u,o)};/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=[["path",{d:"m7 7 10 10"}],["path",{d:"M17 7v10H7"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mf=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Af=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Df=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rf=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const If=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Of=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bf=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5"}],["path",{d:"M3 12a9 3 0 0 0 18 0"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vf=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["path",{d:"M15 6a9 9 0 0 0-9 9V3"}],["circle",{cx:"18",cy:"6",r:"3"}],["circle",{cx:"6",cy:"18",r:"3"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hf=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wf=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=[["path",{d:"M12 17v4"}],["path",{d:"M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693"}],["path",{d:"M8 21h8"}],["circle",{cx:"19",cy:"6",r:"3"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=[["path",{d:"m13 13.5 2-2.5-2-2.5"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M9 8.5 7 11l2 2.5"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tu=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ru=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.86.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ml=({icons:o={},nameAttr:e="data-lucide",attrs:r={},root:t=document,inTemplates:i}={})=>{if(!Object.values(o).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof t>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(t.querySelectorAll(`[${e}]`)).forEach(a=>ro(a,{nameAttr:e,icons:o,attrs:r})),i&&Array.from(t.querySelectorAll("template")).forEach(s=>Ml({icons:o,nameAttr:e,attrs:r,root:s.content,inTemplates:i})),e==="data-lucide"){const a=t.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(s=>ro(s,{nameAttr:"icon-name",icons:o,attrs:r})))}},ar={profile:{name:"Karan Devalla",initials:"KD",role:"Aspiring Data Analyst",location:"Antop Hill, Mumbai",educationBadge:"BSc IT · Class of 2027",email:"karandevalla38@gmail.com",phone:"8356932168",heroHeadline:"Turning Data Into Meaningful Insights.",heroDescription:"BSc. IT student (expected 2027) transforming raw datasets into meaningful insights through analytical thinking, Python, SQL, Power BI, and workflow automation.",heroPortrait:"./assets/portraits/hero-portrait.jpg",aboutHeadline:"Curiosity Drives My Approach. Data Shapes My Perspective.",aboutDescription:"I am a Bachelor of Science in Information Technology student at Vidyalankar School of Information Technology (expected April 2027), focused on data analysis, dashboarding, data preparation, and workflow automation.",aboutPortrait:"./assets/portraits/about-portrait.jpg"},assets:{resumeUrl:"./assets/resume/Karan_Devalla_Resume.pdf",resumeFileName:"Karan_Devalla_Resume.pdf",linkedInUrl:"https://www.linkedin.com/in/karan-devalla-6615b7319/",githubProfileUrl:"https://github.com/Dkaran-24"},focusAreas:[{label:"Data Analytics",icon:"bar-chart-3"},{label:"Business Intelligence",icon:"line-chart"},{label:"Dashboard Development",icon:"layout-dashboard"},{label:"Data Visualization",icon:"pie-chart"},{label:"Data Preparation",icon:"sparkles"},{label:"Workflow Automation",icon:"workflow"}],skillGroups:[{title:"Programming",icon:"code-2",items:[{name:"Python",note:null},{name:"SQL",note:null},{name:"R",note:"Basic"}]},{title:"Business Intelligence & Tools",icon:"monitor-dot",items:[{name:"Power BI",note:null},{name:"Microsoft Excel",note:null},{name:"Tableau",note:"Basic"}]},{title:"Databases",icon:"database",items:[{name:"PostgreSQL",note:null},{name:"MySQL",note:null}]},{title:"Analytics",icon:"search-code",items:[{name:"Data Analysis",note:null},{name:"Data Cleaning",note:null},{name:"Trend Analysis",note:null},{name:"Data Visualization",note:null}]}],professionalSkills:[{name:"Analytical Thinking",summary:"Structured inquiry from raw data to clarity."},{name:"Problem-Solving",summary:"Methodical root-cause investigation."},{name:"Teamwork",summary:"Clear alignment across technical and business teams."}],projects:[{id:"web-scraping-python",number:"Project 01 · April 2026",title:"Web Scraping With Python",summary:"Developed a Python web scraping solution using BeautifulSoup and Requests to extract, clean, structure, and export website data into CSV files ready for Excel and Power BI analysis.",tools:["Python","BeautifulSoup","Requests","Pandas","CSV"],linkedinUrl:"https://www.linkedin.com/posts/karan-devalla-6615b7319_web-scraping-using-python-ugcPost-7448792730379608064-obHn/",githubUrl:null,images:["./assets/projects/web-scraping-1.jpg","./assets/projects/web-scraping-2.jpg","./assets/projects/web-scraping-3.jpg","./assets/projects/web-scraping-4.jpg","./assets/projects/web-scraping-5.jpg","./assets/projects/web-scraping-6.jpg","./assets/projects/web-scraping-7.jpg","./assets/projects/web-scraping-8.jpg"]},{id:"aadhaar-open-data",number:"Project 02 · March 2026",title:"Aadhaar Open Data Insights",summary:"Analyzed UIDAI Aadhaar enrolment, demographic update, and biometric update datasets using Power BI, DAX, and data cleaning to uncover regional update pressure, state-wise anomalies, monthly trends, and demand forecasting.",tools:["Power BI","DAX","Data Cleaning","Data Visualization","Forecasting"],linkedinUrl:"https://www.linkedin.com/posts/karan-devalla-6615b7319_aadhaar-enrolment-update-analytics-dashboard-ugcPost-7420712467179290624-Gbek/",githubUrl:null,images:["./assets/projects/aadhaar-1.jpg","./assets/projects/aadhaar-2.jpg","./assets/projects/aadhaar-3.jpg","./assets/projects/aadhaar-4.jpg","./assets/projects/aadhaar-5.jpg","./assets/projects/aadhaar-6.jpg","./assets/projects/aadhaar-7.jpg"]},{id:"patient-diagnostic-dashboard",number:"Project 03 · March 2026",title:"Patient Diagnostic Dashboard",summary:"Developed a Power BI dashboard for the DataBuzz Power BI Contest (March 2026 Spotlight) analyzing patient symptoms, chronic conditions, fever-type risk breakdowns, and hospital visit trends using Power Query, dimensional data modeling, and DAX.",tools:["Power BI","Power Query","Data Modeling","DAX"],linkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7448005296020602880/",secondaryLinkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7442948145573031936/",githubUrl:null,images:["./assets/projects/patient-1.jpg","./assets/projects/patient-2.jpg","./assets/projects/patient-3.jpg","./assets/projects/patient-4.jpg","./assets/projects/patient-5.jpg","./assets/projects/patient-6.jpg","./assets/projects/patient-spotlight.jpg"]},{id:"realtime-weather-analytics",number:"Project 04 · February 2026",title:"Real-Time Weather Analytics Dashboard",summary:"Built a real-time Power BI dashboard using WeatherAPI.com to visualize live temperature, Air Quality Index (AQI), humidity, wind speed, visibility, pressure, and precipitation forecast trends.",tools:["Power BI","WeatherAPI","Real-Time Data","Data Visualization"],linkedinUrl:"https://www.linkedin.com/posts/karan-devalla-6615b7319_dataanalytics-powerbi-weatherdata-ugcPost-7409978590571778048-5Vga/",githubUrl:null,images:["./assets/projects/weather-dashboard.jpg"]},{id:"ksp-crimevisionai",number:"Project 05 · LinkedIn & GitHub",title:"KSP CrimeVisionAI — Crime Intelligence & Analytics Platform",summary:"Built an AI and Data Analytics crime intelligence platform integrating interactive district hotspot mapping, repeat offender network analysis, predictive risk scoring, anomaly detection, and patrol planning recommendations.",tools:["Python","JavaScript","Node.js","Zoho Catalyst","Leaflet.js","AI & ML"],linkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7479121943837855744/",githubUrl:"https://github.com/Dkaran-24/KSP_Datathon",images:["./assets/projects/ksp-crimevisionai.jpg"]},{id:"student-placement-predictor",number:"Project 06 · Machine Learning",title:"Student Placement Predictor",summary:"Developed a Python machine learning classification workflow using Pandas, Scikit-learn (LogisticRegression, StandardScaler), Pickle serialization, and decision-boundary visualizations to predict placement from CGPA and IQ.",tools:["Python","Pandas","Scikit-learn","Machine Learning"],linkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7447562255493230593/",githubUrl:null,images:["./assets/projects/placement-1.jpg","./assets/projects/placement-2.jpg","./assets/projects/placement-3.jpg","./assets/projects/placement-4.jpg"]},{id:"ai-career-guidance-agent",number:"Project 07 · AI Workflow Automation",title:"AI Career Guidance & Job Matching Agent v2",summary:"Built an SDG 8-aligned end-to-end AI workflow connecting intake forms, PDF/DOCX CV parsing, AI career guidance, CV enhancement, job role matching, structured report generation, and automated email delivery.",tools:["AI Automation","n8n","CV Parsing","Workflow Design"],linkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7448950540249579521/",githubUrl:null,images:["./assets/projects/ai-career-agent.jpg"]},{id:"smart-workflow-automation",number:"Project 08 · Workflow Automation",title:"Smart Workflow Automation System",summary:"Designed an AI-powered no-code workflow automation triggered on form submission with AI response generation, multi-level IF conditional routing, Google Sheets record updates, and automated Gmail replies.",tools:["AI Automation","n8n","Google Sheets","Gmail API"],linkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7445725199787917313/",githubUrl:null,images:["./assets/projects/smart-workflow.jpg"]}],experience:[{organization:"CSRBOX",collaboration:"In collaboration with AICTE · IBM SkillsBuild Internship",duration:"March 2026 – April 2026",role:"AI Strategy & Business Intelligence Intern · Online",description:"Six-week internship completed with CSRBOX in collaboration with AICTE, covering AI strategy, business intelligence, data analytics, strategic decision-making, and real-world case studies.",highlights:["AI Strategy","Business Intelligence","Data Analytics","Strategic Decision-Making","Problem-Solving","Communication & Teamwork"]}],education:[{period:"June 2024 – Expected April 2027",degree:"Bachelor of Science in Information Technology (CGPA 7.5)",institution:"Vidyalankar School of Information Technology · Wadala, Mumbai",current:!0},{period:"June 2022 – March 2024",degree:"Higher Secondary Certificate (51.33%)",institution:"The Andhra Education Society High School and Junior College · Wadala",current:!1},{period:"June 2021 – April 2022",degree:"Secondary School Certificate (72.80%)",institution:"The Andhra Education Society High School · Wadala",current:!1}],certifications:[{issuer:"J.P. Morgan (Forage)",orgKey:"jpmorgan",date:"February 2026",title:"Quantitative Research Job Simulation",description:"Participated in a Forage simulation exercise entailing quantitative research and financial data analysis.",credentialId:"e5hHsdjqERKEsnAfh",certificateUrl:"https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/bWqaecPDbYAwSDqJy_Sj7temL583QAYpHXD_6936e7ca41572da240ea20cd_1770698408909_completion_certificate.pdf",localPdfUrl:null},{issuer:"Tata Group (Forage)",orgKey:"tata",date:"January 2026",title:"GenAI Powered Data Analytics Job Simulation",description:"Completed a practical job simulation covering exploratory data analysis, risk profiling, AI-based delinquency prediction, data storytelling, and AI-driven collections strategy.",credentialId:"S5tZsmrt9doLsW3WR",certificateUrl:"https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6936e7ca41572da240ea20cd_1769536378761_completion_certificate.pdf",localPdfUrl:null},{issuer:"Deloitte (Forage)",orgKey:"deloitte",date:"December 2025",title:"Data Analytics Job Simulation",description:"Completed a practical job simulation involving data analysis and forensic technology, gaining exposure to analytical problem-solving and data-driven investigation.",credentialId:null,certificateUrl:"https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6936e7ca41572da240ea20cd_1765277516705_completion_certificate.pdf",localPdfUrl:null},{issuer:"IBM SkillsBuild × CSRBOX",orgKey:"ibm",date:"December 2025",title:"Winter Certification Program — Data Analytics & Business Intelligence Lab",description:"Completed the intensive IBM SkillsBuild Winter Certification Program (15–31 Dec 2025) in collaboration with CSRBOX.",credentialId:"DAWCP2025CSRBOX225",certificateUrl:"./assets/certificates/ibm-skillsbuild-dawcp-2025.pdf",localPdfUrl:"./assets/certificates/ibm-skillsbuild-dawcp-2025.pdf"},{issuer:"IBM SkillsBuild",orgKey:"ibm",date:"December 2025",title:"Summarizing Data Using IBM Granite",description:"Completed the IBM SkillsBuild certification on data summarization workflows using IBM Granite.",credentialId:"ALM-COURSE_4058911",certificateUrl:"./assets/certificates/ibm-granite-summarizing-data.pdf",localPdfUrl:"./assets/certificates/ibm-granite-summarizing-data.pdf"},{issuer:"Simplilearn SkillUP",orgKey:"simplilearn",date:"December 2025",title:"Data Analytics Projects",description:"Completed the online certification course covering applied data analytics projects and problem-solving.",credentialId:"9588644",certificateUrl:"./assets/certificates/simplilearn-data-analytics-projects.pdf",localPdfUrl:"./assets/certificates/simplilearn-data-analytics-projects.pdf"},{issuer:"Simplilearn SkillUP",orgKey:"simplilearn",date:"April 2025",title:"Business Analytics with Excel",description:"Completed Business Analytics with Excel covering spreadsheet modeling, formulas, and analytical reporting.",credentialId:"8273270",certificateUrl:"./assets/certificates/simplilearn-business-analytics-excel.pdf",localPdfUrl:"./assets/certificates/simplilearn-business-analytics-excel.pdf"}],achievements:[{badge:"Third Prize · 2025",orgKey:"itm",title:"Third Prize – Quiz Competition, Hack4Insights 2025",organizer:"ITM Skills University",description:"Secured Third Prize in the Hack4Insights 2025 team quiz competition, recognized for analytical thinking, data knowledge, and decision-making.",linkedinUrl:"https://www.linkedin.com/posts/karan-devalla-6615b7319_analyticalthinking-achievement-learningjourney-ugcPost-7409843299412516864-XXz0/",localPdfUrl:"./assets/certificates/hack4insights-2025.pdf"},{badge:"Contest Spotlight · March 2026",orgKey:"databuzz",title:"Certificate of Power BI Data Visualization — DataBuzz Contest Spotlight",organizer:"DataBuzz Private Limited",description:"Recognized for excellence in Data Visualization in the DataBuzz Power BI Contest (March 2026) for the Patient Diagnostic Dashboard (Certificate ID: DBZPBI26-5K6QX).",linkedinUrl:"https://www.linkedin.com/feed/update/urn:li:activity:7448005296020602880/",localImageUrl:"./assets/projects/patient-spotlight.jpg"}]},Ui=`
<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
</svg>`,Ln=`
<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
</svg>`;function io(o){return{jpmorgan:{mark:"JPM",label:"J.P. Morgan × Forage"},tata:{mark:"TATA",label:"Tata Group × Forage"},deloitte:{mark:"D.",label:"Deloitte × Forage"},ibm:{mark:"IBM",label:"IBM SkillsBuild × CSRBOX"},simplilearn:{mark:"SL",label:"Simplilearn SkillUP"},databuzz:{mark:"DB",label:"DataBuzz Pvt Ltd"},itm:{mark:"ITM",label:"ITM Skills University"}}[o]||{mark:"KD",label:""}}const no=[{id:"home",label:"HOME"},{id:"about",label:"ABOUT"},{id:"skills",label:"SKILLS"},{id:"projects",label:"PROJECTS"},{id:"experience",label:"EXPERIENCE"},{id:"education",label:"EDUCATION"},{id:"certifications",label:"CERTIFICATIONS"},{id:"contact",label:"CONTACT"}];function ao(o=!1){return o?no.map((e,r)=>`
      <a
        href="#${e.id}"
        data-mobile-nav="${e.id}"
        class="mobile-nav-link flex items-center justify-between py-4 border-b border-primary/20 text-warm-ivory hover:text-primary transition-colors"
      >
        <div class="flex items-center gap-4">
          <span class="text-[11px] font-semibold tracking-[0.2em] text-primary tabular-nums">0${r+1}</span>
          <span class="font-headline text-[26px] tracking-[0.04em]">${e.label}</span>
        </div>
        <i data-lucide="arrow-up-right" class="w-5 h-5 text-primary/80"></i>
      </a>`).join(""):no.map(e=>`
    <a
      href="#${e.id}"
      data-nav-link="${e.id}"
      data-active="${e.id==="home"?"true":"false"}"
      class="nav-link relative py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory/90 hover:text-primary transition-colors whitespace-nowrap"
    >
      <span>${e.label}</span>
      <span class="nav-link-underline absolute left-0 right-0 -bottom-0.5 h-px bg-primary scale-x-0 opacity-0"></span>
    </a>`).join("")}function nu(){return ar.projects.map((o,e)=>{const r=e%2===1,t=r?"lg:order-2":"",i=r?"lg:order-1":"",n=o.images.length>1,a=o.tools.map(c=>`
          <span class="px-3 py-1 rounded-full border border-outline/80 text-[10px] font-medium tracking-[0.15em] uppercase text-warm-ivory">
            ${c}
          </span>`).join(""),s=n?`
        <div class="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-surface/90 border border-primary/35 backdrop-blur-sm">
          <button
            type="button"
            data-gallery-prev="${o.id}"
            aria-label="Previous screenshot for ${o.title}"
            class="text-warm-ivory hover:text-primary transition-colors p-0.5"
          >
            <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
          </button>
          <span data-gallery-counter="${o.id}" class="text-[10px] font-semibold tracking-[0.14em] text-warm-ivory tabular-nums px-1">
            1 / ${o.images.length}
          </span>
          <button
            type="button"
            data-gallery-next="${o.id}"
            aria-label="Next screenshot for ${o.title}"
            class="text-warm-ivory hover:text-primary transition-colors p-0.5"
          >
            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>`:"",l=o.githubUrl?`
        <a
          href="${o.githubUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 border border-primary/60 text-warm-ivory px-4 py-3 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
        >
          ${Ln}
          <span>GitHub</span>
        </a>`:"",f=o.secondaryLinkedinUrl?`
        <a
          href="${o.secondaryLinkedinUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors px-1 py-1 whitespace-nowrap"
        >
          <span>Project Slides Post</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5 text-primary"></i>
        </a>`:"";return`
      <article class="project-card luxury-card group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-xl p-6 lg:p-8">
        <div class="lg:col-span-6 ${t} relative overflow-hidden rounded-lg border border-primary/25 bg-[#120f0d] aspect-video">
          <img
            src="${o.images[0]}"
            alt="${o.title} screenshot"
            data-project-img="${o.id}"
            class="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
          ${s}
          <button
            type="button"
            data-preview-project="${o.id}"
            aria-label="Open fullscreen image for ${o.title}"
            class="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface/90 border border-primary/35 text-[10px] font-semibold tracking-[0.15em] uppercase text-warm-ivory hover:border-primary hover:text-primary transition-colors backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-primary"></i>
            <span>Fullscreen</span>
          </button>
        </div>

        <div class="lg:col-span-6 ${i} flex flex-col gap-5">
          <div class="flex items-center justify-between gap-2 border-b border-primary/15 pb-3">
            <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary">${o.number}</span>
            <span class="text-[10px] tracking-[0.15em] uppercase text-on-surface-muted">${n?`${o.images.length} Screenshots`:"Verified Screenshot"}</span>
          </div>
          <h3 class="font-headline text-[30px] leading-[36px] tracking-[-0.25px] font-medium text-warm-ivory">
            ${o.title}
          </h3>
          <p class="text-[15px] leading-[24px] text-on-surface-muted">
            ${o.summary}
          </p>
          <div class="flex flex-wrap gap-2">${a}</div>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="${o.linkedinUrl}"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              class="inline-flex items-center gap-2.5 bg-primary text-on-primary px-5 py-3 rounded-sm text-[12px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              ${Ui}
              <span>View on LinkedIn</span>
            </a>
            ${l}
            ${f}
          </div>
        </div>
      </article>`}).join("")}function au(){const{profile:o,assets:e,focusAreas:r,skillGroups:t,professionalSkills:i,experience:n,education:a,certifications:s,achievements:l}=ar,f=r.map(_=>`
      <div class="flex items-center gap-3 min-w-0 rounded-md border border-primary/15 bg-surface/50 px-4 py-3">
        <i data-lucide="${_.icon}" class="w-4 h-4 text-primary shrink-0"></i>
        <span class="text-[14px] leading-[22px] text-warm-ivory">${_.label}</span>
      </div>`).join(""),c=t.map(_=>{const v=_.items.map(S=>`
          <li class="flex items-center justify-between text-[15px] leading-[24px] ${S.note?"text-on-surface-muted":"text-warm-ivory"}">
            <span>${S.name}</span>
            ${S.note?`<span class="text-[10px] tracking-[0.14em] uppercase border border-primary/30 px-2 py-0.5 rounded-full text-on-surface-muted">${S.note}</span>`:""}
          </li>`).join("");return`
      <article class="bento-card luxury-card h-full rounded-xl p-6 flex flex-col gap-5">
        <header class="flex items-center justify-between border-b border-primary/20 pb-3">
          <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory">${_.title}</span>
          <i data-lucide="${_.icon}" class="w-4 h-4 text-primary"></i>
        </header>
        <ul class="flex flex-col gap-3">${v}</ul>
      </article>`}).join(""),d=i.map(_=>`
      <div class="flex flex-col gap-1.5">
        <span class="font-headline text-[22px] leading-[28px] font-semibold text-warm-ivory">${_.name}</span>
        <span class="text-[13px] leading-[20px] text-on-surface-muted">${_.summary}</span>
      </div>`).join(""),p=n.map(_=>`
      <article class="timeline-card luxury-card relative rounded-xl p-6 lg:p-8 flex flex-col gap-4">
        <span class="absolute -left-[41px] top-8 w-4 h-4 rounded-full bg-primary border-4 border-surface" aria-hidden="true"></span>
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-primary/15 pb-3">
          <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary">${_.organization}</span>
          <span class="text-[13px] text-on-surface-muted tabular-nums">${_.duration}</span>
        </div>
        <h3 class="font-headline text-[28px] leading-[34px] font-medium text-warm-ivory">${_.role}</h3>
        <p class="text-[15px] leading-[24px] text-on-surface-muted">${_.description}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 border-t border-primary/15">
          ${_.highlights.map(v=>`<span class="text-[13px] text-warm-ivory flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-primary"></span>${v}</span>`).join("")}
        </div>
      </article>`).join(""),u=a.map(_=>`
      <article class="timeline-card luxury-card relative rounded-xl p-6 lg:p-7 flex flex-col gap-2">
        <span class="absolute -left-[41px] top-7 w-4 h-4 rounded-full ${_.current?"bg-primary":"bg-secondary"} border-4 border-surface" aria-hidden="true"></span>
        <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary tabular-nums">${_.period}</span>
        <h3 class="font-headline text-[24px] leading-[30px] font-semibold text-warm-ivory">${_.degree}</h3>
        <p class="text-[15px] leading-[24px] text-on-surface-muted">${_.institution}</p>
      </article>`).join(""),m=s.map((_,v)=>{const S=io(_.orgKey),w=_.localPdfUrl?`
        <button
          type="button"
          data-preview-cert="${v}"
          class="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-on-surface-muted hover:text-primary transition-colors py-1"
        >
          <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-primary"></i>
          <span>Preview PDF</span>
        </button>`:"";return`
      <article class="cert-card luxury-card h-full rounded-xl p-6 flex flex-col justify-between gap-5">
        <div class="flex flex-col gap-4">
          <header class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-9 h-9 rounded-sm border border-primary/50 bg-surface/70 flex items-center justify-center font-headline text-[14px] font-bold text-primary shrink-0">
                ${S.mark}
              </span>
              <span class="text-[11px] font-semibold tracking-[0.16em] uppercase text-primary truncate">${_.issuer}</span>
            </div>
            <span class="text-[11px] text-on-surface-muted tabular-nums shrink-0">${_.date}</span>
          </header>
          <h3 class="font-headline text-[22px] leading-[28px] font-semibold text-warm-ivory">${_.title}</h3>
          <p class="text-[13px] leading-[20px] text-on-surface-muted">${_.description}</p>
          ${_.credentialId?`<span class="text-[10px] tracking-[0.14em] uppercase text-on-surface-muted/90">ID: ${_.credentialId}</span>`:""}
        </div>
        <footer class="pt-4 border-t border-primary/20 flex flex-wrap items-center justify-between gap-3">
          <a
            href="${_.certificateUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
          >
            <span>View Certificate</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-primary"></i>
          </a>
          ${w}
        </footer>
      </article>`}).join(""),h=l.map((_,v)=>{const S=io(_.orgKey),w=_.localPdfUrl?`
        <button
          type="button"
          data-preview-achievement="${v}"
          class="inline-flex items-center gap-2 border border-primary/60 text-warm-ivory px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:border-primary hover:text-primary transition-colors"
        >
          <i data-lucide="file-text" class="w-3.5 h-3.5 text-primary"></i>
          <span>View Certificate</span>
        </button>`:_.localImageUrl?`
        <button
          type="button"
          data-preview-achievement="${v}"
          class="inline-flex items-center gap-2 border border-primary/60 text-warm-ivory px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:border-primary hover:text-primary transition-colors"
        >
          <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-primary"></i>
          <span>Preview Certificate</span>
        </button>`:"";return`
      <article class="cert-card luxury-card rounded-xl p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-primary/45">
        <div class="flex items-start gap-5">
          <div class="w-14 h-14 rounded-full border border-primary flex items-center justify-center text-primary shrink-0 mt-0.5">
            <i data-lucide="trophy" class="w-6 h-6"></i>
          </div>
          <div class="flex flex-col gap-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary">${_.badge}</span>
              <span class="text-[11px] text-on-surface-muted">· ${S.label||_.organizer}</span>
            </div>
            <h3 class="font-headline text-[26px] leading-[32px] font-medium text-warm-ivory">${_.title}</h3>
            <p class="text-[14px] leading-[22px] text-on-surface-muted max-w-2xl">${_.description}</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="${_.linkedinUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors"
          >
            ${Ui}
            <span>LinkedIn Post</span>
          </a>
          ${w}
        </div>
      </article>`}).join(""),x=new Date().getFullYear();return`
  <!-- LAYER 1: ONE Continuous Fixed Cinematic Video Background -->
  <div class="ambient-video-layer" aria-hidden="true">
    <img
      src="./ambient-bg-poster.jpg"
      alt=""
      class="absolute inset-0 w-full h-full object-cover"
      decoding="async"
    />
    <video
      id="ambient-bg-video"
      autoplay
      loop
      muted
      playsinline
      preload="auto"
      poster="./ambient-bg-poster.jpg"
      class="relative w-full h-full object-cover"
    >
      <source src="./ambient-bg.webm" type="video/webm" />
    </video>
    <div class="ambient-video-overlay"></div>
  </div>

  <!-- FIXED TOP NAVIGATION HEADER -->
  <header id="site-header" class="site-header">
    <div class="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
      <a href="#home" class="flex items-center gap-3.5 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
        <span class="w-10 h-10 rounded-sm border border-primary/80 flex items-center justify-center font-headline text-[22px] font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
          ${o.initials}
        </span>
        <span class="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-warm-ivory group-hover:text-primary transition-colors whitespace-nowrap">
          ${o.name}
        </span>
      </a>

      <nav aria-label="Primary Navigation" class="hidden xl:flex items-center gap-7">
        ${ao(!1)}
      </nav>

      <button
        id="mobile-menu-toggle"
        type="button"
        aria-expanded="false"
        aria-controls="mobile-menu-overlay"
        aria-label="Open navigation menu"
        class="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-primary/40 text-warm-ivory hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <i data-lucide="menu" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="h-[2px] w-full bg-transparent pointer-events-none" aria-hidden="true">
      <div id="scroll-progress-bar" class="h-full w-full bg-primary origin-left scale-x-0"></div>
    </div>
  </header>

  <!-- Full-Screen Mobile Navigation Overlay -->
  <div
    id="mobile-menu-overlay"
    class="fixed inset-0 z-50 hidden flex-col justify-between bg-surface/95 backdrop-blur-xl px-6 pt-24 pb-8 xl:hidden overflow-y-auto"
    role="dialog"
    aria-modal="true"
    aria-label="Mobile Navigation"
  >
    <div class="flex items-center justify-between border-b border-primary/25 pb-4">
      <span class="text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">Navigation</span>
      <button
        id="mobile-menu-close"
        type="button"
        aria-label="Close navigation menu"
        class="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-primary/40 text-warm-ivory hover:border-primary hover:text-primary transition-colors"
      >
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>
    <nav class="flex flex-col my-auto py-4">
      ${ao(!0)}
    </nav>
    <div class="pt-4 border-t border-primary/20 flex items-center justify-between text-[12px] text-on-surface-muted">
      <span>${o.location}</span>
      <a href="mailto:${o.email}" class="text-primary">${o.email}</a>
    </div>
  </div>

  <!-- CHAPTER 01: Fullscreen Scroll-Driven Cinematic Intro -->
  <section id="intro" class="sequence-section" aria-label="Cinematic portfolio intro animation">
    <div class="canvas-wrapper">
      <canvas id="hero-canvas"></canvas>
      <div id="intro-transition-veil" class="intro-transition-veil" aria-hidden="true"></div>
      <button
        id="skip-intro-btn"
        type="button"
        aria-label="Skip intro and jump to portfolio"
        class="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/80 backdrop-blur-md border border-primary/45 text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory hover:border-primary hover:text-primary transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span>Skip Intro</span>
        <i data-lucide="chevrons-down" class="w-3.5 h-3.5 text-primary"></i>
      </button>
    </div>
  </section>

  <!-- LAYER 2 & LAYER 3: Structured Editorial Chapters over Continuous Video -->
  <main class="relative z-10 flex-1">
    <!-- CHAPTER 02: HERO -->
    <section id="home" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6 flex flex-col gap-6">
          <div class="flex flex-col gap-3">
            <span class="hero-stagger text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
              ${o.name} — ${o.role}
            </span>
            <h1 class="hero-stagger font-headline text-[38px] leading-[44px] sm:text-[54px] sm:leading-[60px] lg:text-[68px] lg:leading-[74px] tracking-[-1.2px] font-medium text-warm-ivory">
              ${o.heroHeadline}
            </h1>
          </div>
          <p class="hero-stagger text-[16px] leading-[26px] text-on-surface-muted max-w-prose">
            ${o.heroDescription}
          </p>

          <div class="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              data-magnetic
              class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              <span>Explore My Work</span>
              <i data-lucide="arrow-down-right" class="w-4 h-4"></i>
            </a>

            <a
              id="download-resume-btn"
              href="${e.resumeUrl}"
              download="${e.resumeFileName}"
              data-magnetic
              class="inline-flex items-center justify-center gap-2 bg-surface/50 text-warm-ivory border border-primary/80 px-6 py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              <i data-lucide="file-text" class="w-4 h-4 text-primary"></i>
              <span>Download Resume</span>
            </a>
          </div>

          <div class="hero-stagger flex flex-wrap items-center gap-6 pt-4 border-t border-primary/20">
            <a
              href="${e.linkedInUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
            >
              <span class="text-primary">${Ui}</span>
              <span>LinkedIn</span>
            </a>
            <a
              href="${e.githubProfileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
            >
              <span class="text-primary">${Ln}</span>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="hero-portrait-frame relative rounded-xl overflow-hidden border border-primary/45 bg-surface-container aspect-video shadow-2xl">
            <img
              src="${o.heroPortrait}"
              alt="Editorial golden-hour portrait of Karan Devalla"
              class="hero-parallax-img w-full h-full object-cover object-[50%_32%] scale-[1.04]"
              loading="eager"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-surface/85 via-transparent to-transparent pointer-events-none"></div>
            <div class="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
              <span class="text-[10px] font-medium tracking-[0.15em] uppercase text-warm-ivory">${o.location}</span>
              <span class="text-[10px] font-medium tracking-[0.15em] uppercase text-primary">${o.educationBadge}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 03: ABOUT ME -->
    <section id="about" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6">
          <div class="reveal-mask relative rounded-xl overflow-hidden border border-primary/30 bg-surface-container aspect-video shadow-2xl">
            <img
              src="${o.aboutPortrait}"
              alt="Editorial portrait of Karan Devalla in golden-hour study lighting"
              class="w-full h-full object-cover object-[50%_30%]"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-tr from-surface/65 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">About Me</span>
            <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
              ${o.aboutHeadline}
            </h2>
          </div>
          <p class="section-reveal text-[16px] leading-[26px] text-on-surface-muted">
            ${o.aboutDescription}
          </p>
          <div class="section-reveal grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            ${f}
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 04: SKILLS & TECHNOLOGIES -->
    <section id="skills" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Skills &amp; Technologies</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Tools Behind My Thinking.
          </h2>
        </div>

        <div class="bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          ${c}

          <article class="bento-card luxury-card md:col-span-2 h-full rounded-xl p-6 flex flex-col gap-5">
            <header class="flex items-center justify-between border-b border-primary/20 pb-3">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory">Professional Skills</span>
              <i data-lucide="compass" class="w-4 h-4 text-primary"></i>
            </header>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
              ${d}
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CHAPTER 05: FEATURED & VERIFIED PROJECTS -->
    <section id="projects" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12 lg:gap-14">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Selected Works</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Selected Works.
          </h2>
          <p class="section-reveal text-[16px] leading-[26px] text-on-surface-muted">
            Verified dashboards, Python scrapers, machine learning models, and AI workflow automations from my resume and LinkedIn.
          </p>
        </div>

        <div class="flex flex-col gap-10 lg:gap-12">
          ${nu()}
        </div>
      </div>
    </section>

    <!-- CHAPTER 06: EXPERIENCE -->
    <section id="experience" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Experience</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Professional Journey.
          </h2>
        </div>

        <div class="relative pl-8 flex flex-col gap-8">
          <span class="timeline-rail absolute left-0 top-0 bottom-0 w-px bg-primary/60 origin-top" aria-hidden="true"></span>
          ${p}
        </div>
      </div>
    </section>

    <!-- CHAPTER 07: EDUCATION -->
    <section id="education" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Education</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Academic Foundation.
          </h2>
        </div>

        <div class="relative pl-8 flex flex-col gap-6">
          <span class="timeline-rail absolute left-0 top-0 bottom-0 w-px bg-primary/40 origin-top" aria-hidden="true"></span>
          ${u}
        </div>
      </div>
    </section>

    <!-- CHAPTER 08: CERTIFICATIONS -->
    <section id="certifications" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Certifications</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Verified Credentials &amp; Simulations.
          </h2>
        </div>

        <div class="cert-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          ${m}
        </div>
      </div>
    </section>

    <!-- CHAPTER 09: ACHIEVEMENTS -->
    <section id="achievements" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24 flex flex-col gap-10">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Achievements</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[46px] lg:leading-[52px] tracking-[-0.8px] font-medium text-warm-ivory">
            Recognition &amp; Milestones.
          </h2>
        </div>

        <div class="flex flex-col gap-6">
          ${h}
        </div>
      </div>
    </section>

    <!-- CHAPTER 10: CONTACT -->
    <section id="contact" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Contact</span>
            <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
              Let's Create Something Meaningful With Data.
            </h2>
          </div>
          <p class="section-reveal text-[16px] leading-[26px] text-on-surface-muted">
            I'm always interested in exploring opportunities, collaborating on analytical projects, and connecting with people who believe in the power of data.
          </p>

          <div class="flex flex-col gap-4 pt-4 border-t border-primary/20">
            <div class="flex items-center gap-3">
              <i data-lucide="mail" class="w-4 h-4 text-primary shrink-0"></i>
              <a href="mailto:${o.email}" class="text-[15px] text-warm-ivory hover:text-primary transition-colors">
                ${o.email}
              </a>
            </div>
            <div class="flex items-center gap-3">
              <i data-lucide="phone" class="w-4 h-4 text-primary shrink-0"></i>
              <a href="tel:${o.phone}" class="text-[15px] text-warm-ivory hover:text-primary transition-colors">
                +91 ${o.phone}
              </a>
            </div>
            <div class="flex items-center gap-3">
              <i data-lucide="map-pin" class="w-4 h-4 text-primary shrink-0"></i>
              <span class="text-[15px] text-warm-ivory">${o.location}</span>
            </div>
            <div class="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="${e.linkedInUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-primary hover:text-warm-ivory transition-colors"
              >
                ${Ui}
                <span>LinkedIn</span>
              </a>
              <a
                href="${e.githubProfileUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-primary hover:text-warm-ivory transition-colors"
              >
                ${Ln}
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 luxury-card rounded-xl p-6 lg:p-8">
          <form id="contact-form" novalidate class="flex flex-col gap-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label class="flex flex-col gap-2">
                <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Name</span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minlength="2"
                  placeholder="Your name"
                  class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                />
                <span id="error-name" class="text-[12px] text-error hidden"></span>
              </label>

              <label class="flex flex-col gap-2">
                <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Email</span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                />
                <span id="error-email" class="text-[12px] text-error hidden"></span>
              </label>
            </div>

            <label class="flex flex-col gap-2">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Subject</span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minlength="3"
                placeholder="Project inquiry or opportunity"
                class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
              />
              <span id="error-subject" class="text-[12px] text-error hidden"></span>
            </label>

            <label class="flex flex-col gap-2">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Message</span>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                minlength="10"
                placeholder="Share a brief note..."
                class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
              ></textarea>
              <span id="error-message" class="text-[12px] text-error hidden"></span>
            </label>

            <div id="contact-fallback-box" class="hidden rounded-lg border border-primary/50 bg-surface/85 p-4 flex flex-col gap-3">
              <p class="text-[13px] leading-[20px] text-warm-ivory">
                Direct email draft prepared — no backend mail API is configured on this static site, so your default email app will send it directly to <strong class="text-primary">${o.email}</strong>.
              </p>
              <div class="flex flex-wrap items-center gap-3">
                <a
                  id="contact-mailto-link"
                  href="mailto:${o.email}"
                  class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors"
                >
                  <i data-lucide="send" class="w-3.5 h-3.5"></i>
                  <span>Open Email App</span>
                </a>
                <button
                  id="copy-email-btn"
                  type="button"
                  class="inline-flex items-center gap-2 border border-outline px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase text-warm-ivory hover:border-primary hover:text-primary transition-colors"
                >
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                  <span>Copy Email Address</span>
                </button>
                <span id="copy-email-status" class="text-[12px] text-success hidden">Copied ${o.email}</span>
              </div>
            </div>

            <div class="flex justify-end pt-1">
              <button
                type="submit"
                data-magnetic
                class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                <span>Send Message</span>
                <i data-lucide="mail" class="w-4 h-4"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="section-frame section-frame--walnut">
    <div class="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="w-8 h-8 rounded-sm border border-primary/80 flex items-center justify-center font-headline text-[18px] font-semibold text-primary shrink-0">
          ${o.initials}
        </span>
        <span class="text-[13px] text-on-surface-muted">
          © ${x} ${o.name} · ${o.role}
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        <a
          href="${e.linkedInUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors"
        >
          ${Ui}
          <span>LinkedIn</span>
        </a>
        <a
          href="${e.githubProfileUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors"
        >
          ${Ln}
          <span>GitHub</span>
        </a>
        <a href="mailto:${o.email}" class="text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors">
          Email
        </a>
        <button
          id="back-to-top-btn"
          type="button"
          aria-label="Back to top"
          data-magnetic
          class="inline-flex items-center justify-center w-10 h-10 rounded-full border border-primary/50 bg-surface-container text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <i data-lucide="arrow-up" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  </footer>

  <!-- Fullscreen Preview & Certificate Modal -->
  <div
    id="detail-modal"
    class="fixed inset-0 z-[70] hidden items-center justify-center bg-surface/92 backdrop-blur-md p-4 sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
  >
    <div id="modal-panel" class="max-w-5xl w-full max-h-[92dvh] overflow-y-auto bg-surface-container border border-primary/50 rounded-xl p-5 sm:p-7 flex flex-col gap-5">
      <div class="flex items-start justify-between gap-4 border-b border-primary/20 pb-4">
        <div class="flex flex-col gap-1">
          <span id="modal-eyebrow" class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary"></span>
          <h3 id="modal-title" class="font-headline text-[26px] leading-[32px] font-medium text-warm-ivory">Preview</h3>
        </div>
        <button
          id="modal-close-btn"
          type="button"
          aria-label="Close preview"
          class="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-primary/30 text-on-surface-muted hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div id="modal-body" class="flex flex-col gap-4 text-[15px] leading-[24px] text-on-surface-muted"></div>
      <div class="pt-3 border-t border-primary/20 flex justify-end gap-3">
        <button
          id="modal-done-btn"
          type="button"
          class="bg-primary text-on-primary px-5 py-2.5 rounded-sm text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-warm-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Close
        </button>
      </div>
    </div>
  </div>
  `}const va=["./frames/ezgif-frame-001.jpg","./frames/ezgif-frame-002.jpg","./frames/ezgif-frame-003.jpg","./frames/ezgif-frame-004.jpg","./frames/ezgif-frame-005.jpg","./frames/ezgif-frame-006.jpg","./frames/ezgif-frame-007.jpg","./frames/ezgif-frame-008.jpg","./frames/ezgif-frame-009.jpg","./frames/ezgif-frame-010.jpg","./frames/ezgif-frame-011.jpg","./frames/ezgif-frame-012.jpg","./frames/ezgif-frame-013.jpg","./frames/ezgif-frame-014.jpg","./frames/ezgif-frame-015.jpg","./frames/ezgif-frame-016.jpg","./frames/ezgif-frame-017.jpg","./frames/ezgif-frame-018.jpg","./frames/ezgif-frame-019.jpg","./frames/ezgif-frame-020.jpg","./frames/ezgif-frame-021.jpg","./frames/ezgif-frame-022.jpg","./frames/ezgif-frame-023.jpg","./frames/ezgif-frame-024.jpg","./frames/ezgif-frame-025.jpg","./frames/ezgif-frame-026.jpg","./frames/ezgif-frame-027.jpg","./frames/ezgif-frame-028.jpg","./frames/ezgif-frame-029.jpg","./frames/ezgif-frame-030.jpg","./frames/ezgif-frame-031.jpg","./frames/ezgif-frame-032.jpg","./frames/ezgif-frame-033.jpg","./frames/ezgif-frame-034.jpg","./frames/ezgif-frame-035.jpg","./frames/ezgif-frame-036.jpg","./frames/ezgif-frame-037.jpg","./frames/ezgif-frame-038.jpg","./frames/ezgif-frame-039.jpg","./frames/ezgif-frame-040.jpg","./frames/ezgif-frame-041.jpg","./frames/ezgif-frame-042.jpg","./frames/ezgif-frame-043.jpg","./frames/ezgif-frame-044.jpg","./frames/ezgif-frame-045.jpg","./frames/ezgif-frame-046.jpg","./frames/ezgif-frame-047.jpg","./frames/ezgif-frame-048.jpg","./frames/ezgif-frame-049.jpg","./frames/ezgif-frame-050.jpg","./frames/ezgif-frame-051.jpg","./frames/ezgif-frame-052.jpg","./frames/ezgif-frame-053.jpg","./frames/ezgif-frame-054.jpg","./frames/ezgif-frame-055.jpg","./frames/ezgif-frame-056.jpg","./frames/ezgif-frame-057.jpg","./frames/ezgif-frame-058.jpg","./frames/ezgif-frame-059.jpg","./frames/ezgif-frame-060.jpg","./frames/ezgif-frame-061.jpg","./frames/ezgif-frame-062.jpg","./frames/ezgif-frame-063.jpg","./frames/ezgif-frame-064.jpg","./frames/ezgif-frame-065.jpg","./frames/ezgif-frame-066.jpg","./frames/ezgif-frame-067.jpg","./frames/ezgif-frame-068.jpg","./frames/ezgif-frame-069.jpg","./frames/ezgif-frame-070.jpg","./frames/ezgif-frame-071.jpg","./frames/ezgif-frame-072.jpg","./frames/ezgif-frame-073.jpg","./frames/ezgif-frame-074.jpg","./frames/ezgif-frame-075.jpg","./frames/ezgif-frame-076.jpg","./frames/ezgif-frame-077.jpg","./frames/ezgif-frame-078.jpg","./frames/ezgif-frame-079.jpg","./frames/ezgif-frame-080.jpg","./frames/ezgif-frame-081.jpg","./frames/ezgif-frame-082.jpg","./frames/ezgif-frame-083.jpg","./frames/ezgif-frame-084.jpg","./frames/ezgif-frame-085.jpg","./frames/ezgif-frame-086.jpg","./frames/ezgif-frame-087.jpg","./frames/ezgif-frame-088.jpg","./frames/ezgif-frame-089.jpg","./frames/ezgif-frame-090.jpg","./frames/ezgif-frame-091.jpg","./frames/ezgif-frame-092.jpg","./frames/ezgif-frame-093.jpg","./frames/ezgif-frame-094.jpg","./frames/ezgif-frame-095.jpg","./frames/ezgif-frame-096.jpg","./frames/ezgif-frame-097.jpg","./frames/ezgif-frame-098.jpg","./frames/ezgif-frame-099.jpg","./frames/ezgif-frame-100.jpg","./frames/ezgif-frame-101.jpg","./frames/ezgif-frame-102.jpg","./frames/ezgif-frame-103.jpg","./frames/ezgif-frame-104.jpg","./frames/ezgif-frame-105.jpg","./frames/ezgif-frame-106.jpg","./frames/ezgif-frame-107.jpg","./frames/ezgif-frame-108.jpg","./frames/ezgif-frame-109.jpg","./frames/ezgif-frame-110.jpg","./frames/ezgif-frame-111.jpg","./frames/ezgif-frame-112.jpg","./frames/ezgif-frame-113.jpg","./frames/ezgif-frame-114.jpg","./frames/ezgif-frame-115.jpg","./frames/ezgif-frame-116.jpg","./frames/ezgif-frame-117.jpg","./frames/ezgif-frame-118.jpg","./frames/ezgif-frame-119.jpg","./frames/ezgif-frame-120.jpg","./frames/ezgif-frame-121.jpg","./frames/ezgif-frame-122.jpg","./frames/ezgif-frame-123.jpg","./frames/ezgif-frame-124.jpg","./frames/ezgif-frame-125.jpg","./frames/ezgif-frame-126.jpg","./frames/ezgif-frame-127.jpg","./frames/ezgif-frame-128.jpg","./frames/ezgif-frame-129.jpg","./frames/ezgif-frame-130.jpg","./frames/ezgif-frame-131.jpg","./frames/ezgif-frame-132.jpg","./frames/ezgif-frame-133.jpg","./frames/ezgif-frame-134.jpg","./frames/ezgif-frame-135.jpg","./frames/ezgif-frame-136.jpg","./frames/ezgif-frame-137.jpg","./frames/ezgif-frame-138.jpg","./frames/ezgif-frame-139.jpg","./frames/ezgif-frame-140.jpg","./frames/ezgif-frame-141.jpg","./frames/ezgif-frame-142.jpg","./frames/ezgif-frame-143.jpg","./frames/ezgif-frame-144.jpg","./frames/ezgif-frame-145.jpg","./frames/ezgif-frame-146.jpg","./frames/ezgif-frame-147.jpg","./frames/ezgif-frame-148.jpg","./frames/ezgif-frame-149.jpg","./frames/ezgif-frame-150.jpg","./frames/ezgif-frame-151.jpg","./frames/ezgif-frame-152.jpg","./frames/ezgif-frame-153.jpg","./frames/ezgif-frame-154.jpg","./frames/ezgif-frame-155.jpg","./frames/ezgif-frame-156.jpg","./frames/ezgif-frame-157.jpg","./frames/ezgif-frame-158.jpg","./frames/ezgif-frame-159.jpg","./frames/ezgif-frame-160.jpg","./frames/ezgif-frame-161.jpg","./frames/ezgif-frame-162.jpg","./frames/ezgif-frame-163.jpg","./frames/ezgif-frame-164.jpg","./frames/ezgif-frame-165.jpg","./frames/ezgif-frame-166.jpg","./frames/ezgif-frame-167.jpg","./frames/ezgif-frame-168.jpg","./frames/ezgif-frame-169.jpg","./frames/ezgif-frame-170.jpg","./frames/ezgif-frame-171.jpg","./frames/ezgif-frame-172.jpg","./frames/ezgif-frame-173.jpg","./frames/ezgif-frame-174.jpg","./frames/ezgif-frame-175.jpg","./frames/ezgif-frame-176.jpg","./frames/ezgif-frame-177.jpg","./frames/ezgif-frame-178.jpg","./frames/ezgif-frame-179.jpg","./frames/ezgif-frame-180.jpg","./frames/ezgif-frame-181.jpg","./frames/ezgif-frame-182.jpg","./frames/ezgif-frame-183.jpg","./frames/ezgif-frame-184.jpg","./frames/ezgif-frame-185.jpg","./frames/ezgif-frame-186.jpg","./frames/ezgif-frame-187.jpg","./frames/ezgif-frame-188.jpg","./frames/ezgif-frame-189.jpg","./frames/ezgif-frame-190.jpg","./frames/ezgif-frame-191.jpg","./frames/ezgif-frame-192.jpg","./frames/ezgif-frame-193.jpg","./frames/ezgif-frame-194.jpg","./frames/ezgif-frame-195.jpg","./frames/ezgif-frame-196.jpg","./frames/ezgif-frame-197.jpg","./frames/ezgif-frame-198.jpg","./frames/ezgif-frame-199.jpg","./frames/ezgif-frame-200.jpg","./frames/ezgif-frame-201.jpg","./frames/ezgif-frame-202.jpg","./frames/ezgif-frame-203.jpg","./frames/ezgif-frame-204.jpg","./frames/ezgif-frame-205.jpg","./frames/ezgif-frame-206.jpg","./frames/ezgif-frame-207.jpg","./frames/ezgif-frame-208.jpg","./frames/ezgif-frame-209.jpg","./frames/ezgif-frame-210.jpg","./frames/ezgif-frame-211.jpg","./frames/ezgif-frame-212.jpg","./frames/ezgif-frame-213.jpg","./frames/ezgif-frame-214.jpg","./frames/ezgif-frame-215.jpg","./frames/ezgif-frame-216.jpg","./frames/ezgif-frame-217.jpg","./frames/ezgif-frame-218.jpg","./frames/ezgif-frame-219.jpg","./frames/ezgif-frame-220.jpg","./frames/ezgif-frame-221.jpg","./frames/ezgif-frame-222.jpg","./frames/ezgif-frame-223.jpg","./frames/ezgif-frame-224.jpg","./frames/ezgif-frame-225.jpg","./frames/ezgif-frame-226.jpg","./frames/ezgif-frame-227.jpg","./frames/ezgif-frame-228.jpg","./frames/ezgif-frame-229.jpg","./frames/ezgif-frame-230.jpg","./frames/ezgif-frame-231.jpg","./frames/ezgif-frame-232.jpg","./frames/ezgif-frame-233.jpg","./frames/ezgif-frame-234.jpg","./frames/ezgif-frame-235.jpg","./frames/ezgif-frame-236.jpg","./frames/ezgif-frame-237.jpg","./frames/ezgif-frame-238.jpg","./frames/ezgif-frame-239.jpg","./frames/ezgif-frame-240.jpg"];var te,Al,Bn,jl,Na,$n,Fn,Dl,Rl,Il,Va;class su{constructor(e,{onFrameReady:r}={}){xs(this,te);this.urls=e,this.total=e.length,this.onFrameReady=r||(()=>{}),this.isLowMemory=typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=4||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,this.supportsBitmap=typeof window.createImageBitmap=="function",this.maxDecoded=this.isLowMemory?Math.min(this.total,60):this.total,this.decodeRadius=Math.floor((this.maxDecoded-1)/2),this.maxBlobs=this.total,this.concurrency=this.isLowMemory?4:8,this.blobs=new Map,this.decoded=new Map,this.inFlight=new Set,this.retries=new Map,this.failed=new Set,this.focusIndex=0,this.activeWorkers=0,this.destroyed=!1,this.anchors=ze(this,te,Al).call(this)}start(e=0){this.total!==0&&(this.focusIndex=ze(this,te,Bn).call(this,e),ze(this,te,Fn).call(this,this.focusIndex).finally(()=>{this.destroyed||ze(this,te,$n).call(this)}))}setFocusIndex(e){const r=ze(this,te,Bn).call(this,e);r!==this.focusIndex&&(this.focusIndex=r,!this.decoded.has(r)&&!this.inFlight.has(r)&&ze(this,te,$n).call(this))}getBestDrawable(e){const r=ze(this,te,Bn).call(this,e);if(this.decoded.has(r)){const t=this.decoded.get(r);return this.decoded.delete(r),this.decoded.set(r,t),{frame:t,index:r,exact:!0}}!this.inFlight.has(r)&&!this.failed.has(r)&&ze(this,te,Fn).call(this,r);for(let t=1;t<this.total;t++){const i=r+t;if(i<this.total&&this.decoded.has(i))return{frame:this.decoded.get(i),index:i,exact:!1};const n=r-t;if(n>=0&&this.decoded.has(n))return{frame:this.decoded.get(n),index:n,exact:!1}}return null}destroy(){this.destroyed=!0;for(const e of this.decoded.values())e&&typeof e.close=="function"&&e.close();this.decoded.clear(),this.blobs.clear(),this.inFlight.clear()}}te=new WeakSet,Al=function(){if(this.total<=1)return[0];const e=new Set([0,this.total-1]),r=Math.max(1,Math.floor(this.total/12));for(let t=r;t<this.total-1;t+=r)e.add(t);return Array.from(e)},Bn=function(e){return Math.max(0,Math.min(this.total-1,Math.round(e)))},jl=function(){for(let e=0;e<=this.decodeRadius;e++){const r=this.focusIndex+e;if(r<this.total&&ze(this,te,Na).call(this,r))return r;const t=this.focusIndex-e;if(t>=0&&ze(this,te,Na).call(this,t))return t}for(const e of this.anchors)if(!this.blobs.has(e)&&!this.inFlight.has(e)&&!this.failed.has(e))return e;if(this.blobs.size<this.maxBlobs)for(let e=this.decodeRadius+1;e<this.total;e++){const r=this.focusIndex+e;if(r<this.total&&!this.blobs.has(r)&&!this.inFlight.has(r)&&!this.failed.has(r))return r;const t=this.focusIndex-e;if(t>=0&&!this.blobs.has(t)&&!this.inFlight.has(t)&&!this.failed.has(t))return t}return-1},Na=function(e){return!this.decoded.has(e)&&!this.inFlight.has(e)&&!this.failed.has(e)},$n=function(){if(!this.destroyed)for(;this.activeWorkers<this.concurrency;){const e=ze(this,te,jl).call(this);if(e===-1)break;this.activeWorkers++,ze(this,te,Fn).call(this,e).finally(()=>{this.activeWorkers--,this.destroyed||ze(this,te,$n).call(this)})}},Fn=async function(e){if(!(this.destroyed||this.decoded.has(e)||this.inFlight.has(e))){this.inFlight.add(e);try{let r=this.blobs.get(e);if(!r){const n=await fetch(this.urls[e]);if(!n.ok)throw new Error(`HTTP ${n.status} loading frame ${e}`);if(r=await n.blob(),this.destroyed)return;ze(this,te,Rl).call(this,e,r)}if(Math.abs(e-this.focusIndex)>this.decodeRadius)return;const i=await ze(this,te,Dl).call(this,r);if(this.destroyed){i&&typeof i.close=="function"&&i.close();return}ze(this,te,Il).call(this,e,i),this.onFrameReady(e)}catch(r){const t=(this.retries.get(e)||0)+1;t<=1&&!this.destroyed?this.retries.set(e,t):(this.failed.add(e),console.warn(`Frame ${e} preload failed:`,r))}finally{this.inFlight.delete(e)}}},Dl=async function(e){if(this.supportsBitmap)try{return await createImageBitmap(e)}catch{this.supportsBitmap=!1}const r=URL.createObjectURL(e);try{const t=new Image;return t.decoding="async",t.src=r,await t.decode(),t}finally{URL.revokeObjectURL(r)}},Rl=function(e,r){for(this.blobs.set(e,r);this.blobs.size>this.maxBlobs;){const t=ze(this,te,Va).call(this,this.blobs,e,!0);if(t===-1)break;this.blobs.delete(t)}},Il=function(e,r){if(this.decoded.has(e)){const t=this.decoded.get(e);t&&t!==r&&typeof t.close=="function"&&t.close(),this.decoded.delete(e)}for(this.decoded.set(e,r);this.decoded.size>this.maxDecoded;){const t=ze(this,te,Va).call(this,this.decoded,e,!1);if(t===-1)break;const i=this.decoded.get(t);this.decoded.delete(t),i&&typeof i.close=="function"&&i.close()}},Va=function(e,r,t=!1){let i=-1,n=-1;for(const a of e.keys()){if(a===r||t&&this.anchors.includes(a))continue;const s=Math.abs(a-this.focusIndex);s>n&&(n=s,i=a)}return i};const ou=`#version 300 es
in vec2 a_pos;
out vec2 v_screenUv;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  v_screenUv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
}
`,lu=`#version 300 es
precision highp float;

uniform sampler2D u_tex;
uniform vec2 u_texSize;
uniform vec2 u_uvOffset;
uniform vec2 u_uvScale;
uniform float u_sharpness;

in vec2 v_screenUv;
out vec4 outColor;

vec4 catmullRomWeights(float t) {
  float t2 = t * t;
  float t3 = t2 * t;
  return vec4(
    -0.5 * t + t2 - 0.5 * t3,
     1.0 - 2.5 * t2 + 1.5 * t3,
     0.5 * t + 2.0 * t2 - 1.5 * t3,
    -0.5 * t2 + 0.5 * t3
  );
}

vec3 sampleBicubic(vec2 uv) {
  vec2 texCoord = uv * u_texSize - 0.5;
  vec2 f = fract(texCoord);
  vec2 base = floor(texCoord);

  vec4 wx = catmullRomWeights(f.x);
  vec4 wy = catmullRomWeights(f.y);
  vec2 invSize = 1.0 / u_texSize;

  vec3 color = vec3(0.0);
  for (int j = -1; j <= 2; j++) {
    vec3 row = vec3(0.0);
    float py = clamp((base.y + float(j) + 0.5) * invSize.y, 0.0, 1.0);
    for (int i = -1; i <= 2; i++) {
      float px = clamp((base.x + float(i) + 0.5) * invSize.x, 0.0, 1.0);
      row += texture(u_tex, vec2(px, py)).rgb * wx[i + 1];
    }
    color += row * wy[j + 1];
  }
  return clamp(color, 0.0, 1.0);
}

void main() {
  vec2 uv = u_uvOffset + v_screenUv * u_uvScale;
  vec2 invSize = 1.0 / u_texSize;

  vec3 center = sampleBicubic(uv);
  vec3 top    = texture(u_tex, uv + vec2(0.0, -invSize.y)).rgb;
  vec3 bottom = texture(u_tex, uv + vec2(0.0,  invSize.y)).rgb;
  vec3 left   = texture(u_tex, uv + vec2(-invSize.x, 0.0)).rgb;
  vec3 right  = texture(u_tex, uv + vec2( invSize.x, 0.0)).rgb;

  vec3 minRgb = min(center, min(min(top, bottom), min(left, right)));
  vec3 maxRgb = max(center, max(max(top, bottom), max(left, right)));

  // Adaptive weight attenuates sharpening in very dark/flat or already high-contrast zones
  vec3 amp = clamp(min(minRgb, 1.0 - maxRgb) / max(maxRgb, vec3(0.001)), 0.0, 1.0);
  amp = sqrt(amp);

  // Subtle threshold to avoid sharpening minor JPEG compression blocks in dark shadows
  float luma = dot(center, vec3(0.299, 0.587, 0.114));
  float shadowGate = smoothstep(0.04, 0.16, luma);

  vec3 weight = amp * (-u_sharpness * 0.18 * shadowGate);
  vec3 sharpened = (center + (top + bottom + left + right) * weight) / (1.0 + 4.0 * weight);

  outColor = vec4(clamp(sharpened, 0.0, 1.0), 1.0);
}
`;function so(o,e,r){const t=o.createShader(e);return t?(o.shaderSource(t,r),o.compileShader(t),o.getShaderParameter(t,o.COMPILE_STATUS)?t:(o.deleteShader(t),null)):null}function cu(o){const e=o.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(e){const t=so(e,e.VERTEX_SHADER,ou),i=so(e,e.FRAGMENT_SHADER,lu);if(t&&i){const n=e.createProgram();if(e.attachShader(n,t),e.attachShader(n,i),e.linkProgram(n),e.getProgramParameter(n,e.LINK_STATUS)){const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const s=e.getAttribLocation(n,"a_pos"),l=e.createVertexArray();e.bindVertexArray(l),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0);const f=e.createTexture();e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const c=e.getUniformLocation(n,"u_texSize"),d=e.getUniformLocation(n,"u_uvOffset"),p=e.getUniformLocation(n,"u_uvScale"),u=e.getUniformLocation(n,"u_sharpness");let m=-1,h=0,x=0;return{mode:"webgl2",clearGround(_,v,S){e.viewport(0,0,Math.round(_*S),Math.round(v*S)),e.clearColor(20/255,12/255,6/255,1),e.clear(e.COLOR_BUFFER_BIT)},draw(_,v,{offsetX:S,offsetY:w,drawW:P,drawH:M,vw:b,vh:E,dpr:y}){const T=_.width||_.naturalWidth,z=_.height||_.naturalHeight;!T||!z||(e.viewport(0,0,Math.round(b*y),Math.round(E*y)),e.useProgram(n),e.bindVertexArray(l),e.bindTexture(e.TEXTURE_2D,f),v!==m&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,_),m=v,h=T,x=z),e.uniform2f(c,h,x),e.uniform2f(d,-S/P,-w/M),e.uniform2f(p,b/P,E/M),e.uniform1f(u,.55),e.drawArrays(e.TRIANGLES,0,6))},destroy(){e.deleteTexture(f),e.deleteBuffer(a),e.deleteVertexArray(l),e.deleteProgram(n),e.deleteShader(t),e.deleteShader(i)}}}e.deleteProgram(n)}t&&e.deleteShader(t),i&&e.deleteShader(i)}const r=o.getContext("2d",{alpha:!1});return r?{mode:"2d",clearGround(t,i,n){r.setTransform(n,0,0,n,0,0),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.fillStyle="#140c06",r.fillRect(0,0,t,i)},draw(t,i,{offsetX:n,offsetY:a,drawW:s,drawH:l,dpr:f}){r.setTransform(f,0,0,f,0,0),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.drawImage(t,n,a,s,l)},destroy(){}}:null}const fu=350,uu=240,du=.5,pu=.35,hu=.5,mu=.35;function gu({prefersReducedMotion:o,onProgressChange:e}){const r=document.getElementById("hero-canvas"),t=document.querySelector(".sequence-section"),i=document.querySelector(".canvas-wrapper"),n=document.getElementById("intro-transition-veil"),a=document.getElementById("skip-intro-btn");if(!r||!t||!i||va.length===0)return e==null||e(1),()=>{};const s=cu(r);if(!s)return e==null||e(1),()=>{};const l=va.length,f={frame:0};let c=0,d=0,p=1,u=!0,m=!0,h=-1,x=!1,_=0;const v=new su(va,{onFrameReady(z){const C=Math.round(f.frame);(z===C||h===-1||!x)&&(u=!0)}});function S(z,C){const j=z.width||z.naturalWidth,R=z.height||z.naturalHeight;if(!j||!R||!c||!d)return;const O=Math.max(c/j,d/R),B=j*O,I=R*O,F=c*hu-B*du,G=d*mu-I*pu,g=Math.min(0,Math.max(c-B,F)),ne=Math.min(0,Math.max(d-I,G));s.draw(z,C,{offsetX:g,offsetY:ne,drawW:B,drawH:I,vw:c,vh:d,dpr:p})}function w(){const z=Math.max(0,Math.min(l-1,Math.round(f.frame))),C=v.getBestDrawable(z);if(C){if(!m&&C.index===h&&C.exact===x){C.exact&&(u=!1);return}S(C.frame,C.index),m=!1,h=C.index,x=C.exact,C.exact&&(u=!1)}}function P(){const z=i.getBoundingClientRect(),C=Math.max(1,Math.round(z.width||window.innerWidth)),j=Math.max(1,Math.round(z.height||window.innerHeight)),R=v.isLowMemory?2:3,O=Math.min(window.devicePixelRatio||1,R);C===c&&j===d&&O===p||(c=C,d=j,p=O,r.width=Math.round(c*p),r.height=Math.round(d*p),s.clearGround(c,d,p),m=!0,u=!0,w())}function M(){_=window.requestAnimationFrame(M),!(!u&&!m)&&w()}P(),v.start(0);let b=0;const E=new ResizeObserver(()=>{P(),b&&window.cancelAnimationFrame(b),b=window.requestAnimationFrame(()=>{b=0,X.refresh()})});E.observe(i);const y=Math.round(Math.max(240,Math.min(480,l/uu*fu))),T=Ee.to(f,{frame:l-1,ease:"none",scrollTrigger:{trigger:t,start:"top top",end:()=>`+=${Math.round((i.clientHeight||window.innerHeight)*(y/100))}`,scrub:o?!0:.45,pin:!0,pinSpacing:!0,anticipatePin:1,invalidateOnRefresh:!0,onUpdate(z){const C=z.progress;if(e==null||e(C),n){const j=C>.86?Math.min(1,(C-.86)/.14):0;n.style.opacity=String(j)}if(a){const j=C>=.9;a.classList.toggle("opacity-0",j),a.classList.toggle("pointer-events-none",j),a.setAttribute("aria-hidden",String(j)),a.tabIndex=j?-1:0}}},onUpdate(){const z=Math.round(f.frame);v.setFocusIndex(z),(z!==h||!x)&&(u=!0)}});return a&&a.addEventListener("click",()=>{const z=document.getElementById("home");if(!z)return;const C=z.getBoundingClientRect().top+window.scrollY-80;window.scrollTo({top:Math.max(0,C),behavior:o?"auto":"smooth"})}),_=window.requestAnimationFrame(M),()=>{var z;window.cancelAnimationFrame(_),b&&window.cancelAnimationFrame(b),E.disconnect(),(z=T.scrollTrigger)==null||z.kill(),T.kill(),s.destroy(),v.destroy()}}function _u({prefersReducedMotion:o}){const e=document.getElementById("scroll-progress-bar"),r=Array.from(document.querySelectorAll(".nav-link")),t=[];function i(c){r.forEach(d=>{const p=d.getAttribute("data-nav-link")===c;d.setAttribute("data-active",p?"true":"false")})}if(e){const c=X.create({start:0,end:"max",onUpdate(d){e.style.transform=`scaleX(${d.progress})`}});t.push(()=>c.kill())}if(["home","about","skills","projects","experience","education","certifications","contact"].forEach(c=>{const d=document.getElementById(c);if(!d)return;const p=X.create({trigger:d,start:"top 42%",end:"bottom 42%",onEnter:()=>i(c),onEnterBack:()=>i(c)});t.push(()=>p.kill())}),o)return()=>t.forEach(c=>c());const a=Ee.utils.toArray(".hero-stagger");if(a.length){const c=Ee.from(a,{y:26,opacity:0,duration:.85,stagger:.1,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:"#home",start:"top 78%",once:!0}});t.push(()=>{var d;(d=c.scrollTrigger)==null||d.kill(),c.kill()})}const s=document.querySelector(".hero-parallax-img");if(s){const c=Ee.to(s,{yPercent:-6,ease:"none",scrollTrigger:{trigger:".hero-portrait-frame",start:"top bottom",end:"bottom top",scrub:.6}});t.push(()=>{var d;(d=c.scrollTrigger)==null||d.kill(),c.kill()})}const l=document.querySelector(".reveal-mask");if(l){const c=Ee.from(l,{clipPath:"inset(12% 0% 12% 0% round 12px)",opacity:.25,scale:.98,duration:.9,ease:"power3.out",clearProps:"clipPath,transform,opacity",scrollTrigger:{trigger:l,start:"top 82%",once:!0}});t.push(()=>{var d;(d=c.scrollTrigger)==null||d.kill(),c.kill()})}return Ee.utils.toArray(".section-reveal").forEach(c=>{const d=Ee.from(c,{y:22,opacity:0,duration:.75,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:c,start:"top 86%",once:!0}});t.push(()=>{var p;(p=d.scrollTrigger)==null||p.kill(),d.kill()})}),[".bento-grid",".cert-grid"].forEach(c=>{const d=document.querySelector(c);if(!d)return;const p=d.querySelectorAll(".bento-card, .cert-card");if(!p.length)return;const u=Ee.from(p,{y:24,opacity:0,duration:.7,stagger:.08,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:d,start:"top 84%",once:!0}});t.push(()=>{var m;(m=u.scrollTrigger)==null||m.kill(),u.kill()})}),Ee.utils.toArray(".project-card").forEach(c=>{const d=Ee.from(c,{y:28,opacity:0,duration:.8,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:c,start:"top 85%",once:!0}});t.push(()=>{var p;(p=d.scrollTrigger)==null||p.kill(),d.kill()})}),Ee.utils.toArray(".timeline-rail").forEach(c=>{const d=Ee.from(c,{scaleY:0,duration:1,ease:"power2.out",clearProps:"transform",scrollTrigger:{trigger:c,start:"top 82%",once:!0}});t.push(()=>{var p;(p=d.scrollTrigger)==null||p.kill(),d.kill()})}),Ee.utils.toArray(".timeline-card").forEach(c=>{const d=Ee.from(c,{x:18,opacity:0,duration:.75,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:c,start:"top 86%",once:!0}});t.push(()=>{var p;(p=d.scrollTrigger)==null||p.kill(),d.kill()})}),typeof window.matchMedia=="function"&&window.matchMedia("(pointer: fine)").matches&&document.querySelectorAll("[data-magnetic]").forEach(c=>{const d=u=>{const m=c.getBoundingClientRect(),h=(u.clientX-m.left-m.width/2)*.16,x=(u.clientY-m.top-m.height/2)*.16;Ee.to(c,{x:h,y:x,duration:.25,ease:"power2.out"})},p=()=>{Ee.to(c,{x:0,y:0,duration:.35,ease:"power3.out"})};c.addEventListener("pointermove",d),c.addEventListener("pointerleave",p),t.push(()=>{c.removeEventListener("pointermove",d),c.removeEventListener("pointerleave",p)})}),()=>t.forEach(c=>c())}function xu({prefersReducedMotion:o}){var E;const e=document.getElementById("detail-modal"),r=document.getElementById("modal-eyebrow"),t=document.getElementById("modal-title"),i=document.getElementById("modal-body"),n=document.getElementById("modal-close-btn"),a=document.getElementById("modal-done-btn");let s=null;const l=new Map(ar.projects.map(y=>[y.id,0]));function f({eyebrow:y,title:T,html:z}){!e||!t||!i||!r||(s=document.activeElement,r.textContent=y||"",t.textContent=T,i.innerHTML=z,e.classList.remove("hidden"),e.classList.add("flex"),document.body.style.overflow="hidden",n==null||n.focus())}function c(){e&&(e.classList.add("hidden"),e.classList.remove("flex"),i.innerHTML="",document.body.style.overflow="",s&&typeof s.focus=="function"&&s.focus())}n==null||n.addEventListener("click",c),a==null||a.addEventListener("click",c),e==null||e.addEventListener("click",y=>{y.target===e&&c()}),document.addEventListener("keydown",y=>{y.key==="Escape"&&e&&!e.classList.contains("hidden")&&c()});function d(y,T){const z=ar.projects.find(B=>B.id===y);if(!z||!z.images.length)return;const C=z.images.length,j=(T%C+C)%C;l.set(y,j);const R=document.querySelector(`[data-project-img="${y}"]`),O=document.querySelector(`[data-gallery-counter="${y}"]`);R&&R.setAttribute("src",z.images[j]),O&&(O.textContent=`${j+1} / ${C}`)}document.querySelectorAll("[data-gallery-prev]").forEach(y=>{y.addEventListener("click",()=>{const T=y.getAttribute("data-gallery-prev");d(T,(l.get(T)||0)-1)})}),document.querySelectorAll("[data-gallery-next]").forEach(y=>{y.addEventListener("click",()=>{const T=y.getAttribute("data-gallery-next");d(T,(l.get(T)||0)+1)})});function p(y,T=0){const z=ar.projects.find(O=>O.id===y);if(!z||!z.images.length)return;let C=T;const j=z.images.length,R=j>1?`<div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-2">
              ${z.images.map((O,B)=>`
                  <button
                    type="button"
                    data-lightbox-thumb="${B}"
                    class="w-16 h-10 rounded-sm overflow-hidden border ${B===C?"border-primary ring-1 ring-primary":"border-primary/25 opacity-70 hover:opacity-100"} bg-[#120f0d]"
                  >
                    <img src="${O}" alt="" class="w-full h-full object-contain" />
                  </button>`).join("")}
            </div>
            <span id="lightbox-counter" class="text-[11px] font-semibold tracking-[0.16em] uppercase text-primary tabular-nums">
              Slide ${C+1} of ${j}
            </span>
          </div>`:"";f({eyebrow:z.number,title:z.title,html:`
        <div class="relative rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] max-h-[68dvh] flex items-center justify-center">
          <img
            id="lightbox-main-img"
            src="${z.images[C]}"
            alt="${z.title} slide ${C+1}"
            class="max-h-[68dvh] w-auto max-w-full object-contain"
          />
        </div>
        ${R}
        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-[13px] text-on-surface-muted max-w-2xl">${z.summary}</p>
          <a
            href="${z.linkedinUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors shrink-0"
          >
            <span>Open LinkedIn Post</span>
          </a>
        </div>
      `}),j>1&&i.querySelectorAll("[data-lightbox-thumb]").forEach(O=>{O.addEventListener("click",()=>{C=Number(O.getAttribute("data-lightbox-thumb"));const B=document.getElementById("lightbox-main-img"),I=document.getElementById("lightbox-counter");B&&B.setAttribute("src",z.images[C]),I&&(I.textContent=`Slide ${C+1} of ${j}`),i.querySelectorAll("[data-lightbox-thumb]").forEach((F,G)=>{F.classList.toggle("border-primary",G===C),F.classList.toggle("ring-1",G===C),F.classList.toggle("ring-primary",G===C),F.classList.toggle("opacity-70",G!==C)})})})}document.querySelectorAll("[data-preview-project]").forEach(y=>{y.addEventListener("click",()=>{const T=y.getAttribute("data-preview-project");p(T,l.get(T)||0)})}),document.querySelectorAll("[data-preview-cert]").forEach(y=>{y.addEventListener("click",()=>{const T=Number(y.getAttribute("data-preview-cert")),z=ar.certifications[T];!z||!z.localPdfUrl||f({eyebrow:`${z.issuer} · ${z.date}`,title:z.title,html:`
          <div class="rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] h-[68dvh]">
            <iframe src="${z.localPdfUrl}" title="${z.title}" class="w-full h-full border-0"></iframe>
          </div>
          <div class="flex justify-between items-center gap-3">
            <span class="text-[12px] text-on-surface-muted">${z.credentialId?`Credential ID: ${z.credentialId}`:""}</span>
            <a href="${z.localPdfUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors">
              <span>Open PDF in New Tab</span>
            </a>
          </div>
        `})})}),document.querySelectorAll("[data-preview-achievement]").forEach(y=>{y.addEventListener("click",()=>{const T=Number(y.getAttribute("data-preview-achievement")),z=ar.achievements[T];z&&(z.localPdfUrl?f({eyebrow:`${z.badge} · ${z.organizer}`,title:z.title,html:`
            <div class="rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] h-[68dvh]">
              <iframe src="${z.localPdfUrl}" title="${z.title}" class="w-full h-full border-0"></iframe>
            </div>
            <div class="flex justify-end">
              <a href="${z.localPdfUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors">
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          `}):z.localImageUrl&&f({eyebrow:`${z.badge} · ${z.organizer}`,title:z.title,html:`
            <div class="rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] flex items-center justify-center max-h-[68dvh]">
              <img src="${z.localImageUrl}" alt="${z.title}" class="max-h-[68dvh] w-auto max-w-full object-contain" />
            </div>
          `}))})});const u=document.getElementById("mobile-menu-toggle"),m=document.getElementById("mobile-menu-overlay"),h=document.getElementById("mobile-menu-close");function x(y){!u||!m||(u.setAttribute("aria-expanded",String(y)),m.classList.toggle("hidden",!y),m.classList.toggle("flex",y),document.body.style.overflow=y?"hidden":"",y&&(h==null||h.focus()))}u==null||u.addEventListener("click",()=>{const y=u.getAttribute("aria-expanded")==="true";x(!y)}),h==null||h.addEventListener("click",()=>x(!1)),document.addEventListener("keydown",y=>{y.key==="Escape"&&m&&!m.classList.contains("hidden")&&x(!1)}),document.querySelectorAll('a[href^="#"]').forEach(y=>{y.addEventListener("click",T=>{const z=y.getAttribute("href");if(!z||z==="#")return;const C=document.querySelector(z);if(!C)return;T.preventDefault(),x(!1);const j=C.getBoundingClientRect().top+window.scrollY-80;window.scrollTo({top:Math.max(0,j),behavior:o?"auto":"smooth"})})}),(E=document.getElementById("back-to-top-btn"))==null||E.addEventListener("click",()=>{window.scrollTo({top:0,behavior:o?"auto":"smooth"})});const _=document.getElementById("contact-form"),v=document.getElementById("contact-fallback-box"),S=document.getElementById("contact-mailto-link"),w=document.getElementById("copy-email-btn"),P=document.getElementById("copy-email-status"),M=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function b(y,T,z){const C=document.getElementById(y),j=document.getElementById(T);!C||!j||(z?(C.setAttribute("aria-invalid","true"),C.classList.add("border-error"),j.textContent=z,j.classList.remove("hidden")):(C.removeAttribute("aria-invalid"),C.classList.remove("border-error"),j.textContent="",j.classList.add("hidden")))}_==null||_.addEventListener("submit",y=>{var I,F,G,g;y.preventDefault();const T=((I=document.getElementById("contact-name"))==null?void 0:I.value.trim())||"",z=((F=document.getElementById("contact-email"))==null?void 0:F.value.trim())||"",C=((G=document.getElementById("contact-subject"))==null?void 0:G.value.trim())||"",j=((g=document.getElementById("contact-message"))==null?void 0:g.value.trim())||"";let R=!0;if(T.length<2?(b("contact-name","error-name","Please enter your name (at least 2 characters)."),R=!1):b("contact-name","error-name",""),M.test(z)?b("contact-email","error-email",""):(b("contact-email","error-email","Please enter a valid email address."),R=!1),C.length<3?(b("contact-subject","error-subject","Please enter a subject."),R=!1):b("contact-subject","error-subject",""),j.length<10?(b("contact-message","error-message","Please write a message (at least 10 characters)."),R=!1):b("contact-message","error-message",""),!R){v==null||v.classList.add("hidden");return}const O=`From: ${T} (${z})

${j}`,B=`mailto:${ar.profile.email}?subject=${encodeURIComponent(C)}&body=${encodeURIComponent(O)}`;S&&S.setAttribute("href",B),v==null||v.classList.remove("hidden")}),w==null||w.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(ar.profile.email),P==null||P.classList.remove("hidden")}catch{P==null||P.classList.remove("hidden")}})}Ee.registerPlugin(X);X.config({ignoreMobileResize:!0});Ee.ticker.lagSmoothing(0);const vu={ArrowDownRight:Cf,ArrowUp:Mf,ArrowUpRight:Ef,BarChart3:jf,Briefcase:Af,ChevronLeft:If,ChevronRight:Of,ChevronsDown:Lf,Code2:Bf,Compass:$f,Copy:Ff,Database:Uf,ExternalLink:Nf,FileText:Vf,GitBranch:Xf,LayoutDashboard:Hf,LineChart:Df,Mail:Yf,MapPin:Wf,Maximize2:Gf,Menu:qf,MonitorDot:Kf,Phone:Qf,PieChart:Rf,SearchCode:Jf,Send:Zf,Sparkles:eu,Trophy:tu,Workflow:ru,X:iu};function yu(){var d;const o=document.getElementById("app");if(!o)return;o.innerHTML=au(),Ml({icons:vu,attrs:{"stroke-width":1.75,"aria-hidden":"true"}});const e=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=document.getElementById("site-header"),t=document.getElementById("ambient-bg-video");let i=0;function n(p=i){if(i=p,!t)return;if(e){t.paused||t.pause();return}const u=document.getElementById("home");i>=.85||u&&u.getBoundingClientRect().top<=window.innerHeight?t.paused&&t.play().catch(()=>{}):t.paused||t.pause()}t&&e&&t.pause();const a=gu({prefersReducedMotion:e,onProgressChange:n}),s=_u({prefersReducedMotion:e});xu({prefersReducedMotion:e});const l=()=>{r&&r.classList.toggle("is-scrolled",window.scrollY>40),n()};window.addEventListener("scroll",l,{passive:!0}),l();const f=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,c=()=>window.location.reload();(d=f==null?void 0:f.addEventListener)==null||d.call(f,"change",c),window.addEventListener("beforeunload",()=>{var p;window.removeEventListener("scroll",l),(p=f==null?void 0:f.removeEventListener)==null||p.call(f,"change",c),s(),a()})}yu();
