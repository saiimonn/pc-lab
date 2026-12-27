(function(){function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var D={},ae=[],fn=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,T=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),E=1e4,t=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>E&&(t=Object.create(null),n=1),t[r]=e(r)):i})},O=/-\w/g,k=t(e=>e.replace(O,e=>e.slice(1).toUpperCase())),A=/\B([A-Z])/g,j=t(e=>e.replace(A,`-$1`).toLowerCase()),M=t(e=>e.charAt(0).toUpperCase()+e.slice(1)),N=t(e=>e?`on${M(e)}`:``),P=(e,t)=>!Object.is(e,t),F=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ee=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},I=e=>{let t=parseFloat(e);return isNaN(t)?e:t},L,te=()=>L||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function R(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?re(r):R(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var ne=/;(?![^(]*\))/g,z=/:([^]+)/,B=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function re(e){let t={};return e.replace(B,e=>e.startsWith(`/*`)?``:e).split(ne).forEach(e=>{if(e){let n=e.split(z);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ie(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=ie(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var n=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,oe=e(n);n+``;function V(e){return!!e||e===``}function se(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=ue(e[i],t[i],n);return r}function ce(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&ue(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function le(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?ce(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!ue(e[r],t[r],n))return!1}return de(e)===de(t)}function H(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function ue(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?H(e,t,n,se):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:H(e,t,n,le):String(e)===String(t))))}function U(e,t){return e.findIndex(e=>ue(e,t))}function de(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var fe=e=>!!(e&&e.__v_isRef===!0),W=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?fe(e)?W(e.value):JSON.stringify(e,pe,2):String(e),pe=(e,t)=>fe(t)?pe(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[me(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>me(e))}:_(t)?me(t):v(t)&&!d(t)&&!C(t)?String(t):t,me=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,he,ge=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&he&&(he.active?(this.parent=he,this.index=(he.scopes||(he.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=he;try{return he=this,e()}finally{he=t}}}on(){++this._on===1&&(this.prevScope=he,he=this)}off(){if(this._on>0&&--this._on===0){if(he===this)he=this.prevScope;else{let e=he;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function _e(){return he}function ve(e,t=!1){he&&(he.active?he.cleanups.push(e):e())}var ye,be=new WeakSet,xe=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,he&&(he.active?he.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,be.has(this)&&(be.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Te(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,dt(this),tt(this);let e=ye,t=st;ye=this,st=!0;try{return this.fn()}finally{nt(this),ye=e,st=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)at(e);this.deps=this.depsTail=void 0,dt(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?be.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){rt(this)&&this.run()}get dirty(){return rt(this)}},Se=0,Ce,we;function Te(e,t=!1){e.flags|=8,t?(e.next=we,we=e):(e.next=Ce,Ce=e)}function Ee(){Se++}function et(){if(--Se>0)return;if(we){let e=we;for(we=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Ce;){let t=Ce;for(Ce=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function tt(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function nt(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),at(r),ot(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function rt(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(it(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function it(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===ft)||(e.globalVersion=ft,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!rt(e))))return;e.flags|=2;let t=e.dep,n=ye,r=st;ye=e,st=!0;try{tt(e);let n=e.fn(e._value);(t.version===0||P(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{ye=n,st=r,nt(e),e.flags&=-3}}function at(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)at(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function ot(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var st=!0,ct=[];function lt(){ct.push(st),st=!1}function ut(){let e=ct.pop();st=e===void 0||e}function dt(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=ye;ye=void 0;try{t()}finally{ye=e}}}var ft=0,pt=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},mt=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!ye||!st||ye===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==ye)t=this.activeLink=new pt(ye,this),ye.deps?(t.prevDep=ye.depsTail,ye.depsTail.nextDep=t,ye.depsTail=t):ye.deps=ye.depsTail=t,ht(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=ye.depsTail,t.nextDep=void 0,ye.depsTail.nextDep=t,ye.depsTail=t,ye.deps===t&&(ye.deps=e)}return t}trigger(e){this.version++,ft++,this.notify(e)}notify(e){Ee();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{et()}}};function ht(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)ht(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var gt=new WeakMap,_t=Symbol(``),vt=Symbol(``),yt=Symbol(``);function bt(e,t,n){if(st&&ye){let t=gt.get(e);t||gt.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new mt),r.map=t,r.key=n),r.track()}}function xt(e,t,n,r,i,a){let o=gt.get(e);if(!o){ft++;return}let s=e=>{e&&e.trigger()};if(Ee(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===yt||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(yt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(_t)),f(e)&&s(o.get(vt)));break;case`delete`:i||(s(o.get(_t)),f(e)&&s(o.get(vt)));break;case`set`:f(e)&&s(o.get(_t))}}et()}function St(e){let t=fr(e);return t===e||(bt(t,`iterate`,yt),ur(e))?t:lr(e)?cr(e)?t.map(e=>hr(mr(e))):t.map(hr):t.map(mr)}function Ct(e){return bt(e=fr(e),`iterate`,yt),e}var wt=e=>hr(mr(e));function Tt(e){return lr(e)?cr(e)?wt:hr:mr}var Et={__proto__:null,[Symbol.iterator](){return en(this,Symbol.iterator,Tt(this))},concat(...e){return St(this).concat(...e.map(e=>d(e)?St(e):e))},entries(){let e=Tt(this);return en(this,`entries`,t=>(t[1]=e(t[1]),t))},every(e,t){return rn(this,`every`,e,t,void 0,arguments)},filter(e,t){return rn(this,`filter`,e,t,e=>e.map(Tt(this)),arguments)},find(e,t){return rn(this,`find`,e,t,e=>Tt(this)(e),arguments)},findIndex(e,t){return rn(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return rn(this,`findLast`,e,t,e=>Tt(this)(e),arguments)},findLastIndex(e,t){return rn(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return rn(this,`forEach`,e,t,void 0,arguments)},includes(...e){return on(this,`includes`,e)},indexOf(...e){return on(this,`indexOf`,e)},join(e){return St(this).join(e)},lastIndexOf(...e){return on(this,`lastIndexOf`,e)},map(e,t){return rn(this,`map`,e,t,void 0,arguments)},pop(){return sn(this,`pop`)},push(...e){return sn(this,`push`,e)},reduce(e,...t){return an(this,`reduce`,e,t)},reduceRight(e,...t){return an(this,`reduceRight`,e,t)},shift(){return sn(this,`shift`)},some(e,t){return rn(this,`some`,e,t,void 0,arguments)},splice(...e){return sn(this,`splice`,e)},toReversed(){return St(this).toReversed()},toSorted(e){return St(this).toSorted(e)},toSpliced(...e){return St(this).toSpliced(...e)},unshift(...e){return sn(this,`unshift`,e)},values(){return en(this,`values`,Tt(this))}};function en(e,t,n){let r=Ct(e),i=r[t],a=i.call(r);if(r!==e&&!ur(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>tn(a.next(),n),i!==nn[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>tn(a._next(),n)}return a}function tn(e,t){return e.done||(e.value=t(e.value)),e}var nn=Array.prototype;function rn(e,t,n,r,i,a){let o=Ct(e),s=o!==e&&!ur(e),c=o[t];if(c!==nn[t]){let t=c.apply(e,a);return s?mr(t):t}let l=n;if(o!==e){if(s){let t=Tt(e);l=function(r,i){return n.call(this,t(r),i,e)}}else n.length>2&&(l=function(t,r){return n.call(this,t,r,e)})}let u=c.call(o,l,r);return s&&i?i(u):u}function an(e,t,n,r){let i=Ct(e),a=i!==e&&!ur(e),o=n,s=!1;if(i!==e){if(a){let t=Tt(e);s=r.length===0,o=function(r,i,a){return s&&(s=!1,r=t(r)),n.call(this,r,t(i),a,e)}}else n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)})}let c=i[t](o,...r);return s?Tt(e)(c):c}function on(e,t,n){let r=fr(e);bt(r,`iterate`,yt);let i=r[t](...n);return(i===-1||i===!1)&&dr(n[0])?(n[0]=fr(n[0]),r[t](...n)):i}function sn(e,t,n=[]){lt(),Ee();let r=fr(e)[t].apply(e,n);return et(),ut(),r}var cn=e(`__proto__,__v_isRef,__isVue`),ln=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function un(e){_(e)||(e=String(e));let t=fr(this);return bt(t,`has`,e),t.hasOwnProperty(e)}var dn=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?nr:tr:i?er:En).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=Et[t]))return e;if(t===`hasOwnProperty`)return un}let o=Reflect.get(e,t,gr(e)?e:n);if((_(t)?ln.has(t):cn(t))||(r||bt(e,`get`,t),i))return o;if(gr(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?or(e):e}return v(o)?r?or(o):ir(o):o}},r=class extends dn{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=lr(i);if(!ur(n)&&!lr(n)&&(i=fr(i),n=fr(n)),!a&&gr(i)&&!gr(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,gr(e)?e:r);return e===fr(r)&&s&&(o?P(n,i)&&xt(e,`set`,t,n,i):xt(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&xt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&ln.has(t)||bt(e,`has`,t),n}ownKeys(e){return bt(e,`iterate`,d(e)?`length`:_t),Reflect.ownKeys(e)}},pn=class extends dn{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},mn=new r,hn=new pn,gn=new r(!0),_n=e=>e,vn=e=>Reflect.getPrototypeOf(e);function yn(e,t,n){return function(...r){let i=this.__v_raw,a=fr(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?_n:t?hr:mr;return!t&&bt(a,`iterate`,l?vt:_t),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function bn(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function xn(e,t){let n={get(n){let r=this.__v_raw,i=fr(r),a=fr(n);e||(P(n,a)&&bt(i,`get`,n),bt(i,`get`,a));let{has:o}=vn(i),s=t?_n:e?hr:mr;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&bt(fr(t),`iterate`,_t),t.size},has(t){let n=this.__v_raw,r=fr(n),i=fr(t);return e||(P(t,i)&&bt(r,`has`,t),bt(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=fr(a),s=t?_n:e?hr:mr;return!e&&bt(o,`iterate`,_t),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:bn(`add`),set:bn(`set`),delete:bn(`delete`),clear:bn(`clear`)}:{add(e){let n=fr(this),r=vn(n),i=fr(e),a=!t&&!ur(e)&&!lr(e)?i:e;return r.has.call(n,a)||P(e,a)&&r.has.call(n,e)||P(i,a)&&r.has.call(n,i)||(n.add(a),xt(n,`add`,a,a)),this},set(e,n){t||ur(n)||lr(n)||(n=fr(n));let r=fr(this),{has:i,get:a}=vn(r),o=i.call(r,e);o||=(e=fr(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?P(n,s)&&xt(r,`set`,e,n,s):xt(r,`add`,e,n),this},delete(e){let t=fr(this),{has:n,get:r}=vn(t),i=n.call(t,e);i||=(e=fr(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&xt(t,`delete`,e,void 0,a),o},clear(){let e=fr(this),t=e.size!==0,n=e.clear();return t&&xt(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=yn(r,e,t)}),n}function Sn(e,t){let n=xn(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var Cn={get:Sn(!1,!1)},wn={get:Sn(!1,!0)},Tn={get:Sn(!0,!1)},En=new WeakMap,er=new WeakMap,tr=new WeakMap,nr=new WeakMap;function rr(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function ir(e){return lr(e)?e:sr(e,!1,mn,Cn,En)}function ar(e){return sr(e,!1,gn,wn,er)}function or(e){return sr(e,!0,hn,Tn,tr)}function sr(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=rr(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function cr(e){return lr(e)?cr(e.__v_raw):!!(e&&e.__v_isReactive)}function lr(e){return!!(e&&e.__v_isReadonly)}function ur(e){return!!(e&&e.__v_isShallow)}function dr(e){return e?!!e.__v_raw:!1}function fr(e){let t=e&&e.__v_raw;return t?fr(t):e}function pr(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&ee(e,`__v_skip`,!0),e}var mr=e=>v(e)?ir(e):e,hr=e=>v(e)?or(e):e;function gr(e){return e?e.__v_isRef===!0:!1}function _r(e){return vr(e,!1)}function vr(e,t){return gr(e)?e:new yr(e,t)}var yr=class{constructor(e,t){this.dep=new mt,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:fr(e),this._value=t?e:mr(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||ur(e)||lr(e);e=n?e:fr(e),P(e,t)&&(this._rawValue=e,this._value=n?e:mr(e),this.dep.trigger())}};function G(e){return gr(e)?e.value:e}var br={get:(e,t,n)=>t===`__v_raw`?e:G(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return gr(i)&&!gr(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function xr(e){return cr(e)?e:new Proxy(e,br)}var Sr=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new mt,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function Cr(e){return new Sr(e)}var wr=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new mt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ft-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&ye!==this)return Te(this,!0),!0}get value(){let e=this.dep.track();return it(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function Tr(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new wr(r,i,n)}var Er={},ei=new WeakMap,ti=void 0;function ni(e,t=!1,n=ti){if(n){let t=ei.get(n);t||ei.set(n,t=[]),t.push(e)}}function ri(e,t,n=D){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:l,onStop:u}=n,f=e=>i?e:ur(e)||i===!1||i===0?ii(e,1):ii(e),p,m,g,_,v=!1,y=!1;if(gr(e)?(m=()=>e.value,v=ur(e)):cr(e)?(m=()=>f(e),v=!0):d(e)?(y=!0,v=e.some(e=>cr(e)||ur(e)),m=()=>e.map(e=>{if(gr(e))return e.value;if(cr(e))return f(e);if(h(e))return l?l(e,2):e()})):m=h(e)?t?l?()=>l(e,2):e:()=>{if(g){lt();try{g()}finally{ut()}}let t=ti;ti=p;try{return l?l(e,3,[_]):e(_)}finally{ti=t}}:fn,t&&i){let e=m,t=i===!0?1/0:i;m=()=>ii(e(),y?t+1:t)}let b=_e(),x=()=>{p.stop(),b&&b.active&&c(b.effects,p)},S=!1;if(a&&t){let e=t;t=(...t)=>{S=!0;try{return e(...t)}finally{x()}}}let C=y?Array(e.length).fill(Er):Er,w=e=>{if(!S&&p.flags&1&&(p.dirty||e)){if(t){let n=p.run();if(e||i||v||(y?n.some((e,t)=>P(e,C[t])):P(n,C))){let e=ti;lt();try{g&&g(),ti=p;let e=[n,C===Er?void 0:y&&C[0]===Er?[]:C,_];C=n,l?l(t,3,e):t(...e)}finally{ti=e,ut()}}}else p.run()}};return s&&s(w),p=new xe(m),p.scheduler=o?()=>o(w,!1):w,_=e=>ni(e,!1,p),g=p.onStop=()=>{let e=ei.get(p);if(e){if(l)l(e,4);else for(let t of e)t();ei.delete(p)}},u&&(p.onStop=()=>{g(),u()}),t?r?w(!0):C=p.run():o?o(w.bind(null,!0),!0):p.run(),x.pause=p.pause.bind(p),x.resume=p.resume.bind(p),x.stop=x,x}function ii(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||((n||=new Map).get(e)||0)>=t)return e;if(n.set(e,t),t--,gr(e))ii(e.value,t,n);else if(d(e)){if(cr(e)&&!lr(e)&&!ur(e)){let r=fr(e);bt(r,`iterate`,yt);for(let e=0;e<r.length;e++){let i=r[e];ii(gr(i)?i:mr(i),t,n)}}else for(let r=0;r<e.length;r++)ii(e[r],t,n)}else if(p(e)||f(e))e.forEach(e=>{ii(e,t,n)});else if(C(e)){for(let r in e)ii(e[r],t,n);let r=fr(e);for(let i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&ii(e[i],t,n)}return e}function ai(e,t,n,r){try{return r?e(...r):e()}catch(e){si(e,t,n)}}function oi(e,t,n,r){if(h(e)){let i=ai(e,t,n,r);return i&&y(i)&&i.catch(e=>{si(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(oi(e[a],t,n,r));return i}}function si(e,t,n,r=!0,i=!1){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||D;if(t){let r=t.parent,a=t.proxy,s=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t&&!r.isUnmounted&&(!i||r.scope.active)){for(let n=0;n<t.length;n++)if(t[n](e,a,s)===!1)return}r=r.parent}if(o){lt(),ai(o,null,10,[e,a,s]),ut();return}}ci(e,n,a,r,s)}function ci(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var li=[],ui=-1,di=[],fi=null,pi=0,mi=Promise.resolve(),hi=null;function gi(e){let t=hi||mi;return e?t.then(this?e.bind(this):e):t}function _i(e){let t=ui+1,n=li.length;for(;t<n;){let r=t+n>>>1,i=li[r],a=Ti(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function vi(e){if(!(e.flags&1)){let t=Ti(e),n=li[li.length-1];!n||!(e.flags&2)&&t>=Ti(n)?li.push(e):li.splice(_i(t),0,e),e.flags|=1,yi()}}function yi(){hi||=mi.then(Ei)}function bi(e){if(!d(e))fi&&e.id===-1?fi.splice(pi+1,0,e):e.flags&1||(di.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)di.push(e[t]);yi()}function xi(e,t,n,r=ui+1){for(;r<li.length;r++){let n=li[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;li.splice(r,1),r=e?r-1:ui,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Si(e,t,n=0){if(di.length){let e=di,r=0;if(t){e=[];for(let i=0;i<di.length;i++){let a=di[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?di[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Ti(e)-Ti(t));if(di.length=r,fi){for(let e=0;e<i.length;e++)fi.push(i[e]);return}for(fi=i,pi=0;pi<fi.length;pi++){let e=fi[pi];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}fi=null,pi=0}}var Ci=!1;function wi(e,t){if(Ci){e();return}let n=t===void 0?void 0:new Set(di);e(),Ci=!0;try{xi(void 0,t),Si(void 0,n,t)}finally{Ci=!1}}var Ti=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ei(e){try{for(ui=0;ui<li.length;ui++){let e=li[ui];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ai(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;ui<li.length;ui++){let e=li[ui];e&&(e.flags&=-2)}ui=-1,li.length=0,Si(e),hi=null,(li.length||di.length)&&Ei(e)}}var ea=null,ta=null;function na(e){let t=ea;return ea=e,ta=e&&e.type.__scopeId||null,t}function ra(e,t=ea,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&au(-1);let i=na(t),a=tu.length,o;try{o=e(...n)}finally{for(let e=tu.length;e>a;e--)ru();na(i),r._d&&au(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function ia(e,t){if(ea===null)return e;let n=gd(ea),r=e.dirs||=[];for(let e=0;e<t.length;e++){let i=t[e],a=i[0],o=i[1],s=i[2],c=i[3]===void 0?D:i[3];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&ii(o),r.push({dir:a,instance:n,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function aa(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(lt(),oi(u,n,8,[e.el,l,i,t]),ut())}}function oa(e,t){if(Eu){let n=Eu.provides,r=Eu.parent&&Eu.parent.provides;r===n&&(n=Eu.provides=Object.create(r)),n[e]=t}}function sa(e,t,n=!1){let r=ed();if(r||ac){let i=ac?ac._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var ca=Symbol.for(`v-scx`),la=()=>sa(ca);function ua(e,t){return pa(e,null,t)}function da(e,t){return pa(e,null,{flush:`sync`})}function fa(e,t,n){return pa(e,t,n)}function pa(e,t,n=D){let{immediate:r,deep:i,flush:a,once:o}=n,c=s({},n),l=t&&r||!t&&a!==`post`,u;if(od){if(a===`sync`){let e=la();u=e.__watcherHandles||=[]}else if(!l){let e=()=>{};return e.stop=fn,e.resume=fn,e.pause=fn,e}}let d=Eu,f;if(d&&_e()!==d.scope){if(d.scope.active){let e=d.scope.run(()=>new ge);e.run(()=>ve(()=>Promise.resolve().then(()=>{d=null,f&&(f.i=null)}))),c.onStop=()=>e.stop()}else d=null}c.call=(e,t,n)=>oi(e,d,t,n);let p=!1;a===`post`?c.scheduler=e=>{e.i=d,dl(e,d&&d.suspense)}:a!==`sync`&&(p=!0,c.scheduler=(e,t)=>{t?e():vi(e)}),c.augmentJob=e=>{f=e,t&&(e.flags|=4),p&&(e.flags|=2,d&&(e.id=d.uid,e.i=d))};let m=ri(e,t,c);return od&&(u?u.push(m):l&&m()),m}function ma(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?ha(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=rd(this),s=pa(i,a.bind(r),n);return o(),s}function ha(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var ga=new WeakMap,_a=Symbol(`_vte`),va=e=>e.__isTeleport,ya=e=>e&&(e.disabled||e.disabled===``),ba=e=>e&&(e.defer||e.defer===``),xa=e=>typeof SVGElement<`u`&&e instanceof SVGElement,Sa=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,Ca=(e,t)=>{let n=e&&e.to;return g(n)?t?t(n):null:n};function wa(e,t,n,{o:{insert:r},m:i},a=2){a===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!ga.has(e)&&(!d||ya(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}var Ta={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=ya(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=ya(e.props),r=e.target=Ca(e.props,m),a=eo(r,e,h,p);r&&(o!==`svg`&&xa(r)?o=`svg`:o!==`mathml`&&Sa(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(r),n||(b(e,r,a),Ea(e,!1)))},S=e=>{let t=()=>{if(ga.get(e)===t){if(ga.delete(e),ya(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),Ea(e,!0)}x(e)}};ga.set(e,t),dl(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),ba(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),Ea(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=ga.get(e);if(u){u.flags|=8,ga.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=ya(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||xa(p)?o=`svg`:(o===`mathml`||Sa(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),_l(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):wa(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=Ca(t.props,m);e&&(t.target=e,wa(t,e,null,l,0))}else g&&wa(t,p,h,l,1);Ea(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=ya(f),m=a||!p,h=ga.get(e);if(h&&(h.flags|=8,ga.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:wa,hydrate:function(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=Ca(t.props,c),h=ya(t.props);if(m){let c=m._lpa||m.firstChild;if(t.shapeFlag&16){if(h)f(m,c),p(e,t),t.targetAnchor||eo(m,t,u,l,s(e)===m?e:null);else{t.anchor=o(e),f(m,c);let s=!!t.targetAnchor;s||eo(m,t,u,l),d(s?c&&o(c):null,t,m,n,r,i,a,t.targetAnchor)}}Ea(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}};function Ea(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function eo(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[_a]=o,e&&(r(a,e,i),r(o,e,i)),o}var to=Symbol(`_leaveCb`);function no(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==El){t=n;break}}return t}function ro(e){if(!po(e))return va(e.type)&&e.children?no(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function io(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;io(va(n.type)&&ro(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&io(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===wl&&d(e.children)){let n=pc(e.children,!1);n&&io(n,t)}}function ao(e){if(e.component)return ao(e.component.subTree);if(e.type===wl){let t=d(e.children)&&pc(e.children,!1);return t?ao(t):void 0}if(e.type!==El)return e}function oo(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function so(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var co=new WeakMap;function lo(e,t,n,r,a=!1){if(d(e)){e.forEach((e,i)=>lo(e,t&&(d(t)?t[i]:t),n,r,a));return}if(fo(r)&&!a){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&lo(e,t,n,r.component.subTree);return}let o=r.shapeFlag&4?gd(r.component):r.el,s=a?null:o,{i:l,r:f}=e,p=t&&t.r,m=l.refs===D?l.refs={}:l.refs,_=l.setupState,v=fr(_),y=_===D?i:e=>!so(m,e)&&u(v,e),b=(e,t)=>!(t&&so(m,t));if(p!=null&&p!==f){if(uo(t),g(p))m[p]=null,y(p)&&(_[p]=null);else if(gr(p)){let e=t;b(p,e.k)&&(p.value=null),e.k&&(m[e.k]=null)}}if(h(f))ai(f,l,12,[s,m]);else{let t=g(f),r=gr(f);if(t||r){let i=()=>{if(e.f){let n=t?y(f)?_[f]:m[f]:b(f)||!e.k?f.value:m[e.k];if(a)d(n)&&c(n,o);else if(d(n))n.includes(o)||n.push(o);else if(t)m[f]=[o],y(f)&&(_[f]=m[f]);else{let t=[o];b(f,e.k)&&(f.value=t),e.k&&(m[e.k]=t)}}else t?(m[f]=s,y(f)&&(_[f]=s)):r&&(b(f,e.k)&&(f.value=s),e.k&&(m[e.k]=s))};if(s){let t=()=>{i(),co.delete(e)};t.id=-1,co.set(e,t),dl(t,n)}else uo(e),i()}}}function uo(e){let t=co.get(e);t&&(t.flags|=8,co.delete(e))}te().requestIdleCallback,te().cancelIdleCallback;var fo=e=>!!e.type.__asyncLoader,po=e=>e.type.__isKeepAlive;function mo(e,t){go(e,`a`,t)}function ho(e,t){go(e,`da`,t)}function go(e,t,n=Eu){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(vo(t,r,n),n){let e=n.parent;for(;e&&e.parent;)po(e.parent.vnode)&&_o(r,t,n,e),e=e.parent}}function _o(e,t,n,r){let i=vo(t,e,r,!0),a=vo(`um`,()=>c(r[t],i),n);a.flags=16}function vo(e,t,n=Eu,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{lt();let i=rd(n),a=oi(t,n,e,r);return i(),ut(),a};return r?i.unshift(a):i.push(a),a}}var yo=e=>(t,n=Eu)=>{od&&e!==`sp`||vo(e,(...e)=>t(...e),n)},bo=yo(`bm`),xo=yo(`m`),So=yo(`bu`),Co=yo(`u`),wo=yo(`bum`),To=yo(`um`),Eo=yo(`sp`),es=yo(`rtg`),ts=yo(`rtc`);function ns(e,t=Eu){vo(`ec`,e,t)}var rs=`components`,is=Symbol.for(`v-ndc`);function as(e){return g(e)?os(rs,e,!1)||e:e||is}function os(e,t,n=!0,r=!1){let i=ea||Eu;if(i){let n=i.type;if(e===rs){let e=_d(n,!1);if(e&&(e===t||e===k(t)||e===M(k(t))))return n}let a=ss(i[e]||n[e],t)||ss(i.appContext[e],t);return!a&&r?n:a}}function ss(e,t){return e&&(e[t]||e[k(t)]||e[M(k(t))])}function cs(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&cr(e),r=!1,s=!1;n&&(r=!ur(e),s=lr(e),e=Ct(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?hr(mr(e[n])):mr(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function ls(e,t,n,r,i,a){if(n??={},ea.ce||ea.parent&&fo(ea.parent)&&ea.parent.ce){let e=a!=null&&n.key==null?s({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),K(),su(wl,null,[fu(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let c=tu.length,l;K();try{let i=o&&us(o(n)),s=n.key||a||i&&i.key;l=su(wl,{key:(s&&!_(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=tu.length;e>c;e--)ru();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&l.scopeId&&(l.slotScopeIds=[l.scopeId+`-s`]),l}function us(e){return e.some(e=>!cu(e)||!(e.type===El||e.type===wl&&!us(e.children)))?e:null}var ds=e=>e?ad(e)?gd(e):ds(e.parent):null,fs=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>ds(e.parent),$root:e=>ds(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>xs(e),$forceUpdate:e=>e.f||=()=>{vi(e.update)},$nextTick:e=>e.n||=gi.bind(e.proxy),$watch:e=>ma.bind(e)}),ps=(e,t)=>e!==D&&!e.__isScriptSetup&&u(e,t),ms={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(ps(r,t))return o[t]=1,r[t];else if(i!==D&&u(i,t))return o[t]=2,i[t];else if(u(a,t))return o[t]=3,a[t];else if(n!==D&&u(n,t))return o[t]=4,n[t];else gs&&(o[t]=0)}let l=fs[t],d,f;if(l)return t===`$attrs`&&bt(e.attrs,`get`,``),l(e);if((d=s.__cssModules)&&(d=d[t]))return d;if(n!==D&&u(n,t))return o[t]=4,n[t];if(f=c.config.globalProperties,u(f,t))return f[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return ps(i,t)?(i[t]=n,!0):r!==D&&u(r,t)?(r[t]=n,!0):u(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==D&&s[0]!==`$`&&u(e,s)||ps(t,s)||u(a,s)||u(r,s)||u(fs,s)||u(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function hs(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var gs=!0;function _s(e){let t=xs(e),n=e.proxy,r=e.ctx;gs=!1,t.beforeCreate&&ys(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:f,mounted:p,beforeUpdate:m,updated:g,activated:_,deactivated:y,beforeDestroy:b,beforeUnmount:x,destroyed:S,unmounted:C,render:w,renderTracked:T,renderTriggered:E,errorCaptured:D,serverPrefetch:O,expose:k,inheritAttrs:A,components:j,directives:M,filters:N}=t;if(l&&vs(l,r,null),o)for(let e in o){let t=o[e];h(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);v(t)&&(e.data=ir(t))}if(gs=!0,a)for(let e in a){let t=a[e],i=yd({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):fn,set:!h(t)&&h(t.set)?t.set.bind(n):fn});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(s)for(let e in s)bs(s[e],r,n,e);if(c){let e=h(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{oa(t,e[t])})}function P(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(u&&ys(u,e,`c`),P(bo,f),P(xo,p),P(So,m),P(Co,g),P(mo,_),P(ho,y),P(ns,D),P(ts,T),P(es,E),P(wo,x),P(To,C),P(Eo,O),d(k)){if(k.length){let t=e.exposed||={};k.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}w&&e.render===fn&&(e.render=w),A!=null&&(e.inheritAttrs=A),j&&(e.components=j),M&&(e.directives=M),O&&oo(e)}function vs(e,t,n=fn){d(e)&&(e=Ts(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?sa(r.from||n,r.default,!0):sa(r.from||n):sa(r),gr(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function ys(e,t,n){oi(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function bs(e,t,n,r){let i=r.includes(`.`)?ha(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&fa(i,n)}else if(h(e))fa(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>bs(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&fa(i,r,e)}}}function xs(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Ss(c,e,o,!0)),Ss(c,t,o)),v(t)&&a.set(t,c),c}function Ss(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Ss(e,a,n,!0),i&&i.forEach(t=>Ss(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Cs[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Cs={data:ws,props:tc,emits:tc,methods:ec,computed:ec,beforeCreate:Es,created:Es,beforeMount:Es,mounted:Es,beforeUpdate:Es,updated:Es,beforeDestroy:Es,beforeUnmount:Es,destroyed:Es,unmounted:Es,activated:Es,deactivated:Es,errorCaptured:Es,serverPrefetch:Es,components:ec,directives:ec,watch:function(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=Es(e[r],t[r]);return n},provide:ws,inject:function(e,t){return ec(Ts(e),Ts(t))}};function ws(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Ts(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Es(e,t){return e?[...new Set([].concat(e,t))]:t}function ec(e,t){return e?s(Object.create(null),e,t):t}function tc(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),hs(e),hs(t??{})):t}function nc(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var rc=0;function ic(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=nc(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:rc++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:bd,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||fu(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,gd(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(oi(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=ac;ac=l;try{return e()}finally{ac=t}}};return l}}var ac=null;function oc(e,t,n=D){let r=ed(),i=k(t),a=j(t),o=sc(e,i),s=Cr((o,s)=>{let c,l=D,u;return da(()=>{let t=e[i];P(c,t)&&(c=t,s())}),{get(){return o(),n.get?n.get(c):c},set(e){let o=n.set?n.set(e):e;if(!P(o,c)&&!(l!==D&&P(e,l)))return;let d=r.vnode.props,f=!!(d&&(t in d||i in d||a in d)&&(`onUpdate:${t}`in d||`onUpdate:${i}`in d||`onUpdate:${a}`in d));f||(c=e,s()),r.emit(`update:${t}`,o),P(e,l)&&(P(e,o)&&!P(o,u)||f&&l!==D&&!P(o,c))&&s(),l=e,u=o}}});return s[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?o||D:s,done:!1}:{done:!0}}}},s}var sc=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${k(t)}Modifiers`]||e[`${j(t)}Modifiers`];function cc(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||D,i=n,a=t.startsWith(`update:`),o=a&&sc(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>g(e)?e.trim():e)),o.number&&(i=i.map(I)));let s,c=r[s=N(t)]||r[s=N(k(t))];!c&&a&&(c=r[s=N(j(t))]),c&&oi(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,oi(l,e,6,i)}}var lc=new WeakMap;function uc(e,t,n=!1){let r=n?lc:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=uc(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function dc(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,j(t))||u(e,t))}function fc(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=na(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=_u(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=_u(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:mc(c)}}catch(t){tu.length=0,si(t,e,1),v=fu(El)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=hc(y,a)),b=mu(b,y,!1,!0))}return n.dirs&&(b=mu(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&io(va(b.type)&&ro(b)||b,n.transition),v=b,na(_),v}function pc(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(cu(r)){if(r.type!==El||r.children===`v-if`){if(n)return;n=r}}else return}return n}var mc=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},hc=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function gc(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?_c(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(vc(o,r,n)&&!dc(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||_c(r,o,l):!!o;return!1}function _c(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||vc(t,e,a)&&!dc(n,a))return!0}return!1}function vc(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!ue(r,i):r!==i}function yc({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var bc={},xc=()=>Object.create(bc),Sc=e=>Object.getPrototypeOf(e)===bc;function Cc(e,t,n,r=!1){let i={},a=xc();e.propsDefaults=Object.create(null),Tc(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:ar(i):e.type.props?i:a,e.attrs=a}function wc(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=fr(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(dc(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=k(o);i[t]=Ec(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{Tc(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=j(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=Ec(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&xt(e.attrs,`set`,``)}function Tc(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(T(c))continue;let l=t[c],d;i&&u(i,d=k(c))?!a||!a.includes(d)?n[d]=l:(s||={})[d]=l:dc(e.emitsOptions,c)||c in r&&l===r[c]||(r[c]=l,o=!0)}if(a){let t=fr(n),r=s||D;for(let o=0;o<a.length;o++){let s=a[o];n[s]=Ec(i,t,s,r[s],e,!u(r,s))}}return o}function Ec(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=rd(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===j(n))&&(r=!0))}return r}var el=new WeakMap;function tl(e,t,n=!1){let r=n?el:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},c=[],l=!1;if(!h(e)){let r=e=>{l=!0;let[n,r]=tl(e,t,!0);s(o,n),r&&c.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!l)return v(e)&&r.set(e,ae),ae;if(d(a))for(let e=0;e<a.length;e++){let t=k(a[e]);nl(t)&&(o[t]=D)}else if(a)for(let e in a){let t=k(e);if(nl(t)){let n=a[e],r=o[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,l=!1,f=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){l=!0;break}n===`String`&&(f=!1)}else l=h(i)&&i.name===`Boolean`;r[0]=l,r[1]=f,(l||u(r,`default`))&&c.push(t)}}let f=[o,c];return v(e)&&r.set(e,f),f}function nl(e){return e[0]!==`$`&&!T(e)}var rl=e=>e===`_`||e===`_ctx`||e===`$stable`,il=e=>d(e)?e.map(_u):[_u(e)],al=(e,t,n)=>{if(t._n)return t;let r=ra((...e)=>il(t(...e)),n);return r._c=!1,r},ol=(e,t,n)=>{let r=e._ctx;for(let n in e){if(rl(n))continue;let i=e[n];if(h(i))t[n]=al(n,i,r);else if(i!=null){let e=il(i);t[n]=()=>e}}},sl=(e,t)=>{let n=il(t);e.slots.default=()=>n},cl=(e,t,n)=>{for(let r in t)(n||!rl(r))&&(e[r]=t[r])},ll=(e,t,n)=>{let r=e.slots=xc();if(e.vnode.shapeFlag&32){let e=t._;e?(cl(r,t,n),n&&ee(r,`_`,e,!0)):ol(t,r)}else t&&sl(e,t)},ul=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=D;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:cl(i,t,n):(a=!t.$stable,ol(t,i)),o=t}else t&&(sl(e,t),o={default:1});if(a)for(let e in i)!rl(e)&&o[e]==null&&delete i[e]},dl=function(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):bi(e)};function fl(e){return pl(e)}function pl(e,t){let n=te();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:s,createComment:c,setText:l,setElementText:u,parentNode:d,nextSibling:f,setScopeId:p=fn,insertStaticContent:m}=e,h=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!lu(e,t)&&(r=V(e),z(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===ae&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case Tl:g(e,t,n,r);break;case El:_(e,t,n,r);break;case eu:e??v(t,n,r,o);break;case wl:A(e,t,n,r,i,a,o,s,c);break;default:d&1?x(e,t,n,r,i,a,o,s,c):d&6?j(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,ce)}u!=null&&i?lo(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&lo(e.ref,null,a,e,!0)},g=(e,t,n,i)=>{if(e==null)r(t.el=s(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&l(n,t.children)}},_=(e,t,n,i)=>{e==null?r(t.el=c(t.children||``),n,i):t.el=e.el},v=(e,t,n,r)=>{[e.el,e.anchor]=m(e.children,t,n,r,e.el,e.anchor)},y=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=f(e),r(e,n,i),e=a;r(t,n,i)},b=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=f(e),i(e),e=n;i(t)},x=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)S(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),E(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},S=(e,t,n,i,s,c,l,d)=>{let f,p,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(f=e.el=o(e.type,c,m&&m.is,m),h&8?u(f,e.children):h&16&&w(e.children,f,null,i,s,ml(e,c),l,d),_&&aa(e,null,i,`created`),C(f,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!T(e)&&a(f,e,null,m[e],c,i);`value`in m&&a(f,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&xu(p,i,e)}_&&aa(e,null,i,`beforeMount`);let v=gl(s,g);v?g.beforeEnter(f):g&&!g.persisted&&(f[Cl]=!0),r(f,t,n),((p=m&&m.onVnodeMounted)||v||_)&&dl(()=>{p&&xu(p,i,e),v&&g.enter(f),_&&aa(e,null,i,`mounted`)},s)},C=(e,t,n,r,i)=>{if(n&&p(e,n),r)for(let t=0;t<r.length;t++)p(e,r[t]);if(i){let n=i.subTree;if(t===n||Sl(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;C(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},w=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?vu(e[l]):_u(e[l]);h(null,c,t,n,r,i,a,o,s)}},E=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:d,dirs:f}=t;l|=e.patchFlag&16;let p=e.props||D,m=t.props||D,h;if(n&&hl(n,!1),(h=m.onVnodeBeforeUpdate)&&xu(h,n,t,e),f&&aa(t,e,n,`beforeUpdate`),n&&hl(n,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(l=0,s=!1,d=null),(p.innerHTML&&m.innerHTML==null||p.textContent&&m.textContent==null)&&u(c,``),d?O(e.dynamicChildren,d,c,n,r,ml(t,i),o):s||I(e,t,c,null,n,r,ml(t,i),o,!1),l>0){if(l&16)k(c,p,m,n,i);else if(l&2&&p.class!==m.class&&a(c,`class`,null,m.class,i),l&4&&a(c,`style`,p.style,m.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=p[r],s=m[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&u(c,t.children)}else!s&&d==null&&k(c,p,m,n,i);((h=m.onVnodeUpdated)||f)&&dl(()=>{h&&xu(h,n,t,e),f&&aa(t,e,n,`updated`)},r)},O=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||xl(c),f=u&&(c.type===wl||!lu(c,l)||c.shapeFlag&198)?d(u):n;h(c,l,f,null,r,i,a,o,!0)}},k=(e,t,n,r,i)=>{if(t!==n){if(t!==D)for(let o in t)!T(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(T(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},A=(e,t,n,i,a,o,c,l,u)=>{let d=t.el=e?e.el:s(``),f=t.anchor=e?e.anchor:s(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),w(t.children||[],n,f,a,o,c,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(O(e.dynamicChildren,m,n,a,o,c,l),(t.key!=null||a&&t===a.subTree)&&_l(e,t,!0)):I(e,t,n,f,a,o,c,l,u)},j=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):M(t,n,r,i,a,o,c):N(e,t,c)},M=(e,t,n,r,i,a,o)=>{let s=e.component=Tu(e,r,i);if(po(e)&&(s.ctx.renderer=ce),sd(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,P,o,a),!e.el){let r=s.subTree=fu(El);_(null,r,t,n),e.placeholder=r.el}}else P(s,e,t,n,i,a,o)},N=(e,t,n)=>{let r=t.component=e.component;if(gc(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ee(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},P=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=yl(e);if(n){t&&(t.el=c.el,ee(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?dl(t,i):l())};t.flags=48,dl(t,i)});return}}let u=t,f;hl(e,!1),t?(t.el=c.el,ee(e,t,o)):t=c,n&&F(n),(f=t.props&&t.props.onVnodeBeforeUpdate)&&xu(f,s,t,c),hl(e,!0);let p=fc(e),m=e.subTree;e.subTree=p,h(m,p,d(m.el||xl(m)),V(m),e,i,a),t.el=p.el,u===null&&yc(e,p.el),r&&dl(r,i),(f=t.props&&t.props.onVnodeUpdated)&&dl(()=>xu(f,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=fo(t);if(hl(e,!1),l&&F(l),!m&&(o=c&&c.onVnodeBeforeMount)&&xu(o,d,t),hl(e,!0),s&&H){let t=()=>{e.subTree=fc(e),H(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=fc(e);h(null,o,n,r,e,i,a),t.el=o.el}if(u&&dl(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;dl(()=>xu(o,d,e),i)}(t.shapeFlag&256||d&&fo(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&dl(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new xe(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>vi(u),hl(e,!0),l()},ee=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,wc(e,t.props,r,n),ul(e,t.children,n),lt(),xi(e),ut()},I=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,d=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){R(l,f,n,r,i,a,o,s,c);return}if(p&256){L(l,f,n,r,i,a,o,s,c);return}}m&8?(d&16&&oe(l,i,a),f!==l&&u(n,f)):d&16?m&16?R(l,f,n,r,i,a,o,s,c):oe(l,i,a,!0):(d&8&&u(n,``),m&16&&w(f,n,r,i,a,o,s,c))},L=(e,t,n,r,i,a,o,s,c)=>{e||=ae,t||=ae;let l=e.length,u=t.length,d=Math.min(l,u),f=0;for(;f<d;f++){let r=t[f]=c?vu(t[f]):_u(t[f]);h(e[f],r,n,null,i,a,o,s,c)}l>u?oe(e,i,a,!0,!1,d):w(t,n,r,i,a,o,s,c,d)},R=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,f=u-1;for(;l<=d&&l<=f;){let r=e[l],u=t[l]=c?vu(t[l]):_u(t[l]);if(lu(r,u))h(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=f;){let r=e[d],l=t[f]=c?vu(t[f]):_u(t[f]);if(lu(r,l))h(r,l,n,null,i,a,o,s,c);else break;d--,f--}if(l>d){if(l<=f){let e=f+1,d=e<u?t[e].el:r;for(;l<=f;)h(null,t[l]=c?vu(t[l]):_u(t[l]),n,d,i,a,o,s,c),l++}}else if(l>f)for(;l<=d;)z(e[l],i,a,!0),l++;else{let p=l,m=l,g=new Map;for(l=m;l<=f;l++){let e=t[l]=c?vu(t[l]):_u(t[l]);e.key!=null&&g.set(e.key,l)}let _,v=0,y=f-m+1,b=!1,x=0,S=Array(y);for(l=0;l<y;l++)S[l]=0;for(l=p;l<=d;l++){let r=e[l],u;if(v>=y)z(r,i,a,!0);else{if(r.key!=null)u=g.get(r.key);else for(_=m;_<=f;_++)if(S[_-m]===0&&lu(r,t[_])){u=_;break}u===void 0?z(r,i,a,!0):(S[u-m]=l+1,u>=x?x=u:b=!0,h(r,t[u],n,null,i,a,o,s,c),v++)}}let C=b?vl(S):ae;for(_=C.length-1,l=y-1;l>=0;l--){let e=m+l,d=t[e],f=t[e+1],p=e+1<u?f.el||xl(f):r;S[l]===0?h(null,d,n,p,i,a,o,s,c):b&&(_<0||l!==C[_]?ne(d,n,p,2):_--)}}},ne=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)ne(e.component.subTree,t,n,a);else if(d&128)e.suspense.move(t,n,a);else if(d&64)c.move(e,t,n,ce);else if(c===wl){r(s,t,n);for(let e=0;e<u.length;e++)ne(u[e],t,n,a);r(e.anchor,t,n)}else if(c===eu)y(e,t,n);else if(a!==2&&d&1&&l){if(a===0)l.persisted&&!s[to]?r(s,t,n):(l.beforeEnter(s),r(s,t,n),dl(()=>l.enter(s),o));else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{let e=s._isLeaving||!!s[to];s._isLeaving&&s[to](!0),l.persisted&&!e?u():a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}}else r(s,t,n)},z=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(lt(),lo(s,null,n,e,!0),ut()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!fo(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&xu(_,t,e),u&6)ie(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&aa(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,ce,r):l&&!l.hasOnce&&(a!==wl||d>0&&d&64)?oe(l,t,n,!1,!0):(a===wl&&d&384||!i&&u&16)&&oe(c,t,n),r&&B(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&dl(()=>{_&&xu(_,t,e),h&&aa(e,null,t,`unmounted`),v&&(e.el=null)},n)},B=e=>{let{type:t,el:n,anchor:r,transition:a}=e,o=t===wl;if(o&&!a){re(n,r);return}if(t===eu){b(e),a&&!a.persisted&&a.afterLeave&&a.afterLeave();return}let s=o?ao(e):e,c=()=>{o?d(n)&&re(n,r):i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(s&&s.shapeFlag&1&&a&&!a.persisted){let{leave:e,delayLeave:t}=a,n=s.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},re=(e,t)=>{let n;for(;e!==t;)n=f(e),i(e),e=n;i(t)},ie=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;bl(c),bl(l),r&&F(r),i.stop(),a?(a.flags|=8,z(o,e,t,n)):o&&(o.transition=e.vnode.transition,z(o,e,t,n)),s&&dl(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,dl(u,t)},oe=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)z(e[o],t,n,r,i)},V=e=>{if(e.shapeFlag&6)return V(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=f(e.anchor||e.el),n=t&&t[_a];return n?f(n):t},se=(e,t,n)=>{wi(()=>{e==null?t._vnode&&z(t._vnode,null,null,!0):h(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:wu())},ce={p:h,um:z,m:ne,r:B,mt:M,mc:w,pc:I,pbc:O,n:V,o:e},le,H;return t&&([le,H]=t(ce)),{render:se,hydrate:le,createApp:ic(se,le)}}function ml({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function hl({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function gl(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function _l(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=vu(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&_l(t,a)),a.type===Tl&&(a.patchFlag===-1&&(a=i[e]=vu(a)),a.el=t.el),a.type===eu&&(a=i[e]=vu(a),a.el=t.el,a.anchor=t.anchor),a.type===El&&!a.el&&(a.el=t.el)}}function vl(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function yl(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:yl(t)}function bl(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function xl(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return xl(t.subTree);let n=e.suspense;return n&&n.activeBranch?xl(n.activeBranch):null}var Sl=e=>e.__isSuspense,Cl=Symbol(`_deferredEnter`),wl=Symbol.for(`v-fgt`),Tl=Symbol.for(`v-txt`),El=Symbol.for(`v-cmt`),eu=Symbol.for(`v-stc`),tu=[],nu=null;function K(e=!1){tu.push(nu=e?null:[])}function ru(){tu.pop(),nu=tu[tu.length-1]||null}var iu=1;function au(e,t=!1){iu+=e,e<0&&nu&&t&&(nu.hasOnce=!0)}function ou(e){return e.dynamicChildren=iu>0?nu||ae:null,ru(),iu>0&&nu&&nu.push(e),e}function q(e,t,n,r,i,a){return ou(J(e,t,n,r,i,a,!0))}function su(e,t,n,r,i){return ou(fu(e,t,n,r,i,!0))}function cu(e){return e?e.__v_isVNode===!0:!1}function lu(e,t){return e.type===t.type&&e.key===t.key}var uu=({key:e})=>e??null,du=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||gr(e)||h(e)?{i:ea,r:e,k:t,f:!!n}:e);function J(e,t=null,n=null,r=0,i=null,a=e===wl?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&uu(t),ref:t&&du(t),scopeId:ta,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:ea};return s?(yu(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),iu>0&&!o&&nu&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&nu.push(c),c}var fu=function(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==is||(e=El),cu(e)){let r=mu(e,t,!0);if(n&&yu(r,n),iu>0&&!a&&nu){let t=r.shapeFlag&6?nu.indexOf(e):-1;t>-1?nu[t]=r:nu.push(r)}return r.patchFlag=-2,r}if(vd(e)&&(e=e.__vccOpts),t){t=pu(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=ie(e)),v(n)&&(dr(n)&&!d(n)&&(n=s({},n)),t.style=R(n))}let o=g(e)?1:Sl(e)?128:va(e)?64:v(e)?4:h(e)?2:0;return J(e,t,n,r,i,o,a,!0)};function pu(e){return e?dr(e)?s({},e):Sc(e)?s({},e[pd]||e):e:null}function mu(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?bu(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&uu(l),ref:t&&t.ref?n&&a?d(a)?a.concat(du(t)):[a,du(t)]:du(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==wl?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&mu(e.ssContent),ssFallback:e.ssFallback&&mu(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&io(u,c.clone(u)),u}function hu(e=` `,t=0){return fu(Tl,null,e,t)}function gu(e=``,t=!1){return t?(K(),su(El,null,e)):fu(El,null,e)}function _u(e){return e==null||typeof e==`boolean`?fu(El):d(e)?fu(wl,null,e.slice()):cu(e)?vu(e):fu(Tl,null,String(e))}function vu(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:mu(e)}function yu(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),yu(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!Sc(t)?t._ctx=ea:r===3&&ea&&(ea.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){yu(e,{default:t});return}t={default:t,_ctx:ea},n=32}else t=String(t),r&64?(n=16,t=[hu(t)]):n=8;e.children=t,e.shapeFlag|=n}function bu(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=ie([t.class,r.class]));else if(e===`style`)t.style=R([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function xu(e,t,n,r=null){oi(e,t,7,[n,r])}var Su=nc(),Cu=0;function wu(){return Cu}function Tu(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||Su,a={uid:Cu++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ge(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:tl(r,i),emitsOptions:uc(r,i),emit:null,emitted:null,propsDefaults:D,inheritAttrs:r.inheritAttrs,ctx:D,data:D,props:D,attrs:D,slots:D,refs:D,setupState:D,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=cc.bind(null,a),e.ce&&e.ce(a),a}var Eu=null,ed=()=>Eu||ea,td,nd;{let e=te(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};td=t(`__VUE_INSTANCE_SETTERS__`,e=>Eu=e),nd=t(`__VUE_SSR_SETTERS__`,e=>od=e)}var rd=e=>{let t=Eu;return td(e),e.scope.on(),()=>{e.scope.off(),td(t)}},id=()=>{Eu&&Eu.scope.off(),td(null)};function ad(e){return e.vnode.shapeFlag&4}var od=!1;function sd(e,t=!1,n=!1){t&&nd(t);let{props:r,children:i}=e.vnode,a=ad(e);Cc(e,r,a,t),ll(e,i,n||t);let o=a?cd(e,t):void 0;return t&&nd(!1),o}function cd(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,ms);let{setup:r}=n;if(r){lt();let n=e.setupContext=r.length>1?hd(e):null,i=rd(e),a=ai(r,e,0,[e.props,n]),o=y(a);if(ut(),i(),(o||e.sp)&&!fo(e)&&oo(e),o){if(a.then(id,id),t)return a.then(n=>{nd(!0);try{ld(e,n,t)}finally{nd(!1)}}).catch(t=>{si(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else ld(e,a,t)}else fd(e,t)}function ld(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=xr(t)),fd(e,n)}var ud,dd;function fd(e,t,n){let r=e.type;if(!e.render){if(!t&&ud&&!r.render){let t=r.template||xs(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r;r.render=ud(t,s(s({isCustomElement:n,delimiters:a},i),o))}}e.render=r.render||fn,dd&&dd(e)}{let t=rd(e);lt();try{_s(e)}finally{ut(),t()}}}var pd=Symbol(),md={get(e,t){return bt(e,`get`,``),t===pd?e:e[t]}};function hd(e){return{attrs:new Proxy(e.attrs,md),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function gd(e){return e.exposed?e.exposeProxy||=new Proxy(xr(pr(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in fs)return fs[n](e)},has(e,t){return t in e||t in fs}}):e.proxy}function _d(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}function vd(e){return h(e)&&`__vccOpts`in e}var yd=(e,t)=>Tr(e,t,od),bd=`3.5.48`,xd=void 0,Sd=typeof window<`u`&&window.trustedTypes;if(Sd)try{xd=Sd.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Cd=xd?e=>xd.createHTML(e):e=>e,wd=`http://www.w3.org/2000/svg`,Td=`http://www.w3.org/1998/Math/MathML`,Ed=typeof document<`u`?document:null,ef=Ed&&Ed.createElement(`template`),tf={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ed.createElementNS(wd,e):t===`mathml`?Ed.createElementNS(Td,e):n?Ed.createElement(e,{is:n}):Ed.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ed.createTextNode(e),createComment:e=>Ed.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ed.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{ef.innerHTML=Cd(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=ef.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},nf=Symbol(`_vtc`);function rf(e,t,n){let r=e[nf];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var af=Symbol(`_vod`),of=Symbol(`_vsh`),sf=Symbol(``),cf=/(?:^|;)\s*display\s*:/;function lf(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??df(r,t,``)}else for(let e in t)n[e]??df(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?df(r,i,``):hf(e,i,!g(t)&&t?t[i]:void 0,o)||df(r,i,o)}}else if(i){if(t!==n){let e=r[sf];e&&(n+=`;`+e),r.cssText=n,a=cf.test(n)}}else t&&e.removeAttribute(`style`);af in e&&(i&&t===n||(e[af]=a?r.display:``),e[of]&&(r.display=`none`))}var uf=/\s*!important$/;function df(e,t,n){if(d(n))n.forEach(n=>df(e,t,n));else if(n??=``,t.startsWith(`--`))uf.test(n)?e.setProperty(t,n.replace(uf,``),`important`):e.setProperty(t,n);else{let r=mf(e,t);uf.test(n)?e.setProperty(j(r),n.replace(uf,``),`important`):e[r]=n}}var ff=[`Webkit`,`Moz`,`ms`],pf={};function mf(e,t){let n=pf[t];if(n)return n;let r=k(t);if(r!==`filter`&&r in e)return pf[t]=r;r=M(r);for(let n=0;n<ff.length;n++){let i=ff[n]+r;if(i in e)return pf[t]=i}return t}function hf(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var gf=`http://www.w3.org/1999/xlink`;function _f(e,t,n,r,i,a=oe(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(gf,t.slice(6,t.length)):e.setAttributeNS(gf,t,n):n==null||a&&!V(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function vf(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Cd(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=V(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function yf(e,t,n,r){e.addEventListener(t,n,r)}function bf(e,t,n,r){e.removeEventListener(t,n,r)}var xf=Symbol(`_vei`);function Sf(e,t,n,r,i=null){let a=e[xf]||(e[xf]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=Tf(t);r?yf(e,n,a[t]=np(r,i),s):o&&(bf(e,n,o,s),a[t]=void 0)}}var Cf=/(Once|Passive|Capture)$/,wf=/^on:?(?:Once|Passive|Capture)$/;function Tf(e){let t,n;for(;(n=e.match(Cf))&&!wf.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):j(e.slice(2)),t]}var Ef=0,ep=Promise.resolve(),tp=()=>Ef||=(ep.then(()=>Ef=0),Date.now());function np(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&oi(e,t,5,a)}}else oi(r,t,5,[e])};return n.value=e,n.attached=tp(),n}var rp=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,ip=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?rf(e,r,c):t===`style`?lf(e,n,r):a(t)?o(t)||Sf(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):ap(e,t,r,c))?(vf(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||_f(e,t,r,c,s,t!==`value`)):e._isVueCE&&(op(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?vf(e,k(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),_f(e,t,r,c))};function ap(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&rp(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return rp(t)&&g(n)?!1:t in e}function op(e,t){let n=e._def.props;if(!n)return!1;let r=k(t);return Array.isArray(n)?n.some(e=>k(e)===r):Object.keys(n).some(e=>k(e)===r)}var sp=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>F(t,e):t};function cp(e){e.target.composing=!0}function lp(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var up=Symbol(`_assign`),dp=Symbol(`_initialValue`);function fp(e,t,n){return t&&(e=e.trim()),n&&(e=I(e)),e}var pp={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[dp]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[dp]=e.defaultValue.replace(/\r\n?/g,`
`))),e[up]=sp(i);let a=r||i.props&&i.props.type===`number`;yf(e,t?`change`:`input`,t=>{t.target.composing||e[up](fp(e.value,n,a))}),(n||a)&&yf(e,`change`,()=>{e.value=fp(e.value,n,a)}),t||(yf(e,`compositionstart`,cp),yf(e,`compositionend`,lp),yf(e,`change`,lp))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[dp];delete e[dp],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[up](fp(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[up]=sp(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?I(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},mp={deep:!0,created(e,t,n){e[up]=sp(n),yf(e,`change`,()=>{let t=e._modelValue,n=bp(e),r=e.checked,i=e[up];if(d(t)){let e=U(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(p(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(xp(e,r))})},mounted:hp,beforeUpdate(e,t,n){e[up]=sp(n),hp(e,t,n)}};function hp(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(d(t))i=U(t,r.props.value)>-1;else if(p(t))i=t.has(r.props.value);else{if(t===n)return;i=ue(t,xp(e,!0))}e.checked!==i&&(e.checked=i)}var gp={created(e,{value:t},n){e.checked=ue(t,n.props.value),e[up]=sp(n),yf(e,`change`,()=>{e[up](bp(e))})},beforeUpdate(e,{value:t,oldValue:n},r){e[up]=sp(r),t!==n&&(e.checked=ue(t,r.props.value))}},_p={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,yf(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?I(bp(e)):bp(e)),r=e.multiple,i=r?p(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?d(i)?t.slice():t:i];try{e[up](i)}finally{gi(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[up]=sp(r)},mounted(e,{value:t,modifiers:{number:n}}){yp(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[up]=sp(n)},updated(e,{value:t,modifiers:{number:n}}){let r=e._pendingValue;e._pendingValue=void 0,r&&r[0]===e.multiple&&vp(t,r[1],r[0])||yp(e,t,n)}};function vp(e,t,n){if(!n||d(e))return ue(e,t);if(p(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}function yp(e,t,n=!1){let r=e.multiple,i=d(t);if(!r||i||p(t)){for(let a=0,o=e.options.length;a<o;a++){let o=e.options[a],s=bp(o);if(r){if(i){let e=typeof s;o.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(s)):U(t,s)>-1}else o.selected=t.has(s)||n&&typeof s==`string`&&t.has(I(s))}else if(ue(bp(o),t)){e.selectedIndex!==a&&(e.selectedIndex=a);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function bp(e){return`_value`in e?e._value:e.value}function xp(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var Sp=[`ctrl`,`shift`,`alt`,`meta`],Cp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Sp.some(n=>e[`${n}Key`]&&!t.includes(n))},wp=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=Cp[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Tp=s({patchProp:ip},tf),Ep;function em(){return Ep||=fl(Tp)}var tm=((...e)=>{let t=em().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=rm(e);if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,nm(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function nm(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function rm(e){return g(e)?document.querySelector(e):e}var im=[[`Second NVMe`,`nvme`,null],[`SATA SSD`,`sata`,[[`Samsung 870 EVO 1 TB`,85,`2.5 in · SATA III`,4,1],[`Crucial MX500 2 TB`,139,`2.5 in · SATA III`,5,2],[`Kingston A400 480 GB`,35,`2.5 in · SATA III`,3,.48]]],[`Hard drive`,`hdd`,[[`Seagate BarraCuda 2 TB`,59,`ST2000DM008 · 3.5 in`,12,2],[`WD Blue 4 TB`,89,`WD40EZAX · 3.5 in`,12,4],[`Toshiba N300 8 TB`,189,`NAS · 3.5 in`,15,8]]],[`Case fans`,`fans`,[[`ARCTIC P12 PWM PST`,10,`120 mm · single`,3],[`Noctua NF-A12x25 PWM`,32,`120 mm · single`,3],[`Corsair iCUE AF120 RGB Elite`,89,`120 mm · triple kit`,12],[`Lian Li UNI FAN SL120 V2`,89,`120 mm · triple kit`,12]]],[`Fan hub`,`hub`,[[`ARCTIC Case Fan Hub`,12,`10 PWM ports · SATA power`,2],[`Corsair Commander Core XT`,59,`6 PWM + RGB · internal USB`,4]]],[`Lighting`,`strip`,[[`Phanteks Neon M1`,24,`1 m · 5 V addressable RGB`,9],[`Corsair iCUE Lighting Node PRO`,55,`4 RGB strips · USB controller`,12]]],[`Thermal paste`,`paste`,[[`ARCTIC MX-6`,8,`4 g syringe`],[`Noctua NT-H2`,13,`3.5 g syringe`],[`Thermal Grizzly Kryonaut`,10,`1 g syringe`]]],[`GPU support`,`support`,[[`DeepCool GH-01`,16,`Adjustable support bracket`],[`Cooler Master ELV8`,27,`ARGB · horizontal bracket`,3]]],[`Wi-Fi`,`wifi`,[[`TP-Link Archer TX3000E`,46,`PCIe x1 · Wi-Fi 6 + Bluetooth`,6],[`ASUS PCE-AXE58BT`,69,`PCIe x1 · Wi-Fi 6E + Bluetooth`,7]]],[`Ethernet`,`nic`,[[`TP-Link TX201`,26,`PCIe x1 · 2.5 GbE`,5],[`ASUS XG-C100C`,99,`PCIe x4 · 10 GbE`,12]]],[`Sound card`,`audio`,[[`Creative Sound Blaster Z SE`,99,`PCIe x1 · 5.1 channels`,7],[`ASUS Xonar SE`,45,`PCIe x1 · 5.1 channels`,5]]],[`Capture card`,`capture`,[[`Elgato 4K60 Pro MK.2`,219,`PCIe x4 · HDMI capture`,12],[`AVerMedia Live Gamer 4K GC573`,199,`PCIe x4 · HDMI capture`,12],[`Elgato HD60 X`,149,`External USB · HDMI capture`,5]]],[`USB expansion`,`usb`,[[`StarTech PEXUSB3S4V`,48,`PCIe x1 · 4 USB-A`,8],[`Inateck KT4001`,24,`PCIe x1 · 4 USB-A`,8]]],[`External drive`,`portable`,[[`Samsung T7 Shield 1 TB`,99,`USB-C · rugged SSD`],[`SanDisk Extreme Portable 2 TB`,169,`USB-C · portable SSD`]]],[`Optical drive`,`optical`,[[`ASUS ZenDrive U9M`,39,`External USB DVD writer`],[`LG GP65NB60`,29,`External USB DVD writer`]]],[`Display`,`screen`,[[`AOC 24G2`,149,`24 class · 1080p · 144 Hz`],[`LG UltraGear 27GP850-B`,299,`27 in · 1440p · 165 Hz`],[`Dell UltraSharp U2723QE`,469,`27 in · 4K · 60 Hz`],[`Alienware AW3423DWF`,749,`34 in · 3440 × 1440 · 165 Hz OLED`]]],[`Keyboard`,`keys`,[[`Keychron K2 V2`,79,`75% · mechanical`],[`Logitech G Pro X TKL`,149,`Tenkeyless · wireless`],[`Razer Huntsman Mini`,89,`60% · optical`],[`Logitech MX Keys S`,109,`Full size · wireless`]]],[`Mouse`,`mouse`,[[`Logitech G305`,39,`Wireless · 6 buttons`],[`Logitech G502 HERO`,49,`Wired · adjustable weights`],[`Razer DeathAdder V3 Pro`,119,`Wireless · ergonomic`]]],[`Headset`,`headset`,[[`HyperX Cloud III`,89,`Wired · detachable microphone`],[`Logitech G733`,119,`Wireless · RGB`],[`SteelSeries Arctis Nova 7`,149,`Wireless · Bluetooth`]]],[`Speakers`,`speakers`,[[`Creative Pebble V3`,39,`2.0 · USB-C`],[`Edifier R1280T`,119,`2.0 · powered bookshelf`]]],[`Microphone`,`mic`,[[`HyperX QuadCast`,99,`USB · condenser`],[`Shure MV7`,229,`USB / XLR · dynamic`],[`Blue Yeti`,109,`USB · condenser`]]],[`Webcam`,`camera`,[[`Logitech C920s`,59,`1080p · privacy shutter`],[`Insta360 Link`,219,`4K · gimbal`],[`Razer Kiyo`,69,`1080p · ring light`]]],[`Controller`,`pad`,[[`Xbox Wireless Controller`,59,`Bluetooth · asymmetric sticks`],[`Sony DualSense`,69,`USB-C · symmetrical sticks`]]],[`Power backup`,`ups`,[[`APC Back-UPS BX950MI`,119,`950 VA · 520 W · 230 V`],[`APC Back-UPS BX1600MI`,219,`1600 VA · 900 W · 230 V`]]],[`Desk mat`,`mat`,[[`SteelSeries QcK Large`,19,`450 × 400 mm`],[`Razer Gigantus V2 XXL`,39,`940 × 410 mm`]]]],am=[`Core parts`,`Drives`,`Cooling & lighting`,`Expansion`,`Desk setup`],om=e=>e<8?0:e<11?1:e<16?2:e<21?3:4,sm=im.map(([e])=>e),cm=[[`CPU`,`Processor (CPU)`,`The central processing unit runs instructions. Every time you open an app or move a character in a game, the CPU works out what happens next.`,[[`Cores`,`Each core can work on a separate task.`],[`Clock speed`,`Measured in GHz, this tells you how many cycles a core runs each second.`],[`Socket`,`The CPU must fit the socket on your motherboard.`]]],[`Motherboard`,`Motherboard`,`The motherboard is the main circuit board. It connects the processor, memory, storage and graphics card so they can exchange data.`,[[`Chipset`,`Determines which processor families and features the board supports.`],[`Form factor`,`ATX boards need more room than Micro-ATX boards.`],[`Memory slots`,`Each board takes a specific memory generation, such as DDR5.`]]],[`RAM`,`Memory (RAM)`,`Random access memory holds the data your CPU needs right now. Open apps share this space. When the power goes off, its contents disappear.`,[[`Capacity`,`More gigabytes let you keep more apps open at once.`],[`Generation`,`DDR4 and DDR5 use different electrical connections and notches.`],[`Channels`,`Two matching sticks in the recommended slots can transfer data in parallel.`]]],[`GPU`,`Graphics card (GPU)`,`The graphics processing unit calculates many pixels at once. It turns scenes into images for your monitor and accelerates work like video editing.`,[[`Video memory`,`VRAM holds textures and other data the GPU uses.`],[`Card length`,`Measure space between the rear slots and the front fans.`],[`Power`,`Check the recommended system wattage and required power cables.`]]],[`SSD`,`Storage (SSD)`,`A solid-state drive stores your operating system, apps and files. Unlike RAM, it keeps data even when you shut down.`,[[`Capacity`,`A 2 TB drive stores about twice as much as a 1 TB drive.`],[`M.2 size`,`An M.2 2280 drive measures 22 mm by 80 mm.`],[`NVMe`,`This protocol lets an SSD communicate over PCI Express lanes.`]]],[`PSU`,`Power supply (PSU)`,`The power supply converts electricity from the wall into the low-voltage power your PC components use.`,[[`Wattage`,`The rated output tells you how much power the supply can deliver.`],[`Connectors`,`Check the plugs needed by your board, CPU and graphics card.`],[`Efficiency`,`Higher efficiency means less energy is wasted as heat.`]]],[`Case`,`PC case`,`The case holds the parts in place and guides air through the system. Its size limits which boards, coolers and graphics cards fit.`,[[`Board support`,`The case needs mounting holes for your board size.`],[`Clearance`,`Front fans and radiators can reduce space for a long GPU.`],[`Airflow`,`Intake fans bring in cool air. Exhaust fans push hot air out.`]]],[`Cooler`,`CPU cooler`,`Heat moves from the CPU into a metal base, along heat pipes and out through a stack of fins. A fan moves air over those fins to carry the heat away.`,[[`Mount`,`The mounting kit must support the CPU socket.`],[`Height`,`The side panel must close over the top of the cooler.`],[`Heat load`,`A bigger heatsink can dissipate more heat at lower fan speeds.`]]]],lm=(e,t,n,r,i)=>({name:e,price:t,cores:n,threads:r,watts:i,socket:e.startsWith(`AMD`)?`AM5`:`LGA1700`}),um=(e,t,n,r,i,a)=>({name:`MSI `+e,price:t,socket:n,ddr:r,size:i,slots:a}),dm=(e,t,n,r,i,a)=>({name:e,price:t,gb:n,ddr:r,speed:i,cl:a}),fm=(e,t,n,r,i,a,o)=>({name:`ASUS `+e,price:t,vram:n,length:r,watts:i,recommended:a,plug:o}),pm=(e,t,n)=>({name:e,price:t,tb:n}),mm=(e,t,n)=>({name:`Corsair `+e,price:t,capacity:n}),hm=(e,t,n,r,i)=>({name:e,price:t,size:n,gpuMax:r,coolerMax:i}),gm=(e,t,n)=>({name:`Noctua `+e,price:t,height:n}),_m=[[lm(`AMD Ryzen 5 7600`,179,6,12,88),lm(`Intel Core i5-13400`,169,10,16,154),lm(`AMD Ryzen 7 7700`,269,8,16,88),lm(`AMD Ryzen 5 7600X`,199,6,12,142),lm(`AMD Ryzen 7 7800X3D`,379,8,16,162),lm(`AMD Ryzen 9 7900`,349,12,24,88),lm(`Intel Core i5-12400F`,109,6,12,117),lm(`Intel Core i5-13600K`,239,14,20,181),lm(`Intel Core i7-13700K`,319,16,24,253)],[um(`PRO B650M-A WIFI`,149,`AM5`,5,`mATX`,2),um(`PRO B760-P WIFI DDR4`,139,`LGA1700`,4,`ATX`,2),um(`MAG B650 TOMAHAWK WIFI`,199,`AM5`,5,`ATX`,3),um(`PRO B760M-A WIFI DDR4`,129,`LGA1700`,4,`mATX`,2),um(`MAG B760 TOMAHAWK WIFI`,179,`LGA1700`,5,`ATX`,3)],[dm(`Corsair Vengeance 32 GB`,99,32,5,6e3,30),dm(`Corsair Vengeance LPX 16 GB`,39,16,4,3200,16),dm(`Kingston Fury Beast 16 GB`,59,16,5,5200,40),dm(`G.Skill Flare X5 64 GB`,199,64,5,6e3,30),dm(`Kingston Fury Beast 32 GB`,69,32,4,3200,16),dm(`G.Skill Ripjaws V 64 GB`,119,64,4,3200,16)],[fm(`Dual RTX 4060`,299,8,227.2,115,550,8),fm(`TUF RTX 4080 SUPER OC`,1099,16,348.2,320,850,16),fm(`Dual RTX 4070 SUPER EVO OC`,619,12,227.2,220,750,16),fm(`Dual RTX 5060 OC Advanced`,329,8,228,145,550,8),fm(`Dual RTX 3060 V2 OC`,259,12,200,170,650,8)],[pm(`Samsung 980 PRO 1 TB`,89,1),pm(`WD Black SN850X 2 TB`,149,2),pm(`Samsung 990 PRO 2 TB`,169,2),pm(`Crucial T500 1 TB`,79,1),pm(`WD Black SN850X 4 TB`,299,4),pm(`Kingston NV2 500 GB`,39,.5)],[mm(`RM650`,89,650),mm(`RM850e`,129,850),mm(`RM750e`,109,750),mm(`RM1000e`,169,1e3)],[hm(`Corsair 4000D Airflow`,99,`ATX`,360,170),hm(`Fractal Meshify C Mini`,89,`mATX`,315,172),hm(`Fractal Pop Air`,89,`ATX`,405,170),hm(`Cooler Master Q300L`,49,`mATX`,360,159)],[gm(`NH-U12S redux`,55,158),gm(`NH-D15S`,99,160),gm(`NH-U9S`,65,125)]];_m[0].push(...[[`5600`,109,6,12,88],[`5700X`,149,8,16,88],[`5800X3D`,279,8,16,142]].map(([e,...t],n)=>({...lm(`AMD Ryzen `+(n?7:5)+` `+e,...t),socket:`AM4`,noVideo:!0})),lm(`AMD Ryzen 5 8600G`,169,6,12,88),lm(`AMD Ryzen 7 8700G`,249,8,16,88),lm(`AMD Ryzen 7 9700X`,299,8,16,88),lm(`AMD Ryzen 7 9800X3D`,479,8,16,162),lm(`AMD Ryzen 9 9950X`,549,16,32,230),lm(`Intel Core i5-14400F`,169,10,16,148),lm(`Intel Core i7-14700K`,359,20,28,253),lm(`Intel Core i9-14900K`,449,24,32,253)),_m[1].push(...[[`ASUS TUF GAMING B550-PLUS WIFI II`,139,`AM4`,4,`ATX`,2],[`Gigabyte B550M DS3H rev 1.5`,89,`AM4`,4,`mATX`,2],[`ASRock B650M Pro RS WiFi`,139,`AM5`,5,`mATX`,3],[`Gigabyte B650 EAGLE AX`,159,`AM5`,5,`ATX`,3],[`ASUS PRIME B760-PLUS`,139,`LGA1700`,5,`ATX`,3]].map(([e,...t])=>({...um(e,...t),name:e}))),_m[2].push(dm(`Corsair Vengeance RGB 64 GB`,209,64,5,6e3,30),dm(`G.Skill Trident Z5 RGB 32 GB`,129,32,5,6400,32),dm(`Corsair Vengeance RGB Pro 32 GB`,79,32,4,3600,18)),_m[3].push(...[[`Sapphire PULSE Radeon RX 7600`,249,8,240,185,550,8],[`Sapphire PULSE Radeon RX 7800 XT`,489,16,280,266,700,`2 × 8`],[`Sapphire PULSE Radeon RX 9070 XT`,659,16,320,304,750,`2 × 8`],[`ASRock Intel Arc B570 Challenger OC`,219,10,249,150,600,8],[`ASRock Intel Arc B580 Challenger OC`,279,12,249,190,650,8],[`NVIDIA GeForce RTX 5070 FE`,549,12,242,250,650,16],[`NVIDIA GeForce RTX 5080 FE`,999,16,304,360,850,16],[`NVIDIA GeForce RTX 5090 FE`,1999,32,304,575,1e3,16]].map(([e,...t])=>({...fm(e,...t),name:e})),{name:`Integrated graphics`,integrated:!0,price:0,watts:0}),_m[4].push(pm(`Samsung 990 PRO 4 TB`,319,4),pm(`Lexar NM790 2 TB`,129,2),pm(`Kingston KC3000 1 TB`,89,1)),_m[5].push({name:`Seasonic Focus GX-750`,price:115,capacity:750},{name:`be quiet! Pure Power 12 M 850W`,price:139,capacity:850},{name:`MSI MAG A650GL`,price:79,capacity:650}),_m[6].push(hm(`Fractal North TG`,139,`ATX`,355,170),hm(`Fractal Pop Mini Air`,99,`mATX`,365,170)),_m[7].push({name:`ARCTIC Liquid Freezer III 240`,price:89,rad:38},{name:`NZXT Kraken 240`,price:139,rad:27},{name:`Thermalright Peerless Assassin 120 SE`,height:155,price:39});var vm=[e=>`${e.socket} · ${e.cores} cores / ${e.threads} threads · ${e.watts} W allowance`,e=>`${e.socket} · DDR${e.ddr} · ${e.size} · ${e.slots} M.2`,e=>`DDR${e.ddr}-${e.speed} · CL${e.cl} · 2 × ${e.gb/2} GB`,e=>e.integrated?`Uses the CPU graphics engine and shared RAM`:`${e.vram} GB · ${e.length} mm · ${e.watts} W · ${e.plug}-pin · ${e.recommended} W PSU`,e=>`M.2 2280 · PCIe 4.0 NVMe`,e=>`${e.capacity} W · ATX · 80 PLUS Gold`,e=>`${e.size} · GPU ≤ ${e.gpuMax} mm · cooler ≤ ${e.coolerMax} mm`,e=>e.rad?`240 mm liquid · ${e.rad} mm radiator`:`${e.height} mm · air · AM4 / AM5 / LGA1700`];(function(e,t){for(let[,n,r]of im)e.push(r?r.map(([e,t,r,i=0,a=0],o)=>({name:e,price:t,detail:r,watts:i,tb:a,kind:n,variant:o})):e[4].map(e=>({...e,kind:n,watts:7,detail:`M.2 2280 · PCIe 4.0 NVMe`}))),t.push(e=>e.detail)})(_m,vm);var ym=_m.map((e,t)=>t<8?0:null),bm=e=>_m.map((t,n)=>t[e[n]]);function xm(e,t={}){let n=bm(e),[r,i,a,o,s,c,l,u]=n,d=[],f=(e,t,n,r=!1)=>d.push({a:e,b:t,message:n,advisory:r}),p=n.reduce((e,n)=>e+(n?t[n.name]??n.price:0),0),m=n.slice(8).reduce((e,t)=>e+(t?.watts||0),0)+(u?.rad?10:0),h=r&&o?r.watts+o.watts+75+m:null,g=n.reduce((e,t)=>e+(t?.tb||0),0),_=u?.rad&&l?.name.includes(`Q300L`)?u.rad+25:0,v=i?i.slots-Number(!!s)-Number(!!n[8]):null;o?.integrated&&(r?.noVideo||r?.name.endsWith(`F`))&&f(0,3,`This CPU has no integrated graphics. Add a graphics card or change CPU.`);let y=n.map((e,t)=>e?.detail?.startsWith(`PCIe`)?t:null).filter(e=>e!==null);if(i&&y.length>(i.size===`mATX`?1:2))for(let e of y)f(1,e,`Multiple PCIe cards may overlap. Check available lanes and slot spacing.`,!0);u?.rad&&l?.name.includes(`Mini`)&&a?.name.includes(`RGB`)&&f(7,2,`Check tall RGB memory against the top radiator before buying.`,!0),l?.name.includes(`Q300L`)&&n[11]?.detail.includes(`triple`)&&f(6,11,`Only two front fan positions. Split the kit across mounting locations.`,!0);let b=h&&c?c.capacity-h:null,x=o&&!o.integrated&&l?Math.round((l.gpuMax-_-o.length)*10)/10:null,S=u?.height&&l?l.coolerMax-u.height:null;return r&&i&&r.socket!==i.socket&&f(0,1,`The CPU needs ${r.socket}. Choose a ${r.socket} board or a ${i.socket} processor.`),i&&a&&i.ddr!==a.ddr&&f(1,2,`Choose DDR${i.ddr} memory for this board. DDR${a.ddr} will not fit.`),i?.size===`ATX`&&l?.size===`mATX`&&f(1,6,`Choose a Micro-ATX board or a larger ATX case.`),x<0&&f(3,6,`The GPU is ${-x} mm too long. Choose a case with at least ${o.length+_} mm of clearance.`),S<0&&f(7,6,`The cooler is ${-S} mm too tall. Choose a lower cooler or a wider case.`),c&&o&&c.capacity<o.recommended&&f(3,5,`${o.name.split(` `)[0]} recommends ${o.recommended} W for this GPU. The selected PSU supplies ${c.capacity} W.`),b<0&&f(0,5,`Estimated load exceeds supply by ${-b} W. Increase PSU capacity.`),{cost:p,prices:t,load:h,spare:b,clearance:x,height:S,parts:n,errors:d,storage:g,optionalWatts:m,freeSlots:v,count:n.slice(0,8).filter(Boolean).length}}var Sm={PHP:68.56,USD:1.0695,EUR:1,JPY:173.21,GBP:.83718,AUD:1.6412,CAD:1.5362,SGD:1.3894,HKD:8.3825,CNY:7.1433,INR:99.3505,MYR:4.4481,THB:36.267,IDR:19709.66,KRW:1427.52,NZD:1.9855,CZK:24.493,DKK:7.4748,HUF:365.58,PLN:4.4243,RON:5.3489,SEK:11.238,CHF:.9249,ISK:135.8,NOK:10.664,TRY:55.1905,BRL:6.0418,ILS:3.5323,MXN:21.322,ZAR:18.9841};function Cm(e){let t=Sm[e]/Sm.USD,n=new Intl.NumberFormat(`en-PH`,{style:`currency`,currency:e,minimumFractionDigits:0}),r=n.resolvedOptions().maximumFractionDigits,i=e=>Number((e*t).toFixed(r));return{local:i,usd:e=>e/t,money:e=>n.format(i(e)),rate:t,decimals:r}}function wm(e){return ym.map((t,n)=>n===7&&e.length===7?0:Number.isInteger(e[n])&&_m[n][e[n]]?e[n]:null)}var Y=ir(function(){let e={parts:ym.slice(),currency:`PHP`,prices:{},budget:1200,saved:null};try{let t=JSON.parse(localStorage.getItem(`pcLab`));if(!Array.isArray(t?.parts))return e;let n=t.saved;return{parts:wm(t.parts),prices:t.prices??{},budget:t.budget??e.budget,currency:Object.hasOwn(Sm,t.currency)?t.currency:e.currency,saved:Array.isArray(n?.parts)?{parts:wm(n.parts),prices:n.prices??{}}:null}}catch{return e}}()),Tm=yd(()=>xm(Y.parts,Y.prices)),Em=yd(()=>Cm(Y.currency)),eh=e=>Em.value.money(e),th=e=>Y.prices[e.name]??e.price,nh=_r(null);function rh(){return fa(Y,()=>{try{localStorage.setItem(`pcLab`,JSON.stringify(Y))}catch{}},{immediate:!0})}var ih=()=>({parts:Y.parts.slice(),prices:{...Y.prices}});function ah(){Y.saved=ih()}function oh(e,t=Y.prices){nh.value=ih(),Y.parts=e.slice(),Y.prices={...t}}function sh(e,t){let n=Y.parts.slice();n[e]=t,oh(n)}function ch(){nh.value&&=(Object.assign(Y,nh.value),null)}var lh=e=>String(e+1).padStart(2,`0`),uh=[`Processor`,`Motherboard`,`Memory`,`Graphics card`,`Storage`,`Power supply`,`Case`,`CPU cooler`];uh.push(...sm);var dh=[`Central processing unit`,`Main circuit board`,`Random access memory`,`Graphics processing unit`,`Solid-state drive`,`Power supply unit`,`Computer chassis`,`Air cooling`],fh=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],ph=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],mh=[[`path`,{d:`m9 18 6-6-6-6`}]],hh=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],gh=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],_h=[[`path`,{d:`M5 12h14`}]],vh=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],yh=[[`path`,{d:`m15.194 13.707 3.814 1.86-1.86 3.814`}],[`path`,{d:`M16.472 7.528A5 10 0 1 0 13 21.798`}],[`path`,{d:`M21.798 11A10 5 0 1 0 19 15.57`}]],bh=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],xh=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Sh={viewBox:`0 0 24 24`,width:`19`,height:`19`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"aria-hidden":`true`},Ch={__name:`Icon`,props:{name:String},setup(e){let t={ArrowRight:fh,Plus:vh,Minus:_h,RotateCcw:bh,Maximize:hh,Minimize:gh,Rotate3d:yh,X:xh,ArrowUpRight:ph,ChevronRight:mh};return(n,r)=>(K(),q(`svg`,Sh,[(K(!0),q(wl,null,cs(t[e.name],([e,t],n)=>(K(),su(as(e),bu({key:n},{ref_for:!0},t),null,16))),128))]))}},wh={class:`row`},Th={id:`modalTitle`},Eh={__name:`Modal`,props:{title:String},emits:[`close`],setup(e,{emit:t}){let n=e,r=t,i=_r();xo(()=>i.value.showModal()),wo(()=>i.value.close()),fa(()=>n.title,()=>i.value.scrollTop=0);function a(e){let t=i.value.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&r(`close`)}return(t,n)=>(K(),su(Ta,{to:`body`},[J(`dialog`,{ref_key:`dialog`,ref:i,"aria-labelledby":`modalTitle`,onCancel:n[1]||=wp(e=>r(`close`),[`prevent`]),onClick:wp(a,[`self`])},[J(`div`,wh,[J(`h2`,Th,W(e.title),1),J(`button`,{id:`close`,"aria-label":`Close`,onClick:n[0]||=e=>r(`close`)},[fu(Ch,{name:`X`})])]),ls(t.$slots,`default`)],544)]))}},eg=1e3,tg=1001,ng=1002,rg=1003,ig=1004,ag=1005,og=1006,sg=1007,cg=1008,lg=1009,ug=1010,dg=1011,fg=1012,pg=1013,mg=1014,hg=1015,gg=1016,_g=1017,vg=1018,yg=1020,bg=35902,xg=35899,Sg=1021,Cg=1022,wg=1023,Tg=1026,Eg=1027,e_=1028,t_=1029,n_=1030,r_=1031,i_=1033,a_=33776,o_=33777,s_=33778,c_=33779,l_=35840,u_=35841,d_=35842,f_=35843,p_=36196,m_=37492,h_=37496,g_=37808,__=37809,v_=37810,y_=37811,b_=37812,x_=37813,S_=37814,C_=37815,w_=37816,T_=37817,E_=37818,e1=37819,t1=37820,n1=37821,r1=36492,i1=36494,a1=36495,o1=36283,s1=36284,c1=36285,l1=36286,u1=2300,d1=2301,f1=2302,p1=2400,m1=2401,h1=2402,g1=3200,_1=3201,v1=`srgb`,y1=`srgb-linear`,b1=`linear`,x1=`srgb`,S1=7680,C1=35044,w1=2e3,T1=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},E1=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),e0=1234567,t0=Math.PI/180,n0=180/Math.PI;function r0(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(E1[e&255]+E1[e>>8&255]+E1[e>>16&255]+E1[e>>24&255]+`-`+E1[t&255]+E1[t>>8&255]+`-`+E1[t>>16&15|64]+E1[t>>24&255]+`-`+E1[n&63|128]+E1[n>>8&255]+`-`+E1[n>>16&255]+E1[n>>24&255]+E1[r&255]+E1[r>>8&255]+E1[r>>16&255]+E1[r>>24&255]).toLowerCase()}function i0(e,t,n){return Math.max(t,Math.min(n,e))}function a0(e,t){return(e%t+t)%t}function o0(e,t,n){return(1-n)*e+n*t}function s0(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function c0(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var l0={DEG2RAD:t0,RAD2DEG:n0,generateUUID:r0,clamp:i0,euclideanModulo:a0,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:o0,damp:function(e,t,n,r){return o0(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(a0(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(e0=e);let t=e0+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*t0},radToDeg:function(e){return e*n0},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:c0,denormalize:s0},X=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=i0(this.x,e.x,t.x),this.y=i0(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=i0(this.x,e,t),this.y=i0(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(i0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(i0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},u0=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(i0(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(f0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(f0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=i0(this.x,e.x,t.x),this.y=i0(this.y,e.y,t.y),this.z=i0(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=i0(this.x,e,t),this.y=i0(this.y,e,t),this.z=i0(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(i0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return d0.copy(this).projectOnVector(e),this.sub(d0)}reflect(e){return this.sub(d0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(i0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},d0=new Z,f0=new u0,p0=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(m0.makeScale(e,t)),this}rotate(e){return this.premultiply(m0.makeRotation(-e)),this}translate(e,t){return this.premultiply(m0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},m0=new p0;function h0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function g0(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function _0(){let e=g0(`canvas`);return e.style.display=`block`,e}var v0={};function y0(e){e in v0||(v0[e]=!0,console.warn(e))}function b0(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var x0=new p0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S0=new p0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),C0=function(){let e={enabled:!0,workingColorSpace:y1,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=w0(e.r),e.g=w0(e.g),e.b=w0(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=T0(e.r),e.g=T0(e.g),e.b=T0(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?b1:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return y0(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return y0(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[y1]:{primaries:t,whitePoint:r,transfer:b1,toXYZ:x0,fromXYZ:S0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:v1},outputColorSpaceConfig:{drawingBufferColorSpace:v1}},[v1]:{primaries:t,whitePoint:r,transfer:x1,toXYZ:x0,fromXYZ:S0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:v1}}}),e}();function w0(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function T0(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var E0,ev=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{E0===void 0&&(E0=g0(`canvas`)),E0.width=e.width,E0.height=e.height;let t=E0.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=E0}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=g0(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=w0(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(w0(t[e]/255)*255):t[e]=w0(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tv=0,nv=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=r0(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rv(r[t].image)):e.push(rv(r[t]))}else e=rv(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rv(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ev.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var iv=0,av=new Z,ov=class e extends T1{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=tg,i=tg,a=og,o=cg,s=wg,c=lg,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=r0(),this.name=``,this.source=new nv(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new p0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(av).x}get height(){return this.source.getSize(av).y}get depth(){return this.source.getSize(av).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eg:e.x-=Math.floor(e.x);break;case tg:e.x=e.x<0?0:1;break;case ng:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case eg:e.y-=Math.floor(e.y);break;case tg:e.y=e.y<0?0:1;break;case ng:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ov.DEFAULT_IMAGE=null,ov.DEFAULT_MAPPING=300,ov.DEFAULT_ANISOTROPY=1;var sv=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=i0(this.x,e.x,t.x),this.y=i0(this.y,e.y,t.y),this.z=i0(this.z,e.z,t.z),this.w=i0(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=i0(this.x,e,t),this.y=i0(this.y,e,t),this.z=i0(this.z,e,t),this.w=i0(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(i0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cv=class extends T1{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:og,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sv(0,0,e,t),this.scissorTest=!1,this.viewport=new sv(0,0,e,t);let r=new ov({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:og,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nv(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},lv=class extends cv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uv=class extends ov{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rg,this.minFilter=rg,this.wrapR=tg,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dv=class extends ov{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rg,this.minFilter=rg,this.wrapR=tg,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fv=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mv.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mv.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mv.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mv):mv.fromBufferAttribute(r,t),mv.applyMatrix4(e.matrixWorld),this.expandByPoint(mv);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hv.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hv.copy(e.boundingBox)),hv.applyMatrix4(e.matrixWorld),this.union(hv)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mv),mv.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sv),Cv.subVectors(this.max,Sv),gv.subVectors(e.a,Sv),_v.subVectors(e.b,Sv),vv.subVectors(e.c,Sv),yv.subVectors(_v,gv),bv.subVectors(vv,_v),xv.subVectors(gv,vv);let t=[0,-yv.z,yv.y,0,-bv.z,bv.y,0,-xv.z,xv.y,yv.z,0,-yv.x,bv.z,0,-bv.x,xv.z,0,-xv.x,-yv.y,yv.x,0,-bv.y,bv.x,0,-xv.y,xv.x,0];return!Ev(t,gv,_v,vv,Cv)||(t=[1,0,0,0,1,0,0,0,1],!Ev(t,gv,_v,vv,Cv))?!1:(wv.crossVectors(yv,bv),t=[wv.x,wv.y,wv.z],Ev(t,gv,_v,vv,Cv))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mv).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mv).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pv[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pv[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pv[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pv[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pv[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pv[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pv[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pv[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pv)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pv=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],mv=new Z,hv=new fv,gv=new Z,_v=new Z,vv=new Z,yv=new Z,bv=new Z,xv=new Z,Sv=new Z,Cv=new Z,wv=new Z,Tv=new Z;function Ev(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tv.fromArray(e,a);let o=i.x*Math.abs(Tv.x)+i.y*Math.abs(Tv.y)+i.z*Math.abs(Tv.z),s=t.dot(Tv),c=n.dot(Tv),l=r.dot(Tv);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ey=new fv,ty=new Z,ny=new Z,ry=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ey.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ty.subVectors(e,this.center);let t=ty.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ty,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ny.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ty.copy(e.center).add(ny)),this.expandByPoint(ty.copy(e.center).sub(ny)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},iy=new Z,ay=new Z,oy=new Z,sy=new Z,cy=new Z,ly=new Z,uy=new Z,dy=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,iy)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=iy.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(iy.copy(this.origin).addScaledVector(this.direction,t),iy.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ay.copy(e).add(t).multiplyScalar(.5),oy.copy(t).sub(e).normalize(),sy.copy(this.origin).sub(ay);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oy),o=sy.dot(this.direction),s=-sy.dot(oy),c=sy.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ay).addScaledVector(oy,d),f}intersectSphere(e,t){iy.subVectors(e.center,this.origin);let n=iy.dot(this.direction),r=iy.dot(iy)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,iy)!==null}intersectTriangle(e,t,n,r,i){cy.subVectors(t,e),ly.subVectors(n,e),uy.crossVectors(cy,ly);let a=this.direction.dot(uy),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;sy.subVectors(this.origin,e);let s=o*this.direction.dot(ly.crossVectors(sy,ly));if(s<0)return null;let c=o*this.direction.dot(cy.cross(sy));if(c<0||s+c>a)return null;let l=-o*sy.dot(uy);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fy=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/py.setFromMatrixColumn(e,0).length(),i=1/py.setFromMatrixColumn(e,1).length(),a=1/py.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hy,e,gy)}lookAt(e,t,n){let r=this.elements;return yy.subVectors(e,t),yy.lengthSq()===0&&(yy.z=1),yy.normalize(),_y.crossVectors(n,yy),_y.lengthSq()===0&&(Math.abs(n.z)===1?yy.x+=1e-4:yy.z+=1e-4,yy.normalize(),_y.crossVectors(n,yy)),_y.normalize(),vy.crossVectors(yy,_y),r[0]=_y.x,r[4]=vy.x,r[8]=yy.x,r[1]=_y.y,r[5]=vy.y,r[9]=yy.y,r[2]=_y.z,r[6]=vy.z,r[10]=yy.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=py.set(r[0],r[1],r[2]).length(),a=py.set(r[4],r[5],r[6]).length(),o=py.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],my.copy(this);let s=1/i,c=1/a,l=1/o;return my.elements[0]*=s,my.elements[1]*=s,my.elements[2]*=s,my.elements[4]*=c,my.elements[5]*=c,my.elements[6]*=c,my.elements[8]*=l,my.elements[9]*=l,my.elements[10]*=l,t.setFromRotationMatrix(my),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=w1,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=w1,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},py=new Z,my=new fy,hy=new Z(0,0,0),gy=new Z(1,1,1),_y=new Z,vy=new Z,yy=new Z,by=new fy,xy=new u0,Sy=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(i0(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-i0(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(i0(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-i0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(i0(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-i0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return by.makeRotationFromQuaternion(e),this.setFromRotationMatrix(by,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xy.setFromEuler(this),this.setFromQuaternion(xy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sy.DEFAULT_ORDER=`XYZ`;var Cy=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wy=0,Ty=new Z,Ey=new u0,e2=new fy,t2=new Z,n2=new Z,r2=new Z,i2=new u0,a2=new Z(1,0,0),o2=new Z(0,1,0),s2=new Z(0,0,1),c2={type:`added`},l2={type:`removed`},u2={type:`childadded`,child:null},d2={type:`childremoved`,child:null},f2=class e extends T1{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=r0(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new Sy,r=new u0,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fy},normalMatrix:{value:new p0}}),this.matrix=new fy,this.matrixWorld=new fy,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ey.setFromAxisAngle(e,t),this.quaternion.multiply(Ey),this}rotateOnWorldAxis(e,t){return Ey.setFromAxisAngle(e,t),this.quaternion.premultiply(Ey),this}rotateX(e){return this.rotateOnAxis(a2,e)}rotateY(e){return this.rotateOnAxis(o2,e)}rotateZ(e){return this.rotateOnAxis(s2,e)}translateOnAxis(e,t){return Ty.copy(e).applyQuaternion(this.quaternion),this.position.add(Ty.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(a2,e)}translateY(e){return this.translateOnAxis(o2,e)}translateZ(e){return this.translateOnAxis(s2,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(e2.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?t2.copy(e):t2.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),n2.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?e2.lookAt(n2,t2,this.up):e2.lookAt(t2,n2,this.up),this.quaternion.setFromRotationMatrix(e2),r&&(e2.extractRotation(r.matrixWorld),Ey.setFromRotationMatrix(e2),this.quaternion.premultiply(Ey.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(c2),u2.child=e,this.dispatchEvent(u2),u2.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l2),d2.child=e,this.dispatchEvent(d2),d2.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),e2.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),e2.multiply(e.parent.matrixWorld)),e.applyMatrix4(e2),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(c2),u2.child=e,this.dispatchEvent(u2),u2.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(n2,e,r2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(n2,i2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};f2.DEFAULT_UP=new Z(0,1,0),f2.DEFAULT_MATRIX_AUTO_UPDATE=!0,f2.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var p2=new Z,m2=new Z,h2=new Z,g2=new Z,_2=new Z,v2=new Z,y2=new Z,b2=new Z,x2=new Z,S2=new Z,C2=new sv,w2=new sv,T2=new sv,E2=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),p2.subVectors(e,t),r.cross(p2);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){p2.subVectors(r,t),m2.subVectors(n,t),h2.subVectors(e,t);let a=p2.dot(p2),o=p2.dot(m2),s=p2.dot(h2),c=m2.dot(m2),l=m2.dot(h2),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,g2)!==null&&g2.x>=0&&g2.y>=0&&g2.x+g2.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,g2)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,g2.x),s.addScaledVector(a,g2.y),s.addScaledVector(o,g2.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return C2.setScalar(0),w2.setScalar(0),T2.setScalar(0),C2.fromBufferAttribute(e,t),w2.fromBufferAttribute(e,n),T2.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(C2,i.x),a.addScaledVector(w2,i.y),a.addScaledVector(T2,i.z),a}static isFrontFacing(e,t,n,r){return p2.subVectors(n,t),m2.subVectors(e,t),p2.cross(m2).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return p2.subVectors(this.c,this.b),m2.subVectors(this.a,this.b),p2.cross(m2).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_2.subVectors(r,n),v2.subVectors(i,n),b2.subVectors(e,n);let s=_2.dot(b2),c=v2.dot(b2);if(s<=0&&c<=0)return t.copy(n);x2.subVectors(e,r);let l=_2.dot(x2),u=v2.dot(x2);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(_2,a);S2.subVectors(e,i);let f=_2.dot(S2),p=v2.dot(S2);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(v2,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return y2.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(y2,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_2,a).addScaledVector(v2,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},e4={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},t4={h:0,s:0,l:0},n4={h:0,s:0,l:0};function r4(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var i4=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=v1){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,C0.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=C0.workingColorSpace){return this.r=e,this.g=t,this.b=n,C0.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=C0.workingColorSpace){if(e=a0(e,1),t=i0(t,0,1),n=i0(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=r4(i,r,e+1/3),this.g=r4(i,r,e),this.b=r4(i,r,e-1/3)}return C0.colorSpaceToWorking(this,r),this}setStyle(e,t=v1){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=v1){let n=e4[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=w0(e.r),this.g=w0(e.g),this.b=w0(e.b),this}copyLinearToSRGB(e){return this.r=T0(e.r),this.g=T0(e.g),this.b=T0(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=v1){return C0.workingToColorSpace(a4.copy(this),e),Math.round(i0(a4.r*255,0,255))*65536+Math.round(i0(a4.g*255,0,255))*256+Math.round(i0(a4.b*255,0,255))}getHexString(e=v1){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=C0.workingColorSpace){C0.workingToColorSpace(a4.copy(this),t);let n=a4.r,r=a4.g,i=a4.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=C0.workingColorSpace){return C0.workingToColorSpace(a4.copy(this),t),e.r=a4.r,e.g=a4.g,e.b=a4.b,e}getStyle(e=v1){C0.workingToColorSpace(a4.copy(this),e);let t=a4.r,n=a4.g,r=a4.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(t4),this.setHSL(t4.h+e,t4.s+t,t4.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(t4),e.getHSL(n4);let n=o0(t4.h,n4.h,t),r=o0(t4.s,n4.s,t),i=o0(t4.l,n4.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},a4=new i4;i4.NAMES=e4;var o4=0,s4=class extends T1{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o4++}),this.uuid=r0(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i4(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=S1,this.stencilZFail=S1,this.stencilZPass=S1,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},c4=class extends s4{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new i4(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sy,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l4=new Z,u4=new X,d4=0,f4=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d4++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=C1,this.updateRanges=[],this.gpuType=hg,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)u4.fromBufferAttribute(this,t),u4.applyMatrix3(e),this.setXY(t,u4.x,u4.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)l4.fromBufferAttribute(this,t),l4.applyMatrix3(e),this.setXYZ(t,l4.x,l4.y,l4.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)l4.fromBufferAttribute(this,t),l4.applyMatrix4(e),this.setXYZ(t,l4.x,l4.y,l4.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)l4.fromBufferAttribute(this,t),l4.applyNormalMatrix(e),this.setXYZ(t,l4.x,l4.y,l4.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)l4.fromBufferAttribute(this,t),l4.transformDirection(e),this.setXYZ(t,l4.x,l4.y,l4.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=s0(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=c0(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=s0(t,this.array)),t}setX(e,t){return this.normalized&&(t=c0(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=s0(t,this.array)),t}setY(e,t){return this.normalized&&(t=c0(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=s0(t,this.array)),t}setZ(e,t){return this.normalized&&(t=c0(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=s0(t,this.array)),t}setW(e,t){return this.normalized&&(t=c0(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=c0(t,this.array),n=c0(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=c0(t,this.array),n=c0(n,this.array),r=c0(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=c0(t,this.array),n=c0(n,this.array),r=c0(r,this.array),i=c0(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},p4=class extends f4{constructor(e,t,n){super(new Uint16Array(e),t,n)}},m4=class extends f4{constructor(e,t,n){super(new Uint32Array(e),t,n)}},h4=class extends f4{constructor(e,t,n){super(new Float32Array(e),t,n)}},g4=0,_4=new fy,v4=new f2,y4=new Z,b4=new fv,x4=new fv,S4=new Z,C4=class e extends T1{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g4++}),this.uuid=r0(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(h0(e)?m4:p4)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new p0().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _4.makeRotationFromQuaternion(e),this.applyMatrix4(_4),this}rotateX(e){return _4.makeRotationX(e),this.applyMatrix4(_4),this}rotateY(e){return _4.makeRotationY(e),this.applyMatrix4(_4),this}rotateZ(e){return _4.makeRotationZ(e),this.applyMatrix4(_4),this}translate(e,t,n){return _4.makeTranslation(e,t,n),this.applyMatrix4(_4),this}scale(e,t,n){return _4.makeScale(e,t,n),this.applyMatrix4(_4),this}lookAt(e){return v4.lookAt(e),v4.updateMatrix(),this.applyMatrix4(v4.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(y4).negate(),this.translate(y4.x,y4.y,y4.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new h4(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fv);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];b4.setFromBufferAttribute(n),this.morphTargetsRelative?(S4.addVectors(this.boundingBox.min,b4.min),this.boundingBox.expandByPoint(S4),S4.addVectors(this.boundingBox.max,b4.max),this.boundingBox.expandByPoint(S4)):(this.boundingBox.expandByPoint(b4.min),this.boundingBox.expandByPoint(b4.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ry);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(b4.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];x4.setFromBufferAttribute(n),this.morphTargetsRelative?(S4.addVectors(b4.min,x4.min),b4.expandByPoint(S4),S4.addVectors(b4.max,x4.max),b4.expandByPoint(S4)):(b4.expandByPoint(x4.min),b4.expandByPoint(x4.max))}b4.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)S4.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(S4));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)S4.fromBufferAttribute(a,t),o&&(y4.fromBufferAttribute(e,t),S4.add(y4)),r=Math.max(r,n.distanceToSquared(S4))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new f4(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let c=new Z,l=new Z,u=new Z,d=new X,f=new X,p=new X,m=new Z,h=new Z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Z,y=new Z,b=new Z,x=new Z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new f4(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)S4.fromBufferAttribute(e,t),S4.normalize(),e.setXYZ(t,S4.x,S4.y,S4.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new f4(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},w4=new fy,T4=new dy,E4=new ry,e3=new Z,t3=new Z,n3=new Z,r3=new Z,i3=new Z,a3=new Z,o3=new Z,s3=new Z,c3=class extends f2{constructor(e=new C4,t=new c4){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){a3.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(i3.fromBufferAttribute(s,e),a?a3.addScaledVector(i3,r):a3.addScaledVector(i3.sub(t),r))}t.add(a3)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),E4.copy(n.boundingSphere),E4.applyMatrix4(i),T4.copy(e.ray).recast(e.near),E4.containsPoint(T4.origin)===!1&&(T4.intersectSphere(E4,e3)===null||T4.origin.distanceToSquared(e3)>(e.far-e.near)**2)||(w4.copy(i).invert(),T4.copy(e.ray).applyMatrix4(w4),(n.boundingBox===null||T4.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,T4)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=u3(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=u3(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=u3(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=u3(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function l3(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;s3.copy(s),s3.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(s3);return c<n.near||c>n.far?null:{distance:c,point:s3.clone(),object:e}}function u3(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,t3),e.getVertexPosition(c,n3),e.getVertexPosition(l,r3);let u=l3(e,t,n,r,t3,n3,r3,o3);if(u){let e=new Z;E2.getBarycoord(o3,t3,n3,r3,e),i&&(u.uv=E2.getInterpolatedAttribute(i,s,c,l,e,new X)),a&&(u.uv1=E2.getInterpolatedAttribute(a,s,c,l,e,new X)),o&&(u.normal=E2.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};E2.getNormal(t3,n3,r3,t.normal),u.face=t,u.barycoord=e}return u}var d3=class e extends C4{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new h4(c,3)),this.setAttribute(`normal`,new h4(l,3)),this.setAttribute(`uv`,new h4(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function f3(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function p3(e){let t={};for(let n=0;n<e.length;n++){let r=f3(e[n]);for(let e in r)t[e]=r[e]}return t}function m3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function h3(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:C0.workingColorSpace}var g3={clone:f3,merge:p3},_3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,y3=class extends s4{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_3,this.fragmentShader=v3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=f3(e.uniforms),this.uniformsGroups=m3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},b3=class extends f2{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fy,this.projectionMatrix=new fy,this.projectionMatrixInverse=new fy,this.coordinateSystem=w1,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},x3=new Z,S3=new X,C3=new X,w3=class extends b3{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=n0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(t0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return n0*2*Math.atan(Math.tan(t0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){x3.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(x3.x,x3.y).multiplyScalar(-e/x3.z),x3.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(x3.x,x3.y).multiplyScalar(-e/x3.z)}getViewSize(e,t){return this.getViewBounds(e,S3,C3),t.subVectors(C3,S3)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(t0*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},T3=-90,E3=1,e6=class extends f2{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new w3(T3,E3,e,t);r.layers=this.layers,this.add(r);let i=new w3(T3,E3,e,t);i.layers=this.layers,this.add(i);let a=new w3(T3,E3,e,t);a.layers=this.layers,this.add(a);let o=new w3(T3,E3,e,t);o.layers=this.layers,this.add(o);let s=new w3(T3,E3,e,t);s.layers=this.layers,this.add(s);let c=new w3(T3,E3,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},t6=class extends ov{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},n6=class extends lv{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new t6(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new d3(5,5,5),i=new y3({name:`CubemapFromEquirect`,uniforms:f3(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new c3(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=og),new e6(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},r6=class extends f2{constructor(){super(),this.isGroup=!0,this.type=`Group`}},i6={type:`move`},a6=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new r6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new r6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new r6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(i6)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new r6;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},o6=class extends f2{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sy,this.environmentIntensity=1,this.environmentRotation=new Sy,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},s6=class extends ov{constructor(e=null,t=1,n=1,r,i,a,o,s,c=rg,l=rg,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},c6=class extends f4{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},l6=new fy,u6=new fy,d6=[],f6=new fv,p6=new fy,m6=new c3,h6=new ry,g6=class extends c3{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new c6(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,p6)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fv),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,l6),f6.copy(e.boundingBox).applyMatrix4(l6),this.boundingBox.union(f6)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ry),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,l6),h6.copy(e.boundingSphere).applyMatrix4(l6),this.boundingSphere.union(h6)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(m6.geometry=this.geometry,m6.material=this.material,m6.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),h6.copy(this.boundingSphere),h6.applyMatrix4(n),e.ray.intersectsSphere(h6)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,l6),u6.multiplyMatrices(n,l6),m6.matrixWorld=u6,m6.raycast(e,d6);for(let e=0,n=d6.length;e<n;e++){let n=d6[e];n.instanceId=i,n.object=this,t.push(n)}d6.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new c6(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new s6(new Float32Array(r*this.count),r,this.count,e_,hg));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_6=new Z,v6=new Z,y6=new p0,b6=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_6.subVectors(n,t).cross(v6.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_6),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y6.getNormalMatrix(e),r=this.coplanarPoint(_6).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},x6=new ry,S6=new X(.5,.5),C6=new Z,w6=class{constructor(e=new b6,t=new b6,n=new b6,r=new b6,i=new b6,a=new b6){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=w1,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),x6.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),x6.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(x6)}intersectsSprite(e){return x6.center.set(0,0,0),x6.radius=.7071067811865476+S6.distanceTo(e.center),x6.applyMatrix4(e.matrixWorld),this.intersectsSphere(x6)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(C6.x=r.normal.x>0?e.max.x:e.min.x,C6.y=r.normal.y>0?e.max.y:e.min.y,C6.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(C6)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T6=class extends ov{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},E6=class extends ov{constructor(e,t,n=mg,r,i,a,o=rg,s=rg,c,l=Tg,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nv(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eb=class extends ov{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tb=class e extends C4{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new h4(u,3)),this.setAttribute(`normal`,new h4(d,3)),this.setAttribute(`uv`,new h4(f,2));function _(n){let i=p,a=new X,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nb=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new X:new Z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,r=[],i=[],a=[],o=new Z,s=new fy;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Z)}i[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(i0(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(i0(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rb=class extends nb{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new X){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ib=class extends rb{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ab(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ob=new Z,sb=new ab,cb=new ab,lb=new ab,ub=class extends nb{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ob.subVectors(n[0],n[1]).add(n[0]),s=ob);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ob.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ob),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),sb.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),cb.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),lb.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(sb.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),cb.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),lb.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(sb.calc(o),cb.calc(o),lb.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function db(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fb(e,t){let n=1-e;return n*n*t}function pb(e,t){return 2*(1-e)*e*t}function mb(e,t){return e*e*t}function hb(e,t,n,r){return fb(e,t)+pb(e,n)+mb(e,r)}function gb(e,t){let n=1-e;return n*n*n*t}function _b(e,t){let n=1-e;return 3*n*n*e*t}function vb(e,t){return 3*(1-e)*e*e*t}function yb(e,t){return e*e*e*t}function bb(e,t,n,r,i){return gb(e,t)+_b(e,n)+vb(e,r)+yb(e,i)}var xb=class extends nb{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bb(e,n.x,r.x,i.x,a.x),bb(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sb=class extends nb{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bb(e,n.x,r.x,i.x,a.x),bb(e,n.y,r.y,i.y,a.y),bb(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cb=class extends nb{constructor(e=new X,t=new X){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new X){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wb=class extends nb{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tb=class extends nb{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2;return t.set(hb(e,n.x,r.x,i.x),hb(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eb=class extends nb{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2;return t.set(hb(e,n.x,r.x,i.x),hb(e,n.y,r.y,i.y),hb(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},e8=class extends nb{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new X){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(db(a,o.x,s.x,c.x,l.x),db(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this}},t8=Object.freeze({__proto__:null,ArcCurve:ib,CatmullRomCurve3:ub,CubicBezierCurve:xb,CubicBezierCurve3:Sb,EllipseCurve:rb,LineCurve:Cb,LineCurve3:wb,QuadraticBezierCurve:Tb,QuadraticBezierCurve3:Eb,SplineCurve:e8}),n8=class extends nb{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new t8[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new t8[n.type]().fromJSON(n))}return this}},r8=class extends n8{constructor(e){super(),this.type=`Path`,this.currentPoint=new X,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cb(this.currentPoint.clone(),new X(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tb(this.currentPoint.clone(),new X(e,t),new X(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xb(this.currentPoint.clone(),new X(e,t),new X(n,r),new X(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new e8([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rb(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},i8=class extends r8{constructor(e){super(e),this.uuid=r0(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new r8().fromJSON(n))}return this}};function a8(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=o8(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=p8(e,t,a,n)),e.length>80*n){c=s=1/0;let t=-1/0,r=-1/0;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return c8(a,o,n,s,c,l,0),o}function o8(e,t,n,r,i){let a;if(i===ux(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sx(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sx(i/r|0,e[i],e[i+1],a);return a&&E8(a,a.next)&&(cx(a),a=a.next),a}function s8(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(E8(n,n.next)||T8(n.prev,n,n.next)===0)){if(cx(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function c8(e,t,n,r,i,a,o){if(!e)return;!o&&a&&v8(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?u8(e,r,i,a):l8(e))t.push(c.i,e.i,l.i),cx(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=d8(s8(e),t),c8(e,t,n,r,i,a,2)):o===2&&f8(e,t,n,r,i,a):c8(s8(e),t,n,r,i,a,1);break}}}function l8(e){let t=e.prev,n=e,r=e.next;if(T8(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&C8(i,s,a,c,o,l,m.x,m.y)&&T8(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function u8(e,t,n,r){let i=e.prev,a=e,o=e.next;if(T8(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=b8(p,m,t,n,r),v=b8(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&C8(s,u,c,d,l,f,y.x,y.y)&&T8(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&C8(s,u,c,d,l,f,b.x,b.y)&&T8(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&C8(s,u,c,d,l,f,y.x,y.y)&&T8(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&C8(s,u,c,d,l,f,b.x,b.y)&&T8(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function d8(e,t){let n=e;do{let r=n.prev,i=n.next.next;!E8(r,i)&&ex(r,n,n.next,i)&&ix(r,i)&&ix(i,r)&&(t.push(r.i,n.i,i.i),cx(n),cx(n.next),n=e=i),n=n.next}while(n!==e);return s8(n)}function f8(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&w8(o,e)){let s=ox(o,e);o=s8(o,o.next),s=s8(s,s.next),c8(o,t,n,r,i,a,0),c8(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function p8(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=o8(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(x8(o))}i.sort(m8);for(let e=0;e<i.length;e++)n=h8(i[e],n);return n}function m8(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function h8(e,t){let n=g8(e,t);if(!n)return t;let r=ox(n,e);return s8(r,r.next),s8(n,n.next)}function g8(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(E8(e,n))return n;do{if(E8(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&S8(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ix(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&_8(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function _8(e,t){return T8(e.prev,e,t.prev)<0&&T8(t.next,e,e.next)<0}function v8(e,t,n,r){let i=e;do i.z===0&&(i.z=b8(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,y8(i)}function y8(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function b8(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function x8(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function S8(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function C8(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&S8(e,t,n,r,i,a,o,s)}function w8(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!rx(e,t)&&(ix(e,t)&&ix(t,e)&&ax(e,t)&&(T8(e.prev,e,t.prev)||T8(e,t.prev,t))||E8(e,t)&&T8(e.prev,e,e.next)>0&&T8(t.prev,t,t.next)>0)}function T8(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function E8(e,t){return e.x===t.x&&e.y===t.y}function ex(e,t,n,r){let i=nx(T8(e,t,n)),a=nx(T8(e,t,r)),o=nx(T8(n,r,e)),s=nx(T8(n,r,t));return!!(i!==a&&o!==s||i===0&&tx(e,n,t)||a===0&&tx(e,r,t)||o===0&&tx(n,e,r)||s===0&&tx(n,t,r))}function tx(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nx(e){return e>0?1:e<0?-1:0}function rx(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ex(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ix(e,t){return T8(e.prev,e,e.next)<0?T8(e,t,e.next)>=0&&T8(e,e.prev,t)>=0:T8(e,t,e.prev)<0||T8(e,e.next,t)<0}function ax(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ox(e,t){let n=lx(e.i,e.x,e.y),r=lx(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sx(e,t,n,r){let i=lx(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cx(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lx(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ux(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var dx=class{static triangulate(e,t,n=2){return a8(e,t,n)}},fx=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];px(e),mx(n,e);let a=e.length;t.forEach(px);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,mx(n,t[e]);let o=dx.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function px(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function mx(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var hx=class e extends C4{constructor(e=new i8([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new h4(r,3)),this.setAttribute(`uv`,new h4(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?gx:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new Z,b=new Z,x=new Z),l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!fx.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];fx.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new X(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new X(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=fx.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=fx.triangulateShape(e,t)}let ee=F.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];R(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];R(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];R(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];R(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;L(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];L(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function L(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ne(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function R(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);B(o[0]),B(o[1]),B(o[2])}function ne(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);B(s[0]),B(s[1]),B(s[3]),B(s[1]),B(s[2]),B(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function B(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return _x(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new t8[i.type]().fromJSON(i)),new e(r,t.options)}},gx={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new X(a,o),new X(s,c),new X(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new X(o,1-c),new X(l,1-d),new X(f,1-m),new X(h,1-_)]:[new X(s,1-c),new X(u,1-d),new X(p,1-m),new X(g,1-_)]}};function _x(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var vx=class e extends C4{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new h4(p,3)),this.setAttribute(`normal`,new h4(m,3)),this.setAttribute(`uv`,new h4(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yx=class e extends C4{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new h4(p,3)),this.setAttribute(`normal`,new h4(m,3)),this.setAttribute(`uv`,new h4(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bx=class e extends C4{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new Z,u=new Z,d=new Z;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new h4(o,3)),this.setAttribute(`normal`,new h4(s,3)),this.setAttribute(`uv`,new h4(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},xx=class e extends C4{constructor(e=new Eb(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,s=new Z,c=new X,l=new Z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new h4(u,3)),this.setAttribute(`normal`,new h4(d,3)),this.setAttribute(`uv`,new h4(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new t8[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Sx=class extends s4{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new i4(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i4(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sy,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cx=class extends s4{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new i4(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i4(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sy,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wx=class extends s4{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=g1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tx=class extends s4{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ex(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var t5=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},n5=class extends t5{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:p1,endingEnd:p1}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case m1:i=e,o=2*t-n;break;case h1:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case m1:a=e,s=2*n-t;break;case h1:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},r5=class extends t5{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},i5=class extends t5{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},a5=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ex(t,this.TimeBufferType),this.values=Ex(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ex(e.times,Array),values:Ex(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i5(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r5(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n5(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case u1:t=this.InterpolantFactoryMethodDiscrete;break;case d1:t=this.InterpolantFactoryMethodLinear;break;case f1:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return u1;case this.InterpolantFactoryMethodLinear:return d1;case this.InterpolantFactoryMethodSmooth:return f1}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&e5(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===f1,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};a5.prototype.ValueTypeName=``,a5.prototype.TimeBufferType=Float32Array,a5.prototype.ValueBufferType=Float32Array,a5.prototype.DefaultInterpolation=d1;var o5=class extends a5{constructor(e,t,n){super(e,t,n)}};o5.prototype.ValueTypeName=`bool`,o5.prototype.ValueBufferType=Array,o5.prototype.DefaultInterpolation=u1,o5.prototype.InterpolantFactoryMethodLinear=void 0,o5.prototype.InterpolantFactoryMethodSmooth=void 0;var s5=class extends a5{constructor(e,t,n,r){super(e,t,n,r)}};s5.prototype.ValueTypeName=`color`;var c5=class extends a5{constructor(e,t,n,r){super(e,t,n,r)}};c5.prototype.ValueTypeName=`number`;var l5=class extends t5{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)u0.slerpFlat(i,0,a,c-o,a,c,s);return i}},u5=class extends a5{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new l5(this.times,this.values,this.getValueSize(),e)}};u5.prototype.ValueTypeName=`quaternion`,u5.prototype.InterpolantFactoryMethodSmooth=void 0;var d5=class extends a5{constructor(e,t,n){super(e,t,n)}};d5.prototype.ValueTypeName=`string`,d5.prototype.ValueBufferType=Array,d5.prototype.DefaultInterpolation=u1,d5.prototype.InterpolantFactoryMethodLinear=void 0,d5.prototype.InterpolantFactoryMethodSmooth=void 0;var f5=class extends a5{constructor(e,t,n,r){super(e,t,n,r)}};f5.prototype.ValueTypeName=`vector`;var p5=class extends f2{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new i4(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},m5=class extends p5{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(f2.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i4(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},h5=new fy,g5=new Z,_5=new Z,v5=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.mapType=lg,this.map=null,this.mapPass=null,this.matrix=new fy,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new w6,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new sv(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;g5.setFromMatrixPosition(e.matrixWorld),t.position.copy(g5),_5.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_5),t.updateMatrixWorld(),h5.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(h5,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(h5)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},y5=new fy,b5=new Z,x5=new Z,S5=class extends v5{constructor(){super(new w3(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new X(4,2),this._viewportCount=6,this._viewports=[new sv(2,1,1,1),new sv(0,1,1,1),new sv(3,1,1,1),new sv(1,1,1,1),new sv(3,0,1,1),new sv(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),b5.setFromMatrixPosition(e.matrixWorld),n.position.copy(b5),x5.copy(n.position),x5.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(x5),n.updateMatrixWorld(),r.makeTranslation(-b5.x,-b5.y,-b5.z),y5.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(y5,n.coordinateSystem,n.reversedDepth)}},C5=class extends p5{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new S5}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},w5=class extends b3{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T5=class extends v5{constructor(){super(new w5(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},E5=class extends p5{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(f2.DEFAULT_UP),this.updateMatrix(),this.target=new f2,this.shadow=new T5}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},e7=class extends w3{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},t7=RegExp(`[\\[\\]\\.:\\/]`,`g`),n7=`[^\\[\\]\\.:\\/]`,r7=`((?:WC+[\\/:])*)`.replace(`WC`,n7),i7=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,n7),a7=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,n7),o7=RegExp(`^`+r7+`([^\\[\\]:\\/]+)?`+i7+a7+`$`),s7=[`material`,`materials`,`bones`,`map`],c7=class{constructor(e,t,n){let r=n||l7.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},l7=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(t7,``)}static parseTrackName(e){let t=o7.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);s7.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};l7.Composite=c7,l7.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},l7.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},l7.prototype.GetterByBindingType=[l7.prototype._getValue_direct,l7.prototype._getValue_array,l7.prototype._getValue_arrayElement,l7.prototype._getValue_toArray],l7.prototype.SetterByBindingTypeAndVersioning=[[l7.prototype._setValue_direct,l7.prototype._setValue_direct_setNeedsUpdate,l7.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[l7.prototype._setValue_array,l7.prototype._setValue_array_setNeedsUpdate,l7.prototype._setValue_array_setMatrixWorldNeedsUpdate],[l7.prototype._setValue_arrayElement,l7.prototype._setValue_arrayElement_setNeedsUpdate,l7.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[l7.prototype._setValue_fromArray,l7.prototype._setValue_fromArray_setNeedsUpdate,l7.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u7=new fy,d7=class{constructor(e,t,n=0,r=1/0){this.ray=new dy(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cy,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return u7.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u7),this}intersectObject(e,t=!0,n=[]){return p7(e,this,n,t),n.sort(f7),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)p7(e[r],this,n,t);return n.sort(f7),n}};function f7(e,t){return e.distance-t.distance}function p7(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)p7(r[e],t,n,!0)}}var m7=new X,h7=class{constructor(e=new X(1/0,1/0),t=new X(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=m7.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,m7).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function g7(e,t,n,r){let i=_7(r);switch(n){case Sg:return e*t;case e_:case t_:return e*t/i.components*i.byteLength;case n_:case r_:return e*t*2/i.components*i.byteLength;case Cg:return e*t*3/i.components*i.byteLength;case wg:case i_:return e*t*4/i.components*i.byteLength;case a_:case o_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case s_:case c_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case u_:case f_:return Math.max(e,16)*Math.max(t,8)/4;case l_:case d_:return Math.max(e,8)*Math.max(t,8)/2;case p_:case m_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case h_:case g_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case __:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case v_:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case y_:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case b_:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case x_:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case S_:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case C_:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case w_:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case T_:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case E_:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case e1:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case t1:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case n1:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case r1:case i1:case a1:return Math.ceil(e/4)*Math.ceil(t/4)*16;case o1:case s1:return Math.ceil(e/4)*Math.ceil(t/4)*8;case c1:case l1:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _7(e){switch(e){case lg:case ug:return{byteLength:1,components:1};case fg:case dg:case gg:return{byteLength:2,components:1};case _g:case vg:return{byteLength:2,components:4};case mg:case pg:case hg:return{byteLength:4,components:1};case bg:case xg:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function v7(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function y7(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var b7={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new i4(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new p0},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new p0}},envmap:{envMap:{value:null},envMapRotation:{value:new p0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new p0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new p0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new p0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new p0},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new p0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new p0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new p0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new p0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i4(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i4(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0},uvTransform:{value:new p0}},sprite:{diffuse:{value:new i4(0xffffff)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new p0},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0}}},x7={basic:{uniforms:p3([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:b7.meshbasic_vert,fragmentShader:b7.meshbasic_frag},lambert:{uniforms:p3([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new i4(0)}}]),vertexShader:b7.meshlambert_vert,fragmentShader:b7.meshlambert_frag},phong:{uniforms:p3([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new i4(0)},specular:{value:new i4(1118481)},shininess:{value:30}}]),vertexShader:b7.meshphong_vert,fragmentShader:b7.meshphong_frag},standard:{uniforms:p3([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new i4(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:b7.meshphysical_vert,fragmentShader:b7.meshphysical_frag},toon:{uniforms:p3([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new i4(0)}}]),vertexShader:b7.meshtoon_vert,fragmentShader:b7.meshtoon_frag},matcap:{uniforms:p3([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:b7.meshmatcap_vert,fragmentShader:b7.meshmatcap_frag},points:{uniforms:p3([Q.points,Q.fog]),vertexShader:b7.points_vert,fragmentShader:b7.points_frag},dashed:{uniforms:p3([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:b7.linedashed_vert,fragmentShader:b7.linedashed_frag},depth:{uniforms:p3([Q.common,Q.displacementmap]),vertexShader:b7.depth_vert,fragmentShader:b7.depth_frag},normal:{uniforms:p3([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:b7.meshnormal_vert,fragmentShader:b7.meshnormal_frag},sprite:{uniforms:p3([Q.sprite,Q.fog]),vertexShader:b7.sprite_vert,fragmentShader:b7.sprite_frag},background:{uniforms:{uvTransform:{value:new p0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:b7.background_vert,fragmentShader:b7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new p0}},vertexShader:b7.backgroundCube_vert,fragmentShader:b7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:b7.cube_vert,fragmentShader:b7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:b7.equirect_vert,fragmentShader:b7.equirect_frag},distanceRGBA:{uniforms:p3([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:b7.distanceRGBA_vert,fragmentShader:b7.distanceRGBA_frag},shadow:{uniforms:p3([Q.lights,Q.fog,{color:{value:new i4(0)},opacity:{value:1}}]),vertexShader:b7.shadow_vert,fragmentShader:b7.shadow_frag}};x7.physical={uniforms:p3([x7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new p0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new p0},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new p0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new p0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new p0},sheen:{value:0},sheenColor:{value:new i4(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new p0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new p0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new p0},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new p0},attenuationDistance:{value:0},attenuationColor:{value:new i4(0)},specularColor:{value:new i4(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new p0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new p0},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new p0}}]),vertexShader:b7.meshphysical_vert,fragmentShader:b7.meshphysical_frag};var S7={r:0,b:0,g:0},C7=new Sy,w7=new fy;function T7(e,t,n,r,i,a,o){let s=new i4(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(S7,h3(e)),r.buffers.color.setClear(S7.r,S7.g,S7.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new c3(new d3(1,1,1),new y3({name:`BackgroundCubeMaterial`,uniforms:f3(x7.backgroundCube.uniforms),vertexShader:x7.backgroundCube.vertexShader,fragmentShader:x7.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),C7.copy(n.backgroundRotation),C7.x*=-1,C7.y*=-1,C7.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(C7.y*=-1,C7.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(w7.makeRotationFromEuler(C7)),u.material.toneMapped=C0.getTransfer(r.colorSpace)!==x1,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new c3(new vx(2,2),new y3({name:`BackgroundMaterial`,uniforms:f3(x7.background.uniforms),vertexShader:x7.background.vertexShader,fragmentShader:x7.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=C0.getTransfer(r.colorSpace)!==x1,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function E7(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let c=o[i];return c===void 0&&(c=d(s()),o[i]=c),c}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)l(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)l(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)l(i[e].object),delete i[e];delete n[e.id]}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function e9(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function t9(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function n9(e){let t=this,n=null,r=0,i=!1,a=!1,o=new b6,s=new p0,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function r9(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new n6(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var i9=4,a9=[.125,.215,.35,.446,.526,.582],o9=20,s9=new w5,c9=new i4,l9=null,u9=0,d9=0,f9=!1,p9=(1+Math.sqrt(5))/2,m9=1/p9,h9=[new Z(-p9,m9,0),new Z(p9,m9,0),new Z(-m9,0,p9),new Z(m9,0,p9),new Z(0,p9,-m9),new Z(0,p9,m9),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],g9=new Z,_9=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=g9}=i;l9=this._renderer.getRenderTarget(),u9=this._renderer.getActiveCubeFace(),d9=this._renderer.getActiveMipmapLevel(),f9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C9(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S9(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(l9,u9,d9),this._renderer.xr.enabled=f9,e.scissorTest=!1,b9(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),l9=this._renderer.getRenderTarget(),u9=this._renderer.getActiveCubeFace(),d9=this._renderer.getActiveMipmapLevel(),f9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:og,minFilter:og,generateMipmaps:!1,type:gg,format:wg,colorSpace:y1,depthBuffer:!1},r=y9(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y9(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v9(r)),this._blurMaterial=x9(r,e,t)}return r}_compileMaterial(e){let t=new c3(this._lodPlanes[0],e);this._renderer.compile(t,s9)}_sceneToCubeUV(e,t,n,r,i){let a=new w3(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(c9),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new c4({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new c3(new d3,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(c9),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;b9(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=C9()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S9());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new c3(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;b9(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,s9)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=h9[(r-t-1)%h9.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new c3(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):o9;m>o9&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${o9}`);let h=[],g=0;for(let e=0;e<o9;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];b9(t,3*v*(r>_-i9?r-_+i9:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,s9)}};function v9(e){let t=[],n=[],r=[],i=e,a=e-i9+1+a9.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-i9?s=a9[o-e+i9-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new C4;h.setAttribute(`position`,new f4(f,3)),h.setAttribute(`uv`,new f4(p,2)),h.setAttribute(`faceIndex`,new f4(m,1)),t.push(h),i>i9&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function y9(e,t,n){let r=new lv(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function b9(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function x9(e,t,n){let r=new Float32Array(o9),i=new Z(0,1,0);return new y3({name:`SphericalGaussianBlur`,defines:{n:o9,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:w9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function S9(){return new y3({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:w9(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function C9(){return new y3({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:w9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function w9(){return`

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
	`}function T9(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new _9(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new _9(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function E9(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&y0(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function eS(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(h0(n)?m4:p4)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function tS(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function nS(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function rS(e,t,n){let r=new WeakMap,i=new sv;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new uv(g,m,h,u);_.type=hg,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new X(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function iS(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var aS=new ov,oS=new E6(1,1),sS=new uv,cS=new dv,lS=new t6,uS=[],dS=[],fS=new Float32Array(16),pS=new Float32Array(9),mS=new Float32Array(4);function hS(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uS[i];if(a===void 0&&(a=new Float32Array(i),uS[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gS(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _S(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vS(e,t){let n=dS[t];n===void 0&&(n=new Int32Array(t),dS[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gS(n,t))return;e.uniform2fv(this.addr,t),_S(n,t)}}function xS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gS(n,t))return;e.uniform3fv(this.addr,t),_S(n,t)}}function SS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gS(n,t))return;e.uniform4fv(this.addr,t),_S(n,t)}}function CS(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gS(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_S(n,t)}else{if(gS(n,r))return;mS.set(r),e.uniformMatrix2fv(this.addr,!1,mS),_S(n,r)}}function wS(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gS(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_S(n,t)}else{if(gS(n,r))return;pS.set(r),e.uniformMatrix3fv(this.addr,!1,pS),_S(n,r)}}function TS(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gS(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_S(n,t)}else{if(gS(n,r))return;fS.set(r),e.uniformMatrix4fv(this.addr,!1,fS),_S(n,r)}}function ES(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gS(n,t))return;e.uniform2iv(this.addr,t),_S(n,t)}}function tC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gS(n,t))return;e.uniform3iv(this.addr,t),_S(n,t)}}function nC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gS(n,t))return;e.uniform4iv(this.addr,t),_S(n,t)}}function rC(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function iC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gS(n,t))return;e.uniform2uiv(this.addr,t),_S(n,t)}}function aC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gS(n,t))return;e.uniform3uiv(this.addr,t),_S(n,t)}}function oC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gS(n,t))return;e.uniform4uiv(this.addr,t),_S(n,t)}}function sC(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(oS.compareFunction=515,a=oS):a=aS,n.setTexture2D(t||a,i)}function cC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cS,i)}function lC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||lS,i)}function uC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sS,i)}function dC(e){switch(e){case 5126:return yS;case 35664:return bS;case 35665:return xS;case 35666:return SS;case 35674:return CS;case 35675:return wS;case 35676:return TS;case 5124:case 35670:return ES;case 35667:case 35671:return eC;case 35668:case 35672:return tC;case 35669:case 35673:return nC;case 5125:return rC;case 36294:return iC;case 36295:return aC;case 36296:return oC;case 35678:case 36198:case 36298:case 36306:case 35682:return sC;case 35679:case 36299:case 36307:return cC;case 35680:case 36300:case 36308:case 36293:return lC;case 36289:case 36303:case 36311:case 36292:return uC}}function fC(e,t){e.uniform1fv(this.addr,t)}function pC(e,t){let n=hS(t,this.size,2);e.uniform2fv(this.addr,n)}function mC(e,t){let n=hS(t,this.size,3);e.uniform3fv(this.addr,n)}function hC(e,t){let n=hS(t,this.size,4);e.uniform4fv(this.addr,n)}function gC(e,t){let n=hS(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _C(e,t){let n=hS(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vC(e,t){let n=hS(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yC(e,t){e.uniform1iv(this.addr,t)}function bC(e,t){e.uniform2iv(this.addr,t)}function xC(e,t){e.uniform3iv(this.addr,t)}function SC(e,t){e.uniform4iv(this.addr,t)}function CC(e,t){e.uniform1uiv(this.addr,t)}function wC(e,t){e.uniform2uiv(this.addr,t)}function TC(e,t){e.uniform3uiv(this.addr,t)}function EC(e,t){e.uniform4uiv(this.addr,t)}function ew(e,t,n){let r=this.cache,i=t.length,a=vS(n,i);gS(r,a)||(e.uniform1iv(this.addr,a),_S(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||aS,a[e])}function tw(e,t,n){let r=this.cache,i=t.length,a=vS(n,i);gS(r,a)||(e.uniform1iv(this.addr,a),_S(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cS,a[e])}function nw(e,t,n){let r=this.cache,i=t.length,a=vS(n,i);gS(r,a)||(e.uniform1iv(this.addr,a),_S(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||lS,a[e])}function rw(e,t,n){let r=this.cache,i=t.length,a=vS(n,i);gS(r,a)||(e.uniform1iv(this.addr,a),_S(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sS,a[e])}function iw(e){switch(e){case 5126:return fC;case 35664:return pC;case 35665:return mC;case 35666:return hC;case 35674:return gC;case 35675:return _C;case 35676:return vC;case 5124:case 35670:return yC;case 35667:case 35671:return bC;case 35668:case 35672:return xC;case 35669:case 35673:return SC;case 5125:return CC;case 36294:return wC;case 36295:return TC;case 36296:return EC;case 35678:case 36198:case 36298:case 36306:case 35682:return ew;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return rw}}var aw=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dC(t.type)}},ow=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iw(t.type)}},sw=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cw=/(\w+)(\])?(\[|\.)?/g;function lw(e,t){e.seq.push(t),e.map[t.id]=t}function uw(e,t,n){let r=e.name,i=r.length;for(cw.lastIndex=0;;){let a=cw.exec(r),o=cw.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lw(n,l===void 0?new aw(s,e,t):new ow(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sw(s),lw(n,e)),n=e}}}var dw=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uw(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fw(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pw=37297,mw=0;function hw(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gw=new p0;function _w(e){C0._getMatrix(gw,C0.workingColorSpace,e);let t=`mat3( ${gw.elements.map(e=>e.toFixed(4))} )`;switch(C0.getTransfer(e)){case b1:return[t,`LinearTransferOETF`];case x1:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vw(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hw(e.getShaderSource(t),r)}return i}function yw(e,t){let n=_w(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function bw(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var xw=new Z;function Sw(){return C0.getLuminanceCoefficients(xw),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xw.x.toFixed(4)}, ${xw.y.toFixed(4)}, ${xw.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Cw(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ew).join(`
`)}function ww(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tw(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ew(e){return e!==``}function eT(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tT(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nT=/^[ \t]*#include +<([\w\d./]+)>/gm;function rT(e){return e.replace(nT,aT)}var iT=new Map;function aT(e,t){let n=b7[t];if(n===void 0){let e=iT.get(t);if(e!==void 0)n=b7[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return rT(n)}var oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sT(e){return e.replace(oT,cT)}function cT(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lT(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function uT(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function dT(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function fT(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function pT(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function mT(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function hT(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=uT(n),l=dT(n),u=fT(n),d=pT(n),f=mT(n),p=Cw(n),m=ww(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ew).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ew).join(`
`)).length>0&&(_+=`
`)):(g=[lT(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ew).join(`
`),_=[lT(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:b7.tonemapping_pars_fragment,n.toneMapping===0?``:bw(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,b7.colorspace_pars_fragment,yw(`linearToOutputTexel`,n.outputColorSpace),Sw(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ew).join(`
`)),o=rT(o),o=eT(o,n),o=tT(o,n),s=rT(s),s=eT(s,n),s=tT(s,n),o=sT(o),s=sT(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=fw(i,i.VERTEX_SHADER,y),S=fw(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=vw(i,x,`vertex`),n=vw(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new dw(i,h),T=Tw(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,pw)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mw++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var gT=0,_T=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vT(e),t.set(e,n)),n}},vT=class{constructor(e){this.id=gT++,this.code=e,this.usedTimes=0}};function yT(e,t,n,r,i,a,o){let s=new Cy,c=new _T,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=x7[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=_.isInstancedMesh===!0,P=_.isBatchedMesh===!0,F=!!a.map,ee=!!a.matcap,I=!!x,L=!!a.aoMap,te=!!a.lightMap,R=!!a.bumpMap,ne=!!a.normalMap,z=!!a.displacementMap,B=!!a.emissiveMap,re=!!a.metalnessMap,ie=!!a.roughnessMap,ae=a.anisotropy>0,oe=a.clearcoat>0,V=a.dispersion>0,se=a.iridescence>0,ce=a.sheen>0,le=a.transmission>0,H=ae&&!!a.anisotropyMap,ue=oe&&!!a.clearcoatMap,U=oe&&!!a.clearcoatNormalMap,de=oe&&!!a.clearcoatRoughnessMap,fe=se&&!!a.iridescenceMap,W=se&&!!a.iridescenceThicknessMap,pe=ce&&!!a.sheenColorMap,me=ce&&!!a.sheenRoughnessMap,he=!!a.specularMap,ge=!!a.specularColorMap,_e=!!a.specularIntensityMap,ve=le&&!!a.transmissionMap,ye=le&&!!a.thicknessMap,be=!!a.gradientMap,xe=!!a.alphaMap,Se=a.alphaTest>0,Ce=!!a.alphaHash,we=!!a.extensions,Te=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Te=e.toneMapping);let Ee={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:P,batchingColor:P&&_._colorsTexture!==null,instancing:N,instancingColor:N&&_.instanceColor!==null,instancingMorph:N&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:y1,alphaToCoverage:!!a.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapCubeUVHeight:S,aoMap:L,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:f&&z,emissiveMap:B,normalMapObjectSpace:ne&&a.normalMapType===1,normalMapTangentSpace:ne&&a.normalMapType===0,metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:H,clearcoat:oe,clearcoatMap:ue,clearcoatNormalMap:U,clearcoatRoughnessMap:de,dispersion:V,iridescence:se,iridescenceMap:fe,iridescenceThicknessMap:W,sheen:ce,sheenColorMap:pe,sheenRoughnessMap:me,specularMap:he,specularColorMap:ge,specularIntensityMap:_e,transmission:le,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Ce,combine:a.combine,mapUv:F&&h(a.map.channel),aoMapUv:L&&h(a.aoMap.channel),lightMapUv:te&&h(a.lightMap.channel),bumpMapUv:R&&h(a.bumpMap.channel),normalMapUv:ne&&h(a.normalMap.channel),displacementMapUv:z&&h(a.displacementMap.channel),emissiveMapUv:B&&h(a.emissiveMap.channel),metalnessMapUv:re&&h(a.metalnessMap.channel),roughnessMapUv:ie&&h(a.roughnessMap.channel),anisotropyMapUv:H&&h(a.anisotropyMap.channel),clearcoatMapUv:ue&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:U&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:W&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:me&&h(a.sheenRoughnessMap.channel),specularMapUv:he&&h(a.specularMap.channel),specularColorMapUv:ge&&h(a.specularColorMap.channel),specularIntensityMapUv:_e&&h(a.specularIntensityMap.channel),transmissionMapUv:ve&&h(a.transmissionMap.channel),thicknessMapUv:ye&&h(a.thicknessMap.channel),alphaMapUv:xe&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ne||ae),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(F||xe),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Te,decodeVideoTexture:F&&a.map.isVideoTexture===!0&&C0.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&a.emissiveMap.isVideoTexture===!0&&C0.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:we&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(we&&a.extensions.multiDraw===!0||P)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=x7[t];n=g3.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new hT(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function bT(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function xT(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ST(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function CT(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||xT),r.length>1&&r.sort(t||ST),i.length>1&&i.sort(t||ST)}}}function wT(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new CT,e.set(t,[i])):n>=r.length?(i=new CT,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function TT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new Z,color:new i4};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new i4,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new i4,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new i4,groundColor:new i4};break;case`RectAreaLight`:n={color:new i4,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function ET(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var eE=0;function tE(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nE(e){let t=new TT,n=ET(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new fy,o=new fy;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(tE);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=eE++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function rE(e){let t=new nE(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function iE(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rE(e),t.set(n,[a])):r>=i.length?(a=new rE(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var aE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oE=`uniform sampler2D shadow_pass;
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
}`;function sE(e,t,n){let r=new w6,i=new X,a=new X,o=new sv,s=new wx({depthPacking:_1}),c=new Tx,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new y3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:aE,fragmentShader:oE}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new C4;m.setAttribute(`position`,new f4(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new c3(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:rg,magFilter:rg};d.map!==null&&d.map.dispose(),d.map=new lv(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new lv(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var cE={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function lE(e,t){let n=new function(){let t=!1,n=new sv,r=null,i=new sv(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):ne(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cE[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):ne(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new i4(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),ee=new sv().fromArray(P),I=new sv().fromArray(F);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),R(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),R(e.CULL_FACE),re(0);function R(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ne(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let z={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};z[103]=e.MIN,z[104]=e.MAX;let B={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(ne(e.BLEND),f=!1);else if(f===!1&&(R(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(z[n],z[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(B[r],B[i],B[o],B[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function ie(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function ae(t){t===0?ne(e.CULL_FACE):(R(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function oe(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):ne(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:R,disable:ne,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?ne(e.CULL_FACE):R(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):ne(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:oe,setScissorTest:function(t){t?R(e.SCISSOR_TEST):ne(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+O-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},M=null,N={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new i4(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ee.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function uE(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new X,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):g0(`canvas`)}function h(e,t,n){let r=1,i=se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?b1:C0.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{I(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[eg]:e.REPEAT,[tg]:e.CLAMP_TO_EDGE,[ng]:e.MIRRORED_REPEAT},j={[rg]:e.NEAREST,[ig]:e.NEAREST_MIPMAP_NEAREST,[ag]:e.NEAREST_MIPMAP_LINEAR,[og]:e.LINEAR,[sg]:e.LINEAR_MIPMAP_NEAREST,[cg]:e.LINEAR_MIPMAP_LINEAR},M={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function N(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,j[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,j[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,M[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function P(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ee(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=F(n.start,r.width,4),c=F(t.start,r.width,4);n.start<=i+1&&a===c&&F(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function I(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=P(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=C0.getPrimaries(C0.workingColorSpace),r=o.colorSpace===``?null:C0.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=V(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);N(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===Eg,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&ee(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=g7(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=g7(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=se(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=se(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function L(t,o,s){if(o.image.length!==6)return;let c=P(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=C0.getPrimaries(C0.workingColorSpace),r=o.colorSpace===``?null:C0.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=V(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(N(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function te(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ie(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function R(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=ie(n);ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=ie(n);r&&ae(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=ie(i);if(i.depthTexture.format===1026)ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function z(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?ne(i.__webglFramebuffer[0],t):ne(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),R(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),R(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let B=[],re=[];function ie(e){return Math.min(i.maxSamples,e.samples)}function ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function oe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function V(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(C0.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?I(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?I(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?L(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&z(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ae(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=ie(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),R(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),N(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)te(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),N(c,a),te(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),N(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else te(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&z(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(B.length=0,re.length=0,B.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(B.push(l),re.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,re)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,B))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ae}function dE(e,t){return{convert:function(n,r=``){let i,a=C0.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var fE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pE=`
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

}`,mE=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eb(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new y3({vertexShader:fE,fragmentShader:pE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new c3(new vx(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hE=class extends T1{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new mE,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new X,C=null,w=new w3;w.viewport=new sv;let T=new w3;T.viewport=new sv;let E=[w,T],D=new e7,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new a6,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new a6,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new a6,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Eg:Tg,a=_.stencil?yg:mg);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lv(d.textureWidth,d.textureHeight,{format:wg,type:lg,depthTexture:new E6(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new lv(f.framebufferWidth,f.framebufferHeight,{format:wg,type:lg,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new Z,P=new Z;function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;F(D,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?function(e,t,n){N.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=n0*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let ee=null,I=new v7;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new w3,o.layers.enable(n),o.viewport=new sv,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new eb,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},gE=new Sy,_E=new fy;function vE(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,gE.copy(o),gE.x*=-1,gE.y*=-1,gE.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(gE.y*=-1,gE.z*=-1),e.envMapRotation.value.setFromMatrix4(_E.makeRotationFromEuler(gE)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,h3(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isMeshBasicMaterial||t.isMeshLambertMaterial?r(e,t):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function yE(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var bE=class{constructor(e={}){let{canvas:t=_0(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=v1;let x=0,S=0,C=null,w=-1,T=null,E=new sv,D=new sv,O=null,k=new i4(0),A=0,j=t.width,M=t.height,N=1,P=null,F=null,ee=new sv(0,0,j,M),I=new sv(0,0,j,M),L=!1,te=new w6,R=!1,ne=!1,z=new fy,B=new Z,re=new sv,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function oe(){return C===null?N:1}let V=n;function se(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),V===null){let t=`webgl2`;if((V=se(t,e))===null)throw se(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ce,le,H,ue,U,de,fe,W,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt;function nt(){ce=new E9(V),ce.init(),Ee=new dE(V,ce),le=new t9(V,ce,e,Ee),H=new lE(V,ce),le.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),ue=new nS(V),U=new bT,de=new uE(V,ce,H,U,le,Ee,ue),fe=new r9(y),W=new T9(y),pe=new y7(V),et=new E7(V,pe),me=new eS(V,pe,ue,et),he=new iS(V,me,pe,ue),Ce=new rS(V,le,de),be=new n9(U),ge=new yT(y,fe,W,ce,le,et,be),_e=new vE(y,U),ve=new wT,ye=new iE(ce),Se=new T7(y,fe,W,H,he,f,s),xe=new sE(y,he,le),tt=new yE(V,ue,le,H),we=new e9(V,ce,ue),Te=new tS(V,ce,ue),ue.programs=ge.programs,y.capabilities=le,y.extensions=ce,y.properties=U,y.renderLists=ve,y.shadowMap=xe,y.state=H,y.info=ue}nt();let rt=new hE(y,V);function it(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function at(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=ue.autoReset,t=xe.enabled,n=xe.autoUpdate,r=xe.needsUpdate,i=xe.type;nt(),ue.autoReset=e,xe.enabled=t,xe.autoUpdate=n,xe.needsUpdate=r,xe.type=i}function ot(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ge.releaseProgram(e)}),e.isShaderMaterial&&ge.releaseShaderCache(e))})(e),U.remove(e)}(t)}function ct(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vt(e,t,n),e.side=0,e.needsUpdate=!0,vt(e,t,n),e.side=2):vt(e,t,n)}this.xr=rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(j,M,!1))},this.getSize=function(e){return e.set(j,M)},this.setSize=function(e,n,r=!0){rt.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(j=e,M=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*N,M*N).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,M=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(ee)},this.setViewport=function(e,t,n,r){e.isVector4?ee.set(e.x,e.y,e.z,e.w):ee.set(e,t,n,r),H.viewport(E.copy(ee).multiplyScalar(N).round())},this.getScissor=function(e){return e.copy(I)},this.setScissor=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),H.scissor(D.copy(I).multiplyScalar(N).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(e){H.setScissorTest(L=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){F=e},this.getClearColor=function(e){return e.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Se.getClearColor(),r=Se.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,V.clearBufferuiv(V.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,V.clearBufferiv(V.COLOR,0,m))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Se.dispose(),ve.dispose(),ye.dispose(),U.dispose(),fe.dispose(),W.dispose(),he.dispose(),et.dispose(),tt.dispose(),ge.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,ut),rt.removeEventListener(`sessionend`,dt),ft.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ie);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ie),de.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:y1,c=(r.isMeshStandardMaterial?W:fe).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=U.get(r),b=g.state.lights;if(R===!0&&(ne===!0||e!==T)){let t=e===T&&r.id===w;be.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==be.numPlanes||v.numIntersection!==be.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=vt(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(H.useProgram(S.program)&&(O=D=E=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(V,`projectionMatrix`,e.projectionMatrix),k.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(V,B.setFromMatrixPosition(e.matrixWorld)),le.logarithmicDepthBuffer&&k.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(V,i,`bindMatrix`),k.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(V,`boneTexture`,e.boneTexture,de))}i.isBatchedMesh&&(k.setOptional(V,i,`batchingTexture`),k.setValue(V,`batchingTexture`,i._matricesTexture,de),k.setOptional(V,i,`batchingIdTexture`),k.setValue(V,`batchingIdTexture`,i._indirectTexture,de),k.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(V,`batchingColorTexture`,i._colorsTexture,de));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ce.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(V,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(V,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&_e.refreshFogUniforms(A,a),_e.refreshMaterialUniforms(A,r,N,M,g.state.transmissionRenderTarget[e.id]),dw.upload(V,yt(v),A,de)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dw.upload(V,yt(v),A,de),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(V,`center`,i.center),k.setValue(V,`modelViewMatrix`,i.modelViewMatrix),k.setValue(V,`normalMatrix`,i.normalMatrix),k.setValue(V,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,S),tt.bind(n,S)}}return S}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=me.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,_=we;if(c!==null&&(h=pe.get(c),(_=Te).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*oe()),_.setMode(V.LINES)):_.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*oe()),i.isLineSegments?_.setMode(V.LINES):i.isLineLoop?_.setMode(V.LINE_LOOP):_.setMode(V.LINE_STRIP)}else i.isPoints?_.setMode(V.POINTS):i.isSprite&&_.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)y0(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),_.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ce.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pe.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),g=ye.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ct(a,n,e),r.add(a)}else ct(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){U.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(){ft.stop()}function dt(){ft.start()}let ft=new v7;function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||te.intersectsSprite(e)){r&&re.setFromMatrixPosition(e.matrixWorld).applyMatrix4(z);let t=he.update(e),i=e.material;i.visible&&h.push(e,t,i,n,re.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||te.intersectsObject(e))){let t=he.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),re.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),re.copy(e.boundingSphere.center)),re.applyMatrix4(e.matrixWorld).applyMatrix4(z)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,re.z,o)}}else i.visible&&h.push(e,t,i,n,re.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function mt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),R===!0&&be.setGlobalState(y.clippingPlanes,n),r&&H.viewport(E.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new lv(1,1,{generateMipmaps:!0,type:ce.has(`EXT_color_buffer_half_float`)||ce.has(`EXT_color_buffer_float`)?gg:lg,minFilter:cg,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:C0.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),(A=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),ae&&Se.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),R===!0&&be.setGlobalState(y.clippingPlanes,r),gt(e,n,r),de.updateMultisampleRenderTarget(a),de.updateRenderTargetMipmap(a),ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,_t(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(de.updateMultisampleRenderTarget(a),de.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function vt(e,t,n){t.isScene!==!0&&(t=ie);let r=U.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=ge.getParameters(e,i.state,a,t,n),c=ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?W:fe).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return bt(e,s),u}else s.uniforms=ge.getUniforms(e),e.onBeforeCompile(s,y),u=ge.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=be.uniform),bt(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function yt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dw.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bt(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}ft.setAnimationLoop(function(e){lt&&lt(e)}),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){lt=e,rt.setAnimationLoop(e),e===null?ft.stop():ft.start()},rt.addEventListener(`sessionstart`,ut),rt.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=ye.get(e,v.length),g.init(t),v.push(g),z.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),te.setFromProjectionMatrix(z,w1,t.reversedDepth),ne=this.localClippingEnabled,R=be.init(this.clippingPlanes,ne),h=ve.get(e,_.length),h.init(),_.push(h),rt.enabled===!0&&rt.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,y.sortObjects)}pt(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(P,F),(ae=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1)&&Se.addToRenderList(h,e),this.info.render.frame++,R===!0&&be.beginShadows();let n=g.state.shadowsArray;xe.render(n,e,t),R===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)ht(r,i,e,n[t]);ae&&Se.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];mt(h,e,r,r.viewport)}}else i.length>0&&ht(r,i,e,t),ae&&Se.render(e),mt(h,e,t);C!==null&&S===0&&(de.updateMultisampleRenderTarget(C),de.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),et.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],R===!0&&be.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let xt=V.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=U.get(e);if(s.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(V.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)de.setupRenderTarget(e);else if(s.__hasExternalTextures)de.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);de.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&de.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(ee).multiplyScalar(N).floor(),D.copy(I).multiplyScalar(N).floor(),O=L;if(n!==0&&(i=xt),H.bindFramebuffer(V.FRAMEBUFFER,i)&&r&&H.drawBuffers(e,i),H.viewport(E),H.scissor(D),H.setScissorTest(O),a){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o)for(let r=0;r<e.textures.length;r++){let i=U.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!le.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!le.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s),V.readPixels(t,n,r,i,Ee.convert(c),Ee.convert(l),a))}finally{let e=C===null?null:U.get(C).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!le.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!le.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,d),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s),V.readPixels(t,n,r,i,Ee.convert(l),Ee.convert(u),0);let f=C===null?null:U.get(C).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,f);let p=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await b0(V,p,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,d),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.deleteBuffer(d),V.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;de.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()};let St=V.createFramebuffer(),Ct=V.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(y0(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ee.convert(t.format),_=Ee.convert(t.type),v;t.isData3DTexture?(de.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(de.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(de.setTexture2D(t,0),v=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(V.UNPACK_ROW_LENGTH),b=V.getParameter(V.UNPACK_IMAGE_HEIGHT),x=V.getParameter(V.UNPACK_SKIP_PIXELS),S=V.getParameter(V.UNPACK_SKIP_ROWS),C=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,l),V.pixelStorei(V.UNPACK_SKIP_ROWS,u),V.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,o,s,f,p,o,s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,St),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ct);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,o,s,f,p,o,s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(V.UNPACK_ROW_LENGTH,y),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(V.UNPACK_SKIP_PIXELS,x),V.pixelStorei(V.UNPACK_SKIP_ROWS,S),V.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&de.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?de.setTextureCube(e,0):e.isData3DTexture?de.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?de.setTexture2DArray(e,0):de.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,H.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return w1}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=C0._getDrawingBufferColorSpace(e),t.unpackColorSpace=C0._getUnpackColorSpace()}},xE=new Z;function SE(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;xE.copy(t),xE[r]=0,xE.normalize();let l=.5*o/(o+s),u=1-xE.angleTo(e)/c;return Math.sign(xE[n])===1?u*l:s/(o+s)+l+l*(1-u)}var CE=class e extends d3{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Z,c=new Z,l=new Z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=SE(m,c,`z`,`y`,i,n),f[a+1]=1-SE(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-SE(m,c,`z`,`y`,i,n),f[a+1]=1-SE(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-SE(m,c,`x`,`z`,i,e),f[a+1]=SE(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-SE(m,c,`x`,`z`,i,e),f[a+1]=1-SE(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-SE(m,c,`x`,`y`,i,e),f[a+1]=1-SE(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=SE(m,c,`x`,`y`,i,e),f[a+1]=1-SE(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function wE(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new C4,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=TE(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=TE(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function TE(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new f4(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var EE=class extends o6{constructor(){super();let e=new d3;e.deleteAttribute(`uv`);let t=new Sx({side:1}),n=new Sx,r=new C5(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new c3(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new g6(e,n,6),o=new f2;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new c3(e,eD(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new c3(e,eD(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new c3(e,eD(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new c3(e,eD(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new c3(e,eD(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new c3(e,eD(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function eD(e){return new Cx({color:0,emissive:0xffffff,emissiveIntensity:e})}var tD=new WeakMap;function nD(e,t,n=.44){if(t?.isWebGLRenderer){if(!tD.has(t)){let e=new EE,n=new _9(t),r=n.fromScene(e,.035);tD.set(t,r),e.dispose(),n.dispose()}e.environment=tD.get(t).texture,e.environmentIntensity=n}}function rD(e,t){let n=new vx(1,1,9,5),r=n.attributes.position;for(let n=0;n<r.count;n++){let i=r.getX(n)+.5,a=r.getY(n),o=t+.64*i*i+a*(.42+.21*i),s=e*(.19+.71*i-.17*i**5*a*a);r.setXYZ(n,s*Math.cos(o),s*Math.sin(o),e*((.2-.079*i)*a+.09*(.25-a*a)))}return n.computeVertexNormals(),n}function iD(e,t,n){if(typeof document>`u`)return;let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);if(!i)return;n(i);let a=new T6(r);return a.colorSpace=v1,a.anisotropy=4,a}function aD(e,t,n,r,i,a,o,s=`#e6ebec`){let c=iD(512,96,e=>{e.fillStyle=s,e.font=`bold 78px monospace`,e.textAlign=`center`,e.fillText(t,256,75,502)});if(!c)return;let l=new c3(new vx(a,o),new c4({map:c,transparent:!0,depthWrite:!1}));return l.position.set(n,r,i),e.add(l),l}function oD(){let e=iD(1024,1024,e=>{e.fillStyle=`#20272b`,e.fillRect(0,0,1024,1024),e.strokeStyle=`#788282`,e.lineWidth=2,e.strokeRect(9,9,1006,1006);for(let t=0;t<26;t++){e.save(),e.translate(20+t*233%975,10+t*127%996),e.rotate(t%4*Math.PI/2);for(let n=0;n<9;n++){let r=n*6,i=60+t*31%137;e.strokeStyle=n%3?`#424b50`:`#384344`,e.lineWidth=2.2,e.beginPath(),e.moveTo(0,r),e.lineTo(i-n*2,r),e.lineTo(i+59-n*2,r+59),e.lineTo(i+124,r+59),e.stroke(),e.fillStyle=`#99875f`,e.fillRect(i+124,r+57,4,4)}e.restore()}for(let t=0;t<104;t++){let n=23+t*223%946,r=41+t*277%917;e.fillStyle=`#a5b0b5`,e.font=`9px monospace`,e.fillText(`R`+(17+t),n,r-4);for(let i=0;i<t%6+1;i++){let a=n+i*9;e.fillStyle=`#9d9a8a`,e.fillRect(a,r,5,12),e.fillStyle=t%2?`#0e1010`:`#63544c`,e.fillRect(a,r+3,5,6)}}for(let t=0;t<84;t++)for(let n of[18,999])e.fillStyle=`#aba692`,e.fillRect(13+t*12,n,6,5)});return new Sx({color:e?0xffffff:2238765,map:e||null,metalness:.28,roughness:.46})}function sD(){let e=iD(512,256,e=>{e.fillStyle=`#3e4246`,e.fillRect(0,0,512,256);for(let t=0;t<18;t++)for(let n=0;n<28;n++){let r=(n+t%2*.5)*19,i=t*16;e.beginPath();for(let t=0;t<6;t++)e.lineTo(r+8*Math.sin(t*Math.PI/3),i+8*Math.cos(t*Math.PI/3));e.closePath(),e.fillStyle=`#090a0b`,e.fill(),e.strokeStyle=`#67696b`,e.lineWidth=.8,e.stroke()}});return new Sx({color:e?0xffffff:2171429,map:e||null,roughness:.56,metalness:.52})}function cD(e){let t=iD(768,768,t=>{t.fillStyle=e?`#514f4b`:`#292723`,t.fillRect(0,0,768,768);for(let n=0;n<42;n++)for(let r=0;r<42;r++){if(r>=13&&r<29&&n>=13&&n<29)continue;let i=15+18*r,a=15+18*n;e?(t.fillStyle=`#aba180`,t.fillRect(i-6,a-6,12,12),t.fillStyle=`#0f1012`,t.fillRect(i-5,a-5,10,10)):(t.fillStyle=`#956438`,t.fillRect(i-6,a-6,13,12),t.fillStyle=`#efc981`,t.fillRect(i-5,a-4,10,7),t.fillStyle=`#fff2be`,t.fillRect(i-3,a-4,6,3))}});return new Sx({color:t?0xffffff:0xc5a66f,map:t||null,roughness:.36,metalness:.68})}var lD=3158841,uD=4738132,dD=1052950,fD=1842466,pD=9146522,mD=0xc6ccd5,hD=0xbc7646,gD=Math.PI/2;function _D(e){let t=e.name.startsWith(`be quiet!`),n=e.name.startsWith(`MSI`),r=e.name.startsWith(`Seasonic`);return{depth:t?415:e.capacity>=1e3?400:r?360:376,brand:t?`be quiet!`:e.name.split(` `)[0].toUpperCase(),model:e.name.slice(t?10:e.name.indexOf(` `)+1),accent:t?0xf58331:n?0xe85447:r?6002908:0xf4c551,bars:t||n}}function vD(e,t,n){let r=new i8(e.map(([e,t])=>new X(e,t))),i=new r8(e.map(([e,n])=>new X(e*t,n*t)));return r.holes.push(i),new hx(r,{depth:n,bevelEnabled:!1})}function yD(e,t,n=0,r=0,i=0){let a=new r6;return a.name=t,a.position.set(n,r,i),e.add(a),a}function bD(e){let t=new Map,n=(n,r,i,a,o)=>{t.has(o)||t.set(o,new Sx({color:o,metalness:[pD,mD,hD].includes(o)?.78:o===fD?.06:.39,roughness:o===mD?.26:o===fD?.72:.43}));let s=new c3(n,t.get(o));return s.position.set(r,i,a),e.add(s),s},r=(e,t,r,i,a,o,s,c=0)=>n(c?new CE(i,a,o,1,c):new d3(i,a,o),e,t,r,s),i=(e,t,r,i,a,o,s=32)=>n(new tb(i,i,a,s).rotateX(gD),e,t,r,o);return{add:n,box:r,disc:i,ring:(e,t,r,i,a,o)=>n(new bx(i,a,6,64),e,t,r,o),screw:function(e,t,n,a=6){i(e,t,n-1,a+2,2,dD),i(e,t,n,a,3,pD);for(let i of[-.4,gD-.4])r(e,t,n+1.6,a*1.45,a*.32,.8,dD).rotation.z=i}}}function xD(e){let t=new Map;for(let n of e.children){if(n.isGroup){xD(n);continue}if(n.material.map)continue;let e=n.material;t.has(e)||t.set(e,[]);let r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();n.updateMatrix(),t.get(e).push(r.applyMatrix4(n.matrix))}for(let t of[...e.children])t.isMesh&&!t.material.map&&(e.remove(t),t.geometry.dispose());for(let[n,r]of t){let t=new c3(wE(r),n);e.add(t),r.forEach(e=>e.dispose())}}function SD(){let e=new r6;e.name=`Power rocker`;let{box:t,ring:n}=bD(e);t(0,0,0,47,78,18,dD,5);for(let e of[-1,1])t(0,e*18,9,44,39,9,lD,3).rotation.x=e*.16;return t(0,18,14.4,3.5,14,1.4,mD).rotation.x=.16,n(0,-18,14.4,7,1.6,mD).rotation.x=-.16,e}function CD(e,t){let n=yD(e,`Exhaust grille`,0,0,t/2),{box:r,disc:i,add:a,ring:o,screw:s}=bD(n);r(0,-4,-32,386,241,6,dD);for(let e=-16;e<=16;e++)r(e*11,0,-17,4,203,16,e%5==0?pD:uD);for(let e=0;e<9;e++)r(-175+e*9,-50,-14,4,70,10,hD);let c=vD(Array.from({length:6},(e,t)=>[10.1*Math.sin(t*Math.PI/3),10.1*Math.cos(t*Math.PI/3)]),.78,5);for(let e=-6;e<=6;e++)for(let t=-10;t<=10;t++){let n=(t+e%2*.5)*17.32,r=e*15-4;Math.abs(n)>175||Math.abs(n+83)<86&&Math.abs(r-15)<61||Math.abs(n-107)<45&&Math.abs(r-12)<62||a(c,n,r,-3,uD)}for(let e of[-1,1]){r(0,-4+e*116,0,403,29,8,lD,3),r(e*193,-4,0,21,212,8,lD,3),r(0,-4+e*128,3,389,2,2,pD);for(let t of[111,-118])i(e*180,t,4,10,4,dD),o(e*180,t,6,8,1.6,pD)}let l=bD(yD(n,`AC inlet`,-83,15,0));l.box(0,0,-10,164,111,10,fD,7),l.box(0,0,-3,153,103,7,dD,5),l.box(0,0,1,148,99,5,lD,5);let u=[[-59,-41],[59,-41],[59,21],[40,42],[-40,42],[-59,21]];l.add(vD(u,.84,11),0,0,3,dD),l.add(vD(u,.91,3),0,0,14,uD),l.add(vD(u,.78,2),0,0,16,fD),l.box(0,-1,4,99,53,2,dD),l.box(0,24,4,77,16,2,dD);for(let e=-1;e<=1;e++)l.box(e*30,e?-7:12,9,10,20,9,fD,1),l.box(e*30,e?-7:12,16,5,15,14,mD,1);for(let e of[-67,67])l.screw(e,0,6,4);r(107,12,0,84,116,12,fD,6),r(107,12,7,74,104,9,uD,5),r(107,12,13,63,94,6,dD,5);for(let e of[78,136])r(e,12,17,4,89,6,lD,1);for(let e of[-138,54])s(e,-119,5,4);r(-83,-56,4,131,20,4,dD,2),aD(n,`AC INPUT`,-83,-56,6.5,103,14)}function wD(e,t){let n=yD(e,`Intake fan`,0,125,0);n.rotation.x=-gD;let{add:r,disc:i,ring:a,box:o,screw:s}=bD(n),c=t.bars?155:149;i(0,0,-43,c+7,7,dD,64);for(let e=0;e<9;e++)r(rD(c,2*e*Math.PI/9),0,0,-25,uD);i(0,0,-21,44,33,fD),a(0,0,-3,37,2,pD);let l=new i8,u=t.depth/2-4;l.moveTo(-202,-u),l.lineTo(202,-u),l.lineTo(202,u),l.lineTo(-202,u),l.closePath();let d=new r8;d.absarc(0,0,c,0,2*Math.PI,!0),l.holes.push(d),r(new hx(l,{depth:5,bevelEnabled:!1,curveSegments:32}),0,0,-4,lD),a(0,0,1,c,5,dD),a(0,0,3,c+6,1.7,pD);for(let e of[-1,1]){for(let t of[-1,1])s(174*e,(u-18)*t,3,7);for(let t=-6;t<=6;t++)o(178*e,t*16,2,21,6,2,dD,1)}if(t.bars)for(let e=-10;e<=10;e++)o(e*14,0,7,6,2*Math.sqrt(c**2-(e*14)**2),7,uD,2);else{for(let e=0;e<4;e++)o(0,0,5,6,2*c,6,uD,2).rotation.z=Math.PI*(e+.5)/4;for(let e=0;e<8;e++)a(0,0,10,38+e*15,2.1,pD)}i(0,0,10,36,9,dD),a(0,0,15,31,2.2,t.accent),aD(n,t.brand,0,0,16,52,12)}function TD(e,t,n){for(let r of[-1,1]){let i=yD(e,`Rating plate`,r*205,0,0);i.rotation.y=r*gD;let{box:a,screw:o}=bD(i),s=t.depth;a(0,-4,-5,s,260,10,lD,4);for(let e of[-1,1]){a(0,-4+e*118,1,s-5,10,4,uD,2);for(let t of[-1,1])o(e*(s/2-22),t*96-4,2)}a(0,-4,1,s-66,150,4,dD,5),a(0,-4,4,s-76,140,4,fD,4);for(let e=0;e<6;e++)a(s/2-70-e*13,-4,7,6,126,2,e===0?t.accent:uD).rotation.z=-.25;a(-s/2+61,-4,7,6,111,2,t.accent),aD(i,t.brand,-36,31,7.8,144,22),aD(i,t.model,-36,-8,7.8,155,41),aD(i,n.capacity+` W`,-36,-49,7.8,102,17,`#b5b9be`)}}function ED(e,t){let n=yD(e,`Modular sockets`,0,0,-t/2);n.rotation.y=Math.PI;let{box:r,screw:i}=bD(n);r(0,-4,0,403,253,8,lD,4);for(let e of[-1,1])for(let t of[-1,1])i(182*e,105*t-4,5,6);for(let[e,t,i]of[[79,`MOTHERBOARD`,[[-55,9],[80,5]]],[0,`CPU / PCIe`,[[-135,4],[-45,4],[45,4],[135,4]]],[-80,`SATA / PERIPHERAL`,[[-120,3],[-40,3],[40,3],[120,3]]]]){aD(n,t,0,e-33,5,152,15);for(let[t,n]of i){r(t,e,10,n*16+9,42,16,dD,2),r(t,e+23,13,17,6,12,uD,1);for(let i=0;i<n;i++)for(let a of[-1,1]){let o=t+(i-(n-1)/2)*16;r(o,e+a*8,18,13,13,3,uD),r(o,e+a*8,20,10,10,2,dD),r(o,e+a*8,21,4,4,1,pD)}}}}function eO(e){let t=_D(e),n=new r6,{box:r}=bD(n);r(0,-26,-16,401,218,t.depth-36,dD,7),r(0,-132,0,410,10,t.depth,lD,3);let i=yD(n,`Base`,0,-137,0);i.rotation.x=gD;let a=bD(i);for(let e of[-1,1]){a.box(0,e*142,1,374,7,3,uD,1);for(let t of[-1,1])a.screw(e*177,t*163,3)}return a.box(0,0,1,285,184,2,fD,3),aD(i,e.name,0,49,2.4,241,29),aD(i,e.capacity+` W`,0,2,2.4,129,32),aD(i,`AC INPUT    /    DC OUTPUT`,0,-48,2.4,207,15),wD(n,t),TD(n,t,e),ED(n,t.depth),CD(n,t.depth),xD(n),n}var tO,nO;function rO(e,{switchInstalled:t=!0}={}){nO!==e.name&&(tO=eO(e),nO=e.name);let n=tO.clone();if(n.traverse(e=>{e.isMesh&&(e.geometry=e.geometry.clone(),e.material=e.material.clone(),e.material.map&&(e.material.map=e.material.map.clone()))}),n.name=e.name,t){let t=SD();t.position.set(107,12,_D(e).depth/2+21),t.rotation.x=.23,n.add(t)}return n}var iO=1645088,aO=592396,oO=4408913,sO=0xbac1c6,cO=0xe4b45d,lO=0xeeeae4,uO=2652852,dO=0xd43931,fO=6988588;function pO(e,t){if(e===5){let e=rO(t);return e.scale.setScalar(.006),e}let n=new r6,r=t.name,i=t.kind,a=t.variant||0,o=/AMD|Radeon/.test(r),s=r.includes(`Arc`),c=r.includes(` FE`),l=o?dO:s?uO:c?fO:[0xec5a37,3577542,9857750,2665874][a%4],u=new Map;function d(e,t,r,i,a){u.has(a)||u.set(a,a.isMaterial?a:new Sx({color:a,metalness:a===sO||a===cO?.74:.18,roughness:.42}));let o=new c3(e,u.get(a));return o.position.set(t,r,i),n.add(o),o}let f=(e,t,n,r,i,a,o=iO,s=0)=>d(s?new CE(r,i,a,2,s):new d3(r,i,a),e,t,n,o),p=(e,t,n,r,i,a)=>d(new tb(r,r,i,40).rotateX(Math.PI/2),e,t,n,a),m=(e,t,n,r,i,a)=>d(new bx(r,i,8,48),e,t,n,a),h=(e,t=iO,n=.035)=>d(new xx(new ub(e.map(e=>new Z(...e))),32,n,8),0,0,0,t),g=(e,t,n,r,i,a,o)=>{let s=d(new yx(1,28,18),e,t,n,o);return s.scale.set(r,i,a),s};function _(e,t,r,i,a,o,s=`#eee`){if(typeof document>`u`)return;let c=document.createElement(`canvas`);c.width=768,c.height=100;let l=c.getContext(`2d`);if(!l)return;l.font=`bold 82px Arial`,l.fillStyle=s,l.textAlign=`center`,l.fillText(e,384,80,744);let u=new T6(c);u.colorSpace=v1;let d=new c3(new vx(a,o),new c4({map:u,transparent:!0}));d.position.set(t,r,i),i<0&&(d.rotation.y=Math.PI),n.add(d)}function v(e,t,n,r,i=oO,a=aO){p(e,t,n,r,.09,aO);for(let a=0;a<9;a++)d(rD(r,a*Math.PI*2/9),e,t,n+.078,i);m(e,t,n+.065,r*.97,r*.035,a),p(e,t,n+.1,r*.25,.08,iO),p(e,t,n+.15,r*.13,.035,i)}function y(e,t,n){for(let r=0;r<e;r++)r!==8&&f((r-e/2)*.05,t,n,.036,.13,.02,cO)}function b(e,t,n){for(let r of[-e,e])for(let e of[-t,t])p(r,e,n,.044,.02,sO),p(r,e,n+.013,.018,.01,aO)}if(e===0||t.integrated){let e=o?1.7:1.98;if(f(0,0,0,1.75,e,.09,2253643,.04),f(0,0,.102,1.48,e-.28,.15,sO,.07),t.socket===`AM5`)for(let e of[-1,1])for(let t of[-.44,.44])f(t,.72*e,.18,.17,.17,.03,2377522),f(.71*e,t,.18,.17,.17,.03,2377522);for(let e=0;e<20;e++)for(let n=0;n<20;n++)(e<6||n<6||e>13||n>13)&&f((e-9.5)*.078,(n-9.5)*.078,-.06,.055,.055,t.socket===`AM4`?.18:.025,cO);for(let e of[-1,1])for(let t=0;t<5;t++)f(e*.811,.22-t*.11,.061,.049,.059,.031,cO);_(t.socket||``,0,-.42,.186,.46,.07,`#555`),_(t.integrated?`iGPU`:o?`RYZEN`:`intel CORE`,0,.08,.184,1.3,.21,`#27282a`),_(r.split(` `).at(-1),0,-.24,.185,1,.11,`#333`)}else if(e===1){let e=t.size===`ATX`?3.6:2.92,n=/ASRock|PLUS/.test(r)?sO:oO;f(0,0,0,2.87,e,.08,oD());for(let e=0;e<12;e++){p(-.82+e*.103,1.005,.11,.036,.105,sO),p(-.84,.16+e*.069,.114,.031,.105,sO),f(1.275,.25+e*.066,.108,.12,.058,.124,aO);for(let t of[1.25,1.3])f(t,.25+e*.066,.172,.033,.031,.012,oO)}for(let e=0;e<13;e++)f(-1.14,.065+e*.095,.273,.41,.045,.07,iO);for(let e=0;e<5;e++)f(.83,-.95+e*.078,.255,.44,.032,.03,oO).rotation.z=.23;p(-.64,-.485,.105,.15,.088,aO),p(-.64,-.485,.16,.123,.055,sO),m(-.64,-.485,.19,.095,.008,oO),_(t.socket,-.3,.54,.3,.55,.103);for(let e=0;e<4;e++)f(.48+e*.195,1.286,.19,.097,.109,.19,sO);for(let t=0;t<7;t++)f(-1.18+t*.25,-e/2+.16,.115,.2,.12,.123,aO);b(1.32,e/2-.12,.055),f(-.3,.53,.13,.85,.84,.17,sO),f(-.3,.53,.24,.64,.65,.09,aO),f(-1.14,.58,.24,.45,1.53,.41,n,.04);for(let e=0;e<4;e++)f(.48+e*.195,.52,.16,.112,1.57,.23,e%2?oO:iO);for(let e=0;e<12;e++)f(-.83+e*.096,1.18,.13,.073,.21,.15,n);for(let e=0;e<t.slots;e++)f(-.48,-.23-e*.44,.15,1.55,.19,.12,n),f(-.48,-.43-e*.44,.135,1.61,.105,.19,aO);f(.82,-.81,.11,.82,.84,.2,n),_(r.split(` `).slice(1,3).join(` `),-.48,-.23,.223,1.29,.1),_(r.split(` `)[0],.82,-.8,.22,.72,.135)}else if(e===2){let e=r.includes(`RGB`);for(let t of[-.42,.42]){f(0,t,0,3,.72,.12,iO,.04),y(55,t-.36,.06);for(let e=0;e<14;e++)f(-1.34+e*.203,t,.09,.075,.49,.057,oO).rotation.z=-.37;f(0,t,.13,1.86,.38,.04,aO),f(0,t+.325,.025,2.95,.095,.16,e?6737663:oO,.023),_(r.split(` `).slice(0,2).join(` `),0,t,.16,1.63,.18)}}else if(e===3){let e=t.length/80,n=t.length>310?.76:.53;f(0,0,0,e,1.53,n,c?sO:iO,.1),f(0,0,n/2,e-.12,1.3900000000000001,.04,aO,.04),f(-e/2-.035,0,0,.065,1.68,n+.05,sO),f(-.36,-.765,-n/2,1.55,.22,.05,2304545),y(28,-.765-.065,-n/2+.042);for(let t=0;t<30;t++)f(-e*.46+t*e*.032,0,n/2+.042,.017,1.33,.04,oO);if(c)for(let e of[-1,1])f(0,0,n/2+.09,.13,2,.08,sO,.025).rotation.z=e*.74;if(o||s)for(let t of[-1,1])for(let r=0;r<3;r++)f(t*(e/2-.18-r*.086),-.57,n/2+.09,.037,.34,.03,s?uO:dO).rotation.z=t*.53;let r=e>3.94?3:2,i=Math.min(.67,(e-.15)/(2*r));for(let t=0;t<r;t++)v((t-(r-1)/2)*(e/r),0,n/2+.1,i,oO,s?uO:iO);f(0,.725,n/2+.04,e*.91,.05,.06,c?sO:o?dO:s?uO:oO),_(o?`RADEON`:s?`intel ARC`:`GEFORCE RTX`,0,-.18,-n/2-.015,2,.24)}else if(e===4||i===`nvme`){f(0,0,0,3,.82,.085,1975852);for(let e=0;e<22;e++)e!==5&&f(-1.48,-.337+e*.032,0,.19,.022,.081,cO);for(let e=0;e<4;e++)f(-1.05+.65*e,0,.095,.58,.68,.124,aO);m(1.4,0,.06,.08,.017,cO),f(-.1,0,.175,2.52,.57,.02,iO),_(r,-.14,.045,.19,2.32,.18),f(-.1,-.17,.19,2.3,.04,.015,/Samsung/.test(r)?dO:uO)}else if(e===6){let e=t.size===`ATX`?3.94:3.24;f(0,0,0,1.93,e,3.41,iO,.06),f(-.97,0,0,.028,e-.27,3.03,3423042),f(0,e/2,0,1.6,.042,2.38,sD());for(let t of[-1,1])for(let n of[-1,1])p(-1,t*(e/2-.21),n*1.42,.051,.046,sO).rotation.y=Math.PI/2;for(let t=0;t<3;t++)f(-.53+.24*t,e/2,1.44,.145,.043,.072,aO);if(p(.63,e/2,1.44,.098,.04,oO).rotation.x=Math.PI/2,r.includes(`North`))for(let t=0;t<12;t++)f(-.826+t*.15,0,1.74,.086,e-.14,.11,0xb67a46,.01);else{for(let t=-1;t<=1;t++)v(0,t*e*.302,1.72,e*.144,oO,r.includes(`Pop`)?9227511:iO);for(let t=0;t<36;t++)f(-.889+t*.051,0,1.915,.012,e-.05,.02,oO).rotation.z=r.includes(`Meshify`)?.08:0}for(let t of[-1,1])f(t*.72,-e/2,0,.27,.18,2.9,aO)}else if(e===7&&t.rad){f(-.55,.32,0,2.68,1.31,.36,iO,.07);for(let e of[-1,1])v(-.55+e*.645,.32,.22,.606);for(let e of[0,.16])h([[.77,.62+e,0],[1.9,.47+e,0],[1.8,-.91+e,.12],[1.13,-.86+e,.16]],aO,.058);p(.85,-.77,.16,.45,.42,iO),m(.85,-.77,.38,.4,.03,uO),_(r.split(` `)[0],.85,-.77,.39,.7,.135)}else if(e===7){let e=/D15|Peerless/.test(r),t=/D15|U9/.test(r);for(let t=0;t<36;t++)f(0,-.9+t*.053,0,2,.027,e?1.97:.94,sO);for(let t=0;t<6;t++)p(-.8+t*.32,-1,0,.072,e?2:1,0xcca477);f(0,-1.14,0,1,.2,.76,sO),f(0,0,e?1.08:.54,1.86,1.86,.26,t?0xdbb99a:oO,.09),v(0,0,e?1.24:.7,.88,t?8733998:iO)}else if(i===`fans`){let e=a>1?3:1;for(let t=0;t<e;t++){let e=t*1.93;f(e,0,0,1.91,1.91,.35,a===1?0xdec19f:iO,.09),v(e,0,.2,.88,a===1?7419177:oO,a>1?7460332:aO)}}else if(i===`hdd`||i===`sata`||i===`portable`||i===`optical`){let e=i===`optical`?2.36:1.68;f(0,0,0,2.48,e,i===`hdd`?.49:.26,i===`hdd`?sO:iO,.09);let t=i===`hdd`?.26:.14;if(i===`hdd`&&(p(-.36,0,t,.74,.035,lO),b(1.1,.68,t)),i===`portable`&&a&&m(1,.57,t,.14,.035,dO),i===`portable`&&!a)for(let n=0;n<14;n++)f(-1.07+n*.16,0,t,.06,e-.1,.05,oO);f(0,0,t+.05,1.8,.68,.04,i===`hdd`?lO:aO),_(r.split(` `)[0],0,.06,t+.08,1.49,.26,i===`hdd`?`#333`:`#fff`),f(0,-.17,t+.078,1.57,.048,.015,l)}else if(i===`screen`){let e=a===3?4.45:3.48;f(0,.36,0,e,2,.15,iO,.055),f(0,.36,.082,e-.1,1.88,.025,1057592);for(let t=0;t<20;t++)f(0,.07+Math.sin(t*.2)*.44,.11+t*.001,e*.63,.013,.005,l).rotation.z=.18-t*.013;_(r.split(` `)[0],0,-.619,.095,.47,.044),f(0,-.79,-.15,.19,1.24,.23,a===2?sO:iO);for(let e of[-1,1])f(e*.43,-1.35,0,.92,.085,.18,a===2?sO:iO).rotation.y=-e*.48}else if(i===`keys`){let e=[15,18,14,22][a],t=a===2?5:6;f(0,0,0,e*.2+.13,t*.2+.13,.15,iO,.065);for(let n=0;n<t;n++)for(let r=0;r<e;r++)!n&&r>=4&&r<=9||f((r-(e-1)/2)*.2,(n-(t-1)/2)*.2,.14,.18,.18,.16,r===0&&n===t-1?l:n%2?oO:3487292,.025);f((6.5-(e-1)/2)*.2,-(t-1)*.1,.14,1.18,.18,.16,oO,.02)}else if(i===`mouse`){g(0,0,0,.72,1.22,.58,iO);for(let e of[-1,1])g(e*.31,.53,.27,.323,.64,.23,a===2?lO:oO);g(0,.54,.49,.095,.24,.105,aO),a===1&&(h([[0,1,0],[0,1.64,0],[.5,1.94,0]]),f(-.66,.11,.14,.18,.65,.27,iO,.07)),_(a===2?`R`:`G`,0,-.55,.55,.36,.28)}else if(i===`headset`){h([[-1,.03,0],[-.93,.96,0],[0,1.53,0],[.93,.96,0],[1,.03,0]],a===1?5655461:iO,.112);for(let e of[-1,1])g(e*.99,-.16,0,.43,.68,.5,oO),g(e*.73,-.16,0,.28,.66,.48,aO),m(e*.99,-.16,.46,.24,.037,l);h([[-1,-.37,.32],[-.81,-.84,.77],[-.18,-.98,1]],iO,.05)}else if(i===`speakers`)for(let e of[-1,1])a?f(e,0,0,1.44,2.23,1.28,7817010,.05):g(e,0,0,.88,.87,.81,iO),p(e,a?-.32:0,.77,.56,.15,aO),p(e,a?-.32:0,.86,.36,.04,a?oO:cO),a&&p(e,.66,.69,.21,.11,aO);else if(i===`mic`){f(0,-1.21,0,1.35,.13,1.13,aO,.07),h([[-.63,.3,0],[-.59,-.87,0],[0,-1.12,0],[.59,-.87,0],[.63,.3,0]],oO,.062),f(0,.28,0,.9,1.84,.85,a===2?sO:iO,.35);for(let e=0;e<14;e++)m(0,.32+e*.047,0,.45,.018,a===0?dO:oO).rotation.x=Math.PI/2;p(0,-.23,.43,.139,.065,oO)}else if(i===`camera`){f(0,-.58,0,1.48,.25,.82,iO,.06),f(0,0,0,a===0?2.41:1.22,1,.73,iO,.24);for(let e=0;e<3;e++)p(0,0,.39+e*.07,.47-e*.13,.12,[oO,aO,1521498][e]);a===2&&m(0,0,.41,.58,.072,lO)}else if(i===`pad`){for(let e of[-1,1])g(+e,-.15,0,.53,.97,.41,a?lO:iO).rotation.z=e*.26;f(0,.26,0,2.32,1,.69,a?lO:iO,.29);for(let e of[-1,1])p(e===-1&&!a?-.96:e*.47,e===-1&&!a?.36:-.14,.43,.217,.17,aO);for(let e=0;e<4;e++)p(1+.22*Math.cos(e*1.57),.35+.22*Math.sin(e*1.57),.43,.092,.09,[dO,fO,uO,cO][e])}else if(i===`paste`)f(0,0,0,1.79,.42,.42,lO,.18),f(0,0,.18,1.35,.39,.12,l,.04),f(-1.27,0,0,.96,.16,.16,aO),f(-1.7,0,0,.09,.56,.44,iO),f(1.05,0,0,.48,.17,.17,iO),_(r.split(` `)[1],0,0,.25,1.13,.21);else if(i===`strip`)for(let e=0;e<3;e++){m(0,0,e*.14,.92,.05,iO);for(let t=0;t<18;t++)p(.92*Math.cos(t*.349),.92*Math.sin(t*.349),e*.14+.05,.05,.05,[dO,uO,fO][t%3])}else if(i===`mat`)f(0,0,0,a?4:2.1,1.83,.04,iO,.018),p(a?1.8:.86,-.73,.03,.083,.02,fO);else if(i===`ups`){f(0,0,0,1.3,2.36,2.76,iO,.1),p(0,.48,1.39,.17,.025,fO),_(`APC`,0,-.21,1.39,.65,.23),_(t.detail.split(` · `)[0],0,.14,1.39,.67,.1);for(let e=0;e<9;e++)f(0,-.42-e*.074,1.39,1,.031,.02,aO)}else if(i===`support`)f(0,0,0,a?2.8:.15,a?.29:1.8,.21,iO),f(.25,a?0:.63,.05,.61,.17,.4,oO),f(0,a?-.14:-.91,0,a?2.8:.65,.06,.5,a?uO:aO);else if(i===`hub`||i===`capture`&&a===2){f(0,0,0,2.26,1.26,.44,iO,.12);for(let e=0;e<5;e++)for(let t of[-1,1])f(e*.39-.78,t*.54,.21,.23,.15,.13,aO);_(r.split(` `)[0],0,0,.23,1.36,.24)}else{f(0,0,0,2.24,1.15,.065,1975845),y(20,-.57,.015),f(-1.13,0,0,.085,1.63,.5,sO),f(.05,0,.15,1.81,.91,.23,i===`audio`&&!a?dO:iO,.045);for(let e=0;e<10;e++)f(.11+e*.087,0,.28,.035,.81,.07,oO);for(let e=0;e<(i===`nic`?1:i===`audio`?5:i===`usb`?4:2);e++)f(-1.22,.43-e*.216,0,.25,.16,.29,i===`wifi`?cO:oO);if(i===`wifi`)for(let e of[-1,1])f(-1.57+e*.23,.61,0,.095,1.81,.14,aO,.04).rotation.z=-e*.2;_(r.split(` `)[0],-.43,0,.28,.76,.14)}return n}function mO(e){let t=new Set;e.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material),e.material.map&&t.add(e.material.map))}),t.forEach(e=>e.dispose())}var hO;function gO(e,t,n){hO??=new bE({alpha:!0,antialias:!0});let r=hO.domElement;e.append(r);let i=new o6,a=new w5(-2,2,1,-1,.01,100);nD(i,hO),i.add(new m5(0xffffff,0xd5cbb6,2.1));let o=new E5(0xffffff,2.7);o.position.set(4,5,7),i.add(o);let s=pO(t,n),c=new fv().setFromObject(s);s.position.sub(c.getCenter(new Z)),i.add(s);let l=c.getSize(new Z).length()*.55,u=t===6?-.74:t===5?.56:.34,d=t===5?.49:.24,f;function p(){let e=r.clientWidth/r.clientHeight;a.top=-(a.bottom=-l/Math.min(1,e)),a.right=-(a.left=-a.top*e),a.position.set(12*Math.sin(u)*Math.cos(d),12*Math.sin(d),12*Math.cos(u)*Math.cos(d)),a.lookAt(0,0,0),a.updateProjectionMatrix(),hO.render(i,a)}let m=()=>{r.clientHeight&&(hO.setPixelRatio(Math.min(devicePixelRatio,2)),hO.setSize(r.clientWidth,r.clientHeight,!1),p())},h=new ResizeObserver(m);return h.observe(r),m(),r.onpointerdown=e=>{r.setPointerCapture(e.pointerId),f=[e.clientX,e.clientY,u,d]},r.onpointermove=e=>{f&&(u=f[2]-(e.clientX-f[0])*.013,d=l0.clamp(f[3]+(e.clientY-f[1])*.015,-1.5,1.5),p())},r.onpointerup=r.onpointercancel=()=>f=null,()=>{h.disconnect(),r.onpointermove=r.onpointerdown=null,mO(s),hO.renderLists.dispose()}}function _O(e,t,n){let r=new bE({alpha:!0,antialias:!0}),i=r.domElement;e.prepend(i);let a=new o6,o=new w5(-3,3,3,-3,.1,90);nD(a,r,.32),a.add(new m5(0xffffff,0xffe4bf,1.65));for(let[e,t,n,r]of[[3,6,4,2.3],[-4,1,3,1.1],[2,2,-4,2]]){let i=new E5(0xfff8ee,r);i.position.set(e,t,n),a.add(i)}let s=2697509,c=1447444,l=4802884,u=0xadaea4,d=0xe2ded2,f=0xff632c,p=new Map,m=Array.from({length:8},()=>new r6);a.add(...m);let h=6;function g(e,t,n,r,i,a=0,o=0,s=0){p.has(t)||p.set(t,t.isMaterial?t:new Sx({color:t,metalness:.29,roughness:.56,emissive:t===f?0xb33100:0}));let c=new c3(e,p.get(t));return c.position.set(n,r,i),c.rotation.set(a,o,s),m[h].add(c),c}let _=(e,t,n,r,i,a,o=s,c=0)=>g(c?new CE(r,i,a,2,c):new d3(r,i,a),o,e,t,n),v=(e,t,n,r,i,a,o=0)=>g(new tb(r,r,i,40).rotateX(Math.PI/2),a,e,t,n,0,o),y=(e,t,n,r,i,a,o=0)=>g(new bx(r,i,10,64),a,e,t,n,0,o);function b(e,t,n,r,i,a,o=`white`){let s=document.createElement(`canvas`);s.width=512,s.height=96;let c=s.getContext(`2d`);c.fillStyle=o,c.font=`bold 78px Arial`,c.textAlign=`center`,c.fillText(e,256,78,502);let l=new T6(s);l.colorSpace=v1,g(new vx(i,a),new c4({map:l,transparent:!0}),t,n,r)}function x(e,t=.024,n=c){g(new xx(new ub(e.map(e=>new Z(...e))),28,t,8),n,0,0,0)}_(0,0,-.94,4,4.2,.14,s,.035);for(let e of[-1,1]){_(0,e*2.06,0,4.14,.13,2.06,s,.035),_(e*2,0,0,.13,4.14,2.04,s,.025);for(let t of[-1,1])_(e*1.69,-2.19,t*.73,.38,.16,.37,c,.03),v(e*1.992,t*1.99,1.031,.043,.016,l),v(e*1.992,t*1.99,1.041,.019,.01,c)}_(-.23,2.131,0,3.05,.015,1.61,sD());for(let e=0;e<59;e++)_(-1.71+e*.051,2.143,0,.016,.01,1.6,l);for(let e=0;e<3;e++)_(1.69,2.13,.46-e*.23,.085,.022,.158,c);g(new tb(.088,.088,.022,30),f,1.69,2.136,-.42);for(let e=0;e<10;e++)_(-1.89,-.92+e*.157,.14,.115,.105,1.55,l);function S(e,t,n,r,i){let a=m[h].children.length;_(0,0,0,2*r,2*r,.15,c,.055),v(0,0,.085,r*.96,.04,l);for(let e=0;e<9;e++)g(rD(r,e*2*Math.PI/9),5856095,0,0,.13);y(0,0,.153,.89*r,.036,9714978),y(0,0,.18,.89*r,.019,f),y(0,0,.172,.82*r,.008,0xffc294),v(0,0,.16,.29*r,.084,s),v(0,0,.206,.205*r,.014,l),y(0,0,.218,.21*r,.007,f);for(let e of[-1,1])for(let t of[-1,1])v(e*.86*r,t*.86*r,.083,.026,.02,l);let o=new fy().makeRotationY(i).setPosition(e,t,n);m[h].children.slice(a).forEach(e=>e.applyMatrix4(o))}_(2.071,0,0,.045,4.09,1.94,c);for(let e of[-1.31,0,1.31])S(2.13,e,0,.65,Math.PI/2);for(let e of[-1,1])_(2.18,0,e*.87,.29,4.21,.26,s,.03),_(2.18,e*2.055,0,.29,.14,1.83,s,.025);S(-1.79,1.31,.15,.54,Math.PI/2);for(let e of[-.34,.95])S(1.77,e,.06,.63,-Math.PI/2);_(.01,-1.072,.01,3.87,.045,1.96,l);for(let e=0;e<30;e++)_(.18+e*.05,-1.043,.14,.024,.01,1.37,c);_(1,-1.57,.94,1.89,.91,.11,s);for(let e=0;e<26;e++)_(.38+e*.052,-1.565,1,.024,.53,.015,c);h=1,_(-.5,.395,-.68,2.72,2.76,.09,oD());for(let e=0;e<26;e++){let t=-1.73+e*.097;_(t,.38,-.628,.009,2.62,.01,l);for(let e=0;e<6;e++)_(t,-.82+e*.48,-.612,.042,.065,.025,e%2?u:c)}for(let e=0;e<9;e++)_(-1.14+e*.13,1.57,-.52,.105,.21,.2,l),v(-1.17+e*.13,1.378,-.507,.046,.15,u),v(-1.32,.24+e*.12,-.508,.044,.16,d);_(-1.6,.91,-.46,.37,1.49,.37,l,.028);for(let e=0;e<17;e++)_(-1.61,.39+e*.073,-.262,.33,.034,.075,s);_(.48,-.48,-.5,.56,.53,.23,l);for(let e=0;e<8;e++)_(.48,-.69+e*.06,-.362,.52,.031,.055,s);for(let e=0;e<3;e++)_(-.95,-.85+e*.19,-.536,1.56,.074,.16,e===1?l:c);for(let e=0;e<8;e++)x([[.77,.99-e*.043,-.41],[1.15,.98-e*.043,.05],[1.35,.96-e*.043,-.24],[1.36,.95-e*.043,-.89]],.019,e%2?c:l);for(let e of[-1,1])for(let t=0;t<12;t++)_(.76+e*.035,.68+t*.062,-.542,.043,.045,.13,c);v(.06,-.6,-.6,.165,.06,c),v(.06,-.6,-.556,.14,.04,u),y(.06,-.6,-.53,.126,.009,d);for(let e=0;e<8;e++)_(-1.73+e*.103,-.924,-.54,.072,.062,.075,e%2?u:s);h=0,_(-.73,.913,-.526,.996,.959,.146,c),_(-.73,.913,-.42,.883,.866,.12,u,.025),_(-.73,.913,-.33,.798,.786,.08,4219210),_(-.73,.913,-.26,.714,.701,.1,d,.046),b(`RYZEN`,-.73,.91,-.201,.59,.148,`#323842`);for(let e of[-1,1])for(let t of[-1,1])v(-.73+e*.446,.91+t*.419,-.435,.033,.034,u);h=2;for(let e=0;e<4;e++){let t=-.025+e*.182;_(t,.9,-.524,.123,1.569,.174,c);for(let e of[-1,1])_(t,.9+e*.75,-.417,.117,.083,.08,u);if(e%2){_(t,.9,-.313,.106,1.367,.433,l,.02),_(t,.9,-.084,.079,1.332,.053,f,.022);for(let e=0;e<12;e++)_(t-.056,.334+e*.098,-.275,.017,.036,.313,c)}}h=4,_(-.753,.163,-.45,1.374,.254,.093,s,.018);for(let e=0;e<4;e++)_(-1.21+e*.297,.163,-.389,.245,.194,.048,c);b(`NVMe`,-.808,.16,-.359,.507,.115),v(-.14,.163,-.38,.042,.047,u),h=3,_(-.413,-.326,.122,2.956,.52,1.528,c,.045),_(-.413,-.057,.126,2.91,.045,1.461,l,.018);for(let e=0;e<27;e++)_(-1.73+e*.097,-.029,.13,.052,.019,1.21,s);for(let e=0;e<59;e++)_(-1.79+e*.047,-.34,.894,.019,.276,.028,u);_(-.43,-.323,.933,2.94,.415,.064,s,.025),_(-1.151,-.153,.971,1.316,.022,.019,f),b(`GEFORCE RTX`,-.854,-.337,.972,1.639,.158);for(let e=0;e<8;e++)_(.452+e*.067,-.322,.977,.029,.259,.02,l).rotation.z=-.37;for(let e=0;e<6;e++)x([[.049+e*.045,-.3,.93],[.06+e*.045,-.35,1.075],[.103+e*.045,-.724,1.081],[.16+e*.045,-.93,.85],[.24+e*.045,-1.19,.65]],.021,e%2?s:l);h=7;for(let e=0;e<22;e++)_(-.73,.42+e*.047,.12,1.05,.025,.65,u);for(let e of[-1,1])for(let t of[-1,1])v(-.73+e*.4,.91+t*.4,.13,.045,.72,l);S(-.73,.91,.51,.55,0);for(let e of m){let t=new Map;for(let n of e.children){n.updateMatrix();let e=n.geometry.index?n.geometry.toNonIndexed():n.geometry;e.applyMatrix4(n.matrix),t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(e)}e.clear();for(let[n,r]of t)e.add(new c3(wE(r),n))}function C(e){let t=m[5];if(t.userData.model===e||(mO(t),t.clear(),t.userData.model=e,!e))return;let n=rO(e);n.rotation.y=-Math.PI/2,n.position.set(-.95,-1.56,.07),n.scale.set(.00424,.00332,1.82/(_D(e).depth+62)),t.add(n)}C(_m[5][0]);let w=[[-.93,1.08,-.19],[-1.54,.48,-.25],[.51,1,-.05],[-1.74,-.32,1],[-.15,.155,-.355],[-1.59,-1.54,1],[2.28,1.37,.15],[-.73,.91,.73]],T=.56,E=.29,D=1,O=!1,k,A,j=0,M=[[-.18,.38,1.9],[-.77,.32,.45],[.95,.53,1.25],[-.72,-.4,1.29],[.37,.07,1.6],[-.66,-.48,.82],[0,0,0],[-.48,.42,3.3]],N=new Map;function P(){let e=new Map([[8,[-.7,-.76,-.36,1.2]],[9,[1.42,.55,-.62,.71]],[10,[.99,-1.55,1.03,1.02]],[11,[.01,1.74,.3,2.13]],[12,[1.35,-.56,-.52,.65]],[15,[.92,-.91,.82,.4]]]),t=0;for(let n=16;n<=20;n++)L[n]?.detail.startsWith(`PCIe`)&&e.set(n,[-1.09,-.66-t++*.14,.05,1.55]);L[7]?.rad&&e.set(7,[-.44,1.24,.31,2.15]),L[13]&&e.set(13,[1.74,.18,.84,.57]);for(let[t,n]of N)e.has(t)&&n.userData.model===L[t]||(a.remove(n),mO(n),N.delete(t));for(let[t,[n,r,i,o]]of e){if(!L[t])continue;let e=N.get(t);if(!e){e=pO(t,L[t]),e.userData.model=L[t];let n=o/new fv().setFromObject(e).getSize(new Z).x;e.scale.setScalar(n),(t===11||t>=16)&&(e.rotation.x=-Math.PI/2),a.add(e),N.set(t,e)}e.userData.anchor=[n,r,i]}}let F=m.map(e=>new fv().setFromObject(e).getCenter(new Z)),ee=m.map(e=>new fv().setFromObject(e).getSize(new Z).length());r.setSize(210,146,!1),m.forEach((e,t)=>{m.forEach(t=>t.visible=t===e);let s=ee[t]*.45;o.top=s,o.bottom=-s,o.left=-s*1.44,o.right=-o.left,o.position.copy(F[t]).add(new Z(t===2?8:5,5,10)),o.lookAt(F[t]),o.updateProjectionMatrix(),r.render(a,o),n(t,i.toDataURL())});let I=!1,L=[],te=!1,R=e.querySelector(`#pin`);function ne(){if(k=e.clientWidth,A=e.clientHeight,!k||!A)return;let t=I&&L[j],n=D*(t?Math.min(k,A)/(ee[j]*1.32):Math.min(k/6.5,A/6.35)/(O?1.31:1));o.left=-(o.right=k/n/2),o.bottom=-(o.top=A/n/2),m.forEach((e,n)=>{e.visible=t?n===j:!!L[n]&&(n!==7||te||j===7||O),e.position.set(...O&&!t?M[n]:[0,0,0])}),L[3]?.integrated&&(m[3].visible=!1),L[7]?.rad&&(m[7].visible=!1);for(let[e,t]of N){let[e,n,r]=t.userData.anchor;t.position.set(e,n,r+(O?1.12:0))}m[3].position.x+=1.88*(m[3].scale.x-1);let i=t?F[j].clone().multiply(m[j].scale).add(m[j].position):new Z(.1,-.05,0);o.position.set(12*Math.sin(T)*Math.cos(E),12*Math.sin(E),12*Math.cos(T)*Math.cos(E)).add(i),o.lookAt(i),o.updateProjectionMatrix(),r.render(a,o),R.hidden=!!t||!L[j]||te;let s=e.querySelector(`svg.lines`);if(R.hidden){s.innerHTML=``;return}let c=new Z(...w[j]).multiply(m[j].scale).add(m[j].position).project(o),l=(1+c.x)*k/2,u=(1-c.y)*A/2,d=l<k*.56,f=d?k*.06:k*.94,p=Math.max(65,Math.min(A-75,u+(u<A/2?-1:1)*A*.11));R.style.left=f-(d?0:R.offsetWidth)+`px`,R.style.top=p+`px`,s.innerHTML=`<path d="M${f} ${p} H${(f+l)*.5} L${l} ${u}"/><circle cx="${l}" cy="${u}" r="11"/><circle cx="${l}" cy="${u}" r="4"/>`}let z=new ResizeObserver(()=>{r.setPixelRatio(Math.min(devicePixelRatio,2)),r.setSize(e.clientWidth,e.clientHeight),ne()});z.observe(e);let B;return i.onpointerdown=e=>{B=[e.clientX,e.clientY,T,E],i.setPointerCapture(e.pointerId)},i.onpointermove=e=>{B&&(T=B[2]-(e.clientX-B[0])*.009,E=l0.clamp(B[3]+(e.clientY-B[1])*.009,-1.22,1.22),ne())},i.onpointerup=e=>{if(B&&Math.hypot(e.clientX-B[0],e.clientY-B[1])<5){let n=i.getBoundingClientRect(),r=new d7;r.setFromCamera({x:2*(e.clientX-n.left)/n.width-1,y:1-2*(e.clientY-n.top)/n.height},o);let s=r.intersectObjects([...m.filter(e=>e.visible),...N.values()])[0];if(s){let e=s.object;for(;e.parent!==a;)e=e.parent;t(m.includes(e)?m.indexOf(e):[...N].find(([,t])=>t===e)[0])}}B=null},i.onpointercancel=()=>B=null,{update:function(t,n,r){if(t===`home`&&(T=.56,E=.29,D=1),(t===`plus`||t===`minus`)&&(D=l0.clamp(D*(t===`plus`?1.15:1/1.15),.65,2.3)),t===`spread`&&(O=!O,I=!1),t===`solo`&&(I=!I,O=!1),t===`assembled`&&(I=O=!1),e.dataset.mode=I?`solo`:O?`spread`:`assembled`,t===`select`){te=n<0,j=te?0:n,L=bm(r),P(),C(L[5]),te&&(I=!1),e.dataset.mode=I?`solo`:O?`spread`:`assembled`,m[3].scale.x=(L[3]?.length||227.2)/285,m[1].scale.y=L[1]?.size===`ATX`?1.07:1,m[6].scale.x=L[6]?.size===`mATX`?.94:1,m[2].scale.z=L[2]?.ddr===4?1.14:1,m[7].scale.z=(L[7]?.height||158)/158;for(let e of[0,3,4])for(let t of m[e].children)if(t.material.map){let n=t.material.map.image.getContext(`2d`);n.clearRect(0,0,512,96),n.fillText(e===3?L[3]?.name.includes(`Radeon`)?`RADEON`:L[3]?.name.includes(`Arc`)?`INTEL ARC`:`GEFORCE RTX`:e===4?L[4]?.name.split(` `)[0]||``:L[0]?.socket.startsWith(`AM`)?`RYZEN`:`CORE`,256,78,502),t.material.map.needsUpdate=!0}}ne()},dispose(){z.disconnect(),mO(a),r.dispose(),i.remove()}}}var vO=e=>e.errors.length?e.errors.length+` fit or power warning`+(e.errors.length===1?``:`s`):e.count<8?e.count+` / 8 installed`:`Basic checks passed`,yO=(e,t)=>e==null?`—`:e+` `+t;function bO(e,t){let[n,,r,i,,a]=e.parts;return{"Parts total":t(e.cost),"Selected extras":e.parts.slice(8).filter(Boolean).length,"Desk setup":t(e.parts.reduce((t,n,r)=>t+(om(r)===4&&n?e.prices[n.name]??n.price:0),0)),"CPU cores / threads":n?n.cores+` / `+n.threads:`—`,"System memory":yO(r?.gb,`GB`),"Video memory":i?.integrated?`Shared`:yO(i?.vram,`GB`),"Internal storage":yO(e.storage,`TB`),"Free M.2 SSD slots":e.freeSlots??`—`,"Estimated load":yO(e.load,`W`),"PSU capacity":yO(a?.capacity,`W`),"Power margin":yO(e.spare,`W`),"GPU vendor PSU target":yO(i?.recommended,`W`),"GPU space left":yO(e.clearance,`mm`),"Cooler space left":yO(e.height,`mm`)}}function xO(e,t,n,r,i){let a=t=>e.prices[t.name]??t.price,o=[[`Part`,`Model`,`Specification`,r],...e.parts.map((e,t)=>t>=8&&!e?null:[uh[t],e?.name||`Missing`,e?vm[t](e):``,e?n.local(a(e)):``]).filter(Boolean),[],...Object.entries(t),[`Budget `+r,n.local(i)],[`ECB 2026-12-24`,r+` per USD`,n.rate],[`Status`,vO(e)],...e.errors.map(e=>[`Warning`,e.message]),[`Notes`,`Example or custom prices. Estimated load includes 75 W overhead plus applicable add-ons. Verify specifications before purchase.`]],s=document.createElement(`a`);s.download=`pc-lab.csv`,s.href=URL.createObjectURL(new Blob([o.map(e=>e.map(e=>`"`+String(e).replaceAll(`"`,`""`)+`"`).join(`,`)).join(`\r
`)],{type:`text/csv`})),s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3)}var SO={key:0},CO={id:`modes`},wO={class:`zoom`},TO=[`id`,`title`,`onClick`],EO=[`title`],ek={id:`caption`},tk={id:`metrics`},nk={__name:`Viewer`,props:{page:String,current:Number},emits:[`select`,`thumbnail`],setup(e,{emit:t}){let n=e,r=t,i=_r(),a=_r(!1),o=_r(!1),s=yd(()=>[[`Est. load`,yO(Tm.value.load,`W`)],[`PSU margin`,yO(Tm.value.spare,`W`)],[`GPU space`,yO(Tm.value.clearance,`mm`)],[`Cooler space`,yO(Tm.value.height,`mm`)]]),c;function l(){if(n.page===`assembly`)return;let e=n.page===`build`;c?.update(`select`,e?-1:n.current,e?Y.parts:ym)}function u(e){e.key===`Escape`&&!document.querySelector(`dialog[open]`)&&(o.value=!1)}return xo(()=>{try{c=_O(i.value,e=>r(`select`,e),(e,t)=>r(`thumbnail`,e,t)),l(),document.fonts?.ready.then(()=>c?.update(`redraw`))}catch{a.value=!0}document.addEventListener(`keydown`,u)}),fa([()=>n.page,()=>n.current,()=>Y.parts],()=>{o.value=!1,l()},{flush:`post`}),wo(()=>{document.removeEventListener(`keydown`,u),c?.dispose(),c=null}),(t,n)=>(K(),q(`section`,{id:`stage`,ref_key:`stage`,ref:i,"aria-label":`3D component viewer`,"data-mode":`assembled`,class:ie({big:o.value,fallback:a.value})},[a.value?(K(),q(`p`,SO,`WebGL is unavailable. Use the parts index below.`)):gu(``,!0),J(`div`,CO,[J(`button`,{id:`assembled`,onClick:n[0]||=e=>G(c).update(`assembled`)},` Assembled `),J(`button`,{id:`explode`,onClick:n[1]||=e=>G(c).update(`spread`)},`Exploded`),J(`button`,{id:`solo`,onClick:n[2]||=e=>G(c).update(`solo`)},`Isolate`)]),n[6]||=J(`svg`,{class:`lines`,"aria-hidden":`true`},null,-1),J(`button`,{id:`pin`,title:`Inspect this component`,onClick:n[3]||=e=>G(c).update(`solo`)},W(G(cm)[e.current][0])+` ↗ `,1),J(`div`,wO,[(K(),q(wl,null,cs([[`plus`,`Zoom in`,`Plus`],[`minus`,`Zoom out`,`Minus`],[`home`,`Reset camera`,`RotateCcw`]],([e,t,n])=>J(`button`,{key:e,id:e,title:t,onClick:t=>G(c).update(e)},[fu(Ch,{name:n},null,8,[`name`])],8,TO)),64)),J(`button`,{id:`full`,title:o.value?`Exit expanded view`:`Expand view`,onClick:n[4]||=e=>o.value=!o.value},[fu(Ch,{name:o.value?`Minimize`:`Maximize`},null,8,[`name`])],8,EO)]),J(`div`,ek,[fu(Ch,{name:`Rotate3d`}),n[5]||=hu(` Drag to rotate`,-1)]),J(`div`,tk,[(K(!0),q(wl,null,cs(s.value,([e,t])=>(K(),q(`div`,{key:e},[hu(W(e),1),J(`b`,null,W(t),1)]))),128))])],2))}},rk={class:`kicker`},ik={class:`sub`},ak={class:`lead`},ok={class:`gloss`},sk={class:`actions`},ck={__name:`FieldGuide`,props:{current:Number},emits:[`select`,`navigate`],setup(e,{emit:t}){let n=e,r=t,i=yd(()=>cm[n.current]);return(t,n)=>(K(),q(`article`,null,[J(`div`,rk,[n[2]||=J(`b`,null,null,-1),hu(` Lesson `+W(G(lh)(e.current))+` / 08`,1)]),J(`h1`,{class:ie(`n`+e.current)},W(G(uh)[e.current]),3),J(`div`,ik,W(G(dh)[e.current]),1),J(`p`,ak,W(i.value[2]),1),J(`div`,ok,[(K(!0),q(wl,null,cs(i.value[3],([e,t])=>(K(),q(`div`,{key:e},[J(`strong`,null,W(e),1),J(`span`,null,W(t),1)]))),128))]),J(`div`,sk,[J(`button`,{class:`primary`,id:`next`,onClick:n[0]||=t=>e.current===7?r(`navigate`,`build`):r(`select`,e.current+1)},[hu(W(e.current===7?`Build a PC`:`Next lesson`),1),fu(Ch,{name:`ArrowRight`})]),J(`button`,{id:`practicePart`,onClick:n[1]||=e=>r(`navigate`,`assembly`)},[n[3]||=hu(` Assembly `,-1),fu(Ch,{name:`ArrowUpRight`})])])]))}},lk={class:`row actions`},uk={key:0},dk={scope:`row`},fk={key:0},pk={class:`fine`},mk={__name:`BuildReport`,emits:[`close`],setup(e,{emit:t}){let n=t,r=yd(()=>Y.saved&&xm(Y.saved.parts,Y.saved.prices)),i=yd(()=>bO(Tm.value,eh)),a=yd(()=>{let e=r.value&&bO(r.value,eh),t=Object.entries(i.value).map(([t,n])=>[t,n,e?.[t]]);return Tm.value.parts.forEach((e,n)=>{let i=r.value?.parts[n],a=n<8?`Missing`:`—`;(n<8||e||i)&&t.push([uh[n],e?.name??a,i?.name??a])}),t});function o(){oh(Y.saved.parts,Y.saved.prices),n(`close`)}return(e,t)=>(K(),su(Eh,{title:r.value?`Compare builds`:`Build report`,onClose:t[2]||=e=>n(`close`)},{default:ra(()=>[J(`div`,lk,[J(`button`,{id:`snapshot`,class:`primary`,onClick:t[0]||=(...e)=>G(ah)&&G(ah)(...e)},W(r.value?`Replace saved build`:`Save for comparison`),1),r.value?(K(),q(`button`,{key:0,id:`restore`,onClick:o},`Restore saved`)):gu(``,!0),J(`button`,{id:`download`,class:`link`,onClick:t[1]||=e=>G(xO)(G(Tm),i.value,G(Em),G(Y).currency,G(Y).budget)},` Export CSV `)]),J(`p`,null,W(G(vO)(G(Tm)))+` · `+W(G(eh)(Math.abs(G(Y).budget-G(Tm).cost)))+` `+W(G(Y).budget>=G(Tm).cost?`under`:`over`)+` budget `,1),(K(!0),q(wl,null,cs(G(Tm).errors,e=>(K(),q(`p`,{class:`warning`,key:e.message},W(e.message),1))),128)),J(`table`,null,[J(`thead`,null,[J(`tr`,null,[t[3]||=J(`th`,null,`Measure`,-1),r.value?(K(),q(`th`,uk,`Saved`)):gu(``,!0),t[4]||=J(`th`,null,`Current`,-1)])]),J(`tbody`,null,[(K(!0),q(wl,null,cs(a.value,([e,t,n])=>(K(),q(`tr`,{key:e},[J(`th`,dk,W(e),1),r.value?(K(),q(`td`,fk,W(n),1)):gu(``,!0),J(`td`,{class:ie({changed:r.value&&t!==n})},W(t),3)]))),128))])]),J(`p`,pk,` Load estimate = CPU allowance (`+W(G(yO)(G(Tm).parts[0]?.watts,`W`))+`) + reference graphics power (`+W(G(yO)(G(Tm).parts[3]?.watts,`W`))+`) + 75 W base + `+W(G(Tm).optionalWatts)+` W for add-ons and pumps. CPU allowances use AMD package budgets or Intel maximum turbo power. Actual draw depends on settings and workload. GPU maker recommendations are separate. `,1),t[5]||=J(`p`,{class:`fine`},` Before buying, verify BIOS support, memory profiles, cooling performance, PSU connectors and cable space. A 240 mm radiator is modeled on top except in the Q300L, where it reduces front clearance. Check available headers, expansion lanes and fan mounts. Model shapes are illustrative. `,-1)]),_:1},8,[`title`]))}},hk={class:`item`},gk=[`value`],_k=[`id`,`value`],vk={__name:`Prices`,emits:[`close`],setup(e,{emit:t}){let n=t,r=Tm.value.parts.map((e,t)=>({p:e,i:t})).filter(({p:e,i:t})=>e&&Tm.value.parts.findIndex(t=>t?.name===e.name)===t);function i(e){let t=e.target.elements,i=t.budget.valueAsNumber;i!==Em.value.local(Y.budget)&&(Y.budget=Em.value.usd(i));for(let{p:e,i:n}of r){let r=t[`cost`+n].valueAsNumber;r!==Em.value.local(th(e))&&(Y.prices[e.name]=Em.value.usd(r))}n(`close`)}return(e,t)=>(K(),su(Eh,{title:`Budget & prices`,onClose:t[0]||=e=>n(`close`)},{default:ra(()=>[J(`p`,null,` Enter store quotes in `+W(G(Y).currency)+`. ECB rates from 24 Dec 2026. Defaults are examples, excluding shipping, tax and software. Edits follow each model. `,1),J(`form`,{onSubmit:wp(i,[`prevent`])},[J(`label`,hk,[t[1]||=hu(`Budget `,-1),J(`input`,{id:`budget`,type:`number`,min:`0`,max:`999999999999`,step:`.01`,required:``,value:G(Em).local(G(Y).budget)},null,8,gk)]),(K(!0),q(wl,null,cs(G(r),({p:e,i:t})=>(K(),q(`label`,{key:e.name,class:`item`},[hu(W(e.name),1),J(`input`,{id:`cost`+t,type:`number`,min:`0`,max:`999999999999`,step:`.01`,required:``,value:G(Em).local(G(th)(e))},null,8,_k)]))),128)),t[2]||=J(`button`,{class:`primary`},`Apply prices`,-1)],32)]),_:1}))}},yk={class:`row`},bk={class:`controls`},xk=[`title`],Sk=[`value`,`title`],Ck={class:`row budget`},wk={class:`row verdict`},Tk={class:`groups`},Ek=[`id`,`onClick`],eA=[`id`,`onClick`],tA={class:`actions`},nA={__name:`Builder`,props:{section:{},sectionModifiers:{}},emits:function(e,t){return!e||!t?e||t:d(e)&&d(t)?e.concat(t):s({},hs(e),hs(t))}([`select`,`assemble`],[`update:section`]),setup(e,{emit:t}){let n=t,r=oc(e,`section`),i=_r(null),a=new Intl.DisplayNames([`en`],{type:`currency`});function o(){Y.saved||ah(),i.value=`report`}function s(e){oh(e),i.value=null}return(e,t)=>(K(),q(wl,null,[J(`article`,null,[J(`div`,yk,[t[11]||=J(`h1`,null,`Your build`,-1),J(`div`,bk,[ia(J(`select`,{id:`currency`,"aria-label":`Currency`,title:G(a).of(G(Y).currency),"onUpdate:modelValue":t[0]||=e=>G(Y).currency=e},[(K(!0),q(wl,null,cs(Object.keys(G(Sm)),e=>(K(),q(`option`,{key:e,value:e,title:G(a).of(e)},W(e),9,Sk))),128))],8,xk),[[_p,G(Y).currency]]),J(`button`,{id:`reset`,class:`link`,onClick:t[1]||=e=>i.value=`reset`},`Reset`)])]),J(`div`,Ck,[J(`button`,{id:`prices`,onClick:t[2]||=e=>i.value=`prices`},[hu(W(G(eh)(G(Tm).cost))+` / `+W(G(eh)(G(Y).budget))+` `,1),fu(Ch,{name:`ArrowUpRight`})]),J(`span`,null,W(G(eh)(Math.abs(G(Y).budget-G(Tm).cost)))+` `+W(G(Tm).cost>G(Y).budget?`over`:`left`),1)]),J(`small`,null,W(G(Y).currency)+` · Example prices · ECB 24 Dec 2026. Select total to edit.`,1),J(`div`,wk,[J(`strong`,null,W(G(vO)(G(Tm))),1),G(nh)?(K(),q(`button`,{key:0,id:`undo`,class:`link`,onClick:t[3]||=(...e)=>G(ch)&&G(ch)(...e)},` Undo `)):gu(``,!0)]),(K(!0),q(wl,null,cs(G(Tm).errors,e=>(K(),q(`p`,{key:e.message,class:`warning`},W(e.message),1))),128)),J(`div`,Tk,[(K(!0),q(wl,null,cs(G(am),(e,t)=>(K(),q(`button`,{key:t,id:`group`+t,class:ie({selected:r.value===t}),onClick:e=>r.value=t},W(e)+W(t?` · `+G(Tm).parts.filter((e,n)=>e&&G(om)(n)===t).length:``),11,Ek))),128))]),J(`small`,null,W(r.value?`Optional add-ons`:`Core components`)+` · Use 3D ↗ in the list to inspect a model.`,1),(K(!0),q(wl,null,cs(G(Tm).parts,(e,t)=>(K(),q(`button`,{key:t,id:`pick`+t,class:ie([`part`,{off:r.value!==G(om)(t),bad:G(Tm).errors.some(e=>e.a===t||e.b===t)}]),onClick:e=>n(`select`,t)},[J(`span`,null,W(G(cm)[t]?.[0]??G(uh)[t]),1),J(`b`,null,W(e?.name||`Choose model`),1),J(`span`,null,W(e?G(eh)(G(th)(e)):`+`),1),fu(Ch,{name:`ChevronRight`})],10,eA))),128)),J(`div`,tA,[J(`button`,{id:`summary`,class:`primary`,onClick:t[4]||=e=>i.value=`report`},[hu(W(G(Y).saved?`Compare builds`:`Build report`),1),fu(Ch,{name:`ArrowUpRight`})]),J(`button`,{id:`saveBuild`,onClick:o},W(G(Y).saved?`Update saved`:`Save build`),1),J(`button`,{id:`startAssembly`,onClick:t[5]||=e=>n(`assemble`)},`Assemble →`)])]),i.value===`reset`?(K(),su(Eh,{key:0,title:`Reset build`,onClose:t[8]||=e=>i.value=null},{default:ra(()=>[J(`button`,{id:`starter`,class:`item`,onClick:t[6]||=e=>s(G(ym))},` Restore starter build `),J(`button`,{id:`empty`,class:`item`,onClick:t[7]||=e=>s(G(ym).map(()=>null))},` Remove all parts `)]),_:1})):gu(``,!0),i.value===`prices`?(K(),su(vk,{key:1,onClose:t[9]||=e=>i.value=null})):gu(``,!0),i.value===`report`?(K(),su(mk,{key:2,onClose:t[10]||=e=>i.value=null})):gu(``,!0)],64))}},rA={key:0},iA={__name:`Preview`,props:{index:Number,part:Object},setup(e){let t=e,n=_r(),r=_r(!1),i;return xo(()=>{try{i=gO(n.value,t.index,t.part)}catch{r.value=!0}}),wo(()=>i?.()),(e,t)=>(K(),q(`div`,{ref_key:`host`,ref:n,id:`replica`},[r.value?(K(),q(`span`,rA,`3D preview requires WebGL 2.`)):gu(``,!0)],512))}},aA={class:`actions`},oA={class:`row filter`},sA={id:`options`},cA=[`id`,`onClick`],lA=[`id`,`aria-label`,`onClick`],uA={key:0},dA={__name:`PartPicker`,props:{index:Number},emits:[`close`],setup(e,{emit:t}){let n=e,r=t,i=_r(``),a=_r(!1),o=_r(`default`),s=_r(null),c=yd(()=>_m[n.index].map((e,t)=>{let r=Y.parts.slice();r[n.index]=t;let i=xm(r,Y.prices);return{p:e,n:t,projected:i,details:vm[n.index](e),delta:i.cost-Tm.value.cost,warnings:i.errors.filter(e=>e.a===n.index||e.b===n.index)}})),l=yd(()=>{let e=i.value.trim().toLowerCase(),t=c.value.filter(t=>(!a.value||!t.warnings.length)&&(t.p.name+` `+t.details).toLowerCase().includes(e));return o.value!=="default"&&t.sort((e,t)=>(th(e.p)-th(t.p))*(o.value===`low`?1:-1)),t});function u(e){sh(n.index,e),r(`close`)}return(t,n)=>(K(),su(Eh,{title:s.value?.p.name??G(uh)[e.index],onClose:n[6]||=e=>r(`close`)},{default:ra(()=>[s.value?(K(),q(wl,{key:0},[fu(iA,{index:e.index,part:s.value.p},null,8,[`index`,`part`]),n[7]||=J(`small`,null,`Drag to rotate · illustrative 3D model`,-1),J(`p`,null,W(s.value.details),1),J(`small`,null,`Build total `+W(G(eh)(s.value.projected.cost))+W(s.value.projected.cost>G(Y).budget?` · over budget`:``),1),(K(!0),q(wl,null,cs(s.value.warnings,e=>(K(),q(`p`,{class:`warning`,key:e.message},W(e.message),1))),128)),J(`div`,aA,[J(`button`,{class:`primary`,id:`install`,onClick:n[0]||=e=>u(s.value.n)},` Use for `+W(G(eh)(G(th)(s.value.p))),1),J(`button`,{id:`back`,onClick:n[1]||=e=>s.value=null},`Back to list`)])],64)):(K(),q(wl,{key:1},[ia(J(`input`,{id:`search`,type:`search`,placeholder:`Search models or specs`,"aria-label":`Search models or specs`,"onUpdate:modelValue":n[2]||=e=>i.value=e},null,512),[[pp,i.value]]),J(`div`,oA,[J(`label`,null,[ia(J(`input`,{id:`fits`,type:`checkbox`,"onUpdate:modelValue":n[3]||=e=>a.value=e},null,512),[[mp,a.value]]),n[8]||=hu(` Hide new conflicts`,-1)]),ia(J(`select`,{id:`sort`,"aria-label":`Sort models`,"onUpdate:modelValue":n[4]||=e=>o.value=e},[...n[9]||=[J(`option`,{value:`default`},`Catalog order`,-1),J(`option`,{value:`low`},`Lowest price`,-1),J(`option`,{value:`high`},`Highest price`,-1)]],512),[[_p,o.value]])]),J(`div`,sA,[(K(!0),q(wl,null,cs(l.value,t=>(K(),q(`div`,{class:`option`,key:t.n},[J(`button`,{id:`model`+t.n,class:ie([`item`,{picked:G(Y).parts[e.index]===t.n}]),onClick:e=>u(t.n)},[J(`div`,null,[hu(W(G(Y).parts[e.index]===t.n?`✓ `:``)+W(t.p.name),1),J(`small`,null,W(t.details),1),J(`small`,null,`Build `+W(G(eh)(t.projected.cost))+` `+W(t.delta?`(`+(t.delta>0?`+`:``)+G(eh)(t.delta)+`)`:``)+W(t.projected.load?` · ~`+t.projected.load+` W`:``)+W(t.projected.cost>G(Y).budget?` · over budget`:``),1),(K(!0),q(wl,null,cs(t.warnings,e=>(K(),q(`p`,{key:e.message,class:`warning`},W(e.message),1))),128))]),J(`b`,null,W(G(eh)(G(th)(t.p))),1)],10,cA),J(`button`,{id:`inspect`+t.n,class:`inspect`,"aria-label":`Preview `+t.p.name+` in 3D`,onClick:e=>s.value=t},` 3D ↗ `,8,lA)]))),128)),l.value.length?gu(``,!0):(K(),q(`p`,uA,` No matching models. Try a different search or clear the filter. `))]),G(Y).parts[e.index]==null?gu(``,!0):(K(),q(`button`,{key:0,id:`remove`,class:`link`,onClick:n[5]||=e=>u(null)},` Remove part `))],64))]),_:1},8,[`title`]))}},fA=[`Prepare`,`Mainboard`,`Mount`,`Cooling`,`Cables`,`Graphics`,`First boot`];function pA(e){let t=e.size===`ATX`?351:315;return[[137,85],[388,t],[137,t],[388,85],[137,216],[388,216],[260,85],[260,t],...e.size===`ATX`?[[260,216]]:[]]}function mA(e,t=!1){let[n,r,i,a,o,s,c,l]=e,u=!!l.rad,d=l.name.includes(`Kraken`),f=r.socket===`AM4`,p=u&&!d&&r.socket===`LGA1700`,m=u&&c.name.includes(`Q300L`),h=pA(r),g=[],_=0;function v(e,t,n,r,i,a=`place`,o=`case`,s=null){g.push({phase:_,id:e,title:t,text:n,tool:r,targets:i,mode:a,scene:o,index:s})}function y(e,t,n,r,i,a){v(e,t,n,r,[[310,240,i]],`plug`,`ports`,a)}let b=(e,t,n,r,i=`case`,a)=>v(e,t,n,`Phillips driver`,r,`driver`,i,a);b(`open`,`Open the case`,`Start with the PSU switched off and unplugged. Use a clean, static-safe workspace. Support the panel and bring the screwdriver to each fastener.`,[[83,54],[83,459]],`case`,6),v(`panel`,`Lift the panel`,`Slide the panel clear and rest it on a padded surface. Remove the accessory box and sort the case, board and drive screws by thread.`,`Lift off`,[[316,252,`Lift panel`]],`slide`,`case`,6),v(`posts`,`Set standoffs`,`Match each brass standoff to a plated hole on the ${r.size} board. Remove extra posts that could touch its underside. Check your exact manuals for mounting holes, connector locations and screw sizes. The workbench uses a practice layout.`,`Brass standoff`,h,`place`,`case`,1),v(`shield`,`Fit rear I/O`,`Align the rear ports with the opening. For a separate shield, seat it before mounting the board. An integrated shield travels with the motherboard.`,`I/O shield`,[[103,151,`Rear opening`]],`place`,`case`,1),_=1,p&&v(`backplate`,`Support the socket`,`Support the socket backplate on flat padding before fitting the ARCTIC contact frame.`,`Support pad`,[[310,246,`Socket`]],`place`,`cpu`,7),v(`lever`,`Open the socket`,`Rest the board on its box, then release the ${r.socket} lever. ${f?`Raise it fully. The processor has delicate underside pins.`:`Lift the load plate as shown in the board manual. Keep fingers away from the socket contacts.`}`,`Release latch`,[[433,238,`Lift lever`]],`slide`,`cpu`,0),v(`cpu`,`Seat the CPU`,`Match the gold corner triangle to the socket marker and align the notches. Lower the CPU straight in by its edges. If it rocks or resists, lift and realign it.`,`Processor`,[[310,246,`Align triangles`]],`place`,`cpu`,0),p?(v(`frame`,`Align contact frame`,`With the CPU in place and the backplate supported, follow the ARCTIC LGA1700 diagram to remove the stock retention mechanism. Save the original parts. Align the frame over the CPU.`,`Contact frame`,[[310,246,`Align frame`]],`place`,`cpu`,7),b(`lock`,`Fasten the frame`,`Follow the ARCTIC tightening sequence and torque instructions. Keep the backplate supported until the frame is secure.`,[[191,125],[429,367],[429,125],[191,367]],`cpu`,7)):v(`lock`,`Lock the socket`,f?`Verify that the processor sits flat and lower the retention lever.`:`Close the load plate and secure the lever under its catch. Follow the socket instructions for the protective cap and keep it for service.`,`Lock lever`,[[433,238,`Latch socket`]],`slide`,`cpu`,0);for(let t of[4,8])if(e[t]){let e=t===4?239:295;v(`ssd`+t,`Insert the SSD`,`Check the slot supports NVMe and set the retainer to 2280. Remove the heatsink if fitted. Align the notch and slide the drive in at about 30 degrees.`,`M.2 drive`,[[247,e,`M.2 socket`]],`place`,`board`,t),b(`retain`+t,`Secure the SSD`,`Lower the free end and secure it using the supplied screw or tool-free latch. Peel any thermal pad liner before refitting the heatsink.`,[[176,e]],`board`,t)}v(`clips`,`Open the clips`,`For this practice board, use A2 and B2 first. Check your manual for the preferred pair. Open only the movable latches on those slots.`,`Open latch`,[[330,103,`A2`],[368,103,`B2`]],`slide`,`ram`,2);for(let[e,t]of[[`A2`,330],[`B2`,368]])v(`ram`+e,`Fit memory `+e,`Align the offset notch with the ridge in ${e}. Press evenly at both ends until the latches engage. Verify that the module is level.`,`Memory stick`,[[t,165,e]],`place`,`ram`,2);p||v(`bracket`,`Fit the cooler kit`,`Select the ${n.socket} hardware. Follow the cooler guide for the correct backplate, spacers and mounting bars. ${n.socket===`AM5`?`Keep the stock AM5 backplate in place.`:``}`,`Mounting bars`,[[182,165,`Left bar`],[295,165,`Right bar`]],`place`,`board`,7),_=2,v(`psu`,`Slide in the PSU`,`Use only cables approved for this exact power supply. Attach needed modular leads before insertion. Aim the intake at a clear, filtered vent and keep the AC cord disconnected.`,`Power supply`,[[183,427,`PSU bay`]],`place`,`case`,5),b(`psuscrews`,`Secure the PSU`,`Use the four correct PSU screws through the rear mounting plate. Start each screw gently by hand and tighten evenly.`,[[130,139],[490,368],[130,368],[490,139]],`rear`,5),v(`route`,`Route the leads`,`Feed the CPU power cable through the top opening before the board blocks access. Route the main ATX lead through the side opening and leave slack.`,`Route cable`,[[164,48,`CPU lead`],[431,196,`ATX lead`]],`place`,`case`,5),v(`mount`,`Lower the board`,`Support the board by its edges. Guide the rear ports through the I/O opening. Lower it onto the standoffs without dragging it. Check that every hole lines up.`,`Motherboard`,[[257,197,`Board tray`]],`place`,`case`,1),b(`screws`,`Screw down the board`,`Start each board screw loosely in its standoff. Work across opposite corners, then snug each screw just until secure. Stop if the board bends or a screw resists.`,h,`case`,1);for(let t of[9,10])e[t]&&(v(`drive`+t,`Install the drive`,`Secure the drive in a matching tray using the case rails or drive screws. Leave the SATA connectors accessible from the cable side.`,`Drive tray`,[[t===9?431:365,426,`Drive bay`]],`place`,`case`,t),y(`data`+t,`Attach SATA data`,`Connect the narrow, L-shaped data cable from the drive to an enabled motherboard SATA port.`,`SATA data`,`SATA`,t),y(`power`+t,`Power the drive`,`Connect the wider keyed power socket to the PSU peripheral harness.`,`Drive power`,`SATA power`,t));if(_=3,u&&(v(`rad`,`Fit the radiator`,`Use the ${m?`front`:`top`} mount. Fit both fans following the airflow arrows. Use the supplied screws of the right length. Keep the top of the radiator above the pump and avoid tight tube bends.`,`Radiator`,[[m?491:271,m?240:44,`Radiator mount`]],`place`,`case`,7),b(`radiator`,`Bolt the radiator`,`Start opposite corners and secure all mounting positions in the cooler guide. Keep screw tips clear of the radiator channels.`,[[128,156],[492,363],[492,156],[128,363],[279,156],[341,363],[341,156],[279,363]],`radiator`,7),d||v(`pwm`,`Fit the pump lead`,`For the Liquid Freezer III practice path, attach the single combined PWM control lead to the pump before mounting.`,`PWM harness`,[[242,168,`Pump connector`]],`place`,`case`,7)),v(`film`,`Remove the cover`,`Remove any plastic film or protective cover from the cooler base. Check for a factory coating before touching the paste syringe. Never add fresh paste over existing paste.`,`Remove cover`,[[310,238,`Uncover base`]],`slide`,`cpu`,7),!t){let t=e[14]?.name.includes(`NT-H2`)||!e[14]&&l.name.startsWith(`Noctua`);v(`paste`,`Apply thermal paste`,`For practice, both surfaces are clean and dry. ${t?`For this Noctua paste exercise, place four small dots near the corners and one larger dot in the center.`:`Place a small dot in the center for this exercise. Follow your compound’s instructions for the actual amount and pattern.`} Never put paste on socket contacts.`,`Paste syringe`,t?[[248,184],[372,184],[248,308],[372,308],[310,246]]:[[310,246,`Dispense paste`]],`paste`,`cpu`,e[14]?14:7)}if(v(`sink`,u?`Seat the pump`:`Seat the cooler`,u?`Lower the cold plate evenly over the CPU. Keep the hoses clear of the fans.`:`Align the heatsink with its mounts. Lower it straight onto the CPU. Leave clearance for RAM and aim airflow toward the exhaust.`,`Cooler`,[[240,165,`CPU mount`]],`place`,`case`,7),b(`tension`,`Balance pressure`,`Alternate a few turns at a time between opposite fasteners. Use the stop or torque specified by the cooler maker. Refit the fan clips if removed.`,d?[[213,151],[407,341],[407,151],[213,341]]:[[196,246],[424,246]],`heatsink`,7),y(`cpuFan`,`Connect cooling`,d?`Route the pump tach lead to the monitored CPU fan header. Connect the radiator fans to the supplied harness.`:u?`Connect the combined PWM lead to the CPU fan header for this single-cable setup.`:`Connect the CPU cooler fan to the monitored CPU fan header. For twin fans, use the supplied splitter within the header rating.`,`CPU cooling`,`CPU_FAN`,7),d&&(y(`pumpPower`,`Power the pump`,`Connect the Kraken breakout cable to a PSU SATA power lead.`,`Pump power`,`SATA power`,7),y(`pumpUsb`,`Connect pump USB`,`Align the keyed internal USB connector for pump control.`,`Pump USB`,`USB 2.0`,7)),e[11]){let t=e[11].detail.includes(`triple`)?3:1;for(let e=0;e<t;e++)v(`fanFit`+e,`Position fan `+(e+1),`Orient the airflow arrows before sliding the fan into the mount. Use front intake and rear exhaust for this exercise.`,`Case fan`,[[310,246,`Fan frame`]],`place`,`fan`,11),b(`fans`+e,`Mount fan ${e+1}`,`Match the airflow arrows to the intended intake or exhaust. Start the four fan screws in a cross pattern. Confirm that the blades spin freely.`,[[186,129],[434,363],[434,129],[186,363]],`fan`,11)}if(e[12]){v(`hub`,`Mount the fan hub`,`Secure the hub behind the tray. Check the fan current limit per port and total load before connecting the fans.`,`Fan hub`,[[425,290,`Hub mount`]],`place`,`case`,12),y(`hubPower`,`Power the hub`,`Connect the powered fan controller to the PSU peripheral lead.`,`Hub power`,`SATA power`,12);let t=e[12].name.includes(`Commander`);y(`hubSignal`,`Connect the hub`,t?`Connect the Commander Core XT USB cable to an available internal USB 2.0 header.`:`Connect the speed-control cable to a system fan header. Use the marked speed-sensing port for the first fan.`,t?`Hub USB`:`Hub PWM`,t?`USB 2.0`:`SYS_FAN`,12)}for(let t of[...m?[]:[`Intake`],`Exhaust`,...e[11]?Array.from({length:e[11].detail.includes(`triple`)?3:1},(e,t)=>`Extra `+(t+1)):[]])y(`case`+t,t+` fan`,`Follow the plastic guide on the fan plug. Use an available chassis header or a rated hub. Use a compatible splitter if needed. The practice case includes intake and exhaust fans.`,t+` motor`,e[12]?`Fan hub`:`SYS_FAN`,t.startsWith(`Extra`)?11:6);if(e[11]?.detail.includes(`triple`)&&y(`rgbFans`,`Wire fan lighting`,`Connect the lighting harness to its matching controller. Keep motor power separate.`,`RGB lead`,`RGB hub`,11),e[13]){v(`light`,`Place lighting`,`Secure the strips along the frame away from fan blades and vents.`,`Light strip`,[[529,253,`Front edge`]],`place`,`case`,13);let t=e[13].name.includes(`Corsair`);y(`rgb`,`Connect lighting`,t?`Use the matching controller ports, then attach SATA power and the internal USB 2.0 cable.`:`Check the arrow and voltage. A 5 V addressable plug must never go on a 12 V RGB header.`,`LED strip`,t?`Node PRO`:`ARGB 5V`,13)}_=4,y(`eps`,`Power the CPU`,`Use the CPU cable marked EPS or CPU. Join its 4+4 halves for the primary eight-pin socket. Check the manual for any additional CPU power sockets.`,`EPS 4+4`,`CPU_PWR`,5),y(`atx`,`Power the board`,`Support the board and press the big 24-pin plug straight in until its latch engages. Check the PSU end too.`,`Main power`,`ATX 24`,1);for(let[e,t,n]of[[`sw`,`Power switch`,`PWR_SW`],[`reset`,`Reset switch`,`RESET`],[`led`,`Power LED`,`PLED`],[`disk`,`Drive LED`,`HDD_LED`]])y(e,t,`Use the exact front-panel diagram in the board manual. `+(e===`sw`||e===`reset`?`Switches have no polarity.`:`Match LED positive and negative markings.`)+` Skip absent leads on a real case.`,t,n,6);if(y(`audio`,`Connect front audio`,`Find the keyed front audio header near the lower board edge. It may be labeled AAFP or JAUD1.`,`HD AUDIO`,`HD_AUDIO`,6),y(`usb`,`Connect front USB`,`Match the wide front USB 3 cable to the shrouded internal USB header. Line up the blocked pin before inserting. Connect any separate USB 2 lead to its own keyed header. For USB-C, check for a compatible internal Type-E header.`,`USB 3 cable`,`USB 3.x`,6),_=5,!a.integrated){v(`slots`,`Open the GPU bay`,`Identify the top full-length PCIe slot. Remove the corresponding rear slot covers for the width of the card. Release the slot latch.`,`Remove covers`,[[99,277,`Slot covers`],[365,264,`PCIe latch`]],`slide`,`case`,3),v(`gpu`,`Seat the GPU`,`Align the rear bracket and connector. Press straight down with even pressure until the latch engages. Keep the card supported.`,`Graphics card`,[[253,267,`Top PCIe slot`]],`place`,`case`,3),b(`gpuLock`,`Secure the bracket`,`Fasten the rear bracket to the chassis. Use the mounting points on the actual bracket and support heavy cards.`,[[99,256],[99,299]],`case`,3),e[15]&&v(`brace`,`Support the GPU`,`Set the support under a rigid edge without pushing the card upward or obstructing its fans.`,`GPU brace`,[[376,325,`Card edge`]],`place`,`case`,15);let t=a.plug===16;for(let e=0;e<(String(a.plug).includes(`×`)?2:1);e++)y(`gpuWire`+e,`Power the GPU`,t?`Use a compatible 16-pin cable or the supplied adapter with all required inputs. Seat it fully with no visible gap and avoid a sharp bend at the plug.`:`Use a PCIe 6+2 lead for each eight-pin input. Follow the PSU and GPU manuals for separate cable requirements. Never use an EPS cable.`,t?`GPU 16-pin`:`PCIe lead `+(e+1),t?`16-pin GPU`:`PCIe 6+2`,3)}for(let t=16;t<=20;t++)e[t]?.detail.startsWith(`PCIe`)&&(v(`card`+t,`Fit expansion card`,`Check for a free ${e[t].detail.split(` · `)[0]} compatible slot and sufficient space below the GPU. Remove its slot cover and seat the card.`,`PCIe card`,[[246,307,`Expansion slot`]],`place`,`case`,t),b(`cardLock`+t,`Lock the bracket`,`Secure the bracket with its screw. Check for any auxiliary power requirements in the card manual.`,[[100,324]],`case`,t),t===16&&y(`bt`,`Connect Bluetooth`,`Connect the Wi-Fi card’s Bluetooth lead to an available internal USB header. Attach antennas to the rear after closing the case.`,`Bluetooth`,`USB 2.0`,16));v(`ties`,`Dress the cables`,`Route slack behind the tray. Add ties without crushing wires. Keep all cables away from fan blades, sharp edges and hot surfaces.`,`Cable tie`,[[427,101],[428,247],[430,392]],`place`,`case`,6),_=6,y(`display`,`Connect the display`,`Connect a compatible display cable and choose its input on the monitor. `+(a.integrated?`The selected CPU supplies graphics through the motherboard.`:`Use the outputs on the discrete card for this build.`),`Display`,a.integrated?`Board video`:`GPU video`,e[23]?23:3),v(`input`,`Attach input devices`,`Plug in the keyboard and mouse or their receivers. Use a wired keyboard for setup if wireless pairing needs software.`,`USB devices`,[[184,201,`Keyboard`],[436,201,`Mouse`]],`place`,`boot`,24),e[31]&&v(`ups`,`Set up backup power`,`Check wall load against both the UPS watt and VA ratings. Allow room for ventilation.`,`UPS`,[[310,201,`Power station`]],`place`,`device`,31),e[32]&&v(`mat`,`Set up the desk`,`Lay the desk mat flat. Keep the PC on a stable surface with all intake vents clear.`,`Desk mat`,[[310,404,`Desk surface`]],`place`,`boot`,32),v(`mains`,`Restore power`,`Once the interior is clear and dry, connect the correct mains lead to a grounded outlet or suitable UPS. Set the PSU switch to I. Keep hands out of the case.`,`Power cord`,[[227,235,`Connect AC`],[417,238,`Switch to I`]],`slide`,`power`,5),v(`start`,`Press power`,`Slide the power switch to start the simulated PC. Allow time for memory training. Initial starts can take several minutes and include restarts.`,`Power button`,[[508,43,`Start PC`]],`slide`,`case`,6),v(`os`,`Connect boot media`,`After POST, verify the memory, storage, CPU temperature and fan readings in firmware. If cooling looks wrong, power down. Otherwise insert the OS installer and select it in the boot menu. Verify the target disk before installing.`,`USB installer`,[[310,201,`USB port`]],`place`,`boot`),v(`refit`,`Replace the cover`,`After testing, shut down and unplug the system again. Slide the panel into its guides without pinching wires.`,`Side panel`,[[310,248,`Case rails`]],`place`,`case`,6),b(`close`,`Refit the panels`,`Tighten each fastener by hand until snug. Reconnect power only after securing the panels.`,[[83,54],[83,459]],`case`,6);let x=[[19,`Video capture`,`Connect the HDMI source to HDMI IN and the display to OUT. Connect USB capture devices to a suitable high-speed port.`],[21,`External storage`,`Connect the portable drive with its data cable. Eject the volume in the OS before unplugging.`],[22,`Optical drive`,`Attach the supplied USB power and data cable. Keep the tray clear.`],[26,`Headset`,`Connect the headset to its matching audio port or USB receiver. Choose the correct input and output in the OS.`],[27,`Speakers`,`Connect the audio source and the speaker power lead. Start with volume low.`],[28,`Microphone`,`Connect the USB microphone, or use an appropriate interface for XLR. Select the microphone as the input device.`],[29,`Webcam`,`Mount the camera on the display. Connect its USB lead and check camera permissions.`],[30,`Controller`,`Use a compatible data cable or pair over Bluetooth after installing drivers.`]];x.some(([t])=>e[t])&&v(`desktop`,`Connect peripherals`,`With the panels secured, reconnect power and boot the installed OS for the following accessory setup exercise.`,`Power button`,[[508,43,`Power up`]],`slide`,`case`,6);for(let[t,n,r]of x)e[t]&&v(`desk`+t,n,r,`Accessory`,[[310,201,`Connect device`]],`place`,`device`,t);return g}var hA=[[`Intel · Building a PC`,`https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html`],[`MSI · Assembly guide`,`https://www.msi.com/Landing/how-to-build-a-pc`],[`ASUS · Socket installation`,`https://www.asus.com/us/support/faq/1047659/`],[`Kingston · M.2 storage`,`https://www.kingston.com/unitedkingdom/en/blog/personal-storage/install-m2-ssd`],[`Noctua · Starter cooler`,`https://cdn.noctua.at/media/noctua_nh_u12s_redux_manual_en_web.pdf`],[`Noctua · NT-H2 paste`,`https://cdn.noctua.at/media/noctua_nt_h2_3.5g_am5_edition_manual_en_web.pdf`],[`ARCTIC · Liquid Freezer III`,`https://support.arctic.de/liquid-freezer-iii-240`],[`NZXT · Pump monitoring`,`https://support.nzxt.com/hc/en-us/articles/39794094728219-Should-I-connect-the-3-pin-fan-connector-on-the-Kraken-to-CPU-FAN-or-AIO-PUMP-CPU-OPT`],[`Corsair · PSU connections`,`https://assets.corsair.com/image/upload/v1697839967/documents/psu/49_002690_AA_WW_RMe_Series_Web_QSG_F.pdf`],[`MSI · RGB voltages`,`https://us.msi.com/support/technical_details/MB_SPEC_RGB`]],gA=()=>({pos:0,hits:[],factory:!1});function _A(e,t){let n=e.map(e=>e??`-`).join(`.`),r=`pcLab.assembly.v2.`+n,i=gA();try{let e=JSON.parse(localStorage.getItem(r));if(e)i=e;else{let e=JSON.parse(localStorage.getItem(`pcLab.assembly.v1.`+n));if(Number.isInteger(e?.pos)&&e.pos>=0){i.factory=!!e.factory;let n=mA(t,i.factory),r=2,a=!1;for(let o of n){if((o.id===`psu`||o.id===`display`||o.id===`sink`&&i.factory)&&r++,!a&&/^(fanFit|hub|case)/.test(o.id)&&(r++,a=!0),o.phase===5&&n.find(e=>e.phase===5)===o&&!t[6].name.includes(`Q300L`)&&r++,o.id===`os`&&(r+=2),r>=e.pos)break;!o.id.startsWith(`fanFit`)&&o.id!==`refit`&&r++,i.pos++}}}}catch{}let a=mA(t,i.factory);return(!Number.isInteger(i.pos)||i.pos<0||i.pos>a.length||typeof i.factory!=`boolean`||!Array.isArray(i.hits)||i.hits.length>=(a[i.pos]?.targets.length??1)||i.hits.some((e,t)=>e!==t))&&(i=gA()),{key:r,state:i}}var vA=[`href`],yA={__name:`AssemblyManual`,emits:[`close`],setup(e,{emit:t}){let n=t;return(e,t)=>(K(),su(Eh,{title:`Assembly manual`,onClose:t[0]||=e=>n(`close`)},{default:ra(()=>[t[1]||=J(`p`,null,` Drag the marked 3D model onto the orange ring. Each successful drop saves your work and advances automatically. Drag elsewhere to turn the view. Undo reverses one move. `,-1),t[2]||=J(`p`,null,` Keyboard users can Tab to the model, move it with arrow keys, then press Enter to release. Hold Shift for finer control. Escape returns the model. `,-1),t[3]||=J(`p`,null,` Use the exact manuals for a real build. Mounts, sockets, pin locations, cables, paste and screw counts differ. Switch off and unplug before working inside the case. Never open a PSU. `,-1),(K(!0),q(wl,null,cs(G(hA),([e,t])=>(K(),q(`a`,{key:t,class:`item`,href:t,target:`_blank`,rel:`noopener noreferrer`},W(e)+` ↗`,9,vA))),128))]),_:1}))}},bA=(e,t,n)=>new Z(e,t,n),xA=bA(1,0,0),SA=bA(0,1,0),CA=bA(0,0,1),{smoothstep:wA,lerp:TA}=l0,EA=(e,t)=>new u0().setFromAxisAngle(e,t),ej=Math.PI*2;function tj({step:e,idx:t,rig:n,socket:r,item:i,camera:a,fastener:o,paste:s,rotors:c,light:l,goal:u}){let{id:d,mode:f}=e,p=f===`driver`,m=f===`paste`,h=d===`open`,g=d.startsWith(`ram`),_=d.startsWith(`ssd`),v=d.startsWith(`fanFit`),y=f===`plug`||d===`input`||d===`os`||d===`mains`&&!t,b=d===`start`||d===`desktop`,x=d===`panel`||d===`film`||d===`slots`&&!t,S=f===`slide`&&!x&&!y,C=i.position.clone(),w=i.quaternion.clone(),T=i.scale.clone(),E=r.clone(),D=(e=0,t=0,r=0)=>n.localToWorld(E.clone().add(bA(e,t,r))),O=e=>n.quaternion.clone().multiply(e),k=n.rotation.clone(),A=n.scale.x,j=new u0,M=bA(1,1,1).multiplyScalar(A),N={cpu:[1.72,1.76,1.17],mount:[1,1,1],gpu:[1,.86,1.06],psu:[1,1,1],bracket:[.8,.58,.75],shield:[.66,.78,1.6],posts:[.27,.27,.25],sink:[.65,.9,1.3],brace:[.46,.54,.8],refit:[1,1,1],frame:[2.05,2.05,1],ties:[.35,.13,.75],rad:[.91,.9,1]};g?(j.multiply(EA(SA,Math.PI/2)).multiply(EA(CA,Math.PI/2)),M.set(.515,.56,.62).multiplyScalar(A)):_?M.set(.81,.52,.18).multiplyScalar(A):v?M.setScalar(A*2.095):N[d]?M.fromArray(N[d]).multiplyScalar(A):S&&M.copy(T),[`bracket`,`shield`,`brace`].includes(d)&&j.multiply(EA(CA,Math.PI/2)),d===`gpu`&&j.multiply(EA(xA,Math.PI/2)),(d===`os`||d===`input`)&&j.multiply(EA(SA,-Math.PI/2));let P={cpu:5,mount:-42,refit:-11,psu:-10,sink:26,posts:-3,shield:-15,gpu:20,bracket:0,frame:0};y&&d!==`input`&&d!==`os`&&j.multiply(EA(SA,-Math.PI));let F=g?15:_?-4:v?-42:y?d===`input`||d===`os`?76:19:P[d]??12,ee=g?65:_?22:y?76:d===`mount`||d===`gpu`?120:67,I=b?1450:p?1190:m?970:x?460:S?480:y?675:g||_||d===`mount`||d===`gpu`?860:690,L=i.getObjectByName(`plunger`),te=g?n.getObjectByName(d):null,R=te?.position.y,ne=k.y<0?-1:1,z=p?1.02:m?.79:g||_?.6:y?.39:b?.12:x?.04:.23,B=D().clone();(p||m)&&(B.x+=ne*62);let re=[];b&&n.traverse(e=>{e.name===`rim`&&re.push(e)});let ie=k.y,ae=k.x,oe=(Math.abs(ie)<.67?ne*.68:ie)-ie,V=p||m;return{duration:I,frame:function(e){let t=wA(e,0,.27),f=wA(e,.29,.72),v=wA(e,.75,.9),E=wA(e,.835,1),A=wA(e,0,.31)*(1-wA(e,.73,1));(V||y||g||_||d===`mount`||d===`gpu`||d===`cpu`)&&(n.rotation.y=ie+oe*A,n.rotation.x=TA(ae,ae<0?-.34:.34,A),n.updateMatrixWorld()),a.zoom=1+z*A;let N=(1-1/a.zoom)*1.35;if(a.position.x=B.x*N,a.position.y=B.y*N,a.updateProjectionMatrix(),p||m){let a=(wA(e,.235,.45)+wA(e,.485,.735))*.925,c=p?(h?1:-1)*ej*a:0,l=p?(h?a/1.85:1-a/1.85)*29:0,u=h?v*110:0;if(o&&(o.visible=h?E<1:e>.04,o.rotation.z=c,o.position.z=r.z+4+l+u+(h?0:50*(1-t))),s){let e=Math.sqrt(f);s.visible=e>0,s.scale.set(e,e,e),L&&(L.position.x=-23*f)}let d=m?.26*ne:0,g=O(EA(SA,-Math.PI/2+d)),_=w.clone().slerp(g,t);_.multiply(EA(xA,c));let y=D(0,0,(p?7+l:2+8*f)+v*110),b=C.clone().add(bA(-115,0,0).applyQuaternion(w));b.lerp(y,t),i.position.copy(b).add(bA(115,0,0).applyQuaternion(_)),i.quaternion.copy(_);let x=bA(0,-245,430);if(i.position.lerp(x,E),i.quaternion.slerp(new u0().setFromEuler(new Sy(.23,-.26,-.36)),E),o&&h){let e=i.position.clone().add(bA(-115,0,0).applyQuaternion(i.quaternion));n.worldToLocal(e),o.position.lerp(e,E),o.scale.setScalar(1-E)}}else if(x)i.position.lerpVectors(C,u,t),i.position.x+=135*f,i.position.y-=190*f,i.rotation.z=TA(k.z,-.2,f);else if(S){if(b){let t=wA(e,0,.14)-wA(e,.14,.29);i.position.copy(C).addScaledVector(CA,-t*9);let n=wA(e,.13,.27);l.intensity=n*19e3,re.forEach(e=>e.material.emissiveIntensity=n*1.4),c.forEach((t,n)=>t.rotation.z=(n%2?1:-1)*ej*4.4*(e-.12)*wA(e,.12,.58))}else i.position.copy(C).addScaledVector(CA,-3*Math.sin(e*Math.PI))}else{let t=wA(e,0,.35),n=wA(e,.33,.8),r=y||g||d===`gpu`?Math.sin(Math.PI*wA(e,.76,.93)):0,a=n*ee+r*2.8,o=D(0,0,F+ee-a),s=O(j);if(_){let t=(1-wA(e,.54,.87))*Math.PI/6,n=wA(e,.32,.54);s.multiply(EA(SA,t)),o=D(70-70*Math.cos(t)-24*(1-n),0,F+70*Math.sin(t)+5*(1-n))}d===`posts`&&s.multiply(EA(CA,-ej*f)),d===`mount`&&o.addScaledVector(xA,-12*(1-n)),i.position.lerpVectors(C,o,t),i.quaternion.slerpQuaternions(w,s,t),i.scale.lerpVectors(T,M,t),te&&(te.position.y=R-7*wA(e,.72,.87))}}}}var nj=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},rj=class{constructor(){this.id=0,this.v1=new ij,this.v2=new ij,this.v3=new ij,this.normalModel=new Z,this.vertexNormalsModel=[new Z,new Z,new Z],this.vertexNormalsLength=0,this.color=new i4,this.material=null,this.uvs=[new X,new X,new X],this.z=0,this.renderOrder=0}},ij=class{constructor(){this.position=new Z,this.positionWorld=new Z,this.positionScreen=new sv,this.visible=!0}copy(e){this.positionWorld.copy(e.positionWorld),this.positionScreen.copy(e.positionScreen)}},aj=class{constructor(){this.id=0,this.v1=new ij,this.v2=new ij,this.vertexColors=[new i4,new i4],this.material=null,this.z=0,this.renderOrder=0}},oj=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new X,this.material=null,this.renderOrder=0}},sj=class{constructor(){let e,t,n=0,r,i,a=0,o,s,c=0,l,u,d=0,f,p,m=0,h,g={objects:[],lights:[],elements:[]},_=new Z,v=new sv,y=new fv(new Z(-1,-1,-1),new Z(1,1,1)),b=new fv,x=[,,,],S=new fy,C=new fy,w=new fy,T=new w6,E=[],D=[],O=[],k=[],A=[],j=new function(){let e=[],t=[],n=[],f=null,p=new p0;function m(e){let t=e.position,n=e.positionWorld,r=e.positionScreen;n.copy(t).applyMatrix4(h),r.copy(n).applyMatrix4(C);let i=1/r.w;r.x*=i,r.y*=i,r.z*=i,e.visible=r.x>=-1&&r.x<=1&&r.y>=-1&&r.y<=1&&r.z>=-1&&r.z<=1}function S(e,t,n){return e.visible===!0||t.visible===!0||n.visible===!0||(x[0]=e.positionScreen,x[1]=t.positionScreen,x[2]=n.positionScreen,y.intersectsBox(b.setFromPoints(x)))}function T(e,t,n){return(n.positionScreen.x-e.positionScreen.x)*(t.positionScreen.y-e.positionScreen.y)-(n.positionScreen.y-e.positionScreen.y)*(t.positionScreen.x-e.positionScreen.x)<0}return{setObject:function(r){f=r,p.getNormalMatrix(f.matrixWorld),e.length=0,t.length=0,n.length=0},projectVertex:m,checkTriangleVisibility:S,checkBackfaceCulling:T,pushVertex:function(e,t,n){r=function(){if(i===a){let e=new ij;return D.push(e),a++,i++,e}return D[i++]}(),r.position.set(e,t,n),m(r)},pushNormal:function(t,n,r){e.push(t,n,r)},pushColor:function(e,n,r){t.push(e,n,r)},pushUv:function(e,t){n.push(e,t)},pushLine:function(e,n){let r=D[e],i=D[n];r.positionScreen.copy(r.position).applyMatrix4(w),i.positionScreen.copy(i.position).applyMatrix4(w),function(e,t){let n=0,r=1,i=e.z+e.w,a=t.z+t.w,o=-e.z+e.w,s=-t.z+t.w;return i>=0&&a>=0&&o>=0&&s>=0?!0:i<0&&a<0||o<0&&s<0?!1:(i<0?n=Math.max(n,i/(i-a)):a<0&&(r=Math.min(r,i/(i-a))),o<0?n=Math.max(n,o/(o-s)):s<0&&(r=Math.min(r,o/(o-s))),r<n?!1:(e.lerp(t,n),t.lerp(e,1-r),!0))}(r.positionScreen,i.positionScreen)===!0&&(r.positionScreen.multiplyScalar(1/r.positionScreen.w),i.positionScreen.multiplyScalar(1/i.positionScreen.w),l=function(){if(u===d){let e=new aj;return k.push(e),d++,u++,e}return k[u++]}(),l.id=f.id,l.v1.copy(r),l.v2.copy(i),l.z=Math.max(r.positionScreen.z,i.positionScreen.z),l.renderOrder=f.renderOrder,l.material=f.material,f.material.vertexColors&&(l.vertexColors[0].fromArray(t,e*3),l.vertexColors[1].fromArray(t,n*3)),g.elements.push(l))},pushTriangle:function(r,i,a,l){let u=D[r],d=D[i],m=D[a];if(S(u,d,m)!==!1&&(l.side===2||T(u,d,m)===!0)){o=function(){if(s===c){let e=new rj;return O.push(e),c++,s++,e}return O[s++]}(),o.id=f.id,o.v1.copy(u),o.v2.copy(d),o.v3.copy(m),o.z=(u.positionScreen.z+d.positionScreen.z+m.positionScreen.z)/3,o.renderOrder=f.renderOrder,_.subVectors(m.position,d.position),v.subVectors(u.position,d.position),_.cross(v),o.normalModel.copy(_),o.normalModel.applyMatrix3(p).normalize();for(let t=0;t<3;t++){let r=o.vertexNormalsModel[t];r.fromArray(e,arguments[t]*3),r.applyMatrix3(p).normalize(),o.uvs[t].fromArray(n,arguments[t]*2)}o.vertexNormalsLength=3,o.material=l,l.vertexColors&&o.color.fromArray(t,r*3),g.elements.push(o)}}}};function M(e){if(e.visible===!1)return;if(e.isLight)g.lights.push(e);else if(e.isMesh||e.isLine||e.isPoints){if(e.material.visible===!1||e.frustumCulled===!0&&T.intersectsObject(e)===!1)return;N(e)}else if(e.isSprite){if(e.material.visible===!1||e.frustumCulled===!0&&T.intersectsSprite(e)===!1)return;N(e)}let t=e.children;for(let e=0,n=t.length;e<n;e++)M(t[e])}function N(r){e=function(){if(t===n){let e=new nj;return E.push(e),n++,t++,e}return E[t++]}(),e.id=r.id,e.object=r,_.setFromMatrixPosition(r.matrixWorld),_.applyMatrix4(C),e.z=_.z,e.renderOrder=r.renderOrder,g.objects.push(e)}this.projectScene=function(e,n,r,a){s=0,u=0,p=0,g.elements.length=0,e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),n.parent===null&&n.matrixWorldAutoUpdate===!0&&n.updateMatrixWorld(),S.copy(n.matrixWorldInverse),C.multiplyMatrices(n.projectionMatrix,S),T.setFromProjectionMatrix(C),t=0,g.objects.length=0,g.lights.length=0,M(e),r===!0&&g.objects.sort(F);let o=g.objects;for(let e=0,t=o.length;e<t;e++){let t=o[e].object,r=t.geometry;if(j.setObject(t),h=t.matrixWorld,i=0,t.isMesh){let e=t.material,n=Array.isArray(e),i=r.attributes,a=r.groups;if(i.position===void 0)continue;let o=i.position.array;for(let e=0,n=o.length;e<n;e+=3){let n=o[e],i=o[e+1],a=o[e+2],s=r.morphAttributes.position;if(s!==void 0){let c=r.morphTargetsRelative,l=t.morphTargetInfluences;for(let t=0,r=s.length;t<r;t++){let r=l[t];if(r===0)continue;let u=s[t];c?(n+=u.getX(e/3)*r,i+=u.getY(e/3)*r,a+=u.getZ(e/3)*r):(n+=(u.getX(e/3)-o[e])*r,i+=(u.getY(e/3)-o[e+1])*r,a+=(u.getZ(e/3)-o[e+2])*r)}}j.pushVertex(n,i,a)}if(i.normal!==void 0){let e=i.normal.array;for(let t=0,n=e.length;t<n;t+=3)j.pushNormal(e[t],e[t+1],e[t+2])}if(i.color!==void 0){let e=i.color.array;for(let t=0,n=e.length;t<n;t+=3)j.pushColor(e[t],e[t+1],e[t+2])}if(i.uv!==void 0){let e=i.uv.array;for(let t=0,n=e.length;t<n;t+=2)j.pushUv(e[t],e[t+1])}if(r.index!==null){let i=r.index.array;if(a.length>0)for(let r=0;r<a.length;r++){let o=a[r];if((e=n===!0?t.material[o.materialIndex]:t.material)!==void 0)for(let t=o.start,n=o.start+o.count;t<n;t+=3)j.pushTriangle(i[t],i[t+1],i[t+2],e)}else for(let t=0,n=i.length;t<n;t+=3)j.pushTriangle(i[t],i[t+1],i[t+2],e)}else if(a.length>0)for(let r=0;r<a.length;r++){let i=a[r];if((e=n===!0?t.material[i.materialIndex]:t.material)!==void 0)for(let t=i.start,n=i.start+i.count;t<n;t+=3)j.pushTriangle(t,t+1,t+2,e)}else for(let t=0,n=o.length/3;t<n;t+=3)j.pushTriangle(t,t+1,t+2,e)}else if(t.isLine){w.multiplyMatrices(C,h);let e=r.attributes;if(e.position!==void 0){let n=e.position.array;for(let e=0,t=n.length;e<t;e+=3)j.pushVertex(n[e],n[e+1],n[e+2]);if(e.color!==void 0){let t=e.color.array;for(let e=0,n=t.length;e<n;e+=3)j.pushColor(t[e],t[e+1],t[e+2])}if(r.index!==null){let e=r.index.array;for(let t=0,n=e.length;t<n;t+=2)j.pushLine(e[t],e[t+1])}else{let e=t.isLineSegments?2:1;for(let t=0,r=n.length/3-1;t<r;t+=e)j.pushLine(t,t+1)}}}else if(t.isPoints){w.multiplyMatrices(C,h);let e=r.attributes;if(e.position!==void 0){let r=e.position.array;for(let e=0,i=r.length;e<i;e+=3)v.set(r[e],r[e+1],r[e+2],1),v.applyMatrix4(w),P(v,t,n)}}else t.isSprite&&(t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),v.set(h.elements[12],h.elements[13],h.elements[14],1),v.applyMatrix4(C),P(v,t,n))}return a===!0&&g.elements.sort(F),g};function P(e,t,n){let r=1/e.w;e.z*=r,e.z>=-1&&e.z<=1&&(f=function(){if(p===m){let e=new oj;return A.push(e),m++,p++,e}return A[p++]}(),f.id=t.id,f.x=e.x*r,f.y=e.y*r,f.z=e.z,f.renderOrder=t.renderOrder,f.object=t,f.rotation=t.rotation,f.scale.x=t.scale.x*Math.abs(f.x-(e.x+n.projectionMatrix.elements[0])/(e.w+n.projectionMatrix.elements[12])),f.scale.y=t.scale.y*Math.abs(f.y-(e.y+n.projectionMatrix.elements[5])/(e.w+n.projectionMatrix.elements[13])),f.material=t.material,g.elements.push(f))}function F(e,t){return e.renderOrder===t.renderOrder?e.z===t.z?e.id===t.id?0:e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder}}},cj=class{constructor(){let e,t,n,r,i,a,o,s,c,l,u,d=0,f=null,p=1,m,h,g=this,_=new h7,v=new h7,y=new i4,b=new i4,x=new i4,S=new i4,C=new i4,w=new i4,T=new Z,E=new Z,D=new Z,O=new p0,k=new fy,A=new fy,j=[],M=new sj,N=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);function P(){for(d=0;N.childNodes.length>0;)N.removeChild(N.childNodes[0])}function F(e){return f===null?e:e.toFixed(f)}this.domElement=N,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=v1,this.info={render:{vertices:0,faces:0}},this.setQuality=function(e){switch(e){case`high`:p=1;break;case`low`:p=0}},this.setClearColor=function(e){w.set(e)},this.setPixelRatio=function(){},this.setSize=function(e,t){r=e,i=t,a=r/2,o=i/2,N.setAttribute(`viewBox`,-a+` `+-o+` `+r+` `+i),N.setAttribute(`width`,r),N.setAttribute(`height`,i),_.min.set(-a,-o),_.max.set(a,o)},this.getSize=function(){return{width:r,height:i}},this.setPrecision=function(e){f=e},this.clear=function(){P(),N.style.backgroundColor=w.getStyle(g.outputColorSpace)},this.render=function(r,i){if(!(i instanceof b3)){console.error(`THREE.SVGRenderer.render: camera is not an instance of Camera.`);return}let u=r.background;u&&u.isColor?(P(),N.style.backgroundColor=u.getStyle(g.outputColorSpace)):this.autoClear===!0&&this.clear(),g.info.render.vertices=0,g.info.render.faces=0,k.copy(i.matrixWorldInverse),A.multiplyMatrices(i.projectionMatrix,k),e=M.projectScene(r,i,this.sortObjects,this.sortElements),t=e.elements,n=e.lights,O.getNormalMatrix(i.matrixWorldInverse),function(e){x.setRGB(0,0,0),S.setRGB(0,0,0),C.setRGB(0,0,0);for(let t=0,n=e.length;t<n;t++){let n=e[t],r=n.color;n.isAmbientLight?(x.r+=r.r,x.g+=r.g,x.b+=r.b):n.isDirectionalLight?(S.r+=r.r,S.g+=r.g,S.b+=r.b):n.isPointLight&&(C.r+=r.r,C.g+=r.g,C.b+=r.b)}}(n),m=``,h=``;for(let e=0,n=t.length;e<n;e++){let n=t[e],r=n.material;if(r!==void 0&&r.opacity!==0){if(v.makeEmpty(),n instanceof oj)s=n,s.x*=a,s.y*=-o,ee(s,n,r);else if(n instanceof aj)s=n.v1,c=n.v2,s.positionScreen.x*=a,s.positionScreen.y*=-o,c.positionScreen.x*=a,c.positionScreen.y*=-o,v.setFromPoints([s.positionScreen,c.positionScreen]),_.intersectsBox(v)===!0&&I(s,c,r);else if(n instanceof rj){if(s=n.v1,c=n.v2,l=n.v3,s.positionScreen.z<-1||s.positionScreen.z>1||c.positionScreen.z<-1||c.positionScreen.z>1||l.positionScreen.z<-1||l.positionScreen.z>1)continue;s.positionScreen.x*=a,s.positionScreen.y*=-o,c.positionScreen.x*=a,c.positionScreen.y*=-o,l.positionScreen.x*=a,l.positionScreen.y*=-o,this.overdraw>0&&(te(s.positionScreen,c.positionScreen,this.overdraw),te(c.positionScreen,l.positionScreen,this.overdraw),te(l.positionScreen,s.positionScreen,this.overdraw)),v.setFromPoints([s.positionScreen,c.positionScreen,l.positionScreen]),_.intersectsBox(v)===!0&&L(s,c,l,n,r)}}}ne(),r.traverseVisible(function(e){if(e.isSVGObject){if(T.setFromMatrixPosition(e.matrixWorld),T.applyMatrix4(A),T.z<-1||T.z>1)return;let t=T.x*a,n=-T.y*o,r=e.node;r.setAttribute(`transform`,`translate(`+t+`,`+n+`)`),N.appendChild(r)}})};function ee(e,t,n){let r=t.scale.x*a,i=t.scale.y*o;n.isPointsMaterial&&(r*=n.size,i*=n.size);let s=`M`+F(e.x-r*.5)+`,`+F(e.y-i*.5)+`h`+F(r)+`v`+F(i)+`h`+F(-r)+`z`,c=``;(n.isSpriteMaterial||n.isPointsMaterial)&&(c=`fill:`+n.color.getStyle(g.outputColorSpace)+`;fill-opacity:`+n.opacity),R(c,s)}function I(e,t,n){let r=`M`+F(e.positionScreen.x)+`,`+F(e.positionScreen.y)+`L`+F(t.positionScreen.x)+`,`+F(t.positionScreen.y);if(n.isLineBasicMaterial){let e=`fill:none;stroke:`+n.color.getStyle(g.outputColorSpace)+`;stroke-opacity:`+n.opacity+`;stroke-width:`+n.linewidth+`;stroke-linecap:`+n.linecap;n.isLineDashedMaterial&&(e=e+`;stroke-dasharray:`+n.dashSize+`,`+n.gapSize),R(e,r)}}function L(e,t,r,i,a){g.info.render.vertices+=3,g.info.render.faces++;let o=`M`+F(e.positionScreen.x)+`,`+F(e.positionScreen.y)+`L`+F(t.positionScreen.x)+`,`+F(t.positionScreen.y)+`L`+F(r.positionScreen.x)+`,`+F(r.positionScreen.y)+`z`,s=``;a.isMeshBasicMaterial?(y.copy(a.color),a.vertexColors&&y.multiply(i.color)):a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial?(b.copy(a.color),a.vertexColors&&b.multiply(i.color),y.copy(x),E.copy(e.positionWorld).add(t.positionWorld).add(r.positionWorld).divideScalar(3),function(e,t,n,r){for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.color;if(a.isDirectionalLight){let e=T.setFromMatrixPosition(a.matrixWorld).normalize(),t=n.dot(e);if(t<=0)continue;t*=a.intensity,r.r+=o.r*t,r.g+=o.g*t,r.b+=o.b*t}else if(a.isPointLight){let e=T.setFromMatrixPosition(a.matrixWorld),i=n.dot(T.subVectors(e,t).normalize());if(i<=0||(i*=a.distance==0?1:1-Math.min(t.distanceTo(e)/a.distance,1))==0)continue;i*=a.intensity,r.r+=o.r*i,r.g+=o.g*i,r.b+=o.b*i}}}(n,E,i.normalModel,y),y.multiply(b).add(a.emissive)):a.isMeshNormalMaterial&&(D.copy(i.normalModel).applyMatrix3(O).normalize(),y.setRGB(D.x,D.y,D.z).multiplyScalar(.5).addScalar(.5)),s=a.wireframe?`fill:none;stroke:`+y.getStyle(g.outputColorSpace)+`;stroke-opacity:`+a.opacity+`;stroke-width:`+a.wireframeLinewidth+`;stroke-linecap:`+a.wireframeLinecap+`;stroke-linejoin:`+a.wireframeLinejoin:`fill:`+y.getStyle(g.outputColorSpace)+`;fill-opacity:`+a.opacity,R(s,o)}function te(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=r*r+i*i;if(a===0)return;let o=n/Math.sqrt(a);r*=o,i*=o,t.x+=r,t.y+=i,e.x-=r,e.y-=i}function R(e,t){h===e?m+=t:(ne(),h=e,m=t)}function ne(){var e;m&&(u=(e=d++,j[e]??(j[e]=document.createElementNS(`http://www.w3.org/2000/svg`,`path`),p==0&&j[e].setAttribute(`shape-rendering`,`crispEdges`)),j[e]),u.setAttribute(`d`,m),u.setAttribute(`style`,h),N.appendChild(u)),m=``,h=``}}},$=2171429,lj=1118741,uj=4672337,dj=0xb3b6b5,fj=0xff6023,pj=0xeeb855,mj=(e,t,n)=>new Z(e,t,n);function hj(e){let t=new Map;function n(n,r,i,a,o){t.has(o)||t.set(o,o.isMaterial?o:new Sx({color:o,metalness:o===dj||o===pj?.77:.18,roughness:o===dj?.31:.5}));let s=new c3(n,t.get(o));return e.add(s),s.position.set(r,i,a),s}let r=(e,t,r,i,a,o,s=$,c=0)=>n(c?new CE(i,a,o,2,c):new d3(i,a,o),e,t,r,s),i=(e,t,r,i,a,o,s=24)=>n(new tb(i,i,a,s).rotateX(Math.PI/2),e,t,r,o),a=(e,t,r,i,a,o)=>n(new bx(i,a,6,36),e,t,r,o);return{box:r,disc:i,torus:a,tube:(e,t,r,i=18)=>n(new xx(new ub(e.map(e=>mj(...e))),i,t,7),0,0,0,r),screw:function(e,t,n,o=8){i(e,t,n-2,o*1.23,3,lj),a(e,t,n,o,.09*o,uj),i(e,t,n,o,4,dj);for(let i of[0,Math.PI/2])r(e,t,n+2.3,o*1.5,o*.29,1,lj).rotation.z=i},fan:function(t,o,s,c){r(t,o,s,2*c,2*c,c*.32,$,c*.08),i(t,o,s+c*.16,c*.92,3,lj);let l=new r6;l.name=`rotor`,l.position.set(t,o,s+c*.255),e.add(l);for(let e=0;e<9;e++){let t=e*2*Math.PI/9;l.add(n(rD(c,t),0,0,0,uj))}for(let e of[-1,1])for(let n of[-1,1])i(t+e*c*.85,o+n*c*.85,s+c*.16,c*.084,4,uj),i(t+e*c*.85,o+n*c*.85,s+c*.16+2,c*.051,3,lj);a(t,o,s+c*.28,c*.23,c*.014,dj),i(t,o,s+c*.27,c*.245,c*.14,$);let u=a(t,o,s+c*.26,c*.91,c*.025,fj);u.name=`rim`},part:function(t,n,r,i,a,o,s,c){let l=pO(t,n),u=new fv().setFromObject(l),d=u.getSize(mj()),f=u.getCenter(mj());return l.scale.set(o/d.x,s/d.y,c/d.z),l.position.copy(mj(r,i,a).sub(f.multiply(l.scale))),e.add(l),l}}}function gj(e){let{box:t}=hj(e),n=t(0,0,0,459,432,8,4875883,4);n.material.transparent=!0,n.material.opacity=.23,n.material.metalness=.64,n.material.roughness=.13,n.material.depthWrite=!1;for(let e of[-1,1])t(e*227,0,0,15,442,12,$,3),t(0,e*216,0,456,13,12,$,3)}function _j(e,t,n,r,i){let a=t.endsWith(`video`),o=[`Mouse`,`Keyboard`,`USB port`].includes(t),s=t.startsWith(`SATA`);if(!a&&!o&&!s)return!1;let{box:c}=hj(e),l=o?88:t===`SATA power`?182:124,u=i?0:15;c(n,r,u,l+18,60,i?54:34,$,6),c(n,r,u+23,l,39,26,dj,3),c(n,r,u+36,l-8,32,3,lj),c(n,r-4,u+38,l-20,11,4,o?3176116:uj);let d=o?4:a?14:t===`SATA`?7:15;for(let e=0;e<d;e++)c(n+(e-(d-1)/2)*(l-30)/d,r+3,u+40,4,7,3,pj);return s&&c(n-l/2+12,r+5,u+39,6,17,5,uj),!0}function vj(e,t,n){let r=new r6,{screw:i,disc:a,tube:o}=hj(r);return i(0,0,0,10),a(0,0,-16,4,29,uj),o(Array.from({length:65},(e,t)=>[4.45*Math.cos(t*.62),4.45*Math.sin(t*.62),-30+t*.42]),1.25,dj,96),r.position.copy(t),r.position.z+=4,r.visible=n,e.add(r),r}function yj(e,t){let n=t.x===0?24:12,r=new c3(new yx(1,28,16).scale(n,n,n*.44),new Sx({color:0xb6b4bc,roughness:.36,metalness:.29}));return r.position.copy(t),e.add(r),r}function bj(e){let t=rO(e);return t.rotation.y=-Math.PI/2,t.scale.set(.305,.34,182/(_D(e).depth+62)),t}function xj(e,t,n,r,i){let{box:a,disc:o,screw:s,fan:c,tube:l,part:u,torus:d}=hj(e),f=t.id,p=t.scene,m=n[1],h=pA(m),g=(e,t,n)=>mj(e-310,250-t,n),_=24;function v(){let t=m.size===`ATX`;a(-48,t?30:52,5,285,t?302:264,10,oD(),4),aD(e,m.name,-67,t?-88:-62,11,135,11),aD(e,m.socket,-70,85,25,56,11);for(let e=0;e<10;e++){let n=-123+e*11;for(let[t,r]of[[n,127],[-138,28+e*10.2]])o(t,r,17,4.7,13,$),o(t,r,23,4.2,3,dj);a(-145+e*20,t?-103:-73,13,15,8,6,lj)}for(let e=0;e<12;e++){a(81,49+e*7,21,16,6.9,22,lj);for(let t of[-1,1])a(81+t*3.75,49+e*7,32,5,5,2,uj)}o(-158,-50,18,17,13,lj),o(-158,-50,25,14,4,dj),d(-158,-50,27,11,1,uj),aD(e,`+`,-158,-50,28,10,12,`#292929`);for(let[t,n]of[`A1`,`A2`,`B1`,`B2`].entries())aD(e,n,1+t*19,165,11,15,10);for(let e=0;e<5;e++)a(56,-57+e*6,31,44,2.5,4,dj).rotation.z=.13;a(-173,100,28,30,113,36,dj,3);for(let e=0;e<12;e++)a(-173,54+8*e,48,32,4,9,uj);for(let e=0;e<10;e++)a(-124+e*12,144,18,9,18,14,dj,1);a(-70,85,15,83,81,12,dj),a(-70,85,22,72,71,5,$),r(`cpu`)&&u(0,n[0],-70,85,28,66,65,10);for(let e=0;e<4;e++){let t=1+e*19;a(t,85,17,13,126,15,lj),a(t,85,25,3,115,2,uj);let n=e===1?`ramA2`:e===3?`ramB2`:``,i=a(t,147+(r(`clips`)&&n&&!r(n)?7:0),24,11,8,12,dj);i.name=n,n&&r(n)&&(a(t,85,38,9,115,34,uj,2),a(t,85,56,6,112,4,fj,1))}if(r(`bracket`))for(let e of[-128,-15])a(e,85,25,12,94,11,dj,2),s(e,123,32,4),s(e,47,32,4);for(let[e,t]of[[4,11],[8,-45]])a(-64,t,13,149,21,6,$),a(1,t,20,9,24,10,pj),r(`ssd`+e)&&(u(e,n[e],-64,t,22,141,24,8).rotation.z=Math.PI),r(`retain`+e)&&s(-134,t,27,4);a(-58,-16,18,222,13,14,dj),a(-58,-16,26,212,4,3,$),a(56,-46,20,55,33,19,uj);for(let[e,t]of h)o(e-310,250-t,12,7,4,pj),r(`screws`)&&s(e-310,250-t,16,6);if(r(`sink`)){if(n[7].rad){o(-70,85,50,43,44,$),d(-70,85,73,36,3,fj);for(let e=0;e<2;e++)l([[-40,85+e*12,55],[68,119+e*12,86],[21,194,40+e*12]],5,lj)}else u(7,n[7],-70,85,68,108,109,74)}if(r(`gpu`)&&u(3,n[3],-42,-35,64,Math.min(320,n[3].length),66,74),r(`gpuLock`))for(let e of[-6,-49])s(-211,e,76,7);for(let e=16;e<=20;e++)r(`card`+e)&&u(e,n[e],-75,-66-(e-16)*11,52,192,18,58)}if(p===`case`){a(0,0,-30,484,475,21,uj,7),a(-44,38,-14,318,328,10,3158841,4);for(let e of[-1,1]){a(e*175,-241,32,74,13,111,lj,4),a(e*175,-246,32,65,6,105,uj,2),a(e*237,0,29,17,406,106,sD(),3),a(111,e*116,-13,39,132,9,uj,4);for(let t of[-1,1])s(e*229,t*227,97,5)}for(let e=0;e<3;e++){let t=-110+e*111;a(181,t,-12,85,95,10,sD(),3),a(-32,t+36,-7,163,6,5,uj,2),a(118,t,-3,22,69,5,lj,2);for(let e=0;e<7;e++)a(118,t-30+e*10,12,29,3,5,uj)}for(let[e,t]of h)r(`posts`)||(o(e-310,250-t,-8,8,4,uj),o(e-310,250-t,-5,4,3,lj));r(`mount`)||(a(-67,75,-7,126,90,7,lj,5),a(-67,75,-4,108,75,5,sD(),3),aD(e,m.size+`   /   MB TRAY`,-43,-44,-6,118,14,`#b2b4b8`)),a(54,-173,-9,323,74,16,sD(),3);for(let e=0;e<6;e++)a(-172+e*49,209,-9,34,11,18,lj,4);for(let e=0;e<2;e++)a(124+e*29,226,98,18,6,6,lj,1);o(198,222,99,9,4,lj),d(198,222,101,7,1.4,r(`start`)?fj:dj);for(let e of[-1,1])a(236*e,0,27,16,466,136,$,4),a(0,e*231,27,480,15,136,$,4),a(119,e*117,0,31,100,17,lj,7);for(let e=0;e<24;e++)a(-198+e*16,230,96,9,6,2,uj);for(let e=0;e<7;e++)(!r(`slots`)||e>1)&&a(-211,5-e*16,17,24,10,50,uj);for(let e of[-121,115])c(180,e,10,49);if(r(`fanFit0`)&&c(180,0,10,49),r(`fanFit1`)&&c(-164,152,57,42),r(`fanFit2`)&&c(75,158,57,42),r(`shield`)&&a(-207,100,27,14,122,57,dj,2),r(`posts`))for(let[e,t]of h)o(e-310,250-t,-3,8,16,pj,6);if(r(`psu`)){let t=bj(n[5]);t.position.set(-127,-177,32),e.add(t)}if(r(`route`))for(let e=0;e<5;e++)l([[-40,-175+e*6,21],[114,-159+e*6,32],[119,146,26+e*6],[95,200,36+e*6],[-147,199,39+e*6]],3,e%2?uj:$);if(r(`mount`)&&v(),r(`cpuFan`)&&l([[-51,106,74],[-24,159,66],[-26,161,19]],3,$),r(`atx`))for(let e=0;e<6;e++)l([[116,30+e*5,12],[102,32+e*5,73],[80,49+e*5,28]],3,e===0?fj:$);if(r(`gpuWire0`)&&l([[28,-40,99],[58,-96,103],[111,-113,5]],7,$),r(`light`)&&a(219,0,79,6,363,6,fj),r(`rad`)){let e=n[6].name.includes(`Q300L`);a(e?181:-39,e?4:201,43,e?84:199,e?192:31,46,$)}r(`hub`)&&u(12,n[12],112,-43,56,56,36,18),r(`brace`)&&a(66,-84,54,12,53,12,dj);for(let e=9;e<=10;e++)r(`drive`+e)&&u(e,n[e],e===9?121:55,-175,25,58,82,27);if(r(`ties`))for(let e of[149,3,-142])a(118,e,53,38,7,9,dj);if(!r(`panel`)&&f!==`panel`||r(`refit`)){let t=new r6;gj(t),t.position.z=99,e.add(t)}for(let[e,t]of[196,-209].entries())(r(`close`)||!r(`open`)&&e>i.length)&&s(-227,t,109);_=[`open`,`close`,`panel`,`refit`].includes(f)?110:f===`posts`?0:f===`screws`?16:f===`gpuLock`||f===`ties`?76:f===`start`||f===`desktop`?96:42}else if(p===`board`||p===`ram`)v(),_=26;else if(p===`cpu`){let t=f===`film`;if(a(0,4,-20,404,383,40,t?$:oD(),18),a(0,4,6,285,287,18,dj,10),a(0,4,17,254,255,9,lj,6),!t){if(!r(`cpu`)){a(0,4,22,224,224,4,cD(m.socket===`AM4`));for(let e=0;e<5;e++)for(let t=0;t<4;t++)a(-32+e*16,27-t*16,24,11,6,3,e%2?uj:dj)}for(let e of[-1,1])for(let t of[-1,1])s(e*126,t*126+4,16,6);for(let e=0;e<12;e++)o(-173,-140+e*26,8,11,16,$),o(-173,-140+e*26,17,9,4,dj);aD(e,m.socket+`   /   CPU`,0,-161,1,152,20)}if(r(`cpu`)&&!t&&u(0,n[0],0,4,33,220,226,20),t?a(0,4,28,253,252,14,0xd9945b,6):(a(136,5,28,6,234,9,uj),r(`lock`)&&!r(`frame`)&&a(128,5,38,8,230,8,dj)),r(`frame`))for(let e of[-1,1])a(121*e,5,36,22,265,18,$),a(0,5+e*120,36,238,20,17,$);if(f===`cpu`){let e=o(-109,-102,28,13,7,fj,3);e.rotation.z=.78}_=r(`cpu`)?46:28}else if(p===`device`||f===`mat`)a(0,-44,0,488,242,26,0xb4916d,10),a(0,90,-24,286,172,18,$,6),a(0,90,-14,270,152,5,uj),a(0,5,-10,34,62,12,$),a(0,-19,-3,110,23,10,$),_=26;else if(p===`ports`||p===`boot`){a(0,10,-18,494,277,29,oD(),9),t.mode===`plug`&&aD(e,t.targets[0][2],0,-57,1,148,22);for(let e=0;e<8;e++)a(-165+e*46,110,12,32,31,23,$,2),o(-162+e*47,-86,12,12,28,dj);for(let[n,[r,o,s]]of t.targets.entries()){if(_j(e,s,r-310,250-o,!1)){i.includes(n)&&a(r-310,250-o,68,94,47,36,$,5);continue}let t=Sj(s),c=t>4?t/2:t,l=Math.min(34,210/c),u=c*l+24,d=t>4?92:64;a(r-310,250-o,12,u,d,27,lj,6),a(r-310,250-o,27,u-14,d-14,6,uj);for(let e=0;e<t;e++)if(!Cj(s,e)){let n=r-310+(e%c-(c-1)/2)*l,i=250-o+(t<=4?0:e>=c?-16:16);a(n,i,31,l-4,27,5,$),a(n,i,41,6,7,22,pj)}}_=49}else if(p===`power`||p===`rear`){let t=_D(n[5]).depth/2,r=f===`mains`&&i.length>0,c=rO(n[5],{switchInstalled:!r});if(e.add(c),p===`power`)for(let e of[-180,180])for(let n of[111,-118])s(e,n,t+10,10);if(r){a(-83,15,t+40,120,86,60,lj,9);for(let e=0;e<5;e++)o(-83,15,t+73+e*6,21-e,4,uj);l([[-83,15,t+91],[-92,-79,t+132],[-184,-163,t+138]],14,$)}_=t+(p===`rear`?6:r?21:12)}else if(p===`radiator`){a(0,-10,0,416,251,60,$,10);for(let e of[-1,1])c(e*95,-10,35,92);_=68}else p===`heatsink`?(u(7,n[7],0,4,0,286,270,148),_=82):p===`fan`&&(a(0,4,-8,301,301,16,$,9),f.startsWith(`fans`)?c(0,4,25,132):o(0,4,3,123,7,uj),_=67);let y=t.targets.map(([e,t])=>g(e,t,_));if(t.mode===`driver`&&f!==`open`)for(let e of y)o(e.x,e.y,e.z,9,4,dj),o(e.x,e.y,e.z+3,5,3,lj);for(let n of i){let{x:r,y:i,z:c}=y[n];t.mode===`paste`?yj(e,y[n]):f===`posts`?o(r,i,c,10,16,pj,6):f===`open`?o(r,i,c+5,8,3,lj):t.mode===`driver`?s(r,i,c+4,10):f===`bracket`?a(r,i,c,14,98,14,dj,3):f===`ties`?a(r,i,c,38,7,9,dj):f===`route`?l([[-40,-175,22],[110,-99,36],[r,i,c]],5,$):f===`clips`&&a(r,i+12,c,13,13,14,fj)}return y}function Sj(e){return{"ATX 24":24,CPU_PWR:8,"PCIe 6+2":8,"16-pin GPU":16,HD_AUDIO:10,"USB 2.0":10,"USB 3.x":20,PWR_SW:2,PLED:2,HDD_LED:2,RESET:2}[e]||4}function Cj(e,t){return e===`ARGB 5V`&&t===2||e===`USB 2.0`&&t===4||e===`USB 3.x`&&t===9||e===`HD_AUDIO`&&t===8}function wj(e,t,n,r){let i=new r6,{box:a,disc:o,torus:s,part:c,tube:l,fan:u}=hj(i),d=e.id;if(e.mode===`driver`||e.mode===`paste`){let t=e.mode===`paste`,n=(e,t,n,r)=>{let i=o(e,0,0,n,t,r);return i.rotation.y=Math.PI/2,i};n(-78,54,t?5:6,dj),n(-110,11,3,$);for(let e=0;e<5;e++)n(-45+e*4,1.4,15,uj);for(let e=0;e<9;e++)a(4+e*6,10,22,1.4,e%2?5:9,2,dj);if(aD(i,t?`THERMAL`:`PH 2`,29,-3,26,59,15),n(-33,34,t?10:14,$),n(30,108,t?21:24,t?dj:fj),n(30,75,t?21.5:25,t?fj:$),t){let e=new r6;e.name=`plunger`,e.add(n(97,36,9,uj),n(119,8,24,dj)),i.add(e)}else{for(let e=0;e<8;e++){let t=e*Math.PI/4;a(28,24*Math.cos(t),24*Math.sin(t),60,5,5,e===0?fj:uj,2).rotation.x=t}n(90,18,21,$);for(let e=0;e<5;e++)n(61+e*4,2,26,uj)}i.rotation.z=-.36}else if(d===`mount`)xj(i,{scene:`board`,targets:[]},t,n,[]),i.children.forEach(e=>{e.position.x+=48,e.position.y-=45}),i.scale.setScalar(.48);else if(d===`cpu`)c(0,t[0],0,0,0,128,128,17),o(-56,-56,11,6,2,pj,3).rotation.z=.78;else if(d===`rad`){a(0,0,0,218,115,26,$,6);for(let e of[-1,1])u(52*e,0,21,50)}else if(d===`sink`&&t[7].rad){o(0,0,0,62,52,$),s(0,0,26,52,4,fj);for(let e of[-1,1])l([[51,e*11,8],[84,e*15,7],[104,46+e*11,-23]],6,lj)}else if(d===`mains`&&!r.length){a(0,0,0,116,77,62,$,10);for(let e=-1;e<=1;e++)a(e*30,e?0:10,32,14,28,4,lj);l([[0,-33,0],[13,-66,-22],[109,-44,-40]],12,$)}else if(d===`psu`)i.add(bj(t[5]));else if(d===`gpu`)c(3,t[3],0,0,0,263,98,60);else if(d.startsWith(`ram`)){a(0,0,0,223,57,14,$,3);for(let e=0;e<11;e++)a(-95+e*19,0,10,15,36,6,uj,2);for(let e=0;e<44;e++)e!==20&&a(-107+5*e,-29,6,4,10,2,pj);a(0,0,15,117,27,3,lj,2),aD(i,t[2].name.split(` `).slice(0,2).join(` `),0,0,17,102,15);for(let e of[-1,1])for(let t=0;t<4;t++)a(e*(71+t*9),0,14,4,33,4,dj).rotation.z=-.27;a(0,28,4,215,7,9,t[2].name.includes(`RGB`)?6737663:fj)}else if(d.startsWith(`fanFit`))u(0,0,0,63);else if(d===`shield`){a(0,0,0,185,74,8,dj,3);for(let e=0;e<5;e++)a(-70+e*34,0,5,20,46,4,lj)}else if(d===`posts`){o(0,0,0,34,49,pj,6),o(0,0,25,17,4,$);for(let e=0;e<6;e++)o(0,0,-28-e*4,16,3,pj)}else if(d===`refit`||d===`panel`)gj(i),i.scale.setScalar(.3);else if(d===`film`)a(0,0,0,186,150,4,0xf58046,5),a(95,0,0,22,34,5,fj);else if(d===`bracket`||d===`brace`||d===`clips`||d===`slots`||d===`lever`||d===`lock`&&e.mode===`slide`){a(0,0,0,123,24,14,dj,6);for(let e of[-1,1])o(e*48,0,9,8,8,lj)}else if(d===`frame`||d===`ties`)for(let e of[-1,1])a(e*55,0,0,12,122,12,uj),a(0,e*55,0,98,12,12,uj);else if(d===`backplate`)a(0,0,0,166,106,22,uj,6);else if(d===`mains`)return SD();else if(d===`start`||d===`desktop`)a(0,0,0,70,64,26,$,5),o(0,0,15,20,8,fj);else if(d===`os`||d===`input`)a(0,0,0,112,49,22,$,5),a(-72,0,0,34,37,12,dj),a(18,0,12,53,6,3,fj);else if(e.mode===`plug`||[`route`,`pwm`,`mains`].includes(d)){let t=e.targets[0][2],n=Sj(t),r=n>4?n/2:n,o=Math.min(30,197/r);for(let e=0;e<5;e++)l([[-22+e*11,-16,-16],[-28+e*11,-52,-39],[-110+e*9,-68,-55]],5,e===2?fj:uj);if(_j(i,t,0,0,!0))return i;a(0,0,0,r*o+20,n>4?76:48,61,$,5),a(0,n>4?39:25,-3,34,8,42,uj);for(let e=0;e<n;e++)if(!Cj(t,e)){let t=(e%r-(r-1)/2)*o,i=n<=4?0:e>=r?-16:16;a(t,i,31,o-3,26,5,uj),a(t,i,34,o*.49,15,2,lj)}}else if(t[e.index]){let n=c(e.index,t[e.index],0,0,0,174,d.startsWith(`ssd`)?48:115,45);d.startsWith(`ssd`)&&(n.rotation.z=Math.PI)}return i}function Tj(e){let t=new Map;for(let n of e.children)n.isGroup&&Tj(n),!n.isMesh||n.name||n.material.transparent||(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n));for(let[n,r]of t){if(r.length<5)continue;let t=r.map(e=>(e.updateMatrix(),(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrix))),i=wE(t);if(t.forEach(e=>e.dispose()),i){for(let t of r)e.remove(t),t.geometry.dispose();e.add(new c3(i,n))}}}var Ej;function eM(e){if(e.clientWidth){if(!Ej){try{(Ej=new bE({antialias:!0,alpha:!0})).setPixelRatio(Math.min(devicePixelRatio,2))}catch{(Ej=new cj).setQuality(`low`)}Ej.setSize(720,680,!1)}return e.append(Ej.domElement),Ej}}var tM=l0.clamp;function nM(e,t,n,r,i,a,o,s){let c=t||{id:`complete`,scene:`case`,targets:[]},l=new o6,u=new r6,d=new w5(-360,360,340,-340,1,3e3);d.position.z=1500;let f=new E5(0xfffafa,2.8);f.position.set(-4,6,8),l.add(u,f,new m5(0xffffff,0xe0d3c7,2.2));let p=eM(e);nD(l,p,.36),p?.isWebGLRenderer&&(p.shadowMap.enabled=!0,p.shadowMap.type=2,f.castShadow=!0,f.position.multiplyScalar(100),Object.assign(f.shadow.camera,{left:-430,right:430,top:430,bottom:-430,near:20,far:1950}),f.shadow.camera.updateProjectionMatrix(),f.shadow.mapSize.set(1024,1024),f.shadow.normalBias=1.1,f.shadow.bias=-35e-5,f.shadow.autoUpdate=!1);let m=i.length,h=xj(u,c,n,r,i)[m],g=t?wj(c,n,r,i):null;p?.isWebGLRenderer&&(Tj(u),g&&Tj(g));let _=c.mode===`driver`?vj(u,h,c.id===`open`):null,v=c.mode===`paste`?yj(u,h):null;v&&(v.visible=!1);let y=[],b=[`start`,`desktop`,`complete`].includes(c.id),x;b&&((x=new C5(0xff8844,t?0:19e3,330)).position.set(150,20,98),u.add(x)),u.traverse(e=>{b&&e.name===`rotor`&&y.push(e),b&&e.name===`rim`&&(e.material=e.material.clone(),e.material.emissive.setHex(fj),e.material.emissiveIntensity=t?0:1.4),e.isMesh&&!e.material.transparent&&(e.receiveShadow=e.castShadow=!0)}),g&&l.add(g);let S=[`driver`,`paste`].includes(c.mode),C=c.mode===`slide`&&!(c.id===`mains`&&!m),w=[`film`,`panel`].includes(c.id)||c.id===`slots`&&!m,T=mj(0,-245,430),E=mj(),D=mj(),O=mj(),k=c.scene===`rear`||c.scene===`power`;u.scale.setScalar(k?.9:t?[`board`,`ram`].includes(c.scene)?1.34:c.scene===`case`?.9:1.03:1.15),u.position.y=t?78:0,(c.scene===`board`||c.scene===`ram`)&&u.position.set(65,40,0);let A=t=>{let n=document.createElement(`div`);return n.className=t,e.append(n),n},j=g&&A(`grab`),M=g&&A(`dropZone`);function N(e,t){e.style.left=(360+t.x)/7.2+`%`,e.style.top=(340-t.y)/6.8+`%`}function P(){if(f.shadow.needsUpdate=!0,u.rotation.set(s.pitch+(k?.12:0),s.yaw-(k?.14:0),-.038),!g)return;u.updateMatrixWorld();let e=h.clone().applyMatrix4(u.matrixWorld);if(c.id===`lock`&&C&&e.copy(u.localToWorld(h.clone().add(mj(0,59*(1-Math.cos(1.3)),59*Math.sin(1.3))))),e.z=T.z,E.copy(C?e:T),D.copy(C?T:e),C&&!w){let e=[`clips`,`lever`,`mains`].includes(c.id);D.copy(E),D.y=tM(D.y+(e?92:-92),-285,298)}N(M,D),O.copy(E)}g&&(j.tabIndex=0,j.setAttribute(`role`,`group`),j.setAttribute(`aria-label`,c.tool+`. Use arrow keys to move and Enter to release. Escape to return.`),j.setAttribute(`aria-describedby`,`message`),j.dataset.label=`Drag`,M.setAttribute(`aria-hidden`,`true`),g.rotation.x=.23,g.rotation.y=-.26,c.id===`film`&&g.scale.setScalar(1.2),c.id===`psu`&&(g.rotation.set(.4,-.53,-.045),g.scale.setScalar(1.07)),c.id===`clips`||c.id===`slots`&&m)&&g.scale.setScalar(.45);let F,ee=!1,I=!1,L,te=g?.rotation.clone(),R=g?.scale.clone(),ne=window.matchMedia?.(`(prefers-reduced-motion: reduce)`),z=()=>!window.requestAnimationFrame||ne?.matches,B=new X,re=()=>tM(15840/(e.clientWidth||720),39,54),ie=()=>O.distanceTo(D)<=re()&&O.distanceTo(E)>20;function ae(){p?.render(l,d)}function oe(){if(g){let t=ee||!!F?.carry;g.rotation.copy(te),g.scale.copy(R),g.position.copy(O);let n=t?Math.min(1,O.distanceTo(E)/110):0,r=t?tM(1-O.distanceTo(D)/185,0,1):0;if(c.id===`panel`&&(g.rotation.copy(u.rotation),g.scale.setScalar(.88-.57*r)),c.id===`refit`&&g.scale.setScalar(.3+.58*r),c.id===`mount`&&g.scale.setScalar(.48+.42*r),(c.id===`cpu`||c.id.startsWith(`fanFit`))&&g.scale.setScalar(1+.77*r),(c.id===`bracket`||c.id===`shield`)&&(g.rotation.z=n*Math.PI/2),c.id===`film`&&(g.rotation.x=.23+n*.6),(c.mode===`plug`||c.id===`cpu`||c.id===`mount`||c.id===`refit`)&&(g.rotation.x=.23+(u.rotation.x-.23)*r,g.rotation.y=-.26+(u.rotation.y+.26)*r,g.rotation.z=u.rotation.z*r),S&&(g.rotation.x=.23,g.rotation.z=-.36-n*Math.max(0,O.x/220)*.74,t&&g.position.sub(mj(-114*n,0,0).applyEuler(g.rotation))),c.id.startsWith(`ram`)&&(g.rotation.z=n*Math.PI/2),c.id===`psu`&&!z()&&(g.rotation.y+=n*(1-r)*.5,g.rotation.x+=n*(1-r)*.17),c.mode===`plug`&&!z()&&g.rotateY(-r*1.25),c.id.startsWith(`ssd`)&&!z()&&g.rotateY(r*.48),C&&!w){let e=tM((O.y-E.y)/(D.y-E.y),0,1),t=u.localToWorld(h.clone());if(g.position.copy(t),g.rotation.copy(u.rotation),c.id===`lever`||c.id===`lock`){let t=(c.id===`lever`?e:1-e)*1.3;g.rotateZ(Math.PI/2).rotateY(t),g.position.copy(u.localToWorld(h.clone().add(mj(0,59*(1-Math.cos(t)),59*Math.sin(t)))))}else c.id===`mains`?(g.scale.setScalar(u.scale.x),g.rotateX(.23-.46*e)):b?(g.scale.setScalar(.52),g.position.y-=e*10):(g.rotateX((e-.5)*1.1),g.position.y+=(D.y-E.y)*e*.28)}else S||(g.rotateZ(B.x),g.rotateX(B.y));N(j,O),e.classList.toggle(`holding`,!!t),M.classList.toggle(`fit`,t&&ie())}ae()}if(P(),oe(),!t&&!z()&&p?.isWebGLRenderer){let e=0;function V(t){L=requestAnimationFrame(V),t-e<32||document.hidden||z()||(e=t,y.forEach((e,n)=>e.rotation.z=(n%2?1:-1)*t*.005),ae())}L=requestAnimationFrame(V)}function se(e){ee=!1,F=null,B.set(0,0),O.copy(E),oe(),e&&o(e)}function ce(e,t,n){let r=performance.now();function i(a){let o=z()?1:tM((a-r)/e,0,1);t(o),o<1?L=requestAnimationFrame(i):(L=null,n())}L=requestAnimationFrame(i)}function le(){if(!ie()){let e=`Drag the model to the orange ring and release there.`;if(z())return se(e);I=!0;let t=O.clone();ce(290,e=>{O.lerpVectors(t,E,1-(1-e)**3),O.y+=24*Math.sin(Math.PI*e),B.multiplyScalar(.7),oe()},()=>{I=!1,se(e)});return}I=!0;let t=()=>a(m,ee);if(z())return t();e.classList.add(`seating`);let n=tj({step:c,idx:m,rig:u,socket:h,item:g,camera:d,fastener:_,paste:v,rotors:y,light:x,goal:D});ce(n.duration,e=>{n.frame(e),f.shadow.needsUpdate=e<.32||e>.72,ae()},t)}let H=t=>{let n=e.getBoundingClientRect();return mj(((t.clientX-n.left)/n.width-.5)*720,(.5-(t.clientY-n.top)/n.height)*680,T.z)};function ue(e){if(!g)return!1;if(e.distanceTo(E)<re())return!0;let t=new d7(mj(e.x,e.y,1e3),mj(0,0,-1));return g.updateMatrixWorld(),!!t.intersectObject(g,!0).length}return e.onpointerdown=t=>{if(I||F||t.button!==0)return;t.preventDefault(),ee&&se();let n=H(t);F={from:n,carry:ue(n),id:t.pointerId,...s},e.setPointerCapture?.(t.pointerId),F.carry&&oe()},e.onpointermove=e=>{if(I||!F||F.id!==e.pointerId)return;let t=H(e),n=t.clone().sub(F.from);F.carry?(z()||C||S||(B.x=tM((O.x-t.x)*.003,-.14,.14),B.y=tM((O.y-t.y)*.003,-.12,.12),B.multiplyScalar(Math.min(1,t.distanceTo(D)/120))),O.copy(E).add(n).lerp(t,Math.min(1,n.length()/120))):(s.yaw=tM(F.yaw+n.x*.005,-.75,.75),s.pitch=tM(F.pitch-n.y*.005,-.6,.6),P()),oe()},e.onpointerup=e=>{!I&&F&&F.id===e.pointerId&&(F.carry&&H(e).distanceTo(F.from)>16&&O.distanceTo(E)>12?(O.copy(H(e)),oe(),le()):se())},e.onpointercancel=e.onlostpointercapture=e=>{!I&&F?.id===e.pointerId&&se()},j&&(j.onkeydown=e=>{if(I||F)return;let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key];if(t){ee=!0;let n=e.shiftKey?10:35;O.x=tM(O.x+t[0]*n,-350,350),O.y=tM(O.y+t[1]*n,-330,330),oe();let{x:r,y:i}=D.clone().sub(O);o(ie()?`In position. Press Enter to release.`:`Move `+[Math.abs(i)>24&&(i>0?`up`:`down`),Math.abs(r)>24&&(r>0?`right`:`left`)].filter(Boolean).join(` and `)+`.`)}else if(e.key===`Escape`)se(`Returned to start.`);else if(ee&&[`Enter`,` `].includes(e.key))le();else return;e.preventDefault()}),()=>{L&&cancelAnimationFrame(L),f.shadow.dispose(),mO(l),p?.renderLists?.dispose()}}var rM={__name:`WorkbenchCanvas`,props:{step:Object,parts:Array,completed:Set,hits:Array,view:Object},emits:[`drop`,`feedback`],setup(e,{expose:t,emit:n}){let r=e,i=n,a=_r(),o;return xo(()=>{o=nM(a.value,r.step,r.parts,e=>r.completed.has(e),r.hits,(e,t)=>i(`drop`,e,t),e=>i(`feedback`,e),r.view)}),wo(()=>o?.()),t({focus:()=>a.value.querySelector(`.grab`)?.focus({preventScroll:!0})}),(e,t)=>(K(),q(`div`,{id:`drawing`,ref_key:`host`,ref:a},null,512))}},iM={class:`benchHead`},aM={class:`meter`},oM={class:`kicker`},sM={key:0,class:`benchItem`},cM={key:1},lM={class:`toolRow`},uM={key:0},dM={key:2,class:`pasteOptions`},fM={class:`workActions`},pM=[`disabled`],mM={key:1,class:`workText`},hM={class:`actions`},gM={class:`bench`},_M={key:0,class:`benchLabel`},vM={key:1},yM={class:`timeline`},bM=[`id`,`disabled`,`onClick`],xM=[`id`,`disabled`,`onClick`],SM={__name:`Practice`,props:{config:Array,sample:Boolean,advisories:Array},emits:[`builder`,`manual`],setup(e,{emit:t}){let n=e,r=t,i={pitch:.22,yaw:-.3},a=bm(n.config),o=_A(n.config,a),s=ir(o.state),c=yd(()=>mA(a,s.factory)),l=yd(()=>c.value[s.pos]),u=yd(()=>new Set(c.value.slice(0,s.pos).map(e=>e.id))),d=yd(()=>fA.map((e,t)=>({name:e,first:c.value.findIndex(e=>e.phase===t),last:c.value.findLastIndex(e=>e.phase===t)}))),f=yd(()=>l.value.id===`input`?[a[24]?.name,a[25]?.name].filter(Boolean).join(` · `):a[l.value.index]?.name),p=yd(()=>{let e=l.value;return e.mode===`driver`?`Drag the screwdriver to the marked screw.`:e.mode===`paste`?`Drag the syringe to the marked spot.`:e.mode===`plug`?`Drag the connector to the marked port.`:e.mode===`slide`&&(e.id!==`mains`||s.hits.length)?`Slide the highlighted piece to the ring.`:`Drag the ${e.tool.toLowerCase()} to the ring.`}),m=_r(),h=_r(),g=_r(),_=_r(``),v=_r(null),y=_r(0),b=_r(!1),x=yd(()=>[s.pos,s.hits.length,s.factory].join(`-`));fa(s,()=>{try{localStorage.setItem(o.key,JSON.stringify(s))}catch{}},{immediate:!0}),fa(x,()=>_.value=``);function S(e,t){s.hits.push(e),s.hits.length===l.value.targets.length&&(s.pos++,s.hits=[],b.value=!0),t&&gi(()=>{l.value?m.value?.focus():g.value?.focus({preventScroll:!0})})}function C(){b.value=!1,s.hits.length?s.hits.pop():s.pos>0&&(s.pos--,s.hits=l.value.targets.slice(0,-1).map((e,t)=>t))}function w(e){e>=s.pos?v.value=null:(y.value=e,v.value=`replay`)}function T(e){v.value=null,b.value=!1,Object.assign(s,{pos:e,hits:[],factory:e<=c.value.findIndex(e=>e.id===`film`)?!1:s.factory}),gi(()=>{innerWidth<=800?h.value?.parentElement.scrollIntoView?.({block:`start`}):h.value&&(h.value.scrollTop=0)})}return(t,n)=>(K(),q(wl,null,[J(`section`,{ref_key:`copy`,ref:h,class:ie([`workCopy`,{reveal:b.value}])},[J(`div`,iM,[J(`button`,{id:`contents`,onClick:n[0]||=e=>v.value=`steps`},W(e.sample?`Starter PC`:`Steps`)+` · `+W(s.pos)+` / `+W(c.value.length)+` ☰ `,1),J(`div`,null,[J(`button`,{id:`manual`,onClick:n[1]||=e=>r(`manual`)},`Manual ↗`),J(`button`,{id:`restart`,onClick:n[2]||=e=>v.value=`restart`},`Restart`)])]),J(`div`,aM,[J(`b`,{style:R({width:100*s.pos/c.value.length+`%`})},null,4)]),l.value?(K(),q(`div`,{class:`workText`,key:s.pos},[J(`div`,oM,[n[13]||=J(`b`,null,null,-1),hu(W(G(fA)[l.value.phase])+` / Step `+W(G(lh)(s.pos)),1)]),J(`h1`,null,W(l.value.title),1),f.value?(K(),q(`strong`,sM,W(f.value),1)):gu(``,!0),J(`p`,null,W(l.value.text),1),l.value.id===`open`&&!e.sample&&e.advisories.length?(K(),q(`small`,cM,W(e.advisories.join(` `)),1)):gu(``,!0),J(`div`,lM,[J(`span`,{id:`message`,role:`status`,class:ie({alert:_.value})},[hu(W(_.value||p.value)+` `,1),_.value?gu(``,!0):(K(),q(`b`,uM,W(l.value.targets[s.hits.length]?.[2]),1))],2)]),l.value.id===`film`?(K(),q(`div`,dM,[n[16]||=J(`strong`,null,`Practice surface`,-1),J(`label`,null,[ia(J(`input`,{type:`radio`,name:`surface`,id:`clean`,"onUpdate:modelValue":n[3]||=e=>s.factory=e,value:!1},null,512),[[gp,s.factory]]),n[14]||=hu(` Clean surfaces · apply fresh paste`,-1)]),J(`label`,null,[ia(J(`input`,{type:`radio`,name:`surface`,id:`coated`,"onUpdate:modelValue":n[4]||=e=>s.factory=e,value:!0},null,512),[[gp,s.factory]]),n[15]||=hu(` Factory paste · skip application`,-1)]),J(`small`,null,W(/redux|Kraken/.test(G(a)[7].name)?`This cooler normally ships with paste. Choose clean surfaces to practice a reinstallation.`:`Inspect the base and use the path that matches your cooler.`),1)])):gu(``,!0),J(`div`,fM,[J(`button`,{id:`undoAction`,onClick:C,disabled:!s.pos&&!s.hits.length},` ↶ Undo`,8,pM),n[17]||=J(`small`,null,`Drag empty space to rotate`,-1)])])):(K(),q(`div`,mM,[n[18]||=J(`div`,{class:`kicker`},[J(`b`),hu(`POST passed · simulation`)],-1),n[19]||=J(`h1`,null,`Ready to run`,-1),J(`p`,null,W(G(a)[0].name)+` · `+W(G(a)[2].gb)+` GB RAM · `+W(G(a)[3].name),1),J(`p`,null,` All `+W(c.value.length)+` steps completed. After installing the OS on a real PC, install official drivers and updates, then check temperatures and stability. `,1),J(`div`,hM,[J(`button`,{ref_key:`finish`,ref:g,id:`returnBuild`,class:`primary`,onClick:n[5]||=e=>r(`builder`)},W(e.sample?`Back to my build →`:`View build →`),513),J(`button`,{id:`again`,onClick:n[6]||=e=>v.value=`restart`},` Practice again `)])]))],2),J(`div`,gM,[l.value?(K(),q(`div`,_M,[hu(W(l.value.tool)+` `,1),J(`span`,null,`Move `+W(s.hits.length+1)+` / `+W(l.value.targets.length),1)])):gu(``,!0),(K(),su(rM,{ref_key:`canvas`,ref:m,key:x.value,step:l.value,parts:G(a),hits:s.hits,completed:u.value,view:i,onDrop:S,onFeedback:n[7]||=e=>_.value=e},null,8,[`step`,`parts`,`hits`,`completed`])),l.value?(K(),q(`small`,vM,`Practice layout · Follow your hardware manuals`)):gu(``,!0)]),J(`div`,yM,[(K(!0),q(wl,null,cs(d.value,({name:e,first:t,last:n},r)=>(K(),q(`button`,{key:e,id:`phase`+r,class:ie({active:l.value?.phase===r,passed:s.pos>n}),disabled:t>s.pos||t<0,onClick:e=>w(t)},[J(`span`,null,W(s.pos>n?`✓`:G(lh)(r)),1),hu(W(e),1)],10,bM))),128))]),v.value===`steps`?(K(),su(Eh,{key:0,title:`Assembly steps`,onClose:n[8]||=e=>v.value=null},{default:ra(()=>[(K(!0),q(wl,null,cs(c.value,(e,t)=>(K(),q(`button`,{key:e.id,id:`goStep`+t,class:`item`,disabled:t>s.pos,onClick:e=>w(t)},W(G(lh)(t))+` / `+W(e.title)+` `+W(t<s.pos?`✓`:``),9,xM))),128))]),_:1})):gu(``,!0),v.value===`replay`?(K(),su(Eh,{key:1,title:`Replay from here?`,onClose:n[10]||=e=>v.value=null},{default:ra(()=>[J(`p`,null,` This rewinds the simulation to step `+W(y.value+1)+`. Later steps will need to be done again. `,1),J(`button`,{id:`confirmReplay`,class:`primary`,onClick:n[9]||=e=>T(y.value)},` Replay `)]),_:1})):gu(``,!0),v.value===`restart`?(K(),su(Eh,{key:2,title:`Restart assembly?`,onClose:n[12]||=e=>v.value=null},{default:ra(()=>[n[20]||=J(`p`,null,` Clear practice progress for this configuration? Your parts list and prices stay unchanged. `,-1),J(`button`,{id:`confirmRestart`,class:`primary`,onClick:n[11]||=e=>T(0)},` Restart from step 1 `)]),_:1})):gu(``,!0)],64))}},CM={id:`workshop`,"aria-label":`Assembly workbench`},wM={key:0,class:`blocker`},TM={class:`actions`},EM={__name:`Assembly`,emits:[`builder`,`manual`],setup(e,{emit:t}){let n=t,r=_r(!1),i=Tm.value.errors.filter(e=>e.advisory).map(e=>e.message),a=Tm.value.errors.filter(e=>!e.advisory).map(e=>e.message);return Tm.value.count<8&&a.unshift(`Choose all eight core components, including a graphics option.`),(e,t)=>(K(),q(`section`,CM,[G(a).length&&!r.value?(K(),q(`div`,wM,[t[4]||=J(`div`,{class:`kicker`},[J(`b`),hu(`Assembly check`)],-1),t[5]||=J(`h1`,null,`Check your parts`,-1),J(`p`,null,W(G(a).join(` `)),1),J(`div`,TM,[J(`button`,{id:`fixBuild`,class:`primary`,onClick:t[0]||=e=>n(`builder`)},` Edit build →`),J(`button`,{id:`practice`,onClick:t[1]||=e=>r.value=!0},`Use starter PC`)]),t[6]||=J(`small`,null,`Practice leaves your selected parts and prices unchanged.`,-1)])):(K(),su(SM,{key:1,config:r.value?G(ym):G(Y).parts,sample:r.value,advisories:G(i),onManual:t[2]||=e=>n(`manual`),onBuilder:t[3]||=e=>n(`builder`)},null,8,[`config`,`sample`,`advisories`]))]))}},eN=[`id`,`aria-current`,`onClick`],tN={class:`tools`},nN={id:`tags`,role:`group`,"aria-label":`Parts index`},rN=[`id`,`onClick`],iN=[`id`,`src`],aN=[`id`,`onClick`];tm({__name:`App`,setup(e){rh();let t={learn:`Field guide`,build:`PC builder`,assembly:`Assembly`},n=()=>Object.hasOwn(t,location.hash.slice(1))?location.hash.slice(1):`learn`,r=_r(n()),i=_r(0),a=_r(0),o=_r(null),s=_r(0),c=_r([]),l=yd(()=>r.value===`build`);ua(()=>{document.body.classList.toggle(`building`,l.value),document.body.classList.toggle(`assembling`,r.value===`assembly`)});function u(){r.value!==n()&&(o.value=null,r.value=n())}function d(e){o.value=null,location.hash!==`#`+e&&(location.hash=e),r.value=e}xo(()=>{window.addEventListener(`hashchange`,u)}),wo(()=>{window.removeEventListener(`hashchange`,u)});function f(e){d(`learn`),i.value=e,innerWidth<=800&&gi(()=>{document.getElementById(`tag`+e)?.scrollIntoView?.({inline:`center`,block:`nearest`}),window.scrollTo?.(0,0)})}function p(e){if(!l.value)return f(e);a.value=om(e),s.value=e,o.value=`picker`}return(e,n)=>(K(),q(wl,null,[J(`header`,null,[n[12]||=J(`div`,{class:`wordmark`},[J(`svg`,{width:`43`,height:`36`,viewBox:`0 0 43 36`,fill:`currentColor`},[J(`path`,{d:`M0 34 11 2h9L9 34zm12 0L23 2h9L21 34zm12 0L35 2h8L32 34z`})]),hu(`PC LAB `)],-1),J(`nav`,null,[(K(),q(wl,null,cs(t,(e,t)=>J(`button`,{key:t,id:t,class:ie({on:r.value===t}),"aria-current":r.value===t?`page`:null,onClick:e=>d(t)},W(e),11,eN)),64))]),J(`div`,tN,[J(`button`,{id:`progress`,onClick:n[0]||=e=>o.value=`index`},[...n[11]||=[J(`span`,null,`Index ☰`,-1)]]),J(`button`,{id:`help`,"aria-label":`How it works`,onClick:n[1]||=e=>o.value=`help`},` ? `)])]),J(`main`,null,[J(`aside`,null,[l.value?(K(),su(nA,{key:0,section:a.value,"onUpdate:section":n[2]||=e=>a.value=e,onSelect:p,onAssemble:n[3]||=e=>d(`assembly`)},null,8,[`section`])):r.value===`learn`?(K(),su(ck,{key:1,current:i.value,onSelect:f,onNavigate:d},null,8,[`current`])):gu(``,!0)]),fu(nk,{page:r.value,current:i.value,onSelect:p,onThumbnail:n[4]||=(e,t)=>c.value[e]=t},null,8,[`page`,`current`])]),J(`div`,nN,[(K(!0),q(wl,null,cs(G(cm),([e],t)=>(K(),q(`button`,{key:t,id:`tag`+t,class:ie({active:!l.value&&i.value===t,missing:l.value&&G(Y).parts[t]==null}),onClick:e=>p(t)},[J(`span`,null,W(l.value&&G(Y).parts[t]==null?`+`:G(lh)(t)),1),J(`img`,{id:`thumb`+t,src:c.value[t],alt:``},null,8,iN),J(`b`,null,W(e),1)],10,rN))),128))]),o.value===`help`&&r.value===`assembly`?(K(),su(yA,{key:0,onClose:n[5]||=e=>o.value=null})):gu(``,!0),r.value===`assembly`?(K(),su(EM,{key:1,onManual:n[6]||=e=>o.value=`help`,onBuilder:n[7]||=e=>d(`build`)})):gu(``,!0),o.value===`picker`?(K(),su(dA,{key:2,index:s.value,onClose:n[8]||=e=>o.value=null},null,8,[`index`])):gu(``,!0),o.value===`index`?(K(),su(Eh,{key:3,title:`Field guide`,onClose:n[9]||=e=>o.value=null},{default:ra(()=>[(K(!0),q(wl,null,cs(G(uh).slice(0,8),(e,t)=>(K(),q(`button`,{key:t,id:`lesson`+t,class:`item`,onClick:e=>f(t)},[hu(W(G(lh)(t))+` / `+W(e),1),fu(Ch,{name:`ArrowUpRight`})],8,aN))),128))]),_:1})):gu(``,!0),o.value===`help`&&r.value!==`assembly`?(K(),su(Eh,{key:4,title:`Using PC Lab`,onClose:n[10]||=e=>o.value=null},{default:ra(()=>[...n[13]||=[J(`p`,null,` Pick a part below or click it in the tower. Drag to rotate. Isolate pulls one component out for a closer look. The cooler is hidden during most lessons so the CPU is visible. `,-1),J(`p`,null,` Open PC builder at any time to swap parts, set a budget and save a build for comparison. Your work stays in this browser. `,-1),J(`p`,null,` The report explains power estimates and fit checks. Choose Assembly to practice installing your parts. Always check the exact manufacturer specifications before ordering. `,-1)]]),_:1})):gu(``,!0)],64))}}).mount(`#app`)})();