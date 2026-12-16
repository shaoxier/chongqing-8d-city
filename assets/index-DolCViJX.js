(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var _g={exports:{}},$c={},yg={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qa=Symbol.for("react.element"),U_=Symbol.for("react.portal"),z_=Symbol.for("react.fragment"),F_=Symbol.for("react.strict_mode"),k_=Symbol.for("react.profiler"),O_=Symbol.for("react.provider"),B_=Symbol.for("react.context"),H_=Symbol.for("react.forward_ref"),V_=Symbol.for("react.suspense"),G_=Symbol.for("react.memo"),W_=Symbol.for("react.lazy"),Lp=Symbol.iterator;function j_(t){return t===null||typeof t!="object"?null:(t=Lp&&t[Lp]||t["@@iterator"],typeof t=="function"?t:null)}var Mg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Sg=Object.assign,Eg={};function Ao(t,e,n){this.props=t,this.context=e,this.refs=Eg,this.updater=n||Mg}Ao.prototype.isReactComponent={};Ao.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ao.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function wg(){}wg.prototype=Ao.prototype;function ud(t,e,n){this.props=t,this.context=e,this.refs=Eg,this.updater=n||Mg}var hd=ud.prototype=new wg;hd.constructor=ud;Sg(hd,Ao.prototype);hd.isPureReactComponent=!0;var Dp=Array.isArray,Tg=Object.prototype.hasOwnProperty,fd={current:null},bg={key:!0,ref:!0,__self:!0,__source:!0};function Ag(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Tg.call(e,i)&&!bg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:qa,type:t,key:s,ref:o,props:r,_owner:fd.current}}function X_(t,e){return{$$typeof:qa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function dd(t){return typeof t=="object"&&t!==null&&t.$$typeof===qa}function q_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Np=/\/+/g;function yu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?q_(""+t.key):e.toString(36)}function Yl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case qa:case U_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+yu(o,0):i,Dp(r)?(n="",t!=null&&(n=t.replace(Np,"$&/")+"/"),Yl(r,e,n,"",function(c){return c})):r!=null&&(dd(r)&&(r=X_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Np,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Dp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+yu(s,a);o+=Yl(s,e,n,l,r)}else if(l=j_(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+yu(s,a++),o+=Yl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function el(t,e,n){if(t==null)return t;var i=[],r=0;return Yl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Y_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var xn={current:null},Kl={transition:null},K_={ReactCurrentDispatcher:xn,ReactCurrentBatchConfig:Kl,ReactCurrentOwner:fd};function Cg(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:el,forEach:function(t,e,n){el(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return el(t,function(){e++}),e},toArray:function(t){return el(t,function(e){return e})||[]},only:function(t){if(!dd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};nt.Component=Ao;nt.Fragment=z_;nt.Profiler=k_;nt.PureComponent=ud;nt.StrictMode=F_;nt.Suspense=V_;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K_;nt.act=Cg;nt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Sg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=fd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Tg.call(e,l)&&!bg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:qa,type:t.type,key:r,ref:s,props:i,_owner:o}};nt.createContext=function(t){return t={$$typeof:B_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:O_,_context:t},t.Consumer=t};nt.createElement=Ag;nt.createFactory=function(t){var e=Ag.bind(null,t);return e.type=t,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(t){return{$$typeof:H_,render:t}};nt.isValidElement=dd;nt.lazy=function(t){return{$$typeof:W_,_payload:{_status:-1,_result:t},_init:Y_}};nt.memo=function(t,e){return{$$typeof:G_,type:t,compare:e===void 0?null:e}};nt.startTransition=function(t){var e=Kl.transition;Kl.transition={};try{t()}finally{Kl.transition=e}};nt.unstable_act=Cg;nt.useCallback=function(t,e){return xn.current.useCallback(t,e)};nt.useContext=function(t){return xn.current.useContext(t)};nt.useDebugValue=function(){};nt.useDeferredValue=function(t){return xn.current.useDeferredValue(t)};nt.useEffect=function(t,e){return xn.current.useEffect(t,e)};nt.useId=function(){return xn.current.useId()};nt.useImperativeHandle=function(t,e,n){return xn.current.useImperativeHandle(t,e,n)};nt.useInsertionEffect=function(t,e){return xn.current.useInsertionEffect(t,e)};nt.useLayoutEffect=function(t,e){return xn.current.useLayoutEffect(t,e)};nt.useMemo=function(t,e){return xn.current.useMemo(t,e)};nt.useReducer=function(t,e,n){return xn.current.useReducer(t,e,n)};nt.useRef=function(t){return xn.current.useRef(t)};nt.useState=function(t){return xn.current.useState(t)};nt.useSyncExternalStore=function(t,e,n){return xn.current.useSyncExternalStore(t,e,n)};nt.useTransition=function(){return xn.current.useTransition()};nt.version="18.3.1";yg.exports=nt;var je=yg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_=je,Z_=Symbol.for("react.element"),Q_=Symbol.for("react.fragment"),J_=Object.prototype.hasOwnProperty,e1=$_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,t1={key:!0,ref:!0,__self:!0,__source:!0};function Rg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)J_.call(e,i)&&!t1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Z_,type:t,key:s,ref:o,props:r,_owner:e1.current}}$c.Fragment=Q_;$c.jsx=Rg;$c.jsxs=Rg;_g.exports=$c;var P=_g.exports,Pg={exports:{}},On={},Lg={exports:{}},Dg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(N,k){var B=N.length;N.push(k);e:for(;0<B;){var $=B-1>>>1,ne=N[$];if(0<r(ne,k))N[$]=k,N[B]=ne,B=$;else break e}}function n(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var k=N[0],B=N.pop();if(B!==k){N[0]=B;e:for(var $=0,ne=N.length,xe=ne>>>1;$<xe;){var q=2*($+1)-1,ee=N[q],ce=q+1,ae=N[ce];if(0>r(ee,B))ce<ne&&0>r(ae,ee)?(N[$]=ae,N[ce]=B,$=ce):(N[$]=ee,N[q]=B,$=q);else if(ce<ne&&0>r(ae,B))N[$]=ae,N[ce]=B,$=ce;else break e}}return k}function r(N,k){var B=N.sortIndex-k.sortIndex;return B!==0?B:N.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],h=1,f=null,d=3,m=!1,_=!1,v=!1,p=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(N){for(var k=n(c);k!==null;){if(k.callback===null)i(c);else if(k.startTime<=N)i(c),k.sortIndex=k.expirationTime,e(l,k);else break;k=n(c)}}function y(N){if(v=!1,x(N),!_)if(n(l)!==null)_=!0,U(M);else{var k=n(c);k!==null&&W(y,k.startTime-N)}}function M(N,k){_=!1,v&&(v=!1,u(b),b=-1),m=!0;var B=d;try{for(x(k),f=n(l);f!==null&&(!(f.expirationTime>k)||N&&!C());){var $=f.callback;if(typeof $=="function"){f.callback=null,d=f.priorityLevel;var ne=$(f.expirationTime<=k);k=t.unstable_now(),typeof ne=="function"?f.callback=ne:f===n(l)&&i(l),x(k)}else i(l);f=n(l)}if(f!==null)var xe=!0;else{var q=n(c);q!==null&&W(y,q.startTime-k),xe=!1}return xe}finally{f=null,d=B,m=!1}}var S=!1,E=null,b=-1,T=5,w=-1;function C(){return!(t.unstable_now()-w<T)}function D(){if(E!==null){var N=t.unstable_now();w=N;var k=!0;try{k=E(!0,N)}finally{k?A():(S=!1,E=null)}}else S=!1}var A;if(typeof g=="function")A=function(){g(D)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,F=I.port2;I.port1.onmessage=D,A=function(){F.postMessage(null)}}else A=function(){p(D,0)};function U(N){E=N,S||(S=!0,A())}function W(N,k){b=p(function(){N(t.unstable_now())},k)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(N){N.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,U(M))},t.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<N?Math.floor(1e3/N):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(N){switch(d){case 1:case 2:case 3:var k=3;break;default:k=d}var B=d;d=k;try{return N()}finally{d=B}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(N,k){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var B=d;d=N;try{return k()}finally{d=B}},t.unstable_scheduleCallback=function(N,k,B){var $=t.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?$+B:$):B=$,N){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=B+ne,N={id:h++,callback:k,priorityLevel:N,startTime:B,expirationTime:ne,sortIndex:-1},B>$?(N.sortIndex=B,e(c,N),n(l)===null&&N===n(c)&&(v?(u(b),b=-1):v=!0,W(y,B-$))):(N.sortIndex=ne,e(l,N),_||m||(_=!0,U(M))),N},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(N){var k=d;return function(){var B=d;d=k;try{return N.apply(this,arguments)}finally{d=B}}}})(Dg);Lg.exports=Dg;var n1=Lg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i1=je,kn=n1;function he(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ng=new Set,Ea={};function ds(t,e){ho(t,e),ho(t+"Capture",e)}function ho(t,e){for(Ea[t]=e,t=0;t<e.length;t++)Ng.add(e[t])}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bh=Object.prototype.hasOwnProperty,r1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ip={},Up={};function s1(t){return bh.call(Up,t)?!0:bh.call(Ip,t)?!1:r1.test(t)?Up[t]=!0:(Ip[t]=!0,!1)}function o1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function a1(t,e,n,i){if(e===null||typeof e>"u"||o1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function _n(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var nn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){nn[t]=new _n(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];nn[e]=new _n(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){nn[t]=new _n(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){nn[t]=new _n(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){nn[t]=new _n(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){nn[t]=new _n(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){nn[t]=new _n(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){nn[t]=new _n(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){nn[t]=new _n(t,5,!1,t.toLowerCase(),null,!1,!1)});var pd=/[\-:]([a-z])/g;function md(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(pd,md);nn[e]=new _n(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(pd,md);nn[e]=new _n(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(pd,md);nn[e]=new _n(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){nn[t]=new _n(t,1,!1,t.toLowerCase(),null,!1,!1)});nn.xlinkHref=new _n("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){nn[t]=new _n(t,1,!1,t.toLowerCase(),null,!0,!0)});function gd(t,e,n,i){var r=nn.hasOwnProperty(e)?nn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(a1(e,n,r,i)&&(n=null),i||r===null?s1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ji=i1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,tl=Symbol.for("react.element"),ks=Symbol.for("react.portal"),Os=Symbol.for("react.fragment"),vd=Symbol.for("react.strict_mode"),Ah=Symbol.for("react.profiler"),Ig=Symbol.for("react.provider"),Ug=Symbol.for("react.context"),xd=Symbol.for("react.forward_ref"),Ch=Symbol.for("react.suspense"),Rh=Symbol.for("react.suspense_list"),_d=Symbol.for("react.memo"),dr=Symbol.for("react.lazy"),zg=Symbol.for("react.offscreen"),zp=Symbol.iterator;function Bo(t){return t===null||typeof t!="object"?null:(t=zp&&t[zp]||t["@@iterator"],typeof t=="function"?t:null)}var Ut=Object.assign,Mu;function na(t){if(Mu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Mu=e&&e[1]||""}return`
`+Mu+t}var Su=!1;function Eu(t,e){if(!t||Su)return"";Su=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Su=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?na(t):""}function l1(t){switch(t.tag){case 5:return na(t.type);case 16:return na("Lazy");case 13:return na("Suspense");case 19:return na("SuspenseList");case 0:case 2:case 15:return t=Eu(t.type,!1),t;case 11:return t=Eu(t.type.render,!1),t;case 1:return t=Eu(t.type,!0),t;default:return""}}function Ph(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Os:return"Fragment";case ks:return"Portal";case Ah:return"Profiler";case vd:return"StrictMode";case Ch:return"Suspense";case Rh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ug:return(t.displayName||"Context")+".Consumer";case Ig:return(t._context.displayName||"Context")+".Provider";case xd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _d:return e=t.displayName||null,e!==null?e:Ph(t.type)||"Memo";case dr:e=t._payload,t=t._init;try{return Ph(t(e))}catch{}}return null}function c1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ph(e);case 8:return e===vd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Nr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function u1(t){var e=Fg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function nl(t){t._valueTracker||(t._valueTracker=u1(t))}function kg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Fg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function dc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Lh(t,e){var n=e.checked;return Ut({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Fp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Nr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Og(t,e){e=e.checked,e!=null&&gd(t,"checked",e,!1)}function Dh(t,e){Og(t,e);var n=Nr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Nh(t,e.type,n):e.hasOwnProperty("defaultValue")&&Nh(t,e.type,Nr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function kp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Nh(t,e,n){(e!=="number"||dc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ia=Array.isArray;function Js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Nr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ih(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(he(91));return Ut({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Op(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(he(92));if(ia(n)){if(1<n.length)throw Error(he(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Nr(n)}}function Bg(t,e){var n=Nr(e.value),i=Nr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Bp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Hg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Uh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Hg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var il,Vg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(il=il||document.createElement("div"),il.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=il.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function wa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ca={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},h1=["Webkit","ms","Moz","O"];Object.keys(ca).forEach(function(t){h1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ca[e]=ca[t]})});function Gg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ca.hasOwnProperty(t)&&ca[t]?(""+e).trim():e+"px"}function Wg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Gg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var f1=Ut({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zh(t,e){if(e){if(f1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(he(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(he(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(he(61))}if(e.style!=null&&typeof e.style!="object")throw Error(he(62))}}function Fh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kh=null;function yd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Oh=null,eo=null,to=null;function Hp(t){if(t=$a(t)){if(typeof Oh!="function")throw Error(he(280));var e=t.stateNode;e&&(e=tu(e),Oh(t.stateNode,t.type,e))}}function jg(t){eo?to?to.push(t):to=[t]:eo=t}function Xg(){if(eo){var t=eo,e=to;if(to=eo=null,Hp(t),e)for(t=0;t<e.length;t++)Hp(e[t])}}function qg(t,e){return t(e)}function Yg(){}var wu=!1;function Kg(t,e,n){if(wu)return t(e,n);wu=!0;try{return qg(t,e,n)}finally{wu=!1,(eo!==null||to!==null)&&(Yg(),Xg())}}function Ta(t,e){var n=t.stateNode;if(n===null)return null;var i=tu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(he(231,e,typeof n));return n}var Bh=!1;if(Yi)try{var Ho={};Object.defineProperty(Ho,"passive",{get:function(){Bh=!0}}),window.addEventListener("test",Ho,Ho),window.removeEventListener("test",Ho,Ho)}catch{Bh=!1}function d1(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var ua=!1,pc=null,mc=!1,Hh=null,p1={onError:function(t){ua=!0,pc=t}};function m1(t,e,n,i,r,s,o,a,l){ua=!1,pc=null,d1.apply(p1,arguments)}function g1(t,e,n,i,r,s,o,a,l){if(m1.apply(this,arguments),ua){if(ua){var c=pc;ua=!1,pc=null}else throw Error(he(198));mc||(mc=!0,Hh=c)}}function ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $g(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Vp(t){if(ps(t)!==t)throw Error(he(188))}function v1(t){var e=t.alternate;if(!e){if(e=ps(t),e===null)throw Error(he(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Vp(r),t;if(s===i)return Vp(r),e;s=s.sibling}throw Error(he(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(he(189))}}if(n.alternate!==i)throw Error(he(190))}if(n.tag!==3)throw Error(he(188));return n.stateNode.current===n?t:e}function Zg(t){return t=v1(t),t!==null?Qg(t):null}function Qg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Qg(t);if(e!==null)return e;t=t.sibling}return null}var Jg=kn.unstable_scheduleCallback,Gp=kn.unstable_cancelCallback,x1=kn.unstable_shouldYield,_1=kn.unstable_requestPaint,Ft=kn.unstable_now,y1=kn.unstable_getCurrentPriorityLevel,Md=kn.unstable_ImmediatePriority,ev=kn.unstable_UserBlockingPriority,gc=kn.unstable_NormalPriority,M1=kn.unstable_LowPriority,tv=kn.unstable_IdlePriority,Zc=null,wi=null;function S1(t){if(wi&&typeof wi.onCommitFiberRoot=="function")try{wi.onCommitFiberRoot(Zc,t,void 0,(t.current.flags&128)===128)}catch{}}var ui=Math.clz32?Math.clz32:T1,E1=Math.log,w1=Math.LN2;function T1(t){return t>>>=0,t===0?32:31-(E1(t)/w1|0)|0}var rl=64,sl=4194304;function ra(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function vc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ra(a):(s&=o,s!==0&&(i=ra(s)))}else o=n&~r,o!==0?i=ra(o):s!==0&&(i=ra(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ui(e),r=1<<n,i|=t[n],e&=~r;return i}function b1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function A1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ui(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=b1(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Vh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function nv(){var t=rl;return rl<<=1,!(rl&4194240)&&(rl=64),t}function Tu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ya(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ui(e),t[e]=n}function C1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ui(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Sd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ui(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var xt=0;function iv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var rv,Ed,sv,ov,av,Gh=!1,ol=[],Er=null,wr=null,Tr=null,ba=new Map,Aa=new Map,mr=[],R1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wp(t,e){switch(t){case"focusin":case"focusout":Er=null;break;case"dragenter":case"dragleave":wr=null;break;case"mouseover":case"mouseout":Tr=null;break;case"pointerover":case"pointerout":ba.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Aa.delete(e.pointerId)}}function Vo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=$a(e),e!==null&&Ed(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function P1(t,e,n,i,r){switch(e){case"focusin":return Er=Vo(Er,t,e,n,i,r),!0;case"dragenter":return wr=Vo(wr,t,e,n,i,r),!0;case"mouseover":return Tr=Vo(Tr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ba.set(s,Vo(ba.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Aa.set(s,Vo(Aa.get(s)||null,t,e,n,i,r)),!0}return!1}function lv(t){var e=Zr(t.target);if(e!==null){var n=ps(e);if(n!==null){if(e=n.tag,e===13){if(e=$g(n),e!==null){t.blockedOn=e,av(t.priority,function(){sv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $l(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Wh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);kh=i,n.target.dispatchEvent(i),kh=null}else return e=$a(n),e!==null&&Ed(e),t.blockedOn=n,!1;e.shift()}return!0}function jp(t,e,n){$l(t)&&n.delete(e)}function L1(){Gh=!1,Er!==null&&$l(Er)&&(Er=null),wr!==null&&$l(wr)&&(wr=null),Tr!==null&&$l(Tr)&&(Tr=null),ba.forEach(jp),Aa.forEach(jp)}function Go(t,e){t.blockedOn===e&&(t.blockedOn=null,Gh||(Gh=!0,kn.unstable_scheduleCallback(kn.unstable_NormalPriority,L1)))}function Ca(t){function e(r){return Go(r,t)}if(0<ol.length){Go(ol[0],t);for(var n=1;n<ol.length;n++){var i=ol[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Er!==null&&Go(Er,t),wr!==null&&Go(wr,t),Tr!==null&&Go(Tr,t),ba.forEach(e),Aa.forEach(e),n=0;n<mr.length;n++)i=mr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<mr.length&&(n=mr[0],n.blockedOn===null);)lv(n),n.blockedOn===null&&mr.shift()}var no=Ji.ReactCurrentBatchConfig,xc=!0;function D1(t,e,n,i){var r=xt,s=no.transition;no.transition=null;try{xt=1,wd(t,e,n,i)}finally{xt=r,no.transition=s}}function N1(t,e,n,i){var r=xt,s=no.transition;no.transition=null;try{xt=4,wd(t,e,n,i)}finally{xt=r,no.transition=s}}function wd(t,e,n,i){if(xc){var r=Wh(t,e,n,i);if(r===null)Uu(t,e,i,_c,n),Wp(t,i);else if(P1(r,t,e,n,i))i.stopPropagation();else if(Wp(t,i),e&4&&-1<R1.indexOf(t)){for(;r!==null;){var s=$a(r);if(s!==null&&rv(s),s=Wh(t,e,n,i),s===null&&Uu(t,e,i,_c,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Uu(t,e,i,null,n)}}var _c=null;function Wh(t,e,n,i){if(_c=null,t=yd(i),t=Zr(t),t!==null)if(e=ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$g(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return _c=t,null}function cv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(y1()){case Md:return 1;case ev:return 4;case gc:case M1:return 16;case tv:return 536870912;default:return 16}default:return 16}}var xr=null,Td=null,Zl=null;function uv(){if(Zl)return Zl;var t,e=Td,n=e.length,i,r="value"in xr?xr.value:xr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Zl=r.slice(t,1<i?1-i:void 0)}function Ql(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function al(){return!0}function Xp(){return!1}function Bn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?al:Xp,this.isPropagationStopped=Xp,this}return Ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=al)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=al)},persist:function(){},isPersistent:al}),e}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bd=Bn(Co),Ka=Ut({},Co,{view:0,detail:0}),I1=Bn(Ka),bu,Au,Wo,Qc=Ut({},Ka,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ad,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wo&&(Wo&&t.type==="mousemove"?(bu=t.screenX-Wo.screenX,Au=t.screenY-Wo.screenY):Au=bu=0,Wo=t),bu)},movementY:function(t){return"movementY"in t?t.movementY:Au}}),qp=Bn(Qc),U1=Ut({},Qc,{dataTransfer:0}),z1=Bn(U1),F1=Ut({},Ka,{relatedTarget:0}),Cu=Bn(F1),k1=Ut({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),O1=Bn(k1),B1=Ut({},Co,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),H1=Bn(B1),V1=Ut({},Co,{data:0}),Yp=Bn(V1),G1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},W1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},j1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function X1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=j1[t])?!!e[t]:!1}function Ad(){return X1}var q1=Ut({},Ka,{key:function(t){if(t.key){var e=G1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?W1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ad,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Y1=Bn(q1),K1=Ut({},Qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kp=Bn(K1),$1=Ut({},Ka,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ad}),Z1=Bn($1),Q1=Ut({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),J1=Bn(Q1),ey=Ut({},Qc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ty=Bn(ey),ny=[9,13,27,32],Cd=Yi&&"CompositionEvent"in window,ha=null;Yi&&"documentMode"in document&&(ha=document.documentMode);var iy=Yi&&"TextEvent"in window&&!ha,hv=Yi&&(!Cd||ha&&8<ha&&11>=ha),$p=" ",Zp=!1;function fv(t,e){switch(t){case"keyup":return ny.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Bs=!1;function ry(t,e){switch(t){case"compositionend":return dv(e);case"keypress":return e.which!==32?null:(Zp=!0,$p);case"textInput":return t=e.data,t===$p&&Zp?null:t;default:return null}}function sy(t,e){if(Bs)return t==="compositionend"||!Cd&&fv(t,e)?(t=uv(),Zl=Td=xr=null,Bs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return hv&&e.locale!=="ko"?null:e.data;default:return null}}var oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oy[t.type]:e==="textarea"}function pv(t,e,n,i){jg(i),e=yc(e,"onChange"),0<e.length&&(n=new bd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var fa=null,Ra=null;function ay(t){Tv(t,0)}function Jc(t){var e=Gs(t);if(kg(e))return t}function ly(t,e){if(t==="change")return e}var mv=!1;if(Yi){var Ru;if(Yi){var Pu="oninput"in document;if(!Pu){var Jp=document.createElement("div");Jp.setAttribute("oninput","return;"),Pu=typeof Jp.oninput=="function"}Ru=Pu}else Ru=!1;mv=Ru&&(!document.documentMode||9<document.documentMode)}function em(){fa&&(fa.detachEvent("onpropertychange",gv),Ra=fa=null)}function gv(t){if(t.propertyName==="value"&&Jc(Ra)){var e=[];pv(e,Ra,t,yd(t)),Kg(ay,e)}}function cy(t,e,n){t==="focusin"?(em(),fa=e,Ra=n,fa.attachEvent("onpropertychange",gv)):t==="focusout"&&em()}function uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Jc(Ra)}function hy(t,e){if(t==="click")return Jc(e)}function fy(t,e){if(t==="input"||t==="change")return Jc(e)}function dy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var di=typeof Object.is=="function"?Object.is:dy;function Pa(t,e){if(di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!bh.call(e,r)||!di(t[r],e[r]))return!1}return!0}function tm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function nm(t,e){var n=tm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=tm(n)}}function vv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?vv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function xv(){for(var t=window,e=dc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=dc(t.document)}return e}function Rd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function py(t){var e=xv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&vv(n.ownerDocument.documentElement,n)){if(i!==null&&Rd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=nm(n,s);var o=nm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var my=Yi&&"documentMode"in document&&11>=document.documentMode,Hs=null,jh=null,da=null,Xh=!1;function im(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xh||Hs==null||Hs!==dc(i)||(i=Hs,"selectionStart"in i&&Rd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),da&&Pa(da,i)||(da=i,i=yc(jh,"onSelect"),0<i.length&&(e=new bd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Hs)))}function ll(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Vs={animationend:ll("Animation","AnimationEnd"),animationiteration:ll("Animation","AnimationIteration"),animationstart:ll("Animation","AnimationStart"),transitionend:ll("Transition","TransitionEnd")},Lu={},_v={};Yi&&(_v=document.createElement("div").style,"AnimationEvent"in window||(delete Vs.animationend.animation,delete Vs.animationiteration.animation,delete Vs.animationstart.animation),"TransitionEvent"in window||delete Vs.transitionend.transition);function eu(t){if(Lu[t])return Lu[t];if(!Vs[t])return t;var e=Vs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in _v)return Lu[t]=e[n];return t}var yv=eu("animationend"),Mv=eu("animationiteration"),Sv=eu("animationstart"),Ev=eu("transitionend"),wv=new Map,rm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zr(t,e){wv.set(t,e),ds(e,[t])}for(var Du=0;Du<rm.length;Du++){var Nu=rm[Du],gy=Nu.toLowerCase(),vy=Nu[0].toUpperCase()+Nu.slice(1);zr(gy,"on"+vy)}zr(yv,"onAnimationEnd");zr(Mv,"onAnimationIteration");zr(Sv,"onAnimationStart");zr("dblclick","onDoubleClick");zr("focusin","onFocus");zr("focusout","onBlur");zr(Ev,"onTransitionEnd");ho("onMouseEnter",["mouseout","mouseover"]);ho("onMouseLeave",["mouseout","mouseover"]);ho("onPointerEnter",["pointerout","pointerover"]);ho("onPointerLeave",["pointerout","pointerover"]);ds("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ds("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ds("onBeforeInput",["compositionend","keypress","textInput","paste"]);ds("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ds("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ds("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xy=new Set("cancel close invalid load scroll toggle".split(" ").concat(sa));function sm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,g1(i,e,void 0,t),t.currentTarget=null}function Tv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;sm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;sm(r,a,c),s=l}}}if(mc)throw t=Hh,mc=!1,Hh=null,t}function Tt(t,e){var n=e[Zh];n===void 0&&(n=e[Zh]=new Set);var i=t+"__bubble";n.has(i)||(bv(e,t,2,!1),n.add(i))}function Iu(t,e,n){var i=0;e&&(i|=4),bv(n,t,i,e)}var cl="_reactListening"+Math.random().toString(36).slice(2);function La(t){if(!t[cl]){t[cl]=!0,Ng.forEach(function(n){n!=="selectionchange"&&(xy.has(n)||Iu(n,!1,t),Iu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[cl]||(e[cl]=!0,Iu("selectionchange",!1,e))}}function bv(t,e,n,i){switch(cv(e)){case 1:var r=D1;break;case 4:r=N1;break;default:r=wd}n=r.bind(null,e,n,t),r=void 0,!Bh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Uu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Zr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Kg(function(){var c=s,h=yd(n),f=[];e:{var d=wv.get(t);if(d!==void 0){var m=bd,_=t;switch(t){case"keypress":if(Ql(n)===0)break e;case"keydown":case"keyup":m=Y1;break;case"focusin":_="focus",m=Cu;break;case"focusout":_="blur",m=Cu;break;case"beforeblur":case"afterblur":m=Cu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=qp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=z1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Z1;break;case yv:case Mv:case Sv:m=O1;break;case Ev:m=J1;break;case"scroll":m=I1;break;case"wheel":m=ty;break;case"copy":case"cut":case"paste":m=H1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Kp}var v=(e&4)!==0,p=!v&&t==="scroll",u=v?d!==null?d+"Capture":null:d;v=[];for(var g=c,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,u!==null&&(y=Ta(g,u),y!=null&&v.push(Da(g,y,x)))),p)break;g=g.return}0<v.length&&(d=new m(d,_,null,n,h),f.push({event:d,listeners:v}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",d&&n!==kh&&(_=n.relatedTarget||n.fromElement)&&(Zr(_)||_[Ki]))break e;if((m||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=c,_=_?Zr(_):null,_!==null&&(p=ps(_),_!==p||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=c),m!==_)){if(v=qp,y="onMouseLeave",u="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(v=Kp,y="onPointerLeave",u="onPointerEnter",g="pointer"),p=m==null?d:Gs(m),x=_==null?d:Gs(_),d=new v(y,g+"leave",m,n,h),d.target=p,d.relatedTarget=x,y=null,Zr(h)===c&&(v=new v(u,g+"enter",_,n,h),v.target=x,v.relatedTarget=p,y=v),p=y,m&&_)t:{for(v=m,u=_,g=0,x=v;x;x=ys(x))g++;for(x=0,y=u;y;y=ys(y))x++;for(;0<g-x;)v=ys(v),g--;for(;0<x-g;)u=ys(u),x--;for(;g--;){if(v===u||u!==null&&v===u.alternate)break t;v=ys(v),u=ys(u)}v=null}else v=null;m!==null&&om(f,d,m,v,!1),_!==null&&p!==null&&om(f,p,_,v,!0)}}e:{if(d=c?Gs(c):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var M=ly;else if(Qp(d))if(mv)M=fy;else{M=uy;var S=cy}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(M=hy);if(M&&(M=M(t,c))){pv(f,M,n,h);break e}S&&S(t,d,c),t==="focusout"&&(S=d._wrapperState)&&S.controlled&&d.type==="number"&&Nh(d,"number",d.value)}switch(S=c?Gs(c):window,t){case"focusin":(Qp(S)||S.contentEditable==="true")&&(Hs=S,jh=c,da=null);break;case"focusout":da=jh=Hs=null;break;case"mousedown":Xh=!0;break;case"contextmenu":case"mouseup":case"dragend":Xh=!1,im(f,n,h);break;case"selectionchange":if(my)break;case"keydown":case"keyup":im(f,n,h)}var E;if(Cd)e:{switch(t){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Bs?fv(t,n)&&(b="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(hv&&n.locale!=="ko"&&(Bs||b!=="onCompositionStart"?b==="onCompositionEnd"&&Bs&&(E=uv()):(xr=h,Td="value"in xr?xr.value:xr.textContent,Bs=!0)),S=yc(c,b),0<S.length&&(b=new Yp(b,t,null,n,h),f.push({event:b,listeners:S}),E?b.data=E:(E=dv(n),E!==null&&(b.data=E)))),(E=iy?ry(t,n):sy(t,n))&&(c=yc(c,"onBeforeInput"),0<c.length&&(h=new Yp("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:c}),h.data=E))}Tv(f,e)})}function Da(t,e,n){return{instance:t,listener:e,currentTarget:n}}function yc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ta(t,n),s!=null&&i.unshift(Da(t,s,r)),s=Ta(t,e),s!=null&&i.push(Da(t,s,r))),t=t.return}return i}function ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function om(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ta(n,s),l!=null&&o.unshift(Da(n,l,a))):r||(l=Ta(n,s),l!=null&&o.push(Da(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var _y=/\r\n?/g,yy=/\u0000|\uFFFD/g;function am(t){return(typeof t=="string"?t:""+t).replace(_y,`
`).replace(yy,"")}function ul(t,e,n){if(e=am(e),am(t)!==e&&n)throw Error(he(425))}function Mc(){}var qh=null,Yh=null;function Kh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var $h=typeof setTimeout=="function"?setTimeout:void 0,My=typeof clearTimeout=="function"?clearTimeout:void 0,lm=typeof Promise=="function"?Promise:void 0,Sy=typeof queueMicrotask=="function"?queueMicrotask:typeof lm<"u"?function(t){return lm.resolve(null).then(t).catch(Ey)}:$h;function Ey(t){setTimeout(function(){throw t})}function zu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ca(e)}function br(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function cm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ro=Math.random().toString(36).slice(2),_i="__reactFiber$"+Ro,Na="__reactProps$"+Ro,Ki="__reactContainer$"+Ro,Zh="__reactEvents$"+Ro,wy="__reactListeners$"+Ro,Ty="__reactHandles$"+Ro;function Zr(t){var e=t[_i];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ki]||n[_i]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=cm(t);t!==null;){if(n=t[_i])return n;t=cm(t)}return e}t=n,n=t.parentNode}return null}function $a(t){return t=t[_i]||t[Ki],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Gs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(he(33))}function tu(t){return t[Na]||null}var Qh=[],Ws=-1;function Fr(t){return{current:t}}function bt(t){0>Ws||(t.current=Qh[Ws],Qh[Ws]=null,Ws--)}function St(t,e){Ws++,Qh[Ws]=t.current,t.current=e}var Ir={},hn=Fr(Ir),bn=Fr(!1),rs=Ir;function fo(t,e){var n=t.type.contextTypes;if(!n)return Ir;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function An(t){return t=t.childContextTypes,t!=null}function Sc(){bt(bn),bt(hn)}function um(t,e,n){if(hn.current!==Ir)throw Error(he(168));St(hn,e),St(bn,n)}function Av(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(he(108,c1(t)||"Unknown",r));return Ut({},n,i)}function Ec(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ir,rs=hn.current,St(hn,t),St(bn,bn.current),!0}function hm(t,e,n){var i=t.stateNode;if(!i)throw Error(he(169));n?(t=Av(t,e,rs),i.__reactInternalMemoizedMergedChildContext=t,bt(bn),bt(hn),St(hn,t)):bt(bn),St(bn,n)}var zi=null,nu=!1,Fu=!1;function Cv(t){zi===null?zi=[t]:zi.push(t)}function by(t){nu=!0,Cv(t)}function kr(){if(!Fu&&zi!==null){Fu=!0;var t=0,e=xt;try{var n=zi;for(xt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}zi=null,nu=!1}catch(r){throw zi!==null&&(zi=zi.slice(t+1)),Jg(Md,kr),r}finally{xt=e,Fu=!1}}return null}var js=[],Xs=0,wc=null,Tc=0,Wn=[],jn=0,ss=null,ki=1,Oi="";function Xr(t,e){js[Xs++]=Tc,js[Xs++]=wc,wc=t,Tc=e}function Rv(t,e,n){Wn[jn++]=ki,Wn[jn++]=Oi,Wn[jn++]=ss,ss=t;var i=ki;t=Oi;var r=32-ui(i)-1;i&=~(1<<r),n+=1;var s=32-ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ki=1<<32-ui(e)+r|n<<r|i,Oi=s+t}else ki=1<<s|n<<r|i,Oi=t}function Pd(t){t.return!==null&&(Xr(t,1),Rv(t,1,0))}function Ld(t){for(;t===wc;)wc=js[--Xs],js[Xs]=null,Tc=js[--Xs],js[Xs]=null;for(;t===ss;)ss=Wn[--jn],Wn[jn]=null,Oi=Wn[--jn],Wn[jn]=null,ki=Wn[--jn],Wn[jn]=null}var Un=null,In=null,Ct=!1,oi=null;function Pv(t,e){var n=qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function fm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Un=t,In=br(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Un=t,In=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ss!==null?{id:ki,overflow:Oi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Un=t,In=null,!0):!1;default:return!1}}function Jh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ef(t){if(Ct){var e=In;if(e){var n=e;if(!fm(t,e)){if(Jh(t))throw Error(he(418));e=br(n.nextSibling);var i=Un;e&&fm(t,e)?Pv(i,n):(t.flags=t.flags&-4097|2,Ct=!1,Un=t)}}else{if(Jh(t))throw Error(he(418));t.flags=t.flags&-4097|2,Ct=!1,Un=t}}}function dm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Un=t}function hl(t){if(t!==Un)return!1;if(!Ct)return dm(t),Ct=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Kh(t.type,t.memoizedProps)),e&&(e=In)){if(Jh(t))throw Lv(),Error(he(418));for(;e;)Pv(t,e),e=br(e.nextSibling)}if(dm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(he(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){In=br(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}In=null}}else In=Un?br(t.stateNode.nextSibling):null;return!0}function Lv(){for(var t=In;t;)t=br(t.nextSibling)}function po(){In=Un=null,Ct=!1}function Dd(t){oi===null?oi=[t]:oi.push(t)}var Ay=Ji.ReactCurrentBatchConfig;function jo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(he(309));var i=n.stateNode}if(!i)throw Error(he(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(he(284));if(!n._owner)throw Error(he(290,t))}return t}function fl(t,e){throw t=Object.prototype.toString.call(e),Error(he(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function pm(t){var e=t._init;return e(t._payload)}function Dv(t){function e(u,g){if(t){var x=u.deletions;x===null?(u.deletions=[g],u.flags|=16):x.push(g)}}function n(u,g){if(!t)return null;for(;g!==null;)e(u,g),g=g.sibling;return null}function i(u,g){for(u=new Map;g!==null;)g.key!==null?u.set(g.key,g):u.set(g.index,g),g=g.sibling;return u}function r(u,g){return u=Pr(u,g),u.index=0,u.sibling=null,u}function s(u,g,x){return u.index=x,t?(x=u.alternate,x!==null?(x=x.index,x<g?(u.flags|=2,g):x):(u.flags|=2,g)):(u.flags|=1048576,g)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,g,x,y){return g===null||g.tag!==6?(g=Wu(x,u.mode,y),g.return=u,g):(g=r(g,x),g.return=u,g)}function l(u,g,x,y){var M=x.type;return M===Os?h(u,g,x.props.children,y,x.key):g!==null&&(g.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===dr&&pm(M)===g.type)?(y=r(g,x.props),y.ref=jo(u,g,x),y.return=u,y):(y=sc(x.type,x.key,x.props,null,u.mode,y),y.ref=jo(u,g,x),y.return=u,y)}function c(u,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=ju(x,u.mode,y),g.return=u,g):(g=r(g,x.children||[]),g.return=u,g)}function h(u,g,x,y,M){return g===null||g.tag!==7?(g=ns(x,u.mode,y,M),g.return=u,g):(g=r(g,x),g.return=u,g)}function f(u,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Wu(""+g,u.mode,x),g.return=u,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case tl:return x=sc(g.type,g.key,g.props,null,u.mode,x),x.ref=jo(u,null,g),x.return=u,x;case ks:return g=ju(g,u.mode,x),g.return=u,g;case dr:var y=g._init;return f(u,y(g._payload),x)}if(ia(g)||Bo(g))return g=ns(g,u.mode,x,null),g.return=u,g;fl(u,g)}return null}function d(u,g,x,y){var M=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return M!==null?null:a(u,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case tl:return x.key===M?l(u,g,x,y):null;case ks:return x.key===M?c(u,g,x,y):null;case dr:return M=x._init,d(u,g,M(x._payload),y)}if(ia(x)||Bo(x))return M!==null?null:h(u,g,x,y,null);fl(u,x)}return null}function m(u,g,x,y,M){if(typeof y=="string"&&y!==""||typeof y=="number")return u=u.get(x)||null,a(g,u,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case tl:return u=u.get(y.key===null?x:y.key)||null,l(g,u,y,M);case ks:return u=u.get(y.key===null?x:y.key)||null,c(g,u,y,M);case dr:var S=y._init;return m(u,g,x,S(y._payload),M)}if(ia(y)||Bo(y))return u=u.get(x)||null,h(g,u,y,M,null);fl(g,y)}return null}function _(u,g,x,y){for(var M=null,S=null,E=g,b=g=0,T=null;E!==null&&b<x.length;b++){E.index>b?(T=E,E=null):T=E.sibling;var w=d(u,E,x[b],y);if(w===null){E===null&&(E=T);break}t&&E&&w.alternate===null&&e(u,E),g=s(w,g,b),S===null?M=w:S.sibling=w,S=w,E=T}if(b===x.length)return n(u,E),Ct&&Xr(u,b),M;if(E===null){for(;b<x.length;b++)E=f(u,x[b],y),E!==null&&(g=s(E,g,b),S===null?M=E:S.sibling=E,S=E);return Ct&&Xr(u,b),M}for(E=i(u,E);b<x.length;b++)T=m(E,u,b,x[b],y),T!==null&&(t&&T.alternate!==null&&E.delete(T.key===null?b:T.key),g=s(T,g,b),S===null?M=T:S.sibling=T,S=T);return t&&E.forEach(function(C){return e(u,C)}),Ct&&Xr(u,b),M}function v(u,g,x,y){var M=Bo(x);if(typeof M!="function")throw Error(he(150));if(x=M.call(x),x==null)throw Error(he(151));for(var S=M=null,E=g,b=g=0,T=null,w=x.next();E!==null&&!w.done;b++,w=x.next()){E.index>b?(T=E,E=null):T=E.sibling;var C=d(u,E,w.value,y);if(C===null){E===null&&(E=T);break}t&&E&&C.alternate===null&&e(u,E),g=s(C,g,b),S===null?M=C:S.sibling=C,S=C,E=T}if(w.done)return n(u,E),Ct&&Xr(u,b),M;if(E===null){for(;!w.done;b++,w=x.next())w=f(u,w.value,y),w!==null&&(g=s(w,g,b),S===null?M=w:S.sibling=w,S=w);return Ct&&Xr(u,b),M}for(E=i(u,E);!w.done;b++,w=x.next())w=m(E,u,b,w.value,y),w!==null&&(t&&w.alternate!==null&&E.delete(w.key===null?b:w.key),g=s(w,g,b),S===null?M=w:S.sibling=w,S=w);return t&&E.forEach(function(D){return e(u,D)}),Ct&&Xr(u,b),M}function p(u,g,x,y){if(typeof x=="object"&&x!==null&&x.type===Os&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case tl:e:{for(var M=x.key,S=g;S!==null;){if(S.key===M){if(M=x.type,M===Os){if(S.tag===7){n(u,S.sibling),g=r(S,x.props.children),g.return=u,u=g;break e}}else if(S.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===dr&&pm(M)===S.type){n(u,S.sibling),g=r(S,x.props),g.ref=jo(u,S,x),g.return=u,u=g;break e}n(u,S);break}else e(u,S);S=S.sibling}x.type===Os?(g=ns(x.props.children,u.mode,y,x.key),g.return=u,u=g):(y=sc(x.type,x.key,x.props,null,u.mode,y),y.ref=jo(u,g,x),y.return=u,u=y)}return o(u);case ks:e:{for(S=x.key;g!==null;){if(g.key===S)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(u,g.sibling),g=r(g,x.children||[]),g.return=u,u=g;break e}else{n(u,g);break}else e(u,g);g=g.sibling}g=ju(x,u.mode,y),g.return=u,u=g}return o(u);case dr:return S=x._init,p(u,g,S(x._payload),y)}if(ia(x))return _(u,g,x,y);if(Bo(x))return v(u,g,x,y);fl(u,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(n(u,g.sibling),g=r(g,x),g.return=u,u=g):(n(u,g),g=Wu(x,u.mode,y),g.return=u,u=g),o(u)):n(u,g)}return p}var mo=Dv(!0),Nv=Dv(!1),bc=Fr(null),Ac=null,qs=null,Nd=null;function Id(){Nd=qs=Ac=null}function Ud(t){var e=bc.current;bt(bc),t._currentValue=e}function tf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function io(t,e){Ac=t,Nd=qs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Tn=!0),t.firstContext=null)}function Kn(t){var e=t._currentValue;if(Nd!==t)if(t={context:t,memoizedValue:e,next:null},qs===null){if(Ac===null)throw Error(he(308));qs=t,Ac.dependencies={lanes:0,firstContext:t}}else qs=qs.next=t;return e}var Qr=null;function zd(t){Qr===null?Qr=[t]:Qr.push(t)}function Iv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,zd(e)):(n.next=r.next,r.next=n),e.interleaved=n,$i(t,i)}function $i(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var pr=!1;function Fd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Uv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Gi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ar(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ot&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,$i(t,n)}return r=i.interleaved,r===null?(e.next=e,zd(i)):(e.next=r.next,r.next=e),i.interleaved=e,$i(t,n)}function Jl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sd(t,n)}}function mm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Cc(t,e,n,i){var r=t.updateQueue;pr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=c=l=null,a=s;do{var d=a.lane,m=a.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,v=a;switch(d=e,m=n,v.tag){case 1:if(_=v.payload,typeof _=="function"){f=_.call(m,f,d);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=v.payload,d=typeof _=="function"?_.call(m,f,d):_,d==null)break e;f=Ut({},f,d);break e;case 2:pr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else m={eventTime:m,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=m,l=f):h=h.next=m,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);as|=o,t.lanes=o,t.memoizedState=f}}function gm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(he(191,r));r.call(i)}}}var Za={},Ti=Fr(Za),Ia=Fr(Za),Ua=Fr(Za);function Jr(t){if(t===Za)throw Error(he(174));return t}function kd(t,e){switch(St(Ua,e),St(Ia,t),St(Ti,Za),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Uh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Uh(e,t)}bt(Ti),St(Ti,e)}function go(){bt(Ti),bt(Ia),bt(Ua)}function zv(t){Jr(Ua.current);var e=Jr(Ti.current),n=Uh(e,t.type);e!==n&&(St(Ia,t),St(Ti,n))}function Od(t){Ia.current===t&&(bt(Ti),bt(Ia))}var Nt=Fr(0);function Rc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ku=[];function Bd(){for(var t=0;t<ku.length;t++)ku[t]._workInProgressVersionPrimary=null;ku.length=0}var ec=Ji.ReactCurrentDispatcher,Ou=Ji.ReactCurrentBatchConfig,os=0,It=null,Gt=null,Zt=null,Pc=!1,pa=!1,za=0,Cy=0;function rn(){throw Error(he(321))}function Hd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!di(t[n],e[n]))return!1;return!0}function Vd(t,e,n,i,r,s){if(os=s,It=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ec.current=t===null||t.memoizedState===null?Dy:Ny,t=n(i,r),pa){s=0;do{if(pa=!1,za=0,25<=s)throw Error(he(301));s+=1,Zt=Gt=null,e.updateQueue=null,ec.current=Iy,t=n(i,r)}while(pa)}if(ec.current=Lc,e=Gt!==null&&Gt.next!==null,os=0,Zt=Gt=It=null,Pc=!1,e)throw Error(he(300));return t}function Gd(){var t=za!==0;return za=0,t}function vi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?It.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function $n(){if(Gt===null){var t=It.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var e=Zt===null?It.memoizedState:Zt.next;if(e!==null)Zt=e,Gt=t;else{if(t===null)throw Error(he(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},Zt===null?It.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function Fa(t,e){return typeof e=="function"?e(t):e}function Bu(t){var e=$n(),n=e.queue;if(n===null)throw Error(he(311));n.lastRenderedReducer=t;var i=Gt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var h=c.lane;if((os&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,It.lanes|=h,as|=h}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,di(i,e.memoizedState)||(Tn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,It.lanes|=s,as|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Hu(t){var e=$n(),n=e.queue;if(n===null)throw Error(he(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);di(s,e.memoizedState)||(Tn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Fv(){}function kv(t,e){var n=It,i=$n(),r=e(),s=!di(i.memoizedState,r);if(s&&(i.memoizedState=r,Tn=!0),i=i.queue,Wd(Hv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Zt!==null&&Zt.memoizedState.tag&1){if(n.flags|=2048,ka(9,Bv.bind(null,n,i,r,e),void 0,null),Qt===null)throw Error(he(349));os&30||Ov(n,e,r)}return r}function Ov(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=It.updateQueue,e===null?(e={lastEffect:null,stores:null},It.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Bv(t,e,n,i){e.value=n,e.getSnapshot=i,Vv(e)&&Gv(t)}function Hv(t,e,n){return n(function(){Vv(e)&&Gv(t)})}function Vv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!di(t,n)}catch{return!0}}function Gv(t){var e=$i(t,1);e!==null&&hi(e,t,1,-1)}function vm(t){var e=vi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:t},e.queue=t,t=t.dispatch=Ly.bind(null,It,t),[e.memoizedState,t]}function ka(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=It.updateQueue,e===null?(e={lastEffect:null,stores:null},It.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Wv(){return $n().memoizedState}function tc(t,e,n,i){var r=vi();It.flags|=t,r.memoizedState=ka(1|e,n,void 0,i===void 0?null:i)}function iu(t,e,n,i){var r=$n();i=i===void 0?null:i;var s=void 0;if(Gt!==null){var o=Gt.memoizedState;if(s=o.destroy,i!==null&&Hd(i,o.deps)){r.memoizedState=ka(e,n,s,i);return}}It.flags|=t,r.memoizedState=ka(1|e,n,s,i)}function xm(t,e){return tc(8390656,8,t,e)}function Wd(t,e){return iu(2048,8,t,e)}function jv(t,e){return iu(4,2,t,e)}function Xv(t,e){return iu(4,4,t,e)}function qv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Yv(t,e,n){return n=n!=null?n.concat([t]):null,iu(4,4,qv.bind(null,e,t),n)}function jd(){}function Kv(t,e){var n=$n();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Hd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function $v(t,e){var n=$n();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Hd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Zv(t,e,n){return os&21?(di(n,e)||(n=nv(),It.lanes|=n,as|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Tn=!0),t.memoizedState=n)}function Ry(t,e){var n=xt;xt=n!==0&&4>n?n:4,t(!0);var i=Ou.transition;Ou.transition={};try{t(!1),e()}finally{xt=n,Ou.transition=i}}function Qv(){return $n().memoizedState}function Py(t,e,n){var i=Rr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Jv(t))ex(e,n);else if(n=Iv(t,e,n,i),n!==null){var r=gn();hi(n,t,i,r),tx(n,e,i)}}function Ly(t,e,n){var i=Rr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Jv(t))ex(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,di(a,o)){var l=e.interleaved;l===null?(r.next=r,zd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Iv(t,e,r,i),n!==null&&(r=gn(),hi(n,t,i,r),tx(n,e,i))}}function Jv(t){var e=t.alternate;return t===It||e!==null&&e===It}function ex(t,e){pa=Pc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function tx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sd(t,n)}}var Lc={readContext:Kn,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useInsertionEffect:rn,useLayoutEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useMutableSource:rn,useSyncExternalStore:rn,useId:rn,unstable_isNewReconciler:!1},Dy={readContext:Kn,useCallback:function(t,e){return vi().memoizedState=[t,e===void 0?null:e],t},useContext:Kn,useEffect:xm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,tc(4194308,4,qv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return tc(4194308,4,t,e)},useInsertionEffect:function(t,e){return tc(4,2,t,e)},useMemo:function(t,e){var n=vi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=vi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Py.bind(null,It,t),[i.memoizedState,t]},useRef:function(t){var e=vi();return t={current:t},e.memoizedState=t},useState:vm,useDebugValue:jd,useDeferredValue:function(t){return vi().memoizedState=t},useTransition:function(){var t=vm(!1),e=t[0];return t=Ry.bind(null,t[1]),vi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=It,r=vi();if(Ct){if(n===void 0)throw Error(he(407));n=n()}else{if(n=e(),Qt===null)throw Error(he(349));os&30||Ov(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,xm(Hv.bind(null,i,s,t),[t]),i.flags|=2048,ka(9,Bv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=vi(),e=Qt.identifierPrefix;if(Ct){var n=Oi,i=ki;n=(i&~(1<<32-ui(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=za++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Cy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Ny={readContext:Kn,useCallback:Kv,useContext:Kn,useEffect:Wd,useImperativeHandle:Yv,useInsertionEffect:jv,useLayoutEffect:Xv,useMemo:$v,useReducer:Bu,useRef:Wv,useState:function(){return Bu(Fa)},useDebugValue:jd,useDeferredValue:function(t){var e=$n();return Zv(e,Gt.memoizedState,t)},useTransition:function(){var t=Bu(Fa)[0],e=$n().memoizedState;return[t,e]},useMutableSource:Fv,useSyncExternalStore:kv,useId:Qv,unstable_isNewReconciler:!1},Iy={readContext:Kn,useCallback:Kv,useContext:Kn,useEffect:Wd,useImperativeHandle:Yv,useInsertionEffect:jv,useLayoutEffect:Xv,useMemo:$v,useReducer:Hu,useRef:Wv,useState:function(){return Hu(Fa)},useDebugValue:jd,useDeferredValue:function(t){var e=$n();return Gt===null?e.memoizedState=t:Zv(e,Gt.memoizedState,t)},useTransition:function(){var t=Hu(Fa)[0],e=$n().memoizedState;return[t,e]},useMutableSource:Fv,useSyncExternalStore:kv,useId:Qv,unstable_isNewReconciler:!1};function ii(t,e){if(t&&t.defaultProps){e=Ut({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function nf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ut({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ru={isMounted:function(t){return(t=t._reactInternals)?ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=gn(),r=Rr(t),s=Gi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Ar(t,s,r),e!==null&&(hi(e,t,r,i),Jl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=gn(),r=Rr(t),s=Gi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ar(t,s,r),e!==null&&(hi(e,t,r,i),Jl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=gn(),i=Rr(t),r=Gi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ar(t,r,i),e!==null&&(hi(e,t,i,n),Jl(e,t,i))}};function _m(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Pa(n,i)||!Pa(r,s):!0}function nx(t,e,n){var i=!1,r=Ir,s=e.contextType;return typeof s=="object"&&s!==null?s=Kn(s):(r=An(e)?rs:hn.current,i=e.contextTypes,s=(i=i!=null)?fo(t,r):Ir),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ru,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function ym(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ru.enqueueReplaceState(e,e.state,null)}function rf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Fd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Kn(s):(s=An(e)?rs:hn.current,r.context=fo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(nf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ru.enqueueReplaceState(r,r.state,null),Cc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function vo(t,e){try{var n="",i=e;do n+=l1(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Vu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function sf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Uy=typeof WeakMap=="function"?WeakMap:Map;function ix(t,e,n){n=Gi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Nc||(Nc=!0,mf=i),sf(t,e)},n}function rx(t,e,n){n=Gi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){sf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){sf(t,e),typeof i!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Mm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Uy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Ky.bind(null,t,e,n),e.then(t,t))}function Sm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Em(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Gi(-1,1),e.tag=2,Ar(n,e,1))),n.lanes|=1),t)}var zy=Ji.ReactCurrentOwner,Tn=!1;function mn(t,e,n,i){e.child=t===null?Nv(e,null,n,i):mo(e,t.child,n,i)}function wm(t,e,n,i,r){n=n.render;var s=e.ref;return io(e,r),i=Vd(t,e,n,i,s,r),n=Gd(),t!==null&&!Tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Zi(t,e,r)):(Ct&&n&&Pd(e),e.flags|=1,mn(t,e,i,r),e.child)}function Tm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Jd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,sx(t,e,s,i,r)):(t=sc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Pa,n(o,i)&&t.ref===e.ref)return Zi(t,e,r)}return e.flags|=1,t=Pr(s,i),t.ref=e.ref,t.return=e,e.child=t}function sx(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Pa(s,i)&&t.ref===e.ref)if(Tn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Tn=!0);else return e.lanes=t.lanes,Zi(t,e,r)}return of(t,e,n,i,r)}function ox(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(Ks,Dn),Dn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,St(Ks,Dn),Dn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,St(Ks,Dn),Dn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,St(Ks,Dn),Dn|=i;return mn(t,e,r,n),e.child}function ax(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function of(t,e,n,i,r){var s=An(n)?rs:hn.current;return s=fo(e,s),io(e,r),n=Vd(t,e,n,i,s,r),i=Gd(),t!==null&&!Tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Zi(t,e,r)):(Ct&&i&&Pd(e),e.flags|=1,mn(t,e,n,r),e.child)}function bm(t,e,n,i,r){if(An(n)){var s=!0;Ec(e)}else s=!1;if(io(e,r),e.stateNode===null)nc(t,e),nx(e,n,i),rf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Kn(c):(c=An(n)?rs:hn.current,c=fo(e,c));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&ym(e,o,i,c),pr=!1;var d=e.memoizedState;o.state=d,Cc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||bn.current||pr?(typeof h=="function"&&(nf(e,n,h,i),l=e.memoizedState),(a=pr||_m(e,n,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Uv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:ii(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Kn(l):(l=An(n)?rs:hn.current,l=fo(e,l));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&ym(e,o,i,l),pr=!1,d=e.memoizedState,o.state=d,Cc(e,i,o,r);var _=e.memoizedState;a!==f||d!==_||bn.current||pr?(typeof m=="function"&&(nf(e,n,m,i),_=e.memoizedState),(c=pr||_m(e,n,c,i,d,_,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return af(t,e,n,i,s,r)}function af(t,e,n,i,r,s){ax(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&hm(e,n,!1),Zi(t,e,s);i=e.stateNode,zy.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=mo(e,t.child,null,s),e.child=mo(e,null,a,s)):mn(t,e,a,s),e.memoizedState=i.state,r&&hm(e,n,!0),e.child}function lx(t){var e=t.stateNode;e.pendingContext?um(t,e.pendingContext,e.pendingContext!==e.context):e.context&&um(t,e.context,!1),kd(t,e.containerInfo)}function Am(t,e,n,i,r){return po(),Dd(r),e.flags|=256,mn(t,e,n,i),e.child}var lf={dehydrated:null,treeContext:null,retryLane:0};function cf(t){return{baseLanes:t,cachePool:null,transitions:null}}function cx(t,e,n){var i=e.pendingProps,r=Nt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),St(Nt,r&1),t===null)return ef(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=au(o,i,0,null),t=ns(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=cf(n),e.memoizedState=lf,t):Xd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Fy(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Pr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Pr(a,s):(s=ns(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?cf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=lf,i}return s=t.child,t=s.sibling,i=Pr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Xd(t,e){return e=au({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function dl(t,e,n,i){return i!==null&&Dd(i),mo(e,t.child,null,n),t=Xd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Fy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Vu(Error(he(422))),dl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=au({mode:"visible",children:i.children},r,0,null),s=ns(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&mo(e,t.child,null,o),e.child.memoizedState=cf(o),e.memoizedState=lf,s);if(!(e.mode&1))return dl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(he(419)),i=Vu(s,i,void 0),dl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Tn||a){if(i=Qt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,$i(t,r),hi(i,t,r,-1))}return Qd(),i=Vu(Error(he(421))),dl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=$y.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,In=br(r.nextSibling),Un=e,Ct=!0,oi=null,t!==null&&(Wn[jn++]=ki,Wn[jn++]=Oi,Wn[jn++]=ss,ki=t.id,Oi=t.overflow,ss=e),e=Xd(e,i.children),e.flags|=4096,e)}function Cm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),tf(t.return,e,n)}function Gu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function ux(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(mn(t,e,i.children,n),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Cm(t,n,e);else if(t.tag===19)Cm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(St(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Rc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Gu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Rc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Gu(e,!0,n,null,s);break;case"together":Gu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function nc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Zi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),as|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(he(153));if(e.child!==null){for(t=e.child,n=Pr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Pr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function ky(t,e,n){switch(e.tag){case 3:lx(e),po();break;case 5:zv(e);break;case 1:An(e.type)&&Ec(e);break;case 4:kd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;St(bc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(St(Nt,Nt.current&1),e.flags|=128,null):n&e.child.childLanes?cx(t,e,n):(St(Nt,Nt.current&1),t=Zi(t,e,n),t!==null?t.sibling:null);St(Nt,Nt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return ux(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),St(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,ox(t,e,n)}return Zi(t,e,n)}var hx,uf,fx,dx;hx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};uf=function(){};fx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Jr(Ti.current);var s=null;switch(n){case"input":r=Lh(t,r),i=Lh(t,i),s=[];break;case"select":r=Ut({},r,{value:void 0}),i=Ut({},i,{value:void 0}),s=[];break;case"textarea":r=Ih(t,r),i=Ih(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Mc)}zh(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ea.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ea.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Tt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};dx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Xo(t,e){if(!Ct)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function sn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Oy(t,e,n){var i=e.pendingProps;switch(Ld(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(e),null;case 1:return An(e.type)&&Sc(),sn(e),null;case 3:return i=e.stateNode,go(),bt(bn),bt(hn),Bd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(hl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,oi!==null&&(xf(oi),oi=null))),uf(t,e),sn(e),null;case 5:Od(e);var r=Jr(Ua.current);if(n=e.type,t!==null&&e.stateNode!=null)fx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(he(166));return sn(e),null}if(t=Jr(Ti.current),hl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[_i]=e,i[Na]=s,t=(e.mode&1)!==0,n){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<sa.length;r++)Tt(sa[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":Fp(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":Op(i,s),Tt("invalid",i)}zh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ul(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ul(i.textContent,a,t),r=["children",""+a]):Ea.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Tt("scroll",i)}switch(n){case"input":nl(i),kp(i,s,!0);break;case"textarea":nl(i),Bp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Mc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Hg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[_i]=e,t[Na]=i,hx(t,e,!1,!1),e.stateNode=t;e:{switch(o=Fh(n,i),n){case"dialog":Tt("cancel",t),Tt("close",t),r=i;break;case"iframe":case"object":case"embed":Tt("load",t),r=i;break;case"video":case"audio":for(r=0;r<sa.length;r++)Tt(sa[r],t);r=i;break;case"source":Tt("error",t),r=i;break;case"img":case"image":case"link":Tt("error",t),Tt("load",t),r=i;break;case"details":Tt("toggle",t),r=i;break;case"input":Fp(t,i),r=Lh(t,i),Tt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ut({},i,{value:void 0}),Tt("invalid",t);break;case"textarea":Op(t,i),r=Ih(t,i),Tt("invalid",t);break;default:r=i}zh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Wg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Vg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&wa(t,l):typeof l=="number"&&wa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ea.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",t):l!=null&&gd(t,s,l,o))}switch(n){case"input":nl(t),kp(t,i,!1);break;case"textarea":nl(t),Bp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Nr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Js(t,!!i.multiple,s,!1):i.defaultValue!=null&&Js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Mc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return sn(e),null;case 6:if(t&&e.stateNode!=null)dx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(he(166));if(n=Jr(Ua.current),Jr(Ti.current),hl(e)){if(i=e.stateNode,n=e.memoizedProps,i[_i]=e,(s=i.nodeValue!==n)&&(t=Un,t!==null))switch(t.tag){case 3:ul(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ul(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[_i]=e,e.stateNode=i}return sn(e),null;case 13:if(bt(Nt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ct&&In!==null&&e.mode&1&&!(e.flags&128))Lv(),po(),e.flags|=98560,s=!1;else if(s=hl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(he(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(he(317));s[_i]=e}else po(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;sn(e),s=!1}else oi!==null&&(xf(oi),oi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Nt.current&1?Wt===0&&(Wt=3):Qd())),e.updateQueue!==null&&(e.flags|=4),sn(e),null);case 4:return go(),uf(t,e),t===null&&La(e.stateNode.containerInfo),sn(e),null;case 10:return Ud(e.type._context),sn(e),null;case 17:return An(e.type)&&Sc(),sn(e),null;case 19:if(bt(Nt),s=e.memoizedState,s===null)return sn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Xo(s,!1);else{if(Wt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Rc(t),o!==null){for(e.flags|=128,Xo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return St(Nt,Nt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ft()>xo&&(e.flags|=128,i=!0,Xo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Rc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Xo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ct)return sn(e),null}else 2*Ft()-s.renderingStartTime>xo&&n!==1073741824&&(e.flags|=128,i=!0,Xo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ft(),e.sibling=null,n=Nt.current,St(Nt,i?n&1|2:n&1),e):(sn(e),null);case 22:case 23:return Zd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Dn&1073741824&&(sn(e),e.subtreeFlags&6&&(e.flags|=8192)):sn(e),null;case 24:return null;case 25:return null}throw Error(he(156,e.tag))}function By(t,e){switch(Ld(e),e.tag){case 1:return An(e.type)&&Sc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return go(),bt(bn),bt(hn),Bd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Od(e),null;case 13:if(bt(Nt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(he(340));po()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return bt(Nt),null;case 4:return go(),null;case 10:return Ud(e.type._context),null;case 22:case 23:return Zd(),null;case 24:return null;default:return null}}var pl=!1,ln=!1,Hy=typeof WeakSet=="function"?WeakSet:Set,Re=null;function Ys(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function hf(t,e,n){try{n()}catch(i){zt(t,e,i)}}var Rm=!1;function Vy(t,e){if(qh=xc,t=xv(),Rd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,h=0,f=t,d=null;t:for(;;){for(var m;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(m=f.firstChild)!==null;)d=f,f=m;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++h===i&&(l=o),(m=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Yh={focusedElem:t,selectionRange:n},xc=!1,Re=e;Re!==null;)if(e=Re,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Re=t;else for(;Re!==null;){e=Re;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var v=_.memoizedProps,p=_.memoizedState,u=e.stateNode,g=u.getSnapshotBeforeUpdate(e.elementType===e.type?v:ii(e.type,v),p);u.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(he(163))}}catch(y){zt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Re=t;break}Re=e.return}return _=Rm,Rm=!1,_}function ma(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&hf(e,n,s)}r=r.next}while(r!==i)}}function su(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ff(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function px(t){var e=t.alternate;e!==null&&(t.alternate=null,px(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[_i],delete e[Na],delete e[Zh],delete e[wy],delete e[Ty])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function mx(t){return t.tag===5||t.tag===3||t.tag===4}function Pm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||mx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function df(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Mc));else if(i!==4&&(t=t.child,t!==null))for(df(t,e,n),t=t.sibling;t!==null;)df(t,e,n),t=t.sibling}function pf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(pf(t,e,n),t=t.sibling;t!==null;)pf(t,e,n),t=t.sibling}var en=null,ri=!1;function or(t,e,n){for(n=n.child;n!==null;)gx(t,e,n),n=n.sibling}function gx(t,e,n){if(wi&&typeof wi.onCommitFiberUnmount=="function")try{wi.onCommitFiberUnmount(Zc,n)}catch{}switch(n.tag){case 5:ln||Ys(n,e);case 6:var i=en,r=ri;en=null,or(t,e,n),en=i,ri=r,en!==null&&(ri?(t=en,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):en.removeChild(n.stateNode));break;case 18:en!==null&&(ri?(t=en,n=n.stateNode,t.nodeType===8?zu(t.parentNode,n):t.nodeType===1&&zu(t,n),Ca(t)):zu(en,n.stateNode));break;case 4:i=en,r=ri,en=n.stateNode.containerInfo,ri=!0,or(t,e,n),en=i,ri=r;break;case 0:case 11:case 14:case 15:if(!ln&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&hf(n,e,o),r=r.next}while(r!==i)}or(t,e,n);break;case 1:if(!ln&&(Ys(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){zt(n,e,a)}or(t,e,n);break;case 21:or(t,e,n);break;case 22:n.mode&1?(ln=(i=ln)||n.memoizedState!==null,or(t,e,n),ln=i):or(t,e,n);break;default:or(t,e,n)}}function Lm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Hy),e.forEach(function(i){var r=Zy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Qn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:en=a.stateNode,ri=!1;break e;case 3:en=a.stateNode.containerInfo,ri=!0;break e;case 4:en=a.stateNode.containerInfo,ri=!0;break e}a=a.return}if(en===null)throw Error(he(160));gx(s,o,r),en=null,ri=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)vx(e,t),e=e.sibling}function vx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Qn(e,t),gi(t),i&4){try{ma(3,t,t.return),su(3,t)}catch(v){zt(t,t.return,v)}try{ma(5,t,t.return)}catch(v){zt(t,t.return,v)}}break;case 1:Qn(e,t),gi(t),i&512&&n!==null&&Ys(n,n.return);break;case 5:if(Qn(e,t),gi(t),i&512&&n!==null&&Ys(n,n.return),t.flags&32){var r=t.stateNode;try{wa(r,"")}catch(v){zt(t,t.return,v)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Og(r,s),Fh(a,o);var c=Fh(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?Wg(r,f):h==="dangerouslySetInnerHTML"?Vg(r,f):h==="children"?wa(r,f):gd(r,h,f,c)}switch(a){case"input":Dh(r,s);break;case"textarea":Bg(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Js(r,!!s.multiple,m,!1):d!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[Na]=s}catch(v){zt(t,t.return,v)}}break;case 6:if(Qn(e,t),gi(t),i&4){if(t.stateNode===null)throw Error(he(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(v){zt(t,t.return,v)}}break;case 3:if(Qn(e,t),gi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ca(e.containerInfo)}catch(v){zt(t,t.return,v)}break;case 4:Qn(e,t),gi(t);break;case 13:Qn(e,t),gi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Kd=Ft())),i&4&&Lm(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(ln=(c=ln)||h,Qn(e,t),ln=c):Qn(e,t),gi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(Re=t,h=t.child;h!==null;){for(f=Re=h;Re!==null;){switch(d=Re,m=d.child,d.tag){case 0:case 11:case 14:case 15:ma(4,d,d.return);break;case 1:Ys(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(v){zt(i,n,v)}}break;case 5:Ys(d,d.return);break;case 22:if(d.memoizedState!==null){Nm(f);continue}}m!==null?(m.return=d,Re=m):Nm(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Gg("display",o))}catch(v){zt(t,t.return,v)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(v){zt(t,t.return,v)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Qn(e,t),gi(t),i&4&&Lm(t);break;case 21:break;default:Qn(e,t),gi(t)}}function gi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(mx(n)){var i=n;break e}n=n.return}throw Error(he(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(wa(r,""),i.flags&=-33);var s=Pm(t);pf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Pm(t);df(t,a,o);break;default:throw Error(he(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Gy(t,e,n){Re=t,xx(t)}function xx(t,e,n){for(var i=(t.mode&1)!==0;Re!==null;){var r=Re,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||pl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||ln;a=pl;var c=ln;if(pl=o,(ln=l)&&!c)for(Re=r;Re!==null;)o=Re,l=o.child,o.tag===22&&o.memoizedState!==null?Im(r):l!==null?(l.return=o,Re=l):Im(r);for(;s!==null;)Re=s,xx(s),s=s.sibling;Re=r,pl=a,ln=c}Dm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Re=s):Dm(t)}}function Dm(t){for(;Re!==null;){var e=Re;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:ln||su(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!ln)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ii(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&gm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}gm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Ca(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(he(163))}ln||e.flags&512&&ff(e)}catch(d){zt(e,e.return,d)}}if(e===t){Re=null;break}if(n=e.sibling,n!==null){n.return=e.return,Re=n;break}Re=e.return}}function Nm(t){for(;Re!==null;){var e=Re;if(e===t){Re=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Re=n;break}Re=e.return}}function Im(t){for(;Re!==null;){var e=Re;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{su(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{ff(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{ff(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Re=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Re=a;break}Re=e.return}}var Wy=Math.ceil,Dc=Ji.ReactCurrentDispatcher,qd=Ji.ReactCurrentOwner,Yn=Ji.ReactCurrentBatchConfig,ot=0,Qt=null,Ot=null,tn=0,Dn=0,Ks=Fr(0),Wt=0,Oa=null,as=0,ou=0,Yd=0,ga=null,wn=null,Kd=0,xo=1/0,Ui=null,Nc=!1,mf=null,Cr=null,ml=!1,_r=null,Ic=0,va=0,gf=null,ic=-1,rc=0;function gn(){return ot&6?Ft():ic!==-1?ic:ic=Ft()}function Rr(t){return t.mode&1?ot&2&&tn!==0?tn&-tn:Ay.transition!==null?(rc===0&&(rc=nv()),rc):(t=xt,t!==0||(t=window.event,t=t===void 0?16:cv(t.type)),t):1}function hi(t,e,n,i){if(50<va)throw va=0,gf=null,Error(he(185));Ya(t,n,i),(!(ot&2)||t!==Qt)&&(t===Qt&&(!(ot&2)&&(ou|=n),Wt===4&&gr(t,tn)),Cn(t,i),n===1&&ot===0&&!(e.mode&1)&&(xo=Ft()+500,nu&&kr()))}function Cn(t,e){var n=t.callbackNode;A1(t,e);var i=vc(t,t===Qt?tn:0);if(i===0)n!==null&&Gp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Gp(n),e===1)t.tag===0?by(Um.bind(null,t)):Cv(Um.bind(null,t)),Sy(function(){!(ot&6)&&kr()}),n=null;else{switch(iv(i)){case 1:n=Md;break;case 4:n=ev;break;case 16:n=gc;break;case 536870912:n=tv;break;default:n=gc}n=bx(n,_x.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function _x(t,e){if(ic=-1,rc=0,ot&6)throw Error(he(327));var n=t.callbackNode;if(ro()&&t.callbackNode!==n)return null;var i=vc(t,t===Qt?tn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Uc(t,i);else{e=i;var r=ot;ot|=2;var s=Mx();(Qt!==t||tn!==e)&&(Ui=null,xo=Ft()+500,ts(t,e));do try{qy();break}catch(a){yx(t,a)}while(!0);Id(),Dc.current=s,ot=r,Ot!==null?e=0:(Qt=null,tn=0,e=Wt)}if(e!==0){if(e===2&&(r=Vh(t),r!==0&&(i=r,e=vf(t,r))),e===1)throw n=Oa,ts(t,0),gr(t,i),Cn(t,Ft()),n;if(e===6)gr(t,i);else{if(r=t.current.alternate,!(i&30)&&!jy(r)&&(e=Uc(t,i),e===2&&(s=Vh(t),s!==0&&(i=s,e=vf(t,s))),e===1))throw n=Oa,ts(t,0),gr(t,i),Cn(t,Ft()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(he(345));case 2:qr(t,wn,Ui);break;case 3:if(gr(t,i),(i&130023424)===i&&(e=Kd+500-Ft(),10<e)){if(vc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){gn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=$h(qr.bind(null,t,wn,Ui),e);break}qr(t,wn,Ui);break;case 4:if(gr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ft()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Wy(i/1960))-i,10<i){t.timeoutHandle=$h(qr.bind(null,t,wn,Ui),i);break}qr(t,wn,Ui);break;case 5:qr(t,wn,Ui);break;default:throw Error(he(329))}}}return Cn(t,Ft()),t.callbackNode===n?_x.bind(null,t):null}function vf(t,e){var n=ga;return t.current.memoizedState.isDehydrated&&(ts(t,e).flags|=256),t=Uc(t,e),t!==2&&(e=wn,wn=n,e!==null&&xf(e)),t}function xf(t){wn===null?wn=t:wn.push.apply(wn,t)}function jy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!di(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function gr(t,e){for(e&=~Yd,e&=~ou,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ui(e),i=1<<n;t[n]=-1,e&=~i}}function Um(t){if(ot&6)throw Error(he(327));ro();var e=vc(t,0);if(!(e&1))return Cn(t,Ft()),null;var n=Uc(t,e);if(t.tag!==0&&n===2){var i=Vh(t);i!==0&&(e=i,n=vf(t,i))}if(n===1)throw n=Oa,ts(t,0),gr(t,e),Cn(t,Ft()),n;if(n===6)throw Error(he(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,qr(t,wn,Ui),Cn(t,Ft()),null}function $d(t,e){var n=ot;ot|=1;try{return t(e)}finally{ot=n,ot===0&&(xo=Ft()+500,nu&&kr())}}function ls(t){_r!==null&&_r.tag===0&&!(ot&6)&&ro();var e=ot;ot|=1;var n=Yn.transition,i=xt;try{if(Yn.transition=null,xt=1,t)return t()}finally{xt=i,Yn.transition=n,ot=e,!(ot&6)&&kr()}}function Zd(){Dn=Ks.current,bt(Ks)}function ts(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,My(n)),Ot!==null)for(n=Ot.return;n!==null;){var i=n;switch(Ld(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Sc();break;case 3:go(),bt(bn),bt(hn),Bd();break;case 5:Od(i);break;case 4:go();break;case 13:bt(Nt);break;case 19:bt(Nt);break;case 10:Ud(i.type._context);break;case 22:case 23:Zd()}n=n.return}if(Qt=t,Ot=t=Pr(t.current,null),tn=Dn=e,Wt=0,Oa=null,Yd=ou=as=0,wn=ga=null,Qr!==null){for(e=0;e<Qr.length;e++)if(n=Qr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Qr=null}return t}function yx(t,e){do{var n=Ot;try{if(Id(),ec.current=Lc,Pc){for(var i=It.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Pc=!1}if(os=0,Zt=Gt=It=null,pa=!1,za=0,qd.current=null,n===null||n.return===null){Wt=1,Oa=e,Ot=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=tn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=Sm(o);if(m!==null){m.flags&=-257,Em(m,o,a,s,e),m.mode&1&&Mm(s,c,e),e=m,l=c;var _=e.updateQueue;if(_===null){var v=new Set;v.add(l),e.updateQueue=v}else _.add(l);break e}else{if(!(e&1)){Mm(s,c,e),Qd();break e}l=Error(he(426))}}else if(Ct&&a.mode&1){var p=Sm(o);if(p!==null){!(p.flags&65536)&&(p.flags|=256),Em(p,o,a,s,e),Dd(vo(l,a));break e}}s=l=vo(l,a),Wt!==4&&(Wt=2),ga===null?ga=[s]:ga.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=ix(s,l,e);mm(s,u);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Cr===null||!Cr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=rx(s,a,e);mm(s,y);break e}}s=s.return}while(s!==null)}Ex(n)}catch(M){e=M,Ot===n&&n!==null&&(Ot=n=n.return);continue}break}while(!0)}function Mx(){var t=Dc.current;return Dc.current=Lc,t===null?Lc:t}function Qd(){(Wt===0||Wt===3||Wt===2)&&(Wt=4),Qt===null||!(as&268435455)&&!(ou&268435455)||gr(Qt,tn)}function Uc(t,e){var n=ot;ot|=2;var i=Mx();(Qt!==t||tn!==e)&&(Ui=null,ts(t,e));do try{Xy();break}catch(r){yx(t,r)}while(!0);if(Id(),ot=n,Dc.current=i,Ot!==null)throw Error(he(261));return Qt=null,tn=0,Wt}function Xy(){for(;Ot!==null;)Sx(Ot)}function qy(){for(;Ot!==null&&!x1();)Sx(Ot)}function Sx(t){var e=Tx(t.alternate,t,Dn);t.memoizedProps=t.pendingProps,e===null?Ex(t):Ot=e,qd.current=null}function Ex(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=By(n,e),n!==null){n.flags&=32767,Ot=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Wt=6,Ot=null;return}}else if(n=Oy(n,e,Dn),n!==null){Ot=n;return}if(e=e.sibling,e!==null){Ot=e;return}Ot=e=t}while(e!==null);Wt===0&&(Wt=5)}function qr(t,e,n){var i=xt,r=Yn.transition;try{Yn.transition=null,xt=1,Yy(t,e,n,i)}finally{Yn.transition=r,xt=i}return null}function Yy(t,e,n,i){do ro();while(_r!==null);if(ot&6)throw Error(he(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(he(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(C1(t,s),t===Qt&&(Ot=Qt=null,tn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ml||(ml=!0,bx(gc,function(){return ro(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Yn.transition,Yn.transition=null;var o=xt;xt=1;var a=ot;ot|=4,qd.current=null,Vy(t,n),vx(n,t),py(Yh),xc=!!qh,Yh=qh=null,t.current=n,Gy(n),_1(),ot=a,xt=o,Yn.transition=s}else t.current=n;if(ml&&(ml=!1,_r=t,Ic=r),s=t.pendingLanes,s===0&&(Cr=null),S1(n.stateNode),Cn(t,Ft()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Nc)throw Nc=!1,t=mf,mf=null,t;return Ic&1&&t.tag!==0&&ro(),s=t.pendingLanes,s&1?t===gf?va++:(va=0,gf=t):va=0,kr(),null}function ro(){if(_r!==null){var t=iv(Ic),e=Yn.transition,n=xt;try{if(Yn.transition=null,xt=16>t?16:t,_r===null)var i=!1;else{if(t=_r,_r=null,Ic=0,ot&6)throw Error(he(331));var r=ot;for(ot|=4,Re=t.current;Re!==null;){var s=Re,o=s.child;if(Re.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Re=c;Re!==null;){var h=Re;switch(h.tag){case 0:case 11:case 15:ma(8,h,s)}var f=h.child;if(f!==null)f.return=h,Re=f;else for(;Re!==null;){h=Re;var d=h.sibling,m=h.return;if(px(h),h===c){Re=null;break}if(d!==null){d.return=m,Re=d;break}Re=m}}}var _=s.alternate;if(_!==null){var v=_.child;if(v!==null){_.child=null;do{var p=v.sibling;v.sibling=null,v=p}while(v!==null)}}Re=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Re=o;else e:for(;Re!==null;){if(s=Re,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ma(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,Re=u;break e}Re=s.return}}var g=t.current;for(Re=g;Re!==null;){o=Re;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Re=x;else e:for(o=g;Re!==null;){if(a=Re,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:su(9,a)}}catch(M){zt(a,a.return,M)}if(a===o){Re=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Re=y;break e}Re=a.return}}if(ot=r,kr(),wi&&typeof wi.onPostCommitFiberRoot=="function")try{wi.onPostCommitFiberRoot(Zc,t)}catch{}i=!0}return i}finally{xt=n,Yn.transition=e}}return!1}function zm(t,e,n){e=vo(n,e),e=ix(t,e,1),t=Ar(t,e,1),e=gn(),t!==null&&(Ya(t,1,e),Cn(t,e))}function zt(t,e,n){if(t.tag===3)zm(t,t,n);else for(;e!==null;){if(e.tag===3){zm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){t=vo(n,t),t=rx(e,t,1),e=Ar(e,t,1),t=gn(),e!==null&&(Ya(e,1,t),Cn(e,t));break}}e=e.return}}function Ky(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=gn(),t.pingedLanes|=t.suspendedLanes&n,Qt===t&&(tn&n)===n&&(Wt===4||Wt===3&&(tn&130023424)===tn&&500>Ft()-Kd?ts(t,0):Yd|=n),Cn(t,e)}function wx(t,e){e===0&&(t.mode&1?(e=sl,sl<<=1,!(sl&130023424)&&(sl=4194304)):e=1);var n=gn();t=$i(t,e),t!==null&&(Ya(t,e,n),Cn(t,n))}function $y(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),wx(t,n)}function Zy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(he(314))}i!==null&&i.delete(e),wx(t,n)}var Tx;Tx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||bn.current)Tn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Tn=!1,ky(t,e,n);Tn=!!(t.flags&131072)}else Tn=!1,Ct&&e.flags&1048576&&Rv(e,Tc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;nc(t,e),t=e.pendingProps;var r=fo(e,hn.current);io(e,n),r=Vd(null,e,i,t,r,n);var s=Gd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,An(i)?(s=!0,Ec(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Fd(e),r.updater=ru,e.stateNode=r,r._reactInternals=e,rf(e,i,t,n),e=af(null,e,i,!0,s,n)):(e.tag=0,Ct&&s&&Pd(e),mn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(nc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Jy(i),t=ii(i,t),r){case 0:e=of(null,e,i,t,n);break e;case 1:e=bm(null,e,i,t,n);break e;case 11:e=wm(null,e,i,t,n);break e;case 14:e=Tm(null,e,i,ii(i.type,t),n);break e}throw Error(he(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),of(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),bm(t,e,i,r,n);case 3:e:{if(lx(e),t===null)throw Error(he(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Uv(t,e),Cc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=vo(Error(he(423)),e),e=Am(t,e,i,n,r);break e}else if(i!==r){r=vo(Error(he(424)),e),e=Am(t,e,i,n,r);break e}else for(In=br(e.stateNode.containerInfo.firstChild),Un=e,Ct=!0,oi=null,n=Nv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(po(),i===r){e=Zi(t,e,n);break e}mn(t,e,i,n)}e=e.child}return e;case 5:return zv(e),t===null&&ef(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Kh(i,r)?o=null:s!==null&&Kh(i,s)&&(e.flags|=32),ax(t,e),mn(t,e,o,n),e.child;case 6:return t===null&&ef(e),null;case 13:return cx(t,e,n);case 4:return kd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=mo(e,null,i,n):mn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),wm(t,e,i,r,n);case 7:return mn(t,e,e.pendingProps,n),e.child;case 8:return mn(t,e,e.pendingProps.children,n),e.child;case 12:return mn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,St(bc,i._currentValue),i._currentValue=o,s!==null)if(di(s.value,o)){if(s.children===r.children&&!bn.current){e=Zi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Gi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),tf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(he(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),tf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}mn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,io(e,n),r=Kn(r),i=i(r),e.flags|=1,mn(t,e,i,n),e.child;case 14:return i=e.type,r=ii(i,e.pendingProps),r=ii(i.type,r),Tm(t,e,i,r,n);case 15:return sx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),nc(t,e),e.tag=1,An(i)?(t=!0,Ec(e)):t=!1,io(e,n),nx(e,i,r),rf(e,i,r,n),af(null,e,i,!0,t,n);case 19:return ux(t,e,n);case 22:return ox(t,e,n)}throw Error(he(156,e.tag))};function bx(t,e){return Jg(t,e)}function Qy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,n,i){return new Qy(t,e,n,i)}function Jd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Jy(t){if(typeof t=="function")return Jd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===xd)return 11;if(t===_d)return 14}return 2}function Pr(t,e){var n=t.alternate;return n===null?(n=qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function sc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Jd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Os:return ns(n.children,r,s,e);case vd:o=8,r|=8;break;case Ah:return t=qn(12,n,e,r|2),t.elementType=Ah,t.lanes=s,t;case Ch:return t=qn(13,n,e,r),t.elementType=Ch,t.lanes=s,t;case Rh:return t=qn(19,n,e,r),t.elementType=Rh,t.lanes=s,t;case zg:return au(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ig:o=10;break e;case Ug:o=9;break e;case xd:o=11;break e;case _d:o=14;break e;case dr:o=16,i=null;break e}throw Error(he(130,t==null?t:typeof t,""))}return e=qn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ns(t,e,n,i){return t=qn(7,t,i,e),t.lanes=n,t}function au(t,e,n,i){return t=qn(22,t,i,e),t.elementType=zg,t.lanes=n,t.stateNode={isHidden:!1},t}function Wu(t,e,n){return t=qn(6,t,null,e),t.lanes=n,t}function ju(t,e,n){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function eM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tu(0),this.expirationTimes=Tu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ep(t,e,n,i,r,s,o,a,l){return t=new eM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=qn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fd(s),t}function tM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Ax(t){if(!t)return Ir;t=t._reactInternals;e:{if(ps(t)!==t||t.tag!==1)throw Error(he(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(An(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(he(171))}if(t.tag===1){var n=t.type;if(An(n))return Av(t,n,e)}return e}function Cx(t,e,n,i,r,s,o,a,l){return t=ep(n,i,!0,t,r,s,o,a,l),t.context=Ax(null),n=t.current,i=gn(),r=Rr(n),s=Gi(i,r),s.callback=e??null,Ar(n,s,r),t.current.lanes=r,Ya(t,r,i),Cn(t,i),t}function lu(t,e,n,i){var r=e.current,s=gn(),o=Rr(r);return n=Ax(n),e.context===null?e.context=n:e.pendingContext=n,e=Gi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ar(r,e,o),t!==null&&(hi(t,r,o,s),Jl(t,r,o)),o}function zc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Fm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function tp(t,e){Fm(t,e),(t=t.alternate)&&Fm(t,e)}function nM(){return null}var Rx=typeof reportError=="function"?reportError:function(t){console.error(t)};function np(t){this._internalRoot=t}cu.prototype.render=np.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(he(409));lu(t,e,null,null)};cu.prototype.unmount=np.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ls(function(){lu(null,t,null,null)}),e[Ki]=null}};function cu(t){this._internalRoot=t}cu.prototype.unstable_scheduleHydration=function(t){if(t){var e=ov();t={blockedOn:null,target:t,priority:e};for(var n=0;n<mr.length&&e!==0&&e<mr[n].priority;n++);mr.splice(n,0,t),n===0&&lv(t)}};function ip(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function uu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function km(){}function iM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=zc(o);s.call(c)}}var o=Cx(e,i,t,0,null,!1,!1,"",km);return t._reactRootContainer=o,t[Ki]=o.current,La(t.nodeType===8?t.parentNode:t),ls(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=zc(l);a.call(c)}}var l=ep(t,0,!1,null,null,!1,!1,"",km);return t._reactRootContainer=l,t[Ki]=l.current,La(t.nodeType===8?t.parentNode:t),ls(function(){lu(e,l,n,i)}),l}function hu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=zc(o);a.call(l)}}lu(e,o,t,r)}else o=iM(n,e,t,r,i);return zc(o)}rv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ra(e.pendingLanes);n!==0&&(Sd(e,n|1),Cn(e,Ft()),!(ot&6)&&(xo=Ft()+500,kr()))}break;case 13:ls(function(){var i=$i(t,1);if(i!==null){var r=gn();hi(i,t,1,r)}}),tp(t,1)}};Ed=function(t){if(t.tag===13){var e=$i(t,134217728);if(e!==null){var n=gn();hi(e,t,134217728,n)}tp(t,134217728)}};sv=function(t){if(t.tag===13){var e=Rr(t),n=$i(t,e);if(n!==null){var i=gn();hi(n,t,e,i)}tp(t,e)}};ov=function(){return xt};av=function(t,e){var n=xt;try{return xt=t,e()}finally{xt=n}};Oh=function(t,e,n){switch(e){case"input":if(Dh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=tu(i);if(!r)throw Error(he(90));kg(i),Dh(i,r)}}}break;case"textarea":Bg(t,n);break;case"select":e=n.value,e!=null&&Js(t,!!n.multiple,e,!1)}};qg=$d;Yg=ls;var rM={usingClientEntryPoint:!1,Events:[$a,Gs,tu,jg,Xg,$d]},qo={findFiberByHostInstance:Zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sM={bundleType:qo.bundleType,version:qo.version,rendererPackageName:qo.rendererPackageName,rendererConfig:qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ji.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Zg(t),t===null?null:t.stateNode},findFiberByHostInstance:qo.findFiberByHostInstance||nM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gl.isDisabled&&gl.supportsFiber)try{Zc=gl.inject(sM),wi=gl}catch{}}On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rM;On.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ip(e))throw Error(he(200));return tM(t,e,null,n)};On.createRoot=function(t,e){if(!ip(t))throw Error(he(299));var n=!1,i="",r=Rx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ep(t,1,!1,null,null,n,!1,i,r),t[Ki]=e.current,La(t.nodeType===8?t.parentNode:t),new np(e)};On.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(he(188)):(t=Object.keys(t).join(","),Error(he(268,t)));return t=Zg(e),t=t===null?null:t.stateNode,t};On.flushSync=function(t){return ls(t)};On.hydrate=function(t,e,n){if(!uu(e))throw Error(he(200));return hu(null,t,e,!0,n)};On.hydrateRoot=function(t,e,n){if(!ip(t))throw Error(he(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Rx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Cx(e,null,t,1,n??null,r,!1,s,o),t[Ki]=e.current,La(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new cu(e)};On.render=function(t,e,n){if(!uu(e))throw Error(he(200));return hu(null,t,e,!1,n)};On.unmountComponentAtNode=function(t){if(!uu(t))throw Error(he(40));return t._reactRootContainer?(ls(function(){hu(null,null,t,!1,function(){t._reactRootContainer=null,t[Ki]=null})}),!0):!1};On.unstable_batchedUpdates=$d;On.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!uu(n))throw Error(he(200));if(t==null||t._reactInternals===void 0)throw Error(he(38));return hu(t,e,n,!1,i)};On.version="18.3.1-next-f1338f8080-20240426";function Px(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Px)}catch(t){console.error(t)}}Px(),Pg.exports=On;var oM=Pg.exports,Lx,Om=oM;Lx=Om.createRoot,Om.hydrateRoot;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rp="170",so={ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},aM=0,Bm=1,lM=2,Dx=1,Nx=2,Ii=3,Ur=0,vn=1,ai=2,Wi=0,oo=1,Fc=2,Hm=3,Vm=4,cM=5,Kr=100,uM=101,hM=102,fM=103,dM=104,pM=200,mM=201,gM=202,vM=203,_f=204,yf=205,xM=206,_M=207,yM=208,MM=209,SM=210,EM=211,wM=212,TM=213,bM=214,Mf=0,Sf=1,Ef=2,_o=3,wf=4,Tf=5,bf=6,Af=7,Ix=0,AM=1,CM=2,Lr=0,Ux=1,zx=2,Fx=3,sp=4,RM=5,kx=6,Ox=7,Bx=300,yo=301,Mo=302,Cf=303,Rf=304,fu=306,Pf=1e3,es=1001,Lf=1002,zn=1003,PM=1004,vl=1005,yi=1006,Xu=1007,yr=1008,Qi=1009,Hx=1010,Vx=1011,Ba=1012,op=1013,cs=1014,Mi=1015,fi=1016,ap=1017,lp=1018,So=1020,Gx=35902,Wx=1021,jx=1022,ci=1023,Xx=1024,qx=1025,ao=1026,Eo=1027,cp=1028,up=1029,Yx=1030,hp=1031,fp=1033,oc=33776,ac=33777,lc=33778,cc=33779,Df=35840,Nf=35841,If=35842,Uf=35843,zf=36196,Ff=37492,kf=37496,Of=37808,Bf=37809,Hf=37810,Vf=37811,Gf=37812,Wf=37813,jf=37814,Xf=37815,qf=37816,Yf=37817,Kf=37818,$f=37819,Zf=37820,Qf=37821,uc=36492,Jf=36494,ed=36495,Kx=36283,td=36284,nd=36285,id=36286,LM=3200,DM=3201,$x=0,NM=1,vr="",En="srgb",Po="srgb-linear",du="linear",mt="srgb",Ms=7680,Gm=519,IM=512,UM=513,zM=514,Zx=515,FM=516,kM=517,OM=518,BM=519,Wm=35044,jm=35048,Xm="300 es",Bi=2e3,kc=2001;class ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qm=1234567;const xa=Math.PI/180,Ha=180/Math.PI;function Lo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[t&255]+on[t>>8&255]+on[t>>16&255]+on[t>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function cn(t,e,n){return Math.max(e,Math.min(n,t))}function dp(t,e){return(t%e+e)%e}function HM(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function VM(t,e,n){return t!==e?(n-t)/(e-t):0}function _a(t,e,n){return(1-n)*t+n*e}function GM(t,e,n,i){return _a(t,e,1-Math.exp(-n*i))}function WM(t,e=1){return e-Math.abs(dp(t,e*2)-e)}function jM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function XM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function qM(t,e){return t+Math.floor(Math.random()*(e-t+1))}function YM(t,e){return t+Math.random()*(e-t)}function KM(t){return t*(.5-Math.random())}function $M(t){t!==void 0&&(qm=t);let e=qm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ZM(t){return t*xa}function QM(t){return t*Ha}function JM(t){return(t&t-1)===0&&t!==0}function eS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function tS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function nS(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*h,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*m,a*c);break;case"YXY":t.set(l*m,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function dn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const lo={DEG2RAD:xa,RAD2DEG:Ha,generateUUID:Lo,clamp:cn,euclideanModulo:dp,mapLinear:HM,inverseLerp:VM,lerp:_a,damp:GM,pingpong:WM,smoothstep:jM,smootherstep:XM,randInt:qM,randFloat:YM,randFloatSpread:KM,seededRandom:$M,degToRad:ZM,radToDeg:QM,isPowerOfTwo:JM,ceilPowerOfTwo:eS,floorPowerOfTwo:tS,setQuaternionFromProperEuler:nS,normalize:dn,denormalize:zs};class ze{constructor(e=0,n=0){ze.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,n,i,r,s,o,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],m=i[5],_=i[8],v=r[0],p=r[3],u=r[6],g=r[1],x=r[4],y=r[7],M=r[2],S=r[5],E=r[8];return s[0]=o*v+a*g+l*M,s[3]=o*p+a*x+l*S,s[6]=o*u+a*y+l*E,s[1]=c*v+h*g+f*M,s[4]=c*p+h*x+f*S,s[7]=c*u+h*y+f*E,s[2]=d*v+m*g+_*M,s[5]=d*p+m*x+_*S,s[8]=d*u+m*y+_*E,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,m=c*s-o*l,_=n*f+i*d+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=f*v,e[1]=(r*c-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(h*n-r*l)*v,e[5]=(r*s-a*n)*v,e[6]=m*v,e[7]=(i*l-c*n)*v,e[8]=(o*n-i*s)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(qu.makeScale(e,n)),this}rotate(e){return this.premultiply(qu.makeRotation(-e)),this}translate(e,n){return this.premultiply(qu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qu=new Ze;function Qx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Oc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function iS(){const t=Oc("canvas");return t.style.display="block",t}const Ym={};function oa(t){t in Ym||(Ym[t]=!0,console.warn(t))}function rS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function sS(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function oS(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===mt&&(t.r=ji(t.r),t.g=ji(t.g),t.b=ji(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===mt&&(t.r=co(t.r),t.g=co(t.g),t.b=co(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===vr?du:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function co(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const Km=[.64,.33,.3,.6,.15,.06],$m=[.2126,.7152,.0722],Zm=[.3127,.329],Qm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Po]:{primaries:Km,whitePoint:Zm,transfer:du,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:$m,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:Km,whitePoint:Zm,transfer:mt,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:$m,outputColorSpaceConfig:{drawingBufferColorSpace:En}}});let Ss;class aS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Oc("canvas")),Ss.width=e.width,Ss.height=e.height;const i=Ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ss}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Oc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ji(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lS=0;class Jx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Yu(r[o].image)):s.push(Yu(r[o]))}else s=Yu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Yu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?aS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cS=0;class un extends ms{constructor(e=un.DEFAULT_IMAGE,n=un.DEFAULT_MAPPING,i=es,r=es,s=yi,o=yr,a=ci,l=Qi,c=un.DEFAULT_ANISOTROPY,h=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=Lo(),this.name="",this.source=new Jx(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pf:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Lf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pf:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Lf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Bx;un.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,n=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],_=l[9],v=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,y=(m+1)/2,M=(u+1)/2,S=(h+d)/4,E=(f+v)/4,b=(_+p)/4;return x>y&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=S/i,s=E/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=b/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=E/s,r=b/s),this.set(i,r,s,n),this}let g=Math.sqrt((p-_)*(p-_)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(p-_)/g,this.y=(f-v)/g,this.z=(d-h)/g,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uS extends ms{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Rt(0,0,e,n),this.scissorTest=!1,this.viewport=new Rt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new un(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Jx(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends uS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class e_ extends un{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hS extends un{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=s[o+0],m=s[o+1],_=s[o+2],v=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=m,e[n+2]=_,e[n+3]=v;return}if(f!==v||l!==d||c!==m||h!==_){let p=1-a;const u=l*d+c*m+h*_+f*v,g=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const M=Math.sqrt(x),S=Math.atan2(M,u*g);p=Math.sin(p*S)/M,a=Math.sin(a*S)/M}const y=a*g;if(l=l*p+d*y,c=c*p+m*y,h=h*p+_*y,f=f*p+v*y,p===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],m=s[o+2],_=s[o+3];return e[n]=a*_+h*f+l*m-c*d,e[n+1]=l*_+h*d+c*f-a*m,e[n+2]=c*_+h*m+a*d-l*f,e[n+3]=h*_-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f-d*m*_;break;case"YXZ":this._x=d*h*f+c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f+d*m*_;break;case"ZXY":this._x=d*h*f-c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f-d*m*_;break;case"ZYX":this._x=d*h*f-c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f+d*m*_;break;case"YZX":this._x=d*h*f+c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f-d*m*_;break;case"XZY":this._x=d*h*f-c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,n=0,i=0){V.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(e0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ku.copy(this).projectOnVector(e),this.sub(Ku)}reflect(e){return this.sub(Ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ku=new V,e0=new us;class gs{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Jn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Jn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Jn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(s,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xl.copy(i.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),_l.subVectors(this.max,Yo),Es.subVectors(e.a,Yo),ws.subVectors(e.b,Yo),Ts.subVectors(e.c,Yo),ar.subVectors(ws,Es),lr.subVectors(Ts,ws),Br.subVectors(Es,Ts);let n=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Br.z,Br.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Br.z,0,-Br.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Br.y,Br.x,0];return!$u(n,Es,ws,Ts,_l)||(n=[1,0,0,0,1,0,0,0,1],!$u(n,Es,ws,Ts,_l))?!1:(yl.crossVectors(ar,lr),n=[yl.x,yl.y,yl.z],$u(n,Es,ws,Ts,_l))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ci=[new V,new V,new V,new V,new V,new V,new V,new V],Jn=new V,xl=new gs,Es=new V,ws=new V,Ts=new V,ar=new V,lr=new V,Br=new V,Yo=new V,_l=new V,yl=new V,Hr=new V;function $u(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Hr.fromArray(t,s);const a=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),c=n.dot(Hr),h=i.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const fS=new gs,Ko=new V,Zu=new V;class Or{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):fS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);const n=Ko.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Zu)),this.expandByPoint(Ko.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new V,Qu=new V,Ml=new V,cr=new V,Ju=new V,Sl=new V,eh=new V;class pu{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ri.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,n),Ri.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Qu.copy(e).add(n).multiplyScalar(.5),Ml.copy(n).sub(e).normalize(),cr.copy(this.origin).sub(Qu);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ml),a=cr.dot(this.direction),l=-cr.dot(Ml),c=cr.lengthSq(),h=Math.abs(1-o*o);let f,d,m,_;if(h>0)if(f=o*l-a,d=o*a-l,_=s*h,f>=0)if(d>=-_)if(d<=_){const v=1/h;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Qu).addScaledVector(Ml,d),m}intersectSphere(e,n){Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),r=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,n,i,r,s){Ju.subVectors(n,e),Sl.subVectors(i,e),eh.crossVectors(Ju,Sl);let o=this.direction.dot(eh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cr.subVectors(this.origin,e);const l=a*this.direction.dot(Sl.crossVectors(cr,Sl));if(l<0)return null;const c=a*this.direction.dot(Ju.cross(cr));if(c<0||l+c>o)return null;const h=-a*cr.dot(eh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,n,i,r,s,o,a,l,c,h,f,d,m,_,v,p){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,f,d,m,_,v,p)}set(e,n,i,r,s,o,a,l,c,h,f,d,m,_,v,p){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=_,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*h,m=o*f,_=a*h,v=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=m+_*c,n[5]=d-v*c,n[9]=-a*l,n[2]=v-d*c,n[6]=_+m*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*h,m=l*f,_=c*h,v=c*f;n[0]=d+v*a,n[4]=_*a-m,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=m*a-_,n[6]=v+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*h,m=l*f,_=c*h,v=c*f;n[0]=d-v*a,n[4]=-o*f,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*h,n[9]=v-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*h,m=o*f,_=a*h,v=a*f;n[0]=l*h,n[4]=_*c-m,n[8]=d*c+v,n[1]=l*f,n[5]=v*c+d,n[9]=m*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,_=a*l,v=a*c;n[0]=l*h,n[4]=v-d*f,n[8]=_*f+m,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=m*f+_,n[10]=d-v*f}else if(e.order==="XZY"){const d=o*l,m=o*c,_=a*l,v=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+v,n[5]=o*h,n[9]=m*f-_,n[2]=_*f-m,n[6]=a*h,n[10]=v*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dS,e,pS)}lookAt(e,n,i){const r=this.elements;return Pn.subVectors(e,n),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ur.crossVectors(i,Pn),ur.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ur.crossVectors(i,Pn)),ur.normalize(),El.crossVectors(Pn,ur),r[0]=ur.x,r[4]=El.x,r[8]=Pn.x,r[1]=ur.y,r[5]=El.y,r[9]=Pn.y,r[2]=ur.z,r[6]=El.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],m=i[13],_=i[2],v=i[6],p=i[10],u=i[14],g=i[3],x=i[7],y=i[11],M=i[15],S=r[0],E=r[4],b=r[8],T=r[12],w=r[1],C=r[5],D=r[9],A=r[13],I=r[2],F=r[6],U=r[10],W=r[14],N=r[3],k=r[7],B=r[11],$=r[15];return s[0]=o*S+a*w+l*I+c*N,s[4]=o*E+a*C+l*F+c*k,s[8]=o*b+a*D+l*U+c*B,s[12]=o*T+a*A+l*W+c*$,s[1]=h*S+f*w+d*I+m*N,s[5]=h*E+f*C+d*F+m*k,s[9]=h*b+f*D+d*U+m*B,s[13]=h*T+f*A+d*W+m*$,s[2]=_*S+v*w+p*I+u*N,s[6]=_*E+v*C+p*F+u*k,s[10]=_*b+v*D+p*U+u*B,s[14]=_*T+v*A+p*W+u*$,s[3]=g*S+x*w+y*I+M*N,s[7]=g*E+x*C+y*F+M*k,s[11]=g*b+x*D+y*U+M*B,s[15]=g*T+x*A+y*W+M*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],m=e[14],_=e[3],v=e[7],p=e[11],u=e[15];return _*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*m-i*l*m)+v*(+n*l*m-n*c*d+s*o*d-r*o*m+r*c*h-s*l*h)+p*(+n*c*f-n*a*m-s*o*f+i*o*m+s*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*d+r*o*f-i*o*d+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],m=e[11],_=e[12],v=e[13],p=e[14],u=e[15],g=f*p*c-v*d*c+v*l*m-a*p*m-f*l*u+a*d*u,x=_*d*c-h*p*c-_*l*m+o*p*m+h*l*u-o*d*u,y=h*v*c-_*f*c+_*a*m-o*v*m-h*a*u+o*f*u,M=_*f*l-h*v*l-_*a*d+o*v*d+h*a*p-o*f*p,S=n*g+i*x+r*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=g*E,e[1]=(v*d*s-f*p*s-v*r*m+i*p*m+f*r*u-i*d*u)*E,e[2]=(a*p*s-v*l*s+v*r*c-i*p*c-a*r*u+i*l*u)*E,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*m-i*l*m)*E,e[4]=x*E,e[5]=(h*p*s-_*d*s+_*r*m-n*p*m-h*r*u+n*d*u)*E,e[6]=(_*l*s-o*p*s-_*r*c+n*p*c+o*r*u-n*l*u)*E,e[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*m+n*l*m)*E,e[8]=y*E,e[9]=(_*f*s-h*v*s-_*i*m+n*v*m+h*i*u-n*f*u)*E,e[10]=(o*v*s-_*a*s+_*i*c-n*v*c-o*i*u+n*a*u)*E,e[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*m-n*a*m)*E,e[12]=M*E,e[13]=(h*v*r-_*f*r+_*i*d-n*v*d-h*i*p+n*f*p)*E,e[14]=(_*a*r-o*v*r-_*i*l+n*v*l+o*i*p-n*a*p)*E,e[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*d+n*a*d)*E,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,d=s*c,m=s*h,_=s*f,v=o*h,p=o*f,u=a*f,g=l*c,x=l*h,y=l*f,M=i.x,S=i.y,E=i.z;return r[0]=(1-(v+u))*M,r[1]=(m+y)*M,r[2]=(_-x)*M,r[3]=0,r[4]=(m-y)*S,r[5]=(1-(d+u))*S,r[6]=(p+g)*S,r[7]=0,r[8]=(_+x)*E,r[9]=(p-g)*E,r[10]=(1-(d+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=bs.set(r[0],r[1],r[2]).length();const o=bs.set(r[4],r[5],r[6]).length(),a=bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);const c=1/s,h=1/o,f=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,n.setFromRotationMatrix(ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Bi){const l=this.elements,c=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let m,_;if(a===Bi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===kc)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Bi){const l=this.elements,c=1/(n-e),h=1/(i-r),f=1/(o-s),d=(n+e)*c,m=(i+r)*h;let _,v;if(a===Bi)_=(o+s)*f,v=-2*f;else if(a===kc)_=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const bs=new V,ei=new ft,dS=new V(0,0,0),pS=new V(1,1,1),ur=new V,El=new V,Pn=new V,t0=new ft,n0=new us;class bi{constructor(e=0,n=0,i=0,r=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class t_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mS=0;const i0=new V,As=new us,Pi=new ft,wl=new V,$o=new V,gS=new V,vS=new us,r0=new V(1,0,0),s0=new V(0,1,0),o0=new V(0,0,1),a0={type:"added"},xS={type:"removed"},Cs={type:"childadded",child:null},th={type:"childremoved",child:null};class Lt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new V,n=new bi,i=new us,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new t_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,n){return As.setFromAxisAngle(e,n),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(r0,e)}rotateY(e){return this.rotateOnAxis(s0,e)}rotateZ(e){return this.rotateOnAxis(o0,e)}translateOnAxis(e,n){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(r0,e)}translateY(e){return this.translateOnAxis(s0,e)}translateZ(e){return this.translateOnAxis(o0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?wl.copy(e):wl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt($o,wl,this.up):Pi.lookAt(wl,$o,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),As.setFromRotationMatrix(Pi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(xS),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,gS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,vS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Lt.DEFAULT_UP=new V(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new V,Li=new V,nh=new V,Di=new V,Rs=new V,Ps=new V,l0=new V,ih=new V,rh=new V,sh=new V,oh=new Rt,ah=new Rt,lh=new Rt;class li{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ti.subVectors(e,n),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ti.subVectors(r,n),Li.subVectors(i,n),nh.subVectors(e,n);const o=ti.dot(ti),a=ti.dot(Li),l=ti.dot(nh),c=Li.dot(Li),h=Li.dot(nh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-a*h)*d,_=(o*h-a*l)*d;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return oh.setScalar(0),ah.setScalar(0),lh.setScalar(0),oh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,i),lh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(oh,s.x),o.addScaledVector(ah,s.y),o.addScaledVector(lh,s.z),o}static isFrontFacing(e,n,i,r){return ti.subVectors(i,n),Li.subVectors(e,n),ti.cross(Li).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ti.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return li.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return li.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Rs.subVectors(r,i),Ps.subVectors(s,i),ih.subVectors(e,i);const l=Rs.dot(ih),c=Ps.dot(ih);if(l<=0&&c<=0)return n.copy(i);rh.subVectors(e,r);const h=Rs.dot(rh),f=Ps.dot(rh);if(h>=0&&f<=h)return n.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Rs,o);sh.subVectors(e,s);const m=Rs.dot(sh),_=Ps.dot(sh);if(_>=0&&m<=_)return n.copy(s);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(Ps,a);const p=h*_-m*f;if(p<=0&&f-h>=0&&m-_>=0)return l0.subVectors(s,r),a=(f-h)/(f-h+(m-_)),n.copy(r).addScaledVector(l0,a);const u=1/(p+v+d);return o=v*u,a=d*u,n.copy(i).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const n_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function ch(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ee{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=st.workingColorSpace){return this.r=e,this.g=n,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=st.workingColorSpace){if(e=dp(e,1),n=cn(n,0,1),i=cn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=ch(o,s,e+1/3),this.g=ch(o,s,e),this.b=ch(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,n=En){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=En){const i=n_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return st.fromWorkingColorSpace(an.copy(this),e),Math.round(cn(an.r*255,0,255))*65536+Math.round(cn(an.g*255,0,255))*256+Math.round(cn(an.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=st.workingColorSpace){st.fromWorkingColorSpace(an.copy(this),n);const i=an.r,r=an.g,s=an.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=st.workingColorSpace){return st.fromWorkingColorSpace(an.copy(this),n),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=En){st.fromWorkingColorSpace(an.copy(this),e);const n=an.r,i=an.g,r=an.b;return e!==En?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+n,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(hr),e.getHSL(Tl);const i=_a(hr.h,Tl.h,n),r=_a(hr.s,Tl.s,n),s=_a(hr.l,Tl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Ee;Ee.NAMES=n_;let _S=0;class vs extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_S++}),this.uuid=Lo(),this.name="",this.blending=oo,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=yf,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(i.blending=this.blending),this.side!==Ur&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_f&&(i.blendSrc=this.blendSrc),this.blendDst!==yf&&(i.blendDst=this.blendDst),this.blendEquation!==Kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pp extends vs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Ix,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new V,bl=new ze;class Pt{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Wm,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)bl.fromBufferAttribute(this,n),bl.applyMatrix3(e),this.setXY(n,bl.x,bl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix3(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix4(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyNormalMatrix(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.transformDirection(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=zs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=zs(n,this.array)),n}setX(e,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=zs(n,this.array)),n}setY(e,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=zs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=zs(n,this.array)),n}setW(e,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=dn(n,this.array),i=dn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=dn(n,this.array),i=dn(i,this.array),r=dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=dn(n,this.array),i=dn(i,this.array),r=dn(r,this.array),s=dn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wm&&(e.usage=this.usage),e}}class i_ extends Pt{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class r_ extends Pt{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class vt extends Pt{constructor(e,n,i){super(new Float32Array(e),n,i)}}let yS=0;const Vn=new ft,uh=new Lt,Ls=new V,Ln=new gs,Zo=new gs,Kt=new V;class Ht extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qx(e)?r_:i_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,n,i){return Vn.makeTranslation(e,n,i),this.applyMatrix4(Vn),this}scale(e,n,i){return Vn.makeScale(e,n,i),this.applyMatrix4(Vn),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Ln.min,Zo.min),Ln.expandByPoint(Kt),Kt.addVectors(Ln.max,Zo.max),Ln.expandByPoint(Kt)):(Ln.expandByPoint(Zo.min),Ln.expandByPoint(Zo.max))}Ln.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Kt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(e,c),Kt.add(Ls)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new V,l[b]=new V;const c=new V,h=new V,f=new V,d=new ze,m=new ze,_=new ze,v=new V,p=new V;function u(b,T,w){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,T),_.fromBufferAttribute(s,w),h.sub(c),f.sub(c),m.sub(d),_.sub(d);const C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(C),a[b].add(v),a[T].add(v),a[w].add(v),l[b].add(p),l[T].add(p),l[w].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let b=0,T=g.length;b<T;++b){const w=g[b],C=w.start,D=w.count;for(let A=C,I=C+D;A<I;A+=3)u(e.getX(A+0),e.getX(A+1),e.getX(A+2))}const x=new V,y=new V,M=new V,S=new V;function E(b){M.fromBufferAttribute(r,b),S.copy(M);const T=a[b];x.copy(T),x.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(S,T);const C=y.dot(l[b])<0?-1:1;o.setXYZW(b,x.x,x.y,x.z,C)}for(let b=0,T=g.length;b<T;++b){const w=g[b],C=w.start,D=w.count;for(let A=C,I=C+D;A<I;A+=3)E(e.getX(A+0)),E(e.getX(A+1)),E(e.getX(A+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,v),o.fromBufferAttribute(n,p),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=n.count;d<m;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Kt.fromBufferAttribute(e,n),Kt.normalize(),e.setXYZ(n,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let u=0;u<h;u++)d[_++]=c[m++]}return new Pt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ht,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],m=e(d,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const c0=new ft,Vr=new pu,Al=new Or,u0=new V,Cl=new V,Rl=new V,Pl=new V,hh=new V,Ll=new V,h0=new V,Dl=new V;class jt extends Lt{constructor(e=new Ht,n=new pp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ll.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(hh.fromBufferAttribute(f,e),o?Ll.addScaledVector(hh,h):Ll.addScaledVector(hh.sub(n),h))}n.add(Ll)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Vr.copy(e.ray).recast(e.near),!(Al.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Al,u0)===null||Vr.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(c0.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(c0),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Vr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const p=d[_],u=o[p.materialIndex],g=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=g,M=x;y<M;y+=3){const S=a.getX(y),E=a.getX(y+1),b=a.getX(y+2);r=Nl(this,u,e,i,c,h,f,S,E,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=_,u=v;p<u;p+=3){const g=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);r=Nl(this,o,e,i,c,h,f,g,x,y),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const p=d[_],u=o[p.materialIndex],g=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=g,M=x;y<M;y+=3){const S=y,E=y+1,b=y+2;r=Nl(this,u,e,i,c,h,f,S,E,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,u=v;p<u;p+=3){const g=p,x=p+1,y=p+2;r=Nl(this,o,e,i,c,h,f,g,x,y),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function MS(t,e,n,i,r,s,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ur,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Dl);return c<n.near||c>n.far?null:{distance:c,point:Dl.clone(),object:t}}function Nl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Cl),t.getVertexPosition(l,Rl),t.getVertexPosition(c,Pl);const h=MS(t,e,n,i,Cl,Rl,Pl,h0);if(h){const f=new V;li.getBarycoord(h0,Cl,Rl,Pl,f),r&&(h.uv=li.getInterpolatedAttribute(r,a,l,c,f,new ze)),s&&(h.uv1=li.getInterpolatedAttribute(s,a,l,c,f,new ze)),o&&(h.normal=li.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new V,materialIndex:0};li.getNormal(Cl,Rl,Pl,d.normal),h.face=d,h.barycoord=f}return h}class xs extends Ht{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,m=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function _(v,p,u,g,x,y,M,S,E,b,T){const w=y/E,C=M/b,D=y/2,A=M/2,I=S/2,F=E+1,U=b+1;let W=0,N=0;const k=new V;for(let B=0;B<U;B++){const $=B*C-A;for(let ne=0;ne<F;ne++){const xe=ne*w-D;k[v]=xe*g,k[p]=$*x,k[u]=I,c.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[u]=S>0?1:-1,h.push(k.x,k.y,k.z),f.push(ne/E),f.push(1-B/b),W+=1}}for(let B=0;B<b;B++)for(let $=0;$<E;$++){const ne=d+$+F*B,xe=d+$+F*(B+1),q=d+($+1)+F*(B+1),ee=d+($+1)+F*B;l.push(ne,xe,ee),l.push(xe,q,ee),N+=6}a.addGroup(m,N,T),m+=N,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function pn(t){const e={};for(let n=0;n<t.length;n++){const i=wo(t[n]);for(const r in i)e[r]=i[r]}return e}function SS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function s_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const To={clone:wo,merge:pn};var ES=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends vs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ES,this.fragmentShader=wS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=SS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class o_ extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Bi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fr=new V,f0=new ze,d0=new ze;class Nn extends o_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,n){return this.getViewBounds(e,f0,d0),n.subVectors(d0,f0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ds=-90,Ns=1;class TS extends Lt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(Ds,Ns,e,n);r.layers=this.layers,this.add(r);const s=new Nn(Ds,Ns,e,n);s.layers=this.layers,this.add(s);const o=new Nn(Ds,Ns,e,n);o.layers=this.layers,this.add(o);const a=new Nn(Ds,Ns,e,n);a.layers=this.layers,this.add(a);const l=new Nn(Ds,Ns,e,n);l.layers=this.layers,this.add(l);const c=new Nn(Ds,Ns,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class a_ extends un{constructor(e,n,i,r,s,o,a,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:yo,super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bS extends Fn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new a_(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:yi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xs(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Wi});s.uniforms.tEquirect.value=n;const o=new jt(r,s),a=n.minFilter;return n.minFilter===yr&&(n.minFilter=yi),new TS(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const fh=new V,AS=new V,CS=new Ze;class Fi{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=fh.subVectors(i,n).cross(AS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(fh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||CS.getNormalMatrix(e),r=this.coplanarPoint(fh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new Or,Il=new V;class mp{constructor(e=new Fi,n=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Bi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],m=r[8],_=r[9],v=r[10],p=r[11],u=r[12],g=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-s,d-c,p-m,y-u).normalize(),i[1].setComponents(l+s,d+c,p+m,y+u).normalize(),i[2].setComponents(l+o,d+h,p+_,y+g).normalize(),i[3].setComponents(l-o,d-h,p-_,y-g).normalize(),i[4].setComponents(l-a,d-f,p-v,y-x).normalize(),n===Bi)i[5].setComponents(l+a,d+f,p+v,y+x).normalize();else if(n===kc)i[5].setComponents(a,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Il.x=r.normal.x>0?e.max.x:e.min.x,Il.y=r.normal.y>0?e.max.y:e.min.y,Il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function l_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function RS(t){const e=new WeakMap;function n(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,h);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){const _=f[d],v=f[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){const v=f[m];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class Do extends Ht{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=n/l,m=[],_=[],v=[],p=[];for(let u=0;u<h;u++){const g=u*d-o;for(let x=0;x<c;x++){const y=x*f-s;_.push(y,-g,0),v.push(0,0,1),p.push(x/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<a;g++){const x=g+c*u,y=g+c*(u+1),M=g+1+c*(u+1),S=g+1+c*u;m.push(x,y,S),m.push(y,M,S)}this.setIndex(m),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.widthSegments,e.heightSegments)}}var PS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LS=`#ifdef USE_ALPHAHASH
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
#endif`,DS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,US=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zS=`#ifdef USE_AOMAP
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
#endif`,FS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kS=`#ifdef USE_BATCHING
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
#endif`,OS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GS=`#ifdef USE_IRIDESCENCE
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
#endif`,WS=`#ifdef USE_BUMPMAP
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
#endif`,jS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,XS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$S=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ZS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,JS=`#define PI 3.141592653589793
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
} // validated`,eE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tE=`vec3 transformedNormal = objectNormal;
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
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oE="gl_FragColor = linearToOutputTexel( gl_FragColor );",aE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lE=`#ifdef USE_ENVMAP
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
#endif`,cE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vE=`#ifdef USE_GRADIENTMAP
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
}`,xE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_E=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ME=`uniform bool receiveShadow;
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
#endif`,SE=`#ifdef USE_ENVMAP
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
#endif`,EE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AE=`PhysicalMaterial material;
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
#endif`,CE=`struct PhysicalMaterial {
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
}`,RE=`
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
#endif`,PE=`#if defined( RE_IndirectDiffuse )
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,OE=`#if defined( USE_POINTS_UV )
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
#endif`,BE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`#ifdef USE_MORPHTARGETS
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
#endif`,XE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QE=`#ifdef USE_NORMALMAP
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
#endif`,JE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p2=`float getShadowMask() {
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,v2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x2=`#ifdef USE_SKINNING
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
#endif`,_2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P2=`uniform sampler2D t2D;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,z2=`#if DEPTH_PACKING == 3200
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
}`,F2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H2=`uniform float scale;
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
}`,V2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,j2=`#define LAMBERT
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
}`,X2=`#define LAMBERT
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
}`,q2=`#define MATCAP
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
}`,Y2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,$2=`#define NORMAL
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
}`,Z2=`#define PHONG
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
}`,Q2=`#define PHONG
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
}`,J2=`#define STANDARD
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
}`,ew=`#define STANDARD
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
}`,tw=`#define TOON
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
}`,nw=`#define TOON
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
}`,iw=`uniform float size;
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
}`,rw=`uniform vec3 diffuse;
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
}`,sw=`#include <common>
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
}`,ow=`uniform vec3 color;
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
}`,aw=`uniform float rotation;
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
}`,lw=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:PS,alphahash_pars_fragment:LS,alphamap_fragment:DS,alphamap_pars_fragment:NS,alphatest_fragment:IS,alphatest_pars_fragment:US,aomap_fragment:zS,aomap_pars_fragment:FS,batching_pars_vertex:kS,batching_vertex:OS,begin_vertex:BS,beginnormal_vertex:HS,bsdfs:VS,iridescence_fragment:GS,bumpmap_pars_fragment:WS,clipping_planes_fragment:jS,clipping_planes_pars_fragment:XS,clipping_planes_pars_vertex:qS,clipping_planes_vertex:YS,color_fragment:KS,color_pars_fragment:$S,color_pars_vertex:ZS,color_vertex:QS,common:JS,cube_uv_reflection_fragment:eE,defaultnormal_vertex:tE,displacementmap_pars_vertex:nE,displacementmap_vertex:iE,emissivemap_fragment:rE,emissivemap_pars_fragment:sE,colorspace_fragment:oE,colorspace_pars_fragment:aE,envmap_fragment:lE,envmap_common_pars_fragment:cE,envmap_pars_fragment:uE,envmap_pars_vertex:hE,envmap_physical_pars_fragment:SE,envmap_vertex:fE,fog_vertex:dE,fog_pars_vertex:pE,fog_fragment:mE,fog_pars_fragment:gE,gradientmap_pars_fragment:vE,lightmap_pars_fragment:xE,lights_lambert_fragment:_E,lights_lambert_pars_fragment:yE,lights_pars_begin:ME,lights_toon_fragment:EE,lights_toon_pars_fragment:wE,lights_phong_fragment:TE,lights_phong_pars_fragment:bE,lights_physical_fragment:AE,lights_physical_pars_fragment:CE,lights_fragment_begin:RE,lights_fragment_maps:PE,lights_fragment_end:LE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:NE,logdepthbuf_pars_vertex:IE,logdepthbuf_vertex:UE,map_fragment:zE,map_pars_fragment:FE,map_particle_fragment:kE,map_particle_pars_fragment:OE,metalnessmap_fragment:BE,metalnessmap_pars_fragment:HE,morphinstance_vertex:VE,morphcolor_vertex:GE,morphnormal_vertex:WE,morphtarget_pars_vertex:jE,morphtarget_vertex:XE,normal_fragment_begin:qE,normal_fragment_maps:YE,normal_pars_fragment:KE,normal_pars_vertex:$E,normal_vertex:ZE,normalmap_pars_fragment:QE,clearcoat_normal_fragment_begin:JE,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:t2,iridescence_pars_fragment:n2,opaque_fragment:i2,packing:r2,premultiplied_alpha_fragment:s2,project_vertex:o2,dithering_fragment:a2,dithering_pars_fragment:l2,roughnessmap_fragment:c2,roughnessmap_pars_fragment:u2,shadowmap_pars_fragment:h2,shadowmap_pars_vertex:f2,shadowmap_vertex:d2,shadowmask_pars_fragment:p2,skinbase_vertex:m2,skinning_pars_vertex:g2,skinning_vertex:v2,skinnormal_vertex:x2,specularmap_fragment:_2,specularmap_pars_fragment:y2,tonemapping_fragment:M2,tonemapping_pars_fragment:S2,transmission_fragment:E2,transmission_pars_fragment:w2,uv_pars_fragment:T2,uv_pars_vertex:b2,uv_vertex:A2,worldpos_vertex:C2,background_vert:R2,background_frag:P2,backgroundCube_vert:L2,backgroundCube_frag:D2,cube_vert:N2,cube_frag:I2,depth_vert:U2,depth_frag:z2,distanceRGBA_vert:F2,distanceRGBA_frag:k2,equirect_vert:O2,equirect_frag:B2,linedashed_vert:H2,linedashed_frag:V2,meshbasic_vert:G2,meshbasic_frag:W2,meshlambert_vert:j2,meshlambert_frag:X2,meshmatcap_vert:q2,meshmatcap_frag:Y2,meshnormal_vert:K2,meshnormal_frag:$2,meshphong_vert:Z2,meshphong_frag:Q2,meshphysical_vert:J2,meshphysical_frag:ew,meshtoon_vert:tw,meshtoon_frag:nw,points_vert:iw,points_frag:rw,shadow_vert:sw,shadow_frag:ow,sprite_vert:aw,sprite_frag:lw},Me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},xi={basic:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:pn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:pn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:pn([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:pn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:pn([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:pn([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:pn([Me.common,Me.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:pn([Me.lights,Me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};xi.physical={uniforms:pn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Ul={r:0,b:0,g:0},Wr=new bi,cw=new ft;function uw(t,e,n,i,r,s,o){const a=new Ee(0);let l=s===!0?0:1,c,h,f=null,d=0,m=null;function _(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?n:e).get(x)),x}function v(g){let x=!1;const y=_(g);y===null?u(a,l):y&&y.isColor&&(u(y,1),x=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(g,x){const y=_(x);y&&(y.isCubeTexture||y.mapping===fu)?(h===void 0&&(h=new jt(new xs(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:wo(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Wr.copy(x.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cw.makeRotationFromEuler(Wr)),h.material.toneMapped=st.getTransfer(y.colorSpace)!==mt,(f!==y||d!==y.version||m!==t.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,m=t.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new jt(new Do(2,2),new Bt({name:"BackgroundMaterial",uniforms:wo(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=st.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==t.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,m=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function u(g,x){g.getRGB(Ul,s_(t)),i.buffers.color.setClear(Ul.r,Ul.g,Ul.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),l=x,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,u(a,l)},render:v,addToRenderList:p}}function hw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(w,C,D,A,I){let F=!1;const U=f(A,D,C);s!==U&&(s=U,c(s.object)),F=m(w,A,D,I),F&&_(w,A,D,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(w,C,D,A),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function c(w){return t.bindVertexArray(w)}function h(w){return t.deleteVertexArray(w)}function f(w,C,D){const A=D.wireframe===!0;let I=i[w.id];I===void 0&&(I={},i[w.id]=I);let F=I[C.id];F===void 0&&(F={},I[C.id]=F);let U=F[A];return U===void 0&&(U=d(l()),F[A]=U),U}function d(w){const C=[],D=[],A=[];for(let I=0;I<n;I++)C[I]=0,D[I]=0,A[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:A,object:w,attributes:{},index:null}}function m(w,C,D,A){const I=s.attributes,F=C.attributes;let U=0;const W=D.getAttributes();for(const N in W)if(W[N].location>=0){const B=I[N];let $=F[N];if($===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;U++}return s.attributesNum!==U||s.index!==A}function _(w,C,D,A){const I={},F=C.attributes;let U=0;const W=D.getAttributes();for(const N in W)if(W[N].location>=0){let B=F[N];B===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));const $={};$.attribute=B,B&&B.data&&($.data=B.data),I[N]=$,U++}s.attributes=I,s.attributesNum=U,s.index=A}function v(){const w=s.newAttributes;for(let C=0,D=w.length;C<D;C++)w[C]=0}function p(w){u(w,0)}function u(w,C){const D=s.newAttributes,A=s.enabledAttributes,I=s.attributeDivisors;D[w]=1,A[w]===0&&(t.enableVertexAttribArray(w),A[w]=1),I[w]!==C&&(t.vertexAttribDivisor(w,C),I[w]=C)}function g(){const w=s.newAttributes,C=s.enabledAttributes;for(let D=0,A=C.length;D<A;D++)C[D]!==w[D]&&(t.disableVertexAttribArray(D),C[D]=0)}function x(w,C,D,A,I,F,U){U===!0?t.vertexAttribIPointer(w,C,D,I,F):t.vertexAttribPointer(w,C,D,A,I,F)}function y(w,C,D,A){v();const I=A.attributes,F=D.getAttributes(),U=C.defaultAttributeValues;for(const W in F){const N=F[W];if(N.location>=0){let k=I[W];if(k===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),k!==void 0){const B=k.normalized,$=k.itemSize,ne=e.get(k);if(ne===void 0)continue;const xe=ne.buffer,q=ne.type,ee=ne.bytesPerElement,ce=q===t.INT||q===t.UNSIGNED_INT||k.gpuType===op;if(k.isInterleavedBufferAttribute){const ae=k.data,_e=ae.stride,Oe=k.offset;if(ae.isInstancedInterleavedBuffer){for(let Pe=0;Pe<N.locationSize;Pe++)u(N.location+Pe,ae.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Pe=0;Pe<N.locationSize;Pe++)p(N.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,xe);for(let Pe=0;Pe<N.locationSize;Pe++)x(N.location+Pe,$/N.locationSize,q,B,_e*ee,(Oe+$/N.locationSize*Pe)*ee,ce)}else{if(k.isInstancedBufferAttribute){for(let ae=0;ae<N.locationSize;ae++)u(N.location+ae,k.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ae=0;ae<N.locationSize;ae++)p(N.location+ae);t.bindBuffer(t.ARRAY_BUFFER,xe);for(let ae=0;ae<N.locationSize;ae++)x(N.location+ae,$/N.locationSize,q,B,$*ee,$/N.locationSize*ae*ee,ce)}}else if(U!==void 0){const B=U[W];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(N.location,B);break;case 3:t.vertexAttrib3fv(N.location,B);break;case 4:t.vertexAttrib4fv(N.location,B);break;default:t.vertexAttrib1fv(N.location,B)}}}}g()}function M(){b();for(const w in i){const C=i[w];for(const D in C){const A=C[D];for(const I in A)h(A[I].object),delete A[I];delete C[D]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;const C=i[w.id];for(const D in C){const A=C[D];for(const I in A)h(A[I].object),delete A[I];delete C[D]}delete i[w.id]}function E(w){for(const C in i){const D=i[C];if(D[w.id]===void 0)continue;const A=D[w.id];for(const I in A)h(A[I].object),delete A[I];delete D[w.id]}}function b(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:g}}function fw(t,e,n){let i;function r(c){i=c}function s(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(t.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];n.update(m,i,1)}function l(c,h,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let _=0;for(let v=0;v<f;v++)_+=h[v]*d[v];n.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==ci&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const b=E===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Qi&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Mi&&!b)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,S=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function pw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Fi,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,m){const _=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,u=t.get(f);if(!r||_===null||_.length===0||s&&!p)s?h(null):c();else{const g=s?0:i,x=g*4;let y=u.clippingState||null;l.value=y,y=h(_,d,x,m);for(let M=0;M!==x;++M)y[M]=n[M];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,m,_){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const u=m+v*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,y=m;x!==v;++x,y+=4)o.copy(f[x]).applyMatrix4(g,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function mw(t){let e=new WeakMap;function n(o,a){return a===Cf?o.mapping=yo:a===Rf&&(o.mapping=Mo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Cf||a===Rf)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new bS(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class gp extends o_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Zs=4,p0=[.125,.215,.35,.446,.526,.582],$r=20,dh=new gp,m0=new Ee;let ph=null,mh=0,gh=0,vh=!1;const Yr=(1+Math.sqrt(5))/2,Is=1/Yr,g0=[new V(-Yr,Is,0),new V(Yr,Is,0),new V(-Is,0,Yr),new V(Is,0,Yr),new V(0,Yr,-Is),new V(0,Yr,Is),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class rd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=vh,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===yo||e.mapping===Mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:fi,format:ci,colorSpace:Po,depthBuffer:!1},r=v0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=v0(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gw(s)),this._blurMaterial=vw(s,e,n)}return r}_compileMaterial(e){const n=new jt(this._lodPlanes[0],e);this._renderer.compile(n,dh)}_sceneToCubeUV(e,n,i,r){const a=new Nn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(m0),h.toneMapping=Lr,h.autoClear=!1;const m=new pp({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),_=new jt(new xs,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(m0),v=!0);for(let u=0;u<6;u++){const g=u%3;g===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):g===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const x=this._cubeSize;zl(r,g*x,u>2?x:0,x,x),h.setRenderTarget(r),v&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===yo||e.mapping===Mo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;zl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,dh)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=g0[(r-s-1)%g0.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new jt(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*$r-1),v=s/_,p=isFinite(s)?1+Math.floor(h*v):$r;p>$r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$r}`);const u=[];let g=0;for(let E=0;E<$r;++E){const b=E/v,T=Math.exp(-b*b/2);u.push(T),E===0?g+=T:E<p&&(g+=2*T)}for(let E=0;E<u.length;E++)u[E]=u[E]/g;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;const y=this._sizeLods[r],M=3*y*(r>x-Zs?r-x+Zs:0),S=4*(this._cubeSize-y);zl(n,M,S,3*y,2*y),l.setRenderTarget(n),l.render(f,dh)}}function gw(t){const e=[],n=[],i=[];let r=t;const s=t-Zs+1+p0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Zs?l=p0[o-t+Zs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,v=3,p=2,u=1,g=new Float32Array(v*_*m),x=new Float32Array(p*_*m),y=new Float32Array(u*_*m);for(let S=0;S<m;S++){const E=S%3*2/3-1,b=S>2?0:-1,T=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];g.set(T,v*_*S),x.set(d,p*_*S);const w=[S,S,S,S,S,S];y.set(w,u*_*S)}const M=new Ht;M.setAttribute("position",new Pt(g,v)),M.setAttribute("uv",new Pt(x,p)),M.setAttribute("faceIndex",new Pt(y,u)),e.push(M),r>Zs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function v0(t,e,n){const i=new Fn(t,e,n);return i.texture.mapping=fu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function vw(t,e,n){const i=new Float32Array($r),r=new V(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vp(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function x0(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vp(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function _0(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function vp(){return`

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
	`}function xw(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Cf||l===Rf,h=l===yo||l===Mo;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new rd(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&r(m)?(n===null&&(n=new rd(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function _w(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&oa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function yw(t,e,n,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const v=d.morphAttributes[_];for(let p=0,u=v.length;p<u;p++)e.remove(v[p])}d.removeEventListener("dispose",o),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)e.update(d[_],t.ARRAY_BUFFER);const m=f.morphAttributes;for(const _ in m){const v=m[_];for(let p=0,u=v.length;p<u;p++)e.update(v[p],t.ARRAY_BUFFER)}}function c(f){const d=[],m=f.index,_=f.attributes.position;let v=0;if(m!==null){const g=m.array;v=m.version;for(let x=0,y=g.length;x<y;x+=3){const M=g[x+0],S=g[x+1],E=g[x+2];d.push(M,S,S,E,E,M)}}else if(_!==void 0){const g=_.array;v=_.version;for(let x=0,y=g.length/3-1;x<y;x+=3){const M=x+0,S=x+1,E=x+2;d.push(M,S,S,E,E,M)}}else return;const p=new(Qx(d)?r_:i_)(d,1);p.version=v;const u=s.get(f);u&&e.remove(u),s.set(f,p)}function h(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Mw(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){t.drawElements(i,m,s,d*o),n.update(m,i,1)}function c(d,m,_){_!==0&&(t.drawElementsInstanced(i,m,s,d*o,_),n.update(m,i,_))}function h(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,_);let p=0;for(let u=0;u<_;u++)p+=m[u];n.update(p,i,1)}function f(d,m,_,v){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/o,m[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,v,0,_);let u=0;for(let g=0;g<_;g++)u+=m[g]*v[g];n.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Sw(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Ew(t,e,n){const i=new WeakMap,r=new Rt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let T=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*M*4*f),E=new e_(S,y,M,f);E.type=Mi,E.needsUpdate=!0;const b=x*4;for(let w=0;w<f;w++){const C=p[w],D=u[w],A=g[w],I=y*M*4*w;for(let F=0;F<C.count;F++){const U=F*b;m===!0&&(r.fromBufferAttribute(C,F),S[I+U+0]=r.x,S[I+U+1]=r.y,S[I+U+2]=r.z,S[I+U+3]=0),_===!0&&(r.fromBufferAttribute(D,F),S[I+U+4]=r.x,S[I+U+5]=r.y,S[I+U+6]=r.z,S[I+U+7]=0),v===!0&&(r.fromBufferAttribute(A,F),S[I+U+8]=r.x,S[I+U+9]=r.y,S[I+U+10]=r.z,S[I+U+11]=A.itemSize===4?r.w:1)}}d={count:f,texture:E,size:new ze(y,M)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function ww(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}class c_ extends un{constructor(e,n,i,r,s,o,a,l,c,h=ao){if(h!==ao&&h!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ao&&(i=cs),i===void 0&&h===Eo&&(i=So),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const u_=new un,y0=new c_(1,1),h_=new e_,f_=new hS,d_=new a_,M0=[],S0=[],E0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function No(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=M0[r];if(s===void 0&&(s=new Float32Array(r),M0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function mu(t,e){let n=S0[e];n===void 0&&(n=new Int32Array(e),S0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Tw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function bw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function Aw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(qt(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function Cw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function Rw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;T0.set(i),t.uniformMatrix2fv(this.addr,!1,T0),Yt(n,i)}}function Pw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;w0.set(i),t.uniformMatrix3fv(this.addr,!1,w0),Yt(n,i)}}function Lw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;E0.set(i),t.uniformMatrix4fv(this.addr,!1,E0),Yt(n,i)}}function Dw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Nw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function Iw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(qt(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function Uw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function zw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Fw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function kw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(qt(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function Ow(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function Bw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(y0.compareFunction=Zx,s=y0):s=u_,n.setTexture2D(e||s,r)}function Hw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||f_,r)}function Vw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||d_,r)}function Gw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||h_,r)}function Ww(t){switch(t){case 5126:return Tw;case 35664:return bw;case 35665:return Aw;case 35666:return Cw;case 35674:return Rw;case 35675:return Pw;case 35676:return Lw;case 5124:case 35670:return Dw;case 35667:case 35671:return Nw;case 35668:case 35672:return Iw;case 35669:case 35673:return Uw;case 5125:return zw;case 36294:return Fw;case 36295:return kw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return Hw;case 35680:case 36300:case 36308:case 36293:return Vw;case 36289:case 36303:case 36311:case 36292:return Gw}}function jw(t,e){t.uniform1fv(this.addr,e)}function Xw(t,e){const n=No(e,this.size,2);t.uniform2fv(this.addr,n)}function qw(t,e){const n=No(e,this.size,3);t.uniform3fv(this.addr,n)}function Yw(t,e){const n=No(e,this.size,4);t.uniform4fv(this.addr,n)}function Kw(t,e){const n=No(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $w(t,e){const n=No(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Zw(t,e){const n=No(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Qw(t,e){t.uniform1iv(this.addr,e)}function Jw(t,e){t.uniform2iv(this.addr,e)}function eT(t,e){t.uniform3iv(this.addr,e)}function tT(t,e){t.uniform4iv(this.addr,e)}function nT(t,e){t.uniform1uiv(this.addr,e)}function iT(t,e){t.uniform2uiv(this.addr,e)}function rT(t,e){t.uniform3uiv(this.addr,e)}function sT(t,e){t.uniform4uiv(this.addr,e)}function oT(t,e,n){const i=this.cache,r=e.length,s=mu(n,r);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||u_,s[o])}function aT(t,e,n){const i=this.cache,r=e.length,s=mu(n,r);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||f_,s[o])}function lT(t,e,n){const i=this.cache,r=e.length,s=mu(n,r);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||d_,s[o])}function cT(t,e,n){const i=this.cache,r=e.length,s=mu(n,r);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||h_,s[o])}function uT(t){switch(t){case 5126:return jw;case 35664:return Xw;case 35665:return qw;case 35666:return Yw;case 35674:return Kw;case 35675:return $w;case 35676:return Zw;case 5124:case 35670:return Qw;case 35667:case 35671:return Jw;case 35668:case 35672:return eT;case 35669:case 35673:return tT;case 5125:return nT;case 36294:return iT;case 36295:return rT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return aT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return cT}}class hT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Ww(n.type)}}class fT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uT(n.type)}}class dT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const xh=/(\w+)(\])?(\[|\.)?/g;function b0(t,e){t.seq.push(e),t.map[e.id]=e}function pT(t,e,n){const i=t.name,r=i.length;for(xh.lastIndex=0;;){const s=xh.exec(i),o=xh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){b0(n,c===void 0?new hT(a,t,e):new fT(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new dT(a),b0(n,f)),n=f}}}class hc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);pT(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function A0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const mT=37297;let gT=0;function vT(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const C0=new Ze;function xT(t){st._getMatrix(C0,st.workingColorSpace,t);const e=`mat3( ${C0.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(t)){case du:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function R0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+vT(t.getShaderSource(e),o)}else return r}function _T(t,e){const n=xT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function yT(t,e){let n;switch(e){case Ux:n="Linear";break;case zx:n="Reinhard";break;case Fx:n="Cineon";break;case sp:n="ACESFilmic";break;case kx:n="AgX";break;case Ox:n="Neutral";break;case RM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Fl=new V;function MT(){st.getLuminanceCoefficients(Fl);const t=Fl.x.toFixed(4),e=Fl.y.toFixed(4),n=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ST(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function ET(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function aa(t){return t!==""}function P0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function L0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TT=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(t){return t.replace(TT,AT)}const bT=new Map;function AT(t,e){let n=Je[e];if(n===void 0){const i=bT.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sd(n)}const CT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(t){return t.replace(CT,RT)}function RT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function N0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function PT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Dx?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Nx?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function LT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case yo:case Mo:e="ENVMAP_TYPE_CUBE";break;case fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Mo:e="ENVMAP_MODE_REFRACTION";break}return e}function NT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ix:e="ENVMAP_BLENDING_MULTIPLY";break;case AM:e="ENVMAP_BLENDING_MIX";break;case CM:e="ENVMAP_BLENDING_ADD";break}return e}function IT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function UT(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=PT(n),c=LT(n),h=DT(n),f=NT(n),d=IT(n),m=ST(n),_=ET(s),v=r.createProgram();let p,u,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(aa).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(aa).join(`
`),u.length>0&&(u+=`
`)):(p=[N0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),u=[N0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Lr?"#define TONE_MAPPING":"",n.toneMapping!==Lr?Je.tonemapping_pars_fragment:"",n.toneMapping!==Lr?yT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,_T("linearToOutputTexel",n.outputColorSpace),MT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(aa).join(`
`)),o=sd(o),o=P0(o,n),o=L0(o,n),a=sd(a),a=P0(a,n),a=L0(a,n),o=D0(o),a=D0(a),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",n.glslVersion===Xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=g+p+o,y=g+u+a,M=A0(r,r.VERTEX_SHADER,x),S=A0(r,r.FRAGMENT_SHADER,y);r.attachShader(v,M),r.attachShader(v,S),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(C){if(t.debug.checkShaderErrors){const D=r.getProgramInfoLog(v).trim(),A=r.getShaderInfoLog(M).trim(),I=r.getShaderInfoLog(S).trim();let F=!0,U=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,M,S);else{const W=R0(r,M,"vertex"),N=R0(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+N)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(A===""||I==="")&&(U=!1);U&&(C.diagnostics={runnable:F,programLog:D,vertexShader:{log:A,prefix:p},fragmentShader:{log:I,prefix:u}})}r.deleteShader(M),r.deleteShader(S),b=new hc(r,v),T=wT(r,v)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,mT)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gT++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}let zT=0;class FT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new kT(e),n.set(e,i)),i}}class kT{constructor(e){this.id=zT++,this.code=e,this.usedTimes=0}}function OT(t,e,n,i,r,s,o){const a=new t_,l=new FT,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,w,C,D,A){const I=D.fog,F=A.geometry,U=T.isMeshStandardMaterial?D.environment:null,W=(T.isMeshStandardMaterial?n:e).get(T.envMap||U),N=W&&W.mapping===fu?W.image.height:null,k=_[T.type];T.precision!==null&&(m=r.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=B!==void 0?B.length:0;let ne=0;F.morphAttributes.position!==void 0&&(ne=1),F.morphAttributes.normal!==void 0&&(ne=2),F.morphAttributes.color!==void 0&&(ne=3);let xe,q,ee,ce;if(k){const Te=xi[k];xe=Te.vertexShader,q=Te.fragmentShader}else xe=T.vertexShader,q=T.fragmentShader,l.update(T),ee=l.getVertexShaderID(T),ce=l.getFragmentShaderID(T);const ae=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),Oe=A.isInstancedMesh===!0,Pe=A.isBatchedMesh===!0,Le=!!T.map,re=!!T.matcap,ye=!!W,H=!!T.aoMap,Ke=!!T.lightMap,Be=!!T.bumpMap,Qe=!!T.normalMap,Ve=!!T.displacementMap,dt=!!T.emissiveMap,He=!!T.metalnessMap,z=!!T.roughnessMap,R=T.anisotropy>0,Y=T.clearcoat>0,se=T.dispersion>0,le=T.iridescence>0,ie=T.sheen>0,De=T.transmission>0,me=R&&!!T.anisotropyMap,fe=Y&&!!T.clearcoatMap,et=Y&&!!T.clearcoatNormalMap,ue=Y&&!!T.clearcoatRoughnessMap,be=le&&!!T.iridescenceMap,Ge=le&&!!T.iridescenceThicknessMap,We=ie&&!!T.sheenColorMap,Ce=ie&&!!T.sheenRoughnessMap,Xe=!!T.specularMap,ke=!!T.specularColorMap,yt=!!T.specularIntensityMap,G=De&&!!T.transmissionMap,Se=De&&!!T.thicknessMap,J=!!T.gradientMap,oe=!!T.alphaMap,we=T.alphaTest>0,O=!!T.alphaHash,te=!!T.extensions;let de=Lr;T.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(de=t.toneMapping);const ge={shaderID:k,shaderType:T.type,shaderName:T.name,vertexShader:xe,fragmentShader:q,defines:T.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Pe,batchingColor:Pe&&A._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&A.instanceColor!==null,instancingMorph:Oe&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?t.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Po,alphaToCoverage:!!T.alphaToCoverage,map:Le,matcap:re,envMap:ye,envMapMode:ye&&W.mapping,envMapCubeUVHeight:N,aoMap:H,lightMap:Ke,bumpMap:Be,normalMap:Qe,displacementMap:d&&Ve,emissiveMap:dt,normalMapObjectSpace:Qe&&T.normalMapType===NM,normalMapTangentSpace:Qe&&T.normalMapType===$x,metalnessMap:He,roughnessMap:z,anisotropy:R,anisotropyMap:me,clearcoat:Y,clearcoatMap:fe,clearcoatNormalMap:et,clearcoatRoughnessMap:ue,dispersion:se,iridescence:le,iridescenceMap:be,iridescenceThicknessMap:Ge,sheen:ie,sheenColorMap:We,sheenRoughnessMap:Ce,specularMap:Xe,specularColorMap:ke,specularIntensityMap:yt,transmission:De,transmissionMap:G,thicknessMap:Se,gradientMap:J,opaque:T.transparent===!1&&T.blending===oo&&T.alphaToCoverage===!1,alphaMap:oe,alphaTest:we,alphaHash:O,combine:T.combine,mapUv:Le&&v(T.map.channel),aoMapUv:H&&v(T.aoMap.channel),lightMapUv:Ke&&v(T.lightMap.channel),bumpMapUv:Be&&v(T.bumpMap.channel),normalMapUv:Qe&&v(T.normalMap.channel),displacementMapUv:Ve&&v(T.displacementMap.channel),emissiveMapUv:dt&&v(T.emissiveMap.channel),metalnessMapUv:He&&v(T.metalnessMap.channel),roughnessMapUv:z&&v(T.roughnessMap.channel),anisotropyMapUv:me&&v(T.anisotropyMap.channel),clearcoatMapUv:fe&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(T.sheenRoughnessMap.channel),specularMapUv:Xe&&v(T.specularMap.channel),specularColorMapUv:ke&&v(T.specularColorMap.channel),specularIntensityMapUv:yt&&v(T.specularIntensityMap.channel),transmissionMapUv:G&&v(T.transmissionMap.channel),thicknessMapUv:Se&&v(T.thicknessMap.channel),alphaMapUv:oe&&v(T.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Qe||R),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(Le||oe),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_e,skinning:A.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:de,decodeVideoTexture:Le&&T.map.isVideoTexture===!0&&st.getTransfer(T.map.colorSpace)===mt,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&st.getTransfer(T.emissiveMap.colorSpace)===mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ai,flipSided:T.side===vn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:te&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&T.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function u(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const C in T.defines)w.push(C),w.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(g(w,T),x(w,T),w.push(t.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function g(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function x(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const w=_[T.type];let C;if(w){const D=xi[w];C=To.clone(D.uniforms)}else C=T.uniforms;return C}function M(T,w){let C;for(let D=0,A=h.length;D<A;D++){const I=h[D];if(I.cacheKey===w){C=I,++C.usedTimes;break}}return C===void 0&&(C=new UT(t,w,T,s),h.push(C)),C}function S(T){if(--T.usedTimes===0){const w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function E(T){l.remove(T)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:b}}function BT(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function HT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function I0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function U0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,m,_,v,p){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:v,group:p},t[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=v,u.group=p),e++,u}function a(f,d,m,_,v,p){const u=o(f,d,m,_,v,p);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):n.push(u)}function l(f,d,m,_,v,p){const u=o(f,d,m,_,v,p);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||HT),i.length>1&&i.sort(d||I0),r.length>1&&r.sort(d||I0)}function h(){for(let f=e,d=t.length;f<d;f++){const m=t[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function VT(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new U0,t.set(i,[o])):r>=s.length?(o=new U0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function GT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new V,color:new Ee};break;case"SpotLight":n={position:new V,direction:new V,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":n={color:new Ee,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function WT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let jT=0;function XT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function qT(t){const e=new GT,n=WT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const r=new V,s=new ft,o=new ft;function a(c){let h=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,_=0,v=0,p=0,u=0,g=0,x=0,y=0,M=0,S=0,E=0;c.sort(XT);for(let T=0,w=c.length;T<w;T++){const C=c[T],D=C.color,A=C.intensity,I=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*A,f+=D.g*A,d+=D.b*A;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],A);E++}else if(C.isDirectionalLight){const U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,N=n.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.directionalShadow[m]=N,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=C.shadow.matrix,g++}i.directional[m]=U,m++}else if(C.isSpotLight){const U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(D).multiplyScalar(A),U.distance=I,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[v]=U;const W=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,W.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[v]=W.matrix,C.castShadow){const N=n.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=F,y++}v++}else if(C.isRectAreaLight){const U=e.get(C);U.color.copy(D).multiplyScalar(A),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=U,p++}else if(C.isPointLight){const U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const W=C.shadow,N=n.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,i.pointShadow[_]=N,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=C.shadow.matrix,x++}i.point[_]=U,_++}else if(C.isHemisphereLight){const U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(A),U.groundColor.copy(C.groundColor).multiplyScalar(A),i.hemi[u]=U,u++}}p>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const b=i.hash;(b.directionalLength!==m||b.pointLength!==_||b.spotLength!==v||b.rectAreaLength!==p||b.hemiLength!==u||b.numDirectionalShadows!==g||b.numPointShadows!==x||b.numSpotShadows!==y||b.numSpotMaps!==M||b.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,b.directionalLength=m,b.pointLength=_,b.spotLength=v,b.rectAreaLength=p,b.hemiLength=u,b.numDirectionalShadows=g,b.numPointShadows=x,b.numSpotShadows=y,b.numSpotMaps=M,b.numLightProbes=E,i.version=jT++)}function l(c,h){let f=0,d=0,m=0,_=0,v=0;const p=h.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){const x=c[u];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),f++}else if(x.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function z0(t){const e=new qT(t),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){e.setup(n)}function l(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function YT(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new z0(t),e.set(r,[a])):s>=o.length?(a=new z0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class KT extends vs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=LM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $T extends vs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ZT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QT=`uniform sampler2D shadow_pass;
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
}`;function JT(t,e,n){let i=new mp;const r=new ze,s=new ze,o=new Rt,a=new KT({depthPacking:DM}),l=new $T,c={},h=n.maxTextureSize,f={[Ur]:vn,[vn]:Ur,[ai]:ai},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:ZT,fragmentShader:QT}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Ht;_.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new jt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dx;let u=this.type;this.render=function(S,E,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const T=t.getRenderTarget(),w=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Wi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const A=u!==Ii&&this.type===Ii,I=u===Ii&&this.type!==Ii;for(let F=0,U=S.length;F<U;F++){const W=S[F],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const k=N.getFrameExtents();if(r.multiply(k),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/k.x),r.x=s.x*k.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/k.y),r.y=s.y*k.y,N.mapSize.y=s.y)),N.map===null||A===!0||I===!0){const $=this.type!==Ii?{minFilter:zn,magFilter:zn}:{};N.map!==null&&N.map.dispose(),N.map=new Fn(r.x,r.y,$),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();const B=N.getViewportCount();for(let $=0;$<B;$++){const ne=N.getViewport($);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),D.viewport(o),N.updateMatrices(W,$),i=N.getFrustum(),y(E,b,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===Ii&&g(N,b),N.needsUpdate=!1}u=this.type,p.needsUpdate=!1,t.setRenderTarget(T,w,C)};function g(S,E){const b=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(E,null,b,d,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(E,null,b,m,v,null)}function x(S,E,b,T){let w=null;const C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=b.isPointLight===!0?l:a,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=w.uuid,A=E.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let F=I[A];F===void 0&&(F=w.clone(),I[A]=F,E.addEventListener("dispose",M)),w=F}if(w.visible=E.visible,w.wireframe=E.wireframe,T===Ii?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=t.properties.get(w);D.light=b}return w}function y(S,E,b,T,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ii)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const A=e.update(S),I=S.material;if(Array.isArray(I)){const F=A.groups;for(let U=0,W=F.length;U<W;U++){const N=F[U],k=I[N.materialIndex];if(k&&k.visible){const B=x(S,k,T,w);S.onBeforeShadow(t,S,E,b,A,B,N),t.renderBufferDirect(b,null,A,B,S,N),S.onAfterShadow(t,S,E,b,A,B,N)}}}else if(I.visible){const F=x(S,I,T,w);S.onBeforeShadow(t,S,E,b,A,F,null),t.renderBufferDirect(b,null,A,F,S,null),S.onAfterShadow(t,S,E,b,A,F,null)}}const D=S.children;for(let A=0,I=D.length;A<I;A++)y(D[A],E,b,T,w)}function M(S){S.target.removeEventListener("dispose",M);for(const b in c){const T=c[b],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const eb={[Mf]:Sf,[Ef]:bf,[wf]:Af,[_o]:Tf,[Sf]:Mf,[bf]:Ef,[Af]:wf,[Tf]:_o};function tb(t,e){function n(){let G=!1;const Se=new Rt;let J=null;const oe=new Rt(0,0,0,0);return{setMask:function(we){J!==we&&!G&&(t.colorMask(we,we,we,we),J=we)},setLocked:function(we){G=we},setClear:function(we,O,te,de,ge){ge===!0&&(we*=de,O*=de,te*=de),Se.set(we,O,te,de),oe.equals(Se)===!1&&(t.clearColor(we,O,te,de),oe.copy(Se))},reset:function(){G=!1,J=null,oe.set(-1,0,0,0)}}}function i(){let G=!1,Se=!1,J=null,oe=null,we=null;return{setReversed:function(O){if(Se!==O){const te=e.get("EXT_clip_control");Se?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const de=we;we=null,this.setClear(de)}Se=O},getReversed:function(){return Se},setTest:function(O){O?ae(t.DEPTH_TEST):_e(t.DEPTH_TEST)},setMask:function(O){J!==O&&!G&&(t.depthMask(O),J=O)},setFunc:function(O){if(Se&&(O=eb[O]),oe!==O){switch(O){case Mf:t.depthFunc(t.NEVER);break;case Sf:t.depthFunc(t.ALWAYS);break;case Ef:t.depthFunc(t.LESS);break;case _o:t.depthFunc(t.LEQUAL);break;case wf:t.depthFunc(t.EQUAL);break;case Tf:t.depthFunc(t.GEQUAL);break;case bf:t.depthFunc(t.GREATER);break;case Af:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=O}},setLocked:function(O){G=O},setClear:function(O){we!==O&&(Se&&(O=1-O),t.clearDepth(O),we=O)},reset:function(){G=!1,J=null,oe=null,we=null,Se=!1}}}function r(){let G=!1,Se=null,J=null,oe=null,we=null,O=null,te=null,de=null,ge=null;return{setTest:function(Te){G||(Te?ae(t.STENCIL_TEST):_e(t.STENCIL_TEST))},setMask:function(Te){Se!==Te&&!G&&(t.stencilMask(Te),Se=Te)},setFunc:function(Te,qe,pt){(J!==Te||oe!==qe||we!==pt)&&(t.stencilFunc(Te,qe,pt),J=Te,oe=qe,we=pt)},setOp:function(Te,qe,pt){(O!==Te||te!==qe||de!==pt)&&(t.stencilOp(Te,qe,pt),O=Te,te=qe,de=pt)},setLocked:function(Te){G=Te},setClear:function(Te){ge!==Te&&(t.clearStencil(Te),ge=Te)},reset:function(){G=!1,Se=null,J=null,oe=null,we=null,O=null,te=null,de=null,ge=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,m=[],_=null,v=!1,p=null,u=null,g=null,x=null,y=null,M=null,S=null,E=new Ee(0,0,0),b=0,T=!1,w=null,C=null,D=null,A=null,I=null;const F=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=W>=2);let k=null,B={};const $=t.getParameter(t.SCISSOR_BOX),ne=t.getParameter(t.VIEWPORT),xe=new Rt().fromArray($),q=new Rt().fromArray(ne);function ee(G,Se,J,oe){const we=new Uint8Array(4),O=t.createTexture();t.bindTexture(G,O),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let te=0;te<J;te++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(Se,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,we):t.texImage2D(Se+te,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,we);return O}const ce={};ce[t.TEXTURE_2D]=ee(t.TEXTURE_2D,t.TEXTURE_2D,1),ce[t.TEXTURE_CUBE_MAP]=ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[t.TEXTURE_2D_ARRAY]=ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ce[t.TEXTURE_3D]=ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(t.DEPTH_TEST),o.setFunc(_o),Be(!1),Qe(Bm),ae(t.CULL_FACE),H(Wi);function ae(G){h[G]!==!0&&(t.enable(G),h[G]=!0)}function _e(G){h[G]!==!1&&(t.disable(G),h[G]=!1)}function Oe(G,Se){return f[G]!==Se?(t.bindFramebuffer(G,Se),f[G]=Se,G===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=Se),G===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=Se),!0):!1}function Pe(G,Se){let J=m,oe=!1;if(G){J=d.get(Se),J===void 0&&(J=[],d.set(Se,J));const we=G.textures;if(J.length!==we.length||J[0]!==t.COLOR_ATTACHMENT0){for(let O=0,te=we.length;O<te;O++)J[O]=t.COLOR_ATTACHMENT0+O;J.length=we.length,oe=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,oe=!0);oe&&t.drawBuffers(J)}function Le(G){return _!==G?(t.useProgram(G),_=G,!0):!1}const re={[Kr]:t.FUNC_ADD,[uM]:t.FUNC_SUBTRACT,[hM]:t.FUNC_REVERSE_SUBTRACT};re[fM]=t.MIN,re[dM]=t.MAX;const ye={[pM]:t.ZERO,[mM]:t.ONE,[gM]:t.SRC_COLOR,[_f]:t.SRC_ALPHA,[SM]:t.SRC_ALPHA_SATURATE,[yM]:t.DST_COLOR,[xM]:t.DST_ALPHA,[vM]:t.ONE_MINUS_SRC_COLOR,[yf]:t.ONE_MINUS_SRC_ALPHA,[MM]:t.ONE_MINUS_DST_COLOR,[_M]:t.ONE_MINUS_DST_ALPHA,[EM]:t.CONSTANT_COLOR,[wM]:t.ONE_MINUS_CONSTANT_COLOR,[TM]:t.CONSTANT_ALPHA,[bM]:t.ONE_MINUS_CONSTANT_ALPHA};function H(G,Se,J,oe,we,O,te,de,ge,Te){if(G===Wi){v===!0&&(_e(t.BLEND),v=!1);return}if(v===!1&&(ae(t.BLEND),v=!0),G!==cM){if(G!==p||Te!==T){if((u!==Kr||y!==Kr)&&(t.blendEquation(t.FUNC_ADD),u=Kr,y=Kr),Te)switch(G){case oo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fc:t.blendFunc(t.ONE,t.ONE);break;case Hm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vm:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case oo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fc:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Hm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vm:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,x=null,M=null,S=null,E.set(0,0,0),b=0,p=G,T=Te}return}we=we||Se,O=O||J,te=te||oe,(Se!==u||we!==y)&&(t.blendEquationSeparate(re[Se],re[we]),u=Se,y=we),(J!==g||oe!==x||O!==M||te!==S)&&(t.blendFuncSeparate(ye[J],ye[oe],ye[O],ye[te]),g=J,x=oe,M=O,S=te),(de.equals(E)===!1||ge!==b)&&(t.blendColor(de.r,de.g,de.b,ge),E.copy(de),b=ge),p=G,T=!1}function Ke(G,Se){G.side===ai?_e(t.CULL_FACE):ae(t.CULL_FACE);let J=G.side===vn;Se&&(J=!J),Be(J),G.blending===oo&&G.transparent===!1?H(Wi):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const oe=G.stencilWrite;a.setTest(oe),oe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):_e(t.SAMPLE_ALPHA_TO_COVERAGE)}function Be(G){w!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),w=G)}function Qe(G){G!==aM?(ae(t.CULL_FACE),G!==C&&(G===Bm?t.cullFace(t.BACK):G===lM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_e(t.CULL_FACE),C=G}function Ve(G){G!==D&&(U&&t.lineWidth(G),D=G)}function dt(G,Se,J){G?(ae(t.POLYGON_OFFSET_FILL),(A!==Se||I!==J)&&(t.polygonOffset(Se,J),A=Se,I=J)):_e(t.POLYGON_OFFSET_FILL)}function He(G){G?ae(t.SCISSOR_TEST):_e(t.SCISSOR_TEST)}function z(G){G===void 0&&(G=t.TEXTURE0+F-1),k!==G&&(t.activeTexture(G),k=G)}function R(G,Se,J){J===void 0&&(k===null?J=t.TEXTURE0+F-1:J=k);let oe=B[J];oe===void 0&&(oe={type:void 0,texture:void 0},B[J]=oe),(oe.type!==G||oe.texture!==Se)&&(k!==J&&(t.activeTexture(J),k=J),t.bindTexture(G,Se||ce[G]),oe.type=G,oe.texture=Se)}function Y(){const G=B[k];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function se(){try{t.compressedTexImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{t.compressedTexImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{t.texSubImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{t.texSubImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{t.texStorage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{t.texStorage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{t.texImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{t.texImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(G){xe.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),xe.copy(G))}function Ce(G){q.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),q.copy(G))}function Xe(G,Se){let J=c.get(Se);J===void 0&&(J=new WeakMap,c.set(Se,J));let oe=J.get(G);oe===void 0&&(oe=t.getUniformBlockIndex(Se,G.name),J.set(G,oe))}function ke(G,Se){const oe=c.get(Se).get(G);l.get(Se)!==oe&&(t.uniformBlockBinding(Se,oe,G.__bindingPointIndex),l.set(Se,oe))}function yt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},k=null,B={},f={},d=new WeakMap,m=[],_=null,v=!1,p=null,u=null,g=null,x=null,y=null,M=null,S=null,E=new Ee(0,0,0),b=0,T=!1,w=null,C=null,D=null,A=null,I=null,xe.set(0,0,t.canvas.width,t.canvas.height),q.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:_e,bindFramebuffer:Oe,drawBuffers:Pe,useProgram:Le,setBlending:H,setMaterial:Ke,setFlipSided:Be,setCullFace:Qe,setLineWidth:Ve,setPolygonOffset:dt,setScissorTest:He,activeTexture:z,bindTexture:R,unbindTexture:Y,compressedTexImage2D:se,compressedTexImage3D:le,texImage2D:be,texImage3D:Ge,updateUBOMapping:Xe,uniformBlockBinding:ke,texStorage2D:et,texStorage3D:ue,texSubImage2D:ie,texSubImage3D:De,compressedTexSubImage2D:me,compressedTexSubImage3D:fe,scissor:We,viewport:Ce,reset:yt}}function F0(t,e,n,i){const r=nb(i);switch(n){case Wx:return t*e;case Xx:return t*e;case qx:return t*e*2;case cp:return t*e/r.components*r.byteLength;case up:return t*e/r.components*r.byteLength;case Yx:return t*e*2/r.components*r.byteLength;case hp:return t*e*2/r.components*r.byteLength;case jx:return t*e*3/r.components*r.byteLength;case ci:return t*e*4/r.components*r.byteLength;case fp:return t*e*4/r.components*r.byteLength;case oc:case ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nf:case Uf:return Math.max(t,16)*Math.max(e,8)/4;case Df:case If:return Math.max(t,8)*Math.max(e,8)/2;case zf:case Ff:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case kf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Of:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Hf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Gf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Wf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case jf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Xf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case qf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case $f:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Zf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Qf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case uc:case Jf:case ed:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Kx:case td:return Math.ceil(t/4)*Math.ceil(e/4)*8;case nd:case id:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function nb(t){switch(t){case Qi:case Hx:return{byteLength:1,components:1};case Ba:case Vx:case fi:return{byteLength:2,components:1};case ap:case lp:return{byteLength:2,components:4};case cs:case op:case Mi:return{byteLength:4,components:1};case Gx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function ib(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,R){return m?new OffscreenCanvas(z,R):Oc("canvas")}function v(z,R,Y){let se=1;const le=He(z);if((le.width>Y||le.height>Y)&&(se=Y/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ie=Math.floor(se*le.width),De=Math.floor(se*le.height);f===void 0&&(f=_(ie,De));const me=R?_(ie,De):f;return me.width=ie,me.height=De,me.getContext("2d").drawImage(z,0,0,ie,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ie+"x"+De+")."),me}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),z;return z}function p(z){return z.generateMipmaps}function u(z){t.generateMipmap(z)}function g(z){return z.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?t.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(z,R,Y,se,le=!1){if(z!==null){if(t[z]!==void 0)return t[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ie=R;if(R===t.RED&&(Y===t.FLOAT&&(ie=t.R32F),Y===t.HALF_FLOAT&&(ie=t.R16F),Y===t.UNSIGNED_BYTE&&(ie=t.R8)),R===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ie=t.R8UI),Y===t.UNSIGNED_SHORT&&(ie=t.R16UI),Y===t.UNSIGNED_INT&&(ie=t.R32UI),Y===t.BYTE&&(ie=t.R8I),Y===t.SHORT&&(ie=t.R16I),Y===t.INT&&(ie=t.R32I)),R===t.RG&&(Y===t.FLOAT&&(ie=t.RG32F),Y===t.HALF_FLOAT&&(ie=t.RG16F),Y===t.UNSIGNED_BYTE&&(ie=t.RG8)),R===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ie=t.RG8UI),Y===t.UNSIGNED_SHORT&&(ie=t.RG16UI),Y===t.UNSIGNED_INT&&(ie=t.RG32UI),Y===t.BYTE&&(ie=t.RG8I),Y===t.SHORT&&(ie=t.RG16I),Y===t.INT&&(ie=t.RG32I)),R===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),Y===t.UNSIGNED_INT&&(ie=t.RGB32UI),Y===t.BYTE&&(ie=t.RGB8I),Y===t.SHORT&&(ie=t.RGB16I),Y===t.INT&&(ie=t.RGB32I)),R===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),Y===t.UNSIGNED_INT&&(ie=t.RGBA32UI),Y===t.BYTE&&(ie=t.RGBA8I),Y===t.SHORT&&(ie=t.RGBA16I),Y===t.INT&&(ie=t.RGBA32I)),R===t.RGB&&Y===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),R===t.RGBA){const De=le?du:st.getTransfer(se);Y===t.FLOAT&&(ie=t.RGBA32F),Y===t.HALF_FLOAT&&(ie=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(ie=De===mt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(z,R){let Y;return z?R===null||R===cs||R===So?Y=t.DEPTH24_STENCIL8:R===Mi?Y=t.DEPTH32F_STENCIL8:R===Ba&&(Y=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===cs||R===So?Y=t.DEPTH_COMPONENT24:R===Mi?Y=t.DEPTH_COMPONENT32F:R===Ba&&(Y=t.DEPTH_COMPONENT16),Y}function M(z,R){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==zn&&z.minFilter!==yi?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function S(z){const R=z.target;R.removeEventListener("dispose",S),b(R),R.isVideoTexture&&h.delete(R)}function E(z){const R=z.target;R.removeEventListener("dispose",E),w(R)}function b(z){const R=i.get(z);if(R.__webglInit===void 0)return;const Y=z.source,se=d.get(Y);if(se){const le=se[R.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(z),Object.keys(se).length===0&&d.delete(Y)}i.remove(z)}function T(z){const R=i.get(z);t.deleteTexture(R.__webglTexture);const Y=z.source,se=d.get(Y);delete se[R.__cacheKey],o.memory.textures--}function w(z){const R=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let le=0;le<R.__webglFramebuffer[se].length;le++)t.deleteFramebuffer(R.__webglFramebuffer[se][le]);else t.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)t.deleteFramebuffer(R.__webglFramebuffer[se]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&t.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Y=z.textures;for(let se=0,le=Y.length;se<le;se++){const ie=i.get(Y[se]);ie.__webglTexture&&(t.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(Y[se])}i.remove(z)}let C=0;function D(){C=0}function A(){const z=C;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),C+=1,z}function I(z){const R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function F(z,R){const Y=i.get(z);if(z.isVideoTexture&&Ve(z),z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){const se=z.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Y,z,R);return}}n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+R)}function U(z,R){const Y=i.get(z);if(z.version>0&&Y.__version!==z.version){q(Y,z,R);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+R)}function W(z,R){const Y=i.get(z);if(z.version>0&&Y.__version!==z.version){q(Y,z,R);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+R)}function N(z,R){const Y=i.get(z);if(z.version>0&&Y.__version!==z.version){ee(Y,z,R);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+R)}const k={[Pf]:t.REPEAT,[es]:t.CLAMP_TO_EDGE,[Lf]:t.MIRRORED_REPEAT},B={[zn]:t.NEAREST,[PM]:t.NEAREST_MIPMAP_NEAREST,[vl]:t.NEAREST_MIPMAP_LINEAR,[yi]:t.LINEAR,[Xu]:t.LINEAR_MIPMAP_NEAREST,[yr]:t.LINEAR_MIPMAP_LINEAR},$={[IM]:t.NEVER,[BM]:t.ALWAYS,[UM]:t.LESS,[Zx]:t.LEQUAL,[zM]:t.EQUAL,[OM]:t.GEQUAL,[FM]:t.GREATER,[kM]:t.NOTEQUAL};function ne(z,R){if(R.type===Mi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===yi||R.magFilter===Xu||R.magFilter===vl||R.magFilter===yr||R.minFilter===yi||R.minFilter===Xu||R.minFilter===vl||R.minFilter===yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(z,t.TEXTURE_WRAP_S,k[R.wrapS]),t.texParameteri(z,t.TEXTURE_WRAP_T,k[R.wrapT]),(z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY)&&t.texParameteri(z,t.TEXTURE_WRAP_R,k[R.wrapR]),t.texParameteri(z,t.TEXTURE_MAG_FILTER,B[R.magFilter]),t.texParameteri(z,t.TEXTURE_MIN_FILTER,B[R.minFilter]),R.compareFunction&&(t.texParameteri(z,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(z,t.TEXTURE_COMPARE_FUNC,$[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===zn||R.minFilter!==vl&&R.minFilter!==yr||R.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");t.texParameterf(z,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function xe(z,R){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",S));const se=R.source;let le=d.get(se);le===void 0&&(le={},d.set(se,le));const ie=I(R);if(ie!==z.__cacheKey){le[ie]===void 0&&(le[ie]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[ie].usedTimes++;const De=le[z.__cacheKey];De!==void 0&&(le[z.__cacheKey].usedTimes--,De.usedTimes===0&&T(R)),z.__cacheKey=ie,z.__webglTexture=le[ie].texture}return Y}function q(z,R,Y){let se=t.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),R.isData3DTexture&&(se=t.TEXTURE_3D);const le=xe(z,R),ie=R.source;n.bindTexture(se,z.__webglTexture,t.TEXTURE0+Y);const De=i.get(ie);if(ie.version!==De.__version||le===!0){n.activeTexture(t.TEXTURE0+Y);const me=st.getPrimaries(st.workingColorSpace),fe=R.colorSpace===vr?null:st.getPrimaries(R.colorSpace),et=R.colorSpace===vr||me===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ue=v(R.image,!1,r.maxTextureSize);ue=dt(R,ue);const be=s.convert(R.format,R.colorSpace),Ge=s.convert(R.type);let We=x(R.internalFormat,be,Ge,R.colorSpace,R.isVideoTexture);ne(se,R);let Ce;const Xe=R.mipmaps,ke=R.isVideoTexture!==!0,yt=De.__version===void 0||le===!0,G=ie.dataReady,Se=M(R,ue);if(R.isDepthTexture)We=y(R.format===Eo,R.type),yt&&(ke?n.texStorage2D(t.TEXTURE_2D,1,We,ue.width,ue.height):n.texImage2D(t.TEXTURE_2D,0,We,ue.width,ue.height,0,be,Ge,null));else if(R.isDataTexture)if(Xe.length>0){ke&&yt&&n.texStorage2D(t.TEXTURE_2D,Se,We,Xe[0].width,Xe[0].height);for(let J=0,oe=Xe.length;J<oe;J++)Ce=Xe[J],ke?G&&n.texSubImage2D(t.TEXTURE_2D,J,0,0,Ce.width,Ce.height,be,Ge,Ce.data):n.texImage2D(t.TEXTURE_2D,J,We,Ce.width,Ce.height,0,be,Ge,Ce.data);R.generateMipmaps=!1}else ke?(yt&&n.texStorage2D(t.TEXTURE_2D,Se,We,ue.width,ue.height),G&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue.width,ue.height,be,Ge,ue.data)):n.texImage2D(t.TEXTURE_2D,0,We,ue.width,ue.height,0,be,Ge,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ke&&yt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,We,Xe[0].width,Xe[0].height,ue.depth);for(let J=0,oe=Xe.length;J<oe;J++)if(Ce=Xe[J],R.format!==ci)if(be!==null)if(ke){if(G)if(R.layerUpdates.size>0){const we=F0(Ce.width,Ce.height,R.format,R.type);for(const O of R.layerUpdates){const te=Ce.data.subarray(O*we/Ce.data.BYTES_PER_ELEMENT,(O+1)*we/Ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,O,Ce.width,Ce.height,1,be,te)}R.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Ce.width,Ce.height,ue.depth,be,Ce.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,We,Ce.width,Ce.height,ue.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?G&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Ce.width,Ce.height,ue.depth,be,Ge,Ce.data):n.texImage3D(t.TEXTURE_2D_ARRAY,J,We,Ce.width,Ce.height,ue.depth,0,be,Ge,Ce.data)}else{ke&&yt&&n.texStorage2D(t.TEXTURE_2D,Se,We,Xe[0].width,Xe[0].height);for(let J=0,oe=Xe.length;J<oe;J++)Ce=Xe[J],R.format!==ci?be!==null?ke?G&&n.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,Ce.width,Ce.height,be,Ce.data):n.compressedTexImage2D(t.TEXTURE_2D,J,We,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?G&&n.texSubImage2D(t.TEXTURE_2D,J,0,0,Ce.width,Ce.height,be,Ge,Ce.data):n.texImage2D(t.TEXTURE_2D,J,We,Ce.width,Ce.height,0,be,Ge,Ce.data)}else if(R.isDataArrayTexture)if(ke){if(yt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,We,ue.width,ue.height,ue.depth),G)if(R.layerUpdates.size>0){const J=F0(ue.width,ue.height,R.format,R.type);for(const oe of R.layerUpdates){const we=ue.data.subarray(oe*J/ue.data.BYTES_PER_ELEMENT,(oe+1)*J/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,be,Ge,we)}R.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,Ge,ue.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,We,ue.width,ue.height,ue.depth,0,be,Ge,ue.data);else if(R.isData3DTexture)ke?(yt&&n.texStorage3D(t.TEXTURE_3D,Se,We,ue.width,ue.height,ue.depth),G&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,Ge,ue.data)):n.texImage3D(t.TEXTURE_3D,0,We,ue.width,ue.height,ue.depth,0,be,Ge,ue.data);else if(R.isFramebufferTexture){if(yt)if(ke)n.texStorage2D(t.TEXTURE_2D,Se,We,ue.width,ue.height);else{let J=ue.width,oe=ue.height;for(let we=0;we<Se;we++)n.texImage2D(t.TEXTURE_2D,we,We,J,oe,0,be,Ge,null),J>>=1,oe>>=1}}else if(Xe.length>0){if(ke&&yt){const J=He(Xe[0]);n.texStorage2D(t.TEXTURE_2D,Se,We,J.width,J.height)}for(let J=0,oe=Xe.length;J<oe;J++)Ce=Xe[J],ke?G&&n.texSubImage2D(t.TEXTURE_2D,J,0,0,be,Ge,Ce):n.texImage2D(t.TEXTURE_2D,J,We,be,Ge,Ce);R.generateMipmaps=!1}else if(ke){if(yt){const J=He(ue);n.texStorage2D(t.TEXTURE_2D,Se,We,J.width,J.height)}G&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,be,Ge,ue)}else n.texImage2D(t.TEXTURE_2D,0,We,be,Ge,ue);p(R)&&u(se),De.__version=ie.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function ee(z,R,Y){if(R.image.length!==6)return;const se=xe(z,R),le=R.source;n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+Y);const ie=i.get(le);if(le.version!==ie.__version||se===!0){n.activeTexture(t.TEXTURE0+Y);const De=st.getPrimaries(st.workingColorSpace),me=R.colorSpace===vr?null:st.getPrimaries(R.colorSpace),fe=R.colorSpace===vr||De===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const et=R.isCompressedTexture||R.image[0].isCompressedTexture,ue=R.image[0]&&R.image[0].isDataTexture,be=[];for(let oe=0;oe<6;oe++)!et&&!ue?be[oe]=v(R.image[oe],!0,r.maxCubemapSize):be[oe]=ue?R.image[oe].image:R.image[oe],be[oe]=dt(R,be[oe]);const Ge=be[0],We=s.convert(R.format,R.colorSpace),Ce=s.convert(R.type),Xe=x(R.internalFormat,We,Ce,R.colorSpace),ke=R.isVideoTexture!==!0,yt=ie.__version===void 0||se===!0,G=le.dataReady;let Se=M(R,Ge);ne(t.TEXTURE_CUBE_MAP,R);let J;if(et){ke&&yt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Xe,Ge.width,Ge.height);for(let oe=0;oe<6;oe++){J=be[oe].mipmaps;for(let we=0;we<J.length;we++){const O=J[we];R.format!==ci?We!==null?ke?G&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,0,0,O.width,O.height,We,O.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,Xe,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?G&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,0,0,O.width,O.height,We,Ce,O.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we,Xe,O.width,O.height,0,We,Ce,O.data)}}}else{if(J=R.mipmaps,ke&&yt){J.length>0&&Se++;const oe=He(be[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Xe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){ke?G&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,be[oe].width,be[oe].height,We,Ce,be[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,be[oe].width,be[oe].height,0,We,Ce,be[oe].data);for(let we=0;we<J.length;we++){const te=J[we].image[oe].image;ke?G&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,0,0,te.width,te.height,We,Ce,te.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,Xe,te.width,te.height,0,We,Ce,te.data)}}else{ke?G&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,We,Ce,be[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,We,Ce,be[oe]);for(let we=0;we<J.length;we++){const O=J[we];ke?G&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,0,0,We,Ce,O.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we+1,Xe,We,Ce,O.image[oe])}}}p(R)&&u(t.TEXTURE_CUBE_MAP),ie.__version=le.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function ce(z,R,Y,se,le,ie){const De=s.convert(Y.format,Y.colorSpace),me=s.convert(Y.type),fe=x(Y.internalFormat,De,me,Y.colorSpace),et=i.get(R),ue=i.get(Y);if(ue.__renderTarget=R,!et.__hasExternalTextures){const be=Math.max(1,R.width>>ie),Ge=Math.max(1,R.height>>ie);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,ie,fe,be,Ge,R.depth,0,De,me,null):n.texImage2D(le,ie,fe,be,Ge,0,De,me,null)}n.bindFramebuffer(t.FRAMEBUFFER,z),Qe(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,le,ue.__webglTexture,0,Be(R)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,le,ue.__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ae(z,R,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,z),R.depthBuffer){const se=R.depthTexture,le=se&&se.isDepthTexture?se.type:null,ie=y(R.stencilBuffer,le),De=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=Be(R);Qe(R)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,ie,R.width,R.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,me,ie,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,ie,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,De,t.RENDERBUFFER,z)}else{const se=R.textures;for(let le=0;le<se.length;le++){const ie=se[le],De=s.convert(ie.format,ie.colorSpace),me=s.convert(ie.type),fe=x(ie.internalFormat,De,me,ie.colorSpace),et=Be(R);Y&&Qe(R)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,et,fe,R.width,R.height):Qe(R)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et,fe,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,fe,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function _e(z,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(R.depthTexture);se.__renderTarget=R,(!se.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);const le=se.__webglTexture,ie=Be(R);if(R.depthTexture.format===ao)Qe(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0);else if(R.depthTexture.format===Eo)Qe(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Oe(z){const R=i.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){const se=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),se){const le=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),R.__depthDisposeCallback=le}R.__boundDepthTexture=se}if(z.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");_e(R.__webglFramebuffer,z)}else if(Y){R.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[se]),R.__webglDepthbuffer[se]===void 0)R.__webglDepthbuffer[se]=t.createRenderbuffer(),ae(R.__webglDepthbuffer[se],z,!1);else{const le=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,ie)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),ae(R.__webglDepthbuffer,z,!1);else{const se=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,le)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pe(z,R,Y){const se=i.get(z);R!==void 0&&ce(se.__webglFramebuffer,z,z.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&Oe(z)}function Le(z){const R=z.texture,Y=i.get(z),se=i.get(R);z.addEventListener("dispose",E);const le=z.textures,ie=z.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=R.version,o.memory.textures++),ie){Y.__webglFramebuffer=[];for(let me=0;me<6;me++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[me]=[];for(let fe=0;fe<R.mipmaps.length;fe++)Y.__webglFramebuffer[me][fe]=t.createFramebuffer()}else Y.__webglFramebuffer[me]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let me=0;me<R.mipmaps.length;me++)Y.__webglFramebuffer[me]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(De)for(let me=0,fe=le.length;me<fe;me++){const et=i.get(le[me]);et.__webglTexture===void 0&&(et.__webglTexture=t.createTexture(),o.memory.textures++)}if(z.samples>0&&Qe(z)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let me=0;me<le.length;me++){const fe=le[me];Y.__webglColorRenderbuffer[me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[me]);const et=s.convert(fe.format,fe.colorSpace),ue=s.convert(fe.type),be=x(fe.internalFormat,et,ue,fe.colorSpace,z.isXRRenderTarget===!0),Ge=Be(z);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,be,z.width,z.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,Y.__webglColorRenderbuffer[me])}t.bindRenderbuffer(t.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),ae(Y.__webglDepthRenderbuffer,z,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),ne(t.TEXTURE_CUBE_MAP,R);for(let me=0;me<6;me++)if(R.mipmaps&&R.mipmaps.length>0)for(let fe=0;fe<R.mipmaps.length;fe++)ce(Y.__webglFramebuffer[me][fe],z,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe);else ce(Y.__webglFramebuffer[me],z,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(R)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(De){for(let me=0,fe=le.length;me<fe;me++){const et=le[me],ue=i.get(et);n.bindTexture(t.TEXTURE_2D,ue.__webglTexture),ne(t.TEXTURE_2D,et),ce(Y.__webglFramebuffer,z,et,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,0),p(et)&&u(t.TEXTURE_2D)}n.unbindTexture()}else{let me=t.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(me=z.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(me,se.__webglTexture),ne(me,R),R.mipmaps&&R.mipmaps.length>0)for(let fe=0;fe<R.mipmaps.length;fe++)ce(Y.__webglFramebuffer[fe],z,R,t.COLOR_ATTACHMENT0,me,fe);else ce(Y.__webglFramebuffer,z,R,t.COLOR_ATTACHMENT0,me,0);p(R)&&u(me),n.unbindTexture()}z.depthBuffer&&Oe(z)}function re(z){const R=z.textures;for(let Y=0,se=R.length;Y<se;Y++){const le=R[Y];if(p(le)){const ie=g(z),De=i.get(le).__webglTexture;n.bindTexture(ie,De),u(ie),n.unbindTexture()}}}const ye=[],H=[];function Ke(z){if(z.samples>0){if(Qe(z)===!1){const R=z.textures,Y=z.width,se=z.height;let le=t.COLOR_BUFFER_BIT;const ie=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,De=i.get(z),me=R.length>1;if(me)for(let fe=0;fe<R.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let fe=0;fe<R.length;fe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,De.__webglColorRenderbuffer[fe]);const et=i.get(R[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,et,0)}t.blitFramebuffer(0,0,Y,se,0,0,Y,se,le,t.NEAREST),l===!0&&(ye.length=0,H.length=0,ye.push(t.COLOR_ATTACHMENT0+fe),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ye.push(ie),H.push(ie),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,H)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),me)for(let fe=0;fe<R.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,De.__webglColorRenderbuffer[fe]);const et=i.get(R[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,et,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){const R=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function Be(z){return Math.min(r.maxSamples,z.samples)}function Qe(z){const R=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ve(z){const R=o.render.frame;h.get(z)!==R&&(h.set(z,R),z.update())}function dt(z,R){const Y=z.colorSpace,se=z.format,le=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==Po&&Y!==vr&&(st.getTransfer(Y)===mt?(se!==ci||le!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function He(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=Pe,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Qe}function rb(t,e){function n(i,r=vr){let s;const o=st.getTransfer(r);if(i===Qi)return t.UNSIGNED_BYTE;if(i===ap)return t.UNSIGNED_SHORT_4_4_4_4;if(i===lp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Gx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Hx)return t.BYTE;if(i===Vx)return t.SHORT;if(i===Ba)return t.UNSIGNED_SHORT;if(i===op)return t.INT;if(i===cs)return t.UNSIGNED_INT;if(i===Mi)return t.FLOAT;if(i===fi)return t.HALF_FLOAT;if(i===Wx)return t.ALPHA;if(i===jx)return t.RGB;if(i===ci)return t.RGBA;if(i===Xx)return t.LUMINANCE;if(i===qx)return t.LUMINANCE_ALPHA;if(i===ao)return t.DEPTH_COMPONENT;if(i===Eo)return t.DEPTH_STENCIL;if(i===cp)return t.RED;if(i===up)return t.RED_INTEGER;if(i===Yx)return t.RG;if(i===hp)return t.RG_INTEGER;if(i===fp)return t.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Df||i===Nf||i===If||i===Uf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Df)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===If)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zf||i===Ff||i===kf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zf||i===Ff)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===kf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Of||i===Bf||i===Hf||i===Vf||i===Gf||i===Wf||i===jf||i===Xf||i===qf||i===Yf||i===Kf||i===$f||i===Zf||i===Qf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Of)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$f)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qf)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===Jf||i===ed)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===uc)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ed)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kx||i===td||i===nd||i===id)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===td)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===id)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class sb extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Si extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ob={type:"move"};class _h{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const p=n.getJointPose(v,i),u=this._getHandJoint(c,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ob)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`;class cb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new un,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Bt({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new jt(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ub extends ms{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,_=null;const v=new cb,p=n.getContextAttributes();let u=null,g=null;const x=[],y=[],M=new ze;let S=null;const E=new Nn;E.viewport=new Rt;const b=new Nn;b.viewport=new Rt;const T=[E,b],w=new sb;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=x[q];return ee===void 0&&(ee=new _h,x[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=x[q];return ee===void 0&&(ee=new _h,x[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=x[q];return ee===void 0&&(ee=new _h,x[q]=ee),ee.getHandSpace()};function A(q){const ee=y.indexOf(q.inputSource);if(ee===-1)return;const ce=x[ee];ce!==void 0&&(ce.update(q.inputSource,q.frame,c||o),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",A),r.removeEventListener("selectstart",A),r.removeEventListener("selectend",A),r.removeEventListener("squeeze",A),r.removeEventListener("squeezestart",A),r.removeEventListener("squeezeend",A),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",F);for(let q=0;q<x.length;q++){const ee=y[q];ee!==null&&(y[q]=null,x[q].disconnect(ee))}C=null,D=null,v.reset(),e.setRenderTarget(u),m=null,d=null,f=null,r=null,g=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",A),r.addEventListener("selectstart",A),r.addEventListener("selectend",A),r.addEventListener("squeeze",A),r.addEventListener("squeezestart",A),r.addEventListener("squeezeend",A),r.addEventListener("end",I),r.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0){const ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ee),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new Fn(m.framebufferWidth,m.framebufferHeight,{format:ci,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ee=null,ce=null,ae=null;p.depth&&(ae=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ee=p.stencil?Eo:ao,ce=p.stencil?So:cs);const _e={colorFormat:n.RGBA8,depthFormat:ae,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(_e),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Fn(d.textureWidth,d.textureHeight,{format:ci,type:Qi,depthTexture:new c_(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(q){for(let ee=0;ee<q.removed.length;ee++){const ce=q.removed[ee],ae=y.indexOf(ce);ae>=0&&(y[ae]=null,x[ae].disconnect(ce))}for(let ee=0;ee<q.added.length;ee++){const ce=q.added[ee];let ae=y.indexOf(ce);if(ae===-1){for(let Oe=0;Oe<x.length;Oe++)if(Oe>=y.length){y.push(ce),ae=Oe;break}else if(y[Oe]===null){y[Oe]=ce,ae=Oe;break}if(ae===-1)break}const _e=x[ae];_e&&_e.connect(ce)}}const U=new V,W=new V;function N(q,ee,ce){U.setFromMatrixPosition(ee.matrixWorld),W.setFromMatrixPosition(ce.matrixWorld);const ae=U.distanceTo(W),_e=ee.projectionMatrix.elements,Oe=ce.projectionMatrix.elements,Pe=_e[14]/(_e[10]-1),Le=_e[14]/(_e[10]+1),re=(_e[9]+1)/_e[5],ye=(_e[9]-1)/_e[5],H=(_e[8]-1)/_e[0],Ke=(Oe[8]+1)/Oe[0],Be=Pe*H,Qe=Pe*Ke,Ve=ae/(-H+Ke),dt=Ve*-H;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(dt),q.translateZ(Ve),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),_e[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const He=Pe+Ve,z=Le+Ve,R=Be-dt,Y=Qe+(ae-dt),se=re*Le/z*He,le=ye*Le/z*He;q.projectionMatrix.makePerspective(R,Y,se,le,He,z),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function k(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ee=q.near,ce=q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),w.near=b.near=E.near=ee,w.far=b.far=E.far=ce,(C!==w.near||D!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,D=w.far),E.layers.mask=q.layers.mask|2,b.layers.mask=q.layers.mask|4,w.layers.mask=E.layers.mask|b.layers.mask;const ae=q.parent,_e=w.cameras;k(w,ae);for(let Oe=0;Oe<_e.length;Oe++)k(_e[Oe],ae);_e.length===2?N(w,E,b):w.projectionMatrix.copy(E.projectionMatrix),B(q,w,ae)};function B(q,ee,ce){ce===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ha*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let $=null;function ne(q,ee){if(h=ee.getViewerPose(c||o),_=ee,h!==null){const ce=h.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let ae=!1;ce.length!==w.cameras.length&&(w.cameras.length=0,ae=!0);for(let Oe=0;Oe<ce.length;Oe++){const Pe=ce[Oe];let Le=null;if(m!==null)Le=m.getViewport(Pe);else{const ye=f.getViewSubImage(d,Pe);Le=ye.viewport,Oe===0&&(e.setRenderTargetTextures(g,ye.colorTexture,d.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(g))}let re=T[Oe];re===void 0&&(re=new Nn,re.layers.enable(Oe),re.viewport=new Rt,T[Oe]=re),re.matrix.fromArray(Pe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Pe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Le.x,Le.y,Le.width,Le.height),Oe===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ae===!0&&w.cameras.push(re)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const Oe=f.getDepthInformation(ce[0]);Oe&&Oe.isValid&&Oe.texture&&v.init(e,Oe,r.renderState)}}for(let ce=0;ce<x.length;ce++){const ae=y[ce],_e=x[ce];ae!==null&&_e!==void 0&&_e.update(ae,ee,c||o)}$&&$(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),_=null}const xe=new l_;xe.setAnimationLoop(ne),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}}const jr=new bi,hb=new ft;function fb(t,e){function n(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,s_(t)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,g,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),h(p,u)):u.isMeshStandardMaterial?(s(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(s(p,u),_(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),v(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,g,x):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,n(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,n(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===vn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,n(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===vn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,n(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,n(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const g=e.get(u),x=g.envMap,y=g.envMapRotation;x&&(p.envMap.value=x,jr.copy(y),jr.x*=-1,jr.y*=-1,jr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),p.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(jr)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,n(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,g,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*g,p.scale.value=x*.5,u.map&&(p.map.value=u.map,n(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,n(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,n(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,g){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){const g=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function db(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,x){const y=x.program;i.uniformBlockBinding(g,y)}function c(g,x){let y=r[g.id];y===void 0&&(_(g),y=h(g),r[g.id]=y,g.addEventListener("dispose",p));const M=x.program;i.updateUBOMapping(g,M);const S=e.render.frame;s[g.id]!==S&&(d(g),s[g.id]=S)}function h(g){const x=f();g.__bindingPointIndex=x;const y=t.createBuffer(),M=g.__size,S=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,S),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,y),y}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const x=r[g.id],y=g.uniforms,M=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const b=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,w=b.length;T<w;T++){const C=b[T];if(m(C,S,T,M)===!0){const D=C.__offset,A=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let F=0;F<A.length;F++){const U=A[F],W=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,t.bufferSubData(t.UNIFORM_BUFFER,D+I,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(g,x,y,M){const S=g.value,E=x+"_"+y;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{const b=M[E];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return M[E]=S,!0}else if(b.equals(S)===!1)return b.copy(S),!0}return!1}function _(g){const x=g.uniforms;let y=0;const M=16;for(let E=0,b=x.length;E<b;E++){const T=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,C=T.length;w<C;w++){const D=T[w],A=Array.isArray(D.value)?D.value:[D.value];for(let I=0,F=A.length;I<F;I++){const U=A[I],W=v(U),N=y%M,k=N%W.boundary,B=N+k;y+=k,B!==0&&M-B<W.storage&&(y+=M-B),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=W.storage}}}const S=y%M;return S>0&&(y+=M-S),g.__size=y,g.__cache={},this}function v(g){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=48,x.storage=48):g.isMatrix4?(x.boundary=64,x.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),x}function p(g){const x=g.target;x.removeEventListener("dispose",p);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const g in r)t.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class pb{constructor(e={}){const{canvas:n=iS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,u=null;const g=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=Lr,this.toneMappingExposure=1;const y=this;let M=!1,S=0,E=0,b=null,T=-1,w=null;const C=new Rt,D=new Rt;let A=null;const I=new Ee(0);let F=0,U=n.width,W=n.height,N=1,k=null,B=null;const $=new Rt(0,0,U,W),ne=new Rt(0,0,U,W);let xe=!1;const q=new mp;let ee=!1,ce=!1;const ae=new ft,_e=new ft,Oe=new V,Pe=new Rt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function ye(){return b===null?N:1}let H=i;function Ke(L,j){return n.getContext(L,j)}try{const L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${rp}`),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",we,!1),n.addEventListener("webglcontextcreationerror",O,!1),H===null){const j="webgl2";if(H=Ke(j,L),H===null)throw Ke(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Be,Qe,Ve,dt,He,z,R,Y,se,le,ie,De,me,fe,et,ue,be,Ge,We,Ce,Xe,ke,yt,G;function Se(){Be=new _w(H),Be.init(),ke=new rb(H,Be),Qe=new dw(H,Be,e,ke),Ve=new tb(H,Be),Qe.reverseDepthBuffer&&d&&Ve.buffers.depth.setReversed(!0),dt=new Sw(H),He=new BT,z=new ib(H,Be,Ve,He,Qe,ke,dt),R=new mw(y),Y=new xw(y),se=new RS(H),yt=new hw(H,se),le=new yw(H,se,dt,yt),ie=new ww(H,le,se,dt),We=new Ew(H,Qe,z),ue=new pw(He),De=new OT(y,R,Y,Be,Qe,yt,ue),me=new fb(y,He),fe=new VT,et=new YT(Be),Ge=new uw(y,R,Y,Ve,ie,m,l),be=new JT(y,ie,Qe),G=new db(H,dt,Qe,Ve),Ce=new fw(H,Be,dt),Xe=new Mw(H,Be,dt),dt.programs=De.programs,y.capabilities=Qe,y.extensions=Be,y.properties=He,y.renderLists=fe,y.shadowMap=be,y.state=Ve,y.info=dt}Se();const J=new ub(y,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const L=Be.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Be.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(U,W,!1))},this.getSize=function(L){return L.set(U,W)},this.setSize=function(L,j,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,W=j,n.width=Math.floor(L*N),n.height=Math.floor(j*N),K===!0&&(n.style.width=L+"px",n.style.height=j+"px"),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(U*N,W*N).floor()},this.setDrawingBufferSize=function(L,j,K){U=L,W=j,N=K,n.width=Math.floor(L*K),n.height=Math.floor(j*K),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy($)},this.setViewport=function(L,j,K,Z){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,j,K,Z),Ve.viewport(C.copy($).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(ne)},this.setScissor=function(L,j,K,Z){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,j,K,Z),Ve.scissor(D.copy(ne).multiplyScalar(N).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(L){Ve.setScissorTest(xe=L)},this.setOpaqueSort=function(L){k=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(L=!0,j=!0,K=!0){let Z=0;if(L){let X=!1;if(b!==null){const pe=b.texture.format;X=pe===fp||pe===hp||pe===up}if(X){const pe=b.texture.type,Ae=pe===Qi||pe===cs||pe===Ba||pe===So||pe===ap||pe===lp,Ne=Ge.getClearColor(),Ie=Ge.getClearAlpha(),Ye=Ne.r,$e=Ne.g,Ue=Ne.b;Ae?(_[0]=Ye,_[1]=$e,_[2]=Ue,_[3]=Ie,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=Ye,v[1]=$e,v[2]=Ue,v[3]=Ie,H.clearBufferiv(H.COLOR,0,v))}else Z|=H.COLOR_BUFFER_BIT}j&&(Z|=H.DEPTH_BUFFER_BIT),K&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",we,!1),n.removeEventListener("webglcontextcreationerror",O,!1),fe.dispose(),et.dispose(),He.dispose(),R.dispose(),Y.dispose(),ie.dispose(),yt.dispose(),G.dispose(),De.dispose(),J.dispose(),J.removeEventListener("sessionstart",Jt),J.removeEventListener("sessionend",ct),At.stop()};function oe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=dt.autoReset,j=be.enabled,K=be.autoUpdate,Z=be.needsUpdate,X=be.type;Se(),dt.autoReset=L,be.enabled=j,be.autoUpdate=K,be.needsUpdate=Z,be.type=X}function O(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function te(L){const j=L.target;j.removeEventListener("dispose",te),de(j)}function de(L){ge(L),He.remove(L)}function ge(L){const j=He.get(L).programs;j!==void 0&&(j.forEach(function(K){De.releaseProgram(K)}),L.isShaderMaterial&&De.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,K,Z,X,pe){j===null&&(j=Le);const Ae=X.isMesh&&X.matrixWorld.determinant()<0,Ne=_u(L,j,K,Z,X);Ve.setMaterial(Z,Ae);let Ie=K.index,Ye=1;if(Z.wireframe===!0){if(Ie=le.getWireframeAttribute(K),Ie===void 0)return;Ye=2}const $e=K.drawRange,Ue=K.attributes.position;let at=$e.start*Ye,Mt=($e.start+$e.count)*Ye;pe!==null&&(at=Math.max(at,pe.start*Ye),Mt=Math.min(Mt,(pe.start+pe.count)*Ye)),Ie!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Ie.count)):Ue!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,Ue.count));const Et=Mt-at;if(Et<0||Et===1/0)return;yt.setup(X,Z,Ne,K,Ie);let yn,ut=Ce;if(Ie!==null&&(yn=se.get(Ie),ut=Xe,ut.setIndex(yn)),X.isMesh)Z.wireframe===!0?(Ve.setLineWidth(Z.wireframeLinewidth*ye()),ut.setMode(H.LINES)):ut.setMode(H.TRIANGLES);else if(X.isLine){let Fe=Z.linewidth;Fe===void 0&&(Fe=1),Ve.setLineWidth(Fe*ye()),X.isLineSegments?ut.setMode(H.LINES):X.isLineLoop?ut.setMode(H.LINE_LOOP):ut.setMode(H.LINE_STRIP)}else X.isPoints?ut.setMode(H.POINTS):X.isSprite&&ut.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Fe=X._multiDrawStarts,Ai=X._multiDrawCounts,ht=X._multiDrawCount,Zn=Ie?se.get(Ie).bytesPerElement:1,_s=He.get(Z).currentProgram.getUniforms();for(let Rn=0;Rn<ht;Rn++)_s.setValue(H,"_gl_DrawID",Rn),ut.render(Fe[Rn]/Zn,Ai[Rn])}else if(X.isInstancedMesh)ut.renderInstances(at,Et,X.count);else if(K.isInstancedBufferGeometry){const Fe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ai=Math.min(K.instanceCount,Fe);ut.renderInstances(at,Et,Ai)}else ut.render(at,Et)};function Te(L,j,K){L.transparent===!0&&L.side===ai&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,nr(L,j,K),L.side=Ur,L.needsUpdate=!0,nr(L,j,K),L.side=ai):nr(L,j,K)}this.compile=function(L,j,K=null){K===null&&(K=L),u=et.get(K),u.init(j),x.push(u),K.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),L!==K&&L.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();const Z=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pe=X.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){const Ne=pe[Ae];Te(Ne,K,X),Z.add(Ne)}else Te(pe,K,X),Z.add(pe)}),x.pop(),u=null,Z},this.compileAsync=function(L,j,K=null){const Z=this.compile(L,j,K);return new Promise(X=>{function pe(){if(Z.forEach(function(Ae){He.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){X(L);return}setTimeout(pe,10)}Be.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let qe=null;function pt(L){qe&&qe(L)}function Jt(){At.stop()}function ct(){At.start()}const At=new l_;At.setAnimationLoop(pt),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(L){qe=L,J.setAnimationLoop(L),L===null?At.stop():At.start()},J.addEventListener("sessionstart",Jt),J.addEventListener("sessionend",ct),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(j),j=J.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,j,b),u=et.get(L,x.length),u.init(j),x.push(u),_e.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q.setFromProjectionMatrix(_e),ce=this.localClippingEnabled,ee=ue.init(this.clippingPlanes,ce),p=fe.get(L,g.length),p.init(),g.push(p),J.enabled===!0&&J.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&fn(pe,j,-1/0,y.sortObjects)}fn(L,j,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(k,B),re=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,re&&Ge.addToRenderList(p,L),this.info.render.frame++,ee===!0&&ue.beginShadows();const K=u.state.shadowsArray;be.render(K,L,j),ee===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,X=p.transmissive;if(u.setupLights(),j.isArrayCamera){const pe=j.cameras;if(X.length>0)for(let Ae=0,Ne=pe.length;Ae<Ne;Ae++){const Ie=pe[Ae];er(Z,X,L,Ie)}re&&Ge.render(L);for(let Ae=0,Ne=pe.length;Ae<Ne;Ae++){const Ie=pe[Ae];pi(p,L,Ie,Ie.viewport)}}else X.length>0&&er(Z,X,L,j),re&&Ge.render(L),pi(p,L,j);b!==null&&(z.updateMultisampleRenderTarget(b),z.updateRenderTargetMipmap(b)),L.isScene===!0&&L.onAfterRender(y,L,j),yt.resetDefaultState(),T=-1,w=null,x.pop(),x.length>0?(u=x[x.length-1],ee===!0&&ue.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?p=g[g.length-1]:p=null};function fn(L,j,K,Z){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)u.pushLight(L),L.castShadow&&u.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||q.intersectsSprite(L)){Z&&Pe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(_e);const Ae=ie.update(L),Ne=L.material;Ne.visible&&p.push(L,Ae,Ne,K,Pe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||q.intersectsObject(L))){const Ae=ie.update(L),Ne=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Pe.copy(L.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Pe.copy(Ae.boundingSphere.center)),Pe.applyMatrix4(L.matrixWorld).applyMatrix4(_e)),Array.isArray(Ne)){const Ie=Ae.groups;for(let Ye=0,$e=Ie.length;Ye<$e;Ye++){const Ue=Ie[Ye],at=Ne[Ue.materialIndex];at&&at.visible&&p.push(L,Ae,at,K,Pe.z,Ue)}}else Ne.visible&&p.push(L,Ae,Ne,K,Pe.z,null)}}const pe=L.children;for(let Ae=0,Ne=pe.length;Ae<Ne;Ae++)fn(pe[Ae],j,K,Z)}function pi(L,j,K,Z){const X=L.opaque,pe=L.transmissive,Ae=L.transparent;u.setupLightsView(K),ee===!0&&ue.setGlobalState(y.clippingPlanes,K),Z&&Ve.viewport(C.copy(Z)),X.length>0&&tr(X,j,K),pe.length>0&&tr(pe,j,K),Ae.length>0&&tr(Ae,j,K),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function er(L,j,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Z.id]===void 0&&(u.state.transmissionRenderTarget[Z.id]=new Fn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?fi:Qi,minFilter:yr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const pe=u.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||C;pe.setSize(Ae.z,Ae.w);const Ne=y.getRenderTarget();y.setRenderTarget(pe),y.getClearColor(I),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),re&&Ge.render(K);const Ie=y.toneMapping;y.toneMapping=Lr;const Ye=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),u.setupLightsView(Z),ee===!0&&ue.setGlobalState(y.clippingPlanes,Z),tr(L,K,Z),z.updateMultisampleRenderTarget(pe),z.updateRenderTargetMipmap(pe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ue=0,at=j.length;Ue<at;Ue++){const Mt=j[Ue],Et=Mt.object,yn=Mt.geometry,ut=Mt.material,Fe=Mt.group;if(ut.side===ai&&Et.layers.test(Z.layers)){const Ai=ut.side;ut.side=vn,ut.needsUpdate=!0,Qa(Et,K,Z,yn,ut,Fe),ut.side=Ai,ut.needsUpdate=!0,$e=!0}}$e===!0&&(z.updateMultisampleRenderTarget(pe),z.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ne),y.setClearColor(I,F),Ye!==void 0&&(Z.viewport=Ye),y.toneMapping=Ie}function tr(L,j,K){const Z=j.isScene===!0?j.overrideMaterial:null;for(let X=0,pe=L.length;X<pe;X++){const Ae=L[X],Ne=Ae.object,Ie=Ae.geometry,Ye=Z===null?Ae.material:Z,$e=Ae.group;Ne.layers.test(K.layers)&&Qa(Ne,j,K,Ie,Ye,$e)}}function Qa(L,j,K,Z,X,pe){L.onBeforeRender(y,j,K,Z,X,pe),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(y,j,K,Z,L,pe),X.transparent===!0&&X.side===ai&&X.forceSinglePass===!1?(X.side=vn,X.needsUpdate=!0,y.renderBufferDirect(K,j,Z,X,L,pe),X.side=Ur,X.needsUpdate=!0,y.renderBufferDirect(K,j,Z,X,L,pe),X.side=ai):y.renderBufferDirect(K,j,Z,X,L,pe),L.onAfterRender(y,j,K,Z,X,pe)}function nr(L,j,K){j.isScene!==!0&&(j=Le);const Z=He.get(L),X=u.state.lights,pe=u.state.shadowsArray,Ae=X.state.version,Ne=De.getParameters(L,X.state,pe,j,K),Ie=De.getProgramCacheKey(Ne);let Ye=Z.programs;Z.environment=L.isMeshStandardMaterial?j.environment:null,Z.fog=j.fog,Z.envMap=(L.isMeshStandardMaterial?Y:R).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,Ye===void 0&&(L.addEventListener("dispose",te),Ye=new Map,Z.programs=Ye);let $e=Ye.get(Ie);if($e!==void 0){if(Z.currentProgram===$e&&Z.lightsStateVersion===Ae)return Fo(L,Ne),$e}else Ne.uniforms=De.getUniforms(L),L.onBeforeCompile(Ne,y),$e=De.acquireProgram(Ne,Ie),Ye.set(Ie,$e),Z.uniforms=Ne.uniforms;const Ue=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),Fo(L,Ne),Z.needsLights=ir(L),Z.lightsStateVersion=Ae,Z.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=$e,Z.uniformsList=null,$e}function zo(L){if(L.uniformsList===null){const j=L.currentProgram.getUniforms();L.uniformsList=hc.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function Fo(L,j){const K=He.get(L);K.outputColorSpace=j.outputColorSpace,K.batching=j.batching,K.batchingColor=j.batchingColor,K.instancing=j.instancing,K.instancingColor=j.instancingColor,K.instancingMorph=j.instancingMorph,K.skinning=j.skinning,K.morphTargets=j.morphTargets,K.morphNormals=j.morphNormals,K.morphColors=j.morphColors,K.morphTargetsCount=j.morphTargetsCount,K.numClippingPlanes=j.numClippingPlanes,K.numIntersection=j.numClipIntersection,K.vertexAlphas=j.vertexAlphas,K.vertexTangents=j.vertexTangents,K.toneMapping=j.toneMapping}function _u(L,j,K,Z,X){j.isScene!==!0&&(j=Le),z.resetTextureUnits();const pe=j.fog,Ae=Z.isMeshStandardMaterial?j.environment:null,Ne=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Po,Ie=(Z.isMeshStandardMaterial?Y:R).get(Z.envMap||Ae),Ye=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$e=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ue=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Mt=!!K.morphAttributes.color;let Et=Lr;Z.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Et=y.toneMapping);const yn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=yn!==void 0?yn.length:0,Fe=He.get(Z),Ai=u.state.lights;if(ee===!0&&(ce===!0||L!==w)){const Hn=L===w&&Z.id===T;ue.setState(Z,L,Hn)}let ht=!1;Z.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Ai.state.version||Fe.outputColorSpace!==Ne||X.isBatchedMesh&&Fe.batching===!1||!X.isBatchedMesh&&Fe.batching===!0||X.isBatchedMesh&&Fe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Fe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Fe.instancing===!1||!X.isInstancedMesh&&Fe.instancing===!0||X.isSkinnedMesh&&Fe.skinning===!1||!X.isSkinnedMesh&&Fe.skinning===!0||X.isInstancedMesh&&Fe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Fe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Fe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Fe.instancingMorph===!1&&X.morphTexture!==null||Fe.envMap!==Ie||Z.fog===!0&&Fe.fog!==pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ue.numPlanes||Fe.numIntersection!==ue.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==$e||Fe.morphTargets!==Ue||Fe.morphNormals!==at||Fe.morphColors!==Mt||Fe.toneMapping!==Et||Fe.morphTargetsCount!==ut)&&(ht=!0):(ht=!0,Fe.__version=Z.version);let Zn=Fe.currentProgram;ht===!0&&(Zn=nr(Z,j,X));let _s=!1,Rn=!1,ko=!1;const wt=Zn.getUniforms(),mi=Fe.uniforms;if(Ve.useProgram(Zn.program)&&(_s=!0,Rn=!0,ko=!0),Z.id!==T&&(T=Z.id,Rn=!0),_s||w!==L){Ve.buffers.depth.getReversed()?(ae.copy(L.projectionMatrix),sS(ae),oS(ae),wt.setValue(H,"projectionMatrix",ae)):wt.setValue(H,"projectionMatrix",L.projectionMatrix),wt.setValue(H,"viewMatrix",L.matrixWorldInverse);const rr=wt.map.cameraPosition;rr!==void 0&&rr.setValue(H,Oe.setFromMatrixPosition(L.matrixWorld)),Qe.logarithmicDepthBuffer&&wt.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&wt.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,Rn=!0,ko=!0)}if(X.isSkinnedMesh){wt.setOptional(H,X,"bindMatrix"),wt.setOptional(H,X,"bindMatrixInverse");const Hn=X.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),wt.setValue(H,"boneTexture",Hn.boneTexture,z))}X.isBatchedMesh&&(wt.setOptional(H,X,"batchingTexture"),wt.setValue(H,"batchingTexture",X._matricesTexture,z),wt.setOptional(H,X,"batchingIdTexture"),wt.setValue(H,"batchingIdTexture",X._indirectTexture,z),wt.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&wt.setValue(H,"batchingColorTexture",X._colorsTexture,z));const Oo=K.morphAttributes;if((Oo.position!==void 0||Oo.normal!==void 0||Oo.color!==void 0)&&We.update(X,K,Zn),(Rn||Fe.receiveShadow!==X.receiveShadow)&&(Fe.receiveShadow=X.receiveShadow,wt.setValue(H,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(mi.envMap.value=Ie,mi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&j.environment!==null&&(mi.envMapIntensity.value=j.environmentIntensity),Rn&&(wt.setValue(H,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&Ja(mi,ko),pe&&Z.fog===!0&&me.refreshFogUniforms(mi,pe),me.refreshMaterialUniforms(mi,Z,N,W,u.state.transmissionRenderTarget[L.id]),hc.upload(H,zo(Fe),mi,z)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(hc.upload(H,zo(Fe),mi,z),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&wt.setValue(H,"center",X.center),wt.setValue(H,"modelViewMatrix",X.modelViewMatrix),wt.setValue(H,"normalMatrix",X.normalMatrix),wt.setValue(H,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Hn=Z.uniformsGroups;for(let rr=0,sr=Hn.length;rr<sr;rr++){const Pp=Hn[rr];G.update(Pp,Zn),G.bind(Pp,Zn)}}return Zn}function Ja(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function ir(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(L,j,K){He.get(L.texture).__webglTexture=j,He.get(L.depthTexture).__webglTexture=K;const Z=He.get(L);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,j){const K=He.get(L);K.__webglFramebuffer=j,K.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,K=0){b=L,S=j,E=K;let Z=!0,X=null,pe=!1,Ae=!1;if(L){const Ie=He.get(L);if(Ie.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(H.FRAMEBUFFER,null),Z=!1;else if(Ie.__webglFramebuffer===void 0)z.setupRenderTarget(L);else if(Ie.__hasExternalTextures)z.rebindTextures(L,He.get(L.texture).__webglTexture,He.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ue=L.depthTexture;if(Ie.__boundDepthTexture!==Ue){if(Ue!==null&&He.has(Ue)&&(L.width!==Ue.image.width||L.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(L)}}const Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ae=!0);const $e=He.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($e[j])?X=$e[j][K]:X=$e[j],pe=!0):L.samples>0&&z.useMultisampledRTT(L)===!1?X=He.get(L).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[K]:X=$e,C.copy(L.viewport),D.copy(L.scissor),A=L.scissorTest}else C.copy($).multiplyScalar(N).floor(),D.copy(ne).multiplyScalar(N).floor(),A=xe;if(Ve.bindFramebuffer(H.FRAMEBUFFER,X)&&Z&&Ve.drawBuffers(L,X),Ve.viewport(C),Ve.scissor(D),Ve.setScissorTest(A),pe){const Ie=He.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ie.__webglTexture,K)}else if(Ae){const Ie=He.get(L.texture),Ye=j||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.__webglTexture,K||0,Ye)}T=-1},this.readRenderTargetPixels=function(L,j,K,Z,X,pe,Ae){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=He.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Ne){Ve.bindFramebuffer(H.FRAMEBUFFER,Ne);try{const Ie=L.texture,Ye=Ie.format,$e=Ie.type;if(!Qe.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-Z&&K>=0&&K<=L.height-X&&H.readPixels(j,K,Z,X,ke.convert(Ye),ke.convert($e),pe)}finally{const Ie=b!==null?He.get(b).__webglFramebuffer:null;Ve.bindFramebuffer(H.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(L,j,K,Z,X,pe,Ae){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=He.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Ne){const Ie=L.texture,Ye=Ie.format,$e=Ie.type;if(!Qe.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=L.width-Z&&K>=0&&K<=L.height-X){Ve.bindFramebuffer(H.FRAMEBUFFER,Ne);const Ue=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ue),H.bufferData(H.PIXEL_PACK_BUFFER,pe.byteLength,H.STREAM_READ),H.readPixels(j,K,Z,X,ke.convert(Ye),ke.convert($e),0);const at=b!==null?He.get(b).__webglFramebuffer:null;Ve.bindFramebuffer(H.FRAMEBUFFER,at);const Mt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await rS(H,Mt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ue),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,pe),H.deleteBuffer(Ue),H.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,j=null,K=0){L.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1]);const Z=Math.pow(2,-K),X=Math.floor(L.image.width*Z),pe=Math.floor(L.image.height*Z),Ae=j!==null?j.x:0,Ne=j!==null?j.y:0;z.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Ae,Ne,X,pe),Ve.unbindTexture()},this.copyTextureToTexture=function(L,j,K=null,Z=null,X=0){L.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1],j=arguments[2],X=arguments[3]||0,K=null);let pe,Ae,Ne,Ie,Ye,$e,Ue,at,Mt;const Et=L.isCompressedTexture?L.mipmaps[X]:L.image;K!==null?(pe=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Ne=K.isBox3?K.max.z-K.min.z:1,Ie=K.min.x,Ye=K.min.y,$e=K.isBox3?K.min.z:0):(pe=Et.width,Ae=Et.height,Ne=Et.depth||1,Ie=0,Ye=0,$e=0),Z!==null?(Ue=Z.x,at=Z.y,Mt=Z.z):(Ue=0,at=0,Mt=0);const yn=ke.convert(j.format),ut=ke.convert(j.type);let Fe;j.isData3DTexture?(z.setTexture3D(j,0),Fe=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(z.setTexture2DArray(j,0),Fe=H.TEXTURE_2D_ARRAY):(z.setTexture2D(j,0),Fe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);const Ai=H.getParameter(H.UNPACK_ROW_LENGTH),ht=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Zn=H.getParameter(H.UNPACK_SKIP_PIXELS),_s=H.getParameter(H.UNPACK_SKIP_ROWS),Rn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Et.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ie),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),H.pixelStorei(H.UNPACK_SKIP_IMAGES,$e);const ko=L.isDataArrayTexture||L.isData3DTexture,wt=j.isDataArrayTexture||j.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const mi=He.get(L),Oo=He.get(j),Hn=He.get(mi.__renderTarget),rr=He.get(Oo.__renderTarget);Ve.bindFramebuffer(H.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let sr=0;sr<Ne;sr++)ko&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(L).__webglTexture,X,$e+sr),L.isDepthTexture?(wt&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(j).__webglTexture,X,Mt+sr),H.blitFramebuffer(Ie,Ye,pe,Ae,Ue,at,pe,Ae,H.DEPTH_BUFFER_BIT,H.NEAREST)):wt?H.copyTexSubImage3D(Fe,X,Ue,at,Mt+sr,Ie,Ye,pe,Ae):H.copyTexSubImage2D(Fe,X,Ue,at,Mt+sr,Ie,Ye,pe,Ae);Ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else wt?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Fe,X,Ue,at,Mt,pe,Ae,Ne,yn,ut,Et.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,X,Ue,at,Mt,pe,Ae,Ne,yn,Et.data):H.texSubImage3D(Fe,X,Ue,at,Mt,pe,Ae,Ne,yn,ut,Et):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,Ue,at,pe,Ae,yn,ut,Et.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,Ue,at,Et.width,Et.height,yn,Et.data):H.texSubImage2D(H.TEXTURE_2D,X,Ue,at,pe,Ae,yn,ut,Et);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ai),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,_s),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Rn),X===0&&j.generateMipmaps&&H.generateMipmap(Fe),Ve.unbindTexture()},this.copyTextureToTexture3D=function(L,j,K=null,Z=null,X=0){return L.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,L=arguments[2],j=arguments[3],X=arguments[4]||0),oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,j,K,Z,X)},this.initRenderTarget=function(L){He.get(L).__webglFramebuffer===void 0&&z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?z.setTextureCube(L,0):L.isData3DTexture?z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?z.setTexture2DArray(L,0):z.setTexture2D(L,0),Ve.unbindTexture()},this.resetState=function(){S=0,E=0,b=null,Ve.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),n.unpackColorSpace=st._getUnpackColorSpace()}}class xp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=n}clone(){return new xp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class k0 extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class mb extends un{constructor(e=null,n=1,i=1,r,s,o,a,l,c=zn,h=zn,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O0 extends Pt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new ft,B0=new ft,kl=[],H0=new gs,gb=new ft,Qo=new jt,Jo=new Or;class hs extends jt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new O0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gb)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new gs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),H0.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(H0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),Jo.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Jo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Us),B0.multiplyMatrices(i,Us),Qo.matrixWorld=B0,Qo.raycast(e,kl);for(let o=0,a=kl.length;o<a;o++){const l=kl[o];l.instanceId=s,l.object=this,n.push(l)}kl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new O0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mb(new Float32Array(r*this.count),r,this.count,cp,Mi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class p_ extends vs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bc=new V,Hc=new V,V0=new ft,ea=new pu,Ol=new Or,yh=new V,G0=new V;class vb extends Lt{constructor(e=new Ht,n=new p_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Bc.fromBufferAttribute(n,r-1),Hc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Bc.distanceTo(Hc);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;V0.copy(r).invert(),ea.copy(e.ray).applyMatrix4(V0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=m,p=_-1;v<p;v+=c){const u=h.getX(v),g=h.getX(v+1),x=Bl(this,e,ea,l,u,g);x&&n.push(x)}if(this.isLineLoop){const v=h.getX(_-1),p=h.getX(m),u=Bl(this,e,ea,l,v,p);u&&n.push(u)}}else{const m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let v=m,p=_-1;v<p;v+=c){const u=Bl(this,e,ea,l,v,v+1);u&&n.push(u)}if(this.isLineLoop){const v=Bl(this,e,ea,l,_-1,m);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Bl(t,e,n,i,r,s){const o=t.geometry.attributes.position;if(Bc.fromBufferAttribute(o,r),Hc.fromBufferAttribute(o,s),n.distanceSqToSegment(Bc,Hc,yh,G0)>i)return;yh.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(yh);if(!(l<e.near||l>e.far))return{distance:l,point:G0.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const W0=new V,j0=new V;class xb extends vb{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)W0.fromBufferAttribute(n,r),j0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+W0.distanceTo(j0);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _b extends vs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const X0=new ft,od=new pu,Hl=new Or,Vl=new V;class m_ extends Lt{constructor(e=new Ht,n=new _b){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;X0.copy(r).invert(),od.copy(e.ray).applyMatrix4(X0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=d,v=m;_<v;_++){const p=c.getX(_);Vl.fromBufferAttribute(f,p),q0(Vl,p,l,r,e,n,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,v=m;_<v;_++)Vl.fromBufferAttribute(f,_),q0(Vl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function q0(t,e,n,i,r,s,o){const a=od.distanceSqToPoint(t);if(a<n){const l=new V;od.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class yb extends un{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _p extends Ht{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],d=[],m=[];let _=0;const v=[],p=i/2;let u=0;g(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(m,2));function g(){const y=new V,M=new V;let S=0;const E=(n-e)/i;for(let b=0;b<=s;b++){const T=[],w=b/s,C=w*(n-e)+e;for(let D=0;D<=r;D++){const A=D/r,I=A*l+a,F=Math.sin(I),U=Math.cos(I);M.x=C*F,M.y=-w*i+p,M.z=C*U,f.push(M.x,M.y,M.z),y.set(F,E,U).normalize(),d.push(y.x,y.y,y.z),m.push(A,1-w),T.push(_++)}v.push(T)}for(let b=0;b<r;b++)for(let T=0;T<s;T++){const w=v[T][b],C=v[T+1][b],D=v[T+1][b+1],A=v[T][b+1];(e>0||T!==0)&&(h.push(w,C,A),S+=3),(n>0||T!==s-1)&&(h.push(C,D,A),S+=3)}c.addGroup(u,S,0),u+=S}function x(y){const M=_,S=new ze,E=new V;let b=0;const T=y===!0?e:n,w=y===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,p*w,0),d.push(0,w,0),m.push(.5,.5),_++;const C=_;for(let D=0;D<=r;D++){const I=D/r*l+a,F=Math.cos(I),U=Math.sin(I);E.x=T*U,E.y=p*w,E.z=T*F,f.push(E.x,E.y,E.z),d.push(0,w,0),S.x=F*.5+.5,S.y=U*.5*w+.5,m.push(S.x,S.y),_++}for(let D=0;D<r;D++){const A=M+D,I=C+D;y===!0?h.push(I,I+1,A):h.push(I+1,I,A),b+=3}c.addGroup(u,b,y===!0?1:2),u+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _p(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yp extends Ht{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new V,y=new V,M=new V;for(let S=0;S<n.length;S+=3)m(n[S+0],x),m(n[S+1],y),m(n[S+2],M),l(x,y,M,g)}function l(g,x,y,M){const S=M+1,E=[];for(let b=0;b<=S;b++){E[b]=[];const T=g.clone().lerp(y,b/S),w=x.clone().lerp(y,b/S),C=S-b;for(let D=0;D<=C;D++)D===0&&b===S?E[b][D]=T:E[b][D]=T.clone().lerp(w,D/C)}for(let b=0;b<S;b++)for(let T=0;T<2*(S-b)-1;T++){const w=Math.floor(T/2);T%2===0?(d(E[b][w+1]),d(E[b+1][w]),d(E[b][w])):(d(E[b][w+1]),d(E[b+1][w+1]),d(E[b+1][w]))}}function c(g){const x=new V;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(g),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const g=new V;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const y=p(g)/2/Math.PI+.5,M=u(g)/Math.PI+.5;o.push(y,1-M)}_(),f()}function f(){for(let g=0;g<o.length;g+=6){const x=o[g+0],y=o[g+2],M=o[g+4],S=Math.max(x,y,M),E=Math.min(x,y,M);S>.9&&E<.1&&(x<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),M<.2&&(o[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function m(g,x){const y=g*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function _(){const g=new V,x=new V,y=new V,M=new V,S=new ze,E=new ze,b=new ze;for(let T=0,w=0;T<s.length;T+=9,w+=6){g.set(s[T+0],s[T+1],s[T+2]),x.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),M.copy(g).add(x).add(y).divideScalar(3);const C=p(M);v(S,w+0,g,C),v(E,w+2,x,C),v(b,w+4,y,C)}}function v(g,x,y,M){M<0&&g.x===1&&(o[x]=g.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yp(e.vertices,e.indices,e.radius,e.details)}}class Mp extends yp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Mp(e.radius,e.detail)}}class gu extends Ht{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new V,d=new V,m=[],_=[],v=[],p=[];for(let u=0;u<=i;u++){const g=[],x=u/i;let y=0;u===0&&o===0?y=.5/n:u===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){const S=M/n;f.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(S+y,1-x),g.push(c++)}h.push(g)}for(let u=0;u<i;u++)for(let g=0;g<n;g++){const x=h[u][g+1],y=h[u][g],M=h[u+1][g],S=h[u+1][g+1];(u!==0||o>0)&&m.push(x,y,S),(u!==i-1||l<Math.PI)&&m.push(y,M,S)}this.setIndex(m),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mb extends Bt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Io extends vs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$x,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class g_ extends Lt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class Sb extends g_{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Mh=new ft,Y0=new V,K0=new V;class Eb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mp,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Y0.setFromMatrixPosition(e.matrixWorld),n.position.copy(Y0),K0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(K0),n.updateMatrixWorld(),Mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wb extends Eb{constructor(){super(new gp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tb extends g_{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new wb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=$0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function $0(){return performance.now()}class ad{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(cn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ab extends ms{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rp);const Z0={type:"change"},Sp={type:"start"},v_={type:"end"},Gl=new pu,Q0=new Fi,Cb=Math.cos(70*lo.DEG2RAD),Vt=new V,Mn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sh=1e-6;class Rb extends Ab{constructor(e,n=null){super(e,n),this.state=_t.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:so.ROTATE,MIDDLE:so.DOLLY,RIGHT:so.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new us,this._lastTargetPosition=new V,this._quat=new us().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ad,this._sphericalDelta=new ad,this._scale=1,this._panOffset=new V,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new V,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lb.bind(this),this._onPointerDown=Pb.bind(this),this._onPointerUp=Db.bind(this),this._onContextMenu=Ob.bind(this),this._onMouseWheel=Ub.bind(this),this._onKeyDown=zb.bind(this),this._onTouchStart=Fb.bind(this),this._onTouchMove=kb.bind(this),this._onMouseDown=Nb.bind(this),this._onMouseMove=Ib.bind(this),this._interceptControlDown=Bb.bind(this),this._interceptControlUp=Hb.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Z0),this.update(),this.state=_t.NONE}update(e=null){const n=this.object.position;Vt.copy(n).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),r<-Math.PI?r+=Mn:r>Math.PI&&(r-=Mn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Vt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<Cb?this.object.lookAt(this.target):(Q0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(Q0,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sh||this._lastTargetPosition.distanceToSquared(this.target)>Sh?(this.dispatchEvent(Z0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Vt.setFromMatrixColumn(n,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,n){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(n,1):(Vt.setFromMatrixColumn(n,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Vt.copy(r).sub(this.target);let s=Vt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+n.x)*.5,a=(e.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ze,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Pb(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function Lb(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function Db(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(v_),this.state=_t.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Nb(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=_t.DOLLY;break;case so.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=_t.ROTATE}break;case so.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Sp)}function Ib(t){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Ub(t){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(t.preventDefault(),this.dispatchEvent(Sp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(v_))}function zb(t){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(t)}function Fb(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case $s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=_t.TOUCH_ROTATE;break;case $s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case $s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=_t.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Sp)}function kb(t){switch(this._trackPointer(t),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=_t.NONE}}function Ob(t){this.enabled!==!1&&t.preventDefault()}function Bb(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hb(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const x_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vb=new gp(-1,1,1,-1,0,1);class Gb extends Ht{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const Wb=new Gb;class Ep{constructor(e){this._mesh=new jt(Wb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class jb extends Uo{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=To.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ep(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class J0 extends Uo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Xb extends Uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class qb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ze);this._width=i.width,this._height=i.height,n=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jb(x_),this.copyPass.material.blending=Wi,this.clock=new bb}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}J0!==void 0&&(o instanceof J0?i=!0:o instanceof Xb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Yb extends Uo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Kb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bo extends Uo{constructor(e,n,i,r){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Fn(s,o,{type:fi});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new Fn(s,o,{type:fi});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),o=Math.round(o/2)}const a=Kb;this.highPassUniforms=To.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ze(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=x_;this.copyUniforms=To.clone(h.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fc,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ee,this.oldClearAlpha=1,this.basic=new pp,this.fsQuad=new Ep(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ze(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}bo.BlurDirectionX=new ze(1,0);bo.BlurDirectionY=new ze(0,1);const $b={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Zb extends Uo{constructor(){super();const e=$b;this.uniforms=To.clone(e.uniforms),this.material=new Mb({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ep(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ux?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zx?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fx?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kx?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ox&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Xn={seed:1937,terrain:"peninsula",relief:230,terraces:.6,roughness:.45,riverWidth:1,citySize:.62,density:.72,blockSize:90,streetPattern:"contour",districtPreset:"yuzhong",commercial:22,residential:60,stilt:18,avgHeight:76,heightVariance:.55,landmarkChance:.1,interchangeLevels:5,interchangeCount:2,monorailLines:2,throughBuilding:!0,bridges:4,skybridges:.45,traffic:.6,hongyadong:!0,raffles:!0,cableCar:!0,jiefangbei:!0,lift:!0,escalator:!0,boats:!0,labels:!0,style:"bluehour",neon:.7,fog:.4,greenery:.55,timeOfDay:18.75,exposure:1,ambient:.85,sunPower:1},eg=["neon","fog","timeOfDay","exposure","ambient","sunPower","labels"],Qb=["traffic","greenery","boats"],Jb=["seed","terrain","relief","terraces","roughness","riverWidth"],uo={bluehour:{id:"bluehour",name:"山城夜雾",desc:"蓝调时刻，暖黄窗光与江雾",defaults:{timeOfDay:18.75,neon:.7,fog:.4},sky:{day:["#6f8fb8","#c9d3dc"],dusk:["#2a3d6e","#e89a6a"],night:["#071936","#36538c"]},sunDay:"#fff1dc",sunDusk:"#ff9c5a",moon:"#8fa6d8",res:["#d9d2c5","#cfc6b8","#e3dccf","#c9c3bd","#d8c8b8","#b9b2aa","#e6d6c6","#c7ccd1","#d6b9a6"],cbd:["#6d8499","#5b7288","#8aa0b3","#47607a","#9aa9b5"],old:["#b8ad9c","#a89d8d","#c4b6a1","#9c948a"],wood:["#6b4a33","#5a3d2a","#7a5538"],roofTile:"#3b3f45",podium:"#6e6a66",winWarm:"#ffc27a",winCool:"#d6e4ff",neonA:"#5fcfff",neonB:"#9987ff",neonC:"#ff9074",edge:"#54d8ff",terrain:{rock:"#7a6a5a",moss:"#556046",green:"#3f5234",green2:"#56693f",urban:"#5d5b58",sand:"#9a8a6c"},water:{yangtze:"#807052",jialing:"#31647e"},arch:"#c8452e",cable:"#e8eef5",bloom:1,lit:.46},cyber8d:{id:"cyber8d",name:"赛博 8D",desc:"洋红与青色霓虹，全城灯光秀",defaults:{timeOfDay:21.5,neon:1,fog:.5},sky:{day:["#5c5a8a","#c7a9c9"],dusk:["#2a0d3d","#d94f8a"],night:["#12051f","#57205f"]},sunDay:"#ffe0f0",sunDusk:"#ff6aa8",moon:"#a07aff",res:["#6d6a78","#5e5b6b","#7b7485","#4f4d5c","#857a8c","#62667a"],cbd:["#2d3450","#3a2f55","#1f2a44","#46406a"],old:["#5d5566","#6a5f70","#534c5e"],wood:["#3d2c3a","#4a3040","#35283a"],roofTile:"#262233",podium:"#3a3545",winWarm:"#ff7ad9",winCool:"#6ef3ff",neonA:"#ff2bd6",neonB:"#23f0ff",neonC:"#b26bff",edge:"#ff3cc8",terrain:{rock:"#4a4052",moss:"#3a3d4d",green:"#2c3a3a",green2:"#384640",urban:"#3a3844",sand:"#5e5566"},water:{yangtze:"#3a2d4a",jialing:"#1c3a4c"},arch:"#ff2bd6",cable:"#23f0ff",bloom:1.25,lit:.42},mistday:{id:"mistday",name:"雾都晨光",desc:"白日薄雾，层层叠叠的山城轮廓",defaults:{timeOfDay:9.8,neon:.15,fog:.55},sky:{day:["#8ea6bf","#e2e5e3"],dusk:["#8095b5","#f0b98a"],night:["#1a2233","#4a5568"]},sunDay:"#fff6e8",sunDusk:"#ffb070",moon:"#9fb2d8",res:["#ece6dc","#e2dccf","#f1ebe0","#dcd6cf","#e8dcd0","#d4d9dd","#f0e2d6","#e3cbbd"],cbd:["#9fb4c4","#8ea6b8","#b5c5d0","#7f98ad"],old:["#cfc5b5","#bfb5a5","#d6ccbb"],wood:["#7d5c43","#6d4e38","#846046"],roofTile:"#4a4e55",podium:"#8a8580",winWarm:"#ffc27a",winCool:"#d6e4ff",neonA:"#ff6b6b",neonB:"#4ecdc4",neonC:"#ffd166",edge:"#8fd3ff",terrain:{rock:"#8c7c6a",moss:"#6b7556",green:"#55694a",green2:"#6f8158",urban:"#77736e",sand:"#b3a283"},water:{yangtze:"#9a8660",jialing:"#6a8a7b"},arch:"#d0523a",cable:"#f4f6f8",bloom:.6,lit:.4},goldnight:{id:"goldnight",name:"洪崖金夜",desc:"吊脚楼金色灯火倒映两江",defaults:{timeOfDay:19.4,neon:.75,fog:.38},sky:{day:["#7a95b5","#d8cfc0"],dusk:["#1f2850","#f08a4b"],night:["#0a0f22","#3b2f45"]},sunDay:"#fff0d6",sunDusk:"#ff8a40",moon:"#b0a0c8",res:["#d6c8b0","#cbbba2","#e0d2ba","#c2b59f","#d9c6a8"],cbd:["#7a6f60","#8a7d68","#5f5a55","#a08c6c"],old:["#b5a288","#a38f76","#c0ab8e"],wood:["#6e4526","#5d3a20","#7f5130"],roofTile:"#2f3035",podium:"#6a5e52",winWarm:"#ffb347",winCool:"#ffe2a8",neonA:"#ffcc4d",neonB:"#ff6a3d",neonC:"#ffe6a0",edge:"#ffc85a",terrain:{rock:"#6e5e4c",moss:"#4f5840",green:"#3a4a2f",green2:"#4d5d38",urban:"#57524b",sand:"#8f7e60"},water:{yangtze:"#6e5a3a",jialing:"#3f5a4c"},arch:"#e0662e",cable:"#ffe0a0",bloom:1.1,lit:.55},oldtown:{id:"oldtown",name:"老山城",desc:"黄昏旧照，砖瓦吊脚与老街",defaults:{timeOfDay:17.6,neon:.35,fog:.5},sky:{day:["#8fa0b0","#e0cdb0"],dusk:["#5e6f92","#f2a86b"],night:["#141a2c","#4a3f4a"]},sunDay:"#fff0d8",sunDusk:"#ff9a50",moon:"#a8a4c0",res:["#c9b8a0","#bba98f","#d4c3a8","#b09d86","#c7b39b"],cbd:["#8b8a86","#7a7c80","#9c9890"],old:["#a8927a","#9a856e","#b39d84","#8d7a66"],wood:["#5e3f28","#6d4a30","#4f3522"],roofTile:"#33312f",podium:"#766a5e",winWarm:"#ffb866",winCool:"#f3e0c0",neonA:"#ff5a3c",neonB:"#ffd166",neonC:"#7ad1ff",edge:"#ff9f4a",terrain:{rock:"#7d6750",moss:"#5c5f42",green:"#48563a",green2:"#5e6b45",urban:"#665d52",sand:"#a08c6a"},water:{yangtze:"#8c7348",jialing:"#58705a"},arch:"#b8442c",cable:"#efe4d0",bloom:.85,lit:.45}},eA=["bluehour","cyber8d","goldnight","mistday","oldtown"],Vc=[{id:"custom",name:"自定义",patch:{}},{id:"yuzhong",name:"渝中半岛",patch:{commercial:22,residential:60,stilt:18,avgHeight:76,heightVariance:.55,landmarkChance:.1,streetPattern:"contour",density:.72,terraces:.6}},{id:"jiefangbei",name:"解放碑 CBD",patch:{commercial:62,residential:30,stilt:8,avgHeight:86,heightVariance:.62,landmarkChance:.2,streetPattern:"radial",density:.74}},{id:"oldstreet",name:"山城老街",patch:{commercial:8,residential:34,stilt:58,avgHeight:36,heightVariance:.4,landmarkChance:.04,streetPattern:"contour",density:.82,terraces:.9}},{id:"jiangbeizui",name:"江北嘴新城",patch:{commercial:46,residential:50,stilt:4,avgHeight:92,heightVariance:.45,landmarkChance:.16,streetPattern:"grid",density:.56,terraces:.35}},{id:"magic8d",name:"8D 魔幻",patch:{commercial:30,residential:52,stilt:18,avgHeight:78,heightVariance:.75,landmarkChance:.16,streetPattern:"contour",density:.78,terraces:.85,relief:300,interchangeLevels:6,interchangeCount:3,monorailLines:3,skybridges:.85,bridges:6,throughBuilding:!0}}],tA=[{id:"peninsula",name:"两江半岛 · 渝中"},{id:"gorge",name:"嘉陵峡谷"},{id:"mountains",name:"南山群峰"},{id:"meander",name:"江湾半岛"}],nA=[{id:"contour",name:"盘山环线"},{id:"radial",name:"放射"},{id:"organic",name:"自由生长"},{id:"grid",name:"网格"}],iA={seed:[1,99999],relief:[60,340],terraces:[0,1],roughness:[0,1],riverWidth:[.6,1.6],citySize:[.2,1],density:[.1,1],blockSize:[50,150],commercial:[0,100],residential:[0,100],stilt:[0,100],avgHeight:[20,130],heightVariance:[0,1],landmarkChance:[0,.4],interchangeLevels:[2,6],interchangeCount:[0,3],monorailLines:[0,3],bridges:[0,8],skybridges:[0,1],traffic:[0,1],neon:[0,1],fog:[0,1],greenery:[0,1],timeOfDay:[5,29],exposure:[.4,2],ambient:[0,2],sunPower:[0,2]},rA={terrain:["peninsula","gorge","mountains","meander"],streetPattern:["contour","radial","organic","grid"],style:["bluehour","cyber8d","mistday","goldnight","oldtown"],districtPreset:["custom","yuzhong","jiefangbei","oldstreet","jiangbeizui","magic8d"]},tg=new Set(["seed","relief","blockSize","commercial","residential","stilt","avgHeight","interchangeLevels","interchangeCount","monorailLines","bridges"]);function __(t){const e=new URLSearchParams;return Object.keys(Xn).forEach(n=>{const i=t[n],r=Xn[n];i!==r&&(typeof i=="boolean"?e.set(n,i?"1":"0"):typeof i=="number"?e.set(n,String(Math.round(i*1e3)/1e3)):e.set(n,String(i)))}),e.toString()}function y_(t,e){const n={...Xn},i=new URLSearchParams(t.replace(/^#/,"")),r=n;let s=!1;for(const l of Object.keys(Xn)){const c=i.get(l);if(c===null)continue;if(e&&i.getAll(l).length!==1)return null;const h=Xn[l];if(typeof h=="boolean"){if(!["1","0","true","false"].includes(c)){if(e)return null;continue}r[l]=c==="1"||c==="true"}else if(typeof h=="number"){const f=Number(c);if(!c.trim()||!Number.isFinite(f)){if(e)return null;continue}const d=iA[l],m=d?Math.min(d[1],Math.max(d[0],f)):f;if(e&&(f!==m||tg.has(l)&&!Number.isInteger(f)))return null;r[l]=tg.has(l)?Math.round(m):m}else{const f=rA[l];if(f&&!f.includes(c)){if(e)return null;continue}r[l]=c}s=!0}if(e&&!s)return null;const o=n.commercial+n.residential+n.stilt;o?o!==100&&(n.commercial=Math.round(n.commercial*100/o),n.residential=Math.min(100-n.commercial,Math.round(n.residential*100/o)),n.stilt=100-n.commercial-n.residential):(n.commercial=Xn.commercial,n.residential=Xn.residential,n.stilt=Xn.stilt);const a=Vc.find(l=>l.id===n.districtPreset);return a&&Object.entries(a.patch).some(([l,c])=>n[l]!==c)&&(n.districtPreset="custom"),n}function ng(t){return y_(t,!1)??{...Xn}}function sA(t){const e=t.trim();return y_(e.slice(e.indexOf("#")+1),!0)}class si{constructor(e){this.a=e>>>0||2654435769}next(){let e=this.a=this.a+1831565813|0,n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}range(e,n){return e+(n-e)*this.next()}int(e,n){return Math.floor(this.range(e,n+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)%e.length]}gauss(){const e=Math.max(1e-9,this.next()),n=this.next();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)}fork(e){return new si(Math.floor(this.next()*4294967296)^Math.imul(e,2654435761))}}const oA=.5*(Math.sqrt(3)-1),ta=(3-Math.sqrt(3))/6,Eh=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];class aA{constructor(e){this.perm=new Uint8Array(512);const n=new si(e),i=new Uint8Array(256);for(let r=0;r<256;r++)i[r]=r;for(let r=255;r>0;r--){const s=Math.floor(n.next()*(r+1)),o=i[r];i[r]=i[s],i[s]=o}for(let r=0;r<512;r++)this.perm[r]=i[r&255]}noise(e,n){const i=this.perm,r=(e+n)*oA,s=Math.floor(e+r),o=Math.floor(n+r),a=(s+o)*ta,l=e-(s-a),c=n-(o-a),h=l>c?1:0,f=l>c?0:1,d=l-h+ta,m=c-f+ta,_=l-1+2*ta,v=c-1+2*ta,p=s&255,u=o&255;let g=0,x=0,y=0,M=.5-l*l-c*c;if(M>0){const b=Eh[i[p+i[u]]&7];M*=M,g=M*M*(b[0]*l+b[1]*c)}let S=.5-d*d-m*m;if(S>0){const b=Eh[i[p+h+i[u+f]]&7];S*=S,x=S*S*(b[0]*d+b[1]*m)}let E=.5-_*_-v*v;if(E>0){const b=Eh[i[p+1+i[u+1]]&7];E*=E,y=E*E*(b[0]*_+b[1]*v)}return 70*(g+x+y)}fbm(e,n,i,r=2,s=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<i;h++)l+=o*this.noise(e*a,n*a),c+=o,o*=s,a*=r;return l/c}ridged(e,n,i){let r=1,s=1,o=0,a=0;for(let l=0;l<i;l++){const c=1-Math.abs(this.noise(e*s,n*s));o+=r*c*c,a+=r,r*=.5,s*=2.03}return o/a}}const gt=(t,e,n)=>t<e?e:t>n?n:t,tt=(t,e,n)=>t+(e-t)*n,lt=(t,e,n)=>{const i=gt((n-t)/(e-t),0,1);return i*i*(3-2*i)};function M_(t,e){if(t.length<2)return t.slice();const n=[],i=t.length;for(let r=0;r<i-1;r++){const s=t[Math.max(0,r-1)],o=t[r],a=t[r+1],l=t[Math.min(i-1,r+2)],c=Math.hypot(a[0]-o[0],a[1]-o[1]),h=Math.max(1,Math.ceil(c/e));for(let f=0;f<h;f++){const d=f/h,m=d*d,_=m*d,v=(p,u,g,x)=>.5*(2*u+(-p+g)*d+(2*p-5*u+4*g-x)*m+(-p+3*u-3*g+x)*_);n.push([v(s[0],o[0],a[0],l[0]),v(s[1],o[1],a[1],l[1])])}}return n.push([t[i-1][0],t[i-1][1]]),n}function Hi(t){let e=0;for(let n=1;n<t.length;n++)e+=Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]);return e}function S_(t){const e=[0];for(let n=1;n<t.length;n++)e.push(e[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));return e}function Xi(t,e){if(t.length<2)return t.slice();const n=S_(t),i=n[n.length-1],r=Math.max(1,Math.round(i/e)),s=[];let o=0;for(let a=0;a<=r;a++){const l=a/r*i;for(;o<n.length-2&&n[o+1]<l;)o++;const c=n[o+1]-n[o]||1,h=(l-n[o])/c;s.push([t[o][0]+(t[o+1][0]-t[o][0])*h,t[o][1]+(t[o+1][1]-t[o][1])*h])}return s}function Va(t,e=1,n=!1){let i=t;for(let r=0;r<e;r++){if(i.length<3)return i;const s=n?[]:[i[0]],o=i.length,a=n?o:o-1;for(let l=0;l<a;l++){const c=i[l],h=i[(l+1)%o];s.push([c[0]*.75+h[0]*.25,c[1]*.75+h[1]*.25]),s.push([c[0]*.25+h[0]*.75,c[1]*.25+h[1]*.75])}n||s.push(i[o-1]),i=s}return i}function Gc(t,e,n,i){let r=1/0,s={d:1/0,s:0,x:0,z:0,tx:1,tz:0,side:1};for(let o=0;o<t.length-1;o++){const a=t[o][0],l=t[o][1],c=t[o+1][0],h=t[o+1][1],f=c-a,d=h-l,m=f*f+d*d||1;let _=((n-a)*f+(i-l)*d)/m;_=_<0?0:_>1?1:_;const v=a+f*_,p=l+d*_,u=(n-v)*(n-v)+(i-p)*(i-p);if(u<r){r=u;const g=Math.sqrt(m),x=f*(i-l)-d*(n-a);s={d:Math.sqrt(u),s:e[o]+g*_,x:v,z:p,tx:f/g,tz:d/g,side:x>=0?1:-1}}}return s}function Dr(t,e,n){const i=e[e.length-1];n=Math.max(0,Math.min(i,n));let r=0,s=e.length-1;for(;s-r>1;){const d=r+s>>1;e[d]<=n?r=d:s=d}const o=e[s]-e[r]||1,a=(n-e[r])/o,l=t[r],c=t[s],h=(c[0]-l[0])/o,f=(c[1]-l[1])/o;return{x:l[0]+(c[0]-l[0])*a,z:l[1]+(c[1]-l[1])*a,tx:h,tz:f}}function E_(t,e){const n=[];for(let i=0;i<t.length;i++){const r=t[Math.max(0,i-1)],s=t[Math.min(t.length-1,i+1)];let o=s[0]-r[0],a=s[1]-r[1];const l=Math.hypot(o,a)||1;o/=l,a/=l,n.push([t[i][0]-a*e,t[i][1]+o*e])}return n}const $t=2600;function lA(t){switch(t){case"gorge":return{rivers:[{name:"嘉陵江",tag:1,hw:58,pts:[[-2900,260],[-1800,180],[-1100,-40],[-560,-120],[-120,30],[380,90],[900,-60],[1500,60],[2900,0]]}],center:[-40,0],cbd:[[-120,-300],[260,330]],tip:null,bankL:42,baseAmp:.62,hillAmp:.34,icHints:[[-520,260],[420,-260]],heroAz:62,ridge:(e,n,i,r)=>(.45+.35*r)*lt(220,640,i)};case"mountains":return{rivers:[{name:"长江",tag:0,hw:80,pts:[[-2900,700],[-1700,640],[-900,560],[-300,620],[300,540],[900,620],[1700,520],[2900,600]]}],center:[0,-60],cbd:[[40,180],[-320,-260]],tip:null,bankL:75,baseAmp:.34,hillAmp:.62,icHints:[[-420,380],[380,360]],heroAz:95,ridge:(e,n,i,r,s)=>(.2+.75*r*(.6+.4*s))*lt(60,320,i)};case"meander":return{rivers:[{name:"长江",tag:0,hw:92,pts:[[-2900,-520],[-1500,-420],[-760,-260],[-470,120],[-300,520],[0,660],[300,520],[470,120],[760,-260],[1500,-420],[2900,-520]]}],center:[0,120],cbd:[[0,160],[0,-420]],tip:[0,470],bankL:100,baseAmp:.62,hillAmp:.4,icHints:[[-460,-120],[430,-160]],heroAz:78,ridge:(e,n,i,r)=>(.55+.4*r)*lt(420,900,i)+.9*Math.exp(-(((n-1150)/300)**2))};case"peninsula":default:return{rivers:[{name:"长江",tag:0,hw:96,pts:[[-2900,520],[-1700,470],[-1e3,430],[-520,330],[-120,300],[260,262],[460,170],[560,20],[650,-150],[820,-330],[1150,-450],[1700,-520],[2900,-600]],fixed:[7]},{name:"嘉陵江",tag:1,hw:64,pts:[[-2900,-900],[-1700,-720],[-1050,-520],[-560,-390],[-140,-300],[240,-262],[450,-170],[560,20]],fixed:[7]},{name:"两江交汇",tag:1,hw:0,colorOnly:!0,pts:[[560,20],[612,-110],[720,-250],[900,-380],[1160,-470]],fixed:[0]}],center:[110,-40],cbd:[[250,40],[420,-470],[120,560]],tip:[560,20],bankL:110,baseAmp:.6,hillAmp:.4,icHints:[[-470,170],[-40,590],[-260,-640]],heroAz:-32,vistaAz:72,ridge:(e,n,i,r)=>(1.1+.35*r)*Math.exp(-(((n-(930+90*Math.sin(e/480)))/260)**2))*lt(420,620,n)+(.55+.3*r)*Math.exp(-(((n+1350)/420)**2))+(.9+.3*r)*Math.exp(-(((e+1850)/320)**2))*lt(-200,200,n+800)*.8}}}class cA{constructor(e,n){this.N=360,this.OUT=$t,this.lutN=8192,this.relief=200,this.terraces=.5,this.roughness=.5,this.riverWidth=1,this.step=14,this.maxH=0,this.cCell=12,this.seed=e,this.type=n,this.def=lA(n),this.noise=new aA(e*7+13);const i=new si(e*31+7),r=this.N;this.axis=new Float32Array(r+1);const s=.28;for(let m=0;m<=r;m++){const _=m/r*2-1;this.axis[m]=$t*(s*_+(1-s)*_*_*_)}this.lut=new Float32Array(this.lutN+1);for(let m=0;m<=this.lutN;m++){const _=m/this.lutN*2*$t-$t;let v=_/$t;for(let p=0;p<8;p++){const u=$t*(s*v+(1-s)*v*v*v)-_,g=$t*(s+3*(1-s)*v*v);v-=u/g}this.lut[m]=(v+1)/2*r}this.rivers=this.def.rivers.map(m=>{const _=m.pts.map((u,g)=>m.fixed&&m.fixed.includes(g)?[u[0],u[1]]:[u[0]+i.range(-30,30),u[1]+i.range(-45,45)]),v=M_(_,22),p=S_(v);return{pts:v,cum:p,len:p[p.length-1],hw:m.hw,tag:m.tag,name:m.name,colorOnly:m.colorOnly}}),this.cN=Math.ceil(2*$t/this.cCell)+1,this.cDist=this.rivers.map(m=>this.buildDistGrid(m.pts));const o=(r+1)*(r+1);this.fLow=new Float32Array(o),this.fHigh=new Float32Array(o),this.fRidge=new Float32Array(o),this.fWarp=new Float32Array(o),this.fRidgeField=new Float32Array(o);const a=this.rivers.filter(m=>!m.colorOnly);this.fRiverCd=a.map(()=>new Float32Array(o));const l=this.rivers.map((m,_)=>m.colorOnly?-1:_).filter(m=>m>=0),c=this.noise,h=i.range(-100,100),f=i.range(-100,100);let d=0;for(let m=0;m<=r;m++){const _=this.axis[m];for(let v=0;v<=r;v++,d++){const p=this.axis[v],u=c.fbm(p*.0021+h,_*.0021+f,3),g=c.fbm(p*.0085+40+h,_*.0085-17+f,3),x=c.ridged(p*.0012-31,_*.0012+57,3);this.fLow[d]=u,this.fHigh[d]=g,this.fRidge[d]=x,this.fWarp[d]=c.noise(p*.004+9,_*.004-3);let y=1e9;for(let M=0;M<l.length;M++){const S=this.sampleCoarse(this.cDist[l[M]],p,_);this.fRiverCd[M][d]=S,y=Math.min(y,S-this.rivers[l[M]].hw)}this.fRidgeField[d]=this.def.ridge(p,_,y,x,u)}}this.heights=new Float32Array(o),this.smooth=new Float32Array(o),this.dist=new Float32Array(o)}buildDistGrid(e){const n=this.cN,i=this.cCell,r=760,s=new Float32Array(n*n).fill(r);for(let o=0;o<e.length-1;o++){const a=e[o][0],l=e[o][1],c=e[o+1][0],h=e[o+1][1],f=Math.min(a,c)-r,d=Math.max(a,c)+r,m=Math.min(l,h)-r,_=Math.max(l,h)+r,v=Math.max(0,Math.floor((f+$t)/i)),p=Math.min(n-1,Math.ceil((d+$t)/i)),u=Math.max(0,Math.floor((m+$t)/i)),g=Math.min(n-1,Math.ceil((_+$t)/i)),x=c-a,y=h-l,M=x*x+y*y||1;for(let S=u;S<=g;S++){const E=S*i-$t;for(let b=v;b<=p;b++){const T=b*i-$t;let w=((T-a)*x+(E-l)*y)/M;w=w<0?0:w>1?1:w;const C=a+x*w-T,D=l+y*w-E,A=Math.sqrt(C*C+D*D),I=S*n+b;A<s[I]&&(s[I]=A)}}}return s}sampleCoarse(e,n,i){const r=this.cN,s=this.cCell,o=gt((n+$t)/s,0,r-1.001),a=gt((i+$t)/s,0,r-1.001),l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,d=c*r+l;return(e[d]*(1-h)+e[d+1]*h)*(1-f)+(e[d+r]*(1-h)+e[d+r+1]*h)*f}shape(e,n,i,r){this.relief=e,this.terraces=n,this.roughness=i,this.riverWidth=r;const s=this.def,o=this.rivers.filter(f=>!f.colorOnly),a=this.heights.length,l=s.bankL*(1.15-.35*i),c=this.step=9+e*.026;let h=0;for(let f=0;f<a;f++){let d=1e9;for(let g=0;g<o.length;g++){const x=this.fRiverCd[g][f]-o[g].hw*r;x<d&&(d=x)}this.dist[f]=d;let m;if(d<0){m=-2.5-Math.min(24,-d*.32),this.smooth[f]=m,this.heights[f]=m;continue}const _=1-Math.exp(-d/l),v=this.fLow[f],p=this.fHigh[f],u=this.fRidge[f];if(m=e*s.baseAmp*_+e*s.hillAmp*(.5+.5*v+i*.55*p+i*.35*(u-.5))*lt(0,110,d)+e*this.fRidgeField[f]+1.2,m=Math.max(.6,m*lt(-2,12,d)+.6*(1-lt(-2,12,d))),this.smooth[f]=m,n>.001&&m>3){const g=this.fWarp[f]*.38,x=m/c+g,y=Math.floor(x),M=x-y,S=.6;let E=M<S?0:(M-S)/(1-S);E=E*E*(3-2*E);const b=(y+E-g)*c,T=lt(4,22,d);m=m+(b-m)*n*T}this.heights[f]=m,m>h&&(h=m)}this.maxH=h}flatten(e,n,i,r,s){const o=this.N,a=o+1,l=i+r,c=Math.max(0,Math.floor(this.gridCoord(e-l))-1),h=Math.min(o,Math.ceil(this.gridCoord(e+l))+1),f=Math.max(0,Math.floor(this.gridCoord(n-l))-1),d=Math.min(o,Math.ceil(this.gridCoord(n+l))+1);for(let m=f;m<=d;m++)for(let _=c;_<=h;_++){const v=Math.hypot(this.axis[_]-e,this.axis[m]-n);if(v>=l)continue;const p=m*a+_;if(this.dist[p]<2)continue;const u=1-lt(i,l,v);this.heights[p]+=(s-this.heights[p])*u,this.smooth[p]+=(s-this.smooth[p])*u}}gridCoord(e){const n=gt((e+$t)/(2*$t),0,1)*this.lutN,i=Math.min(this.lutN-1,Math.floor(n)),r=n-i;return this.lut[i]*(1-r)+this.lut[i+1]*r}sample(e,n,i){const r=this.N,s=gt(this.gridCoord(n),0,r-1e-4),o=gt(this.gridCoord(i),0,r-1e-4),a=Math.floor(s),l=Math.floor(o),c=s-a,h=o-l,f=r+1,d=l*f+a;return(e[d]*(1-c)+e[d+1]*c)*(1-h)+(e[d+f]*(1-c)+e[d+f+1]*c)*h}h(e,n){return this.sample(this.heights,e,n)}hs(e,n){return this.sample(this.smooth,e,n)}d(e,n){return this.sample(this.dist,e,n)}grad(e,n,i=4){return[(this.hs(e+i,n)-this.hs(e-i,n))/(2*i),(this.hs(e,n+i)-this.hs(e,n-i))/(2*i)]}slope(e,n,i=4){const r=(this.h(e+i,n)-this.h(e-i,n))/(2*i),s=(this.h(e,n+i)-this.h(e,n-i))/(2*i);return Math.hypot(r,s)}footprint(e,n,i,r,s){const o=Math.cos(s),a=Math.sin(s);let l=1/0,c=-1/0;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const d=h*i,m=f*r,_=this.h(e+d*o-m*a,n+d*a+m*o);_<l&&(l=_),_>c&&(c=_)}return{min:l,max:c}}nearestRiver(e,n,i=!1){let r=null;for(const s of this.rivers){if(s.colorOnly&&!i)continue;const o=Gc(s.pts,s.cum,e,n),a=o.d-s.hw*this.riverWidth;(!r||a<r.n.d-r.river.hw*this.riverWidth)&&(r={river:s,n:o})}return r}get center(){return this.def.center}get cbd(){return this.def.cbd}get tip(){return this.def.tip}lowNoise(e,n){return this.noise.noise(e*.004+3.1,n*.004-7.7)}}const Q={ROOF:0,RES:1,GLASS:2,WOOD:3,LED:4,PODIUM:5,PLAIN:6,GOLD:7,EDGE:8,TILE:9,HYD:10,ROAD:11,BARRIER:12,TRAIN:13,OLD:14,OUTLINE:15,CRYSTAL:16,STONE:17,STEPS:18,CLOCK:19},ig=new Map;function ve(t){let e=ig.get(t);return e||(e=new Ee(t),ig.set(t,e)),e}function it(t,e){return{r:t.r*e,g:t.g*e,b:t.b*e}}class wp{constructor(){this.pos=new Float32Array(3*4096),this.nor=new Float32Array(3*4096),this.colr=new Float32Array(3*4096),this.fac=new Float32Array(4*4096),this.idx=new Uint32Array(6*4096),this.nv=0,this.ni=0}grow(e,n){if(this.nv+e>this.pos.length/3){let i=this.pos.length/3;for(;i<this.nv+e;)i*=2;const r=(s,o)=>{const a=new Float32Array(i*o);return a.set(s),a};this.pos=r(this.pos,3),this.nor=r(this.nor,3),this.colr=r(this.colr,3),this.fac=r(this.fac,4)}if(this.ni+n>this.idx.length){let i=this.idx.length;for(;i<this.ni+n;)i*=2;const r=new Uint32Array(i);r.set(this.idx),this.idx=r}}vert(e,n,i,r,s,o,a,l,c,h,f){const d=this.nv++,m=d*3,_=d*4;return this.pos[m]=e,this.pos[m+1]=n,this.pos[m+2]=i,this.nor[m]=r,this.nor[m+1]=s,this.nor[m+2]=o,this.colr[m]=a.r,this.colr[m+1]=a.g,this.colr[m+2]=a.b,this.fac[_]=l,this.fac[_+1]=c,this.fac[_+2]=h,this.fac[_+3]=f,d}quad(e,n,i,r,s,o,a,l,c,h,f,d,m,_,v,p,u,g,x){this.grow(4,6);const y=r-e,M=s-n,S=o-i,E=h-e,b=f-n,T=d-i;let w=M*T-S*b,C=S*E-y*T,D=y*b-M*E;const A=Math.hypot(w,C,D)||1;w/=A,C/=A,D/=A;const I=this.vert(e,n,i,w,C,D,m,_,p,g,x);this.vert(r,s,o,w,C,D,m,v,p,g,x),this.vert(a,l,c,w,C,D,m,v,u,g,x),this.vert(h,f,d,w,C,D,m,_,u,g,x);const F=this.idx;let U=this.ni;F[U++]=I,F[U++]=I+1,F[U++]=I+2,F[U++]=I,F[U++]=I+2,F[U++]=I+3,this.ni=U}tri(e,n,i,r,s,o,a,l,c,h,f,d){this.grow(3,3);const m=r-e,_=s-n,v=o-i,p=a-e,u=l-n,g=c-i;let x=_*g-v*u,y=v*p-m*g,M=m*u-_*p;const S=Math.hypot(x,y,M)||1;x/=S,y/=S,M/=S;const E=this.vert(e,n,i,x,y,M,h,0,0,f,d);this.vert(r,s,o,x,y,M,h,1,0,f,d),this.vert(a,l,c,x,y,M,h,0,1,f,d),this.idx[this.ni++]=E,this.idx[this.ni++]=E+1,this.idx[this.ni++]=E+2}prism(e,n,i,r,s,o,a={}){const l=e.length,c=a.vBase??0,h=a.topScale??1,f=a.cx??0,d=a.cz??0,m=h===1?e:e.map(v=>[f+(v[0]-f)*h,d+(v[1]-d)*h]);let _=0;for(let v=0;v<l;v++){const p=e[v],u=e[(v+1)%l],g=m[v],x=m[(v+1)%l],y=Math.hypot(u[0]-p[0],u[1]-p[1]);this.quad(p[0],n,p[1],u[0],n,u[1],x[0],i,x[1],g[0],i,g[1],r,_,_+y,n-c,i-c,s,o),_+=y}if(a.top!==!1){const v=a.roof??it(r,.72),p=a.roofType??Q.ROOF;for(let u=1;u<l-1;u++)this.tri(m[0][0],i,m[0][1],m[u][0],i,m[u][1],m[u+1][0],i,m[u+1][1],v,s,p)}if(a.bottom){const v=it(r,.5);for(let p=1;p<l-1;p++)this.tri(e[0][0],n,e[0][1],e[p+1][0],n,e[p+1][1],e[p][0],n,e[p][1],v,s,Q.PLAIN)}}box(e,n,i,r,s,o,a,l,c,h,f={}){this.prism(fs(e,n,i,r,s),o,a,l,c,h,{...f,cx:e,cz:n})}beam(e,n,i,r,s,o,a,l,c,h,f,d=!1){const m=r-e,_=s-n,v=o-i,p=Math.hypot(m,_,v)||1,u=m/p,g=_/p,x=v/p;let y=-x,M=0,S=u,E=Math.hypot(y,S);E<1e-4&&(y=1,S=0,E=1),y/=E,S/=E;const b=M*x-S*g,T=S*u-y*x,w=y*g-M*u,C=a/2,D=l/2,A=(xe,q,ee,ce,ae)=>[xe+y*ce+b*ae,q+M*ce+T*ae,ee+S*ce+w*ae],I=A(e,n,i,-C,-D),F=A(e,n,i,C,-D),U=A(e,n,i,C,D),W=A(e,n,i,-C,D),N=A(r,s,o,-C,-D),k=A(r,s,o,C,-D),B=A(r,s,o,C,D),$=A(r,s,o,-C,D),ne=(xe,q,ee,ce,ae,_e)=>this.quad(xe[0],xe[1],xe[2],q[0],q[1],q[2],ee[0],ee[1],ee[2],ce[0],ce[1],ce[2],c,0,ae,0,_e,h,f);ne(W,U,B,$,a,p),ne(I,N,k,F,p,a),ne(F,k,B,U,p,l),ne(I,W,$,N,l,p),d&&(ne(I,F,U,W,a,l),ne(k,N,$,B,a,l))}gable(e,n,i,r,s,o,a,l,c,h){const f=Math.cos(i),d=Math.sin(i),m=r+l,_=s+l,v=(U,W)=>[e+U*f-W*d,n+U*d+W*f],p=v(-m,0),u=v(m,0),g=v(-m,_),x=v(m,_),y=v(-m,-_),M=v(m,-_),S=o+a,E=o-l*.35,b=it(c,.85);this.quad(g[0],E,g[1],x[0],E,x[1],u[0],S,u[1],p[0],S,p[1],c,0,2*m,0,_,h,Q.TILE),this.quad(M[0],E,M[1],y[0],E,y[1],p[0],S,p[1],u[0],S,u[1],b,0,2*m,0,_,h,Q.TILE);const T=v(-r,s),w=v(-r,-s),C=v(-r,0),D=v(r,-s),A=v(r,s),I=v(r,0),F=it(c,1.6);this.tri(T[0],o,T[1],C[0],S,C[1],w[0],o,w[1],F,h,Q.PLAIN),this.tri(D[0],o,D[1],I[0],S,I[1],A[0],o,A[1],F,h,Q.PLAIN)}hip(e,n,i,r,s,o,a,l,c,h,f){const d=Math.cos(i),m=Math.sin(i),_=(b,T)=>[e+b*d-T*m,n+b*m+T*d],v=r+l,p=s+l,u=r*c,g=s*c*.6,x=[_(-v,p),_(v,p),_(v,-p),_(-v,-p)],y=[_(-u,g),_(u,g),_(u,-g),_(-u,-g)],M=o-.25,S=o+a,E=[h,it(h,.88),it(h,.8),it(h,.92)];for(let b=0;b<4;b++){const T=x[b],w=x[(b+1)%4],C=y[(b+1)%4],D=y[b];this.quad(T[0],M,T[1],w[0],M,w[1],C[0],S,C[1],D[0],S,D[1],E[b],0,1,0,1,f,Q.TILE)}this.tri(y[0][0],S,y[0][1],y[1][0],S,y[1][1],y[2][0],S,y[2][1],h,f,Q.TILE),this.tri(y[0][0],S,y[0][1],y[2][0],S,y[2][1],y[3][0],S,y[3][1],h,f,Q.TILE);for(let b=0;b<4;b++){const T=x[b],w=x[(b+1)%4];this.quad(T[0],M-.35,T[1],w[0],M-.35,w[1],w[0],M,w[1],T[0],M,T[1],h,0,1,0,1,f,Q.GOLD)}}loft(e,n,i,r,s,o=!0){const a=e[0].pts.length;for(let l=0;l<e.length-1;l++){const c=e[l],h=e[l+1];let f=0;for(let d=0;d<a;d++){const m=c.pts[d],_=c.pts[(d+1)%a],v=h.pts[d],p=h.pts[(d+1)%a],u=Math.hypot(_[0]-m[0],_[1]-m[1]);this.quad(m[0],c.y,m[1],_[0],c.y,_[1],p[0],h.y,p[1],v[0],h.y,v[1],n,f,f+u,c.y-s,h.y-s,i,r),f+=u}}if(o){const l=e[e.length-1],c=it(n,.72);for(let h=1;h<a-1;h++)this.tri(l.pts[0][0],l.y,l.pts[0][1],l.pts[h][0],l.y,l.pts[h][1],l.pts[h+1][0],l.y,l.pts[h+1][1],c,i,Q.ROOF)}}wall(e,n,i,r,s,o,a,l,c,h,f,d=0){const m=Math.hypot(i-e,r-n);this.quad(e,s,n,i,o,r,i,l,r,e,a,n,c,d,d+m,0,Math.max(a-s,l-o),h,f)}build(){const e=new Ht;return e.setAttribute("position",new Pt(this.pos.slice(0,this.nv*3),3)),e.setAttribute("normal",new Pt(this.nor.slice(0,this.nv*3),3)),e.setAttribute("color",new Pt(this.colr.slice(0,this.nv*3),3)),e.setAttribute("aFacade",new Pt(this.fac.slice(0,this.nv*4),4)),e.setIndex(new Pt(this.idx.slice(0,this.ni),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}}function fs(t,e,n,i,r){const s=Math.cos(n),o=Math.sin(n),a=[],l=[[-i,-r],[-i,r],[i,r],[i,-r]];for(const[c,h]of l)a.push([t+c*s-h*o,e+c*o+h*s]);return a}function is(t,e,n,i,r,s=1){const o=[],a=Math.cos(n),l=Math.sin(n);for(let c=0;c<r;c++){const h=-(c/r)*Math.PI*2+Math.PI/r,f=Math.cos(h)*i*s,d=Math.sin(h)*i;o.push([t+f*a-d*l,e+f*l+d*a])}return o}const Xt={FREE:0,ROAD:1,BUILD:2,RESERVED:3,RAIL:4};class uA{constructor(e,n=3){this.cell=n,this.n=Math.ceil(2*e/n),this.x0=-e,this.z0=-e,this.data=new Uint8Array(this.n*this.n)}ij(e,n){return[Math.floor((e-this.x0)/this.cell),Math.floor((n-this.z0)/this.cell)]}get(e,n){const[i,r]=this.ij(e,n);return i<0||r<0||i>=this.n||r>=this.n?255:this.data[r*this.n+i]}disc(e,n,i,r,s=!0){const o=this.cell,a=this.n,l=Math.max(0,Math.floor((e-i-this.x0)/o)),c=Math.min(a-1,Math.floor((e+i-this.x0)/o)),h=Math.max(0,Math.floor((n-i-this.z0)/o)),f=Math.min(a-1,Math.floor((n+i-this.z0)/o)),d=i*i;for(let m=h;m<=f;m++){const _=this.z0+(m+.5)*o-n;for(let v=l;v<=c;v++){const p=this.x0+(v+.5)*o-e;if(p*p+_*_<=d){const u=m*a+v;(s||this.data[u]===0)&&(this.data[u]=r)}}}}rect(e,n,i,r,s,o,a){const l=Math.cos(i),c=Math.sin(i),h=Math.abs(r*l)+Math.abs(s*c),f=Math.abs(r*c)+Math.abs(s*l),d=this.cell,m=this.n,_=Math.floor((e-h-this.x0)/d),v=Math.floor((e+h-this.x0)/d),p=Math.floor((n-f-this.z0)/d),u=Math.floor((n+f-this.z0)/d);if(_<0||p<0||v>=m||u>=m)return!1;for(let g=p;g<=u;g++){const x=this.z0+(g+.5)*d-n;for(let y=_;y<=v;y++){const M=this.x0+(y+.5)*d-e,S=M*l+x*c,E=-M*c+x*l;if(Math.abs(S)<=r&&Math.abs(E)<=s){const b=g*m+y;if(a){if(this.data[b]!==0)return!1}else this.data[b]=o}}}return!0}segment(e,n,i,r,s,o){const a=Math.hypot(i-e,r-n),l=Math.max(1,Math.ceil(a/(this.cell*.8)));for(let c=0;c<=l;c++){const h=c/l;this.disc(e+(i-e)*h,n+(r-n)*h,s,o)}}}class rg{constructor(e,n=8){this.cell=n,this.n=Math.ceil(2*e/n),this.x0=-e,this.data=new Uint8Array(this.n*this.n)}near(e,n){const i=Math.floor((e-this.x0)/this.cell),r=Math.floor((n-this.x0)/this.cell);return i<0||r<0||i>=this.n||r>=this.n?!0:this.data[r*this.n+i]>0}mark(e,n,i){const r=this.cell,s=this.n,o=Math.max(0,Math.floor((e-i-this.x0)/r)),a=Math.min(s-1,Math.floor((e+i-this.x0)/r)),l=Math.max(0,Math.floor((n-i-this.x0)/r)),c=Math.min(s-1,Math.floor((n+i-this.x0)/r)),h=i*i;for(let f=l;f<=c;f++){const d=this.x0+(f+.5)*r-n;for(let m=o;m<=a;m++){const _=this.x0+(m+.5)*r-e;_*_+d*d<=h&&(this.data[f*s+m]=1)}}}}function Mr(t,e,n,i,r,s=1,o){const a=t.length,l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a);for(let d=0;d<a;d++)l[d]=t[d][0],c[d]=t[d][1],h[d]=e[d],d>0&&(f[d]=f[d-1]+Math.hypot(l[d]-l[d-1],h[d]-h[d-1],c[d]-c[d-1]));return{xs:l,ys:h,zs:c,n:a,cum:f,len:f[a-1],width:n,kind:i,glow:r,hidden:o,traffic:s}}function Ga(t,e){const n=t.length,i=new Array(n);for(let r=0;r<n;r++){let s=0,o=0;for(let a=-e;a<=e;a++){const l=r+a;if(l<0||l>=n)continue;const c=e+1-Math.abs(a);s+=t[l]*c,o+=c}i[r]=s/o}return i}function sg(t,e,n=.35){const i=e.map(s=>t.h(s[0],s[1]));let r=i.map(s=>s+n);r=Ga(r,3),r=Ga(r,2);for(let s=0;s<r.length;s++)r[s]=Math.max(r[s],i[s]+n*.6);return r}function w_(t,e,n,i=.5,r=4){const s=e.map(a=>t.h(a[0],a[1]));let o=s.map((a,l)=>Math.max(n(l),a+i));o=Ga(o,r),o=Ga(o,r);for(let a=0;a<o.length;a++)o[a]=Math.max(o[a],s[a]+i);return o}function hA(t,e,n,i,r=6){const s=e.length,o=e.map(f=>t.h(f[0],f[1])),a=e.map((f,d)=>i(d)),l=[0];for(let f=1;f<s;f++)l.push(Math.hypot(e[f][0]-e[f-1][0],e[f][1]-e[f-1][1]));for(let f=1;f<s;f++)a[f]=gt(a[f],a[f-1]-n*l[f],a[f-1]+n*l[f]);for(let f=s-2;f>=0;f--)a[f]=gt(a[f],a[f+1]-n*l[f+1],a[f+1]+n*l[f+1]);const c=new Uint8Array(s);for(let f=0;f<s;f++)o[f]>a[f]+r?c[f]=1:o[f]+.4>a[f]&&(a[f]=o[f]+.4);const h=Ga(a,2);for(let f=0;f<s;f++)c[f]||(h[f]=Math.max(h[f],o[f]+.35));return{y:h,hidden:c}}function ya(t,e,n){const i=[];let r=[];for(const s of t)e(s[0],s[1])?r.push(s):(r.length>1&&Hi(r)>=n&&i.push(r),r=[]);return r.length>1&&Hi(r)>=n&&i.push(r),i}const fA=[[],[0,3],[0,1],[1,3],[1,2],[0,3,1,2],[0,2],[2,3],[2,3],[0,2],[0,1,2,3],[1,2],[1,3],[0,1],[0,3],[]];function dA(t,e,n,i,r,s,o){const a=[],l=new Map,c=(p,u)=>u*e+p,h=(p,u)=>e*n+u*e+p,f=p=>{let u=l.get(p);if(u)return u;if(p<e*n){const g=Math.floor(p/e),x=p%e,y=t[g*e+x],M=t[g*e+x+1],S=gt((o-y)/(M-y||1e-6),0,1);u=[i+(x+S)*s,r+g*s]}else{const g=p-e*n,x=Math.floor(g/e),y=g%e,M=t[x*e+y],S=t[(x+1)*e+y],E=gt((o-M)/(S-M||1e-6),0,1);u=[i+y*s,r+(x+E)*s]}return l.set(p,u),u};for(let p=0;p<n-1;p++)for(let u=0;u<e-1;u++){const g=t[p*e+u]>o?1:0,x=t[p*e+u+1]>o?2:0,y=t[(p+1)*e+u+1]>o?4:0,M=t[(p+1)*e+u]>o?8:0,S=g|x|y|M,E=fA[S];if(!E.length)continue;const b=[c(u,p),h(u+1,p),c(u,p+1),h(u,p)];for(let T=0;T<E.length;T+=2)a.push(b[E[T]],b[E[T+1]])}const d=new Map,m=a.length/2;for(let p=0;p<m;p++)for(const u of[a[2*p],a[2*p+1]]){const g=d.get(u);g?g.push(p):d.set(u,[p])}const _=new Uint8Array(m),v=[];for(let p=0;p<m;p++){if(_[p])continue;_[p]=1;const u=[a[2*p],a[2*p+1]];for(let g=0;g<2;g++){let x=0;for(;x++<1e5;){const y=g===0?u[u.length-1]:u[0],M=d.get(y);if(!M)break;let S=-1;for(const w of M)if(!_[w]){S=w;break}if(S<0)break;_[S]=1;const E=a[2*S],b=a[2*S+1],T=E===y?b:E;g===0?u.push(T):u.unshift(T)}}u.length>=4&&v.push(u.map(f))}return v}function pA(t,e){const{t:n,p:i,rng:r,R:s}=t,o=s*1.2+60,a=i.blockSize,l=new rg(o,8),c=new rg(o,5),h=[...e],f=(p,u)=>{for(const g of t.reserved)if((p-g.x)**2+(u-g.z)**2<g.r*g.r)return!1;return!0},d=(p,u)=>n.d(p,u)>7&&t.inCity(p,u)&&f(p,u),m=(p,u)=>{for(let g=0;g<p.n;g+=1)p.hidden&&p.hidden[g]||(u>0&&l.mark(p.xs[g],p.zs[g],u),c.mark(p.xs[g],p.zs[g],p.width/2+1))};for(const p of e)m(p,p.kind==="express"||p.kind==="bridge"?a*.3:0);const _=(p,u,g,x,y=!0,M=50)=>{let S=ya(p,d,M);if(y){const b=[];for(const T of S)b.push(...ya(T,(w,C)=>!l.near(w,C),M));S=b}const E=[];for(const b of S){const T=sg(n,b),w=Mr(b,T,u,g,!1,g==="main"?1.2:.7);E.push(w)}for(const b of E)m(b,x),h.push(b);return E};for(const p of n.rivers)if(!p.colorOnly)for(const u of[1,-1]){const g=Xi(E_(p.pts,u*(p.hw*n.riverWidth+11)),6),x=ya(g,(y,M)=>t.inCity(y,M)&&n.d(y,M)>2&&f(y,M),120);for(const y of x){const M=w_(n,y,()=>12.5,.6,5),S=Mr(y,M,12,"express",!0,1.6);m(S,a*.32),h.push(S)}}const v=i.streetPattern;if(v==="contour"){const u=Math.ceil(2*o/10)+1,g=new Float32Array(u*u);for(let C=0;C<u;C++)for(let D=0;D<u;D++)g[C*u+D]=n.hs(-o+D*10,-o+C*10);const x=n.step,y=gt(a*.2,8,40)*Math.sqrt(i.relief/230),M=Math.max(1,Math.round(y/x)),S=[];for(let C=1;(C+.3)*x<n.maxH*.98;C+=M)S.push((C+.3)*x);const E=[];for(const C of S)for(const D of dA(g,u,u,-o,-o,10,C)){let A=Xi(D,7);A=Va(A,2),A=Xi(A,6);const I=Hi(A);I>90&&E.push({pts:A,len:I,lv:C})}E.sort((C,D)=>D.len-C.len);let b=0;for(const C of E){const D=b++%3===0&&C.len>400;_(C.pts,D?11:8,D?"main":"minor",a*.42,!0,60)}const T=[],w=h.length;for(let C=0;C<w;C++){const D=h[C];if(D.kind==="express"||D.kind==="bridge"||D.kind==="ramp")continue;const A=a*2.1;for(let I=A*r.range(.3,.9);I<D.len-20;I+=A*r.range(.8,1.3)){const F=mA(D,I);let U=D.xs[F],W=D.zs[F];const N=r.chance(.5)?1:-1,k=[[U,W]];let B=!1;for(let $=0;$<50;$++){const[ne,xe]=n.grad(U,W,6),q=Math.hypot(ne,xe);let ee,ce;if(q<.02){const _e=Math.atan2(D.zs[Math.min(D.n-1,F+1)]-D.zs[F],D.xs[Math.min(D.n-1,F+1)]-D.xs[F])+Math.PI/2;ee=Math.cos(_e)*N,ce=Math.sin(_e)*N}else ee=ne/q*N,ce=xe/q*N;const ae=Math.sin($*.5)*.35;if(U+=(ee-ce*ae)*6,W+=(ce+ee*ae)*6,!d(U,W))break;if(k.push([U,W]),$>4&&c.near(U,W)){B=!0;break}}B&&k.length>5&&T.push(Va(k,1))}}for(const C of T){const D=sg(n,C),A=Hi(C);let I=1/0,F=-1/0;for(const N of D)I=Math.min(I,N),F=Math.max(F,N);const U=(F-I)/Math.max(1,A)>.17,W=Mr(C,D,U?4.6:7,"minor",!1,U?0:.5);W.stairs=U,m(W,0),h.push(W)}og(t,a*1.25,r.range(0,Math.PI),.25,C=>_(C,8,"minor",a*.38,!0,70))}else if(v==="radial")n.cbd.filter(u=>d(u[0],u[1])||n.d(u[0],u[1])>0).slice(0,2).forEach((u,g)=>{const x=g===0?s*1.15:s*.55,y=gt(Math.round(2*Math.PI*x/(a*2.8)),10,22),M=r.range(0,Math.PI*2);for(let S=0;S<y;S++){const E=M+S/y*Math.PI*2,b=[];for(let T=24;T<x;T+=6){const w=n.noise.noise(T*.004+S*3.1,g*9)*.18;b.push([u[0]+Math.cos(E+w)*T,u[1]+Math.sin(E+w)*T])}_(b,S%2===0?11:8,S%2===0?"main":"minor",0,!1,50)}for(let S=a*1.2;S<x;S+=a*1.25){const E=[],b=Math.ceil(2*Math.PI*S/6);for(let T=0;T<=b;T++){const w=T/b*Math.PI*2,C=S*(1+n.noise.noise(Math.cos(w)*1.3+S*.01,Math.sin(w)*1.3)*.08);E.push([u[0]+Math.cos(w)*C,u[1]+Math.sin(w)*C])}_(E,8,"minor",0,!1,50)}});else{const p=v==="organic",u=p?r.range(0,Math.PI):r.range(-.5,.5)+.2;og(t,a,u,p?1:.06,(g,x)=>_(g,x?11:8,x?"main":"minor",0,!1,p?40:60),p?.28:0)}return{paths:h,mask:c}}function og(t,e,n,i,r,s=0){const{t:o,R:a,rng:l}=t,c=a*1.15,h=Math.cos(n),f=Math.sin(n),d=t.center[0],m=t.center[1],_=o.noise;for(let v=0;v<2;v++){let p=0;for(let u=-c+l.next()*e%e;u<=c;u+=e,p++){let g=[];for(let x=-c;x<=c;x+=6){let y=v===0?x:u,M=v===0?u:x;const S=_.noise(y*.006+11,M*.006)*i*e*.55,E=_.noise(y*.006-7,M*.006+5)*i*e*.55;y+=S,M+=E,g.push([d+y*h-M*f,m+y*f+M*h])}if(s>0){const x=[];let y=[];for(let M=0;M<g.length;M++)y.push(g[M]),M%18===17&&(l.chance(s)||x.push(y),y=[g[M]]);y.length>2&&x.push(y);for(const M of x)r(Va(M,1),!1)}else r(g,p%3===0)}}}function mA(t,e){let n=0,i=t.n-1;for(;i-n>1;){const r=n+i>>1;t.cum[r]<=e?n=r:i=r}return n}function gA(t,e,n){for(const i of e){const r=i.width/2+(i.kind==="ramp"?2.5:1.4);for(let s=0;s<i.n;s++)i.hidden&&i.hidden[s]||t.disc(i.xs[s],i.zs[s],r,Xt.ROAD)}}function vA(t,e,n,i,r,s,o,a=[]){for(const l of e){if(l.stairs){xA(t,l,i,a,o);continue}const c=l.width/2,h=l.n,f=new Float32Array(h),d=new Float32Array(h),m=new Float32Array(h),_=new Float32Array(h),v=new Float32Array(h);for(let M=0;M<h;M++){const S=Math.max(0,M-1),E=Math.min(h-1,M+1);let b=l.xs[E]-l.xs[S],T=l.zs[E]-l.zs[S];const w=Math.hypot(b,T)||1;b/=w,T/=w,f[M]=l.xs[M]-T*c,d[M]=l.zs[M]+b*c,m[M]=l.xs[M]+T*c,_[M]=l.zs[M]-b*c,v[M]=l.ys[M]-n.h(l.xs[M],l.zs[M])}const p=l.kind==="minor"?.9:1.4,u=l.kind==="ramp"||l.kind==="bridge"||l.kind==="express";let g=o.range(0,10),x=o.range(0,20),y=1;for(let M=0;M<h-1;M++){if(l.hidden&&(l.hidden[M]||l.hidden[M+1]))continue;const S=l.ys[M]+.06,E=l.ys[M+1]+.06,b=l.cum[M],T=l.cum[M+1];t.quad(f[M],S,d[M],f[M+1],E,d[M+1],m[M+1],E,_[M+1],m[M],S,_[M],i.deck,b,T,c,-c,c,Q.ROAD);const w=Math.max(v[M],v[M+1]);if(w>1.1||u){const D=l.glow&&w>2,A=D?1.05:.15,I=D?Q.BARRIER:Q.PLAIN,F=D?i.barrier:i.side;if(t.quad(f[M],S-p,d[M],f[M+1],E-p,d[M+1],f[M+1],E+A,d[M+1],f[M],S+A,d[M],F,b,T,-p,A,0,I),t.quad(m[M+1],E-p,_[M+1],m[M],S-p,_[M],m[M],S+A,_[M],m[M+1],E+A,_[M+1],F,T,b,-p,A,0,I),t.quad(f[M],S-p,d[M],m[M],S-p,_[M],m[M+1],E-p,_[M+1],f[M+1],E-p,d[M+1],it(i.side,.6),0,1,0,1,0,Q.PLAIN),D){const U=(m[M]-f[M])/l.width*.35,W=(_[M]-d[M])/l.width*.35,N=(m[M+1]-f[M+1])/l.width*.35,k=(_[M+1]-d[M+1])/l.width*.35;t.quad(f[M+1]+N,E,d[M+1]+k,f[M]+U,S,d[M]+W,f[M]+U,S+A,d[M]+W,f[M+1]+N,E+A,d[M+1]+k,it(i.side,.9),0,1,0,1,0,Q.PLAIN),t.quad(m[M]-U,S,_[M]-W,m[M+1]-N,E,_[M+1]-k,m[M+1]-N,E+A,_[M+1]-k,m[M]-U,S+A,_[M]-W,it(i.side,.9),0,1,0,1,0,Q.PLAIN)}}const C=T-b;if(g+=C,v[M]>3.2&&g>(l.kind==="bridge"?1e9:22)){g=0;const D=n.h(l.xs[M],l.zs[M]),A=.8+l.width*.07;r.push({x:l.xs[M],z:l.zs[M],y0:Math.min(D,0)-2,y1:l.ys[M]-p,r:A}),l.width>11&&v[M]>8&&(r.push({x:(l.xs[M]+f[M])/2,z:(l.zs[M]+d[M])/2,y0:Math.min(D,0)-2,y1:l.ys[M]-p,r:A*.8}),r.push({x:(l.xs[M]+m[M])/2,z:(l.zs[M]+_[M])/2,y0:Math.min(D,0)-2,y1:l.ys[M]-p,r:A*.8}))}if(x+=C,x>(l.kind==="minor"?34:26)){x=0,y=-y;const D=y>0?f[M]:m[M],A=y>0?d[M]:_[M];if(s.push(D,l.ys[M]+(l.kind==="minor"?5:7.5),A),l.kind!=="minor"){const I=y>0?m[M]:f[M],F=y>0?_[M]:d[M];s.push(I,l.ys[M]+7.5,F)}}}}}function xA(t,e,n,i,r){const s=e.width/2,o={r:.5,g:.47,b:.42};let a=r.range(0,8),l=1;for(let c=0;c<e.n-1;c++){const h=Math.max(0,c-1),f=Math.min(e.n-1,c+2);let d=e.xs[f]-e.xs[h],m=e.zs[f]-e.zs[h];const _=Math.hypot(d,m)||1;d/=_,m/=_;const v=c+1,p=Math.max(0,v-1),u=Math.min(e.n-1,v+1);let g=e.xs[u]-e.xs[p],x=e.zs[u]-e.zs[p];const y=Math.hypot(g,x)||1;g/=y,x/=y;const M=e.ys[c]+.12,S=e.ys[v]+.12,E=e.xs[c]-m*s,b=e.zs[c]+d*s,T=e.xs[c]+m*s,w=e.zs[c]-d*s,C=e.xs[v]-x*s,D=e.zs[v]+g*s,A=e.xs[v]+x*s,I=e.zs[v]-g*s;t.quad(E,M,b,C,S,D,A,S,I,T,M,w,o,e.cum[c],e.cum[v],s,-s,s,Q.STEPS),t.quad(E,M-.4,b,C,S-.4,D,C,S+.7,D,E,M+.7,b,it(n.side,.85),e.cum[c],e.cum[v],0,1.1,0,Q.PLAIN),t.quad(A,S-.4,I,T,M-.4,w,T,M+.7,w,A,S+.7,I,it(n.side,.85),e.cum[v],e.cum[c],0,1.1,0,Q.PLAIN),t.quad(C,S-.4,D,E,M-.4,b,E,M+.7,b,C,S+.7,D,it(n.side,.7),0,1,0,1,0,Q.PLAIN),t.quad(T,M-.4,w,A,S-.4,I,A,S+.7,I,T,M+.7,w,it(n.side,.7),0,1,0,1,0,Q.PLAIN),a+=e.cum[v]-e.cum[c],a>13&&(a=0,l=-l,i.push(l>0?E:T,M+2.6,l>0?b:w))}}function Wa(t,e,n,i=0){for(const r of t)if((e-r.x)**2+(n-r.z)**2<(r.r+i)**2)return!1;return!0}function Wc(t,e,n,i,r,s,o=900){for(let a=0;a<o;a+=4){const l=e+i*a,c=n+r*a;if(t.d(l,c)>s)return[l,c]}return null}const _A={0:{arch:["朝天门大桥","菜园坝大桥","白沙沱大桥"],cable2:["东水门大桥","大佛寺大桥","李家沱大桥"],cable1:["石板坡大桥","鹅公岩大桥","长江复线桥"]},1:{cable1:["千厮门大桥","石门大桥","嘉悦大桥"],cable2:["嘉华大桥","双碑大桥","渝澳大桥"],arch:["嘉陵江大桥","高家花园大桥","马家岩大桥"]}},yA={0:["arch","cable2","cable1"],1:["cable1","cable2","arch"]};function MA(t,e,n,i,r,s,o){const a=t.rivers.filter(p=>!p.colorOnly),l=[];if(e.bridges<=0)return l;const c={},h=(p,u)=>{const g=`${p}${u}`;return c[g]=(c[g]??-1)+1,_A[p][u][c[g]%3]};let f=0;if(o){const p=a.find(u=>u.tag===1);if(p){const u=Gc(p.pts,p.cum,o.x,o.z),g=t.tip??t.cbd[0],x=Dr(p.pts,p.cum,u.s+40),y=Dr(p.pts,p.cum,u.s-40),M=Math.hypot(x.x-g[0],x.z-g[1])<Math.hypot(y.x-g[0],y.z-g[1])?1:-1;for(const S of[125,105,150,175,205]){const E=ag(t,p,u.s+M*S,"cable1",s);if(E){E.name=h(1,"cable1"),E.tag=1,l.push(E),s.push({x:E.mid[0],z:E.mid[2],r:125,kind:"bridge"}),f=1;break}}}}const d=a.map(p=>{const u=[];for(let g=0;g<p.len;g+=20){const x=Dr(p.pts,p.cum,g);i(x.x,x.z)&&u.push(g)}return{r:p,s0:u[0]??0,s1:u[u.length-1]??0,L:u.length*20}}),m=d.reduce((p,u)=>p+u.L,0)||1,_={0:r.int(0,1),1:f};for(const p of d){let u=Math.round(e.bridges*p.L/m)-(p.r.tag===1?f:0);if(p===d[d.length-1]&&(u=e.bridges-l.length),u=gt(u,0,e.bridges-l.length),!(!u||p.L<150))for(let g=0;g<u;g++){let x=null;const y=tt(p.s0+60,p.s1-60,(g+.5)/u)+r.range(-25,25),M=yA[p.r.tag][_[p.r.tag]%3];for(const S of[0,45,-45,90,-90])if(x=ag(t,p.r,y+S,M,s),x)break;x&&(_[p.r.tag]++,x.tag=p.r.tag,l.push(x),s.push({x:x.mid[0],z:x.mid[2],r:125,kind:"bridge"}))}}const v=t.tip??t.cbd[0];return l.filter(p=>!p.name).sort((p,u)=>Math.hypot(p.mid[0]-v[0],p.mid[2]-v[1])-Math.hypot(u.mid[0]-v[0],u.mid[2]-v[1])).forEach(p=>p.name=h(p.tag,p.kind)),l}function ag(t,e,n,i,r,s){const o=Dr(e.pts,e.cum,n);if(!Wa(r,o.x,o.z,30))return null;const a=-o.tz,l=o.tx,c=Wc(t,o.x,o.z,a,l,18),h=Wc(t,o.x,o.z,-a,-l,18);if(!c||!h)return null;const f=120,d=[h[0]-a*f,h[1]-l*f],m=[c[0]+a*f,c[1]+l*f],_=Xi([d,m],6),v=Hi(_),p=f,u=v-f,g=t.h(h[0],h[1])+.6,x=t.h(c[0],c[1])+.6,y=F=>Math.max(tt(g,x,F),30+9*Math.sin(Math.PI*F)),M=y(0),S=y(1),E=[],b=new Uint8Array(_.length);let T=0,w=_.length-1,C=-1,D=-1;for(let F=0;F<_.length;F++){const U=F*(v/(_.length-1)),W=t.h(_[F][0],_[F][1]);let N;if(U>=p&&U<=u)N=y((U-p)/(u-p)),T===0&&(T=F),w=F;else{const k=U<p?p-U:U-u;N=(U<p?M:S)-.065*k,W>N+6?b[F]=1:N=Math.max(N,W+.45)}t.d(_[F][0],_[F][1])<0&&(C<0&&(C=F),D=F),E.push(N)}if(C<0)return null;const A=Mr(_,E,15,"bridge",!0,2.2,b),I=Math.floor((C+D)/2);return{path:A,kind:i,name:"",mid:[_[I][0],E[I],_[I][1]],deckA:T,deckB:w,wA:C,wB:D,lat:[-l,a],tag:e.tag}}function SA(t,e,n,i){const r=e.path,s=r.width/2,o=r.xs[r.n-1]-r.xs[0],a=r.zs[r.n-1]-r.zs[0],l=Math.hypot(o,a),c=o/l,h=a/l,f=-h,d=c,m=ve("#dedad2"),_=x=>[r.xs[x],r.ys[x],r.zs[x]],v=r.cum[e.wB]-r.cum[e.wA];if(e.kind==="arch"){const x=ve(i),y=Math.max(0,e.wA-2),M=Math.min(r.n-1,e.wB+2),S=r.cum[y],b=r.cum[M]-S,T=_(Math.floor((y+M)/2)),w=Math.max(3,Math.min(r.ys[y],r.ys[M])-16),C=T[1]+gt(b*.2,30,90),D=30,A=[[],[]];for(let I=0;I<=D;I++){const F=I/D,U=S+F*b,W=r.xs[0]+c*U,N=r.zs[0]+h*U,k=w+(C-w)*(1-(2*F-1)**2);for(let B=0;B<2;B++){const $=B===0?1:-1;A[B].push([W+f*(s+1.6)*$,k,N+d*(s+1.6)*$])}}for(let I=0;I<2;I++){const F=A[I];for(let U=0;U<D;U++)t.beam(F[U][0],F[U][1],F[U][2],F[U+1][0],F[U+1][1],F[U+1][2],2.6,3.4,x,0,Q.PLAIN),t.beam(F[U][0],F[U][1]+1.85,F[U][2],F[U+1][0],F[U+1][1]+1.85,F[U+1][2],.5,.3,x,0,Q.EDGE)}for(let I=1;I<D;I++){const F=I/D,U=S+F*b,W=Math.round(U/(r.len/(r.n-1))),N=r.ys[Math.min(r.n-1,Math.max(0,W))];for(let k=0;k<2;k++){const B=A[k][I],$=k===0?1:-1,ne=r.xs[0]+c*U+f*(s+.4)*$,xe=r.zs[0]+h*U+d*(s+.4)*$;B[1]>N+2?n.push(B[0],B[1]-1.7,B[2],ne,N+.9,xe):B[1]<N-2&&t.beam(B[0],B[1],B[2],ne,N-1.4,xe,1.2,1.2,x,0,Q.PLAIN)}if(A[0][I][1]>N+10&&I%2===0){const k=A[0][I],B=A[1][I];t.beam(k[0],k[1],k[2],B[0],B[1],B[2],1.4,1.6,x,0,Q.PLAIN)}}return}const p=[],u=e.wB-e.wA;e.kind==="cable2"?p.push(e.wA+Math.round(u*.14),e.wB-Math.round(u*.14)):p.push(e.wA+Math.round(u*.32));const g=gt(v*.34,50,125);for(const x of p){const[y,M,S]=_(x),E=-6,b=M+g,T=s+3.5,w=M+g*.45;for(const A of[1,-1])t.beam(y+f*T*A,E,S+d*T*A,y+f*T*A*.9,M-2,S+d*T*A*.9,3.4,3.4,m,0,Q.PLAIN),t.beam(y+f*T*A*.9,M-2,S+d*T*A*.9,y,w,S,3,3,m,0,Q.PLAIN);t.beam(y,w-1.5,S,y,b,S,3.6,3.6,m,0,Q.PLAIN),t.beam(y+f*T*.9,M-2.5,S+d*T*.9,y-f*T*.9,M-2.5,S-d*T*.9,2.5,2.2,m,0,Q.PLAIN),t.beam(y,b,S,y,b+3,S,3.8,3.8,m,0,Q.EDGE);const C=11,D=e.kind==="cable2"?v*.36:v*.62;for(const A of[1,-1])for(let I=1;I<=C;I++){const F=I/C*D,U=r.cum[x]+A*F,W=gt(Math.round(U/r.len*(r.n-1)),0,r.n-1),N=w+(b-w)*(.35+.6*I/C);for(const k of[1,-1])n.push(y,N,S,r.xs[W]+f*(s-.3)*k,r.ys[W]+.8,r.zs[W]+d*(s-.3)*k)}}}function EA(t,e,n,i,r,s,o){const a=[],l=e.interchangeLevels,c=58+l*8;for(let h=0;h<e.interchangeCount;h++){let f=null;for(let v=0;v<320;v++){const p=s.range(0,Math.PI*2),u=Math.sqrt(s.next())*n*.88,g=i[0]+Math.cos(p)*u,x=i[1]+Math.sin(p)*u;if(!r(g,x))continue;const y=t.d(g,x);if(y<c*.55||!Wa(o,g,x,c*1.25))continue;const M=t.h(g,x);let S=0,E=0;for(let A=0;A<12;A++){const I=A/12*Math.PI*2,F=g+Math.cos(I)*c*.85,U=x+Math.sin(I)*c*.85,W=t.h(F,U);S+=(W-M)**2,t.d(F,U)<3&&E++}const b=Math.sqrt(S/12),T=Math.hypot(g-t.cbd[0][0],x-t.cbd[0][1]);let w=0;for(const A of t.def.icHints??[])w=Math.max(w,Math.exp(-((Math.hypot(g-A[0],x-A[1])/260)**2)));const C=t.tip?Math.exp(-((Math.hypot(g-(t.tip[0]+t.cbd[0][0])/2,x-(t.tip[1]+t.cbd[0][1])/2)/(n*.42))**2)):0,D=-b-E*25-(T<n*.3?60:0)-C*70+w*45-Math.abs(y-170)*.03+s.next()*6;(!f||D>f.score)&&(f={x:g,z:x,score:D,g:M})}if(!f)break;let d=-1,m=320;(t.def.icHints??[]).forEach((v,p)=>{const u=Math.hypot(f.x-v[0],f.z-v[1]);u<m&&(m=u,d=p)});const _={x:f.x,z:f.z,r:c,levels:l,ang:s.range(0,Math.PI),g:f.g,paths:[],hint:d};_.paths=wA(t,_,s),a.push(_),o.push({x:_.x,z:_.z,r:c*1.45})}return a}function lg(t,e,n,i=.065){const r=e.length,s=e.map((h,f)=>n(f)),o=new Array(r).fill(0),a=new Uint8Array(r);let l=-1,c=-1;for(let h=0;h<r;h++)s[h]!==null&&(l<0&&(l=h),c=h);for(let h=0;h<r;h++){const f=t.h(e[h][0],e[h][1]),d=s[h];if(d!==null){o[h]=Math.max(d,f+.45);continue}const m=h<l?l:c,_=Math.abs(h-m)*6;let p=s[m]-i*_;f>p+6?a[h]=1:p=Math.max(p,f+.45),o[h]=p}return{y:o,hidden:a}}function wA(t,e,n){const{x:i,z:r,r:s,levels:o,ang:a}=e,l=Math.max(e.g,t.h(i,r)),c=u=>l+8.5+7.2*u,h=[],f=u=>[Math.cos(u),Math.sin(u)],d=(u,g,x,y,M)=>{const S=f(u);let E=-x,b=x;for(let A=0;A<=x;A+=6)if(t.d(i+S[0]*A,r+S[1]*A)<10){b=A-6;break}for(let A=0;A>=-x;A-=6)if(t.d(i+S[0]*A,r+S[1]*A)<10){E=A+6;break}const T=[];for(let A=E;A<=b;A+=6)T.push([i+S[0]*A,r+S[1]*A]);const{y:w,hidden:C}=lg(t,T,A=>Math.abs(E+A*6)<=M?g:null),D=Mr(T,w,y,"express",!0,2.4,C);return h.push(D),{pa:D,d:S}},m=c(0),_=c(o-1),v=d(a,m,s*3.1,13,s*.75),p=d(a+Math.PI/2,_,s*3.1,13,s*.75);o>=4&&d(a+Math.PI/4,c(Math.floor((o-1)/2)),s*2.3,11,s*.6);for(let u=0;u<4;u++){const g=a+Math.PI/4+u*Math.PI/2,x=[i+Math.cos(g)*s*.6,r+Math.sin(g)*s*.6],y=s*.3,M=Math.cos(g-a)>=0?1:-1,S=Math.cos(g-a-Math.PI/2)>=0?1:-1,E=[i+v.d[0]*M*s*1.05,r+v.d[1]*M*s*1.05],b=[i+p.d[0]*S*s*1.05,r+p.d[1]*S*s*1.05],T=Math.atan2(E[1]-x[1],E[0]-x[0]);let C=Math.atan2(b[1]-x[1],b[0]-x[0])-T;for(;C<=0;)C+=Math.PI*2;C<Math.PI&&(C-=Math.PI*2);const D=[E];for(let k=1;k<=5;k++){const B=T+C*k/6;D.push([x[0]+Math.cos(B)*y,x[1]+Math.sin(B)*y])}D.push(b);const A=Xi(M_(D,8),6),I=u%2===0?m:c(Math.min(o-1,1)),F=u%2===0?_:c(Math.max(0,o-2)),U=A.length,W=A.map((k,B)=>tt(I,F,lt(0,1,B/(U-1)))),N=A.map(k=>t.h(k[0],k[1]));for(let k=0;k<U;k++)W[k]=Math.max(W[k],N[k]+.5);h.push(Mr(A,W,8,"ramp",!0,1.6))}if(o>=3){const u=[],g=a-.35+n.range(-.2,.2),x=a+Math.PI*.85,y=s*1.12;for(let F=g;F<=x;F+=6/y)u.push([i+Math.cos(F)*y,r+Math.sin(F)*y]);const M=u[0],S=u[u.length-1],E=[Math.sin(g),-Math.cos(g)],b=[-Math.sin(x),Math.cos(x)],T=[],w=[];for(let F=120;F>0;F-=6)T.push([M[0]+E[0]*F,M[1]+E[1]*F]);for(let F=6;F<=120;F+=6)w.push([S[0]+b[0]*F,S[1]+b[1]*F]);const C=[...T,...u,...w],D=c(o-2)+3.6,{y:A,hidden:I}=lg(t,C,F=>F>=T.length&&F<T.length+u.length?D:null,.07);h.push(Mr(C,A,9,"ramp",!0,1.6,I))}if(o>=5){const u=a+Math.PI+.55,g=[i+Math.cos(u)*s*1.42,r+Math.sin(u)*s*1.42],x=s*.33,y=1.75,M=[],S=[],E=Math.ceil(y*Math.PI*2*x/6),b=u+Math.PI,T=t.h(g[0],g[1])+1,w=c(o-1)+7;for(let U=0;U<=E;U++){const W=b+U/E*y*Math.PI*2;M.push([g[0]+Math.cos(W)*x,g[1]+Math.sin(W)*x]),S.push(tt(T,w,U/E))}const C=M[M.length-1],D=[i-p.d[0]*s*1.5,r-p.d[1]*s*1.5],A=Xi([C,[(C[0]+D[0])/2+(g[0]-i)*.2,(C[1]+D[1])/2+(g[1]-r)*.2],D],6),I=Xi(Va(A,2),6);for(let U=1;U<I.length;U++)M.push(I[U]),S.push(tt(w,_,U/(I.length-1)));const F=M.map(U=>t.h(U[0],U[1]));for(let U=0;U<M.length;U++)S[U]=Math.max(S[U],F[U]+.5);h.push(Mr(M,S,8,"ramp",!0,1.6))}return h}const TA={"轨道 2 号线":"#1f9a55","轨道 3 号线":"#2b7fe0","轨道 6 号线":"#f07fb0"};function cg(t,e,n,i,r=!1){const s=t.length,o=new Float32Array(s),a=new Float32Array(s),l=new Float32Array(s),c=new Float32Array(s);for(let h=0;h<s;h++)o[h]=t[h][0],l[h]=t[h][1],a[h]=e[h],h&&(c[h]=c[h-1]+Math.hypot(o[h]-o[h-1],a[h]-a[h-1],l[h]-l[h-1]));return{xs:o,ys:a,zs:l,n:s,cum:c,len:c[s-1],hidden:n,name:i,color:TA[i]??"#d23f3f",closed:r,through:-1,stations:[]}}function bA(t,e,n,i,r,s,o){const a=[];if(e.monorailLines<=0)return a;const l=t.rivers.filter(d=>!d.colorOnly),c=l.find(d=>d.tag===1)??l[0];if(c){let d=null;for(const m of[1,-1]){const _=Xi(E_(c.pts,m*(c.hw*t.riverWidth+44)),6),v=o.filter(u=>u.kind!=="bridge"),p=ya(_,(u,g)=>r(u,g)&&t.d(u,g)>12&&Wa(v,u,g,8),300);for(const u of p)(!d||Hi(u)>Hi(d))&&(d=u)}if(d){const m=Xi(Va(d,2),6),_=w_(t,m,p=>t.h(m[p][0],m[p][1])+11,7.5,7),v=cg(m,_,new Uint8Array(m.length),"轨道 2 号线");a.push(v)}}const h=(d,m,_,v)=>{const p=[Math.cos(d),Math.sin(d)],u=[],g=s.range(0,6);for(let b=-_;b<=_;b+=6){const T=Math.sin(b*.0045+g)*v;u.push([i[0]+p[0]*b-p[1]*T,i[1]+p[1]*b+p[0]*T])}const x=ya(u,(b,T)=>r(b,T)&&Wa(o,b,T,5),300);if(!x.length)return;x.sort((b,T)=>Hi(T)-Hi(b));const y=x[0],M=b=>{const T=t.h(y[b][0],y[b][1]),w=t.d(y[b][0],y[b][1]);return Math.max(T+12,w<30?38:-1e9)},{y:S,hidden:E}=hA(t,y,.055,M,7);a.push(cg(y,S,E,m))},f=c?Math.atan2(c.pts[c.pts.length-1][1]-c.pts[0][1],c.pts[c.pts.length-1][0]-c.pts[0][0]):0;e.monorailLines>=2&&h(f+Math.PI/2+s.range(-.35,.35),"轨道 3 号线",n*.98,70),e.monorailLines>=3&&h(f+s.range(-.3,.3)+.15,"轨道 6 号线",n*.95,110);for(const d of a)d.stations=[.18,.5,.82].map(m=>{let _=Math.floor(m*(d.n-1));for(;_<d.n-1&&d.hidden[_];)_++;return _});if(e.throughBuilding&&a[0]){const d=a[0],m=(v,p)=>{let u=-1,g=-1e9;const x=Math.floor(d.n*.18),y=Math.floor(d.n*.82);for(let M=x;M<y;M++){if(d.hidden[Math.max(0,M-4)]||d.hidden[M]||d.hidden[Math.min(d.n-1,M+4)])continue;const S=t.h(d.xs[M],d.zs[M]),E=d.ys[M]-S;if(E<6||E>34||t.d(d.xs[M],d.zs[M])<14||d.stations.some(I=>Math.abs(I-M)<14))continue;const b=Math.max(0,M-5),T=Math.min(d.n-1,M+5);if(Math.hypot(d.xs[T]-d.xs[b],d.zs[T]-d.zs[b])/(d.cum[T]-d.cum[b]||1)<v)continue;const C=t.footprint(d.xs[M],d.zs[M],17,12,Math.atan2(d.zs[T]-d.zs[b],d.xs[T]-d.xs[b])).min,D=d.ys[M]-C;if(D<9||D>p)continue;const A=Math.min(1.2,t.slope(d.xs[M],d.zs[M],8))*3-Math.abs(D-17)*2.5-Math.abs(M-d.n*.45)*.05;A>g&&(g=A,u=M)}return u};let _=m(.97,36);_<0&&(_=m(.93,52)),_<0&&(_=m(.85,72)),d.through=_}return a}function AA(t,e,n){const i=ve("#bdb8ae"),r=ve("#a8a39a");let s=0;for(let a=0;a<n.n-1;a++){if(n.hidden[a]||n.hidden[a+1])continue;t.beam(n.xs[a],n.ys[a]-1.1,n.zs[a],n.xs[a+1],n.ys[a+1]-1.1,n.zs[a+1],1.7,2.2,i,0,Q.PLAIN),s+=n.cum[a+1]-n.cum[a];const l=e.h(n.xs[a],n.zs[a]);if(s>26&&n.ys[a]-l>3.5){s=0;const c=n.xs[a+1]-n.xs[a],h=n.zs[a+1]-n.zs[a],f=Math.hypot(c,h)||1,d=-h/f,m=c/f;t.box(n.xs[a],n.zs[a],Math.atan2(h,c),.75,.75,Math.min(l,0)-1,n.ys[a]-2.6,r,0,Q.PLAIN,{top:!1}),t.beam(n.xs[a]+d*1.8,n.ys[a]-2.9,n.zs[a]+m*1.8,n.xs[a]-d*1.8,n.ys[a]-2.9,n.zs[a]-m*1.8,1.4,.9,r,0,Q.PLAIN,!0)}}const o=ve("#8fa3b3");for(const a of n.stations){if(a===n.through)continue;const l=Math.max(0,a-4),c=Math.min(n.n-1,a+4),h=Math.atan2(n.zs[c]-n.zs[l],n.xs[c]-n.xs[l]),f=n.ys[a],d=n.xs[a],m=n.zs[a],_=Math.cos(h),v=Math.sin(h),p=(g,x)=>[d+g*_-x*v,m+g*v+x*_];t.box(d,m,h,26,7,f-4.4,f-3.4,it(o,.7),0,Q.PLAIN,{bottom:!0});for(const g of[1,-1]){const[x,y]=p(0,g*4.4);t.box(x,y,h,26,2.2,f-3.4,f-1.6,ve("#9a948a"),0,Q.PLAIN);const[M,S]=p(0,g*6.7);t.box(M,S,h,26,.3,f-1.6,f+5.6,o,500+a,Q.GLASS,{vBase:f-1.6})}t.box(d,m,h,27,7.8,f+5.6,f+6.6,ve("#6d7278"),0,Q.PLAIN,{bottom:!0}),t.box(d,m,h,27.2,8,f+6.6,f+6.9,ve(n.color),0,Q.EDGE);const u=e.h(d,m);f-u>4&&t.box(d,m,h,4,3,u-1,f-4.4,r,0,Q.PLAIN,{top:!1})}}function CA(t,e,n,i,r,s){if(!e.cableCar)return null;const o=t.rivers.filter(h=>!h.colorOnly),a=o.find(h=>h.tag===0)??o[0];if(!a)return null;let l=null,c=-1e9;for(let h=100;h<a.len-100;h+=25){const f=Dr(a.pts,a.cum,h);if(!i(f.x,f.z)||!Wa(s,f.x,f.z,60))continue;const d=-f.tz,m=f.tx,_=Wc(t,f.x,f.z,d,m,38),v=Wc(t,f.x,f.z,-d,-m,38);if(!_||!v)continue;const p=Math.hypot(f.x-n[0],f.z-n[1]),u=-Math.abs(p-260)*.2+(t.h(_[0],_[1])+t.h(v[0],v[1]))*.08+r.next()*8;if(u>c){c=u;const g=t.h(v[0],v[1])+10,x=t.h(_[0],_[1])+10;l={a:[v[0],g,v[1]],b:[_[0],x,_[1]],lat:[-m,d],sag:0}}}if(l){const h=Math.hypot(l.b[0]-l.a[0],l.b[2]-l.a[2]);l.sag=h*.045,s.push({x:l.a[0],z:l.a[2],r:22},{x:l.b[0],z:l.b[2],r:22})}return l}function jc(t,e,n){const i=tt(t.a[0],t.b[0],e)+t.lat[0]*n,r=tt(t.a[2],t.b[2],e)+t.lat[1]*n,s=tt(t.a[1],t.b[1],e)-t.sag*4*e*(1-e);return[i,s,r]}function RA(t,e,n,i){const r=ve("#cfc6b5"),s=Math.atan2(n.b[2]-n.a[2],n.b[0]-n.a[0]);for(const a of[n.a,n.b]){const l=e.h(a[0],a[2]);t.box(a[0],a[2],s,9,7,l-1,a[1]+1.5,r,77,Q.OLD,{vBase:l}),t.gable(a[0],a[2],s,9,7,a[1]+1.5,3,1,ve("#3c3f44"),0)}const o=40;for(const a of[2.4,-2.4])for(let l=0;l<o;l++){const c=jc(n,l/o,a),h=jc(n,(l+1)/o,a);i.push(c[0],c[1],c[2],h[0],h[1],h[2])}}const Ei={uNight:{value:0},uTime:{value:0},uHour:{value:18.75},uNeon:{value:.7},uLit:{value:.6},uWinWarm:{value:new Ee("#ffc27a")},uWinCool:{value:new Ee("#d6e4ff")},uNeonA:{value:new Ee("#ff4f8b")},uNeonB:{value:new Ee("#3ee6ff")},uNeonC:{value:new Ee("#ffb13b")},uEdge:{value:new Ee("#5fb7ff")},uGold:{value:new Ee("#ffb44a")},uLamp:{value:new Ee("#ffa550")},uUrbanGlow:{value:new Ee("#ff9a50")},uStone:{value:new Ee("#8a8175")}},PA=`
uniform float uNight;
uniform float uTime;
uniform float uHour;
uniform float uNeon;
uniform float uLit;
uniform vec3 uWinWarm;
uniform vec3 uWinCool;
uniform vec3 uNeonA;
uniform vec3 uNeonB;
uniform vec3 uNeonC;
uniform vec3 uEdge;
uniform vec3 uGold;
uniform vec3 uLamp;
varying vec2 vFacadeUV; flat varying vec2 vFacadeInfo;
float fhash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float fbox(vec2 f, vec2 a, vec2 b) {
  vec2 s = step(a, f) * step(f, b);
  return s.x * s.y;
}
float aaOf(vec2 cell, float k) {
  vec2 fw = fwidth(cell);
  return clamp(1.0 - max(fw.x, fw.y) * k, 0.0, 1.0);
}
float handDist(vec2 p, float angle, float len) {
  vec2 axis = vec2(sin(angle), cos(angle));
  return length(p - axis * clamp(dot(p, axis), -0.10, len));
}
// 霓虹强度门限：每栋楼/每条灯带有固定的排位，霓虹滑杆越高点亮越多（实时，无需重建）
float neonGate(float seed, float base) {
  return step(fract(seed * 0.61803 + 0.137), base + (1.0 - base) * uNeon);
}
vec3 neonPal(float t) {
  t = fract(t);
  vec3 c = mix(uNeonA, uNeonB, smoothstep(0.0, 0.33, t));
  c = mix(c, uNeonC, smoothstep(0.33, 0.66, t));
  return mix(c, uNeonA, smoothstep(0.66, 1.0, t));
}
`,LA=`
vec3 fEm = vec3(0.0);
float fGlass = 0.0;
{
  // 每个面共享相同的种子和类型。禁用透视插值，防止浮点微差让窗光在镜头转动时闪烁。
  float ft = vFacadeInfo.y;
  vec2 fu = vFacadeUV;
  float fs = vFacadeInfo.x;
  if (ft == 1.0 || ft == 14.0 || ft == 10.0 || ft == 3.0) {
    // —— 住宅 / 老楼 / 洪崖洞 / 吊脚楼：窗格 ——
    bool isRes = ft == 1.0;
    vec2 cs = isRes ? vec2(3.3, 3.0) : ft == 14.0 ? vec2(3.9, 3.2) : ft == 10.0 ? vec2(2.6, 3.4) : vec2(2.8, 3.1);
    vec2 cell = fu / cs;
    vec2 id = floor(cell);
    vec2 f = fract(cell);
    float aa = aaOf(cell, 1.1);
    float h = fhash(id + fs * 0.731);
    float colH = fhash(vec2(id.x * 1.37, fs * 0.21));
    // 阳台列：落地门窗 + 栏板
    float balc = isRes ? step(colH, 0.3) : 0.0;
    vec2 wa = ft == 3.0 ? vec2(0.25, 0.35) : vec2(0.22, 0.34);
    vec2 wb = ft == 3.0 ? vec2(0.75, 0.8) : vec2(0.78, 0.84);
    wa = mix(wa, vec2(0.12, 0.14), balc);
    wb = mix(wb, vec2(0.88, 0.88), balc);
    vec2 fw = clamp(fwidth(cell) * 0.46, vec2(0.001), vec2(0.25));
    vec2 coverage = smoothstep(wa - fw, wa + fw, f) * (1.0 - smoothstep(wb - fw, wb + fw, f));
    float win = coverage.x * coverage.y;
    float avgWin = ft == 3.0 ? 0.2 : isRes ? 0.34 : 0.28;
    win = mix(avgWin, win, aa);
    float ratio = ft == 10.0 ? 0.92 : ft == 3.0 ? 0.45 + uLit * 0.45 : uLit;
    float lit = mix(ratio, step(h, ratio), aa);
    vec3 wc = mix(uWinWarm, uWinCool, step(0.8, fhash(id.yx * 1.7 + fs)));
    if (ft == 10.0 || ft == 3.0) wc = mix(uWinWarm, uGold, 0.5);
    float glassTint = ft == 3.0 ? 0.55 : 0.82;
    vec3 wall = diffuseColor.rgb;
    // 竖向色带（每 4-6 开间一条深色/赭色竖向线脚）
    float accentOn = isRes ? step(0.45, fract(fs * 0.37)) : 0.0;
    float period = 4.0 + floor(fract(fs * 0.91) * 3.0);
    float accent = accentOn * step(mod(id.x + floor(fs), period), 0.5) * aa;
    wall = mix(wall, wall * vec3(0.74, 0.66, 0.6), accent);
    diffuseColor.rgb = mix(wall, vec3(0.1, 0.13, 0.17), win * glassTint);
    if (ft == 3.0) {
      // 木板竖纹与白色夹壁
      float plank = step(0.5, fract(fu.x * 1.4));
      diffuseColor.rgb *= 0.9 + 0.1 * plank * aa;
      float plaster = step(0.62, fract(fu.y / 3.1)) * (1.0 - win);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.74, 0.66), plaster * 0.55 * aa);
    }
    // 楼层线脚
    float slab = step(f.y, 0.075) * aa;
    diffuseColor.rgb = mix(diffuseColor.rgb, wall * 1.12 + 0.025, slab * (ft == 3.0 ? 0.0 : 0.7));
    // 阳台栏板
    float rail = balc * step(0.14, f.y) * step(f.y, 0.42) * step(0.1, f.x) * step(f.x, 0.9) * aa;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.81, 0.8), rail * 0.7);
    // 空调外机
    float ac = isRes ? (1.0 - balc) * step(0.5, fhash(id * 0.71 + fs)) * fbox(f, vec2(0.82, 0.1), vec2(0.97, 0.3)) * aa : 0.0;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.72, 0.7), ac * 0.85);
    if (ft == 14.0) {
      // 老楼：墙面水渍
      float grime = fhash(vec2(floor(fu.x * 0.8), fs)) * (1.0 - smoothstep(0.0, 14.0, fu.y));
      diffuseColor.rgb *= 1.0 - 0.18 * grime;
    }
    float k = ft == 10.0 ? 1.45 : ft == 3.0 ? 1.25 : 1.0;
    fEm = win * lit * wc * uNight * (0.38 + 0.55 * fhash(id + 3.3)) * k * (1.0 - rail * 0.55);
    fGlass = win * 0.35 * aa;
  } else if (ft == 2.0 || ft == 4.0) {
    // —— 玻璃幕墙：竖梃 + 层间窗槛墙，白天反射天空，夜间按整层/分区亮灯 ——
    vec2 cell = fu / vec2(1.5, 4.0);
    vec2 f = fract(cell);
    float aa = aaOf(cell, 1.2);
    float sv = fract(fs * 0.173);
    float spanH = sv < 0.5 ? 0.24 : 0.12;
    vec2 fw = clamp(fwidth(cell) * 0.5, vec2(0.001), vec2(0.32));
    vec2 bar = vec2(0.07, spanH);
    vec2 dist = abs(fract(cell - bar * 0.5 + 0.5) - 0.5);
    vec2 gap = smoothstep(bar * 0.5 - fw, bar * 0.5 + fw, dist);
    float frame = 1.0 - gap.x * gap.y;
    frame = mix(0.07 + spanH, frame, aa);
    vec3 base = diffuseColor.rgb;
    float fl = fhash(vec2(floor(fu.y / 4.0), fs));
    vec3 glassC = base * (0.62 + 0.12 * fl);
    vec3 frameC = sv < 0.5 ? base * 1.18 + 0.05 : base * 0.5;
    diffuseColor.rgb = mix(glassC, frameC, frame * 0.85);
    diffuseColor.rgb *= mix(1.0, 0.42, uNight);
    fGlass = (1.0 - frame) * 0.95;
    // 写字楼夜景：以"层"为单位成片亮灯（横向灯带），少量分区熄灯
    vec2 zc = fu / vec2(8.0, 4.0);
    vec2 bid = floor(zc);
    float za = aaOf(zc, 1.0);
    float floorRatio = fhash(vec2(bid.y * 0.71, fs * 1.7));
    float zoneH = fhash(vec2(bid.y * 1.3, bid.x * 0.37) + fs * 0.37);
    float r = uLit * 0.99;
    float room = fhash(floor(fu / vec2(3.0, 4.0)) + fs);
    float floorOn = step(floorRatio, r);
    float zoneOn = step(zoneH, mix(0.15, 0.84, floorOn));
    float lit = mix(r * 0.75, zoneOn * mix(0.24, 1.02, smoothstep(0.08, 0.65, room)), za);
    float ceil = mix(0.8, 0.55 + 0.45 * smoothstep(0.25, 0.95, f.y), aa);
    vec3 officeC = mix(uWinCool, uWinWarm, 0.35 + 0.55 * step(0.6, fhash(bid + 7.1)));
    fEm = (1.0 - frame) * lit * officeC * uNight * 0.78 * ceil;
    if (ft == 4.0) {
      // LED 媒体立面（重庆两江四岸灯光秀）
      float ledOn = neonGate(fs, 0.0) * uNight * smoothstep(0.0, 0.85, uNeon);
      float m = floor(fract(fs * 0.137) * 3.0);
      float t;
      if (m < 0.5) t = fu.y * 0.011 - uTime * 0.12 + fs;
      else if (m < 1.5) t = fu.x * 0.018 + fu.y * 0.004 + uTime * 0.16;
      else t = fhash(vec2(floor(fu.y / 16.0), floor(uTime * 0.5))) + fu.x * 0.006;
      vec2 pcell = fu / vec2(1.2, 1.2);
      float pix = mix(0.55, fbox(fract(pcell), vec2(0.15), vec2(0.85)), aaOf(pcell, 1.0));
      float wave = 0.55 + 0.45 * sin(fu.y * 0.09 - uTime * 1.3 + fu.x * 0.03);
      vec3 led = neonPal(t) * (0.58 + 1.5 * uNeon) * pix * wave;
      // 媒体幕墙保留玻璃竖梃，近景能看到发光像素与楼层分隔。
      led *= (1.0 - 0.55 * frame) * (0.8 + 0.2 * sin(fu.x * 2.0));
      if (fs > 1999.0 && fs < 2200.0) led = mix(uEdge, uWinCool, wave) * (0.2 + wave) * (1.0 - frame);
      fEm = mix(fEm, led + fEm * 0.2, ledOn);
      diffuseColor.rgb *= 1.0 - 0.5 * ledOn;
    }
  } else if (ft == 5.0) {
    // —— 裙楼商铺 ——
    vec2 fw = fwidth(fu);
    float aa = clamp(1.0 - max(fw.x, fw.y) * 0.35, 0.0, 1.0);
    float shop = step(fu.y, 4.2) * step(0.0, fu.y);
    vec2 sc = fract(fu / vec2(5.0, 4.2));
    float sw = fbox(sc, vec2(0.08, 0.04), vec2(0.92, 0.72)) * shop;
    sw = mix(shop * 0.6, sw, aa);
    float signBand = step(3.2, fu.y) * step(fu.y, 4.2);
    float slit = step(0.72, fract(fu.y / 3.0)) * step(4.2, fu.y) * aa;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.08, 0.08, 0.09), max(sw * 0.8, slit * 0.7));
    fEm = sw * uWinWarm * uNight * 1.1 + signBand * neonPal(fhash(vec2(floor(fu.x / 5.0), fs))) * uNight * (0.35 + 1.1 * uNeon);
    fEm += slit * uLamp * uNight * 0.12;
  } else if (ft == 7.0) {
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.55, 0.25), 0.6);
    fEm = uGold * (uNight * 1.5 + 0.04);
  } else if (ft == 8.0) {
    // 楼顶光环 / 塔尖：按排位随霓虹滑杆点亮
    fEm = uEdge * uNight * 1.15 * neonGate(fs, 0.35);
  } else if (ft == 15.0) {
    // 轮廓灯：楼体竖向金色/彩色灯带，部分带上行追光
    float g = neonGate(fs, 0.2);
    vec3 c = mix(mix(uGold, vec3(1.0, 0.93, 0.8), 0.35), uEdge, step(0.82, fract(fs * 3.7)));
    float chase = step(0.66, fract(fs * 5.3)) * pow(0.5 + 0.5 * sin(fu.y * 0.07 - uTime * 1.8 + fs), 6.0);
    fEm = c * uNight * g * (1.1 + 1.4 * chase);
    diffuseColor.rgb = mix(diffuseColor.rgb, c * 0.6, g * uNight * 0.5);
  } else if (ft == 16.0) {
    // 来福士水晶连廊：菱形网架 + 空中雨林的暖绿灯光
    vec2 q = vec2(fu.x + fu.y, fu.x - fu.y) / 4.6;
    vec2 f = fract(q);
    float aa = aaOf(q, 1.2);
    float lat = mix(0.18, max(step(f.x, 0.09), step(f.y, 0.09)), aa);
    vec3 glassC = vec3(0.42, 0.52, 0.58);
    diffuseColor.rgb = mix(glassC, vec3(0.9, 0.92, 0.93), lat * 0.8);
    diffuseColor.rgb *= mix(1.0, 0.5, uNight);
    fGlass = (1.0 - lat) * 0.9;
    float leaf = fhash(floor(fu / vec2(7.0, 5.0)) + fs);
    vec3 inside = mix(vec3(1.0, 0.8, 0.5), vec3(0.55, 0.95, 0.62), smoothstep(0.35, 0.9, leaf));
    fEm = (1.0 - lat) * inside * uNight * 0.75 + lat * uEdge * uNight * 0.55 * neonGate(fs, 0.3);
  } else if (ft == 17.0) {
    // 堡坎：条石错缝砌筑，水渍与夜间泛光
    vec2 q = fu / vec2(1.5, 0.75);
    q.x += step(1.0, mod(floor(q.y), 2.0)) * 0.5;
    vec2 f = fract(q);
    vec2 id = floor(q);
    float aa = aaOf(q, 1.1);
    float joint = mix(0.14, max(step(f.x, 0.05), step(f.y, 0.09)), aa);
    float tone = mix(1.0, 0.86 + 0.24 * fhash(id + fs), aa);
    diffuseColor.rgb *= tone * (1.0 - joint * 0.32);
    float streak = smoothstep(0.55, 1.0, fhash(vec2(floor(fu.x * 0.9), fs))) * smoothstep(0.0, 6.0, fu.y);
    diffuseColor.rgb *= 1.0 - 0.22 * streak;
    fEm = uLamp * uNight * 0.07 * (1.0 - smoothstep(0.0, 9.0, fu.y));
  } else if (ft == 18.0) {
    // 山城步道：石梯踏步 + 两侧条石边沿
    float along = fu.x;
    float ac = fu.y;
    float hw = fs;
    vec2 q = vec2(along / 0.45, 0.0);
    float aa = aaOf(q, 1.0);
    float st = fract(q.x);
    float tread = mix(0.9, 0.78 + 0.28 * smoothstep(0.0, 0.2, st) * (1.0 - smoothstep(0.82, 1.0, st)), aa);
    float edge = step(hw - 0.55, abs(ac));
    diffuseColor.rgb *= tread * (1.0 - edge * 0.25);
    fEm = uLamp * uNight * 0.06;
  } else if (ft == 9.0) {
    float stripe = step(0.5, fract(fu.x * 2.2));
    diffuseColor.rgb *= 0.86 + 0.14 * stripe;
  } else if (ft == 11.0) {
    // —— 路面标线与路灯光斑 ——
    float along = fu.x;
    float ac = fu.y;
    float hw = fs;
    float fwA = fwidth(along);
    float aa = clamp(1.0 - fwA * 0.25, 0.0, 1.0);
    float ed = step(hw - 0.75, abs(ac)) * step(abs(ac), hw - 0.45);
    float cen = step(abs(ac), 0.14) * step(0.45, fract(along / 7.0));
    float lane = step(abs(abs(ac) - hw * 0.5), 0.08) * step(0.6, fract(along / 5.0)) * step(5.0, hw);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.82, 0.8, 0.74), (ed + lane) * aa * 0.7);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.72, 0.28), cen * aa * 0.75);
    float pool = pow(0.5 + 0.5 * cos(along * 6.2831 / 26.0), 5.0);
    fEm = uLamp * uNight * (0.035 + 0.16 * pool) * (1.0 - smoothstep(hw - 0.2, hw, abs(ac)) * 0.5);
    fEm += vec3(0.9, 0.85, 0.7) * (ed + cen) * aa * uNight * 0.05;
  } else if (ft == 12.0) {
    // 高架护栏灯带（细线，避免过曝）
    float strip = smoothstep(0.7, 0.8, fu.y) * (1.0 - smoothstep(0.9, 0.98, fu.y));
    float pulse = 0.8 + 0.2 * sin(fu.x * 0.05 - uTime * 2.0);
    fEm = uEdge * uNight * strip * 1.5 * pulse;
    diffuseColor.rgb = mix(diffuseColor.rgb, uEdge * 0.5, strip * 0.3);
  } else if (ft == 13.0) {
    // 单轨列车：白色车体 + 线路色腰带（顶点色即线路色）
    vec3 lineC = diffuseColor.rgb;
    diffuseColor.rgb = vec3(0.9, 0.91, 0.92);
    float wband = step(1.45, fu.y) * step(fu.y, 2.55);
    vec2 wc = fract(vec2(fu.x / 2.2, 0.0));
    float wmask = wband * step(0.12, wc.x) * step(wc.x, 0.88);
    float stripe = step(0.55, fu.y) * step(fu.y, 1.2) + step(2.75, fu.y) * step(fu.y, 2.95);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.08, 0.1), wmask);
    diffuseColor.rgb = mix(diffuseColor.rgb, lineC, stripe);
    fEm = wmask * mix(uWinCool, uWinWarm, 0.3) * (0.12 + uNight * 1.6) + stripe * lineC * uNight * 0.7;
  } else if (ft == 19.0) {
    // 解放碑四面钟，指针跟随城市时刻，近景保留分钟刻度。
    vec2 p = fu * 2.0 - 1.0;
    float r = length(p);
    float aa = clamp(fwidth(r), 0.003, 0.18);
    float angle = atan(p.x, p.y);
    float dial = 1.0 - smoothstep(0.85 - aa, 0.85 + aa, r);
    float rim = 1.0 - smoothstep(0.96 - aa, 0.96 + aa, r);
    float tick = smoothstep(0.68, 0.7, r) * smoothstep(0.93, 0.99, cos(angle * 12.0));
    float minute = handDist(p, fract(uHour) * 6.283185, 0.68);
    float hour = handDist(p, uHour * 0.523599, 0.46);
    float hand = 1.0 - smoothstep(0.03 - aa, 0.03 + aa, min(hour * 0.76, minute));
    float light = dial * (1.0 - max(tick, hand));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.12, 0.08, 0.04), rim);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.87, 0.62), light);
    fEm = (vec3(1.0, 0.76, 0.39) * light * 0.68 + uGold * (rim - dial) * 0.34) * uNight;
  } else if (ft == 0.0) {
    float g = fhash(floor(fu * 0.5) + fs);
    diffuseColor.rgb *= 0.92 + 0.08 * g;
  }
}
`;function DA(){const t=new Io({vertexColors:!0,roughness:.82,metalness:.04,envMapIntensity:.7});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ei),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aFacade;
varying vec2 vFacadeUV; flat varying vec2 vFacadeInfo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFacadeUV = aFacade.xy; vFacadeInfo = aFacade.zw;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+PA).replace("#include <color_fragment>",`#include <color_fragment>
`+LA).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.1, fGlass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.85, fGlass);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += fEm;`)},t.customProgramCacheKey=()=>"cq-city-v3",t}function NA(){const t=new Io({vertexColors:!0,roughness:.95,metalness:0,envMapIntensity:.3});return t.onBeforeCompile=e=>{e.uniforms.uNight=Ei.uNight,e.uniforms.uUrbanGlow=Ei.uUrbanGlow,e.uniforms.uStone=Ei.uStone,e.uniforms.uLamp=Ei.uLamp,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aUrban;
varying float vUrban;
varying vec3 vWp;
varying vec3 vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vUrban = aUrban;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uNight;
        uniform vec3 uUrbanGlow;
        uniform vec3 uStone;
        uniform vec3 uLamp;
        varying float vUrban;
        varying vec3 vWp;
        varying vec3 vWn;
        float thash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        // 城区陡坎 → 条石堡坎（依等高线方向铺砌）
        vec3 wn = normalize(vWn);
        float steep = (1.0 - smoothstep(0.38, 0.62, wn.y)) * smoothstep(0.15, 0.5, vUrban);
        float wallK = 0.0;
        if (steep > 0.01) {
          vec2 tn = normalize(vec2(-wn.z, wn.x) + 1e-5);
          vec2 q = vec2(dot(vWp.xz, tn), vWp.y) / vec2(1.6, 0.8);
          q.x += step(1.0, mod(floor(q.y), 2.0)) * 0.5;
          vec2 f = fract(q);
          vec2 fw = fwidth(q);
          float aa = clamp(1.0 - max(fw.x, fw.y) * 1.1, 0.0, 1.0);
          float joint = mix(0.14, max(step(f.x, 0.05), step(f.y, 0.09)), aa);
          float tone = mix(1.0, 0.85 + 0.25 * thash(floor(q)), aa);
          vec3 stone = uStone * tone * (1.0 - joint * 0.3);
          float moss = smoothstep(0.55, 0.95, thash(vec2(floor(q.x * 0.4), 3.0))) * 0.35;
          stone = mix(stone, diffuseColor.rgb, moss);
          diffuseColor.rgb = mix(diffuseColor.rgb, stone, steep);
          wallK = steep;
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float gl = vUrban * (0.6 + 0.4 * sin(vWp.x * 0.05) * sin(vWp.z * 0.05));
        totalEmissiveRadiance += uUrbanGlow * uNight * gl * 0.055;
        totalEmissiveRadiance += uLamp * uNight * wallK * 0.05;`)},t.customProgramCacheKey=()=>"cq-terrain-v2",t}const la={uScale:{value:500},uPxMax:{value:26},fogColor:{value:new Ee},fogDensity:{value:4e-4}};function T_(t,e=1.2){return new Bt({uniforms:{...la,uSize:{value:t},uOpacity:{value:1},uPxMin:{value:e}},vertexShader:`
      uniform float uSize;
      uniform float uScale;
      uniform float uPxMax;
      uniform float uPxMin;
      attribute vec3 color;
      varying vec3 vCol;
      varying float vDist;
      varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDist = -mv.z;
        float px = uSize * uScale / max(1.0, -mv.z);
        // 远处缩到最小像素时降低亮度，而不是继续变小导致闪烁
        vFade = clamp(px / uPxMin, 0.25, 1.0);
        gl_PointSize = clamp(px, uPxMin, uPxMax);
        vCol = color;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 fogColor;
      uniform float fogDensity;
      varying vec3 vCol;
      varying float vDist;
      varying float vFade;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p) * 2.0;
        float a = pow(max(0.0, 1.0 - d), 2.2) + 0.6 * pow(max(0.0, 1.0 - d * 2.2), 2.0);
        if (a < 0.003) discard;
        float f = 1.0 - exp(-fogDensity * fogDensity * vDist * vDist);
        gl_FragColor = vec4(vCol * a * uOpacity * vFade * (1.0 - f), 1.0);
      }
    `,transparent:!0,depthWrite:!1,blending:Fc,toneMapped:!1})}const Tp=["重庆欢迎你","山城夜景","洪崖洞","解放碑","8D魔幻城市","重庆火锅","朝天门","来福士","两江四岸","雾都","轻轨2号线","李子坝","江北嘴","南滨路","山城步道","磁器口"],bp=["火锅","小面","串串","茶馆","酒店","麻辣烫","江湖菜","夜宵","旅馆","烧烤","豆花","抄手","老火锅","冰粉","棒棒","歌厅"],Qs=512,Ma=96,Xc=4,Sa=128,fc=448,ld=576,b_="人民解放纪念碑",qc=144;let Gn=null;function ug(t,e,n,i,r,s){t.beginPath(),t.moveTo(e+s,n),t.arcTo(e+i,n,e+i,n+r,s),t.arcTo(e+i,n+r,e,n+r,s),t.arcTo(e,n+r,e,n,s),t.arcTo(e,n,e+i,n,s),t.closePath()}function IA(){if(Gn)return Gn;const t=document.createElement("canvas");t.width=2048,t.height=1024;const e=t.getContext("2d");e.clearRect(0,0,t.width,t.height);const n='"PingFang SC","Hiragino Sans GB","Noto Sans SC","Source Han Sans SC","Microsoft YaHei",sans-serif';return Tp.forEach((i,r)=>{const s=r%Xc*Qs,o=Math.floor(r/Xc)*Ma;e.save(),ug(e,s+6,o+6,Qs-12,Ma-12,10),e.fillStyle="rgba(14,12,18,0.82)",e.fill(),e.lineWidth=4,e.strokeStyle="rgba(255,255,255,0.9)",e.shadowColor="white",e.shadowBlur=10,e.stroke(),e.fillStyle="#ffffff",e.textAlign="center",e.textBaseline="middle";let a=64;for(e.font=`900 ${a}px ${n}`;e.measureText(i).width>Qs-60&&a>20;)a-=2,e.font=`900 ${a}px ${n}`;e.shadowBlur=16,e.fillText(i,s+Qs/2,o+Ma/2+3),e.restore()}),e.save(),e.fillStyle="white",e.textAlign="center",e.textBaseline="middle",e.translate(12,552),e.rotate(-Math.PI/2),e.font="bold 126px STKaiti, KaiTi, "+n,[...b_].forEach((i,r)=>e.fillText(i,qc/2,(r+.5)*qc)),e.restore(),bp.forEach((i,r)=>{const s=r*Sa,o=ld;e.save(),ug(e,s+8,o+8,Sa-16,fc-16,10),e.fillStyle="rgba(14,12,18,0.85)",e.fill(),e.lineWidth=4,e.strokeStyle="#ffffff",e.shadowColor="white",e.shadowBlur=8,e.stroke(),e.fillStyle="#ffffff",e.textAlign="center",e.textBaseline="middle";const a=[...i],l=Math.min(84,Math.floor((fc-60)/a.length)-6);e.font=`900 ${l}px ${n}`,e.shadowBlur=14;const c=a.length*(l+8);a.forEach((h,f)=>e.fillText(h,s+Sa/2,o+fc/2-c/2+(l+8)*(f+.5))),e.restore()}),Gn=new yb(t),Gn.colorSpace=En,Gn.anisotropy=4,Gn.generateMipmaps=!0,Gn.minFilter=yr,Gn}class UA{constructor(){this.pos=[],this.uv=[],this.col=[],this.rank=[],this.idx=[],this.count=0}inscription(e,n,i,r,s,o){const a=this.pos.length/3;this.add(e,n,i,r,s,1.15,9.4,!1,0,o,-1);const l=12/2048,c=(12+qc*b_.length)/2048,h=1-552/1024,f=h+qc/1024;this.uv.splice(a*2,8,c,h,c,f,l,f,l,h)}add(e,n,i,r,s,o,a,l,c,h,f=0){let d,m,_,v;if(l){const S=c%Tp.length,E=S%Xc*Qs,b=Math.floor(S/Xc)*Ma;d=E/2048,_=(E+Qs)/2048,m=1-(b+Ma)/1024,v=1-b/1024}else{const S=c%bp.length;d=S*Sa/2048,_=(S+1)*Sa/2048,m=1-(ld+fc)/1024,v=1-ld/1024}const p=s,u=-r,g=o/2,x=a/2,y=this.pos.length/3,M=[[e-p*g,n-x,i-u*g,d,m],[e+p*g,n-x,i+u*g,_,m],[e+p*g,n+x,i+u*g,_,v],[e-p*g,n+x,i-u*g,d,v]];for(const S of M)this.pos.push(S[0],S[1],S[2]),this.uv.push(S[3],S[4]),this.col.push(h.r,h.g,h.b),this.rank.push(f);this.idx.push(y,y+1,y+2,y,y+2,y+3),this.count++}build(){if(!this.count)return null;const e=new Ht;e.setAttribute("position",new vt(this.pos,3)),e.setAttribute("uv",new vt(this.uv,2)),e.setAttribute("color",new vt(this.col,3)),e.setAttribute("aRank",new vt(this.rank,1)),e.setIndex(this.idx),e.computeBoundingSphere();const n=new jt(e,zA());return n.renderOrder=2,n}}let Sr=null;const ja={map:{value:null},uNight:Ei.uNight,uNeon:Ei.uNeon,uTime:Ei.uTime,fogColor:{value:new Ee},fogDensity:{value:4e-4}};function zA(){return Sr||(ja.map.value=IA(),Sr=new Bt({uniforms:ja,vertexShader:`
      attribute vec3 color;
      attribute float aRank;
      uniform float uNeon;
      varying vec2 vUv;
      varying vec3 vCol;
      varying float vDist;
      varying float vSeed;
      void main() {
        vUv = uv;
        // 超出霓虹滑杆排位的招牌直接裁掉（退化为零面积）
        if (aRank > 0.28 + 0.72 * uNeon) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vCol = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vSeed = aRank < 0.0 ? -1.0 : fract(sin(dot(floor(wp.xz / 8.0), vec2(12.9898, 78.233))) * 43758.5453);
        vec4 mv = viewMatrix * wp;
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform sampler2D map;
      uniform float uNight;
      uniform float uNeon;
      uniform float uTime;
      uniform vec3 fogColor;
      uniform float fogDensity;
      varying vec2 vUv;
      varying vec3 vCol;
      varying float vDist;
      varying float vSeed;
      void main() {
        vec4 t = texture2D(map, vUv);
        if (t.a < 0.04) discard;
        float flick = 0.9 + 0.1 * step(0.2, fract(uTime * (0.6 + vSeed) + vSeed * 7.0));
        float lum = mix(0.75, (0.8 + 0.9 * uNeon) * flick, uNight);
        vec3 c = t.rgb * vCol * lum;
        if (vSeed < 0.0) c = mix(vec3(0.16, 0.085, 0.032), vCol * 0.8, uNight);
        float f = 1.0 - exp(-fogDensity * fogDensity * vDist * vDist);
        c = mix(c, fogColor, f);
        gl_FragColor = vec4(c, t.a);
      }
    `,transparent:!0,depthWrite:!1,side:ai,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Sr)}const FA=Tp.length,kA=bp.length,Yc={hongyadong:2,raffles:7,lizba:11};function OA(){Sr==null||Sr.dispose(),Gn==null||Gn.dispose(),Sr=null,Gn=null,ja.map.value=null}function BA(t,e,n,i){if(!e.hongyadong)return null;const r=t.rivers.filter(h=>!h.colorOnly),s=r.filter(h=>h.tag===1),o=s.length?s:r,a=t.tip??t.cbd[0];let l=null,c=-1e9;for(const h of o)for(let f=40;f<h.len-40;f+=12){const d=Dr(h.pts,h.cum,f);for(const m of[1,-1]){const _=-d.tz*m,v=d.tx*m,p=h.hw*t.riverWidth+26,u=d.x+_*p,g=d.z+v*p;if(!n(u,g)||t.d(u,g)<10)continue;let x=!0;for(const T of i)Math.hypot(u-T.x,g-T.z)<T.r+70&&(x=!1);if(!x)continue;const y=t.h(u,g),S=t.h(u+_*62,g+v*62)-y,E=Math.hypot(u-a[0],g-a[1]),b=S-E*.05-Math.max(0,y-30)*.8;b>c&&(c=b,l={x:u,z:g,nx:_,nz:v,tx:d.tx*m,tz:d.tz*m,h:y,cliff:S})}}return l&&i.push({x:l.x+l.nx*32,z:l.z+l.nz*32,r:78}),l}function HA(t,e,n,i,r,s,o,a){const l=Math.atan2(i.tz,i.tx),c=124,h=6.2,f=gt(Math.round(Math.max(i.cliff,55)/h),9,13),d=(T,w)=>[i.x+i.tx*T+i.nx*w,i.z+i.tz*T+i.nz*w],m=ve(n.wood[0]),_=ve(n.roofTile),v=i.h-.5;s.rect(...d(0,30),l,c/2+6,42,Xt.RESERVED,!1);const p=7,u=c/p,g=Array.from({length:p},()=>r.range(1.6,3.2)),x=Array.from({length:p},(T,w)=>f-(w===0||w===p-1?r.int(2,4):r.int(0,2)));for(let T=0;T<p;T++){for(let w=0;w<x[T];w++){const C=v+w*h,D=2+w*g[T]+r.range(-.6,.6),A=16,I=-c/2+(T+.5)*u+r.range(-.8,.8),F=u/2-.35-w%2*.4,U=A/2,[W,N]=d(I,D+U),k=e.footprint(W,N,F,U,l),B=Math.min(k.min,v)-1,$=C+h-1.3,ne=it(m,.88+r.next()*.25);t.box(W,N,l,F,U,B,$,ne,300+w*10+T,Q.HYD,{top:!1,vBase:v}),t.hip(W,N,l,F+.2,U,$,1.5,1.6,.7,_,T+w);for(const xe of[-.55,0,.55]){if(xe===0&&r.chance(.5))continue;const[q,ee]=d(I+xe*F+r.range(-.4,.4),D-1.5);a.push(q,$-.9,ee)}if(w>0&&r.chance(.3)){const[xe,q]=d(I+r.range(-F*.4,F*.4),D-1.2);t.box(xe,q,l,F*.35,1.4,C+.5,C+3.4,it(m,1.1),0,Q.HYD,{vBase:v})}}for(const w of[-u/2+1,0,u/2-1]){const[C,D]=d(-c/2+(T+.5)*u+w,1.2),A=e.h(C,D);v-A>1&&t.box(C,D,l,.5,.5,A-1,v,it(m,.55),0,Q.PLAIN,{top:!1})}}const y=v+f*h;for(const T of[-c*.28,c*.3]){const[w,C]=d(T,2+f*2.4+8);let D=y-2;for(let A=0;A<3;A++){const I=5.6-A*1.4;t.box(w,C,l,I,I,D-(A===0?10:.2),D+4.2,m,900+A,Q.HYD,{top:!1,vBase:D}),t.hip(w,C,l,I,I,D+4.2,2.2,1.8,A===2?.08:.6,_,A),D+=5.4}}const[M,S]=d(0,.4);o.add(M,v+h*2.5,S,-i.nx,-i.nz,30,5.6,!0,Yc.hongyadong,ve(n.neonC));const[E,b]=d(0,20);return{text:"洪崖洞",sub:`${f} 层吊脚楼 · 临江崖壁`,x:E,y:y+26,z:b,kind:"landmark"}}function VA(t,e,n){if(!e.raffles)return null;let i=t.tip,r=t.center[0],s=t.center[1];if(!i){const c=t.cbd[0],h=t.nearestRiver(c[0],c[1]);if(!h)return null;i=[h.n.x,h.n.z],r=c[0],s=c[1]}let o=r-i[0],a=s-i[1];const l=Math.hypot(o,a)||1;o/=l,a/=l;for(let c=0;c<600;c+=5){const h=i[0]+o*c,f=i[1]+a*c;if(t.d(h,f)>48){const d={x:h+o*62,z:f+a*62,ax:-o,az:-a};return n.push({x:d.x,z:d.z,r:135}),d}}return null}function GA(t,e,n,i=10){const r=[[-t/2,e/2],[t/2,e/2]];for(let o=0;o<=i;o++){const a=o/i,l=t/2-a*t,c=e/2-e-n*Math.sin(Math.PI*a);r.push([l,c])}let s=0;for(let o=0;o<r.length;o++){const a=r[o],l=r[(o+1)%r.length];s+=a[0]*l[1]-l[0]*a[1]}return s>0?r.reverse():r}function WA(t,e,n,i,r,s,o,a){const l=Math.atan2(r.az,r.ax),c=Math.cos(l),h=Math.sin(l),f=.86,d=(B,$)=>[r.x+(B*c-$*h)*f,r.z+(B*h+$*c)*f],m=(()=>{const B=e.rivers.find(ee=>ee.tag===1&&!ee.colorOnly);if(!B)return-1;const[$,ne]=d(0,-60),[xe,q]=d(0,60);return Gc(B.pts,B.cum,$,ne).d<Gc(B.pts,B.cum,xe,q).d?-1:1})(),_=gt(n.avgHeight/76,.85,1.2)*.8,v=ve("#a9bccb"),p=ve("#7f8e9b");s.rect(r.x,r.z,l,155*f,64*f,Xt.RESERVED,!1);const u=e.footprint(r.x,r.z,146*f,52*f,l),g=Math.max(u.min+30,e.h(r.x,r.z)+16);t.box(r.x,r.z,l,146*f,50*f,u.min-2,g,p,71,Q.GLASS,{vBase:u.min,roof:ve("#56626b")}),t.box(r.x,r.z,l,148*f,52*f,g-.6,g+.4,ve(i.edge),0,Q.EDGE);const x=[];[-128,-77,-26,26,77,128].forEach((B,$)=>x.push({name:`T${$+1}`,lx:B,lz:-m*24,h:250*_,w:29,d:21,crystal:$>=1&&$<=4})),x.push({name:"T3N",lx:-30,lz:m*36,h:350*_,w:33,d:23,crystal:!1}),x.push({name:"T4N",lx:30,lz:m*36,h:350*_,w:33,d:23,crystal:!1});const M=ve(i.edge);x.forEach((B,$)=>{const ne=GA(B.w,B.d,7,10).map(([Pe,Le])=>[Pe,-Le*m]),xe=(()=>{let Pe=0;for(let Le=0;Le<ne.length;Le++){const re=ne[Le],ye=ne[(Le+1)%ne.length];Pe+=re[0]*ye[1]-ye[0]*re[1]}return Pe>0?ne.reverse():ne})(),q=[],ee=6,ce=g+B.h;for(let Pe=0;Pe<=ee;Pe++){const Le=Pe/ee,re=1-.1*Le,ye=3*Le*Le*m;q.push({pts:xe.map(([H,Ke])=>d(B.lx+H*re,B.lz+Ke*re+ye)),y:g+B.h*Le})}const ae=2e3+$*17;t.loft(q,v,ae,B.name.endsWith("N")?Q.LED:Q.GLASS,g,!1);const _e=q[q.length-1],Oe=xe.map(([Pe,Le])=>d(B.lx+Pe*.5,B.lz+Le*.35+6*m));t.loft([_e,{pts:Oe,y:ce+(B.crystal?6:26)}],v,ae,Q.GLASS,g,!0);for(const Pe of[2,7,12]){const Le=_e.pts[Pe%_e.pts.length],re=q[0].pts[Pe%_e.pts.length];t.beam(re[0],g,re[1],Le[0],ce,Le[1],.5,.5,M,ae+.3,Q.OUTLINE)}if(!B.crystal){const[Pe,Le]=d(B.lx,B.lz+4*m);a.push(Pe,ce+(B.name.endsWith("N")?27:7),Le)}});const S=g+250*_+1,E=-m*24,[b,T]=d(0,E),w=96,C=10,D=13;t.box(b,T,l,w*f,C*f,S,S+D,v,2100,Q.CRYSTAL,{roof:ve("#c9d6de"),bottom:!0,vBase:S}),t.box(b,T,l,(w-2)*f,(C-2.5)*f,S+D,S+D+2.6,v,2101,Q.CRYSTAL,{roof:ve("#c9d6de"),vBase:S}),t.box(b,T,l,(w-4)*f,(C-5.5)*f,S+D+2.6,S+D+4,v,2102,Q.CRYSTAL,{roof:ve("#c9d6de"),vBase:S});const[A,I]=d(w+12,E);t.box(A,I,l,14*f,(C-2)*f,S+1,S+D-1,v,2103,Q.CRYSTAL,{bottom:!0,vBase:S});const F=fs(b,T,l,w*f,C*f);for(let B=0;B<4;B++){const $=F[B],ne=F[(B+1)%4];t.beam($[0],S,$[1],ne[0],S,ne[1],.7,.7,M,0,Q.EDGE),t.beam($[0],S+D,$[1],ne[0],S+D,ne[1],.6,.6,M,0,Q.EDGE)}const[U,W]=d(147,0);o.add(U,g-8,W,c,h,32,6,!0,Yc.raffles,ve(i.neonB));const[N,k]=d(0,m*34);return{text:"来福士 · 朝天门",sub:"水晶连廊横卧四塔之巅",x:N,y:g+350*_+40,z:k,kind:"landmark"}}function jA(t,e,n){const[i,r]=t.cbd[0];let s=null,o=-1e9;for(let a=-e*.2;a<=e*.2;a+=12)for(let l=-e*.2;l<=e*.2;l+=12){const c=i+l,h=r+a;if(t.d(c,h)<70)continue;let f=!0;for(const v of n)Math.hypot(c-v.x,h-v.z)<v.r+70&&(f=!1);if(!f)continue;const d=t.footprint(c,h,30,30,0),m=t.footprint(c,h,70,70,.4),_=-(d.max-d.min)*3-(m.max-m.min)*.5-Math.hypot(l,a)*.05;_>o&&(o=_,s=[c,h])}return s&&(n.push({x:s[0],z:s[1],r:62}),t.flatten(s[0],s[1],34,40,t.h(s[0],s[1]))),s}const XA=["民权路","邹容路","民族路","八一路"];function qA(t,e,n,i,r,s,o,a){const[l,c]=r;if(e.d(l,c)<30)return null;i.disc(l,c,30,Xt.RESERVED);const h=e.footprint(l,c,26,26,0),f=h.max+.3;t.prism(is(l,c,.2,29,16),h.min-1.5,f,ve("#8f887e"),0,Q.STONE,{roof:ve("#b9b2a6"),cx:l,cz:c,vBase:h.min-1.5});const d=o.range(0,Math.PI/2),m=ve(n.podium);for(let p=0;p<4;p++){const u=d+p*Math.PI/2+o.range(-.12,.12),g=Math.cos(u),x=Math.sin(u),y=-x,M=g;for(let S=34;S<118;S+=8)i.disc(l+g*S,c+x*S,6.5,Xt.RESERVED);p<4&&o.chance(.9)&&a.push(l+g*60,e.h(l+g*60,c+x*60)+5,c+x*60);for(const S of[1,-1])for(let E=42;E<112;E+=17){const b=o.range(6.5,8.2),T=o.range(5.5,7),w=l+g*E+y*S*(7.5+T),C=c+x*E+M*S*(7.5+T);if(!i.rect(w,C,u,b,T,0,!0))continue;i.rect(w,C,u,b,T,Xt.BUILD,!1);const D=e.footprint(w,C,b,T,u),A=D.max+o.int(3,6)*3.6;t.box(w,C,u,b,T,D.min-1,A,it(m,o.range(.85,1.15)),o.next()*1e3,Q.PODIUM,{vBase:D.max});const I=w-y*S*(T+.5),F=C-M*S*(T+.5),U=["neonA","neonB","neonC"][o.int(0,2)];s.add(I+g*o.range(-3,3),D.max+o.range(6,9),F+x*o.range(-3,3),-y*S,-M*S,1.8,6.2,!1,o.int(0,15),ve(n[U]),o.next()*.8)}}const _=ve("#dcd4c4"),v=(p,u,g,x=Q.PLAIN)=>t.prism(is(l,c,0,p,8),f+u,f+g,_,0,x,{cx:l,cz:c});for(let p=0;p<4;p++)v(5.6-p*.42,p*.24,(p+1)*.24);v(4.2,.96,3.3,Q.STONE),v(4.4,3.3,3.6),v(3.45,3.6,20.4),v(3.65,4.2,4.45),v(3.9,19.65,19.94,Q.GOLD),v(4,19.94,20.25),v(3.75,20.25,23.65),v(4,23.65,23.88,Q.GOLD),v(3.85,23.88,24.1);for(let p=0;p<4;p++){const u=p*Math.PI/2,g=Math.cos(u),x=Math.sin(u),y=(M,S,E,b,T,w)=>{const C=l+g*M,D=c+x*M,A=C-x*S,I=D+g*S,F=C+x*S,U=D-g*S;t.quad(A,f+E,I,F,f+E,U,F,f+b,U,A,f+b,I,ve(w),0,1,0,1,0,T)};y(3.48,1.38,20.57,23.33,Q.CLOCK,"#dcd4c4"),y(3.2,.72,6,17.8,Q.PLAIN,"#938677"),y(3.21,.62,6.15,17.65,Q.PLAIN,"#c2b9a6"),s.inscription(l+g*3.24,f+11.9,c+x*3.24,g,x,ve("#ffca71"));for(const M of[-1,1]){const S=l+g*3.19+x*M*1.1,E=c+x*3.19-g*M*1.1;t.box(S,E,u,.09,.16,f+4.45,f+19.65,_,0,Q.PLAIN)}}t.prism(is(l,c,0,2.7,8),f+24,f+28.5,_,0,Q.PLAIN,{cx:l,cz:c,topScale:.3}),t.beam(l,f+28.5,c,l,f+31.5,c,.3,.3,_,0,Q.GOLD);for(let p=0;p<8;p++){const u=p/8*Math.PI*2;a.push(l+Math.cos(u)*22,f+4.5,c+Math.sin(u)*22)}return{text:"解放碑",sub:`${XA.join(" · ")} 十字步行街`,x:l,y:f+44,z:c,kind:"landmark"}}function YA(t,e,n,i,r,s,o){let a=null,l=-1e9;for(let c=0;c<900;c++){const h=o.range(0,Math.PI*2),f=Math.sqrt(o.next())*e*.8,d=n[0]+Math.cos(h)*f,m=n[1]+Math.sin(h)*f;if(!i(d,m)||t.d(d,m)<20)continue;const[_,v]=t.grad(d,m,6),p=Math.hypot(_,v);if(p<.35)continue;const u=_/p,g=v/p,x=t.h(d,m);for(const y of[16,22,28]){const M=t.h(d+u*y,m+g*y),S=M-x;if(S<24||S>70)continue;let E=!0;for(const w of s)Math.hypot(d-w.x,m-w.z)<w.r+20&&(E=!1);if(!E||!r.rect(d,m,Math.atan2(g,u),6,6,0,!0))continue;const b=Math.exp(-((Math.hypot(d-t.cbd[0][0],m-t.cbd[0][1])/(e*.35))**2)),T=-Math.abs(S-38)-y*.4-b*25+o.next()*4;T>l&&(l=T,a={x:d,z:m,ux:u,uz:g,lo:x,hi:M,reach:y})}}if(a){s.push({x:a.x,z:a.z,r:16}),r.disc(a.x,a.z,20,Xt.RESERVED);for(let c=6;c<a.reach+6;c+=3)r.disc(a.x+a.ux*c,a.z+a.uz*c,7,Xt.RESERVED)}return a}function KA(t,e,n,i){const r=Math.atan2(e.uz,e.ux),s=ve("#d8d2c6"),o=e.hi+4.5;t.box(e.x,e.z,r,4.2,4.2,e.lo-1,o,s,5150,Q.OLD,{vBase:e.lo}),t.box(e.x-e.ux*4.3,e.z-e.uz*4.3,r,.3,2.2,e.lo+3,o-1,ve("#9fb2c0"),5151,Q.GLASS,{vBase:e.lo}),t.box(e.x,e.z,r,4.8,4.8,o,o+1.2,it(s,.8),0,Q.PLAIN);const a=e.hi+.8,l=e.x+e.ux*(e.reach+3),c=e.z+e.uz*(e.reach+3);t.beam(e.x+e.ux*4.2,a,e.z+e.uz*4.2,l,a,c,3.6,1.2,ve("#8d8a86"),0,Q.PLAIN,!0);const h=-e.uz*1.7,f=e.ux*1.7;for(const d of[1,-1])t.beam(e.x+e.ux*4.2+h*d,a+1.2,e.z+e.uz*4.2+f*d,l+h*d,a+1.2,c+f*d,.18,.18,ve(n.edge),0,Q.EDGE);return i.add(e.x-e.ux*4.5,e.lo+7,e.z-e.uz*4.5,-e.ux,-e.uz,1.8,6.4,!1,14,ve(n.neonC),0),{text:"凯旋路电梯",sub:`上下半城 · 落差 ${Math.round(e.hi-e.lo)} m`,x:e.x,y:o+16,z:e.z,kind:"transit"}}function $A(t,e,n,i,r,s,o){let a=null,l=-1e9;for(let c=0;c<700;c++){const h=o.range(0,Math.PI*2),f=Math.sqrt(o.next())*e*.78,d=n[0]+Math.cos(h)*f,m=n[1]+Math.sin(h)*f;if(!i(d,m)||t.d(d,m)<25)continue;const[_,v]=t.grad(d,m,10),p=Math.hypot(_,v);if(p<.3)continue;const u=_/p,g=v/p,x=105,y=d+u*x,M=m+g*x;if(!i(y,M))continue;const S=t.h(d,m),E=t.h(y,M),b=E-S;if(b<30||b>75)continue;let T=!0;for(let A=.1;A<.95;A+=.1)t.h(d+u*x*A,m+g*x*A)>S+b*A+9&&(T=!1);if(!T)continue;let w=!0;for(const A of s)(Math.hypot(d-A.x,m-A.z)<A.r+15||Math.hypot(y-A.x,M-A.z)<A.r+15)&&(w=!1);if(!w)continue;const C=Math.exp(-((Math.hypot(d-t.cbd[0][0],m-t.cbd[0][1])/(e*.35))**2)),D=-Math.abs(b-52)-C*20+o.next()*5;D>l&&(l=D,a={a:[d,S,m],b:[y,E,M]})}if(a){const[c,,h]=a.a,[f,,d]=a.b;for(let m=0;m<=1;m+=.04)r.disc(c+(f-c)*m,h+(d-h)*m,13,Xt.RESERVED);r.disc(c,h,16,Xt.RESERVED),r.disc(f,d,16,Xt.RESERVED),s.push({x:(c+f)/2,z:(h+d)/2,r:30})}return a}function ZA(t,e,n,i,r){const[s,o,a]=n.a,[l,c,h]=n.b,f=Math.atan2(h-a,l-s),d=ve("#b9b4aa");t.beam(s,o+.8,a,l,c+.8,h,8,2.2,d,5200,Q.STONE,!0),t.beam(s,o+3.6,a,l,c+3.6,h,7.2,3.6,ve("#9fb2c0"),5202,Q.GLASS,!0),t.beam(s,o+5.7,a,l,c+5.7,h,8,.6,it(d,.8),0,Q.PLAIN,!0),t.beam(s,o+6.1,a,l,c+6.1,h,2.2,.25,ve(i.edge),0,Q.EDGE);for(const[m,_,v]of[n.a,n.b])t.box(m,v,f,7,8,_-1,_+7,ve("#cbc4b6"),5201,Q.PODIUM,{vBase:_}),t.box(m,v,f,7.6,8.6,_+7,_+7.8,ve("#6a6e74"),0,Q.PLAIN);for(let m=.1;m<1;m+=.2)r.push(s+(l-s)*m,o+(c-o)*m+6.2,a+(h-a)*m);return{text:"皇冠大扶梯",sub:`长 ${Math.round(Math.hypot(l-s,c-o,h-a))} m · 爬升 ${Math.round(c-o)} m`,x:(s+l)/2,y:Math.max(o,c)+22,z:(a+h)/2,kind:"transit"}}function QA(t,e,n,i,r,s){const o=i.through;if(o<0)return null;const a=Math.max(0,o-3),l=Math.min(i.n-1,o+3),c=Math.atan2(i.zs[l]-i.zs[a],i.xs[l]-i.xs[a]),h=i.xs[o],f=i.zs[o],d=i.ys[o],m=17,_=12;r.rect(h,f,c,m+3,_+3,Xt.RESERVED,!1);const v=e.footprint(h,f,m,_,c),p=ve("#d2c9bb"),u=d-3.4,g=d+5,x=Math.max(v.min-1.5,u-15.2);x>v.min-1.5&&t.box(h,f,c,m+1.2,_+1.2,v.min-2,x,ve("#8f877c"),4320,Q.STONE,{vBase:v.min-2});const y=g+11*3;t.box(h,f,c,m,_,x,u,p,4321,Q.RES,{vBase:x});const M=Math.cos(c),S=Math.sin(c),E=(A,I)=>[h+A*M-I*S,f+A*S+I*M];for(const A of[1,-1]){const[I,F]=E(0,A*(_-1));t.box(I,F,c,m,1,u,g,ve("#8fa3b3"),4400,Q.PODIUM,{vBase:d-1});for(const N of[1,-1]){const[k,B]=E(N*(m-1),A*(_-3));t.box(k,B,c,1,1.2,u,g,p,0,Q.PLAIN,{top:!1})}const[U,W]=E(0,A*4.2);t.box(U,W,c,m,2.2,u,d-1,ve("#9a948a"),0,Q.PLAIN)}t.box(h,f,c,m,_,g-.6,g,it(p,.8),0,Q.PLAIN);for(const A of[1,-1]){const[I,F]=E(A*(m+.1),0);t.box(I,F,c,.25,3.4,g-.5,g-.1,p,0,Q.EDGE)}t.box(h,f,c,m,_,g,y,p,4322,Q.RES,{vBase:x}),t.box(h,f,c,m*.4,_*.5,y,y+3.5,it(p,.9),0,Q.PLAIN);const[b,T]=E(0,_+.5);s.add(b,g+4,T,-S,M,18,3.4,!0,Yc.lizba,ve(n.neonB));const[w,C]=E(0,-_-.5);s.add(w,g+4,C,S,-M,18,3.4,!0,Yc.lizba,ve(n.neonB));const D=Math.max(1,Math.round((u-x)/3)+1);return{text:"李子坝 · 轻轨穿楼",sub:`${D}–${D+2} 楼进站 · 共 ${Math.round((y-x)/3)} 层`,x:h,y:y+16,z:f,kind:"transit"}}function qi(t,e,n=.08){const i=ve(t.pick(e));return it(i,1-n+t.next()*n*2)}const JA=["neonA","neonB","neonC"];function eC(t){const{t:e,p:n,pal:i,rng:r,occ:s,R:o,geo:a}=t,l=o*1.12,c=tt(28,11,n.density),h=[];for(let A=-l;A<l;A+=c)for(let I=-l;I<l;I+=c)h.push([t.center[0]+I+r.range(-.38,.38)*c,t.center[1]+A+r.range(-.38,.38)*c]);for(let A=h.length-1;A>0;A--){const I=Math.floor(r.next()*(A+1)),F=h[A];h[A]=h[I],h[I]=F}const f=Math.max(1,n.commercial+n.residential+n.stilt),d=n.commercial/f;n.residential/f;const m=n.stilt/f,_=(A,I)=>{let F=0;return e.cbd.forEach((U,W)=>{const N=Math.hypot(A-U[0],I-U[1]);F=Math.max(F,(W===0?1:.8)*Math.exp(-((N/(o*.3))**2)))}),F},v={total:0,cbd:0,res:0,old:0,stilt:0,skybridges:0,hillBridges:0,maxTop:0,list:[],hillBest:null},p=n.avgHeight,u=[];for(const[A,I]of h){if(!t.inCity(A,I))continue;const F=e.d(A,I);if(F<5)continue;const U=e.slope(A,I,5),W=_(A,I),N=lt(.35,1.1,U),k=Math.exp(-F/120),B=lt(.1,.55,e.noise.noise(A*.0045+40,I*.0045-12));u.push({x:A,z:I,cf:W,d:F,kind:"res",cbdA:W+.18*e.noise.noise(A*.01+7,I*.01)+r.next()*.08,stiltA:.8*N*(.5+k)+.6*k+1.1*B-.9*W+r.next()*.1})}const g=Math.round(d*u.length),x=Math.round(m*u.length),y=u.slice().sort((A,I)=>I.cbdA-A.cbdA);for(let A=0;A<g;A++)y[A].kind="cbd";const M=u.filter(A=>A.kind!=="cbd").sort((A,I)=>I.stiltA-A.stiltA);for(let A=0;A<x&&A<M.length;A++)M[A].kind="stilt";const S={cbd:0,res:1,old:1,stilt:2},E=u.sort((A,I)=>S[A.kind]-S[I.kind]),b=[];for(const A of E){const[I,F]=e.grad(A.x,A.z,6),U=Math.hypot(I,F);let W;U>.05?W=Math.atan2(F,I)+Math.PI/2:W=.35+e.noise.noise(A.x*.002,A.z*.002)*.8,W+=r.range(-.08,.08);let N=A.kind;N==="res"&&r.chance(.14+(1-n.density)*.12+Math.max(0,1-p/110)*.12)&&(N="old");let k,B,$,ne;N==="cbd"?(k=r.range(10,16),B=k*r.range(.72,1),$=5.2,ne=1.2):N==="res"?(k=r.range(7.5,11),B=r.range(7,10),$=2.6,ne=.5):N==="old"?(k=r.range(7,12),B=r.range(5,8),$=1,ne=.8):(k=r.range(4.2,7.2),B=r.range(3.2,4.8),$=2.1,ne=.2);let xe=!1,q=A.x,ee=A.z;for(let _e=0;_e<3&&!xe;_e++)_e>0&&(q=A.x+r.range(-.3,.3)*c,ee=A.z+r.range(-.3,.3)*c),s.rect(q,ee,W,k+$+ne,B+$+ne,0,!0)&&fs(q,ee,W,k+$*.5,B+$*.5).every(Pe=>e.d(Pe[0],Pe[1])>2)&&(xe=!0),xe||(k*=.8,B*=.84,N==="cbd"&&_e===1&&(N="res",$=2.6,ne=.8));if(!xe)continue;s.rect(q,ee,W,k+$,B+$,Xt.BUILD,!1);const ce=r.next()*1e3,ae={x:q,z:ee,ang:W,hw:k,hd:B,base:0,top:0,kind:N,seed:ce};N==="cbd"?iC(t,ae,A.cf,A.d):N==="res"?nC(t,ae,A.d):N==="old"?rC(t,ae):sC(t,ae),v.total++,v[N]++,v.maxTop=Math.max(v.maxTop,ae.top),v.list.push(ae),(N==="res"||N==="cbd")&&ae.top-ae.base>40&&b.push(ae)}const T=40,w=new Map;for(const A of b){const I=`${Math.floor(A.x/T)},${Math.floor(A.z/T)}`,F=w.get(I);F?F.push(A):w.set(I,[A])}const C=ve(i.cbd[0]);for(const A of b){const I=Math.floor(A.x/T),F=Math.floor(A.z/T);for(let U=-1;U<=1;U++)for(let W=-1;W<=1;W++){const N=w.get(`${I+U},${F+W}`);if(N)for(const k of N){if(k===A||k.x<A.x)continue;const B=Math.hypot(k.x-A.x,k.z-A.z);if(B<16||B>38||!r.chance(n.skybridges*.5))continue;const $=Math.max(A.base,k.base)+12,ne=Math.min(A.top,k.top)-6;if(ne-$<8)continue;const xe=tt($,ne,r.range(.3,.9));if(a.beam(A.x,xe,A.z,k.x,xe,k.z,3.4,3.6,C,r.next()*1e3,Q.GLASS),a.beam(A.x,xe-1.95,A.z,k.x,xe-1.95,k.z,3.6,.3,C,0,Q.EDGE),v.skybridges++,r.chance(n.skybridges*.35)&&ne-xe>20){const q=tt(xe+10,ne,r.next());a.beam(A.x,q,A.z,k.x,q,k.z,3.2,3.4,C,r.next()*1e3,Q.GLASS),a.beam(A.x,q-1.85,A.z,k.x,q-1.85,k.z,3.4,.3,C,0,Q.EDGE),v.skybridges++}}}}const D=ve("#8d8a86");for(const A of b){if(A.kind!=="res")continue;const[I,F]=e.grad(A.x,A.z,8),U=Math.hypot(I,F);if(U<.18)continue;const W=I/U,N=F/U,k=Math.max(A.hw,A.hd)+r.range(10,20),B=A.x+W*k,$=A.z+N*k,ne=e.h(B,$);if(ne-A.base<11||ne>A.top-6||!r.chance(.35+n.skybridges*.5))continue;const xe=s.get(B,$);if(xe===Xt.BUILD||xe===255)continue;const q=ne+.6,ee=A.x+W*Math.min(A.hw,A.hd)*.5,ce=A.z+N*Math.min(A.hw,A.hd)*.5;a.beam(ee,q,ce,B,q,$,4,1.1,D,0,Q.PLAIN,!0);const ae=-N*1.9,_e=W*1.9;a.beam(ee+ae,q+1.2,ce+_e,B+ae,q+1.2,$+_e,.25,.25,D,0,Q.EDGE),a.beam(ee-ae,q+1.2,ce-_e,B-ae,q+1.2,$-_e,.25,.25,D,0,Q.EDGE),v.hillBridges++;const Oe=Math.round((q-A.base)/3)+1;(!v.hillBest||Oe>v.hillBest.floor)&&(v.hillBest={x:A.x,y:A.top+12,z:A.z,floor:Oe})}return tC(t,v),v}function tC(t,e){const{t:n,p:i,pal:r,rng:s,occ:o,R:a,geo:l}=t,[c,h]=t.center,f=a*1.75,d=tt(34,20,i.density),m=Math.max(60,n.maxH);for(let _=-f;_<f;_+=d)for(let v=-f;v<f;v+=d){const p=c+v+s.range(-.4,.4)*d,u=h+_+s.range(-.4,.4)*d;if(t.inCity(p,u))continue;const g=Math.hypot(p-c,u-h)+n.lowNoise(p,u)*a*.15,x=1-lt(a*.95,a*1.7,g);if(x<=.02)continue;const y=n.d(p,u);if(y<8)continue;const M=n.h(p,u),S=.5+.5*n.noise.noise(p*.0042+11,u*.0042-5),E=1-lt(m*.55,m*.85,M),b=.6+.4*Math.exp(-y/220),T=x*lt(.38,.72,S)*E*b*(.45+.55*i.density);if(s.next()>T||n.slope(p,u,5)>.95)continue;const w=S>.68&&s.chance(.55*x),C=w?s.range(7,10):s.range(5,8.5),D=w?s.range(6.5,9):s.range(4.5,7),[A,I]=n.grad(p,u,6),F=Math.hypot(A,I)>.05?Math.atan2(I,A)+Math.PI/2:s.range(0,Math.PI);if(!o.rect(p,u,F,C+1.5,D+1.5,0,!0))continue;o.rect(p,u,F,C+1,D+1,Xt.BUILD,!1);const U=n.footprint(p,u,C+.5,D+.5,F),W=s.next()*1e3,N={x:p,z:u,ang:F,hw:C,hd:D,base:U.min,top:0,kind:w?"res":"old",seed:W},k=U.max-.5;U.max-U.min>1.5&&l.box(p,u,F,C+.4,D+.4,U.min-1,k,it(ve(r.podium),.9),0,Q.STONE,{vBase:U.min-1});let B;if(w){const $=Math.round(gt(i.avgHeight*s.range(.55,1.15)*x+18,24,150)/3)*3;B=k+$,l.box(p,u,F,C,D*.8,k,B,qi(s,r.res),W,Q.RES,{vBase:k}),l.box(p,u,F,C*.3,D*.3,B,B+3,it(qi(s,r.res),.9),0,Q.PLAIN),e.res++}else{const $=s.int(3,7);B=k+$*3.2;const ne=qi(s,r.old,.12);l.box(p,u,F,C,D,k,B,ne,W,Q.OLD,{vBase:k}),s.chance(.55)&&l.gable(p,u,F,C,D,B,2.2,.8,ve(r.roofTile),W),e.old++}N.top=B,e.total++,e.list.push(N)}}function vu(t,e,n=1){return t.footprint(e.x,e.z,e.hw+n,e.hd+n,e.ang)}function Vi(t,e,n){const i=Math.cos(t.ang),r=Math.sin(t.ang);return[t.x+e*i-n*r,t.z+e*r+n*i]}function A_(t,e,n,i,r,s,o=0){const a=fs(e.x,e.z,e.ang,i,r);for(let l=0;l<4;l++){const c=a[l],h=a[(l+1)%4];t.beam(c[0],n,c[1],h[0],n,h[1],.4,.5,s,o,Q.EDGE)}}function C_(t,e,n,i,r,s,o=1){for(let a=0;a<e.length;a+=o){const l=e[a];t.box(l[0],l[1],0,.28,.28,n,i,r,s,Q.OUTLINE,{top:!1,vBase:n})}}function Xa(t,e,n,i,r,s,o,a=0){const{rng:l,pal:c}=t,[h,f]=Vi(e,a,n*(e.hd+.45)),d=-Math.sin(e.ang)*n,m=Math.cos(e.ang)*n,_=ve(c[l.pick(JA)]),v=Math.floor(l.next()*(o?FA:kA));t.signs.add(h,i,f,d,m,r,s,o,v,_,l.next())}function nC(t,e,n){const{t:i,p:r,pal:s,rng:o,geo:a}=t,l=qi(o,s.res),c=qi(o,[s.podium],.1),h=vu(i,e,1.5),f=h.min-1.5;let d=f;const m=h.max-h.min;if(m>3.5){const x=m+3.5;a.box(e.x,e.z,e.ang,e.hw+2.5,e.hd+2.5,f,f+x,c,e.seed,Q.PODIUM,{vBase:f+1.5}),d=f+x}else o.chance(.5)&&(a.box(e.x,e.z,e.ang,e.hw+1.8,e.hd+1.8,f,h.max+4.6,c,e.seed,Q.PODIUM,{vBase:f+1.5}),d=h.max+4.6);const _=gt(o.gauss(),-1.6,2.2);let v=r.avgHeight*(1+r.heightVariance*_*.55);v=Math.round(gt(v,21,200)/3)*3;const p=d+v,u=o.next();if(u<.5)a.box(e.x,e.z,e.ang,e.hw*.56,e.hd*.56,d,p+3.2,l,e.seed,Q.RES,{vBase:d}),a.box(e.x,e.z,e.ang,e.hw,e.hd*.4,d,p,l,e.seed+1,Q.RES,{vBase:d}),a.box(e.x,e.z,e.ang,e.hw*.4,e.hd,d,p,l,e.seed+2,Q.RES,{vBase:d});else if(u<.8){const x=Math.max(e.hw,e.hd)*1.15,y=Math.min(e.hw,e.hd)*.72;a.box(e.x,e.z,e.ang,x,y,d,p,l,e.seed,Q.RES,{vBase:d});const[M,S]=Vi(e,x*.55,0),[E,b]=Vi(e,-x*.55,0);a.box(M,S,e.ang,2.2,y*.6,p,p+3.4,it(l,.9),e.seed,Q.PLAIN),a.box(E,b,e.ang,2.2,y*.6,p,p+3.4,it(l,.9),e.seed,Q.PLAIN)}else a.prism(is(e.x,e.z,e.ang,Math.min(e.hw,e.hd)*1.05,8),d,p,l,e.seed,Q.RES,{vBase:d,cx:e.x,cz:e.z}),a.box(e.x,e.z,e.ang,e.hw*.35,e.hd*.35,p,p+3.5,it(l,.9),e.seed,Q.PLAIN);if(o.chance(.5)){const x=it(l,.95),[y,M]=Vi(e,e.hw*.62,0),[S,E]=Vi(e,-e.hw*.62,0);a.box(y,M,e.ang,.45,e.hd*.5,p,p+6.5,x,0,Q.PLAIN),a.box(S,E,e.ang,.45,e.hd*.5,p,p+6.5,x,0,Q.PLAIN),a.box(e.x,e.z,e.ang,e.hw*.66,e.hd*.5,p+6,p+6.8,x,0,Q.PLAIN)}const g=ve(s.edge);if(o.chance(.34)&&A_(a,e,p+.3,e.hw*(u<.5?1:.98),e.hd*(u<.5?.4:.7),g,e.seed),v>60&&n<280&&o.chance(.38)){const x=u<.5?fs(e.x,e.z,e.ang,e.hw*.56,e.hd*.56):u<.8?fs(e.x,e.z,e.ang,Math.max(e.hw,e.hd)*1.15,Math.min(e.hw,e.hd)*.72):is(e.x,e.z,e.ang,Math.min(e.hw,e.hd)*1.05,8);C_(a,x,d+2,p+(u<.5?3.2:0),l,e.seed+.5,u>=.8?2:1)}if(p-h.min>115&&t.beacons.push(e.x,p+4,e.z),o.chance(.19*(n<260?2:1))){const x=Math.min(e.hw*1.7,26);Xa(t,e,1,p+x/10+1.2,x,x/5.33,!0)}if(o.chance(.28)){const x=o.range(9,15);Xa(t,e,o.chance(.5)?1:-1,d+o.range(6,Math.max(8,v*.4)),x/3.5,x,!1,o.range(-e.hw*.6,e.hw*.6))}e.base=h.min,e.top=p}function iC(t,e,n,i){const{t:r,p:s,pal:o,rng:a,geo:l}=t,c=qi(a,o.cbd,.1),h=qi(a,[o.podium],.1),f=vu(r,e,5),d=f.min-1.5,m=f.max+a.range(9,18);l.box(e.x,e.z,e.ang,e.hw+5,e.hd+5,d,m,h,e.seed,Q.PODIUM,{vBase:d+1.5});const _=gt(a.gauss(),-1.2,2.4);let v=s.avgHeight*1.9*(.55+.8*n)*(1+s.heightVariance*.5*_);v=gt(v,50,300);const p=a.chance(s.landmarkChance);p&&(v=Math.min(380,v*1.3));const u=m+v,g=a.chance(s.style==="cyber8d"?.62:.36)&&(i<260||n>.65),x=g?Q.LED:Q.GLASS,y=a.int(0,2);let M=e.hw,S=e.hd;if(y===0){const b=[0,.58,.84,1],T=[1,.84,.66];for(let w=0;w<3;w++){const C=m+v*b[w],D=m+v*b[w+1];l.box(e.x,e.z,e.ang,e.hw*T[w],e.hd*T[w],C,D,c,e.seed,x,{vBase:m})}M=e.hw*.66,S=e.hd*.66}else if(y===1){const b=a.chance(.5)?8:12;l.prism(is(e.x,e.z,e.ang,Math.min(e.hw,e.hd),b,a.range(1.1,1.5)),m,u,c,e.seed,x,{vBase:m,topScale:a.range(.72,.9),cx:e.x,cz:e.z}),M=S=Math.min(e.hw,e.hd)*.6}else l.box(e.x,e.z,e.ang,e.hw,e.hd,m,u,c,e.seed,x,{vBase:m,topScale:.86}),M=e.hw*.86,S=e.hd*.86;const E=ve(o.edge);if(p?(l.beam(e.x,u,e.z,e.x,u+v*.2,e.z,1.4,1.4,E,0,Q.EDGE),l.box(e.x,e.z,e.ang,M*.5,S*.5,u,u+7,c,e.seed,Q.GLASS),t.beacons.push(e.x,u+v*.2+1,e.z)):(l.box(e.x,e.z,e.ang,M*.55,S*.55,u,u+5,it(c,.8),e.seed,Q.PLAIN),t.beacons.push(e.x,u+6,e.z)),A_(l,e,u+.3,M,S,E),!g&&a.chance(.55)){const b=y===1?is(e.x,e.z,e.ang,Math.min(e.hw,e.hd),8,1.3):fs(e.x,e.z,e.ang,y===0?e.hw*.84:e.hw,y===0?e.hd*.84:e.hd);C_(l,b,m,y===0?m+v*.84:u,c,e.seed+.25,y===1?2:1)}if(a.chance(.55)){const b=Math.min(e.hw*1.6,30);Xa(t,e,a.chance(.5)?1:-1,m-3,b,b/5.33,!0)}e.base=f.min,e.top=u}function rC(t,e){const{t:n,p:i,pal:r,rng:s,geo:o}=t,a=qi(s,r.old,.1),l=vu(n,e,1),c=l.min-1,h=l.max-l.min,f=s.int(5,9),d=l.max>c+6?l.max-2:c;h>6&&o.box(e.x,e.z,e.ang,e.hw+.5,e.hd+.5,c,d,it(a,.7),e.seed,Q.PLAIN);const m=d+f*3.2;if(o.box(e.x,e.z,e.ang,e.hw,e.hd,d,m,a,e.seed,Q.OLD,{vBase:d}),s.chance(.4))o.gable(e.x,e.z,e.ang,e.hw,e.hd,m,2.6,.9,ve(r.roofTile),e.seed);else{const[_,v]=Vi(e,s.range(-e.hw*.5,e.hw*.5),s.range(-e.hd*.3,e.hd*.3));o.box(_,v,e.ang,2.2,1.6,m,m+2.6,it(a,.85),0,Q.PLAIN)}if(s.chance(.6)){const _=s.range(5,8);Xa(t,e,s.chance(.5)?1:-1,d+s.range(4,8),_/3.5,_,!1,s.range(-e.hw*.7,e.hw*.7))}e.base=l.min,e.top=m}function sC(t,e){const{t:n,p:i,pal:r,rng:s,geo:o}=t,a=qi(s,r.wood,.12),l=vu(n,e,.5),c=l.max-l.min,h=s.int(2,4)+(c>10?1:0);let f=l.max+.3;c>18&&(f=l.min+16),c<1.5&&(o.box(e.x,e.z,e.ang,e.hw+.4,e.hd+.4,l.min-1,l.max+1.2,ve("#8a8278"),e.seed,Q.PLAIN),f=l.max+1.2);const d=3.1,m=f+(h-1)*d,_=f+h*d;o.box(e.x,e.z,e.ang,e.hw,e.hd,f,m,a,e.seed,Q.WOOD,{vBase:f,top:!1,bottom:!0});const v=e.hw+.5,p=e.hd+.9;o.box(e.x,e.z,e.ang,v,p,m,_,it(a,1.06),e.seed+3,Q.WOOD,{vBase:f,top:!1,bottom:!0}),o.gable(e.x,e.z,e.ang,v,p,_,2.3,1.2,ve(r.roofTile),e.seed);const u=it(a,.6);for(const g of[-e.hw+.4,0,e.hw-.4])for(const x of[-e.hd+.4,e.hd-.4]){const[y,M]=Vi(e,g,x),S=n.h(y,M);if(f-S>.8&&o.box(y,M,e.ang,.26,.26,S-.5,f,u,0,Q.PLAIN,{top:!1}),f-S>5&&g===0){const[E,b]=Vi(e,e.hw-.4,x);o.beam(y,(S+f)/2,M,E,f-.4,b,.2,.2,u,0,Q.PLAIN)}}for(const g of[-1,1]){if(!s.chance(.75))continue;const[x,y]=Vi(e,g*v*.55,p+.7);t.lanterns.push(x,_-.7,y)}s.chance(.34)&&Xa(t,e,1,m-1.5,1.6,5.5,!1,s.range(-e.hw*.5,e.hw*.5)),e.base=l.min,e.top=_+2.3}const hg=["#e8e6e1","#1d1f24","#8e949b","#b8322a","#2d4b7a","#d9d4c7","#4a4f55","#f2c14e"];class fg{constructor(e,n,i){this.group=new Si,this.cars=[];const r=e.filter(v=>v.len>30),s=r.map(v=>v.len*v.traffic),o=s.reduce((v,p)=>v+p,0),a=Math.min(5e3,Math.round(o*.045*n)),l=[];let c=0;for(const v of s)l.push(c+=v);for(let v=0;v<a;v++){const p=i.next()*o;let u=0,g=l.length-1;for(;u<g;){const E=u+g>>1;l[E]<p?u=E+1:g=E}const x=r[u],y=i.next()*x.len;let M=0;for(;M<x.n-2&&x.cum[M+1]<y;)M++;const S=x.kind==="express"||x.kind==="bridge"||x.kind==="ramp";this.cars.push({pa:x,s:y,i:M,dir:i.chance(.5)?1:-1,v:S?i.range(16,26):i.range(8,15),lane:x.width*i.range(.16,.34)})}this.count=a;const h=new Float32Array(a*3),f=new Float32Array(a*3);for(let v=0;v<a;v++)this.cars[v].dir>0?(f[v*3]=1.6,f[v*3+1]=1.35,f[v*3+2]=1):(f[v*3]=1.7,f[v*3+1]=.12,f[v*3+2]=.08);const d=new Ht;this.posAttr=new Pt(h,3),this.posAttr.setUsage(jm),d.setAttribute("position",this.posAttr),d.setAttribute("color",new Pt(f,3)),d.boundingSphere=new Or(new V,1e5),this.pts=new m_(d,T_(3.4)),this.pts.frustumCulled=!1,this.pts.renderOrder=3;const m=new xs(1.9,1.35,4.3);m.translate(0,.7,0),this.bodies=new hs(m,new Io({roughness:.4,metalness:.3}),Math.max(1,a)),this.bodies.count=a,this.bodies.frustumCulled=!1,this.bodies.instanceMatrix.setUsage(jm);const _=new Ee;for(let v=0;v<a;v++)this.bodies.setColorAt(v,_.set(hg[v%hg.length]));this.group.add(this.pts,this.bodies),this.update(0)}update(e,n=0){const i=this.posAttr.array,r=this.bodies.instanceMatrix.array;for(let o=0;o<this.cars.length;o++){const a=this.cars[o],l=a.pa;for(a.s+=a.dir*a.v*e,a.s>=l.len?(a.s-=l.len,a.i=0):a.s<0&&(a.s+=l.len,a.i=l.n-2);a.i<l.n-2&&l.cum[a.i+1]<a.s;)a.i++;for(;a.i>0&&l.cum[a.i]>a.s;)a.i--;const c=a.i,h=l.cum[c+1]-l.cum[c]||1,f=(a.s-l.cum[c])/h;let d=l.xs[c+1]-l.xs[c],m=l.zs[c+1]-l.zs[c];const _=Math.hypot(d,m)||1;d/=_,m/=_;const v=-a.lane*a.dir,p=l.xs[c]+(l.xs[c+1]-l.xs[c])*f-m*v,u=l.zs[c]+(l.zs[c+1]-l.zs[c])*f+d*v;let g=l.ys[c]+(l.ys[c+1]-l.ys[c])*f;l.hidden&&l.hidden[c]&&(g-=60);const x=d*a.dir,y=m*a.dir,M=a.dir>0?2.3:-2.3;i[o*3]=p+x*M,i[o*3+1]=g+.75,i[o*3+2]=u+y*M;const S=o*16;r[S]=y,r[S+1]=0,r[S+2]=-x,r[S+3]=0,r[S+4]=0,r[S+5]=1,r[S+6]=0,r[S+7]=0,r[S+8]=x,r[S+9]=0,r[S+10]=y,r[S+11]=0,r[S+12]=p,r[S+13]=g,r[S+14]=u,r[S+15]=1}this.posAttr.needsUpdate=!0,this.bodies.instanceMatrix.needsUpdate=!0;const s=this.pts.material.uniforms;s.uOpacity.value=.1+.9*n,s.uSize.value=2.4+1.4*n}dispose(){this.pts.geometry.dispose(),this.pts.material.dispose(),this.bodies.dispose(),this.bodies.geometry.dispose(),this.bodies.material.dispose()}}class oC{constructor(e,n,i){this.group=new Si,this.trains=[],this.meshes=[],this.slot=[],this.cars=4,this.carLen=13.6,this.dummy=new Lt,e.forEach((r,s)=>{const o=r.len>1400?2:1,a=this.trains.length;for(let h=0;h<o;h++)this.trains.push({ln:r,s:r.through>=0&&h===0?Math.max(80,r.cum[r.through]-160):i.range(80,r.len-80),dir:h%2?-1:1,v:17,wait:0});const l=new wp;l.box(0,0,Math.PI/2,this.carLen/2-.4,1.55,-1,3.2,ve(r.color),0,Q.TRAIN,{roof:ve("#c9ced3")});const c=new hs(l.build(),n,o*this.cars);c.frustumCulled=!1,c.castShadow=!1,this.group.add(c),this.meshes.push(c);for(let h=0;h<o;h++)this.slot[a+h]={mesh:s,base:h*this.cars}}),this.update(0)}at(e,n){n=Math.max(0,Math.min(e.len-.01,n));let i=0,r=e.n-1;for(;r-i>1;){const m=i+r>>1;e.cum[m]<=n?i=m:r=m}const s=(n-e.cum[i])/(e.cum[r]-e.cum[i]||1),o=tt(e.xs[i],e.xs[r],s),a=tt(e.ys[i],e.ys[r],s),l=tt(e.zs[i],e.zs[r],s),c=e.xs[r]-e.xs[i],h=e.ys[r]-e.ys[i],f=e.zs[r]-e.zs[i],d=Math.hypot(c,h,f)||1;return[o,a,l,c/d,h/d,f/d]}update(e){this.trains.forEach((n,i)=>{if(n.wait>0)n.wait-=e;else{n.s+=n.dir*n.v*e;const o=(this.cars-1)*(this.carLen+.6);n.dir>0&&n.s>n.ln.len-10?(n.s=n.ln.len-10-o,n.dir=-1,n.wait=3):n.dir<0&&n.s<10&&(n.s=10+o,n.dir=1,n.wait=3)}const r=this.slot[i],s=this.meshes[r.mesh];for(let o=0;o<this.cars;o++){const a=n.s-n.dir*o*(this.carLen+.6),[l,c,h,f,d,m]=this.at(n.ln,a);this.dummy.position.set(l,c,h),this.dummy.lookAt(l+f*n.dir,c+d*n.dir,h+m*n.dir),this.dummy.updateMatrix(),s.setMatrixAt(r.base+o,this.dummy.matrix)}});for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}head(){const e=this.trains[0];if(!e)return null;const[n,i,r,s,o,a]=this.at(e.ln,e.s+e.dir*5);return{pos:new V(n,i,r),dir:new V(s*e.dir,o*e.dir,a*e.dir),ln:e.ln}}chase(e=26,n=4.2,i=70){const r=this.trains[0];if(!r)return null;const s=this.cars*(this.carLen+.6),[o,a,l]=this.at(r.ln,r.s-r.dir*(s+e)),[c,h,f]=this.at(r.ln,r.s+r.dir*i);return{pos:new V(o,a+n,l),look:new V(c,h+2.5,f)}}dispose(){for(const e of this.meshes)e.dispose(),e.geometry.dispose()}}class dg{constructor(e,n,i,r){this.group=new Si,this.boats=[],this.mesh=null,this.dummy=new Lt;for(const o of e.rivers){if(o.colorOnly)continue;let a=-1,l=-1;for(let h=0;h<o.len;h+=20){const f=Dr(o.pts,o.cum,h);n(f.x,f.z)&&(a<0&&(a=h),l=h)}if(a<0||l-a<300)continue;const c=Math.max(2,Math.round((l-a)/420));for(let h=0;h<c;h++){const f=o.hw*e.riverWidth;this.boats.push({river:o,s0:a,s1:l,s:tt(a,l,(h+r.next())/c),v:r.range(5,8)*(r.chance(.5)?1:-1),lane:r.range(-.45,.45)*f})}}if(this.count=this.boats.length,!this.count)return;const s=new wp;s.box(0,0,Math.PI/2,16,3.6,-1.2,1.6,ve("#1d2a3a"),0,Q.PLAIN,{roof:ve("#6d7074")}),s.box(0,1.5,Math.PI/2,11.5,3,1.6,4.6,ve("#e8e2d4"),11,Q.HYD,{vBase:1.6}),s.box(0,.5,Math.PI/2,8,2.6,4.6,7.4,ve("#e8e2d4"),13,Q.HYD,{vBase:4.6}),s.box(0,.5,Math.PI/2,8.4,2.8,7.4,7.7,ve("#ffcf7a"),0,Q.GOLD),s.box(0,-12.5,Math.PI/2,.3,3.5,1.6,2.4,ve("#ffcf7a"),0,Q.GOLD),this.mesh=new hs(s.build(),i,this.count),this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.update(0)}update(e){this.mesh&&(this.boats.forEach((n,i)=>{n.s+=n.v*e,n.s>n.s1?(n.s=n.s1,n.v=-n.v):n.s<n.s0&&(n.s=n.s0,n.v=-n.v);const r=Dr(n.river.pts,n.river.cum,n.s),s=Math.sign(n.v),o=r.x-r.tz*n.lane*s,a=r.z+r.tx*n.lane*s;this.dummy.position.set(o,0,a),this.dummy.lookAt(o+r.tx*s,0,a+r.tz*s),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0)}dispose(){var e,n;(e=this.mesh)==null||e.dispose(),(n=this.mesh)==null||n.geometry.dispose()}}class aC{constructor(e){this.rw=e,this.group=new Si,this.u=.15,this.dir=1,this.dummy=new Lt;const n=new xs(4.2,3.2,3.2);n.translate(0,-3.8,0);const i=new Io({color:"#c8322b",roughness:.5,emissive:new Ee("#ff5a3c"),emissiveIntensity:0});this.mesh=new hs(n,i,2),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}update(e,n){this.u+=this.dir*e*.012,this.u>.95?(this.u=.95,this.dir=-1):this.u<.05&&(this.u=.05,this.dir=1);const i=[[this.u,2.4],[1-this.u,-2.4]],r=Math.atan2(this.rw.b[2]-this.rw.a[2],this.rw.b[0]-this.rw.a[0]);i.forEach(([s,o],a)=>{const l=jc(this.rw,s,o);this.dummy.position.set(l[0],l[1],l[2]),this.dummy.rotation.set(0,-r,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(a,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.material.emissiveIntensity=n*.8}midpoint(){return jc(this.rw,.5,0)}}function pg(t,e,n,i,r,s,o,a){if(e.greenery<=0)return null;const l=Math.min(i*1.75,1900),c=12.5,h=[],f=t.noise,d=ve(n.terrain.green),m=ve(n.terrain.green2),_=[],v=16e3;for(let b=-l;b<l&&h.length/4<v;b+=c)for(let T=-l;T<l&&h.length/4<v;T+=c){const w=r[0]+T+a.range(-.45,.45)*c,C=r[1]+b+a.range(-.45,.45)*c;if(t.d(w,C)<5)continue;const A=s(w,C),I=f.noise(w*.0045+17,C*.0045-3),F=o.get(w,C);if(F!==Xt.FREE&&F!==255)continue;let U;if(A){const k=t.slope(w,C,4);U=e.greenery*(.22+(I>.42-e.greenery*.35?.85:0)+Math.min(.6,k*.6))}else{const k=Math.hypot(w-r[0],C-r[1]);U=(.25+e.greenery*.7)*(k>i*1.55?.5:1)}if(a.next()>U)continue;const W=a.range(3.2,6.8)*(A?.9:1.1);h.push(w,t.h(w,C)+W*.75,C,W);const N=a.next();_.push(tt(d.r,m.r,N)*a.range(.85,1.1),tt(d.g,m.g,N)*a.range(.9,1.12),tt(d.b,m.b,N)*a.range(.85,1.1))}const p=h.length/4;if(!p)return null;const u=new Mp(1,0),g=u.getAttribute("position"),x=new Float32Array(g.count*3);for(let b=0;b<g.count;b++){const T=g.getX(b),w=g.getY(b),C=g.getZ(b),D=Math.hypot(T,w,C)||1;x[b*3]=T/D,x[b*3+1]=w/D,x[b*3+2]=C/D}u.setAttribute("normal",new Pt(x,3));const y=new Io({roughness:.9}),M=new hs(u,y,p);M.userData.noReflect=!0;const S=new Lt,E=new Ee;for(let b=0;b<p;b++){S.position.set(h[b*4],h[b*4+1],h[b*4+2]);const T=h[b*4+3];S.scale.set(T*1.12,T*(.85+b%7*.055),T),S.rotation.y=b*1.7,S.updateMatrix(),M.setMatrixAt(b,S.matrix),M.setColorAt(b,E.setRGB(_[b*3],_[b*3+1],_[b*3+2]))}return M.castShadow=!0,M.receiveShadow=!0,M}function Wl(t,e,n,i=1.2){if(!t.length)return null;const r=new Ht;r.setAttribute("position",new vt(t,3));const s=t.length/3,o=new Float32Array(s*3);for(let l=0;l<s;l++)o[l*3]=e.r,o[l*3+1]=e.g,o[l*3+2]=e.b;r.setAttribute("color",new Pt(o,3)),r.computeBoundingSphere();const a=new m_(r,T_(n,i));return a.renderOrder=3,a}function lC(t){return 320+t.citySize*680}function cC(t,e){const n=lC(e),[i,r]=t.center,s=(o,a)=>{const l=Math.hypot(o-i,a-r)+t.lowNoise(o,a)*n*.12;return 1-lt(n*.84,n*1.02,l)};return{R:n,f:s,inCity:(o,a)=>s(o,a)>.5}}let jl=null;function uC(t,e,n,i){const r=t.N,s=r+1,o=s*s,a=new Float32Array(o*3);for(let M=0,S=0;M<=r;M++)for(let E=0;E<=r;E++,S++)a[S*3]=t.axis[E],a[S*3+1]=t.heights[S],a[S*3+2]=t.axis[M];const l=new Ht;if(l.setAttribute("position",new Pt(a,3)),!jl||jl.count!==r*r*6){const M=new Uint32Array(r*r*6);let S=0;for(let E=0;E<r;E++)for(let b=0;b<r;b++){const T=E*s+b;M[S++]=T,M[S++]=T+s,M[S++]=T+1,M[S++]=T+1,M[S++]=T+s,M[S++]=T+s+1}jl=new Pt(M,1)}l.setIndex(jl),l.computeVertexNormals();const c=l.getAttribute("normal").array,h=new Float32Array(o*3),f=new Float32Array(o),d=e.terrain,m=ve(d.rock),_=ve(d.moss),v=ve(d.green),p=ve(d.green2),u=ve(d.urban),g=ve(d.sand),x=t.noise;for(let M=0,S=0;M<=r;M++)for(let E=0;E<=r;E++,S++){const b=t.axis[E],T=t.axis[M],w=t.heights[S],C=t.dist[S],D=c[S*3+1],A=.5+.5*x.noise(b*.012,T*.012),I=.5+.5*x.noise(b*.004+5,T*.004-2),F=C>0?n(b,T):0;let U=tt(v.r,p.r,I),W=tt(v.g,p.g,I),N=tt(v.b,p.b,I);const k=F*(.75+.25*A);U=tt(U,u.r*(.9+.2*A),k),W=tt(W,u.g*(.9+.2*A),k),N=tt(N,u.b*(.9+.2*A),k);const B=lt(.82,.55,D),$=tt(m.r,_.r,A),ne=tt(m.g,_.g,A),xe=tt(m.b,_.b,A);U=tt(U,$,B),W=tt(W,ne,B),N=tt(N,xe,B);const q=1-lt(1.5,7,w);U=tt(U,g.r,q),W=tt(W,g.g,q),N=tt(N,g.b,q),h[S*3]=U,h[S*3+1]=W,h[S*3+2]=N,f[S]=F}l.setAttribute("color",new Pt(h,3)),l.setAttribute("aUrban",new Pt(f,1)),l.computeBoundingSphere();const y=new jt(l,i);return y.receiveShadow=!0,y.castShadow=!0,y}function hC(t,e){const n=ve("#77736c"),i=ve("#0c0c0e"),r=ve("#ffffff");for(const s of e)if(s.hidden)for(let o=0;o<s.n-1;o++){if(s.hidden[o]===s.hidden[o+1])continue;const a=s.hidden[o]?o+1:o,l=s.hidden[o]?o:o+1,c=s.xs[l]-s.xs[a],h=s.zs[l]-s.zs[a],f=Math.hypot(c,h)||1,d=Math.atan2(h,c)+Math.PI/2,m=s.xs[a]+c/f*2.5,_=s.zs[a]+h/f*2.5,v=s.ys[a],p=s.width/2+2.5;t.box(m,_,d,p,1.6,v-2,v+9.5,n,0,Q.STONE,{vBase:v-2});const u=m-c/f*1.7,g=_-h/f*1.7;t.box(u,g,d,s.width/2,.08,v,v+6.8,i,0,Q.PLAIN,{top:!1}),t.box(u,g,d,s.width/2,.1,v+7.2,v+7.6,r,0,Q.EDGE,{top:!1})}}function fC(t,e,n,i){const r=[],s=t.OUT*.92;for(let o=0;o<9e3&&r.length<3*3200;o++){const a=i.range(-s,s),l=i.range(-s,s);if(Math.hypot(a-n[0],l-n[1])<e*1.25)continue;const h=t.d(a,l);if(h<6)continue;const f=t.h(a,l),d=.5+.5*t.noise.noise(a*.0026+31,l*.0026-17),m=lt(.5,.78,d)*(1-lt(t.maxH*.45,t.maxH*.8,f))*(.5+.5*Math.exp(-h/300));i.next()>m||r.push(a,f+3+i.next()*8,l)}return r}const Xl=["菜园坝立交","黄桷湾立交","苏家坝立交"];function dC(t,e,n){const i=performance.now(),r=uo[t.style],s=new si(t.seed*977+13),{R:o,f:a,inCity:l}=cC(e,t),c=e.center,h=[],f=new wp,d=new UA,m=[],_=[],v=[],p=[],u=[],g=new uA(o*1.75+160,3),x=new Si,y=VA(e,t,h),M=BA(e,t,l,h),S=t.jiefangbei?jA(e,o,h):null,E=t.lift?YA(e,o,c,l,g,h,s.fork(21)):null,b=t.escalator?$A(e,o,c,l,g,h,s.fork(22)):null,T=CA(e,t,c,l,s.fork(1),h),w=MA(e,t,o,l,s.fork(2),h,M),C=EA(e,t,o,c,l,s.fork(3),h),D=bA(e,t,o,c,l,s.fork(4),h),A=[...w.map(O=>O.path),...C.flatMap(O=>O.paths)],I=pA({t:e,p:t,rng:s.fork(5),R:o,center:c,reserved:h,inCity:l},A);gA(g,I.paths);for(const O of D)for(let te=0;te<O.n;te++)O.hidden[te]||g.disc(O.xs[te],O.zs[te],7,Xt.RAIL);for(const O of C)g.disc(O.x,O.z,O.r*1.3,Xt.RESERVED,!1);if(T)for(const O of[T.a,T.b])g.disc(O[0],O[2],16,Xt.RESERVED);if(y&&u.push(WA(f,e,t,r,y,g,d,_)),M&&u.push(HA(f,e,r,M,s.fork(6),g,d,m)),S){const O=qA(f,e,r,g,S,d,s.fork(7),v);O&&u.push(O)}E&&u.push(KA(f,E,r,d)),b&&u.push(ZA(f,e,b,r,m));for(const O of D)if(AA(f,e,O),O.through>=0){const te=QA(f,e,r,O,g,d);te&&u.push(te)}for(const O of w)SA(f,O,p,r.arch),u.push({text:O.name,x:O.mid[0],y:O.mid[1]+55,z:O.mid[2],kind:"transit"});const F=new Set;if(C.forEach((O,te)=>{let de=O.hint>=0&&!F.has(O.hint)?O.hint:te;for(;F.has(de%Xl.length);)de++;F.add(de%Xl.length),u.push({text:Xl[de%Xl.length],sub:`${O.levels} 层 · ${O.paths.length} 条匝道`,x:O.x,y:O.g+8+O.levels*7.2+40,z:O.z,kind:"transit"})}),T){RA(f,e,T,p);const O=(T.a[0]+T.b[0])/2,te=(T.a[2]+T.b[2])/2;u.push({text:"长江索道",sub:"空中公交 · 跨江",x:O,y:Math.max(T.a[1],T.b[1])+30,z:te,kind:"transit"})}const U=[];vA(f,I.paths,e,{deck:ve("#3a3b3f"),side:ve("#8f8b84"),barrier:ve("#a29d94")},U,v,s.fork(9),m),hC(f,I.paths);const W=I.paths.filter(O=>O.stairs).length,N=eC({t:e,p:t,pal:r,rng:s.fork(10),occ:g,R:o,center:c,inCity:l,geo:f,signs:d,lanterns:m,beacons:_});N.hillBest&&N.hillBest.floor>=6&&u.push({text:`天桥入户 · ${N.hillBest.floor} 楼即 1 楼`,x:N.hillBest.x,y:N.hillBest.y,z:N.hillBest.z,kind:"transit"});const k=uC(e,r,a,n.terrain);x.add(k);const B=new jt(f.build(),n.city);if(B.castShadow=!0,B.receiveShadow=!0,x.add(B),U.length){const O=new _p(1,1,1,10,1,!0);O.translate(0,.5,0);const te=new hs(O,new Io({color:"#9c978f",roughness:.85}),U.length),de=new Lt;U.forEach((ge,Te)=>{de.position.set(ge.x,ge.y0,ge.z),de.scale.set(ge.r,Math.max(.5,ge.y1-ge.y0),ge.r),de.updateMatrix(),te.setMatrixAt(Te,de.matrix)}),te.castShadow=!0,te.receiveShadow=!0,x.add(te)}const $=s.fork(11).next()*1e9;let ne=pg(e,t,r,o,c,l,g,new si($));ne&&x.add(ne);const xe=d.build();xe&&x.add(xe);const q=Wl(v,new Ee(1.8,1.05,.45),4.2),ee=Wl(m,new Ee(2.2,.35,.18),3.2),ce=Wl(_,new Ee(2.4,.15,.1),3.6),ae=Wl(fC(e,o,c,s.fork(15)),new Ee(1.5,.95,.5),5,1);for(const O of[q,ee,ce,ae])O&&x.add(O);let _e=null;const Oe=ve(r.cable).clone();if(p.length){const O=new Ht;O.setAttribute("position",new vt(p,3)),_e=new xb(O,new p_({color:Oe.clone(),transparent:!0,opacity:.6,depthWrite:!1})),_e.userData.noReflect=!0,x.add(_e)}const Pe=s.fork(12).next()*1e9;let Le=t.traffic>.01?new fg(I.paths,t.traffic,new si(Pe)):null;Le&&x.add(Le.group);const re=D.length?new oC(D,n.city,s.fork(13)):null;re&&x.add(re.group);const ye=T?new aC(T):null;ye&&x.add(ye.group);const H=s.fork(14).next()*1e9,Ke=(O,te)=>Math.hypot(O-c[0],te-c[1])<o*1.3;let Be=t.boats?new dg(e,Ke,n.city,new si(H)):null;Be&&x.add(Be.group);let Qe=0;for(let O=0;O<70;O++)for(let te=0;te<70;te++){const de=c[0]-o+O/69*2*o,ge=c[1]-o+te/69*2*o;l(de,ge)&&(Qe=Math.max(Qe,e.h(de,ge)))}const Ve=I.paths.reduce((O,te)=>O+te.len,0),dt=C.reduce((O,te)=>Math.max(O,te.levels),0),He=D.some(O=>O.through>=0),z=2+Math.min(2.4,Qe/110)+(dt?dt*.3+C.length*.15:0)+D.length*.25+(He?.5:0)+(E?.2:0)+(b?.2:0)+(T?.15:0)+Math.min(.3,W/40)+Math.min(.8,N.skybridges/50)+Math.min(.6,N.hillBridges/25)+Math.min(.5,w.length*.08)+t.terraces*.3,R={buildings:N.total+(y?8:0),cbd:N.cbd,res:N.res,old:N.old,stilt:N.stilt,interchanges:C.length,interchangeLevels:dt,bridges:w.length,monorail:D.length,skybridges:N.skybridges,hillBridges:N.hillBridges,stairs:W,relief:Math.round(Qe),maxTop:Math.round(N.maxTop),trees:ne?ne.count:0,cars:Le?Le.count:0,boats:Be?Be.count:0,roadKm:Math.round(Ve)/1e3,index8d:Math.round(gt(z,0,9.9)*10)/10,genMs:0,throughBuilding:He},Y=24,se=o*1.8+200,le=Math.ceil(2*se/Y),ie=new Float32Array(le*le),De=(O,te,de,ge)=>{const Te=Math.floor((O-de+se)/Y),qe=Math.floor((O+de+se)/Y),pt=Math.floor((te-de+se)/Y),Jt=Math.floor((te+de+se)/Y);for(let ct=Math.max(0,pt);ct<=Math.min(le-1,Jt);ct++)for(let At=Math.max(0,Te);At<=Math.min(le-1,qe);At++)ie[ct*le+At]=Math.max(ie[ct*le+At],ge)};for(const O of N.list)De(O.x,O.z,Math.max(O.hw,O.hd)+4,O.top);for(const O of u)De(O.x,O.z,O.text.startsWith("来福士")?110:30,O.y-30);const me=(O,te)=>{const de=Math.floor((O+se)/Y),ge=Math.floor((te+se)/Y),Te=de>=0&&ge>=0&&de<le&&ge<le?ie[ge*le+de]:0;return Math.max(e.h(O,te),Te)},fe=(O,te,de)=>new V(O,te,de),et=Math.max(Qe,120),ue=(O,te,de,ge,Te=18)=>{let qe=Math.max(ge,me(O,te)+Te);for(let pt=0;pt<40;pt++){let Jt=!1;for(let ct=0;ct<.85;ct+=.025){const At=O+(de.x-O)*ct,fn=te+(de.z-te)*ct,pi=qe+(de.y-qe)*ct;if(me(At,fn)+Te>pi){Jt=!0;break}}if(!Jt)break;qe+=15}return{pos:fe(O,qe,te),look:de}},be=e.tip?[e.tip[0]*.42+c[0]*.58,e.tip[1]*.42+c[1]*.58]:[c[0],c[1]],Ge=(O,te,de)=>{var Jt;const ge=fe(be[0],Math.max(et*.61,(((Jt=u.find(ct=>ct.text.startsWith("来福士")))==null?void 0:Jt.y)??0)*.41),be[1]),Te=lo.degToRad(O);let qe=null,pt=-1e9;for(let ct=-18;ct<=18;ct+=6){const At=Te+lo.degToRad(ct);for(const fn of de){const pi=be[0]+Math.cos(At)*fn,er=be[1]+Math.sin(At)*fn,tr=Math.max(ge.y+fn*te,me(pi,er)+38),Qa={pos:fe(pi,tr,er),look:ge};let nr=0,zo=0;const Fo=Math.atan2(ge.z-er,ge.x-pi);for(let ir=-.5;ir<=.51;ir+=.25)for(let L=40;L<fn*(Math.abs(ir)<.1?.72:.42);L+=32){const j=pi+Math.cos(Fo+ir)*L,K=er+Math.sin(Fo+ir)*L;nr+=Math.max(0,me(j,K)+24-tt(tr,ge.y,L/fn))*(ir===0?4:1),zo++}nr/=zo;const _u=e.d(pi,er)<-12?1:0,Ja=-tr*.16-nr*3+_u*38-Math.abs(ct)*2-Math.abs(fn-de[1])*.12;Ja>pt&&(pt=Ja,qe=Qa)}}return qe??ue(be[0]+Math.cos(Te)*de[1],be[1]+Math.sin(Te)*de[1],ge,260)},We=Math.max(800,o*1.34,et*3.15),Ce=Ge(e.def.heroAz,.115,[We*.92,We,We*1.1]),Xe=[Ce];if(e.def.vistaAz!==void 0&&Xe.push(Ge(e.def.vistaAz,.42,[o*1.25,o*1.45,o*1.65])),M){const O=w.find(qe=>qe.name==="千厮门大桥"),te=O&&Math.sign((O.mid[0]-M.x)*M.tx+(O.mid[2]-M.z)*M.tz)||1,de=M.h+34,ge=M.x-M.nx*240-M.tx*te*70,Te=M.z-M.nz*240-M.tz*te*70;Xe.push(ue(ge,Te,fe(M.x+M.nx*20+M.tx*te*50,de,M.z+M.nz*20+M.tz*te*50),26,8))}const ke=D.find(O=>O.through>=0);if(ke){const O=ke.through,te=Math.max(0,O-3),de=Math.min(ke.n-1,O+3),ge=ke.xs[de]-ke.xs[te],Te=ke.zs[de]-ke.zs[te],qe=Math.hypot(ge,Te)||1;for(const pt of[1,-1]){const Jt=ke.xs[O]-Te/qe*80*pt+ge/qe*60,ct=ke.zs[O]+ge/qe*80*pt+Te/qe*60;if(e.h(Jt,ct)<ke.ys[O]){Xe.push(ue(Jt,ct,fe(ke.xs[O],ke.ys[O]+6,ke.zs[O]),ke.ys[O]+4,6));break}}}if(C[0]){const O=C[0];Xe.push(ue(O.x+O.r*1.7,O.z+O.r*1.2,fe(O.x,O.g+20,O.z),O.g+70))}if(y&&Xe.push(ue(y.x+y.ax*460+y.az*180,y.z+y.az*460-y.ax*180,fe(y.x,160,y.z),120)),S){const O=e.h(S[0],S[1]);Xe.push(ue(S[0]+170,S[1]+120,fe(S[0],O+20,S[1]),O+90))}Xe.length<3&&Xe.push(ue(c[0]-o*.9,c[1]+o*.6,fe(c[0],et*.4,c[1]),et+o*.4));const G=(()=>{const O=u.find(ge=>ge.text==="解放碑");if(O){const{x:ge,y:Te,z:qe}=O;return{pos:fe(ge-23.38,Te-41.5,qe-13.5),look:fe(ge,Te-32,qe)}}const te=w[0];if(te){const{path:ge,wA:Te,wB:qe}=te,pt=fn=>Math.hypot(ge.xs[fn]-c[0],ge.zs[fn]-c[1]),[Jt,ct]=pt(Te)>pt(qe)?[Te,qe]:[qe,Te],At=Math.round(tt(Jt,ct,.21));return{pos:fe(ge.xs[At],ge.ys[At]+3.5,ge.zs[At]),look:fe(ge.xs[ct],ge.ys[ct]+36,ge.zs[ct])}}const de=I.paths.filter(ge=>{var Te;return ge.kind==="main"&&!ge.stairs&&!((Te=ge.hidden)!=null&&Te.some(Boolean))}).sort((ge,Te)=>Te.len-ge.len)[0];if(de){const ge=Math.floor(de.n/2),Te=Math.min(de.n-1,ge+7);return{pos:fe(de.xs[ge],de.ys[ge]+3.5,de.zs[ge]),look:fe(de.xs[Te],de.ys[Te]+11,de.zs[Te])}}return M?{pos:fe(M.x-M.nx*65,M.h+4,M.z-M.nz*65),look:fe(M.x,M.h+30,M.z)}:{pos:fe(c[0],me(...c)+3,c[1]),look:Ce.look.clone()}})();function Se(O){const te=u.find(qe=>qe.text===O);if(!te)return null;if(M&&O==="洪崖洞")return{pos:fe(M.x-M.nx*156,M.h+48,M.z-M.nz*156),look:fe(te.x,M.h+40,te.z)};if(y&&O.startsWith("来福士")){const qe=y.x+y.ax*510+y.az*305,pt=y.z+y.az*510-y.ax*305;return{pos:fe(qe,Math.max(te.y*.69,me(qe,pt)+36),pt),look:fe(y.x,te.y*.53,y.z)}}const de=O.includes("立交")?320:O.includes("大桥")||O.includes("索道")?355:165,ge=fe(te.x,Math.max(e.h(te.x,te.z)+6,te.y-(te.kind==="transit"?36:17)),te.z);let Te=null;for(let qe=0;qe<16;qe++){const pt=qe*Math.PI/8,Jt=te.x+Math.cos(pt)*de,ct=te.z+Math.sin(pt)*de,At=ue(Jt,ct,ge,ge.y+de*.34,8);(!Te||At.pos.y<Te.pos.y)&&(Te=At)}return Te}let J=0;const oe=(O,te,de)=>{O&&(O.material.uniforms[te].value=de)},we={group:x,traffic:Le,trains:re,cabins:ye,labels:u,stats:R,R:o,center:c,tour:Xe,street:G,monoLines:D,hero:Ce,solidAt:me,focusLandmark:Se,update(O,te){Le==null||Le.update(O,te),re==null||re.update(O),ye==null||ye.update(O,te),Be==null||Be.update(O),J+=O,oe(ce,"uOpacity",te*(.35+.65*(Math.sin(J*3.2)>.2?1:0))),oe(q,"uOpacity",te*.9),oe(ee,"uOpacity",.15+te*.85),oe(ae,"uOpacity",te*.85),_e&&_e.material.color.copy(Oe).multiplyScalar(.6+te*.45)},setTraffic(O){Le&&(x.remove(Le.group),Le.dispose(),Le=null),O>.01&&(Le=new fg(I.paths,O,new si(Pe)),x.add(Le.group)),we.traffic=Le,R.cars=Le?Le.count:0},setGreenery(O){ne&&(x.remove(ne),ne.dispose(),ne.geometry.dispose(),ne.material.dispose()),ne=pg(e,{...t,greenery:O},r,o,c,l,g,new si($)),ne&&x.add(ne),R.trees=ne?ne.count:0},setBoats(O){Be&&(x.remove(Be.group),Be.dispose(),Be=null),O&&(Be=new dg(e,Ke,n.city,new si(H)),x.add(Be.group)),R.boats=Be?Be.count:0},dispose(){x.traverse(O=>{var ge;const te=O;te instanceof hs&&te.dispose(),(ge=te.geometry)==null||ge.dispose();const de=te.material;de&&de!==n.city&&de!==n.terrain&&te!==xe&&(Array.isArray(de)?de.forEach(Te=>Te.dispose()):de.dispose())}),x.clear()}};return R.genMs=Math.round(performance.now()-i),we}class xu extends jt{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Nn;const i=this,r=n.color!==void 0?new Ee(n.color):new Ee(8355711),s=n.textureWidth||512,o=n.textureHeight||512,a=n.clipBias||0,l=n.shader||xu.ReflectorShader,c=n.multisample!==void 0?n.multisample:4,h=new Fi,f=new V,d=new V,m=new V,_=new ft,v=new V(0,0,-1),p=new Rt,u=new V,g=new V,x=new Rt,y=new ft,M=this.camera,S=new Fn(s,o,{samples:c,type:fi}),E=new Bt({name:l.name!==void 0?l.name:"unspecified",uniforms:To.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=S.texture,E.uniforms.color.value=r,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(b,T,w){if(d.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(w.matrixWorld),_.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(_),u.subVectors(d,m),u.dot(f)>0)return;u.reflect(f).negate(),u.add(d),_.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(_),v.add(m),g.subVectors(d,v),g.reflect(f).negate(),g.add(d),M.position.copy(u),M.up.set(0,1,0),M.up.applyMatrix4(_),M.up.reflect(f),M.lookAt(g),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(M.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=M.projectionMatrix;x.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],x.z=-1,x.w=(1+C.elements[10])/C.elements[14],p.multiplyScalar(2/p.dot(x)),C.elements[2]=p.x,C.elements[6]=p.y,C.elements[10]=p.z+1-a,C.elements[14]=p.w,i.visible=!1;const D=b.getRenderTarget(),A=b.xr.enabled,I=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(S),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(T,M),b.xr.enabled=A,b.shadowMap.autoUpdate=I,b.setRenderTarget(D);const F=w.viewport;F!==void 0&&b.state.viewport(F),i.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}}xu.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function pC(){const t=new Bt({uniforms:{uZenith:{value:new Ee("#223")},uHorizon:{value:new Ee("#556")},uSunDir:{value:new V(0,1,0)},uSunCol:{value:new Ee("#fff")},uNight:{value:0},uStars:{value:0},uGlow:{value:new Ee("#ff9a50")}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
        vec4 p = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,fragmentShader:`
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSunDir;
      uniform vec3 uSunCol;
      uniform float uNight;
      uniform float uStars;
      uniform vec3 uGlow;
      varying vec3 vDir;
      ${Ap}
      float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-0.04, 0.46, h), 0.54));
        if (h < 0.0) c = uHorizon * (1.0 + h * 0.6);
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        float sunUp = smoothstep(-0.12, 0.05, uSunDir.y);
        c += uSunCol * (pow(sd, 1400.0) * 14.0 + pow(sd, 28.0) * 0.32 + pow(sd, 4.0) * 0.08) * sunUp;
        // 城市光污染：夜间地平线的暖色辉光
        c += uGlow * uNight * 0.155 * exp(-max(h, 0.0) * 12.0);
        // 从观察方向采样薄云，镜头转动时云层保持在天穹上。
        if (h > 0.005) {
          vec2 uv = d.xz / (h + 0.09);
          float n = fbm(uv * vec2(0.81, 1.8) + 8.1);
          float veil = smoothstep(0.46, 0.75, n) * smoothstep(0.03, 0.17, h);
          c = mix(c, uHorizon * 0.72 + uSunCol * (0.13 + sd * 0.22), veil * (0.55 - 0.31 * uNight));
        }
        if (uStars > 0.01 && h > 0.04) {
          vec3 q = d * 700.0;
          vec3 sp = floor(q);
          float s = hash(sp);
          float r = length(fract(q) - 0.5);
          float star = step(0.9972, s) * (1.0 - smoothstep(0.05, 0.42, r)) * (0.35 + 0.65 * hash(sp + 3.0));
          c += vec3(star) * uStars * smoothstep(0.04, 0.3, h) * 1.1;
        }
        gl_FragColor = vec4(c, 1.0);
      }
    `,side:vn,depthWrite:!1,depthTest:!0,fog:!1}),e=new jt(new gu(8e3,48,24),t);return e.frustumCulled=!1,e.renderOrder=1,e}const Ap=`
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
`,Fs={uColor:{value:new Ee("#9aa")},uDensity:{value:.5},uTime:{value:0},uGlow:{value:new Ee("#ff9a50")},uNight:{value:0}};function mC(){const t=new Si,e=[{y:6,k:1,s:0},{y:17,k:.75,s:3.7},{y:32,k:.45,s:9.1}];for(const n of e){const i=new Bt({uniforms:{...Fs,uK:{value:n.k},uSeed:{value:n.s}},vertexShader:`
        varying vec3 vWp;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWp = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform vec3 uGlow;
        uniform float uDensity;
        uniform float uTime;
        uniform float uK;
        uniform float uSeed;
        uniform float uNight;
        varying vec3 vWp;
        ${Ap}
        void main() {
          vec2 p = vWp.xz * 0.0024 + vec2(uSeed, uSeed * 0.7) + vec2(uTime * 0.006, uTime * 0.0025);
          float n = fbm(p);
          float a = smoothstep(0.5, 0.86, n) * uDensity * uK * 0.5;
          float dc = length(vWp - cameraPosition);
          a *= smoothstep(20.0, 260.0, dc);
          a *= 1.0 - smoothstep(1900.0, 2600.0, length(vWp.xz));
          vec3 v = normalize(cameraPosition - vWp);
          a *= smoothstep(0.02, 0.22, abs(v.y)) * mix(1.0, 0.4, smoothstep(0.45, 0.95, abs(v.y)));
          vec3 c = uColor + uGlow * uNight * 0.12 * n;
          gl_FragColor = vec4(c, a);
        }
      `,transparent:!0,depthWrite:!1,side:ai,forceSinglePass:!0}),r=new jt(new Do(5400,5400,1,1),i);r.rotation.x=-Math.PI/2,r.position.y=n.y,r.renderOrder=5,r.frustumCulled=!1,t.add(r)}return t.userData.noReflect=!0,t}const gC={name:"CQWater",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uY:{value:new Ee("#8a7650")},uJ:{value:new Ee("#4a6b5e")},uTime:{value:0},uNight:{value:0},uLight:{value:1},uRefl:{value:.5},fogColor:{value:new Ee},fogDensity:{value:4e-4}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute float aRiver;
    attribute float aShore;
    varying vec4 vUv;
    varying float vRiver;
    varying float vShore;
    varying vec3 vWp;
    varying float vDist;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vRiver = aRiver;
      vShore = aShore;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWp = wp.xyz;
      vec4 mv = viewMatrix * wp;
      vDist = -mv.z;
      gl_Position = projectionMatrix * mv;
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec3 uY;
    uniform vec3 uJ;
    uniform vec3 fogColor;
    uniform float uTime;
    uniform float uNight;
    uniform float uLight;
    uniform float uRefl;
    uniform float fogDensity;
    varying vec4 vUv;
    varying float vRiver;
    varying float vShore;
    varying vec3 vWp;
    varying float vDist;
    ${Ap}
    void main() {
      vec2 p = vWp.xz;
      float w1 = n2(p * 0.045 + vec2(uTime * 0.35, uTime * 0.12));
      float w2 = n2(p * 0.11 - vec2(uTime * 0.42, -uTime * 0.25));
      float ripples = n2(p * vec2(0.42, 0.85) + vec2(uTime * 0.75, -uTime * 0.28));
      vec2 dist = (vec2(w1, w2) - 0.5) * vec2(0.004, 0.015);
      dist += (ripples - 0.5) * vec2(0.003, 0.026);
      vec4 uv = vUv;
      uv.xy += dist * uv.w;
      vec3 refl = texture2DProj(tDiffuse, uv).rgb;
      float mixN = (fbm(p * 0.006 + uTime * 0.01) - 0.5) * 0.35;
      float r = smoothstep(0.38, 0.62, vRiver + mixN);
      vec3 base = mix(uY, uJ, r);
      base = mix(base, base * 1.25 + vec3(0.025, 0.02, 0.012), vShore * 0.55);
      base *= 0.9 + 0.2 * (w1 * 0.6 + w2 * 0.4);
      vec3 V = normalize(cameraPosition - vWp);
      float fres = 0.02 + 0.98 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
      float k = clamp(uRefl * (0.3 + 0.7 * fres) + uNight * 0.3, 0.0, 0.92);
      vec3 c = mix(base * uLight, refl, k);
      c += uNight * refl * (0.22 + 0.85 * smoothstep(0.51, 0.92, ripples));
      c += vec3(0.55, 0.5, 0.42) * smoothstep(0.9, 1.0, vShore) * 0.1 * uLight;
      float f = 1.0 - exp(-fogDensity * fogDensity * vDist * vDist);
      c = mix(c, fogColor, f);
      gl_FragColor = vec4(c, 1.0);
    }
  `};function vC(t,e){const n=new Do(10,10,1,1),i=new xu(n,{textureWidth:t,textureHeight:e,clipBias:.002,shader:gC,multisample:0});return i.rotation.x=-Math.PI/2,i.renderOrder=-1,i}function xC(t){const n=t.OUT,i=[],r=[],s=[],o=[],a=.3,l=[];for(let m=0;m<=200;m++){const _=m/200*2-1;l.push(n*(a*_+(1-a)*_*_*_))}const c=[],h=[];t.rivers.forEach((m,_)=>(m.tag===0?c:h).push(_));for(let m=0;m<=200;m++)for(let _=0;_<=200;_++){const v=l[_],p=l[m];i.push(v,-p,0);let u=1e9,g=1e9;for(const M of c)u=Math.min(u,t.sampleCoarse(t.cDist[M],v,p));for(const M of h)g=Math.min(g,t.sampleCoarse(t.cDist[M],v,p));let x;c.length?h.length?x=lt(-24,24,u-g+8):x=0:x=1,r.push(x);const y=t.d(v,p);s.push(gt(1- -y/45,0,1))}const f=201;for(let m=0;m<200;m++)for(let _=0;_<200;_++){const v=m*f+_;s[v]===1&&s[v+1]===1&&s[v+f]===1&&s[v+f+1]===1&&t.d((l[_]+l[_+1])/2,(l[m]+l[m+1])/2)>48||o.push(v,v+f,v+1,v+1,v+f,v+f+1)}const d=new Ht;return d.setAttribute("position",new vt(i,3)),d.setAttribute("aRiver",new vt(r,1)),d.setAttribute("aShore",new vt(s,1)),d.setIndex(o),d.computeBoundingSphere(),d}class _C{constructor(e,n){this.host=e,this.select=n,this.markers=[],this.avoid=[],this.v=new V,this.w=0,this.h=0,this.dirty=!0,this.current=""}build(e){this.clear();const n=document.createDocumentFragment();this.markers=e.map(i=>{const r=document.createElement("button");r.type="button",r.className="map-label "+(i.kind||"landmark"),r.dataset.name=i.text;const s=i.text.split(" · ")[0];r.textContent=s,r.setAttribute("aria-label","定位"+s),r.title=[i.text,i.sub].filter(Boolean).join(" · "),r.addEventListener("click",()=>this.select(i.text)),n.appendChild(r);const o=i.kind==="landmark"?0:i.text.includes("大桥")||s==="李子坝"?1:2;return{el:r,text:i.text,pos:new V(i.x,i.y,i.z),priority:o,x:0,y:0,w:0,h:0,distance:0}}),this.host.appendChild(n),this.dirty=!0}invalidate(){this.dirty=!0}clear(){this.host.replaceChildren(),this.markers=[],this.current=""}measure(){var n;const e=this.host.getBoundingClientRect();this.w=e.width,this.h=e.height,this.avoid=[],(n=this.host.parentElement)==null||n.querySelectorAll("[data-overlay]").forEach(i=>{const r=i.getBoundingClientRect();r.width&&r.height&&this.avoid.push([r.left-e.left,r.top-e.top,r.right-e.left,r.bottom-e.top])});for(const i of this.markers)i.w=i.el.offsetWidth,i.h=i.el.offsetHeight;this.dirty=!1}update(e,n,i,r){if(this.host.hidden===n&&(this.host.hidden=!n,this.dirty=!0),!n)return;this.dirty&&this.measure();const{w:s,h:o}=this,a=s<540?2:s<1e3?3:5,l=this.avoid.slice();for(const h of this.markers)this.v.copy(h.pos).project(e),h.x=Math.round((this.v.x*.5+.5)*s),h.y=Math.round((.5-this.v.y*.5)*o),h.distance=Math.abs(this.v.z)<1?e.position.distanceTo(h.pos):1/0;i!==this.current&&(this.current=i,this.markers.forEach(h=>h.el.classList.toggle("active",h.text===i))),this.markers.sort((h,f)=>+(f.text===i)-+(h.text===i)||h.priority-f.priority||h.distance-f.distance);let c=0;for(const h of this.markers){const{el:f,x:d,y:m,distance:_}=h,v=Math.max(7,Math.min(26,Math.round(m-h.h-102))),p=[d-h.w/2,m-h.h-v,d+h.w/2,m+5];let u=c<a&&_>55&&Number.isFinite(_)&&p[0]>12&&p[2]<s-12&&p[1]>16&&p[3]<o-12&&!l.some(g=>p[0]<g[2]+14&&p[2]>g[0]-14&&p[1]<g[3]+6&&p[3]>g[1]-6);if(u&&h.text!==i){const g=e.position,x=Math.max(.018,20/_);for(let y=x;y<1-Math.max(.04,45/_);y+=x){const M=g.x+(h.pos.x-g.x)*y,S=g.z+(h.pos.z-g.z)*y;if(r(M,S)>g.y+(h.pos.y-g.y)*y+8){u=!1;break}}}u&&(l.push(p),c++,f.style.setProperty("--stem",v+"px"),f.style.transform="translate3d("+d+"px,"+(m-v)+"px,0) translate(-50%,-100%)"),f.classList.contains("visible")!==u&&f.classList.toggle("visible",u)}}}function mg(t,e,n,i,r){const s=i==="fast"||i==="auto"&&r,o=i==="high";return{ratio:Math.min(n,o?2:s?1:1.6,Math.sqrt((o?5e6:s?98e4:26e5)/Math.max(1,t*e))),reflection:s?.33:.5,shadow:o?4096:s?1024:2048,samples:s?0:4,lite:s}}class yC{constructor(){this.start=-1,this.frames=0}reset(){this.start=-1,this.frames=0}sample(e){if(this.start===-1){this.start=e;return}this.frames++;const n=e-this.start;if(n<1e3)return;const i=this.frames*1e3/n;return this.frames=0,this.start=e,i}}const gg=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;class MC{constructor(e,n,i,r,s,o=()=>{},a=()=>{},l=()=>{}){this.host=e,this.onStats=r,this.onView=s,this.onError=o,this.onPending=a,this.onPause=l,this.scene=new k0,this.sun=new Tb("#ffffff",2),this.hemi=new Sb("#bcd","#443",.8),this.sky=pC(),this.envScene=new k0,this.envRT=null,this.envDirty=!0,this.envLast=0,this.fog=new xp("#889",5e-4),this.fogLayers=mC(),this.cityMat=DA(),this.terrainMat=NA(),this.terrain=null,this.terrainKey="",this.shapeKey="",this.city=null,this.prevGeomKey="",this.built={traffic:-1,greenery:-1,boats:!0},this.worldKey="",this.regenPending=!0,this.buildAfter=0,this.dirty=!0,this.lastTime=0,this.meter=new yC,this.slow=!1,this.slowSamples=0,this.quality="auto",this.reduced=window.matchMedia("(prefers-reduced-motion: reduce)"),this.paused=this.reduced.matches,this.manual=!1,this.landmark="",this.reflectionDirty=!0,this.lastReflection=0,this.lastReflected=new ft,this.tmpV2=new ze,this.time=0,this.night=0,this.dayF=1,this.baseFog=5e-4,this.view="orbit",this.tween=null,this.tourT=0,this.fps=0,this.stats=null,this.raf=0,this.disposed=!1,this.firstFrame=!0,this.layoutChanged=()=>{var x,y;const v=(x=this.host.parentElement)==null?void 0:x.querySelector("#panel"),p=this.host.clientWidth,u=this.host.clientHeight;if(!p||!u)return;const g=v==null?void 0:v.getBoundingClientRect();if(g!=null&&g.width){const M=g.top>u*.15,S=M?0:(p-g.left)/2,E=M?Math.min(u*.07,g.height/2):0;this.camera.setViewOffset(p,u,S,E,p,u)}else(y=this.camera.view)!=null&&y.enabled&&this.camera.clearViewOffset();this.reflectionDirty=!0,this.labels.invalidate(),this.invalidate()},this.contextLost=v=>{v.preventDefault(),this.fail("浏览器中断了 3D 渲染。当前城市参数已保留，请重试。")},this.onVisibility=()=>{this.lastTime=0,this.meter.reset(),document.hidden?(cancelAnimationFrame(this.raf),this.raf=0):this.invalidate()},this.onMotionChange=()=>{this.reduced.matches&&this.setPaused(!0)},this.takeControl=()=>{this.manual=!0,this.tween=null,(this.view==="cinematic"||this.view==="monorail"||this.landmark)&&(this.landmark="",this.view="orbit",this.onView("orbit","")),this.controls.enabled=!0,this.controls.autoRotate=!1,this.invalidate()},this.cameraKey=v=>{if(v.metaKey||v.altKey||v.ctrlKey)return;const p={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]};if(v.key==="+"||v.key==="="||v.key==="-")this.zoom(v.key==="-"?1.18:.85);else if(p[v.key]){this.takeControl();const u=this.camera.position.clone().sub(this.controls.target),g=new ad().setFromVector3(u);g.theta+=p[v.key][0],g.phi=gt(g.phi+p[v.key][1],.01,this.controls.maxPolarAngle),this.camera.position.copy(u.setFromSpherical(g).add(this.controls.target)),this.controls.update(0)}else return;v.preventDefault()},this.invalidate=()=>{this.dirty=!0,this.requestFrame()},this.loop=v=>{if(this.raf=0,!(this.disposed||document.hidden))try{const p=this.regenPending&&v>=this.buildAfter;(!this.paused||this.dirty||p||this.tween||this.envDirty)&&this.renderFrame(v),(!this.paused||this.dirty||this.regenPending||this.tween||this.envDirty)&&this.requestFrame()}catch(p){console.error("场景渲染失败",p),this.fail("场景生成中断。可以重试，或恢复默认参数。")}},this.params={...i},this.labels=new _C(n,v=>this.focusLandmark(v));const c=this.renderer=new pb({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),h=mg(e.clientWidth,e.clientHeight,window.devicePixelRatio||1,this.quality,this.slow);c.setPixelRatio(h.ratio),c.setSize(e.clientWidth,e.clientHeight),c.toneMapping=sp,c.outputColorSpace=En,c.shadowMap.enabled=!0,c.shadowMap.type=Nx,c.shadowMap.autoUpdate=!1,c.domElement.setAttribute("aria-label","重庆三维城市，可用方向键旋转，使用加减号缩放"),c.domElement.tabIndex=0,c.domElement.style.display="block",this.camera=new Nn(40,e.clientWidth/Math.max(1,e.clientHeight),3,18e3),this.camera.position.set(900,700,1100),this.controls=new Rb(this.camera,c.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minDistance=25,this.controls.maxDistance=8500,this.controls.autoRotateSpeed=.085,this.controls.zoomSpeed=.9,this.controls.addEventListener("start",this.takeControl),this.controls.addEventListener("change",this.invalidate),c.domElement.addEventListener("pointerdown",this.takeControl,!0),c.domElement.addEventListener("wheel",this.takeControl,{capture:!0,passive:!0}),c.domElement.addEventListener("keydown",this.cameraKey);const f=c.getDrawingBufferSize(new ze),d=new Fn(e.clientWidth,e.clientHeight,{type:fi,samples:h.samples});this.composer=new qb(c,d),this.composer.addPass(new Yb(this.scene,this.camera)),this.bloom=new bo(new ze(f.x/2,f.y/2),.8,.55,.82),this.composer.addPass(this.bloom),this.composer.addPass(new Zb),this.scene.fog=this.fog,this.scene.add(this.sky),this.scene.add(this.sun,this.sun.target,this.hemi),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(h.shadow,h.shadow),this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.8,this.scene.add(this.fogLayers),this.water=vC(Math.floor(f.x*.5),Math.floor(f.y*.5));const m=this.water.onBeforeRender.bind(this.water),_=[];this.water.onBeforeRender=(...v)=>{var u;const p=performance.now();if(!(!this.reflectionDirty&&this.lastReflected.equals(this.camera.matrixWorld)&&p-this.lastReflection<110)){this.lastReflected.copy(this.camera.matrixWorld),this.reflectionDirty=!1,this.lastReflection=p,_.length=0,this.fogLayers.visible&&(this.fogLayers.visible=!1,_.push(this.fogLayers)),(u=this.city)==null||u.group.traverse(g=>{g.userData.noReflect&&g.visible&&(g.visible=!1,_.push(g))});try{m(...v)}finally{for(const g of _)g.visible=!0}}},this.scene.add(this.water),this.pmrem=new rd(c),this.envSky=new jt(new gu(40,32,16),this.sky.material),this.envScene.add(this.envSky),e.appendChild(c.domElement),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),c.domElement.addEventListener("webglcontextlost",this.contextLost),document.addEventListener("visibilitychange",this.onVisibility),this.reduced.addEventListener("change",this.onMotionChange),this.applyVisual(),this.invalidate()}geomKey(e){return JSON.stringify(Object.entries(e).filter(([n])=>n!=="districtPreset"&&!eg.includes(n)&&!Qb.includes(n)))}setParams(e){const n=this.params;this.params={...e};const i=this.geomKey(e),r=i!==this.prevGeomKey;if(r&&this.city&&i!==this.geomKey(n)&&(this.buildAfter=performance.now()+(e.seed!==n.seed||e.style!==n.style?0:135)),this.regenPending!==r&&this.onPending(r),this.regenPending=r,this.city&&!r){let s=!1;e.traffic!==this.built.traffic&&(this.city.setTraffic(e.traffic),this.built.traffic=e.traffic,s=!0),e.greenery!==this.built.greenery&&(this.city.setGreenery(e.greenery),this.built.greenery=e.greenery,this.renderer.shadowMap.needsUpdate=!0,s=!0),e.boats!==this.built.boats&&(this.city.setBoats(e.boats),this.built.boats=e.boats,s=!0),s&&(this.reflectionDirty=!0,this.emitStats())}eg.some(s=>s!=="labels"&&e[s]!==n[s])&&this.applyVisual(n.timeOfDay!==e.timeOfDay),this.invalidate()}async snapshot(){var n;this.regenPending&&(this.buildAfter=0,this.renderFrame(performance.now()));const e=(n=this.camera.view)==null?void 0:n.enabled;try{return e&&(this.camera.clearViewOffset(),this.reflectionDirty=!0),this.composer.render(),new Promise((i,r)=>this.renderer.domElement.toBlob(s=>s?i(s):r(new Error("无法导出图片")),"image/png"))}finally{e&&(this.layoutChanged(),this.composer.render())}}setQuality(e){e!==this.quality&&(this.quality=e,this.slowSamples=0,this.resize(),this.emitStats())}resize(){const e=this.host.clientWidth,n=this.host.clientHeight;if(!e||!n||this.disposed)return;const i=mg(e,n,window.devicePixelRatio||1,this.quality,this.slow);this.renderer.getPixelRatio()!==i.ratio&&(this.renderer.setPixelRatio(i.ratio),this.composer.setPixelRatio(i.ratio));for(const s of[this.composer.renderTarget1,this.composer.renderTarget2])s.samples!==i.samples&&(s.dispose(),s.samples=i.samples);this.sun.shadow.mapSize.x!==i.shadow&&(this.sun.shadow.dispose(),this.sun.shadow.map=null,this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.renderer.shadowMap.needsUpdate=!0),this.renderer.setSize(e,n),this.camera.aspect=e/n,this.camera.updateProjectionMatrix();const r=this.renderer.getDrawingBufferSize(this.tmpV2);this.composer.setSize(e,n),this.bloom.enabled=!i.lite,this.water.getRenderTarget().setSize(Math.max(1,Math.floor(r.x*i.reflection)),Math.max(1,Math.floor(r.y*i.reflection))),this.reflectionDirty=!0,this.layoutChanged()}setPaused(e){this.paused=e,e&&this.tween&&this.flyTo(this.tween.to,this.tween.fov1,!0),this.controls.autoRotate=!e&&this.view==="orbit"&&!this.manual,this.controls.enableDamping=!e,this.lastTime=0,this.meter.reset(),this.onPause(e),this.invalidate()}zoom(e){this.takeControl();const n=this.controls.target;this.camera.position.sub(n).multiplyScalar(e).add(n),this.controls.update(0)}focusLandmark(e){var i;const n=(i=this.city)==null?void 0:i.focusLandmark(e);n&&(this.takeControl(),this.controls.maxPolarAngle=Math.PI*.495,this.landmark=e,this.view="orbit",this.onView("orbit",e),this.flyTo(n,48,!1))}regenerate(){const e=performance.now(),n=this.params,i=`${n.seed}|${n.terrain}`;(!this.terrain||i!==this.terrainKey)&&(this.terrain=new cA(n.seed,n.terrain),this.terrainKey=i,this.shapeKey="");const r=Jb.map(h=>n[h]).join("|");if(this.terrain.shape(n.relief,n.terraces,n.roughness,n.riverWidth),r!==this.shapeKey){this.shapeKey=r;const h=this.water.geometry;this.water.geometry=xC(this.terrain),h.dispose()}const s=!this.city,o=`${n.seed}|${n.terrain}|${n.citySize}`,a=o!==this.worldKey;this.worldKey=o,this.city&&(this.scene.remove(this.city.group),this.city.dispose()),this.city=dC(n,this.terrain,{city:this.cityMat,terrain:this.terrainMat}),this.scene.add(this.city.group),this.prevGeomKey=this.geomKey(n),this.built={traffic:n.traffic,greenery:n.greenery,boats:n.boats},this.labels.build(this.city.labels);const l=performance.now()-e;this.city.stats.genMs=Math.round(l);const c=this.city.R;this.sun.shadow.camera.left=-c*1.35,this.sun.shadow.camera.right=c*1.35,this.sun.shadow.camera.top=c*1.35,this.sun.shadow.camera.bottom=-c*1.35,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=5200,this.sun.shadow.camera.updateProjectionMatrix(),this.applyVisual(),this.renderer.shadowMap.needsUpdate=!0,this.landmark&&this.city.labels.some(h=>h.text===this.landmark)?this.focusLandmark(this.landmark):s||this.landmark||this.view==="monorail"&&!this.city.trains?this.setView(this.landmark?"orbit":this.view,!0):(a&&!this.manual||this.view==="street"||this.view==="monorail")&&this.setView(this.view),this.onPending(!1),this.emitStats()}emitStats(){this.city&&(this.stats={...this.city.stats,fps:Math.round(this.fps),landmarks:this.city.labels,lite:this.quality==="fast"||this.quality==="auto"&&this.slow},this.onStats(this.stats))}applyVisual(e=!0){const n=this.params,i=uo[n.style],r=Math.PI*(n.timeOfDay-6)/12,s=gt(Math.sin(r)*.9,-1,1),o=Math.asin(s),a=new V(Math.cos(r)*Math.cos(o),Math.sin(o),.55*Math.cos(o)).normalize(),l=new V(-.35,.72,-.45).normalize(),c=this.dayF=lt(-.05,.22,s),h=this.night=1-lt(-.03,.2,s),f=S=>new Ee(S),d=f(i.sky.night[0]).lerp(f(i.sky.dusk[0]),lt(-.24,.02,s)).lerp(f(i.sky.day[0]),lt(.04,.38,s)),m=f(i.sky.night[1]).lerp(f(i.sky.dusk[1]),lt(-.17,.05,s)).lerp(f(i.sky.day[1]),lt(.08,.42,s)),_=f(i.sunDusk).lerp(f(i.sunDay),lt(.02,.35,s)),v=this.sky.material.uniforms;v.uZenith.value.copy(d),v.uHorizon.value.copy(m),v.uSunDir.value.copy(a),v.uSunCol.value.copy(_),v.uNight.value=h,v.uStars.value=lt(-.02,-.2,s),v.uGlow.value.set(i.winWarm);const p=c>.03,u=this.city?new V(this.city.center[0],0,this.city.center[1]):new V;this.sun.target.position.copy(u),this.sun.position.copy(u).addScaledVector(p?a:l,2600),this.sun.color.copy(p?_:f(i.moon)),this.sun.intensity=n.sunPower*(p?3.4*c+.2:.45),this.sun.castShadow=!0,this.hemi.color.copy(d).lerp(new Ee("#ffffff"),.35*c),this.hemi.groundColor.set(i.terrain.urban).multiplyScalar(.6);const g=lt(-.32,0,s);this.hemi.intensity=n.ambient*(.4+.45*g+.6*c);const x=m.clone().multiplyScalar(.9).lerp(d,.25*h).lerp(f(i.winWarm).multiplyScalar(.35),h*.1);this.fog.color.copy(x),this.baseFog=14e-5+n.fog*62e-5,this.renderer.setClearColor(m),this.renderer.toneMappingExposure=n.exposure*(.92+h*.28),this.bloom.strength=i.bloom*(.1+.8*h)*(.6+.5*n.neon),this.bloom.threshold=.88-h*.1,this.bloom.radius=.5;const y=Ei;y.uHour.value=n.timeOfDay,y.uNight.value=h,y.uNeon.value=n.neon,y.uLit.value=i.lit*(.75+.25*h),y.uWinWarm.value.set(i.winWarm),y.uWinCool.value.set(i.winCool),y.uNeonA.value.set(i.neonA),y.uNeonB.value.set(i.neonB),y.uNeonC.value.set(i.neonC),y.uEdge.value.set(i.edge),y.uGold.value.set(i.id==="cyber8d"?"#ff9ae6":"#ffb54d"),y.uLamp.value.set(i.id==="cyber8d"?"#c86bff":"#ffa550"),y.uUrbanGlow.value.set(i.winWarm),this.cityMat.envMapIntensity=.25+.6*c,Fs.uColor.value.copy(m).lerp(new Ee("#ffffff"),.25*c).lerp(f(i.winWarm),.08*h),Fs.uDensity.value=n.fog,Fs.uNight.value=h,Fs.uGlow.value.set(i.winWarm);const M=this.water.material.uniforms;M.uY.value.set(i.water.yangtze),M.uJ.value.set(i.water.jialing),M.uNight.value=h,M.uLight.value=.22+.78*c+.15*(1-c)*(1-h),M.uRefl.value=.32+.38*h,M.fogColor.value.copy(x),ja.fogColor.value.copy(x),la.fogColor.value.copy(x),y.uStone.value.set(i.terrain.rock).lerp(new Ee("#b0a898"),.45),this.reflectionDirty=!0,this.fogLayers.visible=n.fog>.001,e&&(this.envDirty=!0,this.renderer.shadowMap.needsUpdate=!0)}setView(e,n=!1){var f;if(e==="monorail"&&this.city&&!this.city.trains&&(e="orbit"),this.manual=!1,this.landmark="",this.view=e,this.onView(e,""),!this.city)return;const{R:i,center:r}=this.city,s=r[0],o=r[1],a=Math.max(this.city.stats.relief,100),l=(d,m,_)=>new V(d,m,_);let c=null,h=40;if(this.controls.autoRotate=!1,this.controls.enabled=!0,this.controls.maxPolarAngle=e==="street"?Math.PI*.77:Math.PI*.495,e==="orbit")c={pos:this.city.hero.pos.clone(),look:this.city.hero.look.clone()},this.controls.autoRotate=!this.paused,h=46;else if(e==="overhead")c={pos:l(s+1,i*2.35,o+i*.12),look:l(s,0,o)};else if(e==="iso"){h=16;const d=i*.98/Math.tan(lo.degToRad(h/2)),m=lo.degToRad(35.26);c={pos:l(s+Math.cos(m)*d*.7071,Math.sin(m)*d,o+Math.cos(m)*d*.7071),look:l(s,a*.25,o)}}else if(e==="street")h=72,c=this.city.street;else if(e==="cinematic")this.tourT=0,this.controls.enabled=!1,c=this.city.tour[0],h=42;else if(e==="monorail"){this.controls.enabled=!1,h=62;const d=(f=this.city.trains)==null?void 0:f.chase();d&&(c=d)}c&&this.flyTo(c,h,n)}flyTo(e,n,i){this.invalidate();const r={pos:this.camera.position.clone(),look:this.controls.target.clone()};i||this.reduced.matches||this.paused?(this.camera.position.copy(e.pos),this.controls.target.copy(e.look),this.camera.lookAt(e.look),this.camera.fov=n,this.camera.updateProjectionMatrix(),this.tween=null):this.tween={from:r,to:{pos:e.pos.clone(),look:e.look.clone()},fov0:this.camera.fov,fov1:n,t:0,dur:this.view==="monorail"?.75:1.1}}updateCamera(e){var s,o,a;if(!this.city)return;const n=this.camera;if(this.tween){const l=this.tween;l.t=Math.min(1,l.t+e/l.dur);const c=gg(l.t);if(this.view==="monorail"){const h=(s=this.city.trains)==null?void 0:s.chase();h&&(l.to.pos.copy(h.pos),l.to.look.copy(h.look))}if(n.position.lerpVectors(l.from.pos,l.to.pos,c),this.controls.target.lerpVectors(l.from.look,l.to.look,c),this.view!=="monorail"&&this.view!=="street"){const h=this.city.solidAt(n.position.x,n.position.z);n.position.y=Math.max(n.position.y,h+12)}n.fov=l.fov0+(l.fov1-l.fov0)*c,n.updateProjectionMatrix(),n.lookAt(this.controls.target),l.t>=1&&(this.tween=null);return}if(this.view==="cinematic"){const l=this.city.tour,c=l.length;this.tourT+=e/9;const h=Math.floor(this.tourT)%c,f=this.tourT-Math.floor(this.tourT),d=gg(f),m=l[h],_=l[(h+1)%c],v=m.pos.clone().lerp(_.pos,d);v.y+=Math.sin(Math.PI*f)*120;const p=m.look.clone().lerp(_.look,d);v.y=Math.max(v.y,this.city.solidAt(v.x,v.z)+25),n.position.lerp(v,Math.min(1,e*2.5)),this.controls.target.lerp(p,Math.min(1,e*2.5)),n.lookAt(this.controls.target);return}if(this.view==="monorail"){const l=(o=this.city.trains)==null?void 0:o.chase();l&&(n.position.lerp(l.pos,Math.min(1,e*8)),this.controls.target.lerp(l.look,Math.min(1,e*4)),n.lookAt(this.controls.target));return}this.controls.update(e);const i=((a=this.terrain)==null?void 0:a.h(n.position.x,n.position.z))??0,r=this.view==="street"?i+2:this.city.solidAt(n.position.x,n.position.z)+15;n.position.y<r&&(n.position.y=Math.max(i+2,tt(n.position.y,r,this.paused?1:Math.min(1,e*8))),n.lookAt(this.controls.target))}requestFrame(){!this.raf&&!this.disposed&&!document.hidden&&(this.raf=requestAnimationFrame(this.loop))}fail(e){this.disposed||(this.dispose(),this.onError(e))}renderFrame(e){this.dirty=!1;const n=this.lastTime?Math.max(0,(e-this.lastTime)/1e3):0;this.lastTime=e;const i=this.paused?0:Math.min(.1,n);if(this.time+=i,this.regenPending&&e>=this.buildAfter&&(this.regenPending=!1,this.regenerate(),this.meter.reset()),!this.city)return;this.city.update(i,this.night,this.time),this.updateCamera(this.tween?Math.min(.33,n):i);const r=this.camera.position.distanceTo(this.controls.target),s=gt(1500/Math.max(200,r),.12,1.6);this.fog.density=this.baseFog*s;const o=gt(r*.015,2,150);Math.abs(o-this.camera.near)>.5&&(this.camera.near=o,this.camera.updateProjectionMatrix());const a=this.water.material.uniforms;a.fogDensity.value=this.fog.density,a.uTime.value=this.time,ja.fogDensity.value=this.fog.density,la.fogDensity.value=this.fog.density;const l=this.renderer.getDrawingBufferSize(this.tmpV2).y;if(la.uScale.value=l/(2*Math.tan(lo.degToRad(this.camera.fov/2))),la.uPxMax.value=24*this.renderer.getPixelRatio(),Ei.uTime.value=this.time,Fs.uTime.value=this.time,this.sky.position.copy(this.camera.position),this.envDirty&&(!this.envRT||e-this.envLast>250)){this.envDirty=!1,this.envLast=e;const h=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.envRT.texture,h==null||h.dispose()}this.composer.render(),this.labels.update(this.camera,this.params.labels&&this.view!=="monorail"&&this.view!=="cinematic",this.landmark,this.city.solidAt);const c=this.paused?void 0:this.meter.sample(e);c!==void 0&&(this.fps=c,this.quality==="auto"&&!this.slow&&(this.slowSamples=c<22?this.slowSamples+1:0,this.slowSamples>=2&&(this.slow=!0,this.resize())),this.emitStats()),this.firstFrame&&(this.firstFrame=!1,this.host.dataset.ready="1")}dispose(){var i,r;if(this.disposed)return;this.disposed=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),document.removeEventListener("visibilitychange",this.onVisibility),this.reduced.removeEventListener("change",this.onMotionChange),this.controls.removeEventListener("start",this.takeControl),this.controls.removeEventListener("change",this.invalidate),this.controls.dispose();const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.takeControl,!0),e.removeEventListener("wheel",this.takeControl,!0),e.removeEventListener("keydown",this.cameraKey),e.removeEventListener("webglcontextlost",this.contextLost),this.labels.clear(),(i=this.city)==null||i.dispose(),this.composer.passes.forEach(s=>s.dispose()),this.composer.dispose(),this.water.dispose(),this.water.geometry.dispose(),this.sun.shadow.dispose(),this.pmrem.dispose(),(r=this.envRT)==null||r.dispose(),this.envSky.geometry.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose();for(const s of this.fogLayers.children){const o=s;o.geometry.dispose(),o.material.dispose()}OA(),this.cityMat.dispose(),this.terrainMat.dispose(),this.renderer.dispose(),e.remove(),delete this.host.dataset.ready;const n=window;n.__cq===this&&delete n.__cq}}function R_(t){return{current:t,past:[],future:[]}}function SC(t,e){const{past:n,current:i,future:r}=t;switch(e.type){case"load":return R_(e.params);case"end":return t.gesture?{...t,gesture:void 0}:t;case"undo":return n.length?{past:n.slice(0,-1),current:n[n.length-1],future:[i,...r]}:t;case"redo":return r.length?{past:[...n,i],current:r[0],future:r.slice(1)}:t;case"edit":{const s={...i,...e.patch};if(Object.keys(e.patch).every(a=>i[a]===s[a]))return t;const o=e.gesture&&e.gesture===t.gesture;return{current:s,past:o?n:[...n.slice(-39),i],future:[],gesture:e.gesture}}}}const EC=t=>({style:t,...uo[t].defaults});function wC(t,e,n){const i={[e]:n},r=Vc.find(s=>s.id===t.districtPreset);return e in((r==null?void 0:r.patch)??{})&&t[e]!==n&&(i.districtPreset="custom"),i}const TC=["commercial","residential","stilt"];function bC(t,e,n){const[i,r]=TC.filter(l=>l!==e),s=100-n,o=t[i]+t[r],a=Math.round(s*(o?t[i]/o:.5));return{[e]:n,[i]:a,[r]:s-a,districtPreset:"custom"}}function AC(t){return(t+Math.floor(Math.random()*99998))%99999+1}function CC(t){const e=Math.round(t*60)%1440;return[Math.floor(e/60),e%60].map(n=>String(n).padStart(2,"0")).join(":")}function P_(t,e){const n=new URL(t);return n.hash=e,n.href}function RC(t){return"#"+(t||"seed="+Xn.seed)}const rt=({children:t,size:e=16})=>P.jsx("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),L_=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M1.5 13.5 6 6l2.5 4 2-3 4 6.5z"}),P.jsx("path",{d:"M1.5 13.5h13"})]}),PC=()=>P.jsxs(rt,{children:[P.jsx("rect",{x:"2",y:"2",width:"12",height:"12",rx:"1.5"}),P.jsx("path",{d:"M2 6.5h12M2 10.5h12M6.5 2v12M10.5 2v12"})]}),LC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M2 14V7l3-2v9M5 14V3.5L10 2v12M10 14V6l4 1.5V14M1.5 14h13"})}),D_=()=>P.jsx(rt,{children:P.jsx("path",{d:"M1.5 14h13M3 14V8h2.5v6M6.5 14V3h3v11M10.5 14V6.5H13V14"})}),N_=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M8 2 1.5 5.5 8 9l6.5-3.5z"}),P.jsx("path",{d:"m1.5 8.5 6.5 3.5 6.5-3.5"}),P.jsx("path",{d:"m1.5 11.5 6.5 3 6.5-3"})]}),Kc=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M8 14.5s4.5-4.3 4.5-8a4.5 4.5 0 0 0-9 0c0 3.7 4.5 8 4.5 8z"}),P.jsx("circle",{cx:"8",cy:"6.5",r:"1.6"})]}),DC=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M8 1.8a6.2 6.2 0 1 0 0 12.4c1 0 1.4-.6 1.4-1.2 0-.9-.8-1.1-.8-2 0-.8.6-1.3 1.4-1.3h1.6a2.6 2.6 0 0 0 2.6-2.6C14.2 4.3 11.4 1.8 8 1.8z"}),P.jsx("circle",{cx:"4.8",cy:"7.2",r:".7",fill:"currentColor"}),P.jsx("circle",{cx:"7",cy:"4.6",r:".7",fill:"currentColor"}),P.jsx("circle",{cx:"10.3",cy:"4.9",r:".7",fill:"currentColor"})]}),NC=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M4 7.5a3.5 3.5 0 0 1 6.8-1.2A2.6 2.6 0 0 1 12.5 11H4.5a2 2 0 0 1-.5-3.5z"}),P.jsx("path",{d:"M2 13.5h8M11.5 13.5h2.5"})]}),IC=()=>P.jsxs(rt,{children:[P.jsx("circle",{cx:"8",cy:"8",r:"2.8"}),P.jsx("path",{d:"M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"})]}),UC=()=>P.jsxs(rt,{children:[P.jsx("rect",{x:"1.5",y:"4.5",width:"13",height:"9",rx:"1.8"}),P.jsx("path",{d:"M5.5 4.5 6.6 2.5h2.8l1.1 2"}),P.jsx("circle",{cx:"8",cy:"9",r:"2.4"})]}),zC=()=>P.jsxs(rt,{children:[P.jsx("ellipse",{cx:"8",cy:"8",rx:"6.5",ry:"2.8"}),P.jsx("circle",{cx:"8",cy:"8",r:"1.8"}),P.jsx("path",{d:"M12.5 4.2 14 5l-.2-1.8"})]}),FC=()=>P.jsxs(rt,{children:[P.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"1.5"}),P.jsx("path",{d:"M8 2.5v11M2.5 8h11"})]}),kC=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M8 1.8 14 5v6l-6 3.2L2 11V5z"}),P.jsx("path",{d:"M2 5l6 3.2L14 5M8 8.2v6"})]}),OC=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M5.5 14.5 7 1.5M10.5 14.5 9 1.5"}),P.jsx("path",{d:"M8 4v1.5M8 8v1.5M8 12v1.5"})]}),BC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M8 1.5 9.4 6.6 14.5 8l-5.1 1.4L8 14.5 6.6 9.4 1.5 8l5.1-1.4z"})}),HC=()=>P.jsxs(rt,{children:[P.jsx("rect",{x:"3",y:"1.8",width:"10",height:"10",rx:"2.5"}),P.jsx("path",{d:"M3 7.5h10M5.5 11.8 4 14.5M10.5 11.8 12 14.5"}),P.jsx("circle",{cx:"5.8",cy:"9.6",r:".6",fill:"currentColor"}),P.jsx("circle",{cx:"10.2",cy:"9.6",r:".6",fill:"currentColor"})]}),I_=()=>P.jsx(rt,{size:14,children:P.jsx("path",{d:"m4 6 4 4 4-4"})}),VC=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M6.8 9.2a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2l-.9.9"}),P.jsx("path",{d:"M9.2 6.8a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2l.9-.9"})]}),Cp=()=>P.jsx(rt,{children:P.jsx("path",{d:"m3 8.5 3.2 3L13 4.5"})}),Rp=()=>P.jsx(rt,{children:P.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),GC=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M3.2 6.2A5.5 5.5 0 1 1 3 9"}),P.jsx("path",{d:"M3.2 2.8v3.4h3.4"})]}),cd=()=>P.jsxs(rt,{children:[P.jsx("path",{d:"M1.5 4.5h3m3 0h7m-13 7h7m3 0h3"}),P.jsx("circle",{cx:"6",cy:"4.5",r:"1.6"}),P.jsx("circle",{cx:"10",cy:"11.5",r:"1.6"})]}),WC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M5 3 1.8 6.2 5 9.4M2 6.2h7.6a4 4 0 0 1 4 4v2.6"})}),jC=()=>P.jsx(rt,{children:P.jsx("path",{d:"m11 3 3.2 3.2L11 9.4m3-3.2H6.4a4 4 0 0 0-4 4v2.6"})}),XC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M8 2.8v10.4M2.8 8h10.4"})}),qC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M2.8 8h10.4"})}),YC=()=>P.jsxs(rt,{children:[P.jsx("circle",{cx:"8",cy:"8",r:"4.9"}),P.jsx("circle",{cx:"8",cy:"8",r:"1.3"}),P.jsx("path",{d:"M8 1v2M8 13v2M1 8h2m10 0h2"})]}),KC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4"})}),$C=()=>P.jsx(rt,{children:P.jsx("path",{d:"M6 2v4H2m12 0h-4V2m0 12v-4h4M2 10h4v4"})}),ZC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M4.5 2.7 13 8l-8.5 5.3z",fill:"currentColor"})}),QC=()=>P.jsx(rt,{children:P.jsx("path",{d:"M5.5 3.4v9.2m5-9.2v9.2",strokeWidth:"2.6"})}),JC=()=>P.jsxs(rt,{children:[P.jsx("circle",{cx:"8",cy:"8",r:"6.4"}),P.jsx("path",{d:"M5.8 6a2.2 2.2 0 1 1 3.4 1.8C8.5 8.2 8 8.5 8 9.5M8 12h.01"})]}),e3=()=>P.jsx(rt,{children:P.jsx("path",{d:"M1 11.5h14M4 3.2v10M12 3.2v10M1 8l3-4q4 8 8 0l3 4M6 7v4m4-4v4"})}),t3=()=>P.jsxs(rt,{children:[P.jsx("rect",{x:"5.4",y:"5.3",width:"8.3",height:"8.5",rx:"1.5"}),P.jsx("path",{d:"M10.6 3V2.6a1 1 0 0 0-1-1H3.1A1.5 1.5 0 0 0 1.6 3v6.5a1 1 0 0 0 1 1h.5"})]}),n3=()=>P.jsx(rt,{children:P.jsx("path",{d:"M1.4 4h1.9c3.5 0 5.2 8 8.8 8h2.4m-2.1-2.1 2.1 2.1-2.1 2.1M1.4 12h1.9q1.6 0 3.1-2.2M9.6 6q1.2-2 2.8-2h2.1m-2.1-2.1L14.5 4l-2.1 2.1"})}),wh=()=>P.jsxs("svg",{viewBox:"0 0 48 42",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[P.jsx("path",{d:"M2 29h44M10 32V13h4v19m20 0V8h4v24M2 26l8-10m4 0q10 20 20-5m4 0 8 14M5.5 23v6M19 22v7m5-5v5m5-9v9m13-10v10"}),P.jsx("path",{d:"M17 15V9.5h3v-6h4V15m4-2V7m-24 29c7-5 13 5 20 0s13 5 20 0",strokeWidth:"1.9"})]});function ni({icon:t,title:e,children:n,collapsed:i=!1}){const[r,s]=je.useState(!i),o=je.useId();return P.jsxs("section",{className:"sec",children:[P.jsx("h3",{children:P.jsxs("button",{type:"button",className:"sec-toggle","aria-expanded":r,"aria-controls":o,onClick:()=>s(!r),children:[t,e,P.jsx("span",{children:P.jsx(I_,{})})]})}),P.jsx("div",{id:o,className:"sec-body",hidden:!r,children:n})]})}function Dt({label:t,value:e,min:n,max:i,step:r=1,fmt:s,onChange:o,isTime:a}){const l=je.useId(),c=(e-n)/(i-n)*100;return P.jsxs("div",{className:a?"ctl clock":"ctl",children:[P.jsxs("div",{className:"ctl-row",children:[P.jsx("label",{htmlFor:l,children:t}),P.jsx("span",{className:"ctl-val",children:s(e)})]}),P.jsx("input",{id:l,type:"range",className:"range",min:n,max:i,step:r,value:e,"aria-valuetext":s(e),style:{"--p":c+"%"},onChange:h=>o(h.currentTarget.valueAsNumber)}),a&&P.jsx("div",{className:"hours",children:[[6,"清晨"],[12,"正午"],[18,"黄昏"],[24,"午夜"]].map(([h,f])=>P.jsx("button",{type:"button",title:s(+h),onClick:()=>o(+h),children:f},h))})]})}function ql({label:t,value:e,options:n,onChange:i}){const r=je.useId();return P.jsxs("div",{className:"ctl select-row",children:[P.jsx("label",{htmlFor:r,children:t}),P.jsxs("div",{className:"select-wrap",children:[P.jsx("select",{id:r,value:e,onChange:s=>i(s.target.value),children:n.map(s=>P.jsx("option",{value:s.id,children:s.name},s.id))}),P.jsx(I_,{})]})]})}function Ni({label:t,checked:e,onChange:n,desc:i,disabled:r}){const s=je.useId();return P.jsxs("button",{type:"button",role:"switch","aria-checked":e,"aria-label":t,disabled:r,"aria-describedby":i?s:void 0,className:"toggle",onClick:()=>n(!e),children:[P.jsxs("span",{children:[t,i&&P.jsx("small",{id:s,children:i})]}),P.jsx("span",{className:"toggle-track","aria-hidden":"true"})]})}function Th({label:t,value:e,min:n,max:i,onChange:r,unit:s}){const o=je.useId();return P.jsxs("fieldset",{className:"ctl",children:[P.jsxs("legend",{children:[t," ",P.jsxs("span",{className:"ctl-val",children:[e,s]})]}),P.jsx("div",{className:"seg",children:Array.from({length:i-n+1},(a,l)=>l+n).map(a=>P.jsxs("label",{children:[P.jsx("input",{type:"radio",name:o,value:a,checked:a===e,onChange:()=>r(a)}),P.jsx("span",{children:a})]},a))})]})}const i3=""+new URL("bluehour-xARSXz9Y.webp",import.meta.url).href,r3=""+new URL("cyber8d-H5TGN8gv.webp",import.meta.url).href,s3="data:image/webp;base64,UklGRugMAABXRUJQVlA4INwMAACwQQCdASq0AKIAPl0okEYjoiGhKNXLUHALiWdtXzbLgc/uacq4jTjAFzzj4iaze3QeK2zh7pcRlDFdVSXGfn9z2VkFde8Xeq7GgBLSo7GmPyLTol8v+Z/Ce0SABjOqXIKMKmfUDlu2yGAYCCW8J+WXjagU14WzybxZCgGkA7QEL6P00BI9U+gqziHV4WYO3PaKPJ51gpMkmCV5pib9HBPHL6IORYnF0cr0bUw4FZX8M3l9oGY9LzsXAWIxykwERcjfJdhtE/XwawZItXQFeCKcEUAfH7QF2uoja7cy/pLvdR8XnUsENPb2I2DsaFDTE7umGlTNcLbSGLD4MfOxzp+7njsj7LPeDaWZKFFNeqDv0p8+qevqTfGKNNtrhG54+pfnQqjoZo2uSelLkCHqlnmMwqz/pCqdNvw2Xtqkq/Drf2n9i6XSkqD1PKtpLTA35AklZ46Fnx8d+gkKL0kclt7EYj74Up7UMr2PTaL/Q33l6wbK7pbJQ3k2JidgxjJZa/5mQ7K3pO8OwGcp02ga/9FSeY4rw0jhkfr3Xhc9F77u6vs4PdQ4o8K1G3O+Fed0l1E5/pApjrzYUFrhN80Y/M3Sa0jSg4X6GqbysoiT7n6VVLZ3+0WzxUmdZAYkZ/rpRtrjpISMiza6dsBENrIdlXStD+dIt+HBGTRp26/6WqWq7/zqPEACyLJe7Pf6XobtSkInRLOp0oAA/veddeNW8/xv3+EKjQN8IxR5Fr1F+5ETYc6b89j0TEv55lv0apBAdENG52+2IC43K9w4DXedR88GXda8XaImtqZ5NqEokVIHXl4+71/EvZiQH351l9ac7ZRo2IENYc8qk8iGBiumPLDgSJI1JGAy9mEjLny6XAaxCUHKfjnSHAXGCJe4H57OjeVTpB6cYnTa4wbAQppdbFeviGPdZCA+kF8fdUMQu968jTfUyny6Io9SDTuKMEBF7y3bVr7UxlRxjBemgHnVqeJRtMryZk2Z6M8oqdT07X98JxPv9JMq0BSnUVIabBpwHw04IFTiLNTlCeBwgNL6RhuxiT4qxsqqiT1oTNfEwYnMGa+HkYMteJMUZzNupWyFIcpouj/r8YBE03o6h0oqFFPK9paSCYts8OfNehvtYwLungBKUpAH8UXL8X1lNdFfjZY20FI6dITAiPHyChJtrhES1s3ETjggrisMB+dB1ubtMbt5YVH55MC6SGgFQ9Wdy/p6fYQYPR5DNwG0Lb0d62zX2Sh3r+c3HM35yyTvb2Y7f5MF1XH4iSQnvc9WUkqlXC+HvnKG2x//8+cEfsy9bYYOFHMyQbMzmTRb+IgbPlouzaK7o6aVfL+yHYAw/ib1rqM0GbdqmUDF9U9yDqDwlmWGcvc5wdsQVta1gwazVKEpaw+Dhq7zACqbmA4ou4eGggMQdpVnBBPB51HVNwO2j5LCmQVjk0k7fH9iMiNe/5tQ6ctjuQVERXZM1QI/dEktHrjBWgvEewPoGLUJPKR3NzxY3l5SKX9XE46TAVvouc31guOZ5rup0cKP7avC3BctUF98wvyqx9XDax2bOQJilKzRCcHMXNZVQX4R2gTwzfKMhxBR5AZKY6zgugphrOIZTR8kgk+XyH46g13ZBzdCRaoA8IqMBFSDF3Sxbt8rAvKrtw4HwGGAju1NBux3HbCwa+eORUiqOqbVK9hpPJknji7whGt/DZNgeM1FCN5Hc3bOrx7w71Klc4JnPa/V8pO1/IIm5QYURZChp1Vl9GkwG5YvwwtKseVDvt+W6Y0iDl92jajJ6uGIXFqAIMn98Slb9ckMiDrwO1O5vXIi/TgfUnt9ewzzppZ/mmJUSsg/XJqQl6S1B9FmJHbXP2FNKnePLiy3RZ+6AyacrOlmxN06JwHpmfKkvsQsxez5D0vwM69EhSICGJ8C2GA6qzZOtSxwwzeftvWpgRa1I/TjI6tmgFMiIhPbyLpFlE62JNlmbLjcSk646imFwB4K24yGX6z/OPa9TTzhjcNnOMIdjDUkzy981hhyD4Z+k7SpjgaN7gLPbVo1rIHOV9SlnxV0qTukY3T7q7Z0J+4OTFx7xZ4ok/Gk8NwtzNpqOoOxxn75qdKI/TUEojavOFJJTt1yFM46tCfHe+uDQCWEzfb9zUU2y8Pd8JNJO+d9SAjchXmnyDJHAg1Hpd50pKrBJwz9Dj8tgFSrzcajsCxliO6+0Wo1Mi5Lri6CwOVpoh5RTIozhPTgQYwQniioSiZ+AC9JA6jVWeyGrcez+wbSsa9gTAw136/voPuewKMYj1BhzSQKdYlOctldMwe3SGuIGI5NDxlRGh1T5Ns41WCaTAT+nYykZH3kgYwNCRfB7D+j1IveUX1azeZLU1SHRkLUCBxBqPp2fFYODHJ+FDUeG2Gq8qT3OvJ/kdUdMblqiqnTpv9xsefdro4Ag/DXl15vmGnBmof2+KhxX5tmZ98ATOSBFmfQUw9FL0u2zHBjwMGJrifTb9nvc1wBJAvH4IB0m/5zRzA4eOSW8NX6aYlR+d3xjdk04nC/SVTl8/rg4bIxSG60j7EyMS7ybzTo9D5dv2oLeCuAztMRDorNF7nn2O17EukG7xy8gR1UEWHfsAb0qI0cqFUtPaW0cbBB/A07BzEZwGpLxiKehtKRJNyW/1ZdkxS7LwPPFSbxhrNe8BldqhZ58UrGQ4YyZyTRSIP2tPlAvSMK63QNOJTZGWL+vOQcNMOzRhPZscofuYFrG3J2QBGDBj4+ZV9YHwr55jNJqcJsKlw0dBA40WiimgP56qNhS8P91/RZgXi+N9GZv9KWUZIhntoWoW4rEDdNHYZInZG95tEjHCxqsVv4k+ObsJJA4wpmyestznoNnVEZTyMeFlHtxab1EVlM91vSmlVGEr6ZeC5M/nNocXxOes9DTCbeafD34etkaZVf5no/TJ1x53sqBKtcm3fZfKZWuNcy+3nraXXb8UzH/kqsfNQlpZy4lh9xdmgvVT+jrEoV0DAvvOtJzCIhuh2GLRmke/9XNOI0gfGwnCaMBRvi6luj8t/pXX7QVRP/OGlaZnGsEfp1AEPAqPVXdl+Flx8nNdmyKKdyj7MO0F7IX3yUtPy2Lf/MDhjB/KQGHja3I8uLNHBPe5IhVO8u6TYJXPiUhNQRMG3gF33Z0UpM84j3vCMSjep5gr4q1k4hmI6q7NDKnJut13crd7Ibqa4VxdCUXERCZa1ufqVVOp5P1h1/J8dWTOqx3DDek2/9hwi6VUTubwpvnYVle3YiR9uVGmPbbK/E8O+qQbb+vYu9a0SBvEh3ys3YYymsMKpQ2W0GGZLeF27PJ1LCYCRSX2IhtcTSrjSp8fBL0G+SEB6tYlBwRh2jyr8LH486TKhHh5AFXJU3sVE33b+XxbNI+5PloIskL4O/VpiCxz+npNt3NUpIAJJbHk7D1E7Mc+s39NE4rGHCo+ADLs9UZ8iWiH/VsyM/a6w4WHAkpqv0xalj2Rfxa5eb7faz1yQ8c5tzBBOGPCtX9wHC3MLnheQePuRyJrF6pj/F4zEk7opfveAdTZTta7OQjLcw5oBU9t1ok2aFkgZotI9iu7yzHMNFmZwN9J81OlbTH/1VfgDH8UrFHQzaJBIUuGXkkcGXv5ebeaocwr1OmFTHZi2R1RBaVs95Qvd9ncMozLtKi2F1CTv3YJ1OLWyu8xkrACJwVoqD2DNRsbnVv654XyDrBQ2Nj7iIG5xLVsmiLDrnaXJ3/vvkMk+uM6AAxWOnn1pfzIowSl23gKpfmrgAcaI+ECMy3IFhQpU/Y39yppTQ+GzPzzLcbyDq7DNioRY36kV9t48c74xAw0WvB6jgKABBHUj+frIBJklAVbATrLpNcxvWQ5crryeuaDb2ufPFXcgWITbDKuH26/mdO6nSjTN8JerATvnWUnr7Nhxqn1Q5TQl6ABAB6ifxuxx7nPscrd3I7ZWeXsM6OKG97Gc6MZzZbP3W3J4CGKaldnM2sjk709FtEVRMQ/pBFOLc9iSL2bhegvIR69Wwy4wb4eWq4UskRGpR1FcG8G8gzTta19k5QRbhb5/2tiQgozk14uOJROtCLGN7fsKKTOBXocM2HMbnnPWb/BPCzrz0jT3f7+ICbfqFC5Xd4xoX2I2NH7j22SvUnSg8ZvVzx1+LTE3esH0cN+wsk3yEX5SbVPzlacjQqngBDPpSb80SFCb2aVsS8MyMoicnRPn7UkhKF6Ic+PPfMZ/FhuYxPD2MUYXuIP7wSWXgm4HKGL8B69HwRgCMgf10y8IvhWs8g8GCQWTwg+kZpNDcpz00ncOVOU0hIIW5c0c8sRRea7c7WgJC6aRxlYvkr2qy3TkxXKAPcgU6ENjMVEjJ0hO8fxsPWjRw4daHz/ZtmIh5nfWHba3SWM98jFJR/h/noI+/HHQz07AKQgAA",o3=""+new URL("goldnight-Kv0ykhsT.webp",import.meta.url).href,a3=""+new URL("oldtown-DR1vrWml.webp",import.meta.url).href,l3={bluehour:i3,cyber8d:r3,mistday:s3,goldnight:o3,oldtown:a3},c3=["场景","城市","交通与地标"],Sn=t=>Math.round(t*100)+"%",u3={bluehour:"夜雾",cyber8d:"赛博",goldnight:"金夜",mistday:"晨光",oldtown:"老城"},h3=[{id:"auto",name:"自动"},{id:"fast",name:"流畅"},{id:"high",name:"高清"}];function f3({seed:t,onChange:e}){const[n,i]=je.useState(String(t));je.useEffect(()=>i(String(t)),[t]);const r=()=>{const s=Number(n);s>=1&&s<=99999&&e(s),i(String(s||t))};return P.jsxs("label",{className:"seed",title:"输入 1 到 99999，按回车生成",children:[P.jsx("span",{children:"种子"}),P.jsx("i",{"aria-hidden":"true",children:"#"}),P.jsx("input",{"aria-label":"城市种子",inputMode:"numeric",autoComplete:"off",value:n,maxLength:5,onFocus:s=>s.currentTarget.select(),onChange:s=>i(s.target.value.replace(/\D/g,"")),onBlur:r,onKeyDown:s=>{s.key==="Enter"&&s.currentTarget.blur(),s.key==="Escape"&&(s.stopPropagation(),i(String(t)))}})]})}function d3({panelRef:t,open:e,close:n,params:i,stats:r,patch:s,end:o,undo:a,redo:l,reset:c,regenerate:h,quality:f,setQuality:d,pending:m,locate:_}){const[v,p]=je.useState(0),u=je.useRef(null),g=E=>{p(E),u.current&&(u.current.scrollTop=0)},x=E=>{var T;const b={ArrowLeft:(v+2)%3,ArrowRight:(v+1)%3,Home:0,End:2}[E.key];b!==void 0&&(E.preventDefault(),g(b),(T=document.getElementById("tab-"+b))==null||T.focus())},y=(E,b)=>s(wC(i,E,b),typeof b=="number"?E:void 0),M=(E,b)=>s(bC(i,E,b),E),S=E=>{var b;return s({...(b=Vc.find(T=>T.id===E))==null?void 0:b.patch,districtPreset:E})};return P.jsxs("aside",{ref:t,className:"panel surface",hidden:!e,id:"panel","aria-label":"城市参数",tabIndex:-1,"data-overlay":!0,children:[P.jsxs("div",{className:"panel-head",children:[P.jsxs("h2",{children:[P.jsx(cd,{}),"城市参数"]}),P.jsx("button",{className:"icon-btn",type:"button",onClick:a,disabled:!a,title:"撤销","aria-label":"撤销",children:P.jsx(WC,{})}),P.jsx("button",{className:"icon-btn",type:"button",onClick:l,disabled:!l,title:"重做","aria-label":"重做",children:P.jsx(jC,{})}),P.jsx("button",{className:"icon-btn",type:"button",onClick:c,title:"恢复默认参数","aria-label":"恢复默认参数",children:P.jsx(GC,{})}),P.jsx("button",{className:"icon-btn",type:"button",onClick:n,title:"收起面板（H）","aria-label":"收起参数面板",children:P.jsx(Rp,{})})]}),P.jsx("div",{className:"tabs",role:"tablist","aria-label":"参数分类",children:c3.map((E,b)=>P.jsx("button",{id:"tab-"+b,role:"tab",type:"button","aria-selected":v===b,tabIndex:v===b?0:-1,"aria-controls":"page-"+b,onKeyDown:x,onClick:()=>g(b),children:E},E))}),P.jsxs("div",{className:"panel-scroll",ref:u,onKeyUp:o,onBlur:o,onPointerUp:o,onPointerCancel:o,children:[P.jsxs("div",{role:"tabpanel",id:"page-0","aria-labelledby":"tab-0",hidden:v!==0,children:[P.jsxs(ni,{icon:P.jsx(DC,{}),title:"城市风格",children:[P.jsx("div",{className:"styles",role:"group","aria-label":"风格预设",children:eA.map(E=>P.jsxs("button",{type:"button",onClick:()=>s(EC(E)),"aria-label":uo[E].name,"aria-pressed":i.style===E,title:uo[E].name+" · "+uo[E].desc,children:[P.jsxs("span",{className:"thumbnail",children:[P.jsx("img",{src:l3[E],alt:"",draggable:!1}),E===i.style&&P.jsx("span",{className:"tick",children:P.jsx(Cp,{})})]}),u3[E]]},E))}),P.jsx(Dt,{isTime:!0,label:"城市时刻",value:i.timeOfDay,min:5,max:29,step:.05,fmt:CC,onChange:E=>y("timeOfDay",E)})]}),P.jsxs(ni,{icon:P.jsx(NC,{}),title:"城市氛围",children:[P.jsx(Dt,{label:"江雾浓度",value:i.fog,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("fog",E)}),P.jsx(Dt,{label:"霓虹与灯光秀",value:i.neon,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("neon",E)}),P.jsx(Dt,{label:"黄葛树绿化",value:i.greenery,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("greenery",E)})]}),P.jsxs(ni,{icon:P.jsx(IC,{}),title:"光照",collapsed:!0,children:[P.jsx(Dt,{label:"曝光",value:i.exposure,min:.4,max:2,step:.01,fmt:Sn,onChange:E=>y("exposure",E)}),P.jsx(Dt,{label:"环境光",value:i.ambient,min:0,max:2,step:.01,fmt:Sn,onChange:E=>y("ambient",E)}),P.jsx(Dt,{label:"日光强度",value:i.sunPower,min:0,max:2,step:.01,fmt:Sn,onChange:E=>y("sunPower",E)})]}),P.jsxs(ni,{icon:P.jsx(cd,{}),title:"显示设置",children:[P.jsx(Ni,{label:"地名标注",checked:i.labels,onChange:E=>y("labels",E)}),P.jsx(ql,{label:"渲染画质",value:f,options:h3.map(E=>({...E,name:E.id==="auto"&&f==="auto"&&(r!=null&&r.lite)?"自动 · 流畅":E.name})),onChange:d}),r&&P.jsxs("p",{className:"diagnostics",children:["生成用时 ",r.genMs," ms · 道路 ",r.roadKm.toFixed(1)," km · 车辆 ",r.cars.toLocaleString("zh-CN")," 辆"]})]})]}),P.jsxs("div",{role:"tabpanel",id:"page-1","aria-labelledby":"tab-1",hidden:v!==1,children:[P.jsxs(ni,{icon:P.jsx(L_,{}),title:"山地与河流",children:[P.jsx(ql,{label:"地貌",value:i.terrain,options:tA,onChange:E=>y("terrain",E)}),P.jsx(Dt,{label:"山势高差",value:i.relief,min:60,max:340,step:5,fmt:E=>`${E} m`,onChange:E=>y("relief",E)}),P.jsx(Dt,{label:"台地层级",value:i.terraces,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("terraces",E)}),P.jsx(Dt,{label:"地形起伏",value:i.roughness,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("roughness",E)}),P.jsx(Dt,{label:"江面宽度",value:i.riverWidth,min:.6,max:1.6,step:.02,fmt:Sn,onChange:E=>y("riverWidth",E)})]}),P.jsxs(ni,{icon:P.jsx(PC,{}),title:"城市布局",children:[P.jsx(Dt,{label:"城市规模",value:i.citySize,min:.2,max:1,step:.01,fmt:E=>`${((320+E*680)*2/1e3).toFixed(1)} km`,onChange:E=>y("citySize",E)}),P.jsx(Dt,{label:"建筑密度",value:i.density,min:.1,max:1,step:.01,fmt:Sn,onChange:E=>y("density",E)}),P.jsx(Dt,{label:"街区尺度",value:i.blockSize,min:50,max:150,step:2,fmt:E=>`${E} m`,onChange:E=>y("blockSize",E)}),P.jsx(ql,{label:"路网形态",value:i.streetPattern,options:nA,onChange:E=>y("streetPattern",E)})]}),P.jsxs(ni,{icon:P.jsx(LC,{}),title:"片区配比",children:[P.jsx(ql,{label:"片区预设",value:i.districtPreset,options:Vc.map(E=>({id:E.id,name:E.name})),onChange:S}),P.jsx(Dt,{label:"商业 CBD",value:i.commercial,min:0,max:100,fmt:E=>`${E}%`,onChange:E=>M("commercial",E)}),P.jsx(Dt,{label:"高层住宅",value:i.residential,min:0,max:100,fmt:E=>`${E}%`,onChange:E=>M("residential",E)}),P.jsx(Dt,{label:"吊脚楼 · 老街",value:i.stilt,min:0,max:100,fmt:E=>`${E}%`,onChange:E=>M("stilt",E)})]}),P.jsxs(ni,{icon:P.jsx(D_,{}),title:"天际线",children:[P.jsx(Dt,{label:"平均高度",value:i.avgHeight,min:20,max:130,fmt:E=>`${E} m`,onChange:E=>y("avgHeight",E)}),P.jsx(Dt,{label:"高度差异",value:i.heightVariance,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("heightVariance",E)}),P.jsx(Dt,{label:"地标塔概率",value:i.landmarkChance,min:0,max:.4,step:.01,fmt:Sn,onChange:E=>y("landmarkChance",E)})]})]}),P.jsxs("div",{role:"tabpanel",id:"page-2","aria-labelledby":"tab-2",hidden:v!==2,children:[P.jsxs(ni,{icon:P.jsx(N_,{}),title:"立体交通",children:[P.jsx(Th,{label:"立交层数",value:i.interchangeLevels,min:2,max:6,unit:" 层",onChange:E=>y("interchangeLevels",E)}),P.jsx(Th,{label:"立交数量",value:i.interchangeCount,min:0,max:3,unit:" 座",onChange:E=>y("interchangeCount",E)}),P.jsx(Th,{label:"轻轨线路",value:i.monorailLines,min:0,max:3,unit:" 条",onChange:E=>y("monorailLines",E)}),P.jsx(Dt,{label:"跨江大桥",value:i.bridges,min:0,max:8,fmt:E=>`${E} 座`,onChange:E=>y("bridges",E)}),P.jsx(Dt,{label:"连廊天桥",value:i.skybridges,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("skybridges",E)}),P.jsx(Dt,{label:"车流密度",value:i.traffic,min:0,max:1,step:.01,fmt:Sn,onChange:E=>y("traffic",E)}),r&&P.jsxs("p",{className:"diagnostics",children:["已生成 ",r.interchanges," 座立交、",r.bridges," 座大桥和 ",r.monorail," 条轻轨"]}),P.jsx(Ni,{label:"轻轨穿楼",desc:i.monorailLines?"列车从住宅楼的 6–8 层穿过":"先添加轻轨线路",disabled:!i.monorailLines,checked:i.throughBuilding,onChange:E=>y("throughBuilding",E)})]}),P.jsx(ni,{icon:P.jsx(Kc,{}),title:"地标",children:P.jsxs("div",{className:"toggles",children:[P.jsx(Ni,{label:"洪崖洞",checked:i.hongyadong,onChange:E=>y("hongyadong",E)}),P.jsx(Ni,{label:"来福士",checked:i.raffles,onChange:E=>y("raffles",E)}),P.jsx(Ni,{label:"解放碑",checked:i.jiefangbei,onChange:E=>y("jiefangbei",E)}),P.jsx(Ni,{label:"长江索道",checked:i.cableCar,onChange:E=>y("cableCar",E)}),P.jsx(Ni,{label:"凯旋路电梯",checked:i.lift,onChange:E=>y("lift",E)}),P.jsx(Ni,{label:"皇冠大扶梯",checked:i.escalator,onChange:E=>y("escalator",E)}),P.jsx(Ni,{label:"两江游船",checked:i.boats,onChange:E=>y("boats",E)})]})}),r&&r.landmarks.length>0&&P.jsx(ni,{icon:P.jsx(Kc,{}),title:"定位地标",children:P.jsx("div",{className:"locations",children:r.landmarks.map(E=>P.jsx("button",{type:"button",title:E.sub,onClick:()=>_(E.text),children:E.text.split(" · ")[0]},E.text))})})]})]}),P.jsxs("div",{className:"panel-footer",children:[P.jsx(f3,{seed:i.seed,onChange:E=>s({seed:E})}),P.jsxs("button",{type:"button",className:"primary generate",onClick:h,title:"更换种子（R）","aria-label":"重新生成城市",children:[P.jsx(n3,{}),m?"正在生成…":"重新生成",P.jsx("kbd",{children:"R"})]})]})]})}function p3({mode:t,params:e,load:n,close:i}){const r=je.useRef(null),s=je.useRef(null),[o,a]=je.useState(""),[l,c]=je.useState(""),[h,f]=je.useState(!1),d=location.protocol==="file:",m=RC(__(e)),_=d?m:P_(location.href,m),v=async()=>{var p;try{await navigator.clipboard.writeText(_),a(d?"城市码已复制":"链接已复制")}catch{(p=s.current)==null||p.select(),a("已选中内容，请手动复制")}};return je.useLayoutEffect(()=>{const p=r.current;return p.showModal(),()=>p.close()},[]),P.jsx("dialog",{ref:r,className:"surface","aria-labelledby":"dialog-title",onCancel:i,onClick:p=>{p.target===p.currentTarget&&i()},children:P.jsxs("div",{className:"dialog-body",children:[P.jsxs("div",{className:"panel-head",children:[P.jsx("h2",{id:"dialog-title",children:t==="help"?"操作指南":"分享与导入"}),P.jsx("button",{type:"button",className:"icon-btn","aria-label":"关闭",onClick:i,children:P.jsx(Rp,{})})]}),t==="help"?P.jsxs(P.Fragment,{children:[P.jsx("p",{children:"拖动旋转，右键拖动平移，滚轮缩放。触屏可双指平移或捏合。点击地名靠近地标，点击环绕返回全景。"}),P.jsx("dl",{children:[["切换视角","1 – 6"],["重新生成","R"],["展开或收起参数","H"],["暂停或播放","空格"],["显示或隐藏地名","L"],["保存 PNG","P"],["撤销 / 重做","⌘ 或 Ctrl + Z / ⇧ Z"],["旋转 / 缩放（聚焦画面后）","方向键 / + −"],["关闭弹窗或面板","Esc"]].map(([p,u])=>P.jsxs("div",{children:[P.jsx("dt",{children:p}),P.jsx("dd",{children:P.jsx("kbd",{children:u})})]},p))}),P.jsx("p",{children:"城市按种子生成，地标位置与统计数据仅用于模拟。8D 指数综合地形高差、交通层级和建筑连廊等特征，最高为 9.9。"})]}):P.jsxs(P.Fragment,{children:[P.jsx("p",{children:d?"将城市码发给拥有本页面的人，对方粘贴后即可还原参数。":"链接包含城市种子和参数，收件人需要能访问这个页面。"}),P.jsxs("div",{className:"dialog-row",children:[P.jsx("input",{readOnly:!0,ref:s,"aria-label":d?"当前城市码":"当前分享链接",value:_,onFocus:p=>p.target.select()}),P.jsxs("button",{type:"button",className:"primary",onClick:v,children:[o.includes("已复制")?P.jsx(Cp,{}):P.jsx(t3,{}),"复制",d?"城市码":"链接"]})]}),P.jsx("div",{role:"status",className:"notice",children:o}),P.jsxs("form",{onSubmit:p=>{var g;p.preventDefault();const u=sA(l);if(!u){f(!0),(g=document.getElementById("import-code"))==null||g.focus();return}n(u),i()},children:[P.jsx("label",{htmlFor:"import-code",children:"导入城市"}),P.jsxs("div",{className:"dialog-row",children:[P.jsx("input",{id:"import-code",value:l,onChange:p=>{c(p.target.value),f(!1)},placeholder:"粘贴城市码或分享链接",autoComplete:"off","aria-invalid":h,"aria-describedby":h?"code-error":void 0}),P.jsx("button",{className:"secondary",disabled:!l.trim(),children:"导入"})]}),h&&P.jsx("p",{id:"code-error",role:"alert",children:"城市参数无效，请检查城市码或链接是否完整。"})]})]})]})})}const vg=[{id:"orbit",name:"环绕",icon:P.jsx(zC,{})},{id:"overhead",name:"俯瞰",icon:P.jsx(FC,{})},{id:"iso",name:"等轴",icon:P.jsx(kC,{})},{id:"street",name:"街景",icon:P.jsx(OC,{})},{id:"cinematic",name:"巡航",icon:P.jsx(BC,{})},{id:"monorail",name:"轻轨",icon:P.jsx(HC,{})}],xg=()=>matchMedia("(max-width: 900px)").matches;function m3(){const t=je.useRef(null),e=je.useRef(null),n=je.useRef(null),i=je.useRef(null),r=je.useRef(null),[s,o]=je.useReducer(SC,location.hash,re=>R_(ng(re))),a=s.current,[l,c]=je.useState(null),[h,f]=je.useState("orbit"),[d,m]=je.useState(""),[_,v]=je.useState(()=>!xg()),[p,u]=je.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches),[g,x]=je.useState("auto"),[y,M]=je.useState(!1),[S,E]=je.useState(""),[b,T]=je.useState(0),[w,C]=je.useState(null),[D,A]=je.useState(""),[I,F]=je.useState(!1),[U,W]=je.useState(!1),N=je.useRef(),k=je.useCallback(re=>{clearTimeout(N.current),A(re),N.current=window.setTimeout(()=>A(""),2400)},[]);je.useEffect(()=>{let re;const ye=H=>{r.current=null,E(H),M(!1),c(null)};try{re=new MC(t.current,e.current,a,c,(H,Ke)=>{f(H),m(Ke)},ye,M,u),r.current=re,re.setPaused(p),re.setQuality(g)}catch(H){console.error(H),ye("请使用支持 WebGL 2 的浏览器，确认已开启硬件加速后再试。");return}return()=>{r.current=null,re.dispose()}},[b]),je.useEffect(()=>{var ye;(ye=r.current)==null||ye.setParams(a);const re=window.setTimeout(()=>{const H=P_(location.href,__(a));if(H!==location.href)try{window.history.replaceState(null,"",H)}catch{}},200);return()=>clearTimeout(re)},[a]),je.useEffect(()=>{var re;(re=r.current)==null||re.setQuality(g)},[g]),je.useLayoutEffect(()=>{var re;(re=r.current)==null||re.layoutChanged()},[_,d,l==null?void 0:l.landmarks,I,p,y,D]),je.useEffect(()=>{const re=matchMedia("(max-width: 900px)"),ye=()=>v(!re.matches),H=()=>o({type:"load",params:ng(location.hash)}),Ke=()=>F(!!document.fullscreenElement);return re.addEventListener("change",ye),window.addEventListener("hashchange",H),document.addEventListener("fullscreenchange",Ke),()=>{clearTimeout(N.current),re.removeEventListener("change",ye),window.removeEventListener("hashchange",H),document.removeEventListener("fullscreenchange",Ke)}},[]);const B=je.useCallback((re,ye)=>o({type:"edit",patch:re,gesture:ye}),[]),$=()=>B({seed:AC(a.seed)}),ne=()=>o({type:"undo"}),xe=()=>o({type:"redo"}),q=()=>{var re;B({...Xn}),(re=r.current)==null||re.setView("orbit",!0),k("已恢复默认城市")},ee=re=>{var ye;re==="monorail"&&!(l!=null&&l.monorail)||(ye=r.current)==null||ye.setView(re)},ce=re=>{v(re),requestAnimationFrame(()=>{var ye;return(ye=(re?n:i).current)==null?void 0:ye.focus({preventScroll:!0})})},ae=async()=>{const re=r.current;if(!(!re||U||!l)){W(!0);try{const ye=re.params.seed,H=URL.createObjectURL(await re.snapshot()),Ke=document.createElement("a");Ke.href=H,Ke.download="山城8D-"+ye+".png",Ke.click(),window.setTimeout(()=>URL.revokeObjectURL(H),3e4),k("已导出 PNG 截图")}catch{k("截图失败，请重试")}finally{W(!1)}}};je.useEffect(()=>{const re=ye=>{var Be;if(w||S||ye.defaultPrevented||ye.isComposing||ye.altKey)return;const H=ye.target;if(ye.key==="Escape"){d?ee("orbit"):_&&ce(!1);return}if(H.isContentEditable||H.matches("textarea, select, input:not([type=range]):not([type=radio])"))return;const Ke=ye.key.toLowerCase();if(ye.ctrlKey||ye.metaKey){(Ke==="z"||Ke==="y")&&(ye.preventDefault(),ye.shiftKey||Ke==="y"?xe():ne());return}ye.repeat||H.matches("input, select")||(Ke==="h"?ce(!_):Ke==="r"?$():Ke==="p"?ae():Ke==="l"?B({labels:!a.labels}):Ke==="?"||Ke==="？"?C("help"):Ke===" "&&!H.closest("button")?(ye.preventDefault(),(Be=r.current)==null||Be.setPaused(!p)):/^[1-6]$/.test(Ke)&&ee(vg[+Ke-1].id))};return window.addEventListener("keydown",re),()=>window.removeEventListener("keydown",re)});const _e=l==null?void 0:l.landmarks.find(re=>re.text===d),Oe=l?[[P.jsx(D_,{}),"建筑",l.buildings.toLocaleString("zh-CN"),"栋"],[P.jsx(e3,{}),"大桥",l.bridges,"座"],[P.jsx(L_,{}),"高差",l.relief,"m"],[P.jsx(N_,{}),"立交",l.interchangeLevels||"—",l.interchangeLevels?"层":""]]:[],Pe=re=>{re&&o({type:"load",params:{...Xn}}),E(""),T(ye=>ye+1)},Le=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{k("浏览器暂不支持全屏")}};return P.jsxs("div",{className:"app"+(_?" panel-open":""),children:[P.jsx("button",{type:"button",className:"skip-link",onClick:()=>ce(!0),children:"跳转到参数面板"}),P.jsx("main",{className:"viewport",ref:t,"aria-busy":!l&&!S||y,"aria-label":"重庆三维城市视口"}),P.jsx("div",{className:"shade"}),P.jsx("div",{className:"labels",ref:e,role:"group","aria-label":"地标定位"}),P.jsxs("header",{className:"brand","data-overlay":!0,children:[P.jsxs("div",{className:"wordmark",children:[P.jsx(wh,{}),P.jsxs("h1",{children:["山城 ",P.jsx("b",{children:"8D"}),P.jsx("span",{children:"重庆城市生成器"})]})]}),l&&P.jsxs("div",{className:"metrics","aria-label":"城市统计",children:[Oe.map(([re,ye,H,Ke])=>P.jsxs("span",{title:ye,children:[P.jsx("i",{children:re}),P.jsx("span",{className:"metric-name",children:ye}),P.jsx("strong",{children:H}),Ke]},ye)),P.jsxs("span",{className:"score",title:"模拟山城立体程度，最高 9.9",children:[P.jsx("span",{children:"8D 指数"}),P.jsx("strong",{children:l.index8d.toFixed(1)})]})]})]}),!l&&!S&&P.jsxs("div",{className:"boot surface",role:"status",children:[P.jsx(wh,{}),"正在生成山城…"]}),S&&P.jsx("div",{className:"failure",children:P.jsxs("div",{className:"surface",role:"alert",children:[P.jsx(wh,{}),P.jsx("h2",{children:"三维场景暂时无法显示"}),P.jsx("p",{children:S}),P.jsx("button",{type:"button",className:"primary",onClick:()=>Pe(!1),children:"重试"}),P.jsx("button",{type:"button",className:"secondary",onClick:()=>Pe(!0),children:"恢复默认城市"})]})}),!S&&P.jsxs(P.Fragment,{children:[P.jsxs("div",{className:"actions surface","data-overlay":!0,children:[P.jsx("button",{type:"button",className:"icon-btn",onClick:()=>C("share"),title:"分享与导入","aria-label":"分享与导入",children:P.jsx(VC,{})}),P.jsx("button",{type:"button",className:"icon-btn",disabled:!l||U,onClick:ae,title:"保存截图（P）","aria-label":"保存截图",children:P.jsx(UC,{})}),document.fullscreenEnabled&&P.jsx("button",{type:"button",className:"icon-btn full-btn",onClick:Le,title:I?"退出全屏":"进入全屏","aria-label":I?"退出全屏":"进入全屏",children:I?P.jsx($C,{}):P.jsx(KC,{})}),P.jsx("button",{type:"button",className:"icon-btn opener",hidden:_,ref:i,onClick:()=>ce(!0),title:"展开参数面板（H）","aria-label":"参数面板","aria-controls":"panel","aria-expanded":_,children:P.jsx(cd,{})})]}),P.jsxs("div",{className:"map-tools surface","data-overlay":!0,children:[P.jsx("button",{type:"button",className:"icon-btn","aria-label":"放大",title:"放大",onClick:()=>{var re;return(re=r.current)==null?void 0:re.zoom(.8)},children:P.jsx(XC,{})}),P.jsx("button",{type:"button",className:"icon-btn","aria-label":"缩小",title:"缩小",onClick:()=>{var re;return(re=r.current)==null?void 0:re.zoom(1.25)},children:P.jsx(qC,{})}),P.jsx("span",{}),P.jsx("button",{type:"button",className:"icon-btn","aria-label":"回到主视角",title:"回到主视角",onClick:()=>ee("orbit"),children:P.jsx(YC,{})}),P.jsx("button",{type:"button",className:"icon-btn","aria-label":"地名标注",title:"地名标注（L）","aria-pressed":a.labels,onClick:()=>B({labels:!a.labels}),children:P.jsx(Kc,{})})]}),_e&&P.jsxs("div",{className:"focus-info surface","data-overlay":!0,children:[P.jsx(Kc,{}),P.jsxs("div",{children:[P.jsx("strong",{children:_e.text}),_e.sub&&P.jsx("small",{children:_e.sub})]}),P.jsx("button",{type:"button",className:"icon-btn",title:"返回全景","aria-label":"返回全景",onClick:()=>ee("orbit"),children:P.jsx(Rp,{})})]}),P.jsx("div",{className:"dock-wrap",children:P.jsxs("nav",{className:"dock surface","aria-label":"视角","data-overlay":!0,children:[vg.map(({id:re,name:ye,icon:H},Ke)=>P.jsxs("button",{type:"button","aria-pressed":!d&&h===re,disabled:!l||re==="monorail"&&!l.monorail,onClick:()=>ee(re),title:re==="monorail"&&!(l!=null&&l.monorail)?"当前城市没有轻轨":ye+"（"+(Ke+1)+"）",children:[H,P.jsx("span",{children:ye})]},re)),P.jsx("i",{}),P.jsx("button",{type:"button",className:"play","aria-label":p?"播放动画":"暂停动画",title:p?"播放动画（空格）":"暂停动画（空格）",onClick:()=>{var re;return(re=r.current)==null?void 0:re.setPaused(!p)},children:p?P.jsx(ZC,{}):P.jsx(QC,{})})]})}),P.jsxs("div",{className:"help","data-overlay":!0,children:[P.jsx("button",{type:"button","aria-label":"操作指南",title:"操作指南（?）",className:"icon-btn",onClick:()=>C("help"),children:P.jsx(JC,{})}),P.jsx("span",{children:p?"已暂停":l!=null&&l.fps?l.fps+" FPS":"— FPS"})]}),P.jsx("div",{className:"toast",role:"status",children:D&&P.jsxs("div",{className:"surface",children:[P.jsx(Cp,{}),D]})}),P.jsx(d3,{panelRef:n,open:_,close:()=>ce(!1),params:a,stats:l,patch:B,end:()=>o({type:"end"}),undo:s.past.length?ne:void 0,redo:s.future.length?xe:void 0,reset:q,regenerate:$,quality:g,setQuality:x,pending:y,locate:re=>{var ye;(ye=r.current)==null||ye.focusLandmark(re),xg()&&ce(!1)}})]}),w&&P.jsx(p3,{mode:w,params:a,load:re=>{B(re),k("城市已导入")},close:()=>C(null)})]})}Lx(document.getElementById("root")).render(P.jsx(m3,{}));
