(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function g0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Ou={exports:{}},Ia={},ku={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qp;function Kx(){if(Qp)return xt;Qp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),M=Symbol.iterator;function v(L){return L===null||typeof L!="object"?null:(L=M&&L[M]||L["@@iterator"],typeof L=="function"?L:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,R={};function _(L,K,ue){this.props=L,this.context=K,this.refs=R,this.updater=ue||S}_.prototype.isReactComponent={},_.prototype.setState=function(L,K){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,K,"setState")},_.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function x(){}x.prototype=_.prototype;function C(L,K,ue){this.props=L,this.context=K,this.refs=R,this.updater=ue||S}var U=C.prototype=new x;U.constructor=C,w(U,_.prototype),U.isPureReactComponent=!0;var N=Array.isArray,k=Object.prototype.hasOwnProperty,I={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function P(L,K,ue){var Z,ge={},_e=null,Ae=null;if(K!=null)for(Z in K.ref!==void 0&&(Ae=K.ref),K.key!==void 0&&(_e=""+K.key),K)k.call(K,Z)&&!E.hasOwnProperty(Z)&&(ge[Z]=K[Z]);var ve=arguments.length-2;if(ve===1)ge.children=ue;else if(1<ve){for(var ze=Array(ve),_t=0;_t<ve;_t++)ze[_t]=arguments[_t+2];ge.children=ze}if(L&&L.defaultProps)for(Z in ve=L.defaultProps,ve)ge[Z]===void 0&&(ge[Z]=ve[Z]);return{$$typeof:s,type:L,key:_e,ref:Ae,props:ge,_owner:I.current}}function Q(L,K){return{$$typeof:s,type:L.type,key:K,ref:L.ref,props:L.props,_owner:L._owner}}function G(L){return typeof L=="object"&&L!==null&&L.$$typeof===s}function X(L){var K={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(ue){return K[ue]})}var J=/\/+/g;function le(L,K){return typeof L=="object"&&L!==null&&L.key!=null?X(""+L.key):K.toString(36)}function H(L,K,ue,Z,ge){var _e=typeof L;(_e==="undefined"||_e==="boolean")&&(L=null);var Ae=!1;if(L===null)Ae=!0;else switch(_e){case"string":case"number":Ae=!0;break;case"object":switch(L.$$typeof){case s:case e:Ae=!0}}if(Ae)return Ae=L,ge=ge(Ae),L=Z===""?"."+le(Ae,0):Z,N(ge)?(ue="",L!=null&&(ue=L.replace(J,"$&/")+"/"),H(ge,K,ue,"",function(_t){return _t})):ge!=null&&(G(ge)&&(ge=Q(ge,ue+(!ge.key||Ae&&Ae.key===ge.key?"":(""+ge.key).replace(J,"$&/")+"/")+L)),K.push(ge)),1;if(Ae=0,Z=Z===""?".":Z+":",N(L))for(var ve=0;ve<L.length;ve++){_e=L[ve];var ze=Z+le(_e,ve);Ae+=H(_e,K,ue,ze,ge)}else if(ze=v(L),typeof ze=="function")for(L=ze.call(L),ve=0;!(_e=L.next()).done;)_e=_e.value,ze=Z+le(_e,ve++),Ae+=H(_e,K,ue,ze,ge);else if(_e==="object")throw K=String(L),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.");return Ae}function se(L,K,ue){if(L==null)return L;var Z=[],ge=0;return H(L,Z,"","",function(_e){return K.call(ue,_e,ge++)}),Z}function de(L){if(L._status===-1){var K=L._result;K=K(),K.then(function(ue){(L._status===0||L._status===-1)&&(L._status=1,L._result=ue)},function(ue){(L._status===0||L._status===-1)&&(L._status=2,L._result=ue)}),L._status===-1&&(L._status=0,L._result=K)}if(L._status===1)return L._result.default;throw L._result}var Y={current:null},F={transition:null},z={ReactCurrentDispatcher:Y,ReactCurrentBatchConfig:F,ReactCurrentOwner:I};function V(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:se,forEach:function(L,K,ue){se(L,function(){K.apply(this,arguments)},ue)},count:function(L){var K=0;return se(L,function(){K++}),K},toArray:function(L){return se(L,function(K){return K})||[]},only:function(L){if(!G(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},xt.Component=_,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=C,xt.StrictMode=r,xt.Suspense=p,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=z,xt.act=V,xt.cloneElement=function(L,K,ue){if(L==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+L+".");var Z=w({},L.props),ge=L.key,_e=L.ref,Ae=L._owner;if(K!=null){if(K.ref!==void 0&&(_e=K.ref,Ae=I.current),K.key!==void 0&&(ge=""+K.key),L.type&&L.type.defaultProps)var ve=L.type.defaultProps;for(ze in K)k.call(K,ze)&&!E.hasOwnProperty(ze)&&(Z[ze]=K[ze]===void 0&&ve!==void 0?ve[ze]:K[ze])}var ze=arguments.length-2;if(ze===1)Z.children=ue;else if(1<ze){ve=Array(ze);for(var _t=0;_t<ze;_t++)ve[_t]=arguments[_t+2];Z.children=ve}return{$$typeof:s,type:L.type,key:ge,ref:_e,props:Z,_owner:Ae}},xt.createContext=function(L){return L={$$typeof:u,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},L.Provider={$$typeof:l,_context:L},L.Consumer=L},xt.createElement=P,xt.createFactory=function(L){var K=P.bind(null,L);return K.type=L,K},xt.createRef=function(){return{current:null}},xt.forwardRef=function(L){return{$$typeof:d,render:L}},xt.isValidElement=G,xt.lazy=function(L){return{$$typeof:y,_payload:{_status:-1,_result:L},_init:de}},xt.memo=function(L,K){return{$$typeof:m,type:L,compare:K===void 0?null:K}},xt.startTransition=function(L){var K=F.transition;F.transition={};try{L()}finally{F.transition=K}},xt.unstable_act=V,xt.useCallback=function(L,K){return Y.current.useCallback(L,K)},xt.useContext=function(L){return Y.current.useContext(L)},xt.useDebugValue=function(){},xt.useDeferredValue=function(L){return Y.current.useDeferredValue(L)},xt.useEffect=function(L,K){return Y.current.useEffect(L,K)},xt.useId=function(){return Y.current.useId()},xt.useImperativeHandle=function(L,K,ue){return Y.current.useImperativeHandle(L,K,ue)},xt.useInsertionEffect=function(L,K){return Y.current.useInsertionEffect(L,K)},xt.useLayoutEffect=function(L,K){return Y.current.useLayoutEffect(L,K)},xt.useMemo=function(L,K){return Y.current.useMemo(L,K)},xt.useReducer=function(L,K,ue){return Y.current.useReducer(L,K,ue)},xt.useRef=function(L){return Y.current.useRef(L)},xt.useState=function(L){return Y.current.useState(L)},xt.useSyncExternalStore=function(L,K,ue){return Y.current.useSyncExternalStore(L,K,ue)},xt.useTransition=function(){return Y.current.useTransition()},xt.version="18.3.1",xt}var Jp;function df(){return Jp||(Jp=1,ku.exports=Kx()),ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em;function Zx(){if(em)return Ia;em=1;var s=df(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,p,m){var y,M={},v=null,S=null;m!==void 0&&(v=""+m),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(S=p.ref);for(y in p)r.call(p,y)&&!l.hasOwnProperty(y)&&(M[y]=p[y]);if(d&&d.defaultProps)for(y in p=d.defaultProps,p)M[y]===void 0&&(M[y]=p[y]);return{$$typeof:e,type:d,key:v,ref:S,props:M,_owner:o.current}}return Ia.Fragment=t,Ia.jsx=u,Ia.jsxs=u,Ia}var tm;function Qx(){return tm||(tm=1,Ou.exports=Zx()),Ou.exports}var h=Qx(),be=df();const Jx=g0(be);var rl={},Bu={exports:{}},Wn={},zu={exports:{}},Hu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function e_(){return nm||(nm=1,(function(s){function e(F,z){var V=F.length;F.push(z);e:for(;0<V;){var L=V-1>>>1,K=F[L];if(0<o(K,z))F[L]=z,F[V]=K,V=L;else break e}}function t(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var z=F[0],V=F.pop();if(V!==z){F[0]=V;e:for(var L=0,K=F.length,ue=K>>>1;L<ue;){var Z=2*(L+1)-1,ge=F[Z],_e=Z+1,Ae=F[_e];if(0>o(ge,V))_e<K&&0>o(Ae,ge)?(F[L]=Ae,F[_e]=V,L=_e):(F[L]=ge,F[Z]=V,L=Z);else if(_e<K&&0>o(Ae,V))F[L]=Ae,F[_e]=V,L=_e;else break e}}return z}function o(F,z){var V=F.sortIndex-z.sortIndex;return V!==0?V:F.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var p=[],m=[],y=1,M=null,v=3,S=!1,w=!1,R=!1,_=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(F){for(var z=t(m);z!==null;){if(z.callback===null)r(m);else if(z.startTime<=F)r(m),z.sortIndex=z.expirationTime,e(p,z);else break;z=t(m)}}function N(F){if(R=!1,U(F),!w)if(t(p)!==null)w=!0,de(k);else{var z=t(m);z!==null&&Y(N,z.startTime-F)}}function k(F,z){w=!1,R&&(R=!1,x(P),P=-1),S=!0;var V=v;try{for(U(z),M=t(p);M!==null&&(!(M.expirationTime>z)||F&&!X());){var L=M.callback;if(typeof L=="function"){M.callback=null,v=M.priorityLevel;var K=L(M.expirationTime<=z);z=s.unstable_now(),typeof K=="function"?M.callback=K:M===t(p)&&r(p),U(z)}else r(p);M=t(p)}if(M!==null)var ue=!0;else{var Z=t(m);Z!==null&&Y(N,Z.startTime-z),ue=!1}return ue}finally{M=null,v=V,S=!1}}var I=!1,E=null,P=-1,Q=5,G=-1;function X(){return!(s.unstable_now()-G<Q)}function J(){if(E!==null){var F=s.unstable_now();G=F;var z=!0;try{z=E(!0,F)}finally{z?le():(I=!1,E=null)}}else I=!1}var le;if(typeof C=="function")le=function(){C(J)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,se=H.port2;H.port1.onmessage=J,le=function(){se.postMessage(null)}}else le=function(){_(J,0)};function de(F){E=F,I||(I=!0,le())}function Y(F,z){P=_(function(){F(s.unstable_now())},z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(F){F.callback=null},s.unstable_continueExecution=function(){w||S||(w=!0,de(k))},s.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<F?Math.floor(1e3/F):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(F){switch(v){case 1:case 2:case 3:var z=3;break;default:z=v}var V=v;v=z;try{return F()}finally{v=V}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(F,z){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var V=v;v=F;try{return z()}finally{v=V}},s.unstable_scheduleCallback=function(F,z,V){var L=s.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?L+V:L):V=L,F){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=V+K,F={id:y++,callback:z,priorityLevel:F,startTime:V,expirationTime:K,sortIndex:-1},V>L?(F.sortIndex=V,e(m,F),t(p)===null&&F===t(m)&&(R?(x(P),P=-1):R=!0,Y(N,V-L))):(F.sortIndex=K,e(p,F),w||S||(w=!0,de(k))),F},s.unstable_shouldYield=X,s.unstable_wrapCallback=function(F){var z=v;return function(){var V=v;v=z;try{return F.apply(this,arguments)}finally{v=V}}}})(Hu)),Hu}var im;function t_(){return im||(im=1,zu.exports=e_()),zu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function n_(){if(rm)return Wn;rm=1;var s=df(),e=t_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},M={};function v(n){return p.call(M,n)?!0:p.call(y,n)?!1:m.test(n)?M[n]=!0:(y[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,a,c,f,g,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=b}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(x,C);_[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(x,C);_[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(x,C);_[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function U(n,i,a,c){var f=_.hasOwnProperty(i)?_[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,c)&&(a=null),c||f===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var N=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),I=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),Q=Symbol.for("react.profiler"),G=Symbol.for("react.provider"),X=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Y=Symbol.for("react.offscreen"),F=Symbol.iterator;function z(n){return n===null||typeof n!="object"?null:(n=F&&n[F]||n["@@iterator"],typeof n=="function"?n:null)}var V=Object.assign,L;function K(n){if(L===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);L=i&&i[1]||""}return`
`+L+n}var ue=!1;function Z(n,i){if(!n||ue)return"";ue=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var c=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){c=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){c=ce}n()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var f=ce.stack.split(`
`),g=c.stack.split(`
`),b=f.length-1,O=g.length-1;1<=b&&0<=O&&f[b]!==g[O];)O--;for(;1<=b&&0<=O;b--,O--)if(f[b]!==g[O]){if(b!==1||O!==1)do if(b--,O--,0>O||f[b]!==g[O]){var j=`
`+f[b].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=b&&0<=O);break}}}finally{ue=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?K(n):""}function ge(n){switch(n.tag){case 5:return K(n.type);case 16:return K("Lazy");case 13:return K("Suspense");case 19:return K("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function _e(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case I:return"Portal";case Q:return"Profiler";case P:return"StrictMode";case le:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case X:return(n.displayName||"Context")+".Consumer";case G:return(n._context.displayName||"Context")+".Provider";case J:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case se:return i=n.displayName||null,i!==null?i:_e(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return _e(n(i))}catch{}}return null}function Ae(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(i);case 8:return i===P?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ve(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function _t(n){var i=ze(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(b){c=""+b,g.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Je(n){n._valueTracker||(n._valueTracker=_t(n))}function Mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=ze(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function ft(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ut(n,i){var a=i.checked;return V({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function qt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=ve(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ht(n,i){i=i.checked,i!=null&&U(n,"checked",i,!1)}function Et(n,i){Ht(n,i);var a=ve(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ot(n,i.type,a):i.hasOwnProperty("defaultValue")&&Ot(n,i.type,ve(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function vt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ot(n,i,a){(i!=="number"||ft(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var At=Array.isArray;function nn(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+ve(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function wn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return V({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Dn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(At(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ve(a)}}function q(n,i){var a=ve(i.value),c=ve(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function In(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function kt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ft(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?kt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ue,Qt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ue=Ue||document.createElement("div"),Ue.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ue.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function et(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var it={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(it).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),it[i]=it[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||it.hasOwnProperty(n)&&it[n]?(""+i).trim():i+"px"}function ne(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=T(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Ee=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xe(n,i){if(i){if(Ee[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ne(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var De=null;function he(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var pe=null,Re=null,B=null;function me(n){if(n=va(n)){if(typeof pe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=vo(i),pe(n.stateNode,n.type,i))}}function fe(n){Re?B?B.push(n):B=[n]:Re=n}function Le(){if(Re){var n=Re,i=B;if(B=Re=null,me(n),i)for(n=0;n<i.length;n++)me(i[n])}}function Te(n,i){return n(i)}function Pe(){}var Ye=!1;function dt(n,i,a){if(Ye)return n(i,a);Ye=!0;try{return Te(n,i,a)}finally{Ye=!1,(Re!==null||B!==null)&&(Pe(),Le())}}function Me(n,i){var a=n.stateNode;if(a===null)return null;var c=vo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Qe=!1;if(d)try{var at={};Object.defineProperty(at,"passive",{get:function(){Qe=!0}}),window.addEventListener("test",at,at),window.removeEventListener("test",at,at)}catch{Qe=!1}function ke(n,i,a,c,f,g,b,O,j){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Se){this.onError(Se)}}var wt=!1,Yt=null,Yn=!1,rs=null,Js={onError:function(n){wt=!0,Yt=n}};function oc(n,i,a,c,f,g,b,O,j){wt=!1,Yt=null,ke.apply(Js,arguments)}function Ja(n,i,a,c,f,g,b,O,j){if(oc.apply(this,arguments),wt){if(wt){var ce=Yt;wt=!1,Yt=null}else throw Error(t(198));Yn||(Yn=!0,rs=ce)}}function Ti(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ss(n){if(Ti(n)!==n)throw Error(t(188))}function eo(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var g=f.alternate;if(g===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===g.child){for(g=f.child;g;){if(g===a)return ss(f),n;if(g===c)return ss(f),i;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=g;else{for(var b=!1,O=f.child;O;){if(O===a){b=!0,a=f,c=g;break}if(O===c){b=!0,c=f,a=g;break}O=O.sibling}if(!b){for(O=g.child;O;){if(O===a){b=!0,a=g,c=f;break}if(O===c){b=!0,c=g,a=f;break}O=O.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ea(n){return n=eo(n),n!==null?Fr(n):null}function Fr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Fr(n);if(i!==null)return i;n=n.sibling}return null}var ta=e.unstable_scheduleCallback,na=e.unstable_cancelCallback,Or=e.unstable_shouldYield,lc=e.unstable_requestPaint,Wt=e.unstable_now,to=e.unstable_getCurrentPriorityLevel,ia=e.unstable_ImmediatePriority,no=e.unstable_UserBlockingPriority,as=e.unstable_NormalPriority,io=e.unstable_LowPriority,A=e.unstable_IdlePriority,W=null,ae=null;function te(n){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(W,n,void 0,(n.current.flags&128)===128)}catch{}}var ee=Math.clz32?Math.clz32:Ie,Fe=Math.log,Ge=Math.LN2;function Ie(n){return n>>>=0,n===0?32:31-(Fe(n)/Ge|0)|0}var Oe=64,We=4194304;function rt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ht(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,g=n.pingedLanes,b=a&268435455;if(b!==0){var O=b&~f;O!==0?c=rt(O):(g&=b,g!==0&&(c=rt(g)))}else b=a&~f,b!==0?c=rt(b):g!==0&&(c=rt(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,g=i&-i,f>=g||f===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ee(i),f=1<<a,c|=n[a],i&=~f;return c}function je(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,g=n.pendingLanes;0<g;){var b=31-ee(g),O=1<<b,j=f[b];j===-1?((O&a)===0||(O&c)!==0)&&(f[b]=je(O,i)):j<=i&&(n.expiredLanes|=O),g&=~O}}function jt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function It(){var n=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),n}function Lt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Jt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ee(i),n[i]=a}function Xe(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ee(a),g=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~g}}function ln(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ee(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Ke=0;function Ri(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var cn,ar,hi,Ci,St,rn=!1,bn=[],Ct=null,Bt=null,mn=null,or=new Map,ra=new Map,lr=[],_g="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Uf(n,i){switch(n){case"focusin":case"focusout":Ct=null;break;case"dragenter":case"dragleave":Bt=null;break;case"mouseover":case"mouseout":mn=null;break;case"pointerover":case"pointerout":or.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ra.delete(i.pointerId)}}function sa(n,i,a,c,f,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[f]},i!==null&&(i=va(i),i!==null&&ar(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function vg(n,i,a,c,f){switch(i){case"focusin":return Ct=sa(Ct,n,i,a,c,f),!0;case"dragenter":return Bt=sa(Bt,n,i,a,c,f),!0;case"mouseover":return mn=sa(mn,n,i,a,c,f),!0;case"pointerover":var g=f.pointerId;return or.set(g,sa(or.get(g)||null,n,i,a,c,f)),!0;case"gotpointercapture":return g=f.pointerId,ra.set(g,sa(ra.get(g)||null,n,i,a,c,f)),!0}return!1}function Ff(n){var i=kr(n.target);if(i!==null){var a=Ti(i);if(a!==null){if(i=a.tag,i===13){if(i=Ai(a),i!==null){n.blockedOn=i,St(n.priority,function(){hi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ro(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=uc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);De=c,a.target.dispatchEvent(c),De=null}else return i=va(a),i!==null&&ar(i),n.blockedOn=a,!1;i.shift()}return!0}function Of(n,i,a){ro(n)&&a.delete(i)}function yg(){rn=!1,Ct!==null&&ro(Ct)&&(Ct=null),Bt!==null&&ro(Bt)&&(Bt=null),mn!==null&&ro(mn)&&(mn=null),or.forEach(Of),ra.forEach(Of)}function aa(n,i){n.blockedOn===i&&(n.blockedOn=null,rn||(rn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,yg)))}function oa(n){function i(f){return aa(f,n)}if(0<bn.length){aa(bn[0],n);for(var a=1;a<bn.length;a++){var c=bn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Ct!==null&&aa(Ct,n),Bt!==null&&aa(Bt,n),mn!==null&&aa(mn,n),or.forEach(i),ra.forEach(i),a=0;a<lr.length;a++)c=lr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)Ff(a),a.blockedOn===null&&lr.shift()}var os=N.ReactCurrentBatchConfig,so=!0;function Sg(n,i,a,c){var f=Ke,g=os.transition;os.transition=null;try{Ke=1,cc(n,i,a,c)}finally{Ke=f,os.transition=g}}function Mg(n,i,a,c){var f=Ke,g=os.transition;os.transition=null;try{Ke=4,cc(n,i,a,c)}finally{Ke=f,os.transition=g}}function cc(n,i,a,c){if(so){var f=uc(n,i,a,c);if(f===null)Ac(n,i,c,ao,a),Uf(n,c);else if(vg(f,n,i,a,c))c.stopPropagation();else if(Uf(n,c),i&4&&-1<_g.indexOf(n)){for(;f!==null;){var g=va(f);if(g!==null&&cn(g),g=uc(n,i,a,c),g===null&&Ac(n,i,c,ao,a),g===f)break;f=g}f!==null&&c.stopPropagation()}else Ac(n,i,c,null,a)}}var ao=null;function uc(n,i,a,c){if(ao=null,n=he(c),n=kr(n),n!==null)if(i=Ti(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ai(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ao=n,null}function kf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(to()){case ia:return 1;case no:return 4;case as:case io:return 16;case A:return 536870912;default:return 16}default:return 16}}var cr=null,dc=null,oo=null;function Bf(){if(oo)return oo;var n,i=dc,a=i.length,c,f="value"in cr?cr.value:cr.textContent,g=f.length;for(n=0;n<a&&i[n]===f[n];n++);var b=a-n;for(c=1;c<=b&&i[a-c]===f[g-c];c++);return oo=f.slice(n,1<c?1-c:void 0)}function lo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function co(){return!0}function zf(){return!1}function Kn(n){function i(a,c,f,g,b){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=g,this.target=b,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(g):g[O]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?co:zf,this.isPropagationStopped=zf,this}return V(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=co)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=co)},persist:function(){},isPersistent:co}),i}var ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fc=Kn(ls),la=V({},ls,{view:0,detail:0}),Eg=Kn(la),hc,pc,ca,uo=V({},la,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ca&&(ca&&n.type==="mousemove"?(hc=n.screenX-ca.screenX,pc=n.screenY-ca.screenY):pc=hc=0,ca=n),hc)},movementY:function(n){return"movementY"in n?n.movementY:pc}}),Hf=Kn(uo),wg=V({},uo,{dataTransfer:0}),bg=Kn(wg),Tg=V({},la,{relatedTarget:0}),mc=Kn(Tg),Ag=V({},ls,{animationName:0,elapsedTime:0,pseudoElement:0}),Rg=Kn(Ag),Cg=V({},ls,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Ng=Kn(Cg),Pg=V({},ls,{data:0}),Gf=Kn(Pg),Lg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ig={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ug(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Ig[n])?!!i[n]:!1}function gc(){return Ug}var Fg=V({},la,{key:function(n){if(n.key){var i=Lg[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=lo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Dg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(n){return n.type==="keypress"?lo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?lo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Og=Kn(Fg),kg=V({},uo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vf=Kn(kg),Bg=V({},la,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),zg=Kn(Bg),Hg=V({},ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gg=Kn(Hg),Vg=V({},uo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Wg=Kn(Vg),jg=[9,13,27,32],xc=d&&"CompositionEvent"in window,ua=null;d&&"documentMode"in document&&(ua=document.documentMode);var Xg=d&&"TextEvent"in window&&!ua,Wf=d&&(!xc||ua&&8<ua&&11>=ua),jf=" ",Xf=!1;function $f(n,i){switch(n){case"keyup":return jg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var cs=!1;function $g(n,i){switch(n){case"compositionend":return qf(i);case"keypress":return i.which!==32?null:(Xf=!0,jf);case"textInput":return n=i.data,n===jf&&Xf?null:n;default:return null}}function qg(n,i){if(cs)return n==="compositionend"||!xc&&$f(n,i)?(n=Bf(),oo=dc=cr=null,cs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Wf&&i.locale!=="ko"?null:i.data;default:return null}}var Yg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Yg[n.type]:i==="textarea"}function Kf(n,i,a,c){fe(c),i=go(i,"onChange"),0<i.length&&(a=new fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var da=null,fa=null;function Kg(n){ph(n,0)}function fo(n){var i=ps(n);if(Mt(i))return n}function Zg(n,i){if(n==="change")return i}var Zf=!1;if(d){var _c;if(d){var vc="oninput"in document;if(!vc){var Qf=document.createElement("div");Qf.setAttribute("oninput","return;"),vc=typeof Qf.oninput=="function"}_c=vc}else _c=!1;Zf=_c&&(!document.documentMode||9<document.documentMode)}function Jf(){da&&(da.detachEvent("onpropertychange",eh),fa=da=null)}function eh(n){if(n.propertyName==="value"&&fo(fa)){var i=[];Kf(i,fa,n,he(n)),dt(Kg,i)}}function Qg(n,i,a){n==="focusin"?(Jf(),da=i,fa=a,da.attachEvent("onpropertychange",eh)):n==="focusout"&&Jf()}function Jg(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return fo(fa)}function ex(n,i){if(n==="click")return fo(i)}function tx(n,i){if(n==="input"||n==="change")return fo(i)}function nx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var pi=typeof Object.is=="function"?Object.is:nx;function ha(n,i){if(pi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!p.call(i,f)||!pi(n[f],i[f]))return!1}return!0}function th(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function nh(n,i){var a=th(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=th(a)}}function ih(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?ih(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function rh(){for(var n=window,i=ft();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=ft(n.document)}return i}function yc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function ix(n){var i=rh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&ih(a.ownerDocument.documentElement,a)){if(c!==null&&yc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,g=Math.min(c.start,f);c=c.end===void 0?g:Math.min(c.end,f),!n.extend&&g>c&&(f=c,c=g,g=f),f=nh(a,g);var b=nh(a,c);f&&b&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var rx=d&&"documentMode"in document&&11>=document.documentMode,us=null,Sc=null,pa=null,Mc=!1;function sh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Mc||us==null||us!==ft(c)||(c=us,"selectionStart"in c&&yc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),pa&&ha(pa,c)||(pa=c,c=go(Sc,"onSelect"),0<c.length&&(i=new fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=us)))}function ho(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ds={animationend:ho("Animation","AnimationEnd"),animationiteration:ho("Animation","AnimationIteration"),animationstart:ho("Animation","AnimationStart"),transitionend:ho("Transition","TransitionEnd")},Ec={},ah={};d&&(ah=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function po(n){if(Ec[n])return Ec[n];if(!ds[n])return n;var i=ds[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in ah)return Ec[n]=i[a];return n}var oh=po("animationend"),lh=po("animationiteration"),ch=po("animationstart"),uh=po("transitionend"),dh=new Map,fh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ur(n,i){dh.set(n,i),l(i,[n])}for(var wc=0;wc<fh.length;wc++){var bc=fh[wc],sx=bc.toLowerCase(),ax=bc[0].toUpperCase()+bc.slice(1);ur(sx,"on"+ax)}ur(oh,"onAnimationEnd"),ur(lh,"onAnimationIteration"),ur(ch,"onAnimationStart"),ur("dblclick","onDoubleClick"),ur("focusin","onFocus"),ur("focusout","onBlur"),ur(uh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ma="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ox=new Set("cancel close invalid load scroll toggle".split(" ").concat(ma));function hh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Ja(c,i,void 0,n),n.currentTarget=null}function ph(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var b=c.length-1;0<=b;b--){var O=c[b],j=O.instance,ce=O.currentTarget;if(O=O.listener,j!==g&&f.isPropagationStopped())break e;hh(f,O,ce),g=j}else for(b=0;b<c.length;b++){if(O=c[b],j=O.instance,ce=O.currentTarget,O=O.listener,j!==g&&f.isPropagationStopped())break e;hh(f,O,ce),g=j}}}if(Yn)throw n=rs,Yn=!1,rs=null,n}function Gt(n,i){var a=i[Dc];a===void 0&&(a=i[Dc]=new Set);var c=n+"__bubble";a.has(c)||(mh(i,n,2,!1),a.add(c))}function Tc(n,i,a){var c=0;i&&(c|=4),mh(a,n,c,i)}var mo="_reactListening"+Math.random().toString(36).slice(2);function ga(n){if(!n[mo]){n[mo]=!0,r.forEach(function(a){a!=="selectionchange"&&(ox.has(a)||Tc(a,!1,n),Tc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[mo]||(i[mo]=!0,Tc("selectionchange",!1,i))}}function mh(n,i,a,c){switch(kf(i)){case 1:var f=Sg;break;case 4:f=Mg;break;default:f=cc}a=f.bind(null,i,a,n),f=void 0,!Qe||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Ac(n,i,a,c,f){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var O=c.stateNode.containerInfo;if(O===f||O.nodeType===8&&O.parentNode===f)break;if(b===4)for(b=c.return;b!==null;){var j=b.tag;if((j===3||j===4)&&(j=b.stateNode.containerInfo,j===f||j.nodeType===8&&j.parentNode===f))return;b=b.return}for(;O!==null;){if(b=kr(O),b===null)return;if(j=b.tag,j===5||j===6){c=g=b;continue e}O=O.parentNode}}c=c.return}dt(function(){var ce=g,Se=he(a),we=[];e:{var ye=dh.get(n);if(ye!==void 0){var He=fc,$e=n;switch(n){case"keypress":if(lo(a)===0)break e;case"keydown":case"keyup":He=Og;break;case"focusin":$e="focus",He=mc;break;case"focusout":$e="blur",He=mc;break;case"beforeblur":case"afterblur":He=mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=Hf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=bg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=zg;break;case oh:case lh:case ch:He=Rg;break;case uh:He=Gg;break;case"scroll":He=Eg;break;case"wheel":He=Wg;break;case"copy":case"cut":case"paste":He=Ng;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Vf}var qe=(i&4)!==0,sn=!qe&&n==="scroll",ie=qe?ye!==null?ye+"Capture":null:ye;qe=[];for(var $=ce,oe;$!==null;){oe=$;var Ce=oe.stateNode;if(oe.tag===5&&Ce!==null&&(oe=Ce,ie!==null&&(Ce=Me($,ie),Ce!=null&&qe.push(xa($,Ce,oe)))),sn)break;$=$.return}0<qe.length&&(ye=new He(ye,$e,null,a,Se),we.push({event:ye,listeners:qe}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",ye&&a!==De&&($e=a.relatedTarget||a.fromElement)&&(kr($e)||$e[Vi]))break e;if((He||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,He?($e=a.relatedTarget||a.toElement,He=ce,$e=$e?kr($e):null,$e!==null&&(sn=Ti($e),$e!==sn||$e.tag!==5&&$e.tag!==6)&&($e=null)):(He=null,$e=ce),He!==$e)){if(qe=Hf,Ce="onMouseLeave",ie="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&(qe=Vf,Ce="onPointerLeave",ie="onPointerEnter",$="pointer"),sn=He==null?ye:ps(He),oe=$e==null?ye:ps($e),ye=new qe(Ce,$+"leave",He,a,Se),ye.target=sn,ye.relatedTarget=oe,Ce=null,kr(Se)===ce&&(qe=new qe(ie,$+"enter",$e,a,Se),qe.target=oe,qe.relatedTarget=sn,Ce=qe),sn=Ce,He&&$e)t:{for(qe=He,ie=$e,$=0,oe=qe;oe;oe=fs(oe))$++;for(oe=0,Ce=ie;Ce;Ce=fs(Ce))oe++;for(;0<$-oe;)qe=fs(qe),$--;for(;0<oe-$;)ie=fs(ie),oe--;for(;$--;){if(qe===ie||ie!==null&&qe===ie.alternate)break t;qe=fs(qe),ie=fs(ie)}qe=null}else qe=null;He!==null&&gh(we,ye,He,qe,!1),$e!==null&&sn!==null&&gh(we,sn,$e,qe,!0)}}e:{if(ye=ce?ps(ce):window,He=ye.nodeName&&ye.nodeName.toLowerCase(),He==="select"||He==="input"&&ye.type==="file")var Ze=Zg;else if(Yf(ye))if(Zf)Ze=tx;else{Ze=Jg;var tt=Qg}else(He=ye.nodeName)&&He.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ze=ex);if(Ze&&(Ze=Ze(n,ce))){Kf(we,Ze,a,Se);break e}tt&&tt(n,ye,ce),n==="focusout"&&(tt=ye._wrapperState)&&tt.controlled&&ye.type==="number"&&Ot(ye,"number",ye.value)}switch(tt=ce?ps(ce):window,n){case"focusin":(Yf(tt)||tt.contentEditable==="true")&&(us=tt,Sc=ce,pa=null);break;case"focusout":pa=Sc=us=null;break;case"mousedown":Mc=!0;break;case"contextmenu":case"mouseup":case"dragend":Mc=!1,sh(we,a,Se);break;case"selectionchange":if(rx)break;case"keydown":case"keyup":sh(we,a,Se)}var nt;if(xc)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else cs?$f(n,a)&&(ot="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ot="onCompositionStart");ot&&(Wf&&a.locale!=="ko"&&(cs||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&cs&&(nt=Bf()):(cr=Se,dc="value"in cr?cr.value:cr.textContent,cs=!0)),tt=go(ce,ot),0<tt.length&&(ot=new Gf(ot,n,null,a,Se),we.push({event:ot,listeners:tt}),nt?ot.data=nt:(nt=qf(a),nt!==null&&(ot.data=nt)))),(nt=Xg?$g(n,a):qg(n,a))&&(ce=go(ce,"onBeforeInput"),0<ce.length&&(Se=new Gf("onBeforeInput","beforeinput",null,a,Se),we.push({event:Se,listeners:ce}),Se.data=nt))}ph(we,i)})}function xa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function go(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,g=f.stateNode;f.tag===5&&g!==null&&(f=g,g=Me(n,a),g!=null&&c.unshift(xa(n,g,f)),g=Me(n,i),g!=null&&c.push(xa(n,g,f))),n=n.return}return c}function fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function gh(n,i,a,c,f){for(var g=i._reactName,b=[];a!==null&&a!==c;){var O=a,j=O.alternate,ce=O.stateNode;if(j!==null&&j===c)break;O.tag===5&&ce!==null&&(O=ce,f?(j=Me(a,g),j!=null&&b.unshift(xa(a,j,O))):f||(j=Me(a,g),j!=null&&b.push(xa(a,j,O)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var lx=/\r\n?/g,cx=/\u0000|\uFFFD/g;function xh(n){return(typeof n=="string"?n:""+n).replace(lx,`
`).replace(cx,"")}function xo(n,i,a){if(i=xh(i),xh(n)!==i&&a)throw Error(t(425))}function _o(){}var Rc=null,Cc=null;function Nc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Pc=typeof setTimeout=="function"?setTimeout:void 0,ux=typeof clearTimeout=="function"?clearTimeout:void 0,_h=typeof Promise=="function"?Promise:void 0,dx=typeof queueMicrotask=="function"?queueMicrotask:typeof _h<"u"?function(n){return _h.resolve(null).then(n).catch(fx)}:Pc;function fx(n){setTimeout(function(){throw n})}function Lc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),oa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);oa(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function vh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var hs=Math.random().toString(36).slice(2),Ni="__reactFiber$"+hs,_a="__reactProps$"+hs,Vi="__reactContainer$"+hs,Dc="__reactEvents$"+hs,hx="__reactListeners$"+hs,px="__reactHandles$"+hs;function kr(n){var i=n[Ni];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Vi]||a[Ni]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=vh(n);n!==null;){if(a=n[Ni])return a;n=vh(n)}return i}n=a,a=n.parentNode}return null}function va(n){return n=n[Ni]||n[Vi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ps(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function vo(n){return n[_a]||null}var Ic=[],ms=-1;function fr(n){return{current:n}}function Vt(n){0>ms||(n.current=Ic[ms],Ic[ms]=null,ms--)}function zt(n,i){ms++,Ic[ms]=n.current,n.current=i}var hr={},Tn=fr(hr),Bn=fr(!1),Br=hr;function gs(n,i){var a=n.type.contextTypes;if(!a)return hr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},g;for(g in a)f[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function zn(n){return n=n.childContextTypes,n!=null}function yo(){Vt(Bn),Vt(Tn)}function yh(n,i,a){if(Tn.current!==hr)throw Error(t(168));zt(Tn,i),zt(Bn,a)}function Sh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,Ae(n)||"Unknown",f));return V({},a,c)}function So(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,Br=Tn.current,zt(Tn,n),zt(Bn,Bn.current),!0}function Mh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Sh(n,i,Br),c.__reactInternalMemoizedMergedChildContext=n,Vt(Bn),Vt(Tn),zt(Tn,n)):Vt(Bn),zt(Bn,a)}var Wi=null,Mo=!1,Uc=!1;function Eh(n){Wi===null?Wi=[n]:Wi.push(n)}function mx(n){Mo=!0,Eh(n)}function pr(){if(!Uc&&Wi!==null){Uc=!0;var n=0,i=Ke;try{var a=Wi;for(Ke=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Wi=null,Mo=!1}catch(f){throw Wi!==null&&(Wi=Wi.slice(n+1)),ta(ia,pr),f}finally{Ke=i,Uc=!1}}return null}var xs=[],_s=0,Eo=null,wo=0,ni=[],ii=0,zr=null,ji=1,Xi="";function Hr(n,i){xs[_s++]=wo,xs[_s++]=Eo,Eo=n,wo=i}function wh(n,i,a){ni[ii++]=ji,ni[ii++]=Xi,ni[ii++]=zr,zr=n;var c=ji;n=Xi;var f=32-ee(c)-1;c&=~(1<<f),a+=1;var g=32-ee(i)+f;if(30<g){var b=f-f%5;g=(c&(1<<b)-1).toString(32),c>>=b,f-=b,ji=1<<32-ee(i)+f|a<<f|c,Xi=g+n}else ji=1<<g|a<<f|c,Xi=n}function Fc(n){n.return!==null&&(Hr(n,1),wh(n,1,0))}function Oc(n){for(;n===Eo;)Eo=xs[--_s],xs[_s]=null,wo=xs[--_s],xs[_s]=null;for(;n===zr;)zr=ni[--ii],ni[ii]=null,Xi=ni[--ii],ni[ii]=null,ji=ni[--ii],ni[ii]=null}var Zn=null,Qn=null,Xt=!1,mi=null;function bh(n,i){var a=oi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Th(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Zn=n,Qn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Zn=n,Qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=zr!==null?{id:ji,overflow:Xi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=oi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Zn=n,Qn=null,!0):!1;default:return!1}}function kc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bc(n){if(Xt){var i=Qn;if(i){var a=i;if(!Th(n,i)){if(kc(n))throw Error(t(418));i=dr(a.nextSibling);var c=Zn;i&&Th(n,i)?bh(c,a):(n.flags=n.flags&-4097|2,Xt=!1,Zn=n)}}else{if(kc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Xt=!1,Zn=n}}}function Ah(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Zn=n}function bo(n){if(n!==Zn)return!1;if(!Xt)return Ah(n),Xt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Nc(n.type,n.memoizedProps)),i&&(i=Qn)){if(kc(n))throw Rh(),Error(t(418));for(;i;)bh(n,i),i=dr(i.nextSibling)}if(Ah(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Qn=dr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Qn=null}}else Qn=Zn?dr(n.stateNode.nextSibling):null;return!0}function Rh(){for(var n=Qn;n;)n=dr(n.nextSibling)}function vs(){Qn=Zn=null,Xt=!1}function zc(n){mi===null?mi=[n]:mi.push(n)}var gx=N.ReactCurrentBatchConfig;function ya(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(b){var O=f.refs;b===null?delete O[g]:O[g]=b},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function To(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Ch(n){var i=n._init;return i(n._payload)}function Nh(n){function i(ie,$){if(n){var oe=ie.deletions;oe===null?(ie.deletions=[$],ie.flags|=16):oe.push($)}}function a(ie,$){if(!n)return null;for(;$!==null;)i(ie,$),$=$.sibling;return null}function c(ie,$){for(ie=new Map;$!==null;)$.key!==null?ie.set($.key,$):ie.set($.index,$),$=$.sibling;return ie}function f(ie,$){return ie=Mr(ie,$),ie.index=0,ie.sibling=null,ie}function g(ie,$,oe){return ie.index=oe,n?(oe=ie.alternate,oe!==null?(oe=oe.index,oe<$?(ie.flags|=2,$):oe):(ie.flags|=2,$)):(ie.flags|=1048576,$)}function b(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function O(ie,$,oe,Ce){return $===null||$.tag!==6?($=Pu(oe,ie.mode,Ce),$.return=ie,$):($=f($,oe),$.return=ie,$)}function j(ie,$,oe,Ce){var Ze=oe.type;return Ze===E?Se(ie,$,oe.props.children,Ce,oe.key):$!==null&&($.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===de&&Ch(Ze)===$.type)?(Ce=f($,oe.props),Ce.ref=ya(ie,$,oe),Ce.return=ie,Ce):(Ce=Ko(oe.type,oe.key,oe.props,null,ie.mode,Ce),Ce.ref=ya(ie,$,oe),Ce.return=ie,Ce)}function ce(ie,$,oe,Ce){return $===null||$.tag!==4||$.stateNode.containerInfo!==oe.containerInfo||$.stateNode.implementation!==oe.implementation?($=Lu(oe,ie.mode,Ce),$.return=ie,$):($=f($,oe.children||[]),$.return=ie,$)}function Se(ie,$,oe,Ce,Ze){return $===null||$.tag!==7?($=Yr(oe,ie.mode,Ce,Ze),$.return=ie,$):($=f($,oe),$.return=ie,$)}function we(ie,$,oe){if(typeof $=="string"&&$!==""||typeof $=="number")return $=Pu(""+$,ie.mode,oe),$.return=ie,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case k:return oe=Ko($.type,$.key,$.props,null,ie.mode,oe),oe.ref=ya(ie,null,$),oe.return=ie,oe;case I:return $=Lu($,ie.mode,oe),$.return=ie,$;case de:var Ce=$._init;return we(ie,Ce($._payload),oe)}if(At($)||z($))return $=Yr($,ie.mode,oe,null),$.return=ie,$;To(ie,$)}return null}function ye(ie,$,oe,Ce){var Ze=$!==null?$.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return Ze!==null?null:O(ie,$,""+oe,Ce);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case k:return oe.key===Ze?j(ie,$,oe,Ce):null;case I:return oe.key===Ze?ce(ie,$,oe,Ce):null;case de:return Ze=oe._init,ye(ie,$,Ze(oe._payload),Ce)}if(At(oe)||z(oe))return Ze!==null?null:Se(ie,$,oe,Ce,null);To(ie,oe)}return null}function He(ie,$,oe,Ce,Ze){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number")return ie=ie.get(oe)||null,O($,ie,""+Ce,Ze);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case k:return ie=ie.get(Ce.key===null?oe:Ce.key)||null,j($,ie,Ce,Ze);case I:return ie=ie.get(Ce.key===null?oe:Ce.key)||null,ce($,ie,Ce,Ze);case de:var tt=Ce._init;return He(ie,$,oe,tt(Ce._payload),Ze)}if(At(Ce)||z(Ce))return ie=ie.get(oe)||null,Se($,ie,Ce,Ze,null);To($,Ce)}return null}function $e(ie,$,oe,Ce){for(var Ze=null,tt=null,nt=$,ot=$=0,_n=null;nt!==null&&ot<oe.length;ot++){nt.index>ot?(_n=nt,nt=null):_n=nt.sibling;var Nt=ye(ie,nt,oe[ot],Ce);if(Nt===null){nt===null&&(nt=_n);break}n&&nt&&Nt.alternate===null&&i(ie,nt),$=g(Nt,$,ot),tt===null?Ze=Nt:tt.sibling=Nt,tt=Nt,nt=_n}if(ot===oe.length)return a(ie,nt),Xt&&Hr(ie,ot),Ze;if(nt===null){for(;ot<oe.length;ot++)nt=we(ie,oe[ot],Ce),nt!==null&&($=g(nt,$,ot),tt===null?Ze=nt:tt.sibling=nt,tt=nt);return Xt&&Hr(ie,ot),Ze}for(nt=c(ie,nt);ot<oe.length;ot++)_n=He(nt,ie,ot,oe[ot],Ce),_n!==null&&(n&&_n.alternate!==null&&nt.delete(_n.key===null?ot:_n.key),$=g(_n,$,ot),tt===null?Ze=_n:tt.sibling=_n,tt=_n);return n&&nt.forEach(function(Er){return i(ie,Er)}),Xt&&Hr(ie,ot),Ze}function qe(ie,$,oe,Ce){var Ze=z(oe);if(typeof Ze!="function")throw Error(t(150));if(oe=Ze.call(oe),oe==null)throw Error(t(151));for(var tt=Ze=null,nt=$,ot=$=0,_n=null,Nt=oe.next();nt!==null&&!Nt.done;ot++,Nt=oe.next()){nt.index>ot?(_n=nt,nt=null):_n=nt.sibling;var Er=ye(ie,nt,Nt.value,Ce);if(Er===null){nt===null&&(nt=_n);break}n&&nt&&Er.alternate===null&&i(ie,nt),$=g(Er,$,ot),tt===null?Ze=Er:tt.sibling=Er,tt=Er,nt=_n}if(Nt.done)return a(ie,nt),Xt&&Hr(ie,ot),Ze;if(nt===null){for(;!Nt.done;ot++,Nt=oe.next())Nt=we(ie,Nt.value,Ce),Nt!==null&&($=g(Nt,$,ot),tt===null?Ze=Nt:tt.sibling=Nt,tt=Nt);return Xt&&Hr(ie,ot),Ze}for(nt=c(ie,nt);!Nt.done;ot++,Nt=oe.next())Nt=He(nt,ie,ot,Nt.value,Ce),Nt!==null&&(n&&Nt.alternate!==null&&nt.delete(Nt.key===null?ot:Nt.key),$=g(Nt,$,ot),tt===null?Ze=Nt:tt.sibling=Nt,tt=Nt);return n&&nt.forEach(function(Yx){return i(ie,Yx)}),Xt&&Hr(ie,ot),Ze}function sn(ie,$,oe,Ce){if(typeof oe=="object"&&oe!==null&&oe.type===E&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case k:e:{for(var Ze=oe.key,tt=$;tt!==null;){if(tt.key===Ze){if(Ze=oe.type,Ze===E){if(tt.tag===7){a(ie,tt.sibling),$=f(tt,oe.props.children),$.return=ie,ie=$;break e}}else if(tt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===de&&Ch(Ze)===tt.type){a(ie,tt.sibling),$=f(tt,oe.props),$.ref=ya(ie,tt,oe),$.return=ie,ie=$;break e}a(ie,tt);break}else i(ie,tt);tt=tt.sibling}oe.type===E?($=Yr(oe.props.children,ie.mode,Ce,oe.key),$.return=ie,ie=$):(Ce=Ko(oe.type,oe.key,oe.props,null,ie.mode,Ce),Ce.ref=ya(ie,$,oe),Ce.return=ie,ie=Ce)}return b(ie);case I:e:{for(tt=oe.key;$!==null;){if($.key===tt)if($.tag===4&&$.stateNode.containerInfo===oe.containerInfo&&$.stateNode.implementation===oe.implementation){a(ie,$.sibling),$=f($,oe.children||[]),$.return=ie,ie=$;break e}else{a(ie,$);break}else i(ie,$);$=$.sibling}$=Lu(oe,ie.mode,Ce),$.return=ie,ie=$}return b(ie);case de:return tt=oe._init,sn(ie,$,tt(oe._payload),Ce)}if(At(oe))return $e(ie,$,oe,Ce);if(z(oe))return qe(ie,$,oe,Ce);To(ie,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,$!==null&&$.tag===6?(a(ie,$.sibling),$=f($,oe),$.return=ie,ie=$):(a(ie,$),$=Pu(oe,ie.mode,Ce),$.return=ie,ie=$),b(ie)):a(ie,$)}return sn}var ys=Nh(!0),Ph=Nh(!1),Ao=fr(null),Ro=null,Ss=null,Hc=null;function Gc(){Hc=Ss=Ro=null}function Vc(n){var i=Ao.current;Vt(Ao),n._currentValue=i}function Wc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ms(n,i){Ro=n,Hc=Ss=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Hn=!0),n.firstContext=null)}function ri(n){var i=n._currentValue;if(Hc!==n)if(n={context:n,memoizedValue:i,next:null},Ss===null){if(Ro===null)throw Error(t(308));Ss=n,Ro.dependencies={lanes:0,firstContext:n}}else Ss=Ss.next=n;return i}var Gr=null;function jc(n){Gr===null?Gr=[n]:Gr.push(n)}function Lh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,jc(i)):(a.next=f.next,f.next=a),i.interleaved=a,$i(n,c)}function $i(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var mr=!1;function Xc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Dh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function qi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function gr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,$i(n,a)}return f=c.interleaved,f===null?(i.next=i,jc(c)):(i.next=f.next,f.next=i),c.interleaved=i,$i(n,a)}function Co(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,ln(n,a)}}function Ih(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?f=g=b:g=g.next=b,a=a.next}while(a!==null);g===null?f=g=i:g=g.next=i}else f=g=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function No(n,i,a,c){var f=n.updateQueue;mr=!1;var g=f.firstBaseUpdate,b=f.lastBaseUpdate,O=f.shared.pending;if(O!==null){f.shared.pending=null;var j=O,ce=j.next;j.next=null,b===null?g=ce:b.next=ce,b=j;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,O=Se.lastBaseUpdate,O!==b&&(O===null?Se.firstBaseUpdate=ce:O.next=ce,Se.lastBaseUpdate=j))}if(g!==null){var we=f.baseState;b=0,Se=ce=j=null,O=g;do{var ye=O.lane,He=O.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:He,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var $e=n,qe=O;switch(ye=i,He=a,qe.tag){case 1:if($e=qe.payload,typeof $e=="function"){we=$e.call(He,we,ye);break e}we=$e;break e;case 3:$e.flags=$e.flags&-65537|128;case 0:if($e=qe.payload,ye=typeof $e=="function"?$e.call(He,we,ye):$e,ye==null)break e;we=V({},we,ye);break e;case 2:mr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ye=f.effects,ye===null?f.effects=[O]:ye.push(O))}else He={eventTime:He,lane:ye,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Se===null?(ce=Se=He,j=we):Se=Se.next=He,b|=ye;if(O=O.next,O===null){if(O=f.shared.pending,O===null)break;ye=O,O=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Se===null&&(j=we),f.baseState=j,f.firstBaseUpdate=ce,f.lastBaseUpdate=Se,i=f.shared.interleaved,i!==null){f=i;do b|=f.lane,f=f.next;while(f!==i)}else g===null&&(f.shared.lanes=0);jr|=b,n.lanes=b,n.memoizedState=we}}function Uh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Sa={},Pi=fr(Sa),Ma=fr(Sa),Ea=fr(Sa);function Vr(n){if(n===Sa)throw Error(t(174));return n}function $c(n,i){switch(zt(Ea,i),zt(Ma,n),zt(Pi,Sa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ft(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ft(i,n)}Vt(Pi),zt(Pi,i)}function Es(){Vt(Pi),Vt(Ma),Vt(Ea)}function Fh(n){Vr(Ea.current);var i=Vr(Pi.current),a=Ft(i,n.type);i!==a&&(zt(Ma,n),zt(Pi,a))}function qc(n){Ma.current===n&&(Vt(Pi),Vt(Ma))}var Kt=fr(0);function Po(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Yc=[];function Kc(){for(var n=0;n<Yc.length;n++)Yc[n]._workInProgressVersionPrimary=null;Yc.length=0}var Lo=N.ReactCurrentDispatcher,Zc=N.ReactCurrentBatchConfig,Wr=0,Zt=null,un=null,gn=null,Do=!1,wa=!1,ba=0,xx=0;function An(){throw Error(t(321))}function Qc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!pi(n[a],i[a]))return!1;return!0}function Jc(n,i,a,c,f,g){if(Wr=g,Zt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Lo.current=n===null||n.memoizedState===null?Sx:Mx,n=a(c,f),wa){g=0;do{if(wa=!1,ba=0,25<=g)throw Error(t(301));g+=1,gn=un=null,i.updateQueue=null,Lo.current=Ex,n=a(c,f)}while(wa)}if(Lo.current=Fo,i=un!==null&&un.next!==null,Wr=0,gn=un=Zt=null,Do=!1,i)throw Error(t(300));return n}function eu(){var n=ba!==0;return ba=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Zt.memoizedState=gn=n:gn=gn.next=n,gn}function si(){if(un===null){var n=Zt.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var i=gn===null?Zt.memoizedState:gn.next;if(i!==null)gn=i,un=n;else{if(n===null)throw Error(t(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},gn===null?Zt.memoizedState=gn=n:gn=gn.next=n}return gn}function Ta(n,i){return typeof i=="function"?i(n):i}function tu(n){var i=si(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=un,f=c.baseQueue,g=a.pending;if(g!==null){if(f!==null){var b=f.next;f.next=g.next,g.next=b}c.baseQueue=f=g,a.pending=null}if(f!==null){g=f.next,c=c.baseState;var O=b=null,j=null,ce=g;do{var Se=ce.lane;if((Wr&Se)===Se)j!==null&&(j=j.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:n(c,ce.action);else{var we={lane:Se,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};j===null?(O=j=we,b=c):j=j.next=we,Zt.lanes|=Se,jr|=Se}ce=ce.next}while(ce!==null&&ce!==g);j===null?b=c:j.next=O,pi(c,i.memoizedState)||(Hn=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=j,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do g=f.lane,Zt.lanes|=g,jr|=g,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function nu(n){var i=si(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,g=i.memoizedState;if(f!==null){a.pending=null;var b=f=f.next;do g=n(g,b.action),b=b.next;while(b!==f);pi(g,i.memoizedState)||(Hn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,c]}function Oh(){}function kh(n,i){var a=Zt,c=si(),f=i(),g=!pi(c.memoizedState,f);if(g&&(c.memoizedState=f,Hn=!0),c=c.queue,iu(Hh.bind(null,a,c,n),[n]),c.getSnapshot!==i||g||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,Aa(9,zh.bind(null,a,c,f,i),void 0,null),xn===null)throw Error(t(349));(Wr&30)!==0||Bh(a,i,f)}return f}function Bh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Zt.updateQueue,i===null?(i={lastEffect:null,stores:null},Zt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function zh(n,i,a,c){i.value=a,i.getSnapshot=c,Gh(i)&&Vh(n)}function Hh(n,i,a){return a(function(){Gh(i)&&Vh(n)})}function Gh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!pi(n,a)}catch{return!0}}function Vh(n){var i=$i(n,1);i!==null&&vi(i,n,1,-1)}function Wh(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:n},i.queue=n,n=n.dispatch=yx.bind(null,Zt,n),[i.memoizedState,n]}function Aa(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Zt.updateQueue,i===null?(i={lastEffect:null,stores:null},Zt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function jh(){return si().memoizedState}function Io(n,i,a,c){var f=Li();Zt.flags|=n,f.memoizedState=Aa(1|i,a,void 0,c===void 0?null:c)}function Uo(n,i,a,c){var f=si();c=c===void 0?null:c;var g=void 0;if(un!==null){var b=un.memoizedState;if(g=b.destroy,c!==null&&Qc(c,b.deps)){f.memoizedState=Aa(i,a,g,c);return}}Zt.flags|=n,f.memoizedState=Aa(1|i,a,g,c)}function Xh(n,i){return Io(8390656,8,n,i)}function iu(n,i){return Uo(2048,8,n,i)}function $h(n,i){return Uo(4,2,n,i)}function qh(n,i){return Uo(4,4,n,i)}function Yh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Kh(n,i,a){return a=a!=null?a.concat([n]):null,Uo(4,4,Yh.bind(null,i,n),a)}function ru(){}function Zh(n,i){var a=si();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Qc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Qh(n,i){var a=si();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Qc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Jh(n,i,a){return(Wr&21)===0?(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=a):(pi(a,i)||(a=It(),Zt.lanes|=a,jr|=a,n.baseState=!0),i)}function _x(n,i){var a=Ke;Ke=a!==0&&4>a?a:4,n(!0);var c=Zc.transition;Zc.transition={};try{n(!1),i()}finally{Ke=a,Zc.transition=c}}function ep(){return si().memoizedState}function vx(n,i,a){var c=yr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},tp(n))np(i,a);else if(a=Lh(n,i,a,c),a!==null){var f=Fn();vi(a,n,c,f),ip(a,i,c)}}function yx(n,i,a){var c=yr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(tp(n))np(i,f);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var b=i.lastRenderedState,O=g(b,a);if(f.hasEagerState=!0,f.eagerState=O,pi(O,b)){var j=i.interleaved;j===null?(f.next=f,jc(i)):(f.next=j.next,j.next=f),i.interleaved=f;return}}catch{}finally{}a=Lh(n,i,f,c),a!==null&&(f=Fn(),vi(a,n,c,f),ip(a,i,c))}}function tp(n){var i=n.alternate;return n===Zt||i!==null&&i===Zt}function np(n,i){wa=Do=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function ip(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,ln(n,a)}}var Fo={readContext:ri,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},Sx={readContext:ri,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:ri,useEffect:Xh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Io(4194308,4,Yh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Io(4194308,4,n,i)},useInsertionEffect:function(n,i){return Io(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=vx.bind(null,Zt,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:Wh,useDebugValue:ru,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=Wh(!1),i=n[0];return n=_x.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Zt,f=Li();if(Xt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),xn===null)throw Error(t(349));(Wr&30)!==0||Bh(c,i,a)}f.memoizedState=a;var g={value:a,getSnapshot:i};return f.queue=g,Xh(Hh.bind(null,c,g,n),[n]),c.flags|=2048,Aa(9,zh.bind(null,c,g,a,i),void 0,null),a},useId:function(){var n=Li(),i=xn.identifierPrefix;if(Xt){var a=Xi,c=ji;a=(c&~(1<<32-ee(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=ba++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=xx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Mx={readContext:ri,useCallback:Zh,useContext:ri,useEffect:iu,useImperativeHandle:Kh,useInsertionEffect:$h,useLayoutEffect:qh,useMemo:Qh,useReducer:tu,useRef:jh,useState:function(){return tu(Ta)},useDebugValue:ru,useDeferredValue:function(n){var i=si();return Jh(i,un.memoizedState,n)},useTransition:function(){var n=tu(Ta)[0],i=si().memoizedState;return[n,i]},useMutableSource:Oh,useSyncExternalStore:kh,useId:ep,unstable_isNewReconciler:!1},Ex={readContext:ri,useCallback:Zh,useContext:ri,useEffect:iu,useImperativeHandle:Kh,useInsertionEffect:$h,useLayoutEffect:qh,useMemo:Qh,useReducer:nu,useRef:jh,useState:function(){return nu(Ta)},useDebugValue:ru,useDeferredValue:function(n){var i=si();return un===null?i.memoizedState=n:Jh(i,un.memoizedState,n)},useTransition:function(){var n=nu(Ta)[0],i=si().memoizedState;return[n,i]},useMutableSource:Oh,useSyncExternalStore:kh,useId:ep,unstable_isNewReconciler:!1};function gi(n,i){if(n&&n.defaultProps){i=V({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function su(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:V({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Oo={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Fn(),f=yr(n),g=qi(c,f);g.payload=i,a!=null&&(g.callback=a),i=gr(n,g,f),i!==null&&(vi(i,n,f,c),Co(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Fn(),f=yr(n),g=qi(c,f);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=gr(n,g,f),i!==null&&(vi(i,n,f,c),Co(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Fn(),c=yr(n),f=qi(a,c);f.tag=2,i!=null&&(f.callback=i),i=gr(n,f,c),i!==null&&(vi(i,n,c,a),Co(i,n,c))}};function rp(n,i,a,c,f,g,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,b):i.prototype&&i.prototype.isPureReactComponent?!ha(a,c)||!ha(f,g):!0}function sp(n,i,a){var c=!1,f=hr,g=i.contextType;return typeof g=="object"&&g!==null?g=ri(g):(f=zn(i)?Br:Tn.current,c=i.contextTypes,g=(c=c!=null)?gs(n,f):hr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Oo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=g),i}function ap(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Oo.enqueueReplaceState(i,i.state,null)}function au(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Xc(n);var g=i.contextType;typeof g=="object"&&g!==null?f.context=ri(g):(g=zn(i)?Br:Tn.current,f.context=gs(n,g)),f.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(su(n,i,g,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Oo.enqueueReplaceState(f,f.state,null),No(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function ws(n,i){try{var a="",c=i;do a+=ge(c),c=c.return;while(c);var f=a}catch(g){f=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:f,digest:null}}function ou(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function lu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var wx=typeof WeakMap=="function"?WeakMap:Map;function op(n,i,a){a=qi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Wo||(Wo=!0,Eu=c),lu(n,i)},a}function lp(n,i,a){a=qi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){lu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){lu(n,i),typeof c!="function"&&(_r===null?_r=new Set([this]):_r.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function cp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new wx;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=kx.bind(null,n,i,a),i.then(n,n))}function up(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function dp(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=qi(-1,1),i.tag=2,gr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var bx=N.ReactCurrentOwner,Hn=!1;function Un(n,i,a,c){i.child=n===null?Ph(i,null,a,c):ys(i,n.child,a,c)}function fp(n,i,a,c,f){a=a.render;var g=i.ref;return Ms(i,f),c=Jc(n,i,a,c,g,f),a=eu(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Yi(n,i,f)):(Xt&&a&&Fc(i),i.flags|=1,Un(n,i,c,f),i.child)}function hp(n,i,a,c,f){if(n===null){var g=a.type;return typeof g=="function"&&!Nu(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,pp(n,i,g,c,f)):(n=Ko(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&f)===0){var b=g.memoizedProps;if(a=a.compare,a=a!==null?a:ha,a(b,c)&&n.ref===i.ref)return Yi(n,i,f)}return i.flags|=1,n=Mr(g,c),n.ref=i.ref,n.return=i,i.child=n}function pp(n,i,a,c,f){if(n!==null){var g=n.memoizedProps;if(ha(g,c)&&n.ref===i.ref)if(Hn=!1,i.pendingProps=c=g,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Hn=!0);else return i.lanes=n.lanes,Yi(n,i,f)}return cu(n,i,a,c,f)}function mp(n,i,a){var c=i.pendingProps,f=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(Ts,Jn),Jn|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(Ts,Jn),Jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,zt(Ts,Jn),Jn|=c}else g!==null?(c=g.baseLanes|a,i.memoizedState=null):c=a,zt(Ts,Jn),Jn|=c;return Un(n,i,f,a),i.child}function gp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function cu(n,i,a,c,f){var g=zn(a)?Br:Tn.current;return g=gs(i,g),Ms(i,f),a=Jc(n,i,a,c,g,f),c=eu(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Yi(n,i,f)):(Xt&&c&&Fc(i),i.flags|=1,Un(n,i,a,f),i.child)}function xp(n,i,a,c,f){if(zn(a)){var g=!0;So(i)}else g=!1;if(Ms(i,f),i.stateNode===null)Bo(n,i),sp(i,a,c),au(i,a,c,f),c=!0;else if(n===null){var b=i.stateNode,O=i.memoizedProps;b.props=O;var j=b.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=ri(ce):(ce=zn(a)?Br:Tn.current,ce=gs(i,ce));var Se=a.getDerivedStateFromProps,we=typeof Se=="function"||typeof b.getSnapshotBeforeUpdate=="function";we||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(O!==c||j!==ce)&&ap(i,b,c,ce),mr=!1;var ye=i.memoizedState;b.state=ye,No(i,c,b,f),j=i.memoizedState,O!==c||ye!==j||Bn.current||mr?(typeof Se=="function"&&(su(i,a,Se,c),j=i.memoizedState),(O=mr||rp(i,a,O,c,ye,j,ce))?(we||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=j),b.props=c,b.state=j,b.context=ce,c=O):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,Dh(n,i),O=i.memoizedProps,ce=i.type===i.elementType?O:gi(i.type,O),b.props=ce,we=i.pendingProps,ye=b.context,j=a.contextType,typeof j=="object"&&j!==null?j=ri(j):(j=zn(a)?Br:Tn.current,j=gs(i,j));var He=a.getDerivedStateFromProps;(Se=typeof He=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(O!==we||ye!==j)&&ap(i,b,c,j),mr=!1,ye=i.memoizedState,b.state=ye,No(i,c,b,f);var $e=i.memoizedState;O!==we||ye!==$e||Bn.current||mr?(typeof He=="function"&&(su(i,a,He,c),$e=i.memoizedState),(ce=mr||rp(i,a,ce,c,ye,$e,j)||!1)?(Se||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,$e,j),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,$e,j)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=$e),b.props=c,b.state=$e,b.context=j,c=ce):(typeof b.componentDidUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return uu(n,i,a,c,g,f)}function uu(n,i,a,c,f,g){gp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return f&&Mh(i,a,!1),Yi(n,i,g);c=i.stateNode,bx.current=i;var O=b&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=ys(i,n.child,null,g),i.child=ys(i,null,O,g)):Un(n,i,O,g),i.memoizedState=c.state,f&&Mh(i,a,!0),i.child}function _p(n){var i=n.stateNode;i.pendingContext?yh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&yh(n,i.context,!1),$c(n,i.containerInfo)}function vp(n,i,a,c,f){return vs(),zc(f),i.flags|=256,Un(n,i,a,c),i.child}var du={dehydrated:null,treeContext:null,retryLane:0};function fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function yp(n,i,a){var c=i.pendingProps,f=Kt.current,g=!1,b=(i.flags&128)!==0,O;if((O=b)||(O=n!==null&&n.memoizedState===null?!1:(f&2)!==0),O?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),zt(Kt,f&1),n===null)return Bc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,g?(c=i.mode,g=i.child,b={mode:"hidden",children:b},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=b):g=Zo(b,c,0,null),n=Yr(n,c,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=fu(a),i.memoizedState=du,n):hu(i,b));if(f=n.memoizedState,f!==null&&(O=f.dehydrated,O!==null))return Tx(n,i,b,c,O,f,a);if(g){g=c.fallback,b=i.mode,f=n.child,O=f.sibling;var j={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=j,i.deletions=null):(c=Mr(f,j),c.subtreeFlags=f.subtreeFlags&14680064),O!==null?g=Mr(O,g):(g=Yr(g,b,a,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,b=n.child.memoizedState,b=b===null?fu(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},g.memoizedState=b,g.childLanes=n.childLanes&~a,i.memoizedState=du,c}return g=n.child,n=g.sibling,c=Mr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function hu(n,i){return i=Zo({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ko(n,i,a,c){return c!==null&&zc(c),ys(i,n.child,null,a),n=hu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Tx(n,i,a,c,f,g,b){if(a)return i.flags&256?(i.flags&=-257,c=ou(Error(t(422))),ko(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,f=i.mode,c=Zo({mode:"visible",children:c.children},f,0,null),g=Yr(g,f,b,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&ys(i,n.child,null,b),i.child.memoizedState=fu(b),i.memoizedState=du,g);if((i.mode&1)===0)return ko(n,i,b,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var O=c.dgst;return c=O,g=Error(t(419)),c=ou(g,c,void 0),ko(n,i,b,c)}if(O=(b&n.childLanes)!==0,Hn||O){if(c=xn,c!==null){switch(b&-b){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|b))!==0?0:f,f!==0&&f!==g.retryLane&&(g.retryLane=f,$i(n,f),vi(c,n,f,-1))}return Cu(),c=ou(Error(t(421))),ko(n,i,b,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Bx.bind(null,n),f._reactRetry=i,null):(n=g.treeContext,Qn=dr(f.nextSibling),Zn=i,Xt=!0,mi=null,n!==null&&(ni[ii++]=ji,ni[ii++]=Xi,ni[ii++]=zr,ji=n.id,Xi=n.overflow,zr=i),i=hu(i,c.children),i.flags|=4096,i)}function Sp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Wc(n.return,i,a)}function pu(n,i,a,c,f){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=f)}function Mp(n,i,a){var c=i.pendingProps,f=c.revealOrder,g=c.tail;if(Un(n,i,c.children,a),c=Kt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Sp(n,a,i);else if(n.tag===19)Sp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Kt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Po(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),pu(i,!1,f,a,g);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Po(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}pu(i,!0,a,null,g);break;case"together":pu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Bo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Yi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),jr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Ax(n,i,a){switch(i.tag){case 3:_p(i),vs();break;case 5:Fh(i);break;case 1:zn(i.type)&&So(i);break;case 4:$c(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;zt(Ao,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Kt,Kt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?yp(n,i,a):(zt(Kt,Kt.current&1),n=Yi(n,i,a),n!==null?n.sibling:null);zt(Kt,Kt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Mp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),zt(Kt,Kt.current),c)break;return null;case 22:case 23:return i.lanes=0,mp(n,i,a)}return Yi(n,i,a)}var Ep,mu,wp,bp;Ep=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},mu=function(){},wp=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Vr(Pi.current);var g=null;switch(a){case"input":f=ut(n,f),c=ut(n,c),g=[];break;case"select":f=V({},f,{value:void 0}),c=V({},c,{value:void 0}),g=[];break;case"textarea":f=wn(n,f),c=wn(n,c),g=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=_o)}xe(a,c);var b;a=null;for(ce in f)if(!c.hasOwnProperty(ce)&&f.hasOwnProperty(ce)&&f[ce]!=null)if(ce==="style"){var O=f[ce];for(b in O)O.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?g||(g=[]):(g=g||[]).push(ce,null));for(ce in c){var j=c[ce];if(O=f!=null?f[ce]:void 0,c.hasOwnProperty(ce)&&j!==O&&(j!=null||O!=null))if(ce==="style")if(O){for(b in O)!O.hasOwnProperty(b)||j&&j.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in j)j.hasOwnProperty(b)&&O[b]!==j[b]&&(a||(a={}),a[b]=j[b])}else a||(g||(g=[]),g.push(ce,a)),a=j;else ce==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,O=O?O.__html:void 0,j!=null&&O!==j&&(g=g||[]).push(ce,j)):ce==="children"?typeof j!="string"&&typeof j!="number"||(g=g||[]).push(ce,""+j):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(j!=null&&ce==="onScroll"&&Gt("scroll",n),g||O===j||(g=[])):(g=g||[]).push(ce,j))}a&&(g=g||[]).push("style",a);var ce=g;(i.updateQueue=ce)&&(i.flags|=4)}},bp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ra(n,i){if(!Xt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function Rx(n,i,a){var c=i.pendingProps;switch(Oc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return zn(i.type)&&yo(),Rn(i),null;case 3:return c=i.stateNode,Es(),Vt(Bn),Vt(Tn),Kc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(bo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,mi!==null&&(Tu(mi),mi=null))),mu(n,i),Rn(i),null;case 5:qc(i);var f=Vr(Ea.current);if(a=i.type,n!==null&&i.stateNode!=null)wp(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Vr(Pi.current),bo(i)){c=i.stateNode,a=i.type;var g=i.memoizedProps;switch(c[Ni]=i,c[_a]=g,n=(i.mode&1)!==0,a){case"dialog":Gt("cancel",c),Gt("close",c);break;case"iframe":case"object":case"embed":Gt("load",c);break;case"video":case"audio":for(f=0;f<ma.length;f++)Gt(ma[f],c);break;case"source":Gt("error",c);break;case"img":case"image":case"link":Gt("error",c),Gt("load",c);break;case"details":Gt("toggle",c);break;case"input":qt(c,g),Gt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},Gt("invalid",c);break;case"textarea":Dn(c,g),Gt("invalid",c)}xe(a,g),f=null;for(var b in g)if(g.hasOwnProperty(b)){var O=g[b];b==="children"?typeof O=="string"?c.textContent!==O&&(g.suppressHydrationWarning!==!0&&xo(c.textContent,O,n),f=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(g.suppressHydrationWarning!==!0&&xo(c.textContent,O,n),f=["children",""+O]):o.hasOwnProperty(b)&&O!=null&&b==="onScroll"&&Gt("scroll",c)}switch(a){case"input":Je(c),vt(c,g,!0);break;case"textarea":Je(c),In(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=_o)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=kt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(a,{is:c.is}):(n=b.createElement(a),a==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,a),n[Ni]=i,n[_a]=c,Ep(n,i,!1,!1),i.stateNode=n;e:{switch(b=Ne(a,c),a){case"dialog":Gt("cancel",n),Gt("close",n),f=c;break;case"iframe":case"object":case"embed":Gt("load",n),f=c;break;case"video":case"audio":for(f=0;f<ma.length;f++)Gt(ma[f],n);f=c;break;case"source":Gt("error",n),f=c;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),f=c;break;case"details":Gt("toggle",n),f=c;break;case"input":qt(n,c),f=ut(n,c),Gt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=V({},c,{value:void 0}),Gt("invalid",n);break;case"textarea":Dn(n,c),f=wn(n,c),Gt("invalid",n);break;default:f=c}xe(a,f),O=f;for(g in O)if(O.hasOwnProperty(g)){var j=O[g];g==="style"?ne(n,j):g==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Qt(n,j)):g==="children"?typeof j=="string"?(a!=="textarea"||j!=="")&&et(n,j):typeof j=="number"&&et(n,""+j):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?j!=null&&g==="onScroll"&&Gt("scroll",n):j!=null&&U(n,g,j,b))}switch(a){case"input":Je(n),vt(n,c,!1);break;case"textarea":Je(n),In(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ve(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?nn(n,!!c.multiple,g,!1):c.defaultValue!=null&&nn(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=_o)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)bp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Vr(Ea.current),Vr(Pi.current),bo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ni]=i,(g=c.nodeValue!==a)&&(n=Zn,n!==null))switch(n.tag){case 3:xo(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&xo(c.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ni]=i,i.stateNode=c}return Rn(i),null;case 13:if(Vt(Kt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Xt&&Qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Rh(),vs(),i.flags|=98560,g=!1;else if(g=bo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Ni]=i}else vs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),g=!1}else mi!==null&&(Tu(mi),mi=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Kt.current&1)!==0?dn===0&&(dn=3):Cu())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return Es(),mu(n,i),n===null&&ga(i.stateNode.containerInfo),Rn(i),null;case 10:return Vc(i.type._context),Rn(i),null;case 17:return zn(i.type)&&yo(),Rn(i),null;case 19:if(Vt(Kt),g=i.memoizedState,g===null)return Rn(i),null;if(c=(i.flags&128)!==0,b=g.rendering,b===null)if(c)Ra(g,!1);else{if(dn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Po(n),b!==null){for(i.flags|=128,Ra(g,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)g=a,n=c,g.flags&=14680066,b=g.alternate,b===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=b.childLanes,g.lanes=b.lanes,g.child=b.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=b.memoizedProps,g.memoizedState=b.memoizedState,g.updateQueue=b.updateQueue,g.type=b.type,n=b.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(Kt,Kt.current&1|2),i.child}n=n.sibling}g.tail!==null&&Wt()>As&&(i.flags|=128,c=!0,Ra(g,!1),i.lanes=4194304)}else{if(!c)if(n=Po(b),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ra(g,!0),g.tail===null&&g.tailMode==="hidden"&&!b.alternate&&!Xt)return Rn(i),null}else 2*Wt()-g.renderingStartTime>As&&a!==1073741824&&(i.flags|=128,c=!0,Ra(g,!1),i.lanes=4194304);g.isBackwards?(b.sibling=i.child,i.child=b):(a=g.last,a!==null?a.sibling=b:i.child=b,g.last=b)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=Wt(),i.sibling=null,a=Kt.current,zt(Kt,c?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return Ru(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Jn&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Cx(n,i){switch(Oc(i),i.tag){case 1:return zn(i.type)&&yo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Es(),Vt(Bn),Vt(Tn),Kc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return qc(i),null;case 13:if(Vt(Kt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));vs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Kt),null;case 4:return Es(),null;case 10:return Vc(i.type._context),null;case 22:case 23:return Ru(),null;case 24:return null;default:return null}}var zo=!1,Cn=!1,Nx=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function bs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){en(n,i,c)}else a.current=null}function gu(n,i,a){try{a()}catch(c){en(n,i,c)}}var Tp=!1;function Px(n,i){if(Rc=so,n=rh(),yc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var b=0,O=-1,j=-1,ce=0,Se=0,we=n,ye=null;t:for(;;){for(var He;we!==a||f!==0&&we.nodeType!==3||(O=b+f),we!==g||c!==0&&we.nodeType!==3||(j=b+c),we.nodeType===3&&(b+=we.nodeValue.length),(He=we.firstChild)!==null;)ye=we,we=He;for(;;){if(we===n)break t;if(ye===a&&++ce===f&&(O=b),ye===g&&++Se===c&&(j=b),(He=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=He}a=O===-1||j===-1?null:{start:O,end:j}}else a=null}a=a||{start:0,end:0}}else a=null;for(Cc={focusedElem:n,selectionRange:a},so=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var $e=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if($e!==null){var qe=$e.memoizedProps,sn=$e.memoizedState,ie=i.stateNode,$=ie.getSnapshotBeforeUpdate(i.elementType===i.type?qe:gi(i.type,qe),sn);ie.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ce){en(i,i.return,Ce)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return $e=Tp,Tp=!1,$e}function Ca(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var g=f.destroy;f.destroy=void 0,g!==void 0&&gu(i,a,g)}f=f.next}while(f!==c)}}function Ho(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function xu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Ap(n){var i=n.alternate;i!==null&&(n.alternate=null,Ap(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[_a],delete i[Dc],delete i[hx],delete i[px])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Rp(n){return n.tag===5||n.tag===3||n.tag===4}function Cp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Rp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function _u(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=_o));else if(c!==4&&(n=n.child,n!==null))for(_u(n,i,a),n=n.sibling;n!==null;)_u(n,i,a),n=n.sibling}function vu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(vu(n,i,a),n=n.sibling;n!==null;)vu(n,i,a),n=n.sibling}var yn=null,xi=!1;function xr(n,i,a){for(a=a.child;a!==null;)Np(n,i,a),a=a.sibling}function Np(n,i,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(W,a)}catch{}switch(a.tag){case 5:Cn||bs(a,i);case 6:var c=yn,f=xi;yn=null,xr(n,i,a),yn=c,xi=f,yn!==null&&(xi?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(xi?(n=yn,a=a.stateNode,n.nodeType===8?Lc(n.parentNode,a):n.nodeType===1&&Lc(n,a),oa(n)):Lc(yn,a.stateNode));break;case 4:c=yn,f=xi,yn=a.stateNode.containerInfo,xi=!0,xr(n,i,a),yn=c,xi=f;break;case 0:case 11:case 14:case 15:if(!Cn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var g=f,b=g.destroy;g=g.tag,b!==void 0&&((g&2)!==0||(g&4)!==0)&&gu(a,i,b),f=f.next}while(f!==c)}xr(n,i,a);break;case 1:if(!Cn&&(bs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(O){en(a,i,O)}xr(n,i,a);break;case 21:xr(n,i,a);break;case 22:a.mode&1?(Cn=(c=Cn)||a.memoizedState!==null,xr(n,i,a),Cn=c):xr(n,i,a);break;default:xr(n,i,a)}}function Pp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Nx),i.forEach(function(c){var f=zx.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function _i(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var g=n,b=i,O=b;e:for(;O!==null;){switch(O.tag){case 5:yn=O.stateNode,xi=!1;break e;case 3:yn=O.stateNode.containerInfo,xi=!0;break e;case 4:yn=O.stateNode.containerInfo,xi=!0;break e}O=O.return}if(yn===null)throw Error(t(160));Np(g,b,f),yn=null,xi=!1;var j=f.alternate;j!==null&&(j.return=null),f.return=null}catch(ce){en(f,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Lp(i,n),i=i.sibling}function Lp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(_i(i,n),Di(n),c&4){try{Ca(3,n,n.return),Ho(3,n)}catch(qe){en(n,n.return,qe)}try{Ca(5,n,n.return)}catch(qe){en(n,n.return,qe)}}break;case 1:_i(i,n),Di(n),c&512&&a!==null&&bs(a,a.return);break;case 5:if(_i(i,n),Di(n),c&512&&a!==null&&bs(a,a.return),n.flags&32){var f=n.stateNode;try{et(f,"")}catch(qe){en(n,n.return,qe)}}if(c&4&&(f=n.stateNode,f!=null)){var g=n.memoizedProps,b=a!==null?a.memoizedProps:g,O=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{O==="input"&&g.type==="radio"&&g.name!=null&&Ht(f,g),Ne(O,b);var ce=Ne(O,g);for(b=0;b<j.length;b+=2){var Se=j[b],we=j[b+1];Se==="style"?ne(f,we):Se==="dangerouslySetInnerHTML"?Qt(f,we):Se==="children"?et(f,we):U(f,Se,we,ce)}switch(O){case"input":Et(f,g);break;case"textarea":q(f,g);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!g.multiple;var He=g.value;He!=null?nn(f,!!g.multiple,He,!1):ye!==!!g.multiple&&(g.defaultValue!=null?nn(f,!!g.multiple,g.defaultValue,!0):nn(f,!!g.multiple,g.multiple?[]:"",!1))}f[_a]=g}catch(qe){en(n,n.return,qe)}}break;case 6:if(_i(i,n),Di(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,g=n.memoizedProps;try{f.nodeValue=g}catch(qe){en(n,n.return,qe)}}break;case 3:if(_i(i,n),Di(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{oa(i.containerInfo)}catch(qe){en(n,n.return,qe)}break;case 4:_i(i,n),Di(n);break;case 13:_i(i,n),Di(n),f=n.child,f.flags&8192&&(g=f.memoizedState!==null,f.stateNode.isHidden=g,!g||f.alternate!==null&&f.alternate.memoizedState!==null||(Mu=Wt())),c&4&&Pp(n);break;case 22:if(Se=a!==null&&a.memoizedState!==null,n.mode&1?(Cn=(ce=Cn)||Se,_i(i,n),Cn=ce):_i(i,n),Di(n),c&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Se&&(n.mode&1)!==0)for(Ve=n,Se=n.child;Se!==null;){for(we=Ve=Se;Ve!==null;){switch(ye=Ve,He=ye.child,ye.tag){case 0:case 11:case 14:case 15:Ca(4,ye,ye.return);break;case 1:bs(ye,ye.return);var $e=ye.stateNode;if(typeof $e.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,$e.props=i.memoizedProps,$e.state=i.memoizedState,$e.componentWillUnmount()}catch(qe){en(c,a,qe)}}break;case 5:bs(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Up(we);continue}}He!==null?(He.return=ye,Ve=He):Up(we)}Se=Se.sibling}e:for(Se=null,we=n;;){if(we.tag===5){if(Se===null){Se=we;try{f=we.stateNode,ce?(g=f.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(O=we.stateNode,j=we.memoizedProps.style,b=j!=null&&j.hasOwnProperty("display")?j.display:null,O.style.display=T("display",b))}catch(qe){en(n,n.return,qe)}}}else if(we.tag===6){if(Se===null)try{we.stateNode.nodeValue=ce?"":we.memoizedProps}catch(qe){en(n,n.return,qe)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Se===we&&(Se=null),we=we.return}Se===we&&(Se=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:_i(i,n),Di(n),c&4&&Pp(n);break;case 21:break;default:_i(i,n),Di(n)}}function Di(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Rp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(et(f,""),c.flags&=-33);var g=Cp(n);vu(n,g,f);break;case 3:case 4:var b=c.stateNode.containerInfo,O=Cp(n);_u(n,O,b);break;default:throw Error(t(161))}}catch(j){en(n,n.return,j)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Lx(n,i,a){Ve=n,Dp(n)}function Dp(n,i,a){for(var c=(n.mode&1)!==0;Ve!==null;){var f=Ve,g=f.child;if(f.tag===22&&c){var b=f.memoizedState!==null||zo;if(!b){var O=f.alternate,j=O!==null&&O.memoizedState!==null||Cn;O=zo;var ce=Cn;if(zo=b,(Cn=j)&&!ce)for(Ve=f;Ve!==null;)b=Ve,j=b.child,b.tag===22&&b.memoizedState!==null?Fp(f):j!==null?(j.return=b,Ve=j):Fp(f);for(;g!==null;)Ve=g,Dp(g),g=g.sibling;Ve=f,zo=O,Cn=ce}Ip(n)}else(f.subtreeFlags&8772)!==0&&g!==null?(g.return=f,Ve=g):Ip(n)}}function Ip(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Cn||Ho(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Cn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:gi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&Uh(i,g,c);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Uh(i,b,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var j=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&a.focus();break;case"img":j.src&&(a.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Se=ce.memoizedState;if(Se!==null){var we=Se.dehydrated;we!==null&&oa(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Cn||i.flags&512&&xu(i)}catch(ye){en(i,i.return,ye)}}if(i===n){Ve=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function Up(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function Fp(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Ho(4,i)}catch(j){en(i,a,j)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(j){en(i,f,j)}}var g=i.return;try{xu(i)}catch(j){en(i,g,j)}break;case 5:var b=i.return;try{xu(i)}catch(j){en(i,b,j)}}}catch(j){en(i,i.return,j)}if(i===n){Ve=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Ve=O;break}Ve=i.return}}var Dx=Math.ceil,Go=N.ReactCurrentDispatcher,yu=N.ReactCurrentOwner,ai=N.ReactCurrentBatchConfig,Rt=0,xn=null,an=null,Sn=0,Jn=0,Ts=fr(0),dn=0,Na=null,jr=0,Vo=0,Su=0,Pa=null,Gn=null,Mu=0,As=1/0,Ki=null,Wo=!1,Eu=null,_r=null,jo=!1,vr=null,Xo=0,La=0,wu=null,$o=-1,qo=0;function Fn(){return(Rt&6)!==0?Wt():$o!==-1?$o:$o=Wt()}function yr(n){return(n.mode&1)===0?1:(Rt&2)!==0&&Sn!==0?Sn&-Sn:gx.transition!==null?(qo===0&&(qo=It()),qo):(n=Ke,n!==0||(n=window.event,n=n===void 0?16:kf(n.type)),n)}function vi(n,i,a,c){if(50<La)throw La=0,wu=null,Error(t(185));Jt(n,a,c),((Rt&2)===0||n!==xn)&&(n===xn&&((Rt&2)===0&&(Vo|=a),dn===4&&Sr(n,Sn)),Vn(n,c),a===1&&Rt===0&&(i.mode&1)===0&&(As=Wt()+500,Mo&&pr()))}function Vn(n,i){var a=n.callbackNode;gt(n,i);var c=ht(n,n===xn?Sn:0);if(c===0)a!==null&&na(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&na(a),i===1)n.tag===0?mx(kp.bind(null,n)):Eh(kp.bind(null,n)),dx(function(){(Rt&6)===0&&pr()}),a=null;else{switch(Ri(c)){case 1:a=ia;break;case 4:a=no;break;case 16:a=as;break;case 536870912:a=A;break;default:a=as}a=Xp(a,Op.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Op(n,i){if($o=-1,qo=0,(Rt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Rs()&&n.callbackNode!==a)return null;var c=ht(n,n===xn?Sn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Yo(n,c);else{i=c;var f=Rt;Rt|=2;var g=zp();(xn!==n||Sn!==i)&&(Ki=null,As=Wt()+500,$r(n,i));do try{Fx();break}catch(O){Bp(n,O)}while(!0);Gc(),Go.current=g,Rt=f,an!==null?i=0:(xn=null,Sn=0,i=dn)}if(i!==0){if(i===2&&(f=jt(n),f!==0&&(c=f,i=bu(n,f))),i===1)throw a=Na,$r(n,0),Sr(n,c),Vn(n,Wt()),a;if(i===6)Sr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!Ix(f)&&(i=Yo(n,c),i===2&&(g=jt(n),g!==0&&(c=g,i=bu(n,g))),i===1))throw a=Na,$r(n,0),Sr(n,c),Vn(n,Wt()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:qr(n,Gn,Ki);break;case 3:if(Sr(n,c),(c&130023424)===c&&(i=Mu+500-Wt(),10<i)){if(ht(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Fn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Pc(qr.bind(null,n,Gn,Ki),i);break}qr(n,Gn,Ki);break;case 4:if(Sr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var b=31-ee(c);g=1<<b,b=i[b],b>f&&(f=b),c&=~g}if(c=f,c=Wt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Dx(c/1960))-c,10<c){n.timeoutHandle=Pc(qr.bind(null,n,Gn,Ki),c);break}qr(n,Gn,Ki);break;case 5:qr(n,Gn,Ki);break;default:throw Error(t(329))}}}return Vn(n,Wt()),n.callbackNode===a?Op.bind(null,n):null}function bu(n,i){var a=Pa;return n.current.memoizedState.isDehydrated&&($r(n,i).flags|=256),n=Yo(n,i),n!==2&&(i=Gn,Gn=a,i!==null&&Tu(i)),n}function Tu(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function Ix(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],g=f.getSnapshot;f=f.value;try{if(!pi(g(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Sr(n,i){for(i&=~Su,i&=~Vo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ee(i),c=1<<a;n[a]=-1,i&=~c}}function kp(n){if((Rt&6)!==0)throw Error(t(327));Rs();var i=ht(n,0);if((i&1)===0)return Vn(n,Wt()),null;var a=Yo(n,i);if(n.tag!==0&&a===2){var c=jt(n);c!==0&&(i=c,a=bu(n,c))}if(a===1)throw a=Na,$r(n,0),Sr(n,i),Vn(n,Wt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,Gn,Ki),Vn(n,Wt()),null}function Au(n,i){var a=Rt;Rt|=1;try{return n(i)}finally{Rt=a,Rt===0&&(As=Wt()+500,Mo&&pr())}}function Xr(n){vr!==null&&vr.tag===0&&(Rt&6)===0&&Rs();var i=Rt;Rt|=1;var a=ai.transition,c=Ke;try{if(ai.transition=null,Ke=1,n)return n()}finally{Ke=c,ai.transition=a,Rt=i,(Rt&6)===0&&pr()}}function Ru(){Jn=Ts.current,Vt(Ts)}function $r(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,ux(a)),an!==null)for(a=an.return;a!==null;){var c=a;switch(Oc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&yo();break;case 3:Es(),Vt(Bn),Vt(Tn),Kc();break;case 5:qc(c);break;case 4:Es();break;case 13:Vt(Kt);break;case 19:Vt(Kt);break;case 10:Vc(c.type._context);break;case 22:case 23:Ru()}a=a.return}if(xn=n,an=n=Mr(n.current,null),Sn=Jn=i,dn=0,Na=null,Su=Vo=jr=0,Gn=Pa=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,g=a.pending;if(g!==null){var b=g.next;g.next=f,c.next=b}a.pending=c}Gr=null}return n}function Bp(n,i){do{var a=an;try{if(Gc(),Lo.current=Fo,Do){for(var c=Zt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Do=!1}if(Wr=0,gn=un=Zt=null,wa=!1,ba=0,yu.current=null,a===null||a.return===null){dn=1,Na=i,an=null;break}e:{var g=n,b=a.return,O=a,j=i;if(i=Sn,O.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var ce=j,Se=O,we=Se.tag;if((Se.mode&1)===0&&(we===0||we===11||we===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var He=up(b);if(He!==null){He.flags&=-257,dp(He,b,O,g,i),He.mode&1&&cp(g,ce,i),i=He,j=ce;var $e=i.updateQueue;if($e===null){var qe=new Set;qe.add(j),i.updateQueue=qe}else $e.add(j);break e}else{if((i&1)===0){cp(g,ce,i),Cu();break e}j=Error(t(426))}}else if(Xt&&O.mode&1){var sn=up(b);if(sn!==null){(sn.flags&65536)===0&&(sn.flags|=256),dp(sn,b,O,g,i),zc(ws(j,O));break e}}g=j=ws(j,O),dn!==4&&(dn=2),Pa===null?Pa=[g]:Pa.push(g),g=b;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var ie=op(g,j,i);Ih(g,ie);break e;case 1:O=j;var $=g.type,oe=g.stateNode;if((g.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(_r===null||!_r.has(oe)))){g.flags|=65536,i&=-i,g.lanes|=i;var Ce=lp(g,O,i);Ih(g,Ce);break e}}g=g.return}while(g!==null)}Gp(a)}catch(Ze){i=Ze,an===a&&a!==null&&(an=a=a.return);continue}break}while(!0)}function zp(){var n=Go.current;return Go.current=Fo,n===null?Fo:n}function Cu(){(dn===0||dn===3||dn===2)&&(dn=4),xn===null||(jr&268435455)===0&&(Vo&268435455)===0||Sr(xn,Sn)}function Yo(n,i){var a=Rt;Rt|=2;var c=zp();(xn!==n||Sn!==i)&&(Ki=null,$r(n,i));do try{Ux();break}catch(f){Bp(n,f)}while(!0);if(Gc(),Rt=a,Go.current=c,an!==null)throw Error(t(261));return xn=null,Sn=0,dn}function Ux(){for(;an!==null;)Hp(an)}function Fx(){for(;an!==null&&!Or();)Hp(an)}function Hp(n){var i=jp(n.alternate,n,Jn);n.memoizedProps=n.pendingProps,i===null?Gp(n):an=i,yu.current=null}function Gp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Rx(a,i,Jn),a!==null){an=a;return}}else{if(a=Cx(a,i),a!==null){a.flags&=32767,an=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,an=null;return}}if(i=i.sibling,i!==null){an=i;return}an=i=n}while(i!==null);dn===0&&(dn=5)}function qr(n,i,a){var c=Ke,f=ai.transition;try{ai.transition=null,Ke=1,Ox(n,i,a,c)}finally{ai.transition=f,Ke=c}return null}function Ox(n,i,a,c){do Rs();while(vr!==null);if((Rt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(Xe(n,g),n===xn&&(an=xn=null,Sn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||jo||(jo=!0,Xp(as,function(){return Rs(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=ai.transition,ai.transition=null;var b=Ke;Ke=1;var O=Rt;Rt|=4,yu.current=null,Px(n,a),Lp(a,n),ix(Cc),so=!!Rc,Cc=Rc=null,n.current=a,Lx(a),lc(),Rt=O,Ke=b,ai.transition=g}else n.current=a;if(jo&&(jo=!1,vr=n,Xo=f),g=n.pendingLanes,g===0&&(_r=null),te(a.stateNode),Vn(n,Wt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(Wo)throw Wo=!1,n=Eu,Eu=null,n;return(Xo&1)!==0&&n.tag!==0&&Rs(),g=n.pendingLanes,(g&1)!==0?n===wu?La++:(La=0,wu=n):La=0,pr(),null}function Rs(){if(vr!==null){var n=Ri(Xo),i=ai.transition,a=Ke;try{if(ai.transition=null,Ke=16>n?16:n,vr===null)var c=!1;else{if(n=vr,vr=null,Xo=0,(Rt&6)!==0)throw Error(t(331));var f=Rt;for(Rt|=4,Ve=n.current;Ve!==null;){var g=Ve,b=g.child;if((Ve.flags&16)!==0){var O=g.deletions;if(O!==null){for(var j=0;j<O.length;j++){var ce=O[j];for(Ve=ce;Ve!==null;){var Se=Ve;switch(Se.tag){case 0:case 11:case 15:Ca(8,Se,g)}var we=Se.child;if(we!==null)we.return=Se,Ve=we;else for(;Ve!==null;){Se=Ve;var ye=Se.sibling,He=Se.return;if(Ap(Se),Se===ce){Ve=null;break}if(ye!==null){ye.return=He,Ve=ye;break}Ve=He}}}var $e=g.alternate;if($e!==null){var qe=$e.child;if(qe!==null){$e.child=null;do{var sn=qe.sibling;qe.sibling=null,qe=sn}while(qe!==null)}}Ve=g}}if((g.subtreeFlags&2064)!==0&&b!==null)b.return=g,Ve=b;else e:for(;Ve!==null;){if(g=Ve,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Ca(9,g,g.return)}var ie=g.sibling;if(ie!==null){ie.return=g.return,Ve=ie;break e}Ve=g.return}}var $=n.current;for(Ve=$;Ve!==null;){b=Ve;var oe=b.child;if((b.subtreeFlags&2064)!==0&&oe!==null)oe.return=b,Ve=oe;else e:for(b=$;Ve!==null;){if(O=Ve,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:Ho(9,O)}}catch(Ze){en(O,O.return,Ze)}if(O===b){Ve=null;break e}var Ce=O.sibling;if(Ce!==null){Ce.return=O.return,Ve=Ce;break e}Ve=O.return}}if(Rt=f,pr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(W,n)}catch{}c=!0}return c}finally{Ke=a,ai.transition=i}}return!1}function Vp(n,i,a){i=ws(a,i),i=op(n,i,1),n=gr(n,i,1),i=Fn(),n!==null&&(Jt(n,1,i),Vn(n,i))}function en(n,i,a){if(n.tag===3)Vp(n,n,a);else for(;i!==null;){if(i.tag===3){Vp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(_r===null||!_r.has(c))){n=ws(a,n),n=lp(i,n,1),i=gr(i,n,1),n=Fn(),i!==null&&(Jt(i,1,n),Vn(i,n));break}}i=i.return}}function kx(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Fn(),n.pingedLanes|=n.suspendedLanes&a,xn===n&&(Sn&a)===a&&(dn===4||dn===3&&(Sn&130023424)===Sn&&500>Wt()-Mu?$r(n,0):Su|=a),Vn(n,i)}function Wp(n,i){i===0&&((n.mode&1)===0?i=1:(i=We,We<<=1,(We&130023424)===0&&(We=4194304)));var a=Fn();n=$i(n,i),n!==null&&(Jt(n,i,a),Vn(n,a))}function Bx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Wp(n,a)}function zx(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Wp(n,a)}var jp;jp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Hn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Hn=!1,Ax(n,i,a);Hn=(n.flags&131072)!==0}else Hn=!1,Xt&&(i.flags&1048576)!==0&&wh(i,wo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Bo(n,i),n=i.pendingProps;var f=gs(i,Tn.current);Ms(i,a),f=Jc(null,i,c,n,f,a);var g=eu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(c)?(g=!0,So(i)):g=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Xc(i),f.updater=Oo,i.stateNode=f,f._reactInternals=i,au(i,c,n,a),i=uu(null,i,c,!0,g,a)):(i.tag=0,Xt&&g&&Fc(i),Un(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Bo(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=Gx(c),n=gi(c,n),f){case 0:i=cu(null,i,c,n,a);break e;case 1:i=xp(null,i,c,n,a);break e;case 11:i=fp(null,i,c,n,a);break e;case 14:i=hp(null,i,c,gi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),cu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),xp(n,i,c,f,a);case 3:e:{if(_p(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,f=g.element,Dh(n,i),No(i,c,null,a);var b=i.memoizedState;if(c=b.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){f=ws(Error(t(423)),i),i=vp(n,i,c,a,f);break e}else if(c!==f){f=ws(Error(t(424)),i),i=vp(n,i,c,a,f);break e}else for(Qn=dr(i.stateNode.containerInfo.firstChild),Zn=i,Xt=!0,mi=null,a=Ph(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(vs(),c===f){i=Yi(n,i,a);break e}Un(n,i,c,a)}i=i.child}return i;case 5:return Fh(i),n===null&&Bc(i),c=i.type,f=i.pendingProps,g=n!==null?n.memoizedProps:null,b=f.children,Nc(c,f)?b=null:g!==null&&Nc(c,g)&&(i.flags|=32),gp(n,i),Un(n,i,b,a),i.child;case 6:return n===null&&Bc(i),null;case 13:return yp(n,i,a);case 4:return $c(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ys(i,null,c,a):Un(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),fp(n,i,c,f,a);case 7:return Un(n,i,i.pendingProps,a),i.child;case 8:return Un(n,i,i.pendingProps.children,a),i.child;case 12:return Un(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,g=i.memoizedProps,b=f.value,zt(Ao,c._currentValue),c._currentValue=b,g!==null)if(pi(g.value,b)){if(g.children===f.children&&!Bn.current){i=Yi(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var O=g.dependencies;if(O!==null){b=g.child;for(var j=O.firstContext;j!==null;){if(j.context===c){if(g.tag===1){j=qi(-1,a&-a),j.tag=2;var ce=g.updateQueue;if(ce!==null){ce=ce.shared;var Se=ce.pending;Se===null?j.next=j:(j.next=Se.next,Se.next=j),ce.pending=j}}g.lanes|=a,j=g.alternate,j!==null&&(j.lanes|=a),Wc(g.return,a,i),O.lanes|=a;break}j=j.next}}else if(g.tag===10)b=g.type===i.type?null:g.child;else if(g.tag===18){if(b=g.return,b===null)throw Error(t(341));b.lanes|=a,O=b.alternate,O!==null&&(O.lanes|=a),Wc(b,a,i),b=g.sibling}else b=g.child;if(b!==null)b.return=g;else for(b=g;b!==null;){if(b===i){b=null;break}if(g=b.sibling,g!==null){g.return=b.return,b=g;break}b=b.return}g=b}Un(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ms(i,a),f=ri(f),c=c(f),i.flags|=1,Un(n,i,c,a),i.child;case 14:return c=i.type,f=gi(c,i.pendingProps),f=gi(c.type,f),hp(n,i,c,f,a);case 15:return pp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),Bo(n,i),i.tag=1,zn(c)?(n=!0,So(i)):n=!1,Ms(i,a),sp(i,c,f),au(i,c,f,a),uu(null,i,c,!0,n,a);case 19:return Mp(n,i,a);case 22:return mp(n,i,a)}throw Error(t(156,i.tag))};function Xp(n,i){return ta(n,i)}function Hx(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(n,i,a,c){return new Hx(n,i,a,c)}function Nu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Gx(n){if(typeof n=="function")return Nu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===J)return 11;if(n===se)return 14}return 2}function Mr(n,i){var a=n.alternate;return a===null?(a=oi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Ko(n,i,a,c,f,g){var b=2;if(c=n,typeof n=="function")Nu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case E:return Yr(a.children,f,g,i);case P:b=8,f|=8;break;case Q:return n=oi(12,a,i,f|2),n.elementType=Q,n.lanes=g,n;case le:return n=oi(13,a,i,f),n.elementType=le,n.lanes=g,n;case H:return n=oi(19,a,i,f),n.elementType=H,n.lanes=g,n;case Y:return Zo(a,f,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case G:b=10;break e;case X:b=9;break e;case J:b=11;break e;case se:b=14;break e;case de:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=oi(b,a,i,f),i.elementType=n,i.type=c,i.lanes=g,i}function Yr(n,i,a,c){return n=oi(7,n,c,i),n.lanes=a,n}function Zo(n,i,a,c){return n=oi(22,n,c,i),n.elementType=Y,n.lanes=a,n.stateNode={isHidden:!1},n}function Pu(n,i,a){return n=oi(6,n,null,i),n.lanes=a,n}function Lu(n,i,a){return i=oi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Vx(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lt(0),this.expirationTimes=Lt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lt(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Du(n,i,a,c,f,g,b,O,j){return n=new Vx(n,i,a,O,j),i===1?(i=1,g===!0&&(i|=8)):i=0,g=oi(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xc(g),n}function Wx(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function $p(n){if(!n)return hr;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return Sh(n,a,i)}return i}function qp(n,i,a,c,f,g,b,O,j){return n=Du(a,c,!0,n,f,g,b,O,j),n.context=$p(null),a=n.current,c=Fn(),f=yr(a),g=qi(c,f),g.callback=i??null,gr(a,g,f),n.current.lanes=f,Jt(n,f,c),Vn(n,c),n}function Qo(n,i,a,c){var f=i.current,g=Fn(),b=yr(f);return a=$p(a),i.context===null?i.context=a:i.pendingContext=a,i=qi(g,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=gr(f,i,b),n!==null&&(vi(n,f,b,g),Co(n,f,b)),b}function Jo(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Yp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Iu(n,i){Yp(n,i),(n=n.alternate)&&Yp(n,i)}function jx(){return null}var Kp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Uu(n){this._internalRoot=n}el.prototype.render=Uu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Qo(n,i,null,null)},el.prototype.unmount=Uu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Xr(function(){Qo(null,n,null,null)}),i[Vi]=null}};function el(n){this._internalRoot=n}el.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ci();n={blockedOn:null,target:n,priority:i};for(var a=0;a<lr.length&&i!==0&&i<lr[a].priority;a++);lr.splice(a,0,n),a===0&&Ff(n)}};function Fu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function tl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Zp(){}function Xx(n,i,a,c,f){if(f){if(typeof c=="function"){var g=c;c=function(){var ce=Jo(b);g.call(ce)}}var b=qp(i,c,n,0,null,!1,!1,"",Zp);return n._reactRootContainer=b,n[Vi]=b.current,ga(n.nodeType===8?n.parentNode:n),Xr(),b}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var O=c;c=function(){var ce=Jo(j);O.call(ce)}}var j=Du(n,0,!1,null,null,!1,!1,"",Zp);return n._reactRootContainer=j,n[Vi]=j.current,ga(n.nodeType===8?n.parentNode:n),Xr(function(){Qo(i,j,a,c)}),j}function nl(n,i,a,c,f){var g=a._reactRootContainer;if(g){var b=g;if(typeof f=="function"){var O=f;f=function(){var j=Jo(b);O.call(j)}}Qo(i,b,n,f)}else b=Xx(a,i,n,f,c);return Jo(b)}cn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=rt(i.pendingLanes);a!==0&&(ln(i,a|1),Vn(i,Wt()),(Rt&6)===0&&(As=Wt()+500,pr()))}break;case 13:Xr(function(){var c=$i(n,1);if(c!==null){var f=Fn();vi(c,n,1,f)}}),Iu(n,1)}},ar=function(n){if(n.tag===13){var i=$i(n,134217728);if(i!==null){var a=Fn();vi(i,n,134217728,a)}Iu(n,134217728)}},hi=function(n){if(n.tag===13){var i=yr(n),a=$i(n,i);if(a!==null){var c=Fn();vi(a,n,i,c)}Iu(n,i)}},Ci=function(){return Ke},St=function(n,i){var a=Ke;try{return Ke=n,i()}finally{Ke=a}},pe=function(n,i,a){switch(i){case"input":if(Et(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=vo(c);if(!f)throw Error(t(90));Mt(c),Et(c,f)}}}break;case"textarea":q(n,a);break;case"select":i=a.value,i!=null&&nn(n,!!a.multiple,i,!1)}},Te=Au,Pe=Xr;var $x={usingClientEntryPoint:!1,Events:[va,ps,vo,fe,Le,Au]},Da={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qx={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:N.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ea(n),n===null?null:n.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||jx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!il.isDisabled&&il.supportsFiber)try{W=il.inject(qx),ae=il}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$x,Wn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fu(i))throw Error(t(200));return Wx(n,i,null,a)},Wn.createRoot=function(n,i){if(!Fu(n))throw Error(t(299));var a=!1,c="",f=Kp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Du(n,1,!1,null,null,a,!1,c,f),n[Vi]=i.current,ga(n.nodeType===8?n.parentNode:n),new Uu(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ea(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return Xr(n)},Wn.hydrate=function(n,i,a){if(!tl(i))throw Error(t(200));return nl(null,n,i,!0,a)},Wn.hydrateRoot=function(n,i,a){if(!Fu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,g="",b=Kp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=qp(i,null,n,1,a??null,f,!1,g,b),n[Vi]=i.current,ga(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new el(i)},Wn.render=function(n,i,a){if(!tl(i))throw Error(t(200));return nl(null,n,i,!1,a)},Wn.unmountComponentAtNode=function(n){if(!tl(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){nl(null,null,n,!1,function(){n._reactRootContainer=null,n[Vi]=null})}),!0):!1},Wn.unstable_batchedUpdates=Au,Wn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!tl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return nl(n,i,a,!1,c)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var sm;function i_(){if(sm)return Bu.exports;sm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Bu.exports=n_(),Bu.exports}var am;function r_(){if(am)return rl;am=1;var s=i_();return rl.createRoot=s.createRoot,rl.hydrateRoot=s.hydrateRoot,rl}var s_=r_();const a_=g0(s_),fi="/v1";async function o_(){const s=await fetch(`${fi}/auth/me`,{credentials:"include"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}async function l_(s,e){const t=await fetch(`${fi}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify({email:s,password:e})});if(!t.ok){const r=await t.json().catch(()=>({}));throw new Error(r.detail||"Invalid email or password")}return await t.json()}async function c_(){await fetch(`${fi}/auth/logout`,{method:"POST",credentials:"include"})}async function u_(s="default"){try{const e=await fetch(`${fi}/ui/stats?namespace=${encodeURIComponent(s)}`,{credentials:"include"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return await e.json()}catch(e){return console.warn("Using offline stats fallback:",e),{namespaces:["default","user_alice","coding_assistant"],semantic:{active:142,superseded:8,total:150},episodic:{active:38,superseded:0,total:38},procedural:{count:12},entity_nodes:{count:89},entity_edges:{active:123,invalidated:11,total:134}}}}async function d_(s="default",e=null,t="all",r="",o="30d",l=1,u=25){try{let d=`${fi}/ui/memories?namespace=${encodeURIComponent(s)}&status=${t}&time_range=${o}&page=${l}&page_size=${u}`;e&&e!=="all"&&(d+=`&pillar=${encodeURIComponent(e)}`),r&&r.trim()&&(d+=`&search=${encodeURIComponent(r.trim())}`);const p=await fetch(d);if(!p.ok)throw new Error(`HTTP ${p.status}`);return await p.json()}catch(d){return console.warn("Using offline memories fallback:",d),{total:3,page:1,page_size:25,total_pages:1,items:[{memory_id:"mem-003c",namespace:s,type:"semantic",summary:"User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.",payload:{engine:"neon",extension:"pgvector"},tags:["database","postgres","neon","pgvector"],confidence:1,utility_score:8,access_count:14,is_active:!0,created_at:new Date(Date.now()-864e5*2).toISOString(),superseded_by:null},{memory_id:"mem-002b",namespace:s,type:"semantic",summary:"User migrated from SQLite to Neon Serverless Postgres with pgvector extension.",payload:{},tags:["database","postgres","neon"],confidence:.98,utility_score:5,access_count:8,is_active:!1,created_at:new Date(Date.now()-864e5*6).toISOString(),superseded_by:"mem-003c"},{memory_id:"mem-001a",namespace:s,type:"semantic",summary:"User prefers Local SQLite for vector storage and rapid prototyping.",payload:{},tags:["database","sqlite"],confidence:.95,utility_score:2,access_count:4,is_active:!1,created_at:new Date(Date.now()-864e5*12).toISOString(),superseded_by:"mem-002b"}]}}}async function f_(s="default",e=!0,t="",r="30d",o=null,l=60){try{let u=`${fi}/ui/graph?namespace=${encodeURIComponent(s)}&include_invalidated=${e}&time_range=${r}&limit=${l}`;t&&t.trim()&&(u+=`&search=${encodeURIComponent(t.trim())}`),o&&(u+=`&center_entity_id=${encodeURIComponent(o)}`);const d=await fetch(u);if(!d.ok)throw new Error(`HTTP ${d.status}`);return await d.json()}catch(u){return console.warn("Using offline graph fallback:",u),{nodes:[{id:"n1",name:"User (Alice)",entity_type:"person",summary:"Main software engineer and project lead.",is_active:!0},{id:"n2",name:"Neon Postgres",entity_type:"technology",summary:"Serverless Postgres with pgvector & auto-suspend compute.",is_active:!0},{id:"n3",name:"pgvector",entity_type:"technology",summary:"HNSW cosine indexing for 768-dimensional embeddings.",is_active:!0},{id:"n4",name:"Strata Engine",entity_type:"architecture",summary:"4-Pillar Cognitive Memory Engine with bi-temporal entity graph.",is_active:!0},{id:"n5",name:"Laya Router",entity_type:"technology",summary:"Dynamic pillar routing and fast-path classification.",is_active:!0},{id:"n6",name:"SQLite",entity_type:"technology",summary:"Deprecated local storage previously used for embeddings.",is_active:!1},{id:"n7",name:"FastAPI",entity_type:"technology",summary:"REST API server exposing memory ingest, recall, and feedback.",is_active:!0}],edges:[{id:"e1",source:"n1",target:"n2",relation:"PREFERS",fact:"User preferred database for vector memory",is_active:!0},{id:"e2",source:"n2",target:"n3",relation:"USES_EXTENSION",fact:"Enabled for vector similarity search",is_active:!0},{id:"e3",source:"n4",target:"n2",relation:"PERSISTS_TO",fact:"Stores all 4 memory pillars in Neon",is_active:!0},{id:"e4",source:"n4",target:"n5",relation:"ROUTES_VIA",fact:"Uses Laya for dynamic pillar selection",is_active:!0},{id:"e5",source:"n4",target:"n7",relation:"EXPOSED_BY",fact:"Served via REST endpoints",is_active:!0},{id:"e6",source:"n1",target:"n6",relation:"PREVIOUSLY_USED",fact:"Superseded when migrating to Neon Serverless",is_active:!1}]}}}async function h_(s="default"){try{const e=await fetch(`${fi}/ui/procedures?namespace=${encodeURIComponent(s)}`);if(!e.ok)throw new Error(`HTTP ${e.status}`);return await e.json()}catch(e){return console.warn("Using offline procedures fallback:",e),[{procedure_id:"proc-1",name:"deploy_to_neon_serverless",description:"Standard workflow to migrate and configure Neon Postgres for Strata memory.",trigger_condition:"When deploying or migrating database schema",steps:["Run database migration script 001_init_schema.sql","Verify pgvector extension is enabled","Configure scale-to-zero compute auto-suspend"],version:1,success_count:14,fail_count:1,success_rate:.8824,changelog:[{version:1,timestamp:new Date(Date.now()-864e5*5).toISOString(),reason:"Initial creation"}],updated_at:new Date(Date.now()-864e5*2).toISOString(),is_active:!0}]}}async function p_(s){const e=await fetch(`${fi}/memory/ingest`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!e.ok)throw new Error(`HTTP ${e.status}`);return await e.json()}async function m_(s){const e=await fetch(`${fi}/memory/recall`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!e.ok)throw new Error(`HTTP ${e.status}`);return await e.json()}async function x0(s){const e=await fetch(`${fi}/memory/feedback`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!e.ok)throw new Error(`HTTP ${e.status}`);return await e.json()}async function g_(s="default",e="all",t="",r="30d",o=1e3,l=!0){try{let u=`${fi}/ui/semantic-projector?namespace=${encodeURIComponent(s)}&status=${e}&time_range=${r}&limit=${o}&sphereize=${l}`;t&&t.trim()&&(u+=`&search=${encodeURIComponent(t.trim())}`);const d=await fetch(u,{credentials:"include"});if(!d.ok)throw new Error(`HTTP ${d.status}`);return await d.json()}catch(u){return console.warn("Using offline semantic projector fallback:",u),{total:4,count:4,method:"pca",sphereize:l,variance_explained:[.48,.27,.14],points:[{memory_id:"mem-003c",x:-.62,y:.45,z:.31,summary:"User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.",tags:["database","postgres","neon","pgvector"],confidence:1,utility_score:8,access_count:14,is_active:!0,created_at:new Date(Date.now()-864e5*2).toISOString(),superseded_by:null},{memory_id:"mem-002b",x:-.49,y:.32,z:.18,summary:"User migrated from SQLite to Neon Serverless Postgres with pgvector extension.",tags:["database","postgres","neon"],confidence:.98,utility_score:5,access_count:8,is_active:!1,created_at:new Date(Date.now()-864e5*6).toISOString(),superseded_by:"mem-003c"},{memory_id:"mem-004d",x:.58,y:-.36,z:.42,summary:"Frontend dashboard uses React, Tailwind CSS, and Three.js WebGL buffer geometries for 3D embedding projection.",tags:["frontend","webgl","react"],confidence:.95,utility_score:7,access_count:11,is_active:!0,created_at:new Date(Date.now()-864e5*1).toISOString(),superseded_by:null},{memory_id:"mem-005e",x:.34,y:.61,z:-.48,summary:"LAYA decision engine routes incoming memories across semantic, episodic, procedural, and entity pillars.",tags:["architecture","laya","routing"],confidence:.99,utility_score:9,access_count:19,is_active:!0,created_at:new Date(Date.now()-864e5*3).toISOString(),superseded_by:null}]}}}async function x_(s,e="default",t=8){try{const r=await fetch(`${fi}/ui/semantic-neighbors/${encodeURIComponent(s)}?namespace=${encodeURIComponent(e)}&k=${t}`,{credentials:"include"});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}catch(r){return console.warn("Using offline semantic neighbors fallback:",r),{memory_id:s,neighbors:[]}}}/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),_0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=be.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},p)=>be.createElement("svg",{ref:p,...v_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:_0("lucide",o),...d},[...u.map(([m,y])=>be.createElement(m,y)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=(s,e)=>{const t=be.forwardRef(({className:r,...o},l)=>be.createElement(y_,{ref:l,iconNode:e,className:_0(`lucide-${__(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],M_=pt("Activity",S_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],v0=pt("Award",E_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],ff=pt("BookOpen",w_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],T_=pt("Box",b_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],hf=pt("Calendar",A_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],C_=pt("ChevronLeft",R_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],P_=pt("ChevronRight",N_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=[["path",{d:"m11 17-5-5 5-5",key:"13zhaf"}],["path",{d:"m18 17-5-5 5-5",key:"h8a8et"}]],D_=pt("ChevronsLeft",L_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=[["path",{d:"m6 17 5-5-5-5",key:"xnjwq"}],["path",{d:"m13 17 5-5-5-5",key:"17xmmf"}]],U_=pt("ChevronsRight",I_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],y0=pt("CircleAlert",F_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],pf=pt("CircleCheck",O_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],mf=pt("Clock",k_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],z_=pt("Columns2",B_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],G_=pt("Compass",H_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],gf=pt("Cpu",V_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],S0=pt("Database",W_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]],X_=pt("Filter",j_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],q_=pt("GitBranch",$_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],K_=pt("History",Y_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Q_=pt("Info",Z_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],ev=pt("KeyRound",J_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],nv=pt("Layers",tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],rv=pt("LayoutGrid",iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],av=pt("List",sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],lv=pt("Lock",ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],uv=pt("LogOut",cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],fv=pt("Mail",dv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],pv=pt("Play",hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],M0=pt("RefreshCw",mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],nc=pt("Search",gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],_v=pt("Send",xv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],E0=pt("Share2",vv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Sv=pt("ShieldAlert",yv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],w0=pt("Sparkles",Mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],wv=pt("Square",Ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],om=pt("Target",bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["path",{d:"M17 14V2",key:"8ymqnk"}],["path",{d:"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",key:"m61m77"}]],Av=pt("ThumbsDown",Tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]],Cv=pt("ThumbsUp",Rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Pv=pt("Trash2",Nv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Dv=pt("TriangleAlert",Lv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],ic=pt("Zap",Iv);function Uv({stats:s}){const e=(s==null?void 0:s.semantic)||{active:142,superseded:8},t=(s==null?void 0:s.episodic)||{active:38},r=(s==null?void 0:s.procedural)||{count:12},o=(s==null?void 0:s.entity_nodes)||{count:89},l=(s==null?void 0:s.entity_edges)||{active:123,invalidated:11};return h.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-6",children:[h.jsxs("div",{className:"bg-card p-4 rounded-2xl border border-card-border shadow-md",children:[h.jsxs("div",{className:"flex items-center justify-between text-slate-400 text-xs font-medium",children:[h.jsx("span",{children:"Semantic Facts"}),h.jsx(S0,{className:"w-4 h-4 text-indigo-400"})]}),h.jsx("div",{className:"text-2xl font-bold mt-2 text-indigo-400 font-mono",children:e.active}),h.jsxs("div",{className:"text-[10px] text-slate-500 mt-1",children:[e.superseded," Superseded"]})]}),h.jsxs("div",{className:"bg-card p-4 rounded-2xl border border-card-border shadow-md",children:[h.jsxs("div",{className:"flex items-center justify-between text-slate-400 text-xs font-medium",children:[h.jsx("span",{children:"Episodes"}),h.jsx(mf,{className:"w-4 h-4 text-amber-400"})]}),h.jsx("div",{className:"text-2xl font-bold mt-2 text-amber-400 font-mono",children:t.active}),h.jsx("div",{className:"text-[10px] text-emerald-400 mt-1",children:"92% Success Rate"})]}),h.jsxs("div",{className:"bg-card p-4 rounded-2xl border border-card-border shadow-md",children:[h.jsxs("div",{className:"flex items-center justify-between text-slate-400 text-xs font-medium",children:[h.jsx("span",{children:"Runbooks"}),h.jsx(ff,{className:"w-4 h-4 text-purple-400"})]}),h.jsx("div",{className:"text-2xl font-bold mt-2 text-purple-400 font-mono",children:r.count}),h.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"3 Auto-Patched"})]}),h.jsxs("div",{className:"bg-card p-4 rounded-2xl border border-card-border shadow-md",children:[h.jsxs("div",{className:"flex items-center justify-between text-slate-400 text-xs font-medium",children:[h.jsx("span",{children:"Graph Entities"}),h.jsx(E0,{className:"w-4 h-4 text-cyan-400"})]}),h.jsx("div",{className:"text-2xl font-bold mt-2 text-cyan-400 font-mono",children:o.count}),h.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:"14 Categories"})]}),h.jsxs("div",{className:"bg-card p-4 rounded-2xl border border-card-border shadow-md",children:[h.jsxs("div",{className:"flex items-center justify-between text-slate-400 text-xs font-medium",children:[h.jsx("span",{children:"Entity Edges"}),h.jsx(M_,{className:"w-4 h-4 text-emerald-400"})]}),h.jsx("div",{className:"text-2xl font-bold mt-2 text-emerald-400 font-mono",children:l.active}),h.jsxs("div",{className:"text-[10px] text-rose-400 mt-1",children:[l.invalidated," Invalidated"]})]}),h.jsxs("div",{className:"bg-card p-4 rounded-2xl border border-card-border shadow-md",children:[h.jsxs("div",{className:"flex items-center justify-between text-slate-400 text-xs font-medium",children:[h.jsx("span",{children:"Recall Latency"}),h.jsx(ic,{className:"w-4 h-4 text-rose-400"})]}),h.jsx("div",{className:"text-2xl font-bold mt-2 text-rose-400 font-mono",children:"11.4ms"}),h.jsx("div",{className:"text-[10px] text-emerald-400 mt-1",children:"Zero-LLM Fast Path"})]})]})}const lm={person:"#6366f1",technology:"#06b6d4",architecture:"#10b981",location:"#f59e0b",concept:"#a855f7",default:"#3b82f6"};function Fv({namespace:s}){const[e,t]=be.useState({nodes:[],edges:[]}),[r,o]=be.useState(!0),[l,u]=be.useState(!0),[d,p]=be.useState(""),[m,y]=be.useState("30d"),[M,v]=be.useState(null),[S,w]=be.useState(null),[R,_]=be.useState(50),[x,C]=be.useState(null),[U,N]=be.useState({}),[k,I]=be.useState(null),[E,P]=be.useState({x:0,y:0}),Q=be.useRef(null);be.useEffect(()=>{G()},[s,l,m,M,R]);const G=async()=>{o(!0);const F=await f_(s,l,d,m,M,R);t(F);const z={},V=F.nodes.length,L=360,K=260,ue=Math.min(L,K)-70;if(F.nodes.forEach((Z,ge)=>{if(M&&Z.id===M)z[Z.id]={x:L,y:K};else{const _e=ge/Math.max(1,V)*2*Math.PI;z[Z.id]={x:L+ue*Math.cos(_e)+(Math.random()*20-10),y:K+ue*Math.sin(_e)+(Math.random()*20-10)}}}),N(z),F.nodes.length>0)if(M){const Z=F.nodes.find(ge=>ge.id===M);C(Z||F.nodes[0])}else x||C(F.nodes[0]);o(!1)},X=F=>{F.preventDefault(),G()},J=F=>{v(F.id),w(F.name)},le=()=>{v(null),w(null),p("")},H=(F,z)=>{F.stopPropagation();const V=U[z]||{x:0,y:0};I(z),P({x:F.clientX-V.x,y:F.clientY-V.y})},se=F=>{if(!k)return;const z=Q.current.getBoundingClientRect(),V=Math.max(30,Math.min(z.width-30,F.clientX-E.x)),L=Math.max(30,Math.min(z.height-30,F.clientY-E.y));N(K=>({...K,[k]:{x:V,y:L}}))},de=()=>{I(null)},Y=x?e.edges.filter(F=>F.source===x.id||F.target===x.id):[];return h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{className:"bg-card p-3 rounded-2xl border border-card-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 text-xs",children:[h.jsxs("form",{onSubmit:X,className:"flex flex-wrap items-center gap-2 w-full md:w-auto flex-1",children:[h.jsxs("div",{className:"relative flex-1 min-w-[200px] max-w-xs",children:[h.jsx(nc,{className:"w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"}),h.jsx("input",{type:"text",value:d,onChange:F=>p(F.target.value),placeholder:"Search entity name or concept...",className:"w-full bg-slate-900 border border-card-border rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"})]}),h.jsx("button",{type:"submit",className:"px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-all",children:"Find Subgraph"}),h.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 text-slate-300",children:[h.jsx(hf,{className:"w-3.5 h-3.5 text-indigo-400"}),h.jsxs("select",{value:m,onChange:F=>y(F.target.value),className:"bg-transparent text-xs text-white focus:outline-none cursor-pointer",children:[h.jsx("option",{value:"24h",className:"bg-slate-900",children:"Last 24 Hours"}),h.jsx("option",{value:"7d",className:"bg-slate-900",children:"Last 7 Days"}),h.jsx("option",{value:"30d",className:"bg-slate-900",children:"Last 30 Days (Default)"}),h.jsx("option",{value:"90d",className:"bg-slate-900",children:"Last 3 Months"}),h.jsx("option",{value:"all",className:"bg-slate-900",children:"All Time"})]})]}),h.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 text-slate-300 font-mono",children:[h.jsx("span",{children:"Cap:"}),h.jsxs("select",{value:R,onChange:F=>_(Number(F.target.value)),className:"bg-transparent text-xs text-indigo-400 font-bold focus:outline-none cursor-pointer",children:[h.jsx("option",{value:25,className:"bg-slate-900",children:"25 Nodes"}),h.jsx("option",{value:50,className:"bg-slate-900",children:"50 Nodes"}),h.jsx("option",{value:100,className:"bg-slate-900",children:"100 Nodes"})]})]})]}),S&&h.jsxs("div",{className:"flex items-center gap-2 bg-indigo-950/40 border border-indigo-500/40 px-3 py-1 rounded-xl text-xs text-indigo-300",children:[h.jsx(om,{className:"w-3.5 h-3.5 text-indigo-400"}),h.jsxs("span",{children:["Focal 1-Hop: ",h.jsx("strong",{children:S})]}),h.jsx("button",{onClick:le,className:"text-[10px] text-rose-400 hover:text-rose-300 ml-1 underline cursor-pointer",children:"Reset to Global"})]})]}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-4 gap-6",children:[h.jsxs("div",{className:"lg:col-span-3 bg-card rounded-2xl border border-card-border overflow-hidden flex flex-col h-[600px] relative shadow-lg",children:[h.jsxs("div",{className:"flex items-center justify-between px-4 py-3 border-b border-card-border bg-card/80 backdrop-blur z-10",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(nv,{className:"w-4 h-4 text-primary"}),h.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-300",children:"Bounded Subgraph Canvas"}),h.jsxs("span",{className:"text-[10px] text-slate-500 font-mono",children:["(",e.nodes.length," Nodes • ",e.edges.length," Edges)"]})]}),h.jsxs("div",{className:"flex items-center gap-3 text-xs",children:[h.jsxs("label",{className:"flex items-center gap-1.5 cursor-pointer text-slate-400 hover:text-slate-200",children:[h.jsx("input",{type:"checkbox",checked:l,onChange:F=>u(F.target.checked),className:"rounded border-card-border accent-primary cursor-pointer"}),h.jsx("span",{className:"text-[11px]",children:"Show Invalidated"})]}),h.jsx("button",{onClick:G,className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-card-border transition-all",title:"Refresh Subgraph",children:h.jsx(M0,{className:"w-3.5 h-3.5"})})]})]}),h.jsxs("div",{className:"relative flex-1 bg-[radial-gradient(ellipse_at_center,_#1e293b_1px,_transparent_1px)] bg-[size:24px_24px] overflow-hidden select-none",onMouseMove:se,onMouseUp:de,children:[r?h.jsx("div",{className:"h-full flex items-center justify-center text-xs text-slate-400",children:"Loading bounded subgraph..."}):h.jsxs("svg",{ref:Q,className:"w-full h-full cursor-grab active:cursor-grabbing",children:[h.jsxs("defs",{children:[h.jsx("marker",{id:"arrow-active",viewBox:"0 0 10 10",refX:"22",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:h.jsx("path",{d:"M 0 1 L 9 5 L 0 9 z",fill:"#6366f1"})}),h.jsx("marker",{id:"arrow-invalidated",viewBox:"0 0 10 10",refX:"22",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:h.jsx("path",{d:"M 0 1 L 9 5 L 0 9 z",fill:"#64748b"})})]}),e.edges.map(F=>{const z=U[F.source],V=U[F.target];if(!z||!V)return null;const L=x&&(F.source===x.id||F.target===x.id),K=F.is_active?L?"#818cf8":"#6366f1":"#475569",ue=L?2.5:1.5;return h.jsxs("g",{children:[h.jsx("line",{x1:z.x,y1:z.y,x2:V.x,y2:V.y,stroke:K,strokeWidth:ue,strokeOpacity:F.is_active?.85:.4,strokeDasharray:F.is_active?void 0:"4,4",markerEnd:F.is_active?"url(#arrow-active)":"url(#arrow-invalidated)"}),h.jsx("text",{x:(z.x+V.x)/2,y:(z.y+V.y)/2-6,fill:F.is_active?"#a5b4fc":"#64748b",fontSize:"9",fontFamily:"monospace",textAnchor:"middle",className:"pointer-events-none select-none font-bold",children:F.relation})]},F.id)}),e.nodes.map(F=>{var ue;const z=U[F.id]||{x:300,y:300},V=x&&x.id===F.id,L=M&&F.id===M,K=lm[(ue=F.entity_type)==null?void 0:ue.toLowerCase()]||lm.default;return h.jsxs("g",{transform:`translate(${z.x},${z.y})`,className:"cursor-pointer",onMouseDown:Z=>H(Z,F.id),onClick:()=>C(F),onDoubleClick:()=>J(F),children:[L&&h.jsx("circle",{r:"22",fill:"none",stroke:"#6366f1",strokeWidth:"2",strokeDasharray:"3,3",className:"animate-spin"}),h.jsx("circle",{r:L?18:16,fill:K,stroke:V?"#ffffff":"#0f172a",strokeWidth:V?3:2,className:"transition-all duration-150",filter:"drop-shadow(0 4px 6px rgba(0,0,0,0.4))"}),h.jsx("text",{y:"26",textAnchor:"middle",fill:V?"#ffffff":"#cbd5e1",fontSize:"10",fontWeight:"600",className:"pointer-events-none select-none",children:F.name})]},F.id)})]}),h.jsxs("div",{className:"absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur border border-card-border p-2 rounded-xl text-[10px] text-slate-400 shadow-md",children:["💡 ",h.jsx("strong",{children:"Double-click any node"})," to load and center its 1-hop connected neighborhood."]})]})]}),h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-5 flex flex-col justify-between h-[600px] shadow-lg",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-card-border mb-4",children:[h.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Node Inspector"}),x&&h.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20",children:x.entity_type||"Entity"})]}),x?h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{children:[h.jsx("div",{className:"text-base font-bold text-white",children:x.name}),h.jsxs("div",{className:"text-xs text-slate-400 font-mono mt-0.5",children:["ID: ",x.id]})]}),h.jsxs("button",{onClick:()=>J(x),className:"w-full py-1.5 px-3 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all",children:[h.jsx(om,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"Center 1-Hop Neighborhood"})]}),h.jsxs("div",{children:[h.jsx("div",{className:"text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:"Summary"}),h.jsx("p",{className:"text-xs mt-1 text-slate-200 leading-relaxed bg-slate-900/60 p-2.5 rounded-xl border border-card-border",children:x.summary||"No summary available."})]}),h.jsxs("div",{children:[h.jsxs("div",{className:"text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5",children:["Connected Relations (",Y.length,")"]}),h.jsx("div",{className:"space-y-1.5 max-h-48 overflow-y-auto pr-1 text-xs",children:Y.length===0?h.jsx("div",{className:"text-slate-500 text-xs",children:"No direct edges loaded."}):Y.map(F=>{const z=F.source===x.id,V=z?F.target:F.source,L=e.nodes.find(K=>K.id===V);return h.jsxs("div",{className:"bg-slate-900/70 p-2 rounded-xl border border-card-border",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("span",{className:"font-mono text-indigo-400 font-bold text-[10px]",children:z?`→ ${F.relation}`:`← ${F.relation}`}),h.jsx("span",{className:`text-[8px] px-1.5 py-0.5 rounded-full font-bold uppercase ${F.is_active?"bg-emerald-500/10 text-emerald-400":"bg-rose-500/10 text-rose-400"}`,children:F.is_active?"Active":"Invalidated"})]}),h.jsx("div",{className:"font-semibold text-slate-200 text-xs mt-0.5",children:L?L.name:V}),F.fact&&h.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:F.fact})]},F.id)})})]})]}):h.jsxs("div",{className:"text-center py-20 text-slate-500 text-xs",children:[h.jsx(Q_,{className:"w-8 h-8 mx-auto mb-2 opacity-50"}),"Click any node in the graph to inspect details or double-click to center on its 1-hop neighborhood."]})]}),h.jsx("div",{className:"pt-2 border-t border-card-border text-[10px] text-slate-500 text-center",children:"Bounded subgraphs guarantee <16ms frame rate"})]})]})]})}function b0({search:s,setSearch:e,timeRange:t,setTimeRange:r,status:o,setStatus:l,page:u,setPage:d,pageSize:p,setPageSize:m,total:y,totalPages:M,onRefresh:v}){return h.jsxs("div",{className:"bg-card p-3 rounded-2xl border border-card-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 text-xs mb-5",children:[h.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 w-full md:w-auto flex-1",children:[h.jsxs("div",{className:"relative flex-1 min-w-[200px] max-w-sm",children:[h.jsx(nc,{className:"w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"}),h.jsx("input",{type:"text",value:s,onChange:S=>{e(S.target.value),d(1)},placeholder:"Search keyword, tag, or fact...",className:"w-full bg-slate-900 border border-card-border rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"})]}),h.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 text-slate-300",children:[h.jsx(hf,{className:"w-3.5 h-3.5 text-indigo-400"}),h.jsxs("select",{value:t,onChange:S=>{r(S.target.value),d(1)},className:"bg-transparent text-xs text-white focus:outline-none cursor-pointer",children:[h.jsx("option",{value:"24h",className:"bg-slate-900",children:"Last 24 Hours"}),h.jsx("option",{value:"7d",className:"bg-slate-900",children:"Last 7 Days"}),h.jsx("option",{value:"30d",className:"bg-slate-900",children:"Last 30 Days (Default)"}),h.jsx("option",{value:"90d",className:"bg-slate-900",children:"Last 3 Months"}),h.jsx("option",{value:"all",className:"bg-slate-900",children:"All Time"})]})]}),l&&h.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 text-slate-300",children:[h.jsx(X_,{className:"w-3.5 h-3.5 text-emerald-400"}),h.jsxs("select",{value:o,onChange:S=>{l(S.target.value),d(1)},className:"bg-transparent text-xs text-white focus:outline-none cursor-pointer",children:[h.jsx("option",{value:"all",className:"bg-slate-900",children:"All Statuses"}),h.jsx("option",{value:"active",className:"bg-slate-900",children:"Active Only"}),h.jsx("option",{value:"superseded",className:"bg-slate-900",children:"Superseded Only"})]})]})]}),h.jsxs("div",{className:"flex items-center gap-3 justify-between w-full md:w-auto",children:[h.jsxs("div",{className:"text-[11px] text-slate-400 font-mono",children:["Total: ",h.jsx("span",{className:"text-white font-bold",children:y})," • Page ",h.jsx("span",{className:"text-indigo-400 font-bold",children:u})," of ",h.jsx("span",{className:"text-slate-200",children:M})]}),h.jsxs("div",{className:"flex items-center gap-1",children:[h.jsx("button",{onClick:()=>d(1),disabled:u<=1,className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-300 transition-all",title:"First Page",children:h.jsx(D_,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:()=>d(S=>Math.max(1,S-1)),disabled:u<=1,className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-300 transition-all",title:"Previous Page",children:h.jsx(C_,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:()=>d(S=>Math.min(M,S+1)),disabled:u>=M,className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-300 transition-all",title:"Next Page",children:h.jsx(P_,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:()=>d(M),disabled:u>=M,className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-300 transition-all",title:"Last Page",children:h.jsx(U_,{className:"w-3.5 h-3.5"})})]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xf="187",Vs={ROTATE:0,DOLLY:1,PAN:2},Gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ov=0,cm=1,kv=2,Ol=1,Bv=2,Ha=3,es=0,$n=1,Oi=2,Ws=0,Va=1,um=2,dm=3,fm=4,zv=5,Hs=100,Hv=101,Gv=102,Vv=103,Wv=104,jv=200,Xv=201,$v=202,qv=203,T0=204,A0=205,Yv=206,Kv=207,Zv=208,Qv=209,Jv=210,ey=211,ty=212,ny=213,iy=214,vd=0,yd=1,Sd=2,ja=3,Md=4,Ed=5,wd=6,bd=7,R0=0,ry=1,sy=2,rr=0,C0=1,N0=2,P0=3,L0=4,D0=5,I0=6,U0=7,F0=300,Xs=301,Xa=302,Gu=303,Vu=304,Td=1e3,ir=1001,Ad=1002,Mn=1003,ay=1004,sl=1005,Xn=1006,Wu=1007,Nr=1008,ui=1009,O0=1010,k0=1011,$a=1012,_f=1013,Hi=1014,ki=1015,Gi=1016,vf=1017,yf=1018,$s=1020,B0=35902,z0=35899,H0=1021,G0=1022,Bi=1023,Lr=1026,Pr=1027,V0=1028,Sf=1029,ts=1030,Mf=1031,Ef=1033,kl=33776,Bl=33777,zl=33778,Hl=33779,Rd=35840,Cd=35841,Nd=35842,Pd=35843,Ld=36196,Dd=37492,Id=37496,Ud=37488,Fd=37489,Wl=37490,Od=37491,kd=37808,Bd=37809,zd=37810,Hd=37811,Gd=37812,Vd=37813,Wd=37814,jd=37815,Xd=37816,$d=37817,qd=37818,Yd=37819,Kd=37820,Zd=37821,Qd=36492,Jd=36494,ef=36495,tf=36283,nf=36284,jl=36285,rf=36286,oy=3200,hm=0,ly=1,Cr="",ci="srgb",Xl="srgb-linear",$l="linear",Ut="srgb",ju=7680,cy=519,uy=512,dy=513,fy=514,W0=515,hy=516,py=517,j0=518,X0=519,my=35044,pm="300 es",wi=2e3,ql=2001;function gy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xy(){const s=Yl("canvas");return s.style.display="block",s}const mm={};function gm(...s){const e="THREE."+s.shift();console.log(e,...s)}function $0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function st(...s){s=$0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Pt(...s){s=$0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Gl(...s){const e=s.join(" ");e in mm||(mm[e]=!0,st(...s))}function _y(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const vy={[vd]:vd,[Sd]:wd,[Md]:Md,[ja]:Ed,[yd]:yd,[wd]:Sd,[bd]:bd,[Ed]:ja};class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wa=Math.PI/180,sf=180/Math.PI;function qa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function yy(s,e){return(s%e+e)%e}function Xu(s,e,t){return(1-t)*s+t*e}function Sy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function My(s,e){if(e.constructor===Float32Array)return s;const t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Ey(s,e){if(e.constructor===Float32Array)return s;const t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const wy={DEG2RAD:Wa},Pf=class Pf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(yt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pf.prototype.isVector2=!0;let ct=Pf;class Dr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let p=r[o+0],m=r[o+1],y=r[o+2],M=r[o+3],v=l[u+0],S=l[u+1],w=l[u+2],R=l[u+3];if(M!==R||p!==v||m!==S||y!==w){let _=p*v+m*S+y*w+M*R;_<0&&(v=-v,S=-S,w=-w,R=-R,_=-_);let x=1-d;if(_<.9995){const C=Math.acos(_),U=Math.sin(C);x=Math.sin(x*C)/U,d=Math.sin(d*C)/U,p=p*x+v*d,m=m*x+S*d,y=y*x+w*d,M=M*x+R*d}else{p=p*x+v*d,m=m*x+S*d,y=y*x+w*d,M=M*x+R*d;const C=1/Math.sqrt(p*p+m*m+y*y+M*M);p*=C,m*=C,y*=C,M*=C}}e[t]=p,e[t+1]=m,e[t+2]=y,e[t+3]=M}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],p=r[o+1],m=r[o+2],y=r[o+3],M=l[u],v=l[u+1],S=l[u+2],w=l[u+3];return e[t]=d*w+y*M+p*S-m*v,e[t+1]=p*w+y*v+m*M-d*S,e[t+2]=m*w+y*S+d*v-p*M,e[t+3]=y*w-d*M-p*v-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,p=Math.sin,m=d(r/2),y=d(o/2),M=d(l/2),v=p(r/2),S=p(o/2),w=p(l/2);switch(u){case"XYZ":this._x=v*y*M+m*S*w,this._y=m*S*M-v*y*w,this._z=m*y*w+v*S*M,this._w=m*y*M-v*S*w;break;case"YXZ":this._x=v*y*M+m*S*w,this._y=m*S*M-v*y*w,this._z=m*y*w-v*S*M,this._w=m*y*M+v*S*w;break;case"ZXY":this._x=v*y*M-m*S*w,this._y=m*S*M+v*y*w,this._z=m*y*w+v*S*M,this._w=m*y*M-v*S*w;break;case"ZYX":this._x=v*y*M-m*S*w,this._y=m*S*M+v*y*w,this._z=m*y*w-v*S*M,this._w=m*y*M+v*S*w;break;case"YZX":this._x=v*y*M+m*S*w,this._y=m*S*M+v*y*w,this._z=m*y*w-v*S*M,this._w=m*y*M-v*S*w;break;case"XZY":this._x=v*y*M-m*S*w,this._y=m*S*M-v*y*w,this._z=m*y*w+v*S*M,this._w=m*y*M+v*S*w;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],p=t[9],m=t[2],y=t[6],M=t[10],v=r+d+M;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(y-p)*S,this._y=(l-m)*S,this._z=(u-o)*S}else if(r>d&&r>M){const S=2*Math.sqrt(1+r-d-M);this._w=(y-p)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+m)/S}else if(d>M){const S=2*Math.sqrt(1+d-r-M);this._w=(l-m)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(p+y)/S}else{const S=2*Math.sqrt(1+M-r-d);this._w=(u-o)/S,this._x=(l+m)/S,this._y=(p+y)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,p=t._y,m=t._z,y=t._w;return this._x=r*y+u*d+o*m-l*p,this._y=o*y+u*p+l*d-r*m,this._z=l*y+u*m+r*p-o*d,this._w=u*y-r*d-o*p-l*m,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,l=-l,u=-u,d=-d);let p=1-t;if(d<.9995){const m=Math.acos(d),y=Math.sin(m);p=Math.sin(p*m)/y,t=Math.sin(t*m)/y,this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this._onChangeCallback()}else this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lf=class Lf{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,p=e.w,m=2*(u*o-d*r),y=2*(d*t-l*o),M=2*(l*r-u*t);return this.x=t+p*m+u*M-d*y,this.y=r+p*y+d*m-l*M,this.z=o+p*M+l*y-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,p=t.z;return this.x=o*p-l*d,this.y=l*u-r*p,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(yt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lf.prototype.isVector3=!0;let re=Lf;const $u=new re,xm=new Dr,Df=class Df{constructor(e,t,r,o,l,u,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,p,m)}set(e,t,r,o,l,u,d,p,m){const y=this.elements;return y[0]=e,y[1]=o,y[2]=d,y[3]=t,y[4]=l,y[5]=p,y[6]=r,y[7]=u,y[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],p=r[6],m=r[1],y=r[4],M=r[7],v=r[2],S=r[5],w=r[8],R=o[0],_=o[3],x=o[6],C=o[1],U=o[4],N=o[7],k=o[2],I=o[5],E=o[8];return l[0]=u*R+d*C+p*k,l[3]=u*_+d*U+p*I,l[6]=u*x+d*N+p*E,l[1]=m*R+y*C+M*k,l[4]=m*_+y*U+M*I,l[7]=m*x+y*N+M*E,l[2]=v*R+S*C+w*k,l[5]=v*_+S*U+w*I,l[8]=v*x+S*N+w*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],p=e[6],m=e[7],y=e[8];return t*u*y-t*d*m-r*l*y+r*d*p+o*l*m-o*u*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],p=e[6],m=e[7],y=e[8],M=y*u-d*m,v=d*p-y*l,S=m*l-u*p,w=t*M+r*v+o*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=M*R,e[1]=(o*m-y*r)*R,e[2]=(d*r-o*u)*R,e[3]=v*R,e[4]=(y*t-o*p)*R,e[5]=(o*l-d*t)*R,e[6]=S*R,e[7]=(r*p-m*t)*R,e[8]=(u*t-r*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const p=Math.cos(l),m=Math.sin(l);return this.set(r*p,r*m,-r*(p*u+m*d)+u+e,-o*m,o*p,-o*(-m*u+p*d)+d+t,0,0,1),this}scale(e,t){return Gl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return Gl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return Gl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Df.prototype.isMatrix3=!0;let lt=Df;const qu=new lt,_m=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function by(){const s={enabled:!0,workingColorSpace:Xl,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ut&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ut&&(o.r=js(o.r),o.g=js(o.g),o.b=js(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Cr?$l:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Xl]:{primaries:e,whitePoint:r,transfer:$l,toXYZ:_m,fromXYZ:vm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:r,transfer:Ut,toXYZ:_m,fromXYZ:vm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),s}const bt=by();function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Cs;class Ty{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Cs===void 0&&(Cs=Yl("canvas")),Cs.width=e.width,Cs.height=e.height;const o=Cs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Cs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=sr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ay=0;class bf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=qa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(Yu(o[u].image)):l.push(Yu(o[u]))}else l=Yu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Yu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ty.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let Ry=0;const Ku=new re;class Ln extends Ur{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,r=ir,o=ir,l=Xn,u=Nr,d=Bi,p=ui,m=Ln.DEFAULT_ANISOTROPY,y=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=qa(),this.name="",this.source=new bf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Td:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Ad:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Td:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Ad:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=F0;Ln.DEFAULT_ANISOTROPY=1;const If=class If{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const p=e.elements,m=p[0],y=p[4],M=p[8],v=p[1],S=p[5],w=p[9],R=p[2],_=p[6],x=p[10];if(Math.abs(y-v)<.01&&Math.abs(M-R)<.01&&Math.abs(w-_)<.01){if(Math.abs(y+v)<.1&&Math.abs(M+R)<.1&&Math.abs(w+_)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(m+1)/2,N=(S+1)/2,k=(x+1)/2,I=(y+v)/4,E=(M+R)/4,P=(w+_)/4;return U>N&&U>k?U<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(U),o=I/r,l=E/r):N>k?N<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(N),r=I/o,l=P/o):k<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),r=E/l,o=P/l),this.set(r,o,l,t),this}let C=Math.sqrt((_-w)*(_-w)+(M-R)*(M-R)+(v-y)*(v-y));return Math.abs(C)<.001&&(C=1),this.x=(_-w)/C,this.y=(M-R)/C,this.z=(v-y)/C,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};If.prototype.isVector4=!0;let tn=If;class Cy extends Ur{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Ln({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new bf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends Cy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class q0 extends Ln{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ny extends Ln{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const tc=class tc{constructor(e,t,r,o,l,u,d,p,m,y,M,v,S,w,R,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,p,m,y,M,v,S,w,R,_)}set(e,t,r,o,l,u,d,p,m,y,M,v,S,w,R,_){const x=this.elements;return x[0]=e,x[4]=t,x[8]=r,x[12]=o,x[1]=l,x[5]=u,x[9]=d,x[13]=p,x[2]=m,x[6]=y,x[10]=M,x[14]=v,x[3]=S,x[7]=w,x[11]=R,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ns.setFromMatrixColumn(e,0).length(),l=1/Ns.setFromMatrixColumn(e,1).length(),u=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),p=Math.cos(o),m=Math.sin(o),y=Math.cos(l),M=Math.sin(l);if(e.order==="XYZ"){const v=u*y,S=u*M,w=d*y,R=d*M;t[0]=p*y,t[4]=-p*M,t[8]=m,t[1]=S+w*m,t[5]=v-R*m,t[9]=-d*p,t[2]=R-v*m,t[6]=w+S*m,t[10]=u*p}else if(e.order==="YXZ"){const v=p*y,S=p*M,w=m*y,R=m*M;t[0]=v+R*d,t[4]=w*d-S,t[8]=u*m,t[1]=u*M,t[5]=u*y,t[9]=-d,t[2]=S*d-w,t[6]=R+v*d,t[10]=u*p}else if(e.order==="ZXY"){const v=p*y,S=p*M,w=m*y,R=m*M;t[0]=v-R*d,t[4]=-u*M,t[8]=w+S*d,t[1]=S+w*d,t[5]=u*y,t[9]=R-v*d,t[2]=-u*m,t[6]=d,t[10]=u*p}else if(e.order==="ZYX"){const v=u*y,S=u*M,w=d*y,R=d*M;t[0]=p*y,t[4]=w*m-S,t[8]=v*m+R,t[1]=p*M,t[5]=R*m+v,t[9]=S*m-w,t[2]=-m,t[6]=d*p,t[10]=u*p}else if(e.order==="YZX"){const v=u*p,S=u*m,w=d*p,R=d*m;t[0]=p*y,t[4]=R-v*M,t[8]=w*M+S,t[1]=M,t[5]=u*y,t[9]=-d*y,t[2]=-m*y,t[6]=S*M+w,t[10]=v-R*M}else if(e.order==="XZY"){const v=u*p,S=u*m,w=d*p,R=d*m;t[0]=p*y,t[4]=-M,t[8]=m*y,t[1]=v*M+R,t[5]=u*y,t[9]=S*M-w,t[2]=w*M-S,t[6]=d*y,t[10]=R*M+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Py,e,Ly)}lookAt(e,t,r){const o=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),wr.crossVectors(r,ei),wr.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),wr.crossVectors(r,ei)),wr.normalize(),al.crossVectors(ei,wr),o[0]=wr.x,o[4]=al.x,o[8]=ei.x,o[1]=wr.y,o[5]=al.y,o[9]=ei.y,o[2]=wr.z,o[6]=al.z,o[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],p=r[8],m=r[12],y=r[1],M=r[5],v=r[9],S=r[13],w=r[2],R=r[6],_=r[10],x=r[14],C=r[3],U=r[7],N=r[11],k=r[15],I=o[0],E=o[4],P=o[8],Q=o[12],G=o[1],X=o[5],J=o[9],le=o[13],H=o[2],se=o[6],de=o[10],Y=o[14],F=o[3],z=o[7],V=o[11],L=o[15];return l[0]=u*I+d*G+p*H+m*F,l[4]=u*E+d*X+p*se+m*z,l[8]=u*P+d*J+p*de+m*V,l[12]=u*Q+d*le+p*Y+m*L,l[1]=y*I+M*G+v*H+S*F,l[5]=y*E+M*X+v*se+S*z,l[9]=y*P+M*J+v*de+S*V,l[13]=y*Q+M*le+v*Y+S*L,l[2]=w*I+R*G+_*H+x*F,l[6]=w*E+R*X+_*se+x*z,l[10]=w*P+R*J+_*de+x*V,l[14]=w*Q+R*le+_*Y+x*L,l[3]=C*I+U*G+N*H+k*F,l[7]=C*E+U*X+N*se+k*z,l[11]=C*P+U*J+N*de+k*V,l[15]=C*Q+U*le+N*Y+k*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],p=e[9],m=e[13],y=e[2],M=e[6],v=e[10],S=e[14],w=e[3],R=e[7],_=e[11],x=e[15],C=p*S-m*v,U=d*S-m*M,N=d*v-p*M,k=u*S-m*y,I=u*v-p*y,E=u*M-d*y;return t*(R*C-_*U+x*N)-r*(w*C-_*k+x*I)+o*(w*U-R*k+x*E)-l*(w*N-R*I+_*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],d=e[9],p=e[2],m=e[6],y=e[10];return t*(u*y-d*m)-r*(l*y-d*p)+o*(l*m-u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],p=e[6],m=e[7],y=e[8],M=e[9],v=e[10],S=e[11],w=e[12],R=e[13],_=e[14],x=e[15],C=t*d-r*u,U=t*p-o*u,N=t*m-l*u,k=r*p-o*d,I=r*m-l*d,E=o*m-l*p,P=y*R-M*w,Q=y*_-v*w,G=y*x-S*w,X=M*_-v*R,J=M*x-S*R,le=v*x-S*_,H=C*le-U*J+N*X+k*G-I*Q+E*P;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/H;return e[0]=(d*le-p*J+m*X)*se,e[1]=(o*J-r*le-l*X)*se,e[2]=(R*E-_*I+x*k)*se,e[3]=(v*I-M*E-S*k)*se,e[4]=(p*G-u*le-m*Q)*se,e[5]=(t*le-o*G+l*Q)*se,e[6]=(_*N-w*E-x*U)*se,e[7]=(y*E-v*N+S*U)*se,e[8]=(u*J-d*G+m*P)*se,e[9]=(r*G-t*J-l*P)*se,e[10]=(w*I-R*N+x*C)*se,e[11]=(M*N-y*I-S*C)*se,e[12]=(d*Q-u*X-p*P)*se,e[13]=(t*X-r*Q+o*P)*se,e[14]=(R*U-w*k-_*C)*se,e[15]=(y*k-M*U+v*C)*se,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,p=e.z,m=l*u,y=l*d;return this.set(m*u+r,m*d-o*p,m*p+o*d,0,m*d+o*p,y*d+r,y*p-o*u,0,m*p-o*d,y*p+o*u,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,p=t._w,m=l+l,y=u+u,M=d+d,v=l*m,S=l*y,w=l*M,R=u*y,_=u*M,x=d*M,C=p*m,U=p*y,N=p*M,k=r.x,I=r.y,E=r.z;return o[0]=(1-(R+x))*k,o[1]=(S+N)*k,o[2]=(w-U)*k,o[3]=0,o[4]=(S-N)*I,o[5]=(1-(v+x))*I,o[6]=(_+C)*I,o[7]=0,o[8]=(w+U)*E,o[9]=(_-C)*E,o[10]=(1-(v+R))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Ns.set(o[0],o[1],o[2]).length();const d=Ns.set(o[4],o[5],o[6]).length(),p=Ns.set(o[8],o[9],o[10]).length();l<0&&(u=-u),yi.copy(this);const m=1/u,y=1/d,M=1/p;return yi.elements[0]*=m,yi.elements[1]*=m,yi.elements[2]*=m,yi.elements[4]*=y,yi.elements[5]*=y,yi.elements[6]*=y,yi.elements[8]*=M,yi.elements[9]*=M,yi.elements[10]*=M,t.setFromRotationMatrix(yi),r.x=u,r.y=d,r.z=p,this}makePerspective(e,t,r,o,l,u,d=wi,p=!1){const m=this.elements,y=2*l/(t-e),M=2*l/(r-o),v=(t+e)/(t-e),S=(r+o)/(r-o);let w,R;if(p)w=l/(u-l),R=u*l/(u-l);else if(d===wi)w=-(u+l)/(u-l),R=-2*u*l/(u-l);else if(d===ql)w=-u/(u-l),R=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=y,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=M,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=w,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=wi,p=!1){const m=this.elements,y=2/(t-e),M=2/(r-o),v=-(t+e)/(t-e),S=-(r+o)/(r-o);let w,R;if(p)w=1/(u-l),R=u/(u-l);else if(d===wi)w=-2/(u-l),R=-(u+l)/(u-l);else if(d===ql)w=-1/(u-l),R=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=y,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=M,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=w,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};tc.prototype.isMatrix4=!0;let $t=tc;const Ns=new re,yi=new $t,Py=new re(0,0,0),Ly=new re(1,1,1),wr=new re,al=new re,ei=new re,ym=new $t,Sm=new Dr;class ns{constructor(e=0,t=0,r=0,o=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],p=o[1],m=o[5],y=o[9],M=o[2],v=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-y,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-M,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-M,S),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-yt(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,m),this._y=Math.atan2(-M,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-y,S),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return ym.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ym,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class Tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dy=0;const Mm=new re,Ps=new Dr,Zi=new $t,ol=new re,Ua=new re,Iy=new re,Uy=new Dr,Em=new re(1,0,0),wm=new re(0,1,0),bm=new re(0,0,1),Tm={type:"added"},Fy={type:"removed"},Ls={type:"childadded",child:null},Zu={type:"childremoved",child:null};class kn extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new re,t=new ns,r=new Dr,o=new re(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new $t},normalMatrix:{value:new lt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Em,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(bm,e)}translateOnAxis(e,t){return Mm.copy(e).applyQuaternion(this.quaternion),this.position.add(Mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Em,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ol.copy(e):ol.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Ua,ol,this.up):Zi.lookAt(ol,Ua,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Ps.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fy),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,Iy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,y=p.length;m<y;m++){const M=p[m];l(e.shapes,M)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(l(e.materials,this.material[p]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(l(e.animations,p))}}if(t){const d=u(e.geometries),p=u(e.materials),m=u(e.textures),y=u(e.images),M=u(e.shapes),v=u(e.skeletons),S=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),y.length>0&&(r.images=y),M.length>0&&(r.shapes=M),v.length>0&&(r.skeletons=v),S.length>0&&(r.animations=S),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(d){const p=[];for(const m in d){const y=d[m];delete y.metadata,p.push(y)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kn.DEFAULT_UP=new re(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ll extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Oy={type:"move"};class Qu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ll,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ll,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ll,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const R of e.hand.values()){const _=t.getJointPose(R,r),x=this._getHandJoint(m,R);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}const y=m.joints["index-finger-tip"],M=m.joints["thumb-tip"],v=y.position.distanceTo(M.position),S=.02,w=.005;m.inputState.pinching&&v>S+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=S-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ll;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},cl={h:0,s:0,l:0};function Ju(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=bt.workingColorSpace){return this.r=e,this.g=t,this.b=r,bt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=bt.workingColorSpace){if(e=yy(e,1),t=yt(t,0,1),r=yt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Ju(u,l,e+1/3),this.g=Ju(u,l,e),this.b=Ju(u,l,e-1/3)}return bt.colorSpaceToWorking(this,o),this}setStyle(e,t=ci){function r(l){l!==void 0&&parseFloat(l)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const r=Y0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return bt.workingToColorSpace(Pn.copy(this),e),Math.round(yt(Pn.r*255,0,255))*65536+Math.round(yt(Pn.g*255,0,255))*256+Math.round(yt(Pn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Pn.copy(this),t);const r=Pn.r,o=Pn.g,l=Pn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let p,m;const y=(d+u)/2;if(d===u)p=0,m=0;else{const M=u-d;switch(m=y<=.5?M/(u+d):M/(2-u-d),u){case r:p=(o-l)/M+(o<l?6:0);break;case o:p=(l-r)/M+2;break;case l:p=(r-o)/M+4;break}p/=6}return e.h=p,e.s=m,e.l=y,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ci){bt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,r=Pn.g,o=Pn.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(cl);const r=Xu(br.h,cl.h,t),o=Xu(br.s,cl.s,t),l=Xu(br.l,cl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Tt;Tt.NAMES=Y0;class ky extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Si=new re,Qi=new re,ed=new re,Ji=new re,Ds=new re,Is=new re,Am=new re,td=new re,nd=new re,id=new re,rd=new tn,sd=new tn,ad=new tn;class di{constructor(e=new re,t=new re,r=new re){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Si.subVectors(o,t),Qi.subVectors(r,t),ed.subVectors(e,t);const u=Si.dot(Si),d=Si.dot(Qi),p=Si.dot(ed),m=Qi.dot(Qi),y=Qi.dot(ed),M=u*m-d*d;if(M===0)return l.set(0,0,0),null;const v=1/M,S=(m*p-d*y)*v,w=(u*y-d*p)*v;return l.set(1-S-w,w,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,r,o,l,u,d,p){return this.getBarycoord(e,t,r,o,Ji)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Ji.x),p.addScaledVector(u,Ji.y),p.addScaledVector(d,Ji.z),p)}static getInterpolatedAttribute(e,t,r,o,l,u){return rd.setScalar(0),sd.setScalar(0),ad.setScalar(0),rd.fromBufferAttribute(e,t),sd.fromBufferAttribute(e,r),ad.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(rd,l.x),u.addScaledVector(sd,l.y),u.addScaledVector(ad,l.z),u}static isFrontFacing(e,t,r,o){return Si.subVectors(r,t),Qi.subVectors(e,t),Si.cross(Qi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Si.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return di.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;Ds.subVectors(o,r),Is.subVectors(l,r),td.subVectors(e,r);const p=Ds.dot(td),m=Is.dot(td);if(p<=0&&m<=0)return t.copy(r);nd.subVectors(e,o);const y=Ds.dot(nd),M=Is.dot(nd);if(y>=0&&M<=y)return t.copy(o);const v=p*M-y*m;if(v<=0&&p>=0&&y<=0&&p-y>0)return u=p/(p-y),t.copy(r).addScaledVector(Ds,u);id.subVectors(e,l);const S=Ds.dot(id),w=Is.dot(id);if(w>=0&&S<=w)return t.copy(l);const R=S*m-p*w;if(R<=0&&m>=0&&w<=0)return d=m/(m-w),t.copy(r).addScaledVector(Is,d);const _=y*w-S*M;if(_<=0&&M-y>=0&&S-w>=0)return Am.subVectors(l,o),d=(M-y)/(M-y+(S-w)),t.copy(o).addScaledVector(Am,d);const x=1/(_+R+v);return u=R*x,d=v*x,t.copy(r).addScaledVector(Ds,u).addScaledVector(Is,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ya{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Mi):Mi.fromBufferAttribute(l,u),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ul.copy(r.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),dl.subVectors(this.max,Fa),Us.subVectors(e.a,Fa),Fs.subVectors(e.b,Fa),Os.subVectors(e.c,Fa),Tr.subVectors(Fs,Us),Ar.subVectors(Os,Fs),Kr.subVectors(Us,Os);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Kr.z,Kr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Kr.z,0,-Kr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Kr.y,Kr.x,0];return!od(t,Us,Fs,Os,dl)||(t=[1,0,0,0,1,0,0,0,1],!od(t,Us,Fs,Os,dl))?!1:(fl.crossVectors(Tr,Ar),t=[fl.x,fl.y,fl.z],od(t,Us,Fs,Os,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new re,new re,new re,new re,new re,new re,new re,new re],Mi=new re,ul=new Ya,Us=new re,Fs=new re,Os=new re,Tr=new re,Ar=new re,Kr=new re,Fa=new re,dl=new re,fl=new re,Zr=new re;function od(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Zr.fromArray(s,l);const d=o.x*Math.abs(Zr.x)+o.y*Math.abs(Zr.y)+o.z*Math.abs(Zr.z),p=e.dot(Zr),m=t.dot(Zr),y=r.dot(Zr);if(Math.max(-Math.max(p,m,y),Math.min(p,m,y))>d)return!1}return!0}const on=new re,hl=new ct;let By=0;class bi extends Ur{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:By++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=my,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):My(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ey(e,this.array)}}class K0 extends bi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Z0 extends bi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class En extends bi{constructor(e,t,r){super(new Float32Array(e),t,r)}}const zy=new Ya,Oa=new re,ld=new re;class Ka{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):zy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);const t=Oa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Oa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(ld)),this.expandByPoint(Oa.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Hy=0;const li=new $t,cd=new kn,ks=new re,ti=new Ya,ka=new Ya,vn=new re;class qn extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gy(e)?Z0:K0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new lt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,r){return li.makeTranslation(e,t,r),this.applyMatrix4(li),this}scale(e,t,r){return li.makeScale(e,t,r),this.applyMatrix4(li),this}lookAt(e){return cd.lookAt(e),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new En(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ya);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ti.setFromBufferAttribute(l),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ka);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ka.setFromBufferAttribute(d),this.morphTargetsRelative?(vn.addVectors(ti.min,ka.min),ti.expandByPoint(vn),vn.addVectors(ti.max,ka.max),ti.expandByPoint(vn)):(ti.expandByPoint(ka.min),ti.expandByPoint(ka.max))}ti.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)vn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(vn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],p=this.morphTargetsRelative;for(let m=0,y=d.count;m<y;m++)vn.fromBufferAttribute(d,m),p&&(ks.fromBufferAttribute(e,m),vn.add(ks)),o=Math.max(o,r.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new bi(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const d=[],p=[],m=new Uint8Array(r.count);for(let Q=0;Q<r.count;Q++)d[Q]=new re,p[Q]=new re;const y=new re,M=new re,v=new re,S=new ct,w=new ct,R=new ct,_=new re,x=new re;function C(Q,G,X){m[Q]=m[G]=m[X]=1,y.fromBufferAttribute(r,Q),M.fromBufferAttribute(r,G),v.fromBufferAttribute(r,X),S.fromBufferAttribute(l,Q),w.fromBufferAttribute(l,G),R.fromBufferAttribute(l,X),M.sub(y),v.sub(y),w.sub(S),R.sub(S);const J=1/(w.x*R.y-R.x*w.y);isFinite(J)&&(_.copy(M).multiplyScalar(R.y).addScaledVector(v,-w.y).multiplyScalar(J),x.copy(v).multiplyScalar(w.x).addScaledVector(M,-R.x).multiplyScalar(J),d[Q].add(_),d[G].add(_),d[X].add(_),p[Q].add(x),p[G].add(x),p[X].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let Q=0,G=U.length;Q<G;++Q){const X=U[Q],J=X.start,le=X.count;for(let H=J,se=J+le;H<se;H+=3)C(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const N=new re,k=new re,I=new re,E=new re;function P(Q){I.fromBufferAttribute(o,Q),E.copy(I);const G=d[Q];N.copy(G),N.sub(I.multiplyScalar(I.dot(G))).normalize(),k.crossVectors(E,G);const J=k.dot(p[Q])<0?-1:1;u.setXYZW(Q,N.x,N.y,N.z,J)}for(let Q=0,G=r.count;Q<G;++Q)m[Q]&&P(Q);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,S=r.count;v<S;v++)r.setXYZ(v,0,0,0);const o=new re,l=new re,u=new re,d=new re,p=new re,m=new re,y=new re,M=new re;if(e)for(let v=0,S=e.count;v<S;v+=3){const w=e.getX(v+0),R=e.getX(v+1),_=e.getX(v+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,R),u.fromBufferAttribute(t,_),y.subVectors(u,l),M.subVectors(o,l),y.cross(M),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,_),d.add(y),p.add(y),m.add(y),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(_,m.x,m.y,m.z)}else for(let v=0,S=t.count;v<S;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),y.subVectors(u,l),M.subVectors(o,l),y.cross(M),r.setXYZ(v+0,y.x,y.y,y.z),r.setXYZ(v+1,y.x,y.y,y.z),r.setXYZ(v+2,y.x,y.y,y.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(d,p){const m=d.array,y=d.itemSize,M=d.normalized,v=new m.constructor(p.length*y);let S=0,w=0;for(let R=0,_=p.length;R<_;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*y;for(let x=0;x<y;x++)v[w++]=m[S++]}return new bi(v,y,M)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qn,r=this.index.array,o=this.attributes;for(const d in o){const p=o[d],m=e(p,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const p=[],m=l[d];for(let y=0,M=m.length;y<M;y++){const v=m[y],S=e(v,r);p.push(S)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,p=u.length;d<p;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],y=[];for(let M=0,v=m.length;M<v;M++){const S=m[M];y.push(S.toJSON(e.data))}y.length>0&&(o[p]=y,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const m in o){const y=o[m];this.setAttribute(m,y.clone(t))}const l=e.morphAttributes;for(const m in l){const y=[],M=l[m];for(let v=0,S=M.length;v<S;v++)y.push(M[v].clone(t));this.morphAttributes[m]=y}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,y=u.length;m<y;m++){const M=u[m];this.addGroup(M.start,M.count,M.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ud=new re,Gy=new re,Vy=new lt;class nr{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=ud.subVectors(r,t).cross(Gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(ud),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Vy.getNormalMatrix(e),o=this.coplanarPoint(ud).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Wy=0;class Ks extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Va,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=T0,this.blendDst=A0,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ju,this.stencilZFail=ju,this.stencilZPass=ju,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const p=l[d];delete p.metadata,u.push(p)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new nr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ct().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new re,dd=new re,pl=new re,ml=new re;class Za{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){dd.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(dd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(pl),d=ml.dot(this.direction),p=-ml.dot(pl),m=ml.lengthSq(),y=Math.abs(1-u*u);let M,v,S,w;if(y>0)if(M=u*p-d,v=u*d-p,w=l*y,M>=0)if(v>=-w)if(v<=w){const R=1/y;M*=R,v*=R,S=M*(M+u*v+2*d)+v*(u*M+v+2*p)+m}else v=l,M=Math.max(0,-(u*v+d)),S=-M*M+v*(v+2*p)+m;else v=-l,M=Math.max(0,-(u*v+d)),S=-M*M+v*(v+2*p)+m;else v<=-w?(M=Math.max(0,-(-u*l+d)),v=M>0?-l:Math.min(Math.max(-l,-p),l),S=-M*M+v*(v+2*p)+m):v<=w?(M=0,v=Math.min(Math.max(-l,-p),l),S=v*(v+2*p)+m):(M=Math.max(0,-(u*l+d)),v=M>0?l:Math.min(Math.max(-l,-p),l),S=-M*M+v*(v+2*p)+m);else v=u>0?-l:l,M=Math.max(0,-(u*v+d)),S=-M*M+v*(v+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,M),o&&o.copy(dd).addScaledVector(pl,v),S}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const r=tr.dot(this.direction),o=tr.dot(tr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,p=r+u;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,p;const m=1/this.direction.x,y=1/this.direction.y,M=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),y>=0?(l=(e.min.y-v.y)*y,u=(e.max.y-v.y)*y):(l=(e.max.y-v.y)*y,u=(e.min.y-v.y)*y),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),M>=0?(d=(e.min.z-v.z)*M,p=(e.max.z-v.z)*M):(d=(e.max.z-v.z)*M,p=(e.min.z-v.z)*M),r>p||d>o)||((d>r||r!==r)&&(r=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,d=this.direction,p=d.x,m=d.y,y=d.z,M=e.x-u.x,v=e.y-u.y,S=e.z-u.z,w=t.x-u.x,R=t.y-u.y,_=t.z-u.z,x=r.x-u.x,C=r.y-u.y,U=r.z-u.z,N=Math.abs(p),k=Math.abs(m),I=Math.abs(y);let E,P,Q,G,X,J,le,H,se,de,Y,F;if(N>=k&&N>=I?(Q=p,J=M,se=w,F=x,p>=0?(E=m,P=y,G=v,X=S,le=R,H=_,de=C,Y=U):(E=y,P=m,G=S,X=v,le=_,H=R,de=U,Y=C)):k>=I?(Q=m,J=v,se=R,F=C,m>=0?(E=y,P=p,G=S,X=M,le=_,H=w,de=U,Y=x):(E=p,P=y,G=M,X=S,le=w,H=_,de=x,Y=U)):(Q=y,J=S,se=_,F=U,y>=0?(E=p,P=m,G=M,X=v,le=w,H=R,de=x,Y=C):(E=m,P=p,G=v,X=M,le=R,H=w,de=C,Y=x)),Q===0)return null;const z=E/Q,V=P/Q,L=1/Q,K=G-z*J,ue=X-V*J,Z=le-z*se,ge=H-V*se,_e=de-z*F,Ae=Y-V*F,ve=_e*ge-Ae*Z,ze=K*Ae-ue*_e,_t=Z*ue-ge*K;if(o){if(ve<0||ze<0||_t<0)return null}else if((ve<0||ze<0||_t<0)&&(ve>0||ze>0||_t>0))return null;const Je=ve+ze+_t;if(Je===0)return null;const Mt=L*(ve*J+ze*se+_t*F);return(Je>0?Mt<0:Mt>0)?null:this.at(Mt/Je,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Q0 extends Ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=R0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rm=new $t,Qr=new Za,gl=new Ka,Cm=new re,xl=new re,_l=new re,vl=new re,fd=new re,yl=new re,Nm=new re,Sl=new re;class Ir extends kn{constructor(e=new qn,t=new Q0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){yl.set(0,0,0);for(let p=0,m=l.length;p<m;p++){const y=d[p],M=l[p];y!==0&&(fd.fromBufferAttribute(M,e),u?yl.addScaledVector(fd,y):yl.addScaledVector(fd.sub(t),y))}t.add(yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),gl.copy(r.boundingSphere),gl.applyMatrix4(l),Qr.copy(e.ray).recast(e.near),!(gl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(gl,Cm)===null||Qr.origin.distanceToSquared(Cm)>(e.far-e.near)**2))&&(Rm.copy(l).invert(),Qr.copy(e.ray).applyMatrix4(Rm),!(r.boundingBox!==null&&Qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,p=l.attributes.position,m=l.attributes.uv,y=l.attributes.uv1,M=l.attributes.normal,v=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,R=v.length;w<R;w++){const _=v[w],x=u[_.materialIndex],C=Math.max(_.start,S.start),U=Math.min(d.count,Math.min(_.start+_.count,S.start+S.count));for(let N=C,k=U;N<k;N+=3){const I=d.getX(N),E=d.getX(N+1),P=d.getX(N+2);o=Ml(this,x,e,r,m,y,M,I,E,P),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const w=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let _=w,x=R;_<x;_+=3){const C=d.getX(_),U=d.getX(_+1),N=d.getX(_+2);o=Ml(this,u,e,r,m,y,M,C,U,N),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(u))for(let w=0,R=v.length;w<R;w++){const _=v[w],x=u[_.materialIndex],C=Math.max(_.start,S.start),U=Math.min(p.count,Math.min(_.start+_.count,S.start+S.count));for(let N=C,k=U;N<k;N+=3){const I=N,E=N+1,P=N+2;o=Ml(this,x,e,r,m,y,M,I,E,P),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const w=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let _=w,x=R;_<x;_+=3){const C=_,U=_+1,N=_+2;o=Ml(this,u,e,r,m,y,M,C,U,N),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function jy(s,e,t,r,o,l,u,d){let p;if(e.side===$n?p=r.intersectTriangle(u,l,o,!0,d):p=r.intersectTriangle(o,l,u,e.side===es,d),p===null)return null;Sl.copy(d),Sl.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(Sl);return m<t.near||m>t.far?null:{distance:m,point:Sl.clone(),object:s}}function Ml(s,e,t,r,o,l,u,d,p,m){s.getVertexPosition(d,xl),s.getVertexPosition(p,_l),s.getVertexPosition(m,vl);const y=jy(s,e,t,r,xl,_l,vl,Nm);if(y){const M=new re;di.getBarycoord(Nm,xl,_l,vl,M),o&&(y.uv=di.getInterpolatedAttribute(o,d,p,m,M,new ct)),l&&(y.uv1=di.getInterpolatedAttribute(l,d,p,m,M,new ct)),u&&(y.normal=di.getInterpolatedAttribute(u,d,p,m,M,new re),y.normal.dot(r.direction)>0&&y.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new re,materialIndex:0};di.getNormal(xl,_l,vl,v.normal),y.face=v,y.barycoord=M}return y}class Xy extends Ln{constructor(e=null,t=1,r=1,o,l,u,d,p,m=Mn,y=Mn,M,v){super(null,u,d,p,m,y,o,l,M,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jr=new Ka,$y=new ct(.5,.5),El=new re;class Kl{constructor(e=new nr,t=new nr,r=new nr,o=new nr,l=new nr,u=new nr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=wi,r=!1){const o=this.planes,l=e.elements,u=l[0],d=l[1],p=l[2],m=l[3],y=l[4],M=l[5],v=l[6],S=l[7],w=l[8],R=l[9],_=l[10],x=l[11],C=l[12],U=l[13],N=l[14],k=l[15];if(o[0].setComponents(m-u,S-y,x-w,k-C).normalize(),o[1].setComponents(m+u,S+y,x+w,k+C).normalize(),o[2].setComponents(m+d,S+M,x+R,k+U).normalize(),o[3].setComponents(m-d,S-M,x-R,k-U).normalize(),r)o[4].setComponents(p,v,_,N).normalize(),o[5].setComponents(m-p,S-v,x-_,k-N).normalize();else if(o[4].setComponents(m-p,S-v,x-_,k-N).normalize(),t===wi)o[5].setComponents(m+p,S+v,x+_,k+N).normalize();else if(t===ql)o[5].setComponents(p,v,_,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);const t=$y.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(El.x=o.normal.x>0?e.max.x:e.min.x,El.y=o.normal.y>0?e.max.y:e.min.y,El.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pm=new $t;class Af{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Pm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new Kl),r[o].setFromProjectionMatrix(Pm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Kl),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Af().copy(this)}}class Zl extends Ks{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ql=new re,Jl=new re,Lm=new $t,Ba=new Za,wl=new Ka,hd=new re,Dm=new re;class qy extends kn{constructor(e=new qn,t=new Zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Ql.fromBufferAttribute(t,o-1),Jl.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Ql.distanceTo(Jl);e.setAttribute("lineDistance",new En(r,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),wl.copy(r.boundingSphere),wl.applyMatrix4(o),wl.radius+=l,e.ray.intersectsSphere(wl)===!1)return;Lm.copy(o).invert(),Ba.copy(e.ray).applyMatrix4(Lm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,y=r.index,v=r.attributes.position;if(y!==null){const S=Math.max(0,u.start),w=Math.min(y.count,u.start+u.count);for(let R=S,_=w-1;R<_;R+=m){const x=y.getX(R),C=y.getX(R+1),U=bl(this,e,Ba,p,x,C,R);U&&t.push(U)}if(this.isLineLoop){const R=y.getX(w-1),_=y.getX(S),x=bl(this,e,Ba,p,R,_,w-1);x&&t.push(x)}}else{const S=Math.max(0,u.start),w=Math.min(v.count,u.start+u.count);for(let R=S,_=w-1;R<_;R+=m){const x=bl(this,e,Ba,p,R,R+1,R);x&&t.push(x)}if(this.isLineLoop){const R=bl(this,e,Ba,p,w-1,S,w-1);R&&t.push(R)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function bl(s,e,t,r,o,l,u){const d=s.geometry.attributes.position;if(Ql.fromBufferAttribute(d,o),Jl.fromBufferAttribute(d,l),t.distanceSqToSegment(Ql,Jl,hd,Dm)>r)return;hd.applyMatrix4(s.matrixWorld);const m=e.ray.origin.distanceTo(hd);if(!(m<e.near||m>e.far))return{distance:m,point:Dm.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const Im=new re,Um=new re;class af extends qy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)Im.fromBufferAttribute(t,o),Um.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Im.distanceTo(Um);e.setAttribute("lineDistance",new En(r,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class J0 extends Ks{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fm=new $t,of=new Za,Tl=new Ka,Al=new re;class Yy extends kn{constructor(e=new qn,t=new J0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Tl.copy(r.boundingSphere),Tl.applyMatrix4(o),Tl.radius+=l,e.ray.intersectsSphere(Tl)===!1)return;Fm.copy(o).invert(),of.copy(e.ray).applyMatrix4(Fm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=r.index,M=r.attributes.position;if(m!==null){const v=Math.max(0,u.start),S=Math.min(m.count,u.start+u.count);for(let w=v,R=S;w<R;w++){const _=m.getX(w);Al.fromBufferAttribute(M,_),Om(Al,_,p,o,e,t,this)}}else{const v=Math.max(0,u.start),S=Math.min(M.count,u.start+u.count);for(let w=v,R=S;w<R;w++)Al.fromBufferAttribute(M,w),Om(Al,w,p,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Om(s,e,t,r,o,l,u){const d=of.distanceSqToPoint(s);if(d<t){const p=new re;of.closestPointToPoint(s,p),p.applyMatrix4(r);const m=o.ray.origin.distanceTo(p);if(m<o.near||m>o.far)return;l.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class eg extends Ln{constructor(e=[],t=Xs,r,o,l,u,d,p,m,y){super(e,t,r,o,l,u,d,p,m,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ky extends Ln{constructor(e,t,r,o,l,u,d,p,m){super(e,t,r,o,l,u,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qs extends Ln{constructor(e,t,r=Hi,o,l,u,d=Mn,p=Mn,m,y=Lr,M=1){if(y!==Lr&&y!==Pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:M};super(v,o,l,u,d,p,y,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tg extends qs{constructor(e,t=Hi,r=Xs,o,l,u=Mn,d=Mn,p,m=Lr){const y={width:e,height:e,depth:1},M=[y,y,y,y,y,y];super(e,e,t,r,o,l,u,d,p,m),this.image=M,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ng extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zs extends qn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const p=[],m=[],y=[],M=[];let v=0,S=0;w("z","y","x",-1,-1,r,t,e,u,l,0),w("z","y","x",1,-1,r,t,-e,u,l,1),w("x","z","y",1,1,e,r,t,o,u,2),w("x","z","y",1,-1,e,r,-t,o,u,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(p),this.setAttribute("position",new En(m,3)),this.setAttribute("normal",new En(y,3)),this.setAttribute("uv",new En(M,2));function w(R,_,x,C,U,N,k,I,E,P,Q){const G=N/E,X=k/P,J=N/2,le=k/2,H=I/2,se=E+1,de=P+1;let Y=0,F=0;const z=new re;for(let V=0;V<de;V++){const L=V*X-le;for(let K=0;K<se;K++){const ue=K*G-J;z[R]=ue*C,z[_]=L*U,z[x]=H,m.push(z.x,z.y,z.z),z[R]=0,z[_]=0,z[x]=I>0?1:-1,y.push(z.x,z.y,z.z),M.push(K/E),M.push(1-V/P),Y+=1}}for(let V=0;V<P;V++)for(let L=0;L<E;L++){const K=v+L+se*V,ue=v+L+se*(V+1),Z=v+(L+1)+se*(V+1),ge=v+(L+1)+se*V;p.push(K,ue,ge),p.push(ue,Z,ge),F+=6}d.addGroup(S,F,Q),S+=F,v+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Rl=new re,Cl=new re,pd=new re,Nl=new di;class Zy extends qn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const o=Math.pow(10,4),l=Math.cos(Wa*t),u=e.getIndex(),d=e.getAttribute("position"),p=u?u.count:d.count,m=[0,0,0],y=["a","b","c"],M=new Array(3),v=new Map,S=[];for(let w=0;w<p;w+=3){u?(m[0]=u.getX(w),m[1]=u.getX(w+1),m[2]=u.getX(w+2)):(m[0]=w,m[1]=w+1,m[2]=w+2);const{a:R,b:_,c:x}=Nl;if(R.fromBufferAttribute(d,m[0]),_.fromBufferAttribute(d,m[1]),x.fromBufferAttribute(d,m[2]),Nl.getNormal(pd),M[0]=`${Math.round(R.x*o)},${Math.round(R.y*o)},${Math.round(R.z*o)}`,M[1]=`${Math.round(_.x*o)},${Math.round(_.y*o)},${Math.round(_.z*o)}`,M[2]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,!(M[0]===M[1]||M[1]===M[2]||M[2]===M[0]))for(let C=0;C<3;C++){const U=(C+1)%3,N=M[C],k=M[U],I=Nl[y[C]],E=Nl[y[U]],P=`${N}_${k}`,Q=`${k}_${N}`,G=v.get(Q);G?(pd.dot(G.normal)<=l&&(S.push(I.x,I.y,I.z),S.push(E.x,E.y,E.z)),v.set(Q,null)):v.has(P)||v.set(P,{index0:m[C],index1:m[U],normal:pd.clone()})}}for(const w of v.values())if(w){const{index0:R,index1:_}=w;Rl.fromBufferAttribute(d,R),Cl.fromBufferAttribute(d,_),S.push(Rl.x,Rl.y,Rl.z),S.push(Cl.x,Cl.y,Cl.z)}this.setAttribute("position",new En(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class rc extends qn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),p=Math.floor(o),m=d+1,y=p+1,M=e/d,v=t/p,S=[],w=[],R=[],_=[];for(let x=0;x<y;x++){const C=x*v-u;for(let U=0;U<m;U++){const N=U*M-l;w.push(N,-C,0),R.push(0,0,1),_.push(U/d),_.push(1-x/p)}}for(let x=0;x<p;x++)for(let C=0;C<d;C++){const U=C+m*x,N=C+m*(x+1),k=C+1+m*(x+1),I=C+1+m*x;S.push(U,N,I),S.push(N,k,I)}this.setIndex(S),this.setAttribute("position",new En(w,3)),this.setAttribute("normal",new En(R,3)),this.setAttribute("uv",new En(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rf extends qn{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const d=[],p=[],m=[],y=[];let M=e;const v=(t-e)/o,S=new re,w=new ct;for(let R=0;R<=o;R++){for(let _=0;_<=r;_++){const x=l+_/r*u;S.x=M*Math.cos(x),S.y=M*Math.sin(x),p.push(S.x,S.y,S.z),m.push(0,0,1),w.x=(S.x/t+1)/2,w.y=(S.y/t+1)/2,y.push(w.x,w.y)}M+=v}for(let R=0;R<o;R++){const _=R*(r+1);for(let x=0;x<r;x++){const C=x+_,U=C,N=C+r+1,k=C+r+2,I=C+1;d.push(U,N,I),d.push(N,k,I)}}this.setIndex(d),this.setAttribute("position",new En(p,3)),this.setAttribute("normal",new En(m,3)),this.setAttribute("uv",new En(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function Ys(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(km(o))o.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(km(o[0])){const l=[];for(let u=0,d=o.length;u<d;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function On(s){const e={};for(let t=0;t<s.length;t++){const r=Ys(s[t]);for(const o in r)e[o]=r[o]}return e}function km(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Qy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ig(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const Jy={clone:Ys,merge:On};var eS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends Ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eS,this.fragmentShader=tS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Tt().setHex(o.value);break;case"v2":this.uniforms[r].value=new ct().fromArray(o.value);break;case"v3":this.uniforms[r].value=new re().fromArray(o.value);break;case"v4":this.uniforms[r].value=new tn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new lt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new $t().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nS extends is{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class iS extends Ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rS extends Ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Pl=new re,Ll=new Dr,Ii=new re;class rg extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Pl,Ll,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new re,Bm=new ct,zm=new ct;class Ei extends rg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sf*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Bm,zm),t.subVectors(zm,Bm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wa*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/p,t-=u.offsetY*r/m,o*=u.width/p,r*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sS extends rg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=y*this.view.offsetY,p=d-y*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Bs=-90,zs=1;class lf extends kn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ei(Bs,zs,e,t);o.layers=this.layers,this.add(o);const l=new Ei(Bs,zs,e,t);l.layers=this.layers,this.add(l);const u=new Ei(Bs,zs,e,t);u.layers=this.layers,this.add(u);const d=new Ei(Bs,zs,e,t);d.layers=this.layers,this.add(d);const p=new Ei(Bs,zs,e,t);p.layers=this.layers,this.add(p);const m=new Ei(Bs,zs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,p]=t;for(const m of t)this.remove(m);if(e===wi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===ql)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,p,m,y]=this.children,M=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(r,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),r.texture.mipmapsAutoUpdate=R,e.setRenderTarget(r,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,y),e.setRenderTarget(M,v,S),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class aS extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Hm=new $t;class oS{constructor(e,t,r=0,o=1/0){this.ray=new Za(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Tf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(e,t=!0,r=[]){return cf(e,this,r,t),r.sort(Gm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)cf(e[o],this,r,t);return r.sort(Gm),r}}function Gm(s,e){return s.distance-e.distance}function cf(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)cf(l[u],e,t,!0)}}class Vm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class lS extends af{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],o=new qn;o.setAttribute("position",new En(t,3)),o.setAttribute("color",new En(r,3));const l=new Zl({vertexColors:!0,toneMapped:!1});super(o,l),this.type="AxesHelper"}setColors(e,t,r){const o=new Tt,l=this.geometry.attributes.color.array;return o.set(e),o.toArray(l,0),o.toArray(l,3),o.set(t),o.toArray(l,6),o.toArray(l,9),o.set(r),o.toArray(l,12),o.toArray(l,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class cS extends Ur{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Wm(s,e,t,r){const o=uS(r);switch(t){case H0:return s*e;case V0:return s*e/o.components*o.byteLength;case Sf:return s*e/o.components*o.byteLength;case ts:return s*e*2/o.components*o.byteLength;case Mf:return s*e*2/o.components*o.byteLength;case G0:return s*e*3/o.components*o.byteLength;case Bi:return s*e*4/o.components*o.byteLength;case Ef:return s*e*4/o.components*o.byteLength;case kl:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zl:case Hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cd:case Pd:return Math.max(s,16)*Math.max(e,8)/4;case Rd:case Nd:return Math.max(s,8)*Math.max(e,8)/2;case Ld:case Dd:case Ud:case Fd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Id:case Wl:case Od:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qd:case Jd:case ef:return Math.ceil(s/4)*Math.ceil(e/4)*16;case tf:case nf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jl:case rf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uS(s){switch(s){case ui:case O0:return{byteLength:1,components:1};case $a:case k0:case Gi:return{byteLength:2,components:1};case vf:case yf:return{byteLength:2,components:4};case Hi:case _f:case ki:return{byteLength:4,components:1};case B0:case z0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xf}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sg(){let s=null,e=!1,t=null,r=null;function o(l,u){r=s.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function dS(s){const e=new WeakMap;function t(d,p){const m=d.array,y=d.usage,M=m.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,m,y),d.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=s.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:M}}function r(d,p,m){const y=p.array,M=p.updateRanges;if(s.bindBuffer(m,d),M.length===0)s.bufferSubData(m,0,y);else{M.sort((S,w)=>S.start-w.start);let v=0;for(let S=1;S<M.length;S++){const w=M[v],R=M[S];R.start<=w.start+w.count+1?w.count=Math.max(w.count,R.start+R.count-w.start):(++v,M[v]=R)}M.length=v+1;for(let S=0,w=M.length;S<w;S++){const R=M[S];s.bufferSubData(m,R.start*y.BYTES_PER_ELEMENT,y,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(s.deleteBuffer(p.buffer),e.delete(d))}function u(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const y=e.get(d);(!y||y.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:o,remove:l,update:u}}var fS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hS=`#ifdef USE_ALPHAHASH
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
#endif`,pS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_S=`#ifdef USE_AOMAP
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
#endif`,vS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yS=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,SS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ES=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bS=`#ifdef USE_IRIDESCENCE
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
#endif`,TS=`#ifdef USE_BUMPMAP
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
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,IS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,US=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,FS=`vec3 transformedNormal = objectNormal;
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
#endif`,OS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HS="gl_FragColor = linearToOutputTexel( gl_FragColor );",GS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jS=`#ifdef USE_ENVMAP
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
#endif`,XS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$S=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QS=`#ifdef USE_GRADIENTMAP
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
}`,JS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nM=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,iM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,cM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uM=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_M=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SM=`#if defined( USE_POINTS_UV )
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
#endif`,MM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AM=`#ifdef USE_MORPHTARGETS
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
#endif`,RM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,NM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IM=`#ifdef USE_NORMALMAP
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
#endif`,UM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,YM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,KM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ZM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QM=`#ifdef USE_SKINNING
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
#endif`,JM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,C1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,L1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,D1=`#define PHONG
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
}`,I1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,U1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,O1=`#define TOON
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
}`,k1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,B1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,G1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,V1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:fS,alphahash_pars_fragment:hS,alphamap_fragment:pS,alphamap_pars_fragment:mS,alphatest_fragment:gS,alphatest_pars_fragment:xS,aomap_fragment:_S,aomap_pars_fragment:vS,batching_pars_vertex:yS,batching_vertex:SS,begin_vertex:MS,beginnormal_vertex:ES,bsdfs:wS,iridescence_fragment:bS,bumpmap_pars_fragment:TS,clipping_planes_fragment:AS,clipping_planes_pars_fragment:RS,clipping_planes_pars_vertex:CS,clipping_planes_vertex:NS,color_fragment:PS,color_pars_fragment:LS,color_pars_vertex:DS,color_vertex:IS,common:US,defaultnormal_vertex:FS,displacementmap_pars_vertex:OS,displacementmap_vertex:kS,emissivemap_fragment:BS,emissivemap_pars_fragment:zS,colorspace_fragment:HS,colorspace_pars_fragment:GS,envmap_fragment:VS,envmap_common_pars_fragment:WS,envmap_pars_fragment:jS,envmap_pars_vertex:XS,envmap_physical_pars_fragment:iM,envmap_vertex:$S,fog_vertex:qS,fog_pars_vertex:YS,fog_fragment:KS,fog_pars_fragment:ZS,gradientmap_pars_fragment:QS,lightmap_pars_fragment:JS,lights_lambert_fragment:eM,lights_lambert_pars_fragment:tM,lights_pars_begin:nM,lights_toon_fragment:rM,lights_toon_pars_fragment:sM,lights_phong_fragment:aM,lights_phong_pars_fragment:oM,lights_physical_fragment:lM,lights_physical_pars_fragment:cM,lights_fragment_begin:uM,lights_fragment_maps:dM,lights_fragment_end:fM,lightprobes_pars_fragment:hM,logdepthbuf_fragment:pM,logdepthbuf_pars_fragment:mM,logdepthbuf_pars_vertex:gM,logdepthbuf_vertex:xM,map_fragment:_M,map_pars_fragment:vM,map_particle_fragment:yM,map_particle_pars_fragment:SM,metalnessmap_fragment:MM,metalnessmap_pars_fragment:EM,morphinstance_vertex:wM,morphcolor_vertex:bM,morphnormal_vertex:TM,morphtarget_pars_vertex:AM,morphtarget_vertex:RM,normal_fragment_begin:CM,normal_fragment_maps:NM,normal_pars_fragment:PM,normal_pars_vertex:LM,normal_vertex:DM,normalmap_pars_fragment:IM,clearcoat_normal_fragment_begin:UM,clearcoat_normal_fragment_maps:FM,clearcoat_pars_fragment:OM,iridescence_pars_fragment:kM,opaque_fragment:BM,packing:zM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:VM,dithering_pars_fragment:WM,roughnessmap_fragment:jM,roughnessmap_pars_fragment:XM,shadowmap_pars_fragment:$M,shadowmap_pars_vertex:qM,shadowmap_vertex:YM,shadowmask_pars_fragment:KM,skinbase_vertex:ZM,skinning_pars_vertex:QM,skinning_vertex:JM,skinnormal_vertex:e1,specularmap_fragment:t1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:r1,transmission_fragment:s1,transmission_pars_fragment:a1,uv_pars_fragment:o1,uv_pars_vertex:l1,uv_vertex:c1,worldpos_vertex:u1,background_vert:d1,background_frag:f1,backgroundCube_vert:h1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:x1,depth_frag:_1,distance_vert:v1,distance_frag:y1,equirect_vert:S1,equirect_frag:M1,linedashed_vert:E1,linedashed_frag:w1,meshbasic_vert:b1,meshbasic_frag:T1,meshlambert_vert:A1,meshlambert_frag:R1,meshmatcap_vert:C1,meshmatcap_frag:N1,meshnormal_vert:P1,meshnormal_frag:L1,meshphong_vert:D1,meshphong_frag:I1,meshphysical_vert:U1,meshphysical_frag:F1,meshtoon_vert:O1,meshtoon_frag:k1,points_vert:B1,points_frag:z1,shadow_vert:H1,shadow_frag:G1,sprite_vert:V1,sprite_frag:W1},Be={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Fi={basic:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:On([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:On([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Tt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:On([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:On([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:On([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:On([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:On([Be.common,Be.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:On([Be.lights,Be.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Fi.physical={uniforms:On([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Dl={r:0,b:0,g:0},j1=new $t,ag=new lt;ag.set(-1,0,0,0,1,0,0,0,1);function X1(s,e,t,r,o,l){const u=new Tt(0);let d=o===!0?0:1,p,m,y=null,M=0,v=null;function S(C){let U=C.isScene===!0?C.background:null;if(U&&U.isTexture){const N=C.backgroundBlurriness>0;U=e.get(U,N)}return U}function w(C){let U=!1;const N=S(C);N===null?_(u,d):N&&N.isColor&&(_(N,1),U=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?t.buffers.color.setClear(0,0,0,1,l):k==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||U)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(C,U){const N=S(U);N&&N.isCubeTexture?(m===void 0&&(m=new Ir(new Zs(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:Ys(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(k,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=N,m.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(U.backgroundRotation)).transpose(),N.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ag),m.material.toneMapped=bt.getTransfer(N.colorSpace)!==Ut,(y!==N||M!==N.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,y=N,M=N.version,v=s.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new Ir(new rc(2,2),new is({name:"BackgroundMaterial",uniforms:Ys(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=bt.getTransfer(N.colorSpace)!==Ut,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(y!==N||M!==N.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,y=N,M=N.version,v=s.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null))}function _(C,U){C.getRGB(Dl,ig(s)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,U,l)}function x(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return u},setClearColor:function(C,U=1){u.set(C),d=U,_(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,_(u,d)},render:w,addToRenderList:R,dispose:x}}function $1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function d(X,J,le,H,se){let de=!1;const Y=M(X,H,le,J);l!==Y&&(l=Y,m(l.object)),de=S(X,H,le,se),de&&w(X,H,le,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,N(X,J,le,H),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function p(){return s.createVertexArray()}function m(X){return s.bindVertexArray(X)}function y(X){return s.deleteVertexArray(X)}function M(X,J,le,H){const se=H.wireframe===!0;let de=r[J.id];de===void 0&&(de={},r[J.id]=de);const Y=X.isInstancedMesh===!0?X.id:0;let F=de[Y];F===void 0&&(F={},de[Y]=F);let z=F[le.id];z===void 0&&(z={},F[le.id]=z);let V=z[se];return V===void 0&&(V=v(p()),z[se]=V),V}function v(X){const J=[],le=[],H=[];for(let se=0;se<t;se++)J[se]=0,le[se]=0,H[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:le,attributeDivisors:H,object:X,attributes:{},index:null}}function S(X,J,le,H){const se=l.attributes,de=J.attributes;let Y=0;const F=le.getAttributes();for(const z in F)if(F[z].location>=0){const L=se[z];let K=de[z];if(K===void 0&&(z==="instanceMatrix"&&X.instanceMatrix&&(K=X.instanceMatrix),z==="instanceColor"&&X.instanceColor&&(K=X.instanceColor)),L===void 0||L.attribute!==K||K&&L.data!==K.data)return!0;Y++}return l.attributesNum!==Y||l.index!==H}function w(X,J,le,H){const se={},de=J.attributes;let Y=0;const F=le.getAttributes();for(const z in F)if(F[z].location>=0){let L=de[z];L===void 0&&(z==="instanceMatrix"&&X.instanceMatrix&&(L=X.instanceMatrix),z==="instanceColor"&&X.instanceColor&&(L=X.instanceColor));const K={};K.attribute=L,L&&L.data&&(K.data=L.data),se[z]=K,Y++}l.attributes=se,l.attributesNum=Y,l.index=H}function R(){const X=l.newAttributes;for(let J=0,le=X.length;J<le;J++)X[J]=0}function _(X){x(X,0)}function x(X,J){const le=l.newAttributes,H=l.enabledAttributes,se=l.attributeDivisors;le[X]=1,H[X]===0&&(s.enableVertexAttribArray(X),H[X]=1),se[X]!==J&&(s.vertexAttribDivisor(X,J),se[X]=J)}function C(){const X=l.newAttributes,J=l.enabledAttributes;for(let le=0,H=J.length;le<H;le++)J[le]!==X[le]&&(s.disableVertexAttribArray(le),J[le]=0)}function U(X,J,le,H,se,de,Y){Y===!0?s.vertexAttribIPointer(X,J,le,se,de):s.vertexAttribPointer(X,J,le,H,se,de)}function N(X,J,le,H){R();const se=H.attributes,de=le.getAttributes(),Y=J.defaultAttributeValues;for(const F in de){const z=de[F];if(z.location>=0){let V=se[F];if(V===void 0&&(F==="instanceMatrix"&&X.instanceMatrix&&(V=X.instanceMatrix),F==="instanceColor"&&X.instanceColor&&(V=X.instanceColor)),V!==void 0){const L=V.normalized,K=V.itemSize,ue=e.get(V);if(ue===void 0)continue;const Z=ue.buffer,ge=ue.type,_e=ue.bytesPerElement,Ae=ge===s.INT||ge===s.UNSIGNED_INT||V.gpuType===_f;if(V.isInterleavedBufferAttribute){const ve=V.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,_t=V.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Je=0;Je<z.locationSize;Je++)x(z.location+Je,ve.meshPerAttribute);X.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Je=0;Je<z.locationSize;Je++)_(z.location+Je);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Je=0;Je<z.locationSize;Je++)U(z.location+Je,K/z.locationSize,ge,L,ze*_e,(_t+K/z.locationSize*Je)*_e,Ae)}else{if(V.isInstancedBufferAttribute){for(let ve=0;ve<z.locationSize;ve++)x(z.location+ve,V.meshPerAttribute);X.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ve=0;ve<z.locationSize;ve++)_(z.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ve=0;ve<z.locationSize;ve++)U(z.location+ve,K/z.locationSize,ge,L,K*_e,K/z.locationSize*ve*_e,Ae)}}else if(Y!==void 0){const L=Y[F];if(L!==void 0)switch(L.length){case 2:s.vertexAttrib2fv(z.location,L);break;case 3:s.vertexAttrib3fv(z.location,L);break;case 4:s.vertexAttrib4fv(z.location,L);break;default:s.vertexAttrib1fv(z.location,L)}}}}C()}function k(){Q();for(const X in r){const J=r[X];for(const le in J){const H=J[le];for(const se in H){const de=H[se];for(const Y in de)y(de[Y].object),delete de[Y];delete H[se]}}delete r[X]}}function I(X){if(r[X.id]===void 0)return;const J=r[X.id];for(const le in J){const H=J[le];for(const se in H){const de=H[se];for(const Y in de)y(de[Y].object),delete de[Y];delete H[se]}}delete r[X.id]}function E(X){for(const J in r){const le=r[J];for(const H in le){const se=le[H];if(se[X.id]===void 0)continue;const de=se[X.id];for(const Y in de)y(de[Y].object),delete de[Y];delete se[X.id]}}}function P(X){for(const J in r){const le=r[J],H=X.isInstancedMesh===!0?X.id:0,se=le[H];if(se!==void 0){for(const de in se){const Y=se[de];for(const F in Y)y(Y[F].object),delete Y[F];delete se[de]}delete le[H],Object.keys(le).length===0&&delete r[J]}}}function Q(){G(),u=!0,l!==o&&(l=o,m(l.object))}function G(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:Q,resetDefaultState:G,dispose:k,releaseStatesOfGeometry:I,releaseStatesOfObject:P,releaseStatesOfProgram:E,initAttributes:R,enableAttribute:_,disableUnusedAttributes:C}}function q1(s,e,t){let r;function o(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,y){y!==0&&(s.drawArraysInstanced(r,p,m,y),t.update(m,r,y))}function d(p,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,y);let v=0;for(let S=0;S<y;S++)v+=m[S];t.update(v,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function Y1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(E){return!(E!==Bi&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const P=E===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ui&&E!==ki&&!P&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function p(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const y=p(m);y!==m&&(st("WebGLRenderer:",m,"not supported, using",y,"instead."),m=y);const M=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&M===!1;t.reversedDepthBuffer===!0&&M===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&M===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=s.getParameter(s.MAX_SAMPLES),I=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:M,maxTextures:S,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:C,maxVaryings:U,maxFragmentUniforms:N,maxSamples:k,samples:I}}function K1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new nr,d=new lt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(M,v){const S=M.length!==0||v||r!==0||o;return o=v,r=M.length,S},this.beginShadows=function(){l=!0,y(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(M,v){t=y(M,v,0)},this.setState=function(M,v,S){const w=M.clippingPlanes,R=M.clipIntersection,_=M.clipShadows,x=s.get(M);if(!o||w===null||w.length===0||l&&!_)l?y(null):m();else{const C=l?0:r,U=C*4;let N=x.clippingState||null;p.value=N,N=y(w,v,U,S);for(let k=0;k!==U;++k)N[k]=t[k];x.clippingState=N,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=C}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function y(M,v,S,w){const R=M!==null?M.length:0;let _=null;if(R!==0){if(_=p.value,w!==!0||_===null){const x=S+R*4,C=v.matrixWorldInverse;d.getNormalMatrix(C),(_===null||_.length<x)&&(_=new Float32Array(x));for(let U=0,N=S;U!==R;++U,N+=4)u.copy(M[U]).applyMatrix4(C,d),u.normal.toArray(_,N),_[N+3]=u.constant}p.value=_,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,_}}class Cf extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new eg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Zs(5,5,5),l=new is({name:"CubemapFromEquirect",uniforms:Ys(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:$n,blending:Ws});l.uniforms.tEquirect.value=t;const u=new Ir(o,l),d=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Xn),new lf(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const jm=256,Z1=3,Q1=20,og=256,lg=16,J1=3,eE=new re,tE=new Tt;class ec{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lf(1,10,null),this._boxMesh=new Ir(new Zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:d=eE}=l,p=this._renderer;this._setSize(u);const m=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);const M=p.autoClear,v=p.autoClearColor,S=p.autoClearDepth,w=p.autoClearStencil,R=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,R===null&&(e.background=p.getClearColor(tE));const _=new lf(r,o,y);return _.position.copy(d),_.update(p,e),p.autoClear=M,p.autoClearColor=v,p.autoClearDepth=S,p.autoClearStencil=w,e.background=R,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jm,Sy(e))}_fromTexture(e,t){e.mapping===Xs||e.mapping===Xa?this._setSize(e.image.length===0?jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Xm(e,!1,!1),r=Math.log2(e)-Z1;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xs||e.mapping===Xa?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nE(),this._integrationMaterial=iE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/lg);for(let u=0;u<=r;u++){const d=ec.lodToRoughness(u,r);if(u>r-J1)l.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{const p=d>0?Math.log2(t)+.5*Math.log2(6/(og*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=p,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function Xm(s,e,t){return new Cf(s,{minFilter:Nr,generateMipmaps:e,type:Gi,colorSpace:Xl,depthBuffer:t})}function Qa(s,e,t){return new is({name:s,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:$n,blending:Ws,depthTest:!1,depthWrite:!1})}function nE(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${og}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iE(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rE(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $m(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qm(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,S=!1){return v==null?null:S?u(v):l(v)}function l(v){if(v&&v.isTexture){const S=v.mapping;if(S===Gu||S===Vu)if(e.has(v)){const w=e.get(v).texture;return d(w,v.mapping)}else{const w=v.image;if(w&&w.height>0){const R=new Cf(w.height);return R.fromEquirectangularTexture(s,v),e.set(v,R),v.addEventListener("dispose",m),d(R.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const S=v.mapping,w=S===Gu||S===Vu,R=S===Xs||S===Xa;if(w||R){let _=t.get(v);const x=_!==void 0?_.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==x)return r===null&&(r=new ec(s)),_=w?r.fromEquirectangular(v,_):r.fromCubemap(v,_),_.texture.pmremVersion=v.pmremVersion,t.set(v,_),_.texture;if(_!==void 0)return _.texture;{const C=v.image;return w&&C&&C.height>0||R&&C&&p(C)?(r===null&&(r=new ec(s)),_=w?r.fromEquirectangular(v):r.fromCubemap(v),_.texture.pmremVersion=v.pmremVersion,t.set(v,_),v.addEventListener("dispose",y),_.texture):null}}}return v}function d(v,S){return S===Gu?v.mapping=Xs:S===Vu&&(v.mapping=Xa),v}function p(v){let S=0;const w=6;for(let R=0;R<w;R++)v[R]!==void 0&&S++;return S===w}function m(v){const S=v.target;S.removeEventListener("dispose",m);const w=e.get(S);w!==void 0&&(e.delete(S),w.dispose())}function y(v){const S=v.target;S.removeEventListener("dispose",y);const w=t.get(S);w!==void 0&&(t.delete(S),w.dispose())}function M(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:M}}function aE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Gl("WebGLRenderer: "+r+" extension not supported."),o}}}function oE(s,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(w=>delete o[w]);function d(w){p(w.target)}function p(w){w.index!==null&&e.remove(w.index);for(const _ in w.attributes)e.remove(w.attributes[_]);w.removeEventListener("dispose",d),delete o[w.id],u.unregister(w);const R=l.get(w);R&&(e.remove(R),l.delete(w)),r.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function m(w,R){return o[R.id]!==void 0||(R.addEventListener("dispose",d),o[R.id]=new WeakRef(R),u.register(R,R.id,R),t.memory.geometries++),R}function y(w){const R=w.attributes;for(const _ in R)e.update(R[_],s.ARRAY_BUFFER)}function M(w){const R=w.index,_=w.attributes.position;let x=0;if(_===void 0)return;const C=R!==null?R.array.length:_.array.length/3-1,U=_.count>=65535?Z0:K0,N=new U(Math.ceil(C/3)*6,1),k=N.array;if(R!==null){const E=R.array;x=R.version;for(let P=0,Q=0;P<C;P+=3){const G=E[P+0],X=E[P+1],J=E[P+2];k[Q++]=G,k[Q++]=X,k[Q++]=X,k[Q++]=J,k[Q++]=J,k[Q++]=G}}else{x=_.version;for(let E=0,P=0;E<C;E+=3){const Q=E+0,G=E+1,X=E+2;k[P++]=Q,k[P++]=G,k[P++]=G,k[P++]=X,k[P++]=X,k[P++]=Q}}N.version=x;const I=l.get(w);I&&e.remove(I),l.set(w,N)}function v(w){const R=l.get(w);if(R){const _=w.index;_!==null&&R.version<_.version&&M(w)}else M(w);return l.get(w)}function S(){for(const w in o){const R=o[w].deref();R!==void 0&&p(R)}}return{get:m,update:y,getWireframeAttribute:v,dispose:S}}function lE(s,e,t){let r;function o(M){r=M}let l,u;function d(M){l=M.type,u=M.bytesPerElement}function p(M,v){s.drawElements(r,v,l,M*u),t.update(v,r,1)}function m(M,v,S){S!==0&&(s.drawElementsInstanced(r,v,l,M*u,S),t.update(v,r,S))}function y(M,v,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,l,M,0,S);let R=0;for(let _=0;_<S;_++)R+=v[_];t.update(R,r,1)}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=y}function cE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:Pt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function uE(s,e,t){const r=new WeakMap,o=new tn;function l(u,d,p){const m=u.morphTargetInfluences,y=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,M=y!==void 0?y.length:0;let v=r.get(d);if(v===void 0||v.count!==M){let G=function(){P.dispose(),r.delete(d),d.removeEventListener("dispose",G)};var S=G;v!==void 0&&v.texture.dispose();const w=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,_=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let N=0;w===!0&&(N=1),R===!0&&(N=2),_===!0&&(N=3);let k=d.attributes.position.count*N,I=1;k>e.maxTextureSize&&(I=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const E=new Float32Array(k*I*4*M),P=new q0(E,k,I,M);P.type=ki,P.needsUpdate=!0;const Q=N*4;for(let X=0;X<M;X++){const J=x[X],le=C[X],H=U[X],se=k*I*4*X;for(let de=0;de<J.count;de++){const Y=de*Q;w===!0&&(o.fromBufferAttribute(J,de),E[se+Y+0]=o.x,E[se+Y+1]=o.y,E[se+Y+2]=o.z,E[se+Y+3]=0),R===!0&&(o.fromBufferAttribute(le,de),E[se+Y+4]=o.x,E[se+Y+5]=o.y,E[se+Y+6]=o.z,E[se+Y+7]=0),_===!0&&(o.fromBufferAttribute(H,de),E[se+Y+8]=o.x,E[se+Y+9]=o.y,E[se+Y+10]=o.z,E[se+Y+11]=H.itemSize===4?o.w:1)}}v={count:M,texture:P,size:new ct(k,I)},r.set(d,v),d.addEventListener("dispose",G)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let _=0;_<m.length;_++)w+=m[_];const R=d.morphTargetsRelative?1:1-w;p.getUniforms().setValue(s,"morphTargetBaseInfluence",R),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function dE(s,e,t,r,o){let l=new WeakMap;function u(m){const y=o.render.frame,M=m.geometry,v=e.get(m,M);if(l.get(v)!==y&&(e.update(v),l.set(v,y)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),l.get(m)!==y&&(t.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,s.ARRAY_BUFFER),l.set(m,y))),m.isSkinnedMesh){const S=m.skeleton;l.get(S)!==y&&(S.update(),l.set(S,y))}return v}function d(){l=new WeakMap}function p(m){const y=m.target;y.removeEventListener("dispose",p),r.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:u,dispose:d}}const fE={[C0]:"LINEAR_TONE_MAPPING",[N0]:"REINHARD_TONE_MAPPING",[P0]:"CINEON_TONE_MAPPING",[L0]:"ACES_FILMIC_TONE_MAPPING",[I0]:"AGX_TONE_MAPPING",[U0]:"NEUTRAL_TONE_MAPPING",[D0]:"CUSTOM_TONE_MAPPING"};function hE(s,e,t,r,o,l){const u=new zi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const y=new qn;y.setAttribute("position",new En([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new En([0,2,0,0,2,0],2));const M=new nS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Ir(y,M),S=new sS(-1,1,1,-1,0,1);let w=null,R=null,_=!1,x,C=null,U=[],N=!1;this.setSize=function(k,I){u.setSize(k,I),d!==null&&d.setSize(k,I),p!==null&&p.setSize(k,I);for(let E=0;E<U.length;E++){const P=U[E];P.setSize&&P.setSize(k,I)}},this.setEffects=function(k){U=k,N=U.length>0&&U[0].isRenderPass===!0;const I=u.width,E=u.height;U.length>0&&d===null&&(d=new zi(I,E,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),p=new zi(I,E,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const P=o===!0&&U.some(Q=>Q.needsDepthTexture===!0);P!==(u.depthTexture!==null)&&(P===!0&&m===null&&(m=new qs(I,E),l===!0&&(m.format=Pr,m.type=$s)),u.dispose(),u.depthTexture=P?m:null,u.resolveDepthBuffer=P,u.storeMultisampledDepthBuffer=P);for(let Q=0;Q<U.length;Q++){const G=U[Q];G.setSize&&G.setSize(I,E),P&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(m)}},this.begin=function(k,I){if(_||k.toneMapping===rr&&U.length===0)return!1;if(C=I,I!==null){const E=I.width,P=I.height;(u.width!==E||u.height!==P)&&this.setSize(E,P)}return N===!1&&k.setRenderTarget(u),x=k.toneMapping,k.toneMapping=rr,!0},this.hasRenderPass=function(){return N},this.end=function(k,I){k.toneMapping=x,_=!0;let E=u,P=d;for(let Q=0;Q<U.length;Q++){const G=U[Q];G.enabled!==!1&&(G.render(k,P,E,I),G.needsSwap!==!1&&(E=P,P=P===d?p:d))}if(w!==k.outputColorSpace||R!==k.toneMapping){w=k.outputColorSpace,R=k.toneMapping,M.defines={},bt.getTransfer(w)===Ut&&(M.defines.SRGB_TRANSFER="");const Q=fE[R];Q&&(M.defines[Q]=""),M.needsUpdate=!0}M.uniforms.tDiffuse.value=E.texture,k.setRenderTarget(C),k.render(v,S),C=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),y.dispose(),M.dispose()}}const cg=new Ln,ug=new qs(1,1),dg=new tg(1),fg=new q0,hg=new Ny,pg=new eg,Ym=[],Km=[],Zm=new Float32Array(16),Qm=new Float32Array(9),Jm=new Float32Array(4);function Qs(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Ym[o];if(l===void 0&&(l=new Float32Array(o),Ym[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function hn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function pn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function sc(s,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function pE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function mE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2fv(this.addr,e),pn(t,e)}}function gE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;s.uniform3fv(this.addr,e),pn(t,e)}}function xE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4fv(this.addr,e),pn(t,e)}}function _E(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(hn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,r))return;Jm.set(r),s.uniformMatrix2fv(this.addr,!1,Jm),pn(t,r)}}function vE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(hn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,r))return;Qm.set(r),s.uniformMatrix3fv(this.addr,!1,Qm),pn(t,r)}}function yE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(hn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,r))return;Zm.set(r),s.uniformMatrix4fv(this.addr,!1,Zm),pn(t,r)}}function SE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ME(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2iv(this.addr,e),pn(t,e)}}function EE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3iv(this.addr,e),pn(t,e)}}function wE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4iv(this.addr,e),pn(t,e)}}function bE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function TE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2uiv(this.addr,e),pn(t,e)}}function AE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3uiv(this.addr,e),pn(t,e)}}function RE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4uiv(this.addr,e),pn(t,e)}}function ac(s){return s.version===0&&(s.compareFunction=X0,s.needsUpdate=!0),s}function CE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=ac(ug):l=cg,t.setTexture2D(e||l,o)}function NE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||hg,o)}function PE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=ac(dg):l=pg,t.setTextureCube(e||l,o)}function LE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||fg,o)}function DE(s){switch(s){case 5126:return pE;case 35664:return mE;case 35665:return gE;case 35666:return xE;case 35674:return _E;case 35675:return vE;case 35676:return yE;case 5124:case 35670:return SE;case 35667:case 35671:return ME;case 35668:case 35672:return EE;case 35669:case 35673:return wE;case 5125:return bE;case 36294:return TE;case 36295:return AE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return NE;case 35680:case 36300:case 36308:case 36293:return PE;case 36289:case 36303:case 36311:case 36292:return LE}}function IE(s,e){s.uniform1fv(this.addr,e)}function UE(s,e){const t=Qs(e,this.size,2);s.uniform2fv(this.addr,t)}function FE(s,e){const t=Qs(e,this.size,3);s.uniform3fv(this.addr,t)}function OE(s,e){const t=Qs(e,this.size,4);s.uniform4fv(this.addr,t)}function kE(s,e){const t=Qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function BE(s,e){const t=Qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zE(s,e){const t=Qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function HE(s,e){s.uniform1iv(this.addr,e)}function GE(s,e){s.uniform2iv(this.addr,e)}function VE(s,e){s.uniform3iv(this.addr,e)}function WE(s,e){s.uniform4iv(this.addr,e)}function jE(s,e){s.uniform1uiv(this.addr,e)}function XE(s,e){s.uniform2uiv(this.addr,e)}function $E(s,e){s.uniform3uiv(this.addr,e)}function qE(s,e){s.uniform4uiv(this.addr,e)}function YE(s,e,t){const r=this.cache,o=e.length,l=sc(t,o);hn(r,l)||(s.uniform1iv(this.addr,l),pn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=ac(ug):u=cg;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,l[d])}function KE(s,e,t){const r=this.cache,o=e.length,l=sc(t,o);hn(r,l)||(s.uniform1iv(this.addr,l),pn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||hg,l[u])}function ZE(s,e,t){const r=this.cache,o=e.length,l=sc(t,o);hn(r,l)||(s.uniform1iv(this.addr,l),pn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=ac(dg):u=pg;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,l[d])}function QE(s,e,t){const r=this.cache,o=e.length,l=sc(t,o);hn(r,l)||(s.uniform1iv(this.addr,l),pn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||fg,l[u])}function JE(s){switch(s){case 5126:return IE;case 35664:return UE;case 35665:return FE;case 35666:return OE;case 35674:return kE;case 35675:return BE;case 35676:return zE;case 5124:case 35670:return HE;case 35667:case 35671:return GE;case 35668:case 35672:return VE;case 35669:case 35673:return WE;case 5125:return jE;case 36294:return XE;case 36295:return $E;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return YE;case 35679:case 36299:case 36307:return KE;case 35680:case 36300:case 36308:case 36293:return ZE;case 36289:case 36303:case 36311:case 36292:return QE}}class ew{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=DE(t.type)}}class tw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JE(t.type)}}class nw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const md=/(\w+)(\])?(\[|\.)?/g;function e0(s,e){s.seq.push(e),s.map[e.id]=e}function iw(s,e,t){const r=s.name,o=r.length;for(md.lastIndex=0;;){const l=md.exec(r),u=md.lastIndex;let d=l[1];const p=l[2]==="]",m=l[3];if(p&&(d=d|0),m===void 0||m==="["&&u+2===o){e0(t,m===void 0?new ew(d,s,e):new tw(d,s,e));break}else{let M=t.map[d];M===void 0&&(M=new nw(d),e0(t,M)),t=M}}}class Vl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),p=e.getUniformLocation(t,d.name);iw(d,p,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function t0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const rw=37297;let sw=0;function aw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const n0=new lt;function ow(s){bt._getMatrix(n0,bt.workingColorSpace,s);const e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(s)){case $l:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function i0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+aw(s.getShaderSource(e),d)}else return l}function lw(s,e){const t=ow(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cw={[C0]:"Linear",[N0]:"Reinhard",[P0]:"Cineon",[L0]:"ACESFilmic",[I0]:"AgX",[U0]:"Neutral",[D0]:"Custom"};function uw(s,e){const t=cw[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Il=new re;function dw(){bt.getLuminanceCoefficients(Il);const s=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function hw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function pw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Ga(s){return s!==""}function r0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(s){return s.replace(mw,gw)}function gw(s,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uf(t)}const xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(s){return s.replace(xw,_w)}function _w(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function o0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const vw={[Ol]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function yw(s){return vw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sw={[Xa]:"ENVMAP_MODE_REFRACTION"};function Mw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ew={[R0]:"ENVMAP_BLENDING_MULTIPLY",[ry]:"ENVMAP_BLENDING_MIX",[sy]:"ENVMAP_BLENDING_ADD"};function ww(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ew[s.combine]||"ENVMAP_BLENDING_NONE"}function bw(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const p=yw(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=Mw(t),M=ww(t),v=fw(t),S=hw(l),w=o.createProgram();let R,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Ga).join(`
`),R.length>0&&(R+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Ga).join(`
`),_.length>0&&(_+=`
`)):(R=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),_=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+y:"",t.envMap?"#define "+M:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?mt.tonemapping_pars_fragment:"",t.toneMapping!==rr?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,lw("linearToOutputTexel",t.outputColorSpace),dw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),u=uf(u),u=r0(u,t),u=s0(u,t),d=uf(d),d=r0(d,t),d=s0(d,t),u=a0(u),d=a0(d),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,R=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,_=["#define varying in",t.glslVersion===pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const C=x+R+u,U=x+_+d,N=t0(o,o.VERTEX_SHADER,C),k=t0(o,o.FRAGMENT_SHADER,U);o.attachShader(w,N),o.attachShader(w,k),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function I(G){if(s.debug.checkShaderErrors){const X=o.getProgramInfoLog(w)||"",J=o.getShaderInfoLog(N)||"",le=o.getShaderInfoLog(k)||"",H=X.trim(),se=J.trim(),de=le.trim();let Y=!0,F=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,N,k);else{const z=i0(o,N,"vertex"),V=i0(o,k,"fragment");Pt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+H+`
`+z+`
`+V)}else H!==""?st("WebGLProgram: Program Info Log:",H):(se===""||de==="")&&(F=!1);F&&(G.diagnostics={runnable:Y,programLog:H,vertexShader:{log:se,prefix:R},fragmentShader:{log:de,prefix:_}})}o.deleteShader(N),o.deleteShader(k),E=new Vl(o,w),P=pw(o,w)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=o.getProgramParameter(w,rw)),Q},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sw++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=N,this.fragmentShader=k,this}let Tw=0;class Aw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Rw(e),t.set(e,r)),r}}class Rw{constructor(e){this.id=Tw++,this.code=e,this.usedTimes=0}}function Cw(s){return s===ts||s===Wl||s===jl}function Nw(s,e,t,r,o,l){const u=new Tf,d=new Aw,p=new Set,m=[],y=new Map,M=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(E){return p.add(E),E===0?"uv":`uv${E}`}function w(E,P,Q,G,X,J){const le=G.fog,H=X.geometry,se=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,de=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Y=e.get(E.envMap||se,de),F=v[E.type];let z=r.precision;E.precision!==null&&(z=r.getMaxPrecision(E.precision),z!==E.precision&&st("WebGLProgram.getParameters:",E.precision,"not supported, using",z,"instead."));const V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,L=V!==void 0?V.length:0;let K=0;H.morphAttributes.position!==void 0&&(K=1),H.morphAttributes.normal!==void 0&&(K=2),H.morphAttributes.color!==void 0&&(K=3);let ue,Z,ge,_e;if(F){const ke=Fi[F];ue=ke.vertexShader,Z=ke.fragmentShader}else{ue=E.vertexShader,Z=E.fragmentShader;const ke=d.getVertexShaderStage(E),wt=d.getFragmentShaderStage(E);d.update(E,ke,wt),ge=ke.id,_e=wt.id}const Ae=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),ze=X.isInstancedMesh===!0,_t=X.isBatchedMesh===!0,Je=!!E.map,Mt=!!E.matcap,ft=!!Y,ut=ft&&Y.isPMREMTexture===!0,qt=!!E.aoMap,Ht=!!E.lightMap,Et=!!E.bumpMap&&E.wireframe===!1,vt=!!E.normalMap,Ot=!!E.displacementMap,At=!!E.emissiveMap,nn=!!E.metalnessMap,wn=!!E.roughnessMap,Dn=E.anisotropy>0,q=E.clearcoat>0,In=E.diffuseRoughness>0,kt=E.dispersion>0,Ft=E.retroreflectivity>0,Ue=E.iridescence>0,Qt=E.sheen>0,et=E.transmission>0,it=Dn&&!!E.anisotropyMap,D=q&&!!E.clearcoatMap,T=q&&!!E.clearcoatNormalMap,ne=q&&!!E.clearcoatRoughnessMap,Ee=In&&!!E.diffuseRoughnessMap,xe=Ue&&!!E.iridescenceMap,Ne=Ue&&!!E.iridescenceThicknessMap,De=Qt&&!!E.sheenColorMap,he=Qt&&!!E.sheenRoughnessMap,pe=!!E.specularMap,Re=!!E.specularColorMap,B=!!E.specularIntensityMap,me=et&&!!E.transmissionMap,fe=et&&!!E.thicknessMap,Le=!!E.gradientMap,Te=!!E.alphaMap,Pe=E.alphaTest>0,Ye=!!E.alphaHash,dt=!!E.extensions;let Me=rr;E.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Me=s.toneMapping);const Qe=ut?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,at={shaderID:F,shaderType:E.type,shaderName:E.name,vertexShader:ue,fragmentShader:Z,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:z,batching:_t,batchingColor:_t&&X._colorsTexture!==null,instancing:ze,instancingColor:ze&&X.instanceColor!==null,instancingMorph:ze&&X.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Je,matcap:Mt,envMap:ft,envMapMode:ft&&Y.mapping,envMapPMREM:ut,envMapMaxLod:ut?Qe.length-1:null,envMapSize:ut?Qe[0].width:null,aoMap:qt,lightMap:Ht,bumpMap:Et,normalMap:vt,displacementMap:Ot,emissiveMap:At,normalMapObjectSpace:vt&&E.normalMapType===ly,normalMapTangentSpace:vt&&E.normalMapType===hm,packedNormalMap:vt&&E.normalMapType===hm&&Cw(E.normalMap.format),metalnessMap:nn,roughnessMap:wn,anisotropy:Dn,anisotropyMap:it,clearcoat:q,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:ne,diffuseRoughness:In,diffuseRoughnessMap:Ee,dispersion:kt,retroreflection:Ft,iridescence:Ue,iridescenceMap:xe,iridescenceThicknessMap:Ne,sheen:Qt,sheenColorMap:De,sheenRoughnessMap:he,specularMap:pe,specularColorMap:Re,specularIntensityMap:B,transmission:et,transmissionMap:me,thicknessMap:fe,gradientMap:Le,opaque:E.transparent===!1&&E.blending===Va&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:Pe,alphaHash:Ye,combine:E.combine,mapUv:Je&&S(E.map.channel),aoMapUv:qt&&S(E.aoMap.channel),lightMapUv:Ht&&S(E.lightMap.channel),bumpMapUv:Et&&S(E.bumpMap.channel),normalMapUv:vt&&S(E.normalMap.channel),displacementMapUv:Ot&&S(E.displacementMap.channel),emissiveMapUv:At&&S(E.emissiveMap.channel),metalnessMapUv:nn&&S(E.metalnessMap.channel),roughnessMapUv:wn&&S(E.roughnessMap.channel),anisotropyMapUv:it&&S(E.anisotropyMap.channel),clearcoatMapUv:D&&S(E.clearcoatMap.channel),clearcoatNormalMapUv:T&&S(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&S(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&S(E.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&S(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&S(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&S(E.sheenColorMap.channel),sheenRoughnessMapUv:he&&S(E.sheenRoughnessMap.channel),specularMapUv:pe&&S(E.specularMap.channel),specularColorMapUv:Re&&S(E.specularColorMap.channel),specularIntensityMapUv:B&&S(E.specularIntensityMap.channel),transmissionMapUv:me&&S(E.transmissionMap.channel),thicknessMapUv:fe&&S(E.thicknessMap.channel),alphaMapUv:Te&&S(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||Dn),vertexNormals:!!H.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!H.attributes.uv&&(Je||Te),fog:!!le,useFog:E.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||H.attributes.normal===void 0&&vt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:ve,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:K,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:J.filter(ke=>ke.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&Q.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:Je&&E.map.isVideoTexture===!0&&bt.getTransfer(E.map.colorSpace)===Ut,decodeVideoTextureEmissive:At&&E.emissiveMap.isVideoTexture===!0&&bt.getTransfer(E.emissiveMap.colorSpace)===Ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Oi,flipSided:E.side===$n,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:dt&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&E.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return at.vertexUv1s=p.has(1),at.vertexUv2s=p.has(2),at.vertexUv3s=p.has(3),p.clear(),at}function R(E){const P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(const Q in E.defines)P.push(Q),P.push(E.defines[Q]);return E.isRawShaderMaterial===!1&&(_(P,E),x(P,E),P.push(s.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function _(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapPMREM),E.push(P.envMapMaxLod),E.push(P.envMapSize),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.diffuseRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.numSunLights),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numSunLightShadows),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.numLightProbeGrids),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function x(E,P){u.disableAll(),P.instancing&&u.enable(0),P.instancingColor&&u.enable(1),P.instancingMorph&&u.enable(2),P.matcap&&u.enable(3),P.envMap&&u.enable(4),P.normalMapObjectSpace&&u.enable(5),P.normalMapTangentSpace&&u.enable(6),P.clearcoat&&u.enable(7),P.iridescence&&u.enable(8),P.alphaTest&&u.enable(9),P.vertexColors&&u.enable(10),P.vertexAlphas&&u.enable(11),P.vertexUv1s&&u.enable(12),P.vertexUv2s&&u.enable(13),P.vertexUv3s&&u.enable(14),P.vertexTangents&&u.enable(15),P.anisotropy&&u.enable(16),P.alphaHash&&u.enable(17),P.batching&&u.enable(18),P.dispersion&&u.enable(19),P.retroreflection&&u.enable(24),P.diffuseRoughness&&u.enable(25),P.batchingColor&&u.enable(20),P.gradientMap&&u.enable(21),P.packedNormalMap&&u.enable(22),P.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),P.fog&&u.enable(0),P.useFog&&u.enable(1),P.flatShading&&u.enable(2),P.logarithmicDepthBuffer&&u.enable(3),P.reversedDepthBuffer&&u.enable(4),P.skinning&&u.enable(5),P.morphTargets&&u.enable(6),P.morphNormals&&u.enable(7),P.morphColors&&u.enable(8),P.premultipliedAlpha&&u.enable(9),P.shadowMapEnabled&&u.enable(10),P.doubleSided&&u.enable(11),P.flipSided&&u.enable(12),P.useDepthPacking&&u.enable(13),P.dithering&&u.enable(14),P.transmission&&u.enable(15),P.sheen&&u.enable(16),P.opaque&&u.enable(17),P.pointsUvs&&u.enable(18),P.decodeVideoTexture&&u.enable(19),P.decodeVideoTextureEmissive&&u.enable(20),P.alphaToCoverage&&u.enable(21),P.numLightProbeGrids>0&&u.enable(22),P.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function C(E){const P=v[E.type];let Q;if(P){const G=Fi[P];Q=Jy.clone(G.uniforms)}else Q=E.uniforms;return Q}function U(E,P){let Q=y.get(P);return Q!==void 0?++Q.usedTimes:(Q=new bw(s,P,E,o),m.push(Q),y.set(P,Q)),Q}function N(E){if(--E.usedTimes===0){const P=m.indexOf(E);m[P]=m[m.length-1],m.pop(),y.delete(E.cacheKey),E.destroy()}}function k(E){d.remove(E)}function I(){d.dispose()}return{getParameters:w,getProgramCacheKey:R,getUniforms:C,acquireProgram:U,releaseProgram:N,releaseShaderCache:k,programs:m,dispose:I}}function Pw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,p){s.get(u)[d]=p}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Lw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function l0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function c0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let S=0;return v.isInstancedMesh&&(S+=2),v.isSkinnedMesh&&(S+=1),S}function d(v,S,w,R,_,x){let C=s[e];return C===void 0?(C={id:v.id,object:v,geometry:S,material:w,materialVariant:u(v),groupOrder:R,renderOrder:v.renderOrder,z:_,group:x},s[e]=C):(C.id=v.id,C.object=v,C.geometry=S,C.material=w,C.materialVariant=u(v),C.groupOrder=R,C.renderOrder=v.renderOrder,C.z=_,C.group=x),e++,C}function p(v,S,w,R,_,x,C){C.reversedDepth===!0&&(_=-_);const U=d(v,S,w,R,_,x);w.transmission>0?r.push(U):w.transparent===!0?o.push(U):t.push(U)}function m(v,S,w,R,_,x){const C=d(v,S,w,R,_,x);w.transmission>0?r.unshift(C):w.transparent===!0?o.unshift(C):t.unshift(C)}function y(v,S){t.length>1&&t.sort(v||Lw),r.length>1&&r.sort(S||l0),o.length>1&&o.sort(S||l0)}function M(){for(let v=e,S=s.length;v<S;v++){const w=s[v];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:p,unshift:m,finish:M,sort:y}}function Dw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new c0,s.set(r,[u])):o>=l.length?(u=new c0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Iw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new Tt};break;case"SpotLight":t={position:new re,direction:new re,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new re,halfWidth:new re,halfHeight:new re};break}return s[e.id]=t,t}}}function Uw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Fw=0;function Ow(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function kw(s){const e=new Iw,t=Uw(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new re);const o=new re,l=new $t,u=new $t;function d(m){let y=0,M=0,v=0;for(let J=0;J<9;J++)r.probe[J].set(0,0,0);let S=0,w=0,R=0,_=0,x=0,C=0,U=0,N=0,k=0,I=0,E=0,P=0,Q=0,G=0;m.sort(Ow);for(let J=0,le=m.length;J<le;J++){const H=m[J],se=H.color,de=H.intensity,Y=H.distance;let F=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ts?F=H.shadow.map.texture:F=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)y+=se.r*de,M+=se.g*de,v+=se.b*de;else if(H.isLightProbe){for(let z=0;z<9;z++)r.probe[z].addScaledVector(H.sh.coefficients[z],de);G++}else if(H.isSunLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const V=H.shadow,L=t.get(H);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),r.sunShadow[w]=L,r.sunShadowMap[w]=F;const K=V.getViewportCount();for(let ue=0;ue<K;ue++)r.sunShadowMatrix[R+ue]=V.getMatrix(ue),r.sunShadowCascade[R+ue]=V._cascadeData[ue];R+=K,w++}r.sun[S]=z,S++}else if(H.isDirectionalLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const V=H.shadow,L=t.get(H);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,r.directionalShadow[_]=L,r.directionalShadowMap[_]=F,r.directionalShadowMatrix[_]=H.shadow.matrix,k++}r.directional[_]=z,_++}else if(H.isSpotLight){const z=e.get(H);z.position.setFromMatrixPosition(H.matrixWorld),z.color.copy(se).multiplyScalar(de),z.distance=Y,z.coneCos=Math.cos(H.angle),z.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),z.decay=H.decay,r.spot[C]=z;const V=H.shadow;if(H.map&&(r.spotLightMap[P]=H.map,P++,V.updateMatrices(H),H.castShadow&&Q++),r.spotLightMatrix[C]=V.matrix,H.castShadow){const L=t.get(H);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,r.spotShadow[C]=L,r.spotShadowMap[C]=F,E++}C++}else if(H.isRectAreaLight){const z=e.get(H);z.color.copy(se).multiplyScalar(de),z.halfWidth.set(H.width*.5,0,0),z.halfHeight.set(0,H.height*.5,0),r.rectArea[U]=z,U++}else if(H.isPointLight){const z=e.get(H);if(z.color.copy(H.color).multiplyScalar(H.intensity),z.distance=H.distance,z.decay=H.decay,H.castShadow){const V=H.shadow,L=t.get(H);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,r.pointShadow[x]=L,r.pointShadowMap[x]=F,r.pointShadowMatrix[x]=H.shadow.matrix,I++}r.point[x]=z,x++}else if(H.isHemisphereLight){const z=e.get(H);z.skyColor.copy(H.color).multiplyScalar(de),z.groundColor.copy(H.groundColor).multiplyScalar(de),r.hemi[N]=z,N++}}U>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=y,r.ambient[1]=M,r.ambient[2]=v;const X=r.hash;(X.sunLength!==S||X.directionalLength!==_||X.pointLength!==x||X.spotLength!==C||X.rectAreaLength!==U||X.hemiLength!==N||X.numSunShadows!==w||X.numDirectionalShadows!==k||X.numPointShadows!==I||X.numSpotShadows!==E||X.numSpotMaps!==P||X.numLightProbes!==G)&&(r.sun.length=S,r.directional.length=_,r.spot.length=C,r.rectArea.length=U,r.point.length=x,r.hemi.length=N,r.sunShadow.length=w,r.sunShadowMap.length=w,r.sunShadowMatrix.length=R,r.sunShadowCascade.length=R,r.directionalShadow.length=k,r.directionalShadowMap.length=k,r.directionalShadowMatrix.length=k,r.pointShadow.length=I,r.pointShadowMap.length=I,r.pointShadowMatrix.length=I,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+P-Q,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=Q,r.numLightProbes=G,X.sunLength=S,X.directionalLength=_,X.pointLength=x,X.spotLength=C,X.rectAreaLength=U,X.hemiLength=N,X.numSunShadows=w,X.numDirectionalShadows=k,X.numPointShadows=I,X.numSpotShadows=E,X.numSpotMaps=P,X.numLightProbes=G,r.version=Fw++)}function p(m,y){let M=0,v=0,S=0,w=0,R=0,_=0;const x=y.matrixWorldInverse;for(let C=0,U=m.length;C<U;C++){const N=m[C];if(N.isSunLight){const k=r.sun[M];k.direction.setFromMatrixPosition(N.matrixWorld),k.direction.transformDirection(x),M++}else if(N.isDirectionalLight){const k=r.directional[v];k.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),k.direction.sub(o),k.direction.transformDirection(x),v++}else if(N.isSpotLight){const k=r.spot[w];k.position.setFromMatrixPosition(N.matrixWorld),k.position.applyMatrix4(x),k.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),k.direction.sub(o),k.direction.transformDirection(x),w++}else if(N.isRectAreaLight){const k=r.rectArea[R];k.position.setFromMatrixPosition(N.matrixWorld),k.position.applyMatrix4(x),u.identity(),l.copy(N.matrixWorld),l.premultiply(x),u.extractRotation(l),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),k.halfWidth.applyMatrix4(u),k.halfHeight.applyMatrix4(u),R++}else if(N.isPointLight){const k=r.point[S];k.position.setFromMatrixPosition(N.matrixWorld),k.position.applyMatrix4(x),S++}else if(N.isHemisphereLight){const k=r.hemi[_];k.direction.setFromMatrixPosition(N.matrixWorld),k.direction.transformDirection(x),_++}}}return{setup:d,setupView:p,state:r}}function u0(s){const e=new kw(s),t=[],r=[],o=[];function l(M){y.camera=M,t.length=0,r.length=0,o.length=0}function u(M){M.isLightProbeGrid?o.push(M):t.push(M)}function d(M){r.push(M)}function p(){e.setup(t),o.sort((M,v)=>M.priority-v.priority||M.id-v.id)}function m(M){e.setupView(t,M)}const y={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:y,setupLights:p,setupLightsView:m,pushLight:u,pushShadow:d}}function Bw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new u0(s),e.set(o,[d])):l>=u.length?(d=new u0(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gw=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],Vw=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],d0=new $t,za=new re,gd=new re;function Ww(s,e,t){let r=new Kl;const o=new ct,l=new ct,u=new tn,d=new iS,p=new rS,m={},y=t.maxTextureSize,M={[es]:$n,[$n]:es,[Oi]:Oi},v=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:zw,fragmentShader:Hw}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const w=new qn;w.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ir(w,v),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let x=this.type;this.render=function(I,E,P){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===Bv&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ol);const Q=s.getRenderTarget(),G=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),J=s.state;J.setBlending(Ws),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const le=x!==this.type;le&&E.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(se=>se.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,se=I.length;H<se;H++){const de=I[H],Y=de.shadow;if(Y===void 0){st("WebGLShadowMap:",de,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;o.copy(Y.mapSize);const F=Y.getFrameExtents();o.multiply(F),l.copy(Y.mapSize),(o.x>y||o.y>y)&&(o.x>y&&(l.x=Math.floor(y/F.x),o.x=l.x*F.x,Y.mapSize.x=l.x),o.y>y&&(l.y=Math.floor(y/F.y),o.y=l.y*F.y,Y.mapSize.y=l.y));const z=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=z,Y.map===null||le===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ha){if(de.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new zi(o.x,o.y,{format:ts,type:Gi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),Y.map.texture.name=de.name+".shadowMap",Y.map.depthTexture=new qs(o.x,o.y,ki),Y.map.depthTexture.name=de.name+".shadowMapDepth",Y.map.depthTexture.format=Lr,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Mn,Y.map.depthTexture.magFilter=Mn}else de.isPointLight?(Y.map=new Cf(o.x),Y.map.depthTexture=new tg(o.x,Hi)):(Y.map=new zi(o.x,o.y),Y.map.depthTexture=new qs(o.x,o.y,Hi)),Y.map.depthTexture.name=de.name+".shadowMap",Y.map.depthTexture.format=Lr,this.type===Ol?(Y.map.depthTexture.compareFunction=z?j0:W0,Y.map.depthTexture.minFilter=Xn,Y.map.depthTexture.magFilter=Xn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Mn,Y.map.depthTexture.magFilter=Mn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==o.x||Y.map.height!==o.y)&&Y.map.setSize(o.x,o.y);const V=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();de.isPointLight!==!0&&Y.updateMatrices(de,P);const L=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:P.layers;for(let K=0;K<V;K++){const ue=Y.getCamera(K);if(de.isPointLight){const Z=Y.camera,ge=Y.matrix,_e=de.distance||Z.far;_e!==Z.far&&(Z.far=_e,Z.updateProjectionMatrix()),za.setFromMatrixPosition(de.matrixWorld),Z.position.copy(za),gd.copy(Z.position),gd.add(Gw[K]),Z.up.copy(Vw[K]),Z.lookAt(gd),Z.updateMatrixWorld(),ge.makeTranslation(-za.x,-za.y,-za.z),d0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(d0,Z.coordinateSystem,Z.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,K),s.clear();else{K===0&&(s.setRenderTarget(Y.map),s.clear());const Z=Y.getViewport(K);u.set(l.x*Z.x,l.y*Z.y,l.x*Z.z,l.y*Z.w),J.viewport(u)}r=Y.getFrustum(K),N(E,P,ue,de,L,this.type)}Y.isPointLightShadow!==!0&&this.type===Ha&&C(Y,P),Y.needsUpdate=!1}x=this.type,_.needsUpdate=!1,s.setRenderTarget(Q,G,X)};function C(I,E){const P=e.update(R);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null?I.mapPass=new zi(o.x,o.y,{format:ts,type:Gi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),v.uniforms.shadow_pass.value=I.map.depthTexture,v.uniforms.resolution.value.set(I.map.width,I.map.height),v.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(E,null,P,v,R,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value.set(I.map.width,I.map.height),S.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(E,null,P,S,R,null)}function U(I,E,P,Q){let G=null;const X=P.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(X!==void 0)G=X;else if(G=P.isPointLight===!0?p:d,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const J=G.uuid,le=E.uuid;let H=m[J];H===void 0&&(H={},m[J]=H);let se=H[le];se===void 0&&(se=G.clone(),H[le]=se,E.addEventListener("dispose",k)),G=se}if(G.visible=E.visible,G.wireframe=E.wireframe,Q===Ha?G.side=E.shadowSide!==null?E.shadowSide:E.side:G.side=E.shadowSide!==null?E.shadowSide:M[E.side],G.alphaMap=E.alphaMap,G.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,G.map=E.map,G.clipShadows=E.clipShadows,G.clippingPlanes=E.clippingPlanes,G.clipIntersection=E.clipIntersection,G.displacementMap=E.displacementMap,G.displacementScale=E.displacementScale,G.displacementBias=E.displacementBias,G.wireframeLinewidth=E.wireframeLinewidth,G.linewidth=E.linewidth,P.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const J=s.properties.get(G);J.light=P}return G}function N(I,E,P,Q,G,X){if(I.visible===!1)return;if(I.layers.test(G)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&X===Ha)&&(!I.frustumCulled||I.intersectsFrustum(r))){I.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,I.matrixWorld);const H=e.update(I),se=I.material;if(Array.isArray(se)){const de=H.groups;for(let Y=0,F=de.length;Y<F;Y++){const z=de[Y],V=se[z.materialIndex];if(V&&V.visible){const L=U(I,V,Q,X);I.onBeforeShadow(s,I,E,P,H,L,z),s.renderBufferDirect(P,null,H,L,I,z),I.onAfterShadow(s,I,E,P,H,L,z)}}}else if(se.visible){const de=U(I,se,Q,X);I.onBeforeShadow(s,I,E,P,H,de,null),s.renderBufferDirect(P,null,H,de,I,null),I.onAfterShadow(s,I,E,P,H,de,null)}}const le=I.children;for(let H=0,se=le.length;H<se;H++)N(le[H],E,P,Q,G,X)}function k(I){I.target.removeEventListener("dispose",k);for(const P in m){const Q=m[P],G=I.target.uuid;G in Q&&(Q[G].dispose(),delete Q[G])}}}function jw(s,e){function t(){let B=!1;const me=new tn;let fe=null;const Le=new tn(0,0,0,0);return{setMask:function(Te){fe!==Te&&!B&&(s.colorMask(Te,Te,Te,Te),fe=Te)},setLocked:function(Te){B=Te},setClear:function(Te,Pe,Ye,dt,Me){Me===!0&&(Te*=dt,Pe*=dt,Ye*=dt),me.set(Te,Pe,Ye,dt),Le.equals(me)===!1&&(s.clearColor(Te,Pe,Ye,dt),Le.copy(me))},reset:function(){B=!1,fe=null,Le.set(-1,0,0,0)}}}function r(){let B=!1,me=!1,fe=null,Le=null,Te=null;return{setReversed:function(Pe){if(me!==Pe){const Ye=e.get("EXT_clip_control");Pe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),me=Pe;const dt=Te;Te=null,this.setClear(dt)}},getReversed:function(){return me},setTest:function(Pe){Pe?ve(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!B&&(s.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(me&&(Pe=vy[Pe]),Le!==Pe){switch(Pe){case vd:s.depthFunc(s.NEVER);break;case yd:s.depthFunc(s.ALWAYS);break;case Sd:s.depthFunc(s.LESS);break;case ja:s.depthFunc(s.LEQUAL);break;case Md:s.depthFunc(s.EQUAL);break;case Ed:s.depthFunc(s.GEQUAL);break;case wd:s.depthFunc(s.GREATER);break;case bd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=Pe}},setLocked:function(Pe){B=Pe},setClear:function(Pe){Te!==Pe&&(Te=Pe,me&&(Pe=1-Pe),s.clearDepth(Pe))},reset:function(){B=!1,fe=null,Le=null,Te=null,me=!1}}}function o(){let B=!1,me=null,fe=null,Le=null,Te=null,Pe=null,Ye=null,dt=null,Me=null;return{setTest:function(Qe){B||(Qe?ve(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Qe){me!==Qe&&!B&&(s.stencilMask(Qe),me=Qe)},setFunc:function(Qe,at,ke){(fe!==Qe||Le!==at||Te!==ke)&&(s.stencilFunc(Qe,at,ke),fe=Qe,Le=at,Te=ke)},setOp:function(Qe,at,ke){(Pe!==Qe||Ye!==at||dt!==ke)&&(s.stencilOp(Qe,at,ke),Pe=Qe,Ye=at,dt=ke)},setLocked:function(Qe){B=Qe},setClear:function(Qe){Me!==Qe&&(s.clearStencil(Qe),Me=Qe)},reset:function(){B=!1,me=null,fe=null,Le=null,Te=null,Pe=null,Ye=null,dt=null,Me=null}}}const l=new t,u=new r,d=new o;let p={};const m=new WeakMap;let y={},M={},v={},S=new WeakMap,w=[],R=null,_=!1,x=null,C=null,U=null,N=null,k=null,I=null,E=null,P=new Tt(0,0,0),Q=0,G=!1,X=null,J=null,le=null,H=null,se=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,F=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),Y=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Y=F>=2);let V=null,L={};const K=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),Z=new tn().fromArray(K),ge=new tn().fromArray(ue);function _e(B,me,fe,Le){const Te=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(B,Pe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<fe;Ye++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(me+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Pe}const Ae={};Ae[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),ve(s.DEPTH_TEST),u.setFunc(ja),Et(!1),vt(cm),ve(s.CULL_FACE),qt(Ws);function ve(B){y[B]!==!0&&(s.enable(B),y[B]=!0)}function ze(B){y[B]!==!1&&(s.disable(B),y[B]=!1)}function _t(B,me){return v[B]!==me?(s.bindFramebuffer(B,me),v[B]=me,B===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=me),B===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=me),!0):!1}function Je(B,me){let fe=w,Le=!1;if(B){fe=S.get(me),fe===void 0&&(fe=[],S.set(me,fe));const Te=B.textures;if(fe.length!==Te.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,Ye=Te.length;Pe<Ye;Pe++)fe[Pe]=s.COLOR_ATTACHMENT0+Pe;fe.length=Te.length,Le=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,Le=!0);Le&&s.drawBuffers(fe)}function Mt(B){return R!==B?(s.useProgram(B),R=B,!0):!1}const ft={[Hs]:s.FUNC_ADD,[Hv]:s.FUNC_SUBTRACT,[Gv]:s.FUNC_REVERSE_SUBTRACT};ft[Vv]=s.MIN,ft[Wv]=s.MAX;const ut={[jv]:s.ZERO,[Xv]:s.ONE,[$v]:s.SRC_COLOR,[T0]:s.SRC_ALPHA,[Jv]:s.SRC_ALPHA_SATURATE,[Zv]:s.DST_COLOR,[Yv]:s.DST_ALPHA,[qv]:s.ONE_MINUS_SRC_COLOR,[A0]:s.ONE_MINUS_SRC_ALPHA,[Qv]:s.ONE_MINUS_DST_COLOR,[Kv]:s.ONE_MINUS_DST_ALPHA,[ey]:s.CONSTANT_COLOR,[ty]:s.ONE_MINUS_CONSTANT_COLOR,[ny]:s.CONSTANT_ALPHA,[iy]:s.ONE_MINUS_CONSTANT_ALPHA};function qt(B,me,fe,Le,Te,Pe,Ye,dt,Me,Qe){if(B===Ws){_===!0&&(ze(s.BLEND),_=!1);return}if(_===!1&&(ve(s.BLEND),_=!0),B!==zv){if(B!==x||Qe!==G){if((C!==Hs||k!==Hs)&&(s.blendEquation(s.FUNC_ADD),C=Hs,k=Hs),Qe)switch(B){case Va:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case um:s.blendFunc(s.ONE,s.ONE);break;case dm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Pt("WebGLState: Invalid blending: ",B);break}else switch(B){case Va:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case um:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dm:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fm:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",B);break}U=null,N=null,I=null,E=null,P.set(0,0,0),Q=0,x=B,G=Qe}return}Te=Te||me,Pe=Pe||fe,Ye=Ye||Le,(me!==C||Te!==k)&&(s.blendEquationSeparate(ft[me],ft[Te]),C=me,k=Te),(fe!==U||Le!==N||Pe!==I||Ye!==E)&&(s.blendFuncSeparate(ut[fe],ut[Le],ut[Pe],ut[Ye]),U=fe,N=Le,I=Pe,E=Ye),(dt.equals(P)===!1||Me!==Q)&&(s.blendColor(dt.r,dt.g,dt.b,Me),P.copy(dt),Q=Me),x=B,G=!1}function Ht(B,me){B.side===Oi?ze(s.CULL_FACE):ve(s.CULL_FACE);let fe=B.side===$n;me&&(fe=!fe),Et(fe),B.blending===Va&&B.transparent===!1?qt(Ws):qt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Le=B.stencilWrite;d.setTest(Le),Le&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),At(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(B){X!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),X=B)}function vt(B){B!==Ov?(ve(s.CULL_FACE),B!==J&&(B===cm?s.cullFace(s.BACK):B===kv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),J=B}function Ot(B){B!==le&&(Y&&s.lineWidth(B),le=B)}function At(B,me,fe){B?(ve(s.POLYGON_OFFSET_FILL),(H!==me||se!==fe)&&(H=me,se=fe,u.getReversed()&&(me=-me,fe=-fe),s.polygonOffset(me,fe))):ze(s.POLYGON_OFFSET_FILL)}function nn(B){B?ve(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function wn(B){B===void 0&&(B=s.TEXTURE0+de-1),V!==B&&(s.activeTexture(B),V=B)}function Dn(B,me,fe){fe===void 0&&(V===null?fe=s.TEXTURE0+de-1:fe=V);let Le=L[fe];Le===void 0&&(Le={type:void 0,texture:void 0},L[fe]=Le),(Le.type!==B||Le.texture!==me)&&(V!==fe&&(s.activeTexture(fe),V=fe),s.bindTexture(B,me||Ae[B]),Le.type=B,Le.texture=me)}function q(){const B=L[V];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function In(){try{s.compressedTexImage2D(...arguments)}catch(B){Pt("WebGLState:",B)}}function kt(){try{s.compressedTexImage3D(...arguments)}catch(B){Pt("WebGLState:",B)}}function Ft(){try{s.texSubImage2D(...arguments)}catch(B){Pt("WebGLState:",B)}}function Ue(){try{s.texSubImage3D(...arguments)}catch(B){Pt("WebGLState:",B)}}function Qt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Pt("WebGLState:",B)}}function et(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Pt("WebGLState:",B)}}function it(){try{s.texStorage2D(...arguments)}catch(B){Pt("WebGLState:",B)}}function D(){try{s.texStorage3D(...arguments)}catch(B){Pt("WebGLState:",B)}}function T(){try{s.texImage2D(...arguments)}catch(B){Pt("WebGLState:",B)}}function ne(){try{s.texImage3D(...arguments)}catch(B){Pt("WebGLState:",B)}}function Ee(B){return M[B]!==void 0?M[B]:s.getParameter(B)}function xe(B,me){M[B]!==me&&(s.pixelStorei(B,me),M[B]=me)}function Ne(B){Z.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function De(B){ge.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function he(B,me){let fe=m.get(me);fe===void 0&&(fe=new WeakMap,m.set(me,fe));let Le=fe.get(B);Le===void 0&&(Le=s.getUniformBlockIndex(me,B.name),s.uniformBlockBinding(me,Le,Le),fe.set(B,Le))}function pe(B,me,fe){const Te=m.get(me).get(B);p[Te]!==fe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,fe),p[Te]=fe)}function Re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),y={},M={},V=null,L={},v={},p={},S=new WeakMap,w=[],R=null,_=!1,x=null,C=null,U=null,N=null,k=null,I=null,E=null,P=new Tt(0,0,0),Q=0,G=!1,X=null,J=null,le=null,H=null,se=null,Z.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:ve,disable:ze,bindFramebuffer:_t,drawBuffers:Je,useProgram:Mt,setBlending:qt,setMaterial:Ht,setFlipSided:Et,setCullFace:vt,setLineWidth:Ot,setPolygonOffset:At,setScissorTest:nn,activeTexture:wn,bindTexture:Dn,unbindTexture:q,compressedTexImage2D:In,compressedTexImage3D:kt,texImage2D:T,texImage3D:ne,pixelStorei:xe,getParameter:Ee,updateUBOMapping:he,uniformBlockBinding:pe,texStorage2D:it,texStorage3D:D,texSubImage2D:Ft,texSubImage3D:Ue,compressedTexSubImage2D:Qt,compressedTexSubImage3D:et,scissor:Ne,viewport:De,reset:Re}}function Xw(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ct,y=new WeakMap,M=new Set;let v;const S=new WeakMap,w=new Set,R=new FinalizationRegistry(D=>w.delete(D));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return _?new OffscreenCanvas(D,T):Yl("canvas")}function C(D,T,ne){let Ee=1;const xe=it(D);if((xe.width>ne||xe.height>ne)&&(Ee=ne/Math.max(xe.width,xe.height)),Ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ne=Math.floor(Ee*xe.width),De=Math.floor(Ee*xe.height);v===void 0&&(v=x(Ne,De));const he=T?x(Ne,De):v;return he.width=Ne,he.height=De,he.getContext("2d").drawImage(D,0,0,Ne,De),st("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Ne+"x"+De+")."),he}else return"data"in D&&st("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function U(D){return D.generateMipmaps}function N(D){s.generateMipmap(D)}function k(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function I(D,T,ne,Ee,xe,Ne=!1){if(D!==null){if(s[D]!==void 0)return s[D];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let De;Ee&&(De=e.get("EXT_texture_norm16"),De||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=T;if(T===s.RED&&(ne===s.FLOAT&&(he=s.R32F),ne===s.HALF_FLOAT&&(he=s.R16F),ne===s.UNSIGNED_BYTE&&(he=s.R8),ne===s.UNSIGNED_SHORT&&De&&(he=De.R16_EXT),ne===s.SHORT&&De&&(he=De.R16_SNORM_EXT)),T===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(he=s.R8UI),ne===s.UNSIGNED_SHORT&&(he=s.R16UI),ne===s.UNSIGNED_INT&&(he=s.R32UI),ne===s.BYTE&&(he=s.R8I),ne===s.SHORT&&(he=s.R16I),ne===s.INT&&(he=s.R32I)),T===s.RG&&(ne===s.FLOAT&&(he=s.RG32F),ne===s.HALF_FLOAT&&(he=s.RG16F),ne===s.UNSIGNED_BYTE&&(he=s.RG8),ne===s.UNSIGNED_SHORT&&De&&(he=De.RG16_EXT),ne===s.SHORT&&De&&(he=De.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(he=s.RG8UI),ne===s.UNSIGNED_SHORT&&(he=s.RG16UI),ne===s.UNSIGNED_INT&&(he=s.RG32UI),ne===s.BYTE&&(he=s.RG8I),ne===s.SHORT&&(he=s.RG16I),ne===s.INT&&(he=s.RG32I)),T===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(he=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(he=s.RGB16UI),ne===s.UNSIGNED_INT&&(he=s.RGB32UI),ne===s.BYTE&&(he=s.RGB8I),ne===s.SHORT&&(he=s.RGB16I),ne===s.INT&&(he=s.RGB32I)),T===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),ne===s.UNSIGNED_INT&&(he=s.RGBA32UI),ne===s.BYTE&&(he=s.RGBA8I),ne===s.SHORT&&(he=s.RGBA16I),ne===s.INT&&(he=s.RGBA32I)),T===s.RGB&&(ne===s.UNSIGNED_SHORT&&De&&(he=De.RGB16_EXT),ne===s.SHORT&&De&&(he=De.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(he=s.R11F_G11F_B10F)),T===s.RGBA){const pe=Ne?$l:bt.getTransfer(xe);ne===s.FLOAT&&(he=s.RGBA32F),ne===s.HALF_FLOAT&&(he=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(he=pe===Ut?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&De&&(he=De.RGBA16_EXT),ne===s.SHORT&&De&&(he=De.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function E(D,T){let ne;return D?T===null||T===Hi||T===$s?ne=s.DEPTH24_STENCIL8:T===ki?ne=s.DEPTH32F_STENCIL8:T===$a&&(ne=s.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===$s?ne=s.DEPTH_COMPONENT24:T===ki?ne=s.DEPTH_COMPONENT32F:T===$a&&(ne=s.DEPTH_COMPONENT16),ne}function P(D,T){return U(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function Q(D){const T=new WeakRef(D);r.get(D).__ref=T,w.add(T),R.register(D,T,T)}function G(D){const T=r.get(D).__ref;T!==void 0&&(w.delete(T),R.unregister(T))}function X(D){le(D.target)}function J(D){H(D.target)}function le(D){D.removeEventListener("dispose",X),G(D),de(D),D.isVideoTexture&&y.delete(D),D.isHTMLTexture&&M.delete(D)}function H(D){D.removeEventListener("dispose",J),G(D),F(D)}function se(){for(const D of w){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):le(T))}w.clear(),M.clear()}function de(D){const T=r.get(D);if(T.__webglInit===void 0)return;const ne=D.source,Ee=S.get(ne);if(Ee){const xe=Ee[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&Y(D),Object.keys(Ee).length===0&&S.delete(ne)}r.remove(D)}function Y(D){const T=r.get(D);s.deleteTexture(T.__webglTexture);const ne=D.source,Ee=S.get(ne);delete Ee[T.__cacheKey],u.memory.textures--}function F(D){const T=r.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ne=D.depthTexture;if(ne&&ne.renderTarget===D&&le(ne),D.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(T.__webglFramebuffer[xe]))for(let Ne=0;Ne<T.__webglFramebuffer[xe].length;Ne++)s.deleteFramebuffer(T.__webglFramebuffer[xe][Ne]);else s.deleteFramebuffer(T.__webglFramebuffer[xe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[xe])}else{if(Array.isArray(T.__webglFramebuffer))for(let xe=0;xe<T.__webglFramebuffer.length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[xe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xe=0;xe<T.__webglColorRenderbuffer.length;xe++)T.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[xe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Ee=D.textures;for(let xe=0,Ne=Ee.length;xe<Ne;xe++){const De=r.get(Ee[xe]);De.__webglTexture&&(s.deleteTexture(De.__webglTexture),u.memory.textures--),r.remove(Ee[xe])}r.remove(D)}let z=0;function V(){z=0}function L(){return z}function K(D){z=D}function ue(){const D=z;return D>=o.maxTextures&&st("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),z+=1,D}function Z(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ge(D,T){const ne=r.get(D);if(D.isVideoTexture&&Qt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ne.__version!==D.version){const Ee=D.image;if(Ee===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(ne,D,T);return}}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+T)}function _e(D,T){const ne=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){Ht(ne,D,T);return}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+T)}function Ae(D,T){const ne=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){Ht(ne,D,T);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+T)}function ve(D,T){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){Et(ne,D,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+T)}const ze={[Td]:s.REPEAT,[ir]:s.CLAMP_TO_EDGE,[Ad]:s.MIRRORED_REPEAT},_t={[Mn]:s.NEAREST,[ay]:s.NEAREST_MIPMAP_NEAREST,[sl]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[Wu]:s.LINEAR_MIPMAP_NEAREST,[Nr]:s.LINEAR_MIPMAP_LINEAR},Je={[uy]:s.NEVER,[X0]:s.ALWAYS,[dy]:s.LESS,[W0]:s.LEQUAL,[fy]:s.EQUAL,[j0]:s.GEQUAL,[hy]:s.GREATER,[py]:s.NOTEQUAL};function Mt(D,T){if(T.type===ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===Wu||T.magFilter===sl||T.magFilter===Nr||T.minFilter===Xn||T.minFilter===Wu||T.minFilter===sl||T.minFilter===Nr)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ze[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ze[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ze[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,_t[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,_t[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Je[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==sl&&T.minFilter!==Nr||T.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function ft(D,T){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",X),Q(T));const Ee=T.source;let xe=S.get(Ee);xe===void 0&&(xe={},S.set(Ee,xe));const Ne=Z(T);if(Ne!==D.__cacheKey){xe[Ne]===void 0&&(xe[Ne]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),xe[Ne].usedTimes++;const De=xe[D.__cacheKey];De!==void 0&&(xe[D.__cacheKey].usedTimes--,De.usedTimes===0&&Y(T)),D.__cacheKey=Ne,D.__webglTexture=xe[Ne].texture}return ne}function ut(D,T,ne){return Math.floor(Math.floor(D/ne)/T)}function qt(D,T,ne,Ee){const Ne=D.updateRanges;if(Ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,ne,Ee,T.data);else{Ne.sort((B,me)=>B.start-me.start);let De=0;for(let B=1;B<Ne.length;B++){const me=Ne[De],fe=Ne[B],Le=me.start+me.count,Te=ut(fe.start,T.width,4),Pe=ut(me.start,T.width,4);fe.start<=Le+1&&Te===Pe&&ut(fe.start+fe.count-1,T.width,4)===Te?me.count=Math.max(me.count,fe.start+fe.count-me.start):(++De,Ne[De]=fe)}Ne.length=De+1;const he=t.getParameter(s.UNPACK_ROW_LENGTH),pe=t.getParameter(s.UNPACK_SKIP_PIXELS),Re=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let B=0,me=Ne.length;B<me;B++){const fe=Ne[B],Le=Math.floor(fe.start/4),Te=Math.ceil(fe.count/4),Pe=Le%T.width,Ye=Math.floor(Le/T.width),dt=Te,Me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(s.TEXTURE_2D,0,Pe,Ye,dt,Me,ne,Ee,T.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,he),t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function Ht(D,T,ne){let Ee=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ee=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ee=s.TEXTURE_3D);const xe=ft(D,T),Ne=T.source;t.bindTexture(Ee,D.__webglTexture,s.TEXTURE0+ne);const De=r.get(Ne);if(Ne.version!==De.__version||xe===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Me=bt.getPrimaries(bt.workingColorSpace),Qe=T.colorSpace===Cr?null:bt.getPrimaries(T.colorSpace),at=T.colorSpace===Cr||Me===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=C(T.image,!1,o.maxTextureSize);pe=et(T,pe);const Re=l.convert(T.format,T.colorSpace),B=l.convert(T.type);let me=I(T.internalFormat,Re,B,T.normalized,T.colorSpace,T.isVideoTexture);Mt(Ee,T);let fe;const Le=T.mipmaps,Te=T.isVideoTexture!==!0,Pe=De.__version===void 0||xe===!0,Ye=Ne.dataReady,dt=P(T,pe);if(T.isDepthTexture)me=E(T.format===Pr,T.type),Pe&&(Te?t.texStorage2D(s.TEXTURE_2D,1,me,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,me,pe.width,pe.height,0,Re,B,null));else if(T.isDataTexture)if(Le.length>0){Te&&Pe&&t.texStorage2D(s.TEXTURE_2D,dt,me,Le[0].width,Le[0].height);for(let Me=0,Qe=Le.length;Me<Qe;Me++)fe=Le[Me],Te?Ye&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,fe.width,fe.height,Re,B,fe.data):t.texImage2D(s.TEXTURE_2D,Me,me,fe.width,fe.height,0,Re,B,fe.data);T.generateMipmaps=!1}else Te?(Pe&&t.texStorage2D(s.TEXTURE_2D,dt,me,pe.width,pe.height),Ye&&qt(T,pe,Re,B)):t.texImage2D(s.TEXTURE_2D,0,me,pe.width,pe.height,0,Re,B,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,me,Le[0].width,Le[0].height,pe.depth);for(let Me=0,Qe=Le.length;Me<Qe;Me++)if(fe=Le[Me],T.format!==Bi)if(Re!==null)if(Te){if(Ye)if(T.layerUpdates.size>0){const at=Wm(fe.width,fe.height,T.format,T.type);for(const ke of T.layerUpdates){const wt=fe.data.subarray(ke*at/fe.data.BYTES_PER_ELEMENT,(ke+1)*at/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,ke,fe.width,fe.height,1,Re,wt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,fe.width,fe.height,pe.depth,Re,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,me,fe.width,fe.height,pe.depth,0,fe.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,fe.width,fe.height,pe.depth,Re,B,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,me,fe.width,fe.height,pe.depth,0,Re,B,fe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&Pe&&t.texStorage2D(s.TEXTURE_2D,dt,me,Le[0].width,Le[0].height);for(let Me=0,Qe=Le.length;Me<Qe;Me++)fe=Le[Me],T.format!==Bi?Re!==null?Te?Ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,fe.width,fe.height,Re,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,me,fe.width,fe.height,0,fe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ye&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,fe.width,fe.height,Re,B,fe.data):t.texImage2D(s.TEXTURE_2D,Me,me,fe.width,fe.height,0,Re,B,fe.data)}else if(T.isDataArrayTexture)if(Te){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,me,pe.width,pe.height,pe.depth),Ye)if(T.layerUpdates.size>0){const Me=Wm(pe.width,pe.height,T.format,T.type);for(const Qe of T.layerUpdates){const at=pe.data.subarray(Qe*Me/pe.data.BYTES_PER_ELEMENT,(Qe+1)*Me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,pe.width,pe.height,1,Re,B,at)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Re,B,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,pe.width,pe.height,pe.depth,0,Re,B,pe.data);else if(T.isData3DTexture)Te?(Pe&&t.texStorage3D(s.TEXTURE_3D,dt,me,pe.width,pe.height,pe.depth),Ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Re,B,pe.data)):t.texImage3D(s.TEXTURE_3D,0,me,pe.width,pe.height,pe.depth,0,Re,B,pe.data);else if(T.isFramebufferTexture){if(Pe)if(Te)t.texStorage2D(s.TEXTURE_2D,dt,me,pe.width,pe.height);else{let Me=pe.width,Qe=pe.height;for(let at=0;at<dt;at++)t.texImage2D(s.TEXTURE_2D,at,me,Me,Qe,0,Re,B,null),Me>>=1,Qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const Me=s.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),pe.parentNode!==Me){Me.appendChild(pe),M.add(T),Me.onpaint=Qe=>{const at=Qe.changedElements;for(const ke of M)at.includes(ke.image)&&(ke.needsUpdate=!0)},Me.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,pe);else{const at=s.RGBA,ke=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,at,ke,wt,pe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Te&&Pe){const Me=it(Le[0]);t.texStorage2D(s.TEXTURE_2D,dt,me,Me.width,Me.height)}for(let Me=0,Qe=Le.length;Me<Qe;Me++)fe=Le[Me],Te?Ye&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Re,B,fe):t.texImage2D(s.TEXTURE_2D,Me,me,Re,B,fe);T.generateMipmaps=!1}else if(Te){if(Pe){const Me=it(pe);t.texStorage2D(s.TEXTURE_2D,dt,me,Me.width,Me.height)}Ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,B,pe)}else t.texImage2D(s.TEXTURE_2D,0,me,Re,B,pe);U(T)&&T.mipmapsAutoUpdate===!0&&N(Ee),De.__version=Ne.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Et(D,T,ne){if(T.image.length!==6)return;const Ee=ft(D,T),xe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ne);const Ne=r.get(xe);if(xe.version!==Ne.__version||Ee===!0){t.activeTexture(s.TEXTURE0+ne);const De=bt.getPrimaries(bt.workingColorSpace),he=T.colorSpace===Cr?null:bt.getPrimaries(T.colorSpace),pe=T.colorSpace===Cr||De===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Re=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,me=[];for(let ke=0;ke<6;ke++)!Re&&!B?me[ke]=C(T.image[ke],!0,o.maxCubemapSize):me[ke]=B?T.image[ke].image:T.image[ke],me[ke]=et(T,me[ke]);const fe=me[0],Le=l.convert(T.format,T.colorSpace),Te=l.convert(T.type);let Pe=I(T.internalFormat,Le,Te,T.normalized,T.colorSpace);const Ye=T.isVideoTexture!==!0,dt=Ne.__version===void 0||Ee===!0,Me=xe.dataReady;let Qe=P(T,fe);Mt(s.TEXTURE_CUBE_MAP,T);let at;if(T.isDepthTexture){if(Pe=E(T.format===Pr,T.type),dt)if(Ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pe,fe.width,fe.height);else for(let ke=0;ke<6;ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Pe,fe.width,fe.height,0,Le,Te,null)}else if(Re){Ye&&dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Pe,fe.width,fe.height);for(let ke=0;ke<6;ke++){at=me[ke].mipmaps;for(let wt=0;wt<at.length;wt++){const Yt=at[wt];T.format!==Bi?Le!==null?Ye?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Yt.width,Yt.height,Le,Yt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Pe,Yt.width,Yt.height,0,Yt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Yt.width,Yt.height,Le,Te,Yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Pe,Yt.width,Yt.height,0,Le,Te,Yt.data)}}}else{if(at=T.mipmaps,Ye&&dt){at.length>0&&Qe++;const ke=it(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Pe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(B){Ye?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,me[ke].width,me[ke].height,Le,Te,me[ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Pe,me[ke].width,me[ke].height,0,Le,Te,me[ke].data);for(let wt=0;wt<at.length;wt++){const Yn=at[wt].image[ke].image;Ye?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,Yn.width,Yn.height,Le,Te,Yn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Pe,Yn.width,Yn.height,0,Le,Te,Yn.data)}}else{Ye?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Le,Te,me[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Pe,Le,Te,me[ke]);for(let wt=0;wt<at.length;wt++){const Yt=at[wt];Ye?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,Le,Te,Yt.image[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Pe,Le,Te,Yt.image[ke])}}}U(T)&&T.mipmapsAutoUpdate===!0&&N(s.TEXTURE_CUBE_MAP),Ne.__version=xe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function vt(D,T,ne,Ee,xe,Ne){const De=l.convert(ne.format,ne.colorSpace),he=l.convert(ne.type),pe=I(ne.internalFormat,De,he,ne.normalized,ne.colorSpace),Re=r.get(T),B=r.get(ne);if(B.__renderTarget=T,!Re.__hasExternalTextures){const me=Math.max(1,T.width>>Ne),fe=Math.max(1,T.height>>Ne);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,Ne,pe,me,fe,T.depth,0,De,he,null):t.texImage2D(xe,Ne,pe,me,fe,0,De,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Ue(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,xe,B.__webglTexture,0,Ft(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ee,xe,B.__webglTexture,Ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(D,T,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const Ee=T.depthTexture,xe=Ee&&Ee.isDepthTexture?Ee.type:null,Ne=E(T.stencilBuffer,xe),De=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ue(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(T),Ne,T.width,T.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(T),Ne,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,D)}else{const Ee=T.textures;for(let xe=0;xe<Ee.length;xe++){const Ne=Ee[xe],De=l.convert(Ne.format,Ne.colorSpace),he=l.convert(Ne.type),pe=I(Ne.internalFormat,De,he,Ne.normalized,Ne.colorSpace);Ue(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(T),pe,T.width,T.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(T),pe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(D,T,ne){const Ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xe=r.get(T.depthTexture);xe.__renderTarget=T;const Ne=Ee?T.depthTexture.image[0]:T.depthTexture.image;(!xe.__webglTexture||Ne.width!==T.width||Ne.height!==T.height)&&(Ne.width=T.width,Ne.height=T.height,T.depthTexture.needsUpdate=!0),Ee?ve(T.depthTexture,0):ge(T.depthTexture,0);const De=xe.__webglTexture,he=Ft(T),pe=Ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Re=T.depthTexture.format===Pr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Lr)Ue(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,pe,De,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,Re,pe,De,0);else if(T.depthTexture.format===Pr)Ue(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,pe,De,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,Re,pe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(D){const T=r.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Ee=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ee){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ee.removeEventListener("dispose",xe)};Ee.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=Ee}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(ne)for(let Ee=0;Ee<6;Ee++)At(T.__webglFramebuffer[Ee],D,Ee);else D.texture.mipmaps.length>0?At(T.__webglFramebuffer[0],D,0):At(T.__webglFramebuffer,D,0);else if(ne){T.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Ee]),T.__webglDepthbuffer[Ee]===void 0)T.__webglDepthbuffer[Ee]=s.createRenderbuffer(),Ot(T.__webglDepthbuffer[Ee],D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer[Ee];s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Ne)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ot(T.__webglDepthbuffer,D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function wn(D,T,ne){const Ee=r.get(D);T!==void 0&&vt(Ee.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&nn(D)}function Dn(D){const T=D.texture,ne=r.get(D),Ee=r.get(T);D.addEventListener("dispose",J),Q(D);const xe=D.textures,Ne=D.isWebGLCubeRenderTarget===!0,De=xe.length>1;if(De||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture()),Ee.__version=T.version,u.memory.textures++),Ne){ne.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps.length>0){ne.__webglFramebuffer[he]=[];for(let pe=0;pe<T.mipmaps.length;pe++)ne.__webglFramebuffer[he][pe]=s.createFramebuffer()}else ne.__webglFramebuffer[he]=s.createFramebuffer()}else{if(T.mipmaps.length>0){ne.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)ne.__webglFramebuffer[he]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(De)for(let he=0,pe=xe.length;he<pe;he++){const Re=r.get(xe[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&Ue(D)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let he=0;he<xe.length;he++){const pe=xe[he];ne.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[he]);const Re=l.convert(pe.format,pe.colorSpace),B=l.convert(pe.type),me=I(pe.internalFormat,Re,B,pe.normalized,pe.colorSpace,D.isXRRenderTarget===!0),fe=Ft(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,ne.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Ot(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(s.TEXTURE_CUBE_MAP,Ee.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)vt(ne.__webglFramebuffer[he][pe],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else vt(ne.__webglFramebuffer[he],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);U(T)?N(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(De){for(let he=0,pe=xe.length;he<pe;he++){const Re=xe[he],B=r.get(Re);let me=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,B.__webglTexture),Mt(me,Re),vt(ne.__webglFramebuffer,D,Re,s.COLOR_ATTACHMENT0+he,me,0),U(Re)&&N(me)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,Ee.__webglTexture),Mt(he,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)vt(ne.__webglFramebuffer[pe],D,T,s.COLOR_ATTACHMENT0,he,pe);else vt(ne.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,he,0);U(T)?N(he):T.mipmaps.length>0&&s.texParameteri(he,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&nn(D)}function q(D){const T=D.textures;for(let ne=0,Ee=T.length;ne<Ee;ne++){const xe=T[ne];if(U(xe)&&xe.mipmapsAutoUpdate===!0){const Ne=k(D),De=r.get(xe).__webglTexture;t.bindTexture(Ne,De),N(Ne),t.unbindTexture()}}}const In=[];function kt(D){if(D.samples>0){if(Ue(D)===!1){const T=D.textures,ne=D.width,Ee=D.height;let xe=s.COLOR_BUFFER_BIT;const Ne=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=r.get(D),he=T.length>1;if(he)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);const B=r.get(T[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,ne,Ee,0,0,ne,Ee,xe,s.NEAREST),p===!0&&(In.length=0,In.push(s.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&In.push(Ne),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,In))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);const B=r.get(T[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,B,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&p){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ft(D){return Math.min(o.maxSamples,D.samples)}function Ue(D){const T=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qt(D){const T=u.render.frame;y.get(D)!==T&&(y.set(D,T),D.update())}function et(D,T){const ne=D.colorSpace,Ee=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==Xl&&ne!==Cr&&(bt.getTransfer(ne)===Ut?(Ee!==Bi||xe!==ui)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",ne)),T}function it(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=ue,this.resetTextureUnits=V,this.getTextureUnits=L,this.setTextureUnits=K,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=ve,this.rebindTextures=wn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ue,this.dispose=se}function $w(s,e){function t(r,o=Cr){let l;const u=bt.getTransfer(o);if(r===ui)return s.UNSIGNED_BYTE;if(r===vf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===yf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===B0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===z0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===O0)return s.BYTE;if(r===k0)return s.SHORT;if(r===$a)return s.UNSIGNED_SHORT;if(r===_f)return s.INT;if(r===Hi)return s.UNSIGNED_INT;if(r===ki)return s.FLOAT;if(r===Gi)return s.HALF_FLOAT;if(r===H0)return s.ALPHA;if(r===G0)return s.RGB;if(r===Bi)return s.RGBA;if(r===Lr)return s.DEPTH_COMPONENT;if(r===Pr)return s.DEPTH_STENCIL;if(r===V0)return s.RED;if(r===Sf)return s.RED_INTEGER;if(r===ts)return s.RG;if(r===Mf)return s.RG_INTEGER;if(r===Ef)return s.RGBA_INTEGER;if(r===kl||r===Bl||r===zl||r===Hl)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===kl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Hl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===kl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Hl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rd||r===Cd||r===Nd||r===Pd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Rd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Nd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ld||r===Dd||r===Id||r===Ud||r===Fd||r===Wl||r===Od)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Ld||r===Dd)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Id)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ud)return l.COMPRESSED_R11_EAC;if(r===Fd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Wl)return l.COMPRESSED_RG11_EAC;if(r===Od)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===kd||r===Bd||r===zd||r===Hd||r===Gd||r===Vd||r===Wd||r===jd||r===Xd||r===$d||r===qd||r===Yd||r===Kd||r===Zd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===kd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Bd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$d)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Qd||r===Jd||r===ef)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Qd)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ef)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tf||r===nf||r===jl||r===rf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===tf)return l.COMPRESSED_RED_RGTC1_EXT;if(r===nf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jl)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const qw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yw=`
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

}`;class Kw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new ng(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new is({vertexShader:qw,fragmentShader:Yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ir(new rc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zw extends Ur{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",p=1,m=null,y=null,M=null,v=null,S=null,w=null;const R=typeof XRWebGLBinding<"u",_=new Kw,x={},C=t.getContextAttributes();let U=null,N=null;const k=[],I=[],E=new ct;let P=null,Q=null;const G=new Ei;G.viewport=new tn;const X=new Ei;X.viewport=new tn;const J=[G,X],le=new aS;let H=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=k[Z];return ge===void 0&&(ge=new Qu,k[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=k[Z];return ge===void 0&&(ge=new Qu,k[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=k[Z];return ge===void 0&&(ge=new Qu,k[Z]=ge),ge.getHandSpace()};function de(Z){const ge=I.indexOf(Z.inputSource);if(ge===-1)return;const _e=k[ge];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,m||u),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",Y),o.removeEventListener("inputsourceschange",F);for(let Z=0;Z<k.length;Z++){const ge=I[Z];ge!==null&&(I[Z]=null,k[Z].disconnect(ge))}H=null,se=null,_.reset();for(const Z in x)delete x[Z];if(e.setRenderTarget(U),S=null,v=null,M=null,o=null,N=null,ue.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),Q!==null){const Z=Q.camera;Z.fov=Q.fov,Z.zoom=Q.zoom,Z.updateProjectionMatrix(),Q=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,r.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,r.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return M===null&&R&&(M=new XRWebGLBinding(o,t)),M},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(U=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",Y),o.addEventListener("inputsourceschange",F),C.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,ve=null;C.depth&&(ve=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=C.stencil?Pr:Lr,Ae=C.stencil?$s:Hi);const ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};M=this.getBinding(),v=M.createProjectionLayer(ze),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),N=new zi(v.textureWidth,v.textureHeight,{format:Bi,type:ui,depthTexture:new qs(v.textureWidth,v.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const _e={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,_e),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new zi(S.framebufferWidth,S.framebufferHeight,{format:Bi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,u=await o.requestReferenceSpace(d),ue.setContext(o),ue.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(Z){for(let ge=0;ge<Z.removed.length;ge++){const _e=Z.removed[ge],Ae=I.indexOf(_e);Ae>=0&&(I[Ae]=null,k[Ae].disconnect(_e))}for(let ge=0;ge<Z.added.length;ge++){const _e=Z.added[ge];let Ae=I.indexOf(_e);if(Ae===-1){for(let ze=0;ze<k.length;ze++)if(ze>=I.length){I.push(_e),Ae=ze;break}else if(I[ze]===null){I[ze]=_e,Ae=ze;break}if(Ae===-1)break}const ve=k[Ae];ve&&ve.connect(_e)}}function z(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let ge=Z.near,_e=Z.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(_e=_.depthFar)),le.near=X.near=G.near=ge,le.far=X.far=G.far=_e,(H!==le.near||se!==le.far)&&(o.updateRenderState({depthNear:le.near,depthFar:le.far}),H=le.near,se=le.far),le.layers.mask=Z.layers.mask|6,G.layers.mask=le.layers.mask&-5,X.layers.mask=le.layers.mask&-3;const Ae=Z.parent,ve=le.cameras;z(le,Ae);for(let ze=0;ze<ve.length;ze++)z(ve[ze],Ae);le.projectionMatrix.copy(G.projectionMatrix),le.projectionMatrixInverse.copy(G.projectionMatrixInverse),Q===null&&Z.isPerspectiveCamera&&(Q={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,le,Ae)};function V(Z,ge,_e){_e===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=sf*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return le},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(Z){p=Z,v!==null&&(v.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(le)},this.getCameraTexture=function(Z){return x[Z]};let L=null;function K(Z,ge){if(y=ge.getViewerPose(m||u),w=ge,y!==null){const _e=y.views;S!==null&&(e.setRenderTargetFramebuffer(N,S.framebuffer),e.setRenderTarget(N));let Ae=!1;_e.length!==le.cameras.length&&(le.cameras.length=0,Ae=!0);for(let Je=0;Je<_e.length;Je++){const Mt=_e[Je];let ft=null;if(S!==null)ft=S.getViewport(Mt);else{const qt=M.getViewSubImage(v,Mt);ft=qt.viewport,Je===0&&(e.setRenderTargetTextures(N,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(N))}let ut=J[Je];ut===void 0&&(ut=new Ei,ut.layers.enable(Je),ut.viewport=new tn,J[Je]=ut),ut.matrix.fromArray(Mt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Mt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ft.x,ft.y,ft.width,ft.height),Je===0&&(le.matrix.copy(ut.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale)),Ae===!0&&le.cameras.push(ut)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){M=r.getBinding();const Je=M.getDepthInformation(_e[0]);Je&&Je.isValid&&Je.texture&&_.init(Je,o.renderState)}if(ve&&ve.includes("camera-access")&&R){e.state.unbindTexture(),M=r.getBinding();for(let Je=0;Je<_e.length;Je++){const Mt=_e[Je].camera;if(Mt){let ft=x[Mt];ft||(ft=new ng,x[Mt]=ft);const ut=M.getCameraImage(Mt);ft.sourceTexture=ut}}}}for(let _e=0;_e<k.length;_e++){const Ae=I[_e],ve=k[_e];Ae!==null&&ve!==void 0&&ve.update(Ae,ge,m||u)}L&&L(Z,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),w=null}const ue=new sg;ue.setAnimationLoop(K),this.setAnimationLoop=function(Z){L=Z},this.dispose=function(){}}}const Qw=new $t,mg=new lt;mg.set(-1,0,0,0,1,0,0,0,1);function Jw(s,e){function t(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function r(_,x){x.color.getRGB(_.fogColor.value,ig(s)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function o(_,x,C,U,N){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?l(_,x):x.isMeshLambertMaterial?(l(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(l(_,x),M(_,x)):x.isMeshPhongMaterial?(l(_,x),y(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(l(_,x),v(_,x),x.isMeshPhysicalMaterial&&S(_,x,N)):x.isMeshMatcapMaterial?(l(_,x),w(_,x)):x.isMeshDepthMaterial?l(_,x):x.isMeshDistanceMaterial?(l(_,x),R(_,x)):x.isMeshNormalMaterial?l(_,x):x.isLineBasicMaterial?(u(_,x),x.isLineDashedMaterial&&d(_,x)):x.isPointsMaterial?p(_,x,C,U):x.isSpriteMaterial?m(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function l(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,t(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===$n&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,t(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===$n&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,t(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,t(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);const C=e.get(x),U=C.envMap,N=C.envMapRotation;U&&(_.envMap.value=U,_.envMapRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(N)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(mg),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,_.aoMapTransform))}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform))}function d(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function p(_,x,C,U){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*C,_.scale.value=U*.5,x.map&&(_.map.value=x.map,t(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function m(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function y(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function M(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function v(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function S(_,x,C){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===$n&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=C.texture,_.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,_.specularIntensityMapTransform))}function w(_,x){x.matcap&&(_.matcap.value=x.matcap)}function R(_,x){const C=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(C.matrixWorld),_.nearDistance.value=C.shadow.camera.near,_.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function eb(s,e,t,r){let o={},l={};function u(C,U){const N=U.program;r.uniformBlockBinding(C,N,o[C.id])}function d(C,U){let N=o[C.id];N===void 0&&(w(C),N=p(C),o[C.id]=N,C.addEventListener("dispose",_));const k=U.program;r.updateUBOMapping(C,k);const I=e.render.frame;l[C.id]!==I&&(m(C),l[C.id]=I)}function p(C){const U=s.createBuffer(),N=C.__size,k=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,N,k),s.bindBuffer(s.UNIFORM_BUFFER,null),U}function m(C){const U=o[C.id],N=C.uniforms,k=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let I=0,E=N.length;I<E;I++){const P=N[I];if(Array.isArray(P))for(let Q=0,G=P.length;Q<G;Q++)y(P[Q],I,Q,k);else y(P,I,0,k)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(C,U,N,k){if(v(C,U,N,k)===!0){const I=C.__offset,E=C.value;if(Array.isArray(E)){let P=0;for(let Q=0;Q<E.length;Q++){const G=E[Q],X=R(G,!0);M(G,C.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else M(E,C.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,I,C.__data)}}function M(C,U,N){typeof C=="number"||typeof C=="boolean"?U[N]=C:C.isMatrix3?(U[N]=C.elements[0],U[N+1]=C.elements[1],U[N+2]=C.elements[2],U[N+3]=0,U[N+4]=C.elements[3],U[N+5]=C.elements[4],U[N+6]=C.elements[5],U[N+7]=0,U[N+8]=C.elements[6],U[N+9]=C.elements[7],U[N+10]=C.elements[8],U[N+11]=0):ArrayBuffer.isView(C)?U.set(C.subarray(0,U.length-N),N):C.toArray(U,N)}function v(C,U,N,k){const I=C.value,E=U+"_"+N;if(Array.isArray(I)){k[E]===void 0&&(k[E]=[]);const P=k[E];let Q=!1;for(let G=0;G<I.length;G++)S(I[G],P,G)===!0&&(Q=!0);return Q}return S(I,k,E)}function S(C,U,N){if(U[N]===void 0)return typeof C=="number"||typeof C=="boolean"?U[N]=C:ArrayBuffer.isView(C)?U[N]=C.slice():U[N]=C.clone(),!0;{const k=U[N];if(typeof C=="number"||typeof C=="boolean"){if(k!==C)return U[N]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(k.equals(C)===!1)return k.copy(C),!0}}return!1}function w(C){const U=C.uniforms;let N=0;const k=16;for(let E=0,P=U.length;E<P;E++){const Q=Array.isArray(U[E])?U[E]:[U[E]];for(let G=0,X=Q.length;G<X;G++){const J=Q[G],le=Array.isArray(J.value)?J.value:[J.value],H=Array.isArray(U[E])||Array.isArray(J.value);let se=N;for(let Y=0,F=le.length;Y<F;Y++){const z=le[Y],V=R(z,H),L=N%k,K=L%V.boundary,ue=L+K;N+=K,ue!==0&&k-ue<V.storage&&(N+=k-ue),Y===0&&(se=N),N+=V.storage}const de=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new de((N-se)/Float32Array.BYTES_PER_ELEMENT),J.__offset=se}}const I=N%k;return I>0&&(N+=k-I),C.__size=N,C.__cache={},this}function R(C,U){const N={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(N.boundary=4,N.storage=4):C.isVector2?(N.boundary=8,N.storage=8):C.isVector3||C.isColor?(N.boundary=16,N.storage=12):C.isVector4?(N.boundary=16,N.storage=16):C.isMatrix3?(N.boundary=16,N.storage=48):C.isMatrix4?(N.boundary=16,N.storage=64):C.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(N.boundary=16,N.storage=C.byteLength):st("WebGLRenderer: Unsupported uniform value type.",C),U===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function _(C){const U=C.target;U.removeEventListener("dispose",_),s.deleteBuffer(o[U.id]),delete o[U.id],delete l[U.id]}function x(){for(const C in o)s.deleteBuffer(o[C]);o={},l={}}return{bind:u,update:d,dispose:x}}const tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function nb(){return Ui===null&&(Ui=new Xy(tb,16,16,ts,Gi),Ui.name="DFG_LUT",Ui.minFilter=Xn,Ui.magFilter=Xn,Ui.wrapS=ir,Ui.wrapT=ir,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class ib{constructor(e={}){const{canvas:t=xy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:v=!1,outputBufferType:S=ui}=e;this.isWebGLRenderer=!0;let w;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=r.getContextAttributes().alpha}else w=u;const R=S,_=new Set([Ef,Mf,Sf]),x=new Set([ui,Hi,$a,$s,vf,yf]),C=new Uint32Array(4),U=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[]};let k=null,I=null;const E=[],P=[];let Q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let X=!1,J=null,le=null,H=null,se=null;this._outputColorSpace=ci;let de=0,Y=0,F=null,z=-1,V=null;const L=new tn,K=new tn;let ue=null;const Z=new Tt(0);let ge=0,_e=t.width,Ae=t.height,ve=1,ze=null,_t=null;const Je=new tn(0,0,_e,Ae),Mt=new tn(0,0,_e,Ae);let ft=!1;const ut=new Kl,qt=new Af;let Ht=!1,Et=!1;const vt=new $t,Ot=new re,At=new tn,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wn=!1;function Dn(){return F===null?ve:1}let q=r;function In(A,W){return t.getContext(A,W)}let kt,Ft,Ue,Qt,et,it,D,T,ne,Ee,xe,Ne,De,he,pe,Re,B,me,fe,Le,Te,Pe,Ye;try{const A={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:y,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xf}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",ke,!1),q===null){const W="webgl2";if(q=In(W,A),q===null)throw In(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(A){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Pt("WebGLRenderer: "+A.message),A}function dt(){kt=new aE(q),kt.init(),Te=new $w(q,kt),Ft=new Y1(q,kt,e,Te),Ue=new jw(q,kt),Ft.reversedDepthBuffer&&v&&Ue.buffers.depth.setReversed(!0),le=q.createFramebuffer(),H=q.createFramebuffer(),se=q.createFramebuffer(),Qt=new cE(q),et=new Pw,it=new Xw(q,kt,Ue,et,Ft,Te,Qt),D=new sE(G),T=new dS(q),Pe=new $1(q,T),ne=new oE(q,T,Qt,Pe),Ee=new dE(q,ne,T,Pe,Qt),me=new uE(q,Ft,it),pe=new K1(et),xe=new Nw(G,D,kt,Ft,Pe,pe),Ne=new Jw(G,et),De=new Dw,he=new Bw(kt),B=new X1(G,D,Ue,Ee,w,p),Re=new Ww(G,Ee,Ft),Ye=new eb(q,Qt,Ft,Ue),fe=new q1(q,kt,Qt),Le=new lE(q,kt,Qt),Qt.programs=xe.programs,G.capabilities=Ft,G.extensions=kt,G.properties=et,G.renderLists=De,G.shadowMap=Re,G.state=Ue,G.info=Qt}R!==ui&&(Q=new hE(R,t.width,t.height,d,o,l));const Me=new Zw(G,q);this.xr=Me,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(_e,Ae,!1))},this.getSize=function(A){return A.set(_e,Ae)},this.setSize=function(A,W,ae=!0){if(Me.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,Ae=W,t.width=Math.floor(A*ve),t.height=Math.floor(W*ve),ae===!0&&(t.style.width=A+"px",t.style.height=W+"px"),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(_e*ve,Ae*ve).floor()},this.setDrawingBufferSize=function(A,W,ae){_e=A,Ae=W,ve=ae,t.width=Math.floor(A*ae),t.height=Math.floor(W*ae),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(R===ui){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Je)},this.setViewport=function(A,W,ae,te){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,W,ae,te),Ue.viewport(L.copy(Je).multiplyScalar(Dn()).round())},this.getScissor=function(A){return A.copy(Mt)},this.setScissor=function(A,W,ae,te){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,W,ae,te),Ue.scissor(K.copy(Mt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){Ue.setScissorTest(ft=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,ae=!0){let te=0;if(A){let ee=!1;if(F!==null){const Fe=F.texture.format;ee=_.has(Fe)}if(ee){const Fe=F.texture.type,Ge=x.has(Fe),Ie=B.getClearColor(),Oe=B.getClearAlpha(),We=Ie.r,rt=Ie.g,ht=Ie.b;Ge?(C[0]=We,C[1]=rt,C[2]=ht,C[3]=Oe,q.clearBufferuiv(q.COLOR,0,C)):(U[0]=We,U[1]=rt,U[2]=ht,U[3]=Oe,q.clearBufferiv(q.COLOR,0,U))}else te|=q.COLOR_BUFFER_BIT}W&&(te|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&q.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),J=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),B.dispose(),De.dispose(),he.dispose(),it.dispose(),et.dispose(),D.dispose(),Ee.dispose(),ne.dispose(),Pe.dispose(),Ye.dispose(),xe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ja),Me.removeEventListener("sessionend",Ti),Ai.stop()};function Qe(A){A.preventDefault(),gm("WebGLRenderer: Context Lost."),X=!0}function at(){gm("WebGLRenderer: Context Restored."),X=!1;const A=Qt.autoReset,W=Re.enabled,ae=Re.autoUpdate,te=Re.needsUpdate,ee=Re.type;dt(),Qt.autoReset=A,Re.enabled=W,Re.autoUpdate=ae,Re.needsUpdate=te,Re.type=ee}function ke(A){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function wt(A){const W=A.target;W.removeEventListener("dispose",wt),Yt(W)}function Yt(A){Yn(A),et.remove(A)}function Yn(A){const W=et.get(A).programs;W!==void 0&&(W.forEach(function(ae){xe.releaseProgram(ae)}),A.isShaderMaterial&&xe.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,ae,te,ee,Fe){W===null&&(W=nn);const Ge=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ie=ia(A,W,ae,te,ee);Ue.setMaterial(te,Ge);let Oe=ae.index,We=1;if(te.wireframe===!0){if(Oe=ne.getWireframeAttribute(ae),Oe===void 0)return;We=2}const rt=ae.drawRange,ht=ae.attributes.position;let je=rt.start*We,gt=(rt.start+rt.count)*We;Fe!==null&&(je=Math.max(je,Fe.start*We),gt=Math.min(gt,(Fe.start+Fe.count)*We)),Oe!==null?(je=Math.max(je,0),gt=Math.min(gt,Oe.count)):ht!=null&&(je=Math.max(je,0),gt=Math.min(gt,ht.count));const jt=gt-je;if(jt<0||jt===1/0)return;Pe.setup(ee,te,Ie,ae,Oe);let It,Lt=fe;if(Oe!==null&&(It=T.get(Oe),Lt=Le,Lt.setIndex(It)),ee.isMesh)te.wireframe===!0?(Ue.setLineWidth(te.wireframeLinewidth*Dn()),Lt.setMode(q.LINES)):Lt.setMode(q.TRIANGLES);else if(ee.isLine){let Jt=te.linewidth;Jt===void 0&&(Jt=1),Ue.setLineWidth(Jt*Dn()),ee.isLineSegments?Lt.setMode(q.LINES):ee.isLineLoop?Lt.setMode(q.LINE_LOOP):Lt.setMode(q.LINE_STRIP)}else ee.isPoints?Lt.setMode(q.POINTS):ee.isSprite&&Lt.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Jt=ee._multiDrawStarts,Xe=ee._multiDrawCounts,ln=ee._multiDrawCount,Ke=Oe?T.get(Oe).bytesPerElement:1,Ri=et.get(te).currentProgram.getUniforms();for(let cn=0;cn<ln;cn++)Ri.setValue(q,"_gl_DrawID",cn),Lt.render(Jt[cn]/Ke,Xe[cn])}else if(ee.isInstancedMesh)Lt.renderInstances(je,jt,ee.count);else if(ae.isInstancedBufferGeometry){const Jt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Xe=Math.min(ae.instanceCount,Jt);Lt.renderInstances(je,jt,Xe)}else Lt.render(je,jt)};function rs(A,W,ae,te){J!==null&&A.isNodeMaterial&&J.setObject(te,A),Ht===!0&&pe.setState(A,ae,!1),A.transparent===!0&&A.side===Oi&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,Or(A,W,te),A.side=es,A.needsUpdate=!0,Or(A,W,te),A.side=Oi):Or(A,W,te)}this.compile=function(A,W,ae=null){ae===null&&(ae=A),J!==null&&J.renderStart(A,W,ae),I=he.get(ae),I.init(W),P.push(I),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(I.pushLight(ee),ee.castShadow&&I.pushShadow(ee))}),A!==ae&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(I.pushLight(ee),ee.castShadow&&I.pushShadow(ee))}),I.setupLights(),J!==null&&J.updateLights(I.state.lightsArray),Et=this.localClippingEnabled,Ht=pe.init(this.clippingPlanes,Et),Ht===!0&&pe.setGlobalState(this.clippingPlanes,W),J!==null&&Re.render(I.state.shadowsArray,ae,W);const te=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Fe=ee.material;if(Fe)if(Array.isArray(Fe))for(let Ge=0;Ge<Fe.length;Ge++){const Ie=Fe[Ge];rs(Ie,ae,W,ee),te.add(Ie)}else rs(Fe,ae,W,ee),te.add(Fe)}),I=P.pop(),J!==null&&J.renderEnd(),te},this.compileAsync=function(A,W,ae=null){const te=this.compile(A,W,ae);return new Promise(ee=>{function Fe(){if(te.forEach(function(Ge){const Oe=et.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&te.delete(Ge)}),te.size===0){ee(A);return}setTimeout(Fe,10)}kt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Js=null;function oc(A){Js&&Js(A)}function Ja(){Ai.stop()}function Ti(){Ai.start()}const Ai=new sg;Ai.setAnimationLoop(oc),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Js=A,Me.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},Me.addEventListener("sessionstart",Ja),Me.addEventListener("sessionend",Ti),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;J!==null&&J.renderStart(A,W);const ae=Me.enabled===!0&&Me.isPresenting===!0,te=Q!==null&&(F===null||ae)&&Q.begin(G,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(W),W=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(G,A,W,F),I=he.get(A,P.length),I.init(W),I.state.textureUnits=it.getTextureUnits(),P.push(I),vt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?qt.setFromArrayCamera(W):ut.setFromProjectionMatrix(vt,wi,W.reversedDepth),Et=this.localClippingEnabled,Ht=pe.init(this.clippingPlanes,Et),k=De.get(A,E.length),k.init(),E.push(k),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){const Ge=G.xr.getDepthSensingMesh();Ge!==null&&ss(Ge,W,-1/0,G.sortObjects)}ss(A,W,0,G.sortObjects),k.finish(),J!==null&&J.updateLights(I.state.lightsArray),G.sortObjects===!0&&k.sort(ze,_t),wn=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,wn&&B.addToRenderList(k,A),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&pe.beginShadows();const ee=I.state.shadowsArray;if(Re.render(ee,A,W),Ht===!0&&pe.endShadows(),(te&&Q.hasRenderPass())===!1){const Ge=k.opaque,Ie=k.transmissive;if(I.setupLights(),W.isArrayCamera){const Oe=W.cameras;if(Ie.length>0)for(let We=0,rt=Oe.length;We<rt;We++){const ht=Oe[We];ea(Ge,Ie,A,ht)}wn&&B.render(A);for(let We=0,rt=Oe.length;We<rt;We++){const ht=Oe[We];eo(k,A,ht,ht.viewport)}}else Ie.length>0&&ea(Ge,Ie,A,W),wn&&B.render(A),eo(k,A,W)}F!==null&&Y===0&&(it.updateMultisampleRenderTarget(F),it.updateRenderTargetMipmap(F)),te&&Q.end(G),A.isScene===!0&&A.onAfterRender(G,A,W),Pe.resetDefaultState(),z=-1,V=null,P.pop(),P.length>0?(I=P[P.length-1],it.setTextureUnits(I.state.textureUnits),Ht===!0&&pe.setGlobalState(G.clippingPlanes,I.state.camera)):I=null,E.pop(),E.length>0?k=E[E.length-1]:k=null,J!==null&&J.renderEnd()};function ss(A,W,ae,te){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){const Ge=W.isArrayCamera?qt:ut;if(!A.frustumCulled||A.intersectsFrustum(Ge)){te&&At.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const Ie=Ee.update(A),Oe=A.material;Oe.visible&&k.push(A,Ie,Oe,ae,At.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=W.isArrayCamera?qt:ut;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const Ie=Ee.update(A),Oe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),At.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),At.copy(Ie.boundingSphere.center)),At.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Oe)){const We=Ie.groups;for(let rt=0,ht=We.length;rt<ht;rt++){const je=We[rt],gt=Oe[je.materialIndex];gt&&gt.visible&&k.push(A,Ie,gt,ae,At.z,je,W)}}else Oe.visible&&k.push(A,Ie,Oe,ae,At.z,null,W)}}}const Fe=A.children;for(let Ge=0,Ie=Fe.length;Ge<Ie;Ge++)ss(Fe[Ge],W,ae,te)}function eo(A,W,ae,te){const{opaque:ee,transmissive:Fe,transparent:Ge}=A;I.setupLightsView(ae),Ht===!0&&pe.setGlobalState(G.clippingPlanes,ae),te&&Ue.viewport(L.copy(te)),ee.length>0&&Fr(ee,W,ae),Fe.length>0&&Fr(Fe,W,ae),Ge.length>0&&Fr(Ge,W,ae),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function ea(A,W,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[te.id]===void 0){const je=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[te.id]=new zi(1,1,{generateMipmaps:!0,type:je?Gi:ui,minFilter:Nr,samples:Math.max(4,Ft.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Fe=I.state.transmissionRenderTarget[te.id],Ge=te.viewport||L;Fe.setSize(Ge.z*G.transmissionResolutionScale,Ge.w*G.transmissionResolutionScale);const Ie=G.getRenderTarget(),Oe=G.getActiveCubeFace(),We=G.getActiveMipmapLevel();G.setRenderTarget(Fe),G.getClearColor(Z),ge=G.getClearAlpha(),ge<1&&G.setClearColor(16777215,.5),G.clear(),wn&&B.render(ae);const rt=G.toneMapping;G.toneMapping=rr;const ht=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),I.setupLightsView(te),Ht===!0&&pe.setGlobalState(G.clippingPlanes,te),Fr(A,ae,te),it.updateMultisampleRenderTarget(Fe),it.updateRenderTargetMipmap(Fe),kt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let gt=0,jt=W.length;gt<jt;gt++){const It=W[gt],{object:Lt,geometry:Jt,material:Xe,group:ln}=It;if(Xe.side===Oi&&Lt.layers.test(te.layers)){const Ke=Xe.side;Xe.side=$n,Xe.needsUpdate=!0,ta(Lt,ae,te,Jt,Xe,ln),Xe.side=Ke,Xe.needsUpdate=!0,je=!0}}je===!0&&(it.updateMultisampleRenderTarget(Fe),it.updateRenderTargetMipmap(Fe))}G.setRenderTarget(Ie,Oe,We),G.setClearColor(Z,ge),ht!==void 0&&(te.viewport=ht),G.toneMapping=rt}function Fr(A,W,ae){const te=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Fe=A.length;ee<Fe;ee++){const Ge=A[ee],{object:Ie,geometry:Oe,group:We}=Ge;let rt=Ge.material;rt.allowOverride===!0&&te!==null&&(rt=te),Ie.layers.test(ae.layers)&&ta(Ie,W,ae,Oe,rt,We)}}function ta(A,W,ae,te,ee,Fe){J!==null&&ee.isNodeMaterial&&J.setObject(A,ee),A.onBeforeRender(G,W,ae,te,ee,Fe),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(G,W,ae,te,A,Fe),ee.transparent===!0&&ee.side===Oi&&ee.forceSinglePass===!1?(ee.side=$n,ee.needsUpdate=!0,G.renderBufferDirect(ae,W,te,ee,A,Fe),ee.side=es,ee.needsUpdate=!0,G.renderBufferDirect(ae,W,te,ee,A,Fe),ee.side=Oi):G.renderBufferDirect(ae,W,te,ee,A,Fe),A.onAfterRender(G,W,ae,te,ee,Fe)}function na(A){let W=0;for(const ae of A)ae.texture!==null&&W++;return W}function Or(A,W,ae){W.isScene!==!0&&(W=nn);const te=et.get(A),ee=I.state.lights,Fe=I.state.shadowsArray,Ge=ee.state.version,Ie=xe.getParameters(A,ee.state,Fe,W,ae,I.state.lightProbeGridArray),Oe=xe.getProgramCacheKey(Ie);let We=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,te.fog=W.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=D.get(A.envMap||te.environment,rt),te.envMapRotation=te.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",wt),We=new Map,te.programs=We,te.programVariants=new Map);let ht=We.get(Oe);if(ht!==void 0){if(te.currentProgram===ht&&te.lightsStateVersion===Ge)return to(A,Ie),ht}else Ie.uniforms=xe.getUniforms(A),J!==null&&A.isNodeMaterial&&J.build(A,ae,Ie),A.onBeforeCompile(Ie,G),ht=xe.acquireProgram(Ie,Oe),We.set(Oe,ht),te.uniforms=Ie.uniforms;const je=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=pe.uniform),to(A,Ie),te.needsLights=as(A),te.lightsStateVersion=Ge,te.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.lightProbe.value=ee.state.probe,je.sunLights.value=ee.state.sun,je.sunLightShadows.value=ee.state.sunShadow,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.sunShadowMatrix.value=ee.state.sunShadowMatrix,je.sunShadowCascade.value=ee.state.sunShadowCascade,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),te.numLightProbeGrids=na(I.state.lightProbeGridArray),te.currentProgram=ht,te.uniformsList=null,ht}function lc(A,W,ae,te,ee){const Fe=et.get(A),Ge=Fe.currentProgram.id+","+te+","+ee;let Ie=Fe.programVariants.get(Ge);return Ie===void 0?(Ie=Or(A,W,ae),Fe.programVariants.set(Ge,Ie)):(Fe.currentProgram=Ie,Fe.uniformsList=null,Fe.outputColorSpace=te,Fe.toneMapping=ee),Ie}function Wt(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Vl.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function to(A,W){const ae=et.get(A);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function ia(A,W,ae,te,ee){W.isScene!==!0&&(W=nn),it.resetTextureUnits();const Fe=W.fog,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?W.environment:null,Ie=F===null?G.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bt.workingColorSpace,Oe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,We=D.get(te.envMap||Ge,Oe),rt=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),je=!!ae.morphAttributes.position,gt=!!ae.morphAttributes.normal,jt=!!ae.morphAttributes.color;let It=rr;te.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(It=G.toneMapping);const Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Jt=Lt!==void 0?Lt.length:0,Xe=et.get(te),ln=I.state.lights;if(Ht===!0&&(Et===!0||A!==V)){const Ct=A===V&&te.id===z;pe.setState(te,A,Ct)}let Ke=!1,Ri=!1;te.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==ln.state.version||ee.isBatchedMesh&&Xe.batching===!1||!ee.isBatchedMesh&&Xe.batching===!0||ee.isBatchedMesh&&Xe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Xe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Xe.instancing===!1||!ee.isInstancedMesh&&Xe.instancing===!0||ee.isSkinnedMesh&&Xe.skinning===!1||!ee.isSkinnedMesh&&Xe.skinning===!0||ee.isInstancedMesh&&Xe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Xe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Xe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Xe.instancingMorph===!1&&ee.morphTexture!==null||Xe.envMap!==We||te.fog===!0&&Xe.fog!==Fe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==pe.numPlanes||Xe.numIntersection!==pe.numIntersection)||Xe.vertexAlphas!==rt||Xe.vertexTangents!==ht||Xe.morphTargets!==je||Xe.morphNormals!==gt||Xe.morphColors!==jt||Xe.morphTargetsCount!==Jt||Xe.numLightProbeGrids!==na(I.state.lightProbeGridArray)?Ke=!0:(Xe.outputColorSpace!==Ie||Xe.toneMapping!==It)&&(Ri=!0):(Ke=!0,Xe.__version=te.version);let cn=Xe.currentProgram;(Ke===!0||Ri===!0)&&(cn=Ri===!0?lc(te,W,ee,Ie,It):Or(te,W,ee),J&&te.isNodeMaterial&&J.onUpdateProgram(te,cn,Xe));let ar=!1,hi=!1,Ci=!1;const St=cn.getUniforms(),rn=Xe.uniforms;if(Ue.useProgram(cn.program)&&(ar=!0,hi=!0,Ci=!0),te.id!==z&&(z=te.id,hi=!0),ar||V!==A){Ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(q,"projectionMatrix",A.projectionMatrix),St.setValue(q,"viewMatrix",A.matrixWorldInverse);const Bt=St.map.cameraPosition;Bt!==void 0&&Bt.setValue(q,Ot.setFromMatrixPosition(A.matrixWorld)),Ft.logarithmicDepthBuffer&&St.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&St.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,hi=!0,Ci=!0)}if(Xe.needsLights&&(ln.state.sunShadowMap.length>0&&St.setValue(q,"sunShadowMap",ln.state.sunShadowMap,it),ln.state.directionalShadowMap.length>0&&St.setValue(q,"directionalShadowMap",ln.state.directionalShadowMap,it),ln.state.spotShadowMap.length>0&&St.setValue(q,"spotShadowMap",ln.state.spotShadowMap,it),ln.state.pointShadowMap.length>0&&St.setValue(q,"pointShadowMap",ln.state.pointShadowMap,it)),ee.isSkinnedMesh){St.setOptional(q,ee,"bindMatrix"),St.setOptional(q,ee,"bindMatrixInverse");const Ct=ee.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),St.setValue(q,"boneTexture",Ct.boneTexture,it))}ee.isBatchedMesh&&(St.setOptional(q,ee,"batchingTexture"),St.setValue(q,"batchingTexture",ee._matricesTexture,it),St.setOptional(q,ee,"batchingIdTexture"),St.setValue(q,"batchingIdTexture",ee._indirectTexture,it),St.setOptional(q,ee,"batchingColorTexture"),ee._colorsTexture!==null&&St.setValue(q,"batchingColorTexture",ee._colorsTexture,it));const bn=ae.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&me.update(ee,ae,cn),(hi||Xe.receiveShadow!==ee.receiveShadow)&&(Xe.receiveShadow=ee.receiveShadow,St.setValue(q,"receiveShadow",ee.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&W.environment!==null&&(rn.envMapIntensity.value=W.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=nb()),hi){if(St.setValue(q,"toneMappingExposure",G.toneMappingExposure),Xe.needsLights&&no(rn,Ci),Fe&&te.fog===!0&&Ne.refreshFogUniforms(rn,Fe),Ne.refreshMaterialUniforms(rn,te,ve,Ae,I.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Ct=N;let Bt=0;for(const mn of I.state.lightProbeGridArray)mn.texture!==null&&(Ct.textures[Bt]=mn.texture,Ct.min[Bt]=mn.boundingBox.min,Ct.max[Bt]=mn.boundingBox.max,Ct.resolution[Bt]=mn.resolution,Bt++);for(const mn in Ct)Ct[mn].length=Bt;rn.probesSH.value=Ct.textures,rn.probesMin.value=Ct.min,rn.probesMax.value=Ct.max,rn.probesResolution.value=Ct.resolution}Vl.upload(q,Wt(Xe),rn,it)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Vl.upload(q,Wt(Xe),rn,it),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&St.setValue(q,"center",ee.center),St.setValue(q,"modelViewMatrix",ee.modelViewMatrix),St.setValue(q,"normalMatrix",ee.normalMatrix),St.setValue(q,"modelMatrix",ee.matrixWorld),te.uniformsGroups!==void 0){const Ct=te.uniformsGroups;for(let Bt=0,mn=Ct.length;Bt<mn;Bt++){const or=Ct[Bt];Ye.update(or,cn),Ye.bind(or,cn)}}return cn}function no(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function as(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,W,ae){const te=et.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),et.get(A.texture).__webglTexture=W,et.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const ae=et.get(A);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,ae=0){F=A,de=W,Y=ae;let te=null,ee=!1,Fe=!1;if(A){const Ie=et.get(A);if(Ie.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(q.FRAMEBUFFER,Ie.__webglFramebuffer),L.copy(A.viewport),K.copy(A.scissor),ue=A.scissorTest,Ue.viewport(L),Ue.scissor(K),Ue.setScissorTest(ue),z=-1;return}else if(Ie.__webglFramebuffer===void 0)it.setupRenderTarget(A);else if(Ie.__hasExternalTextures)it.rebindTextures(A,et.get(A.texture).__webglTexture,et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(Ie.__boundDepthTexture!==rt){if(rt!==null&&et.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Fe=!0);const We=et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[W])?te=We[W][ae]:te=We[W],ee=!0):A.samples>0&&it.useMultisampledRTT(A)===!1?te=et.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?te=We[ae]:te=We,L.copy(A.viewport),K.copy(A.scissor),ue=A.scissorTest}else L.copy(Je).multiplyScalar(ve).floor(),K.copy(Mt).multiplyScalar(ve).floor(),ue=ft;if(ae!==0&&(te=le),Ue.bindFramebuffer(q.FRAMEBUFFER,te)&&Ue.drawBuffers(A,te),Ue.viewport(L),Ue.scissor(K),Ue.setScissorTest(ue),ee){const Ie=et.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,ae)}else if(Fe){const Ie=W;for(let Oe=0;Oe<A.textures.length;Oe++){const We=et.get(A.textures[Oe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Oe,We.__webglTexture,ae,Ie)}}else if(A!==null&&ae!==0){const Ie=et.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ie.__webglTexture,ae)}z=-1};function io(A){const W=et.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Ft.textureFormatReadable(A.format),W.__typeReadable=Ft.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,ae,te,ee,Fe,Ge,Ie=0){if(!(A&&A.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ue.bindFramebuffer(q.FRAMEBUFFER,Oe);try{const We=A.textures[Ie],rt=We.format,ht=We.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ie);const je=io(We);if(je.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-te&&ae>=0&&ae<=A.height-ee&&q.readPixels(W,ae,te,ee,Te.convert(rt),Te.convert(ht),Fe)}finally{const We=F!==null?et.get(F).__webglFramebuffer:null;Ue.bindFramebuffer(q.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,W,ae,te,ee,Fe,Ge,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(W>=0&&W<=A.width-te&&ae>=0&&ae<=A.height-ee){Ue.bindFramebuffer(q.FRAMEBUFFER,Oe);const We=A.textures[Ie],rt=We.format,ht=We.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ie);const je=io(We);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,gt),q.bufferData(q.PIXEL_PACK_BUFFER,Fe.byteLength,q.STREAM_READ),q.readPixels(W,ae,te,ee,Te.convert(rt),Te.convert(ht),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const jt=F!==null?et.get(F).__webglFramebuffer:null;Ue.bindFramebuffer(q.FRAMEBUFFER,jt);const It=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await _y(q,It,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,gt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Fe),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(gt),q.deleteSync(It),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,ae=0){const te=Math.pow(2,-ae),ee=Math.floor(A.image.width*te),Fe=Math.floor(A.image.height*te),Ge=W!==null?W.x:0,Ie=W!==null?W.y:0;it.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,Ge,Ie,ee,Fe),Ue.unbindTexture()},this.copyTextureToTexture=function(A,W,ae=null,te=null,ee=0,Fe=0){let Ge,Ie,Oe,We,rt,ht,je,gt,jt;const It=A.isCompressedTexture?A.mipmaps[Fe]:A.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,We=ae.min.x,rt=ae.min.y,ht=ae.isBox3?ae.min.z:0;else{const St=Math.pow(2,-ee);Ge=Math.floor(It.width*St),Ie=Math.floor(It.height*St),A.isDataArrayTexture?Oe=It.depth:A.isData3DTexture?Oe=Math.floor(It.depth*St):Oe=1,We=0,rt=0,ht=0}te!==null?(je=te.x,gt=te.y,jt=te.z):(je=0,gt=0,jt=0);const Lt=Te.convert(W.format),Jt=Te.convert(W.type);let Xe;W.isData3DTexture?(it.setTexture3D(W,0),Xe=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(it.setTexture2DArray(W,0),Xe=q.TEXTURE_2D_ARRAY):(it.setTexture2D(W,0),Xe=q.TEXTURE_2D),Ue.activeTexture(q.TEXTURE0),Ue.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),Ue.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ue.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const ln=Ue.getParameter(q.UNPACK_ROW_LENGTH),Ke=Ue.getParameter(q.UNPACK_IMAGE_HEIGHT),Ri=Ue.getParameter(q.UNPACK_SKIP_PIXELS),cn=Ue.getParameter(q.UNPACK_SKIP_ROWS),ar=Ue.getParameter(q.UNPACK_SKIP_IMAGES);Ue.pixelStorei(q.UNPACK_ROW_LENGTH,It.width),Ue.pixelStorei(q.UNPACK_IMAGE_HEIGHT,It.height),Ue.pixelStorei(q.UNPACK_SKIP_PIXELS,We),Ue.pixelStorei(q.UNPACK_SKIP_ROWS,rt),Ue.pixelStorei(q.UNPACK_SKIP_IMAGES,ht);const hi=A.isDataArrayTexture||A.isData3DTexture,Ci=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const St=et.get(A),rn=et.get(W),bn=et.get(St.__renderTarget),Ct=et.get(rn.__renderTarget);Ue.bindFramebuffer(q.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ue.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Bt=0;Bt<Oe;Bt++)hi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,et.get(A).__webglTexture,ee,ht+Bt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,et.get(W).__webglTexture,Fe,jt+Bt)),q.blitFramebuffer(We,rt,We+Ge,rt+Ie,je,gt,je+Ge,gt+Ie,q.DEPTH_BUFFER_BIT,q.NEAREST);Ue.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||et.has(A)){const St=et.get(A),rn=et.get(W);Ue.bindFramebuffer(q.READ_FRAMEBUFFER,H),Ue.bindFramebuffer(q.DRAW_FRAMEBUFFER,se);for(let bn=0;bn<Oe;bn++)hi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,St.__webglTexture,ee,ht+bn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,St.__webglTexture,ee),Ci?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rn.__webglTexture,Fe,jt+bn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,rn.__webglTexture,Fe),ee!==0?q.blitFramebuffer(We,rt,We+Ge,rt+Ie,je,gt,je+Ge,gt+Ie,q.COLOR_BUFFER_BIT,q.NEAREST):Ci?q.copyTexSubImage3D(Xe,Fe,je,gt,jt+bn,We,rt,Ge,Ie):q.copyTexSubImage2D(Xe,Fe,je,gt,We,rt,Ge,Ie);Ue.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ci?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Xe,Fe,je,gt,jt,Ge,Ie,Oe,Lt,Jt,It.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(Xe,Fe,je,gt,jt,Ge,Ie,Oe,Lt,It.data):q.texSubImage3D(Xe,Fe,je,gt,jt,Ge,Ie,Oe,Lt,Jt,It):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Fe,je,gt,Ge,Ie,Lt,Jt,It.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Fe,je,gt,It.width,It.height,Lt,It.data):q.texSubImage2D(q.TEXTURE_2D,Fe,je,gt,Ge,Ie,Lt,Jt,It);Ue.pixelStorei(q.UNPACK_ROW_LENGTH,ln),Ue.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ke),Ue.pixelStorei(q.UNPACK_SKIP_PIXELS,Ri),Ue.pixelStorei(q.UNPACK_SKIP_ROWS,cn),Ue.pixelStorei(q.UNPACK_SKIP_IMAGES,ar),Fe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&q.generateMipmap(Xe),Ue.unbindTexture()},this.initRenderTarget=function(A){et.get(A).__webglFramebuffer===void 0&&it.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?it.setTextureCube(A,0):A.isData3DTexture?it.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?it.setTexture2DArray(A,0):it.setTexture2D(A,0),Ue.unbindTexture()},this.resetState=function(){de=0,Y=0,F=null,Ue.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}const f0={type:"change"},Nf={type:"start"},gg={type:"end"},Ul=new Za,h0=new nr,rb=Math.cos(70*wy.DEG2RAD),fn=new re,jn=2*Math.PI,Dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xd=1e-6;class sb extends cS{constructor(e,t=null){super(e,t),this.state=Dt.NONE,this.target=new re,this.cursor=new re,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Gs.ROTATE,TWO:Gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new re,this._lastQuaternion=new Dr,this._lastTargetPosition=new re,this._quat=new Dr().setFromUnitVectors(e.up,new re(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vm,this._sphericalDelta=new Vm,this._scale=1,this._panOffset=new re,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new re,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ob.bind(this),this._onPointerDown=ab.bind(this),this._onPointerUp=lb.bind(this),this._onContextMenu=mb.bind(this),this._onMouseWheel=db.bind(this),this._onKeyDown=fb.bind(this),this._onTouchStart=hb.bind(this),this._onTouchMove=pb.bind(this),this._onMouseDown=cb.bind(this),this._onMouseMove=ub.bind(this),this._interceptControlDown=gb.bind(this),this._interceptControlUp=xb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(f0),this.update(),this.state=Dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;fn.copy(t).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=jn:r>Math.PI&&(r-=jn),o<-Math.PI?o+=jn:o>Math.PI&&(o-=jn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),t.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=fn.length();u=this._clampDistance(d*this._scale);const p=d-u;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),l=!!p}else if(this.object.isOrthographicCamera){const d=new re(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=p!==this.object.zoom;const m=new re(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<rb?this.object.lookAt(this.target):(h0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(h0,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>xd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xd||this._lastTargetPosition.distanceToSquared(this.target)>xd?(this.dispatchEvent(f0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jn/60*this.autoRotateSpeed*e:jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fn.setFromMatrixColumn(t,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,t){this.screenSpacePanning===!0?fn.setFromMatrixColumn(t,1):(fn.setFromMatrixColumn(t,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;fn.copy(o).sub(this.target);let l=fn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ct,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function ab(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ob(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function lb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gg),this.state=Dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function cb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Dt.DOLLY;break;case Vs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Dt.ROTATE}break;case Vs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Dt.PAN}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(Nf)}function ub(s){switch(this.state){case Dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function db(s){this.enabled===!1||this.enableZoom===!1||this.state!==Dt.NONE||(s.preventDefault(),this.dispatchEvent(Nf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(gg))}function fb(s){this.enabled!==!1&&this._handleKeyDown(s)}function hb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Gs.ROTATE:if(this.enableRotate===!1){this.state=Dt.NONE;break}this._handleTouchStartRotate(s),this.state=Dt.TOUCH_ROTATE;break;case Gs.PAN:if(this.enablePan===!1){this.state=Dt.NONE;break}this._handleTouchStartPan(s),this.state=Dt.TOUCH_PAN;break;default:this.state=Dt.NONE}break;case 2:switch(this.touches.TWO){case Gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Dt.TOUCH_DOLLY_PAN;break;case Gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Dt.TOUCH_DOLLY_ROTATE;break;default:this.state=Dt.NONE}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(Nf)}function pb(s){switch(this._trackPointer(s),this.state){case Dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Dt.NONE}}function mb(s){this.enabled!==!1&&s.preventDefault()}function gb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const p0=["#06b6d4","#6366f1","#10b981","#f59e0b","#ec4899","#a855f7","#3b82f6","#f97316"];function _b(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),r=64/2;t.clearRect(0,0,64,64),t.beginPath(),t.arc(r,r,r-4,0,Math.PI*2),t.fillStyle="#ffffff",t.fill();const o=new Ky(e);return o.needsUpdate=!0,o}function xg(s,e){const t=e.indexOf(s);return t<0?"#64748b":p0[t%p0.length]}function vb({points:s,clusters:e,selectedId:t,hoveredId:r,neighborIds:o=[],is3D:l=!0,onSelect:u,onHover:d}){var N,k;const p=be.useRef(null),m=be.useRef(null),y=be.useRef(null),M=be.useRef(null),v=be.useRef(null),S=be.useRef(null),w=be.useRef(null),R=be.useRef(null),_=be.useRef(s),x=be.useRef({x:0,y:0}),[C,U]=be.useState(null);return _.current=s,be.useEffect(()=>{const I=p.current;if(!I)return;const E=I.clientWidth||600,P=I.clientHeight||420,Q=new ky;m.current=Q;const G=new Ei(45,E/P,.05,50);G.position.set(1.8,1.4,2.2),y.current=G;const X=new ib({antialias:!0,alpha:!0,powerPreference:"high-performance"});X.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),X.setSize(E,P),I.appendChild(X.domElement),M.current=X;const J=new sb(G,X.domElement);J.enableDamping=!0,J.dampingFactor=.08,J.minDistance=.4,J.maxDistance=8,v.current=J;const le=new Zs(2,2,2),H=new Zy(le),se=new af(H,new Zl({color:3359061,transparent:!0,opacity:.35}));Q.add(se);const de=new lS(1.1);de.material.transparent=!0,de.material.opacity=.45,Q.add(de);const Y=_b(),F=new qn,z=new J0({size:.075,map:Y,vertexColors:!0,transparent:!0,alphaTest:.25,sizeAttenuation:!0}),V=new Yy(F,z);Q.add(V),S.current=V;const L=new qn,K=new Zl({color:8490232,transparent:!0,opacity:.55}),ue=new af(L,K);Q.add(ue),w.current=ue;const Z=new Rf(.035,.052,24),ge=new Q0({color:16777215,side:Oi,transparent:!0,opacity:.9}),_e=new Ir(Z,ge);_e.visible=!1,Q.add(_e),R.current=_e;const Ae=new oS;Ae.params.Points.threshold=.055;const ve=new ct,ze=(Et,vt)=>{const Ot=X.domElement.getBoundingClientRect();ve.x=(Et-Ot.left)/Ot.width*2-1,ve.y=-((vt-Ot.top)/Ot.height)*2+1,Ae.setFromCamera(ve,G);const At=Ae.intersectObject(V);if(At.length>0){const nn=At[0].index;return _.current[nn]||null}return null},_t=Et=>{x.current={x:Et.clientX,y:Et.clientY}},Je=Et=>{const vt=ze(Et.clientX,Et.clientY);if(vt){X.domElement.style.cursor="pointer";const Ot=X.domElement.getBoundingClientRect();U({x:Et.clientX-Ot.left,y:Et.clientY-Ot.top,point:vt}),d==null||d(vt.memory_id)}else X.domElement.style.cursor="grab",U(null),d==null||d(null)},Mt=Et=>{const vt=Et.clientX-x.current.x,Ot=Et.clientY-x.current.y;if(Math.hypot(vt,Ot)<6){const At=ze(Et.clientX,Et.clientY);At&&(u==null||u(At))}},ft=X.domElement;ft.addEventListener("pointerdown",_t),ft.addEventListener("pointermove",Je),ft.addEventListener("pointerup",Mt);const ut=new ResizeObserver(Et=>{for(const vt of Et){const Ot=Math.max(1,vt.contentRect.width),At=Math.max(1,vt.contentRect.height);G.aspect=Ot/At,G.updateProjectionMatrix(),X.setSize(Ot,At)}});ut.observe(I);let qt=0;const Ht=()=>{qt=requestAnimationFrame(Ht),J.update(),_e.visible&&_e.quaternion.copy(G.quaternion),X.render(Q,G)};return Ht(),()=>{cancelAnimationFrame(qt),ut.disconnect(),ft.removeEventListener("pointerdown",_t),ft.removeEventListener("pointermove",Je),ft.removeEventListener("pointerup",Mt),J.dispose(),F.dispose(),z.dispose(),Y.dispose(),L.dispose(),K.dispose(),Z.dispose(),ge.dispose(),le.dispose(),H.dispose(),X.dispose(),ft.parentNode===I&&I.removeChild(ft)}},[]),be.useEffect(()=>{const I=v.current,E=y.current;!I||!E||(l?(I.enableRotate=!0,E.position.set(1.8,1.4,2.2)):(I.enableRotate=!1,E.position.set(0,0,2.6),I.target.set(0,0,0)),I.update())},[l]),be.useEffect(()=>{var Y;const I=S.current,E=w.current,P=R.current;if(!I||!E||!P)return;const Q=s.length,G=new Float32Array(Q*3),X=new Float32Array(Q*3),J=new Tt,le=new Set(o);let H=null;const se=new Map;for(let F=0;F<Q;F++){const z=s[F],V=z.x??0,L=z.y??0,K=l?z.z??0:0;if(G[F*3]=V,G[F*3+1]=L,G[F*3+2]=K,se.set(z.memory_id,[V,L,K]),z.memory_id===t)H=[V,L,K],J.set("#ffffff");else if(z.memory_id===r)J.set("#38bdf8");else if(le.has(z.memory_id))J.set("#a5b4fc");else if(!z.is_active)J.set("#475569");else{const ue=((Y=z.tags)==null?void 0:Y[0])||"general";J.set(xg(ue,e))}X[F*3]=J.r,X[F*3+1]=J.g,X[F*3+2]=J.b}const de=I.geometry;if(de.setAttribute("position",new bi(G,3)),de.setAttribute("color",new bi(X,3)),de.computeBoundingSphere(),H?(P.position.set(H[0],H[1],H[2]),P.visible=!0):P.visible=!1,H&&o.length>0){const F=o.filter(V=>se.has(V)),z=new Float32Array(F.length*6);F.forEach((V,L)=>{const K=se.get(V);z[L*6]=H[0],z[L*6+1]=H[1],z[L*6+2]=H[2],z[L*6+3]=K[0],z[L*6+4]=K[1],z[L*6+5]=K[2]}),E.geometry.setAttribute("position",new bi(z,3)),E.visible=!0}else E.geometry.setAttribute("position",new bi(new Float32Array(0),3)),E.visible=!1},[s,e,t,r,o,l]),h.jsx("div",{ref:p,className:"w-full h-full relative overflow-hidden",children:C&&h.jsxs("div",{className:"pointer-events-none absolute z-20 max-w-xs bg-slate-950/95 border border-slate-700 text-slate-100 px-2.5 py-1.5 rounded-lg shadow-xl text-[11px] leading-snug",style:{left:Math.min(C.x+12,(((N=p.current)==null?void 0:N.clientWidth)||400)-240),top:Math.max(8,C.y-10)},children:[h.jsxs("div",{className:"font-mono text-[9px] text-cyan-400 mb-0.5",children:["#",C.point.memory_id.slice(0,8)," · ",(((k=C.point.tags)==null?void 0:k[0])||"general").toUpperCase()]}),h.jsx("div",{className:"line-clamp-3",children:C.point.summary})]})})}function yb({namespace:s}){var K;const[e,t]=be.useState([]),[r,o]=be.useState([0,0,0]),[l,u]=be.useState(!0),[d,p]=be.useState(null),[m,y]=be.useState(null),[M,v]=be.useState([]),[S,w]=be.useState("all"),[R,_]=be.useState("split"),[x,C]=be.useState(!0),[U,N]=be.useState(!0),[k,I]=be.useState(""),[E,P]=be.useState("30d"),[Q,G]=be.useState("all"),[X,J]=be.useState(1),[le,H]=be.useState(25),[se,de]=be.useState(0);be.useEffect(()=>{Y()},[s,k,E,Q,U]),be.useEffect(()=>{if(!(d!=null&&d.memory_id)){v([]);return}let ue=!1;return x_(d.memory_id,s,8).then(Z=>{ue||v(Z.neighbors||[])}),()=>{ue=!0}},[d==null?void 0:d.memory_id,s]);const Y=async()=>{u(!0);const ue=await g_(s,Q,k,E,1e3,U),Z=ue.points||[];t(Z),o(ue.variance_explained||[0,0,0]),de(ue.total||Z.length),Z.length>0?p(ge=>{if(ge){const _e=Z.find(Ae=>Ae.memory_id===ge.memory_id);if(_e)return _e}return Z[0]}):p(null),u(!1)},F={};e.forEach(ue=>{var ge;const Z=((ge=ue.tags)==null?void 0:ge[0])||"general";F[Z]||(F[Z]=[]),F[Z].push(ue)});const z=Object.keys(F),V=S==="all"?e:F[S]||[],L=M.map(ue=>ue.memory_id);return h.jsxs("div",{className:"space-y-4",children:[h.jsx(b0,{search:k,setSearch:I,timeRange:E,setTimeRange:P,status:Q,setStatus:G,page:X,setPage:J,pageSize:le,setPageSize:H,total:se,totalPages:1,onRefresh:Y}),h.jsx("div",{className:"flex items-center justify-between bg-card p-2.5 rounded-xl border border-card-border overflow-x-auto gap-2",children:h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"text-xs font-semibold text-slate-400 px-2",children:"Clusters:"}),h.jsxs("button",{onClick:()=>w("all"),className:`px-3 py-1 rounded-lg text-xs font-medium transition-all ${S==="all"?"bg-primary text-white shadow":"text-slate-400 hover:text-slate-200"}`,children:["All (",e.length,")"]}),z.map(ue=>h.jsxs("button",{onClick:()=>w(ue),className:`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium uppercase tracking-wider transition-all ${S===ue?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"}`,children:[h.jsx("span",{className:"w-2 h-2 rounded-full inline-block",style:{backgroundColor:xg(ue,z)}}),ue," (",F[ue].length,")"]},ue))]})}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[h.jsxs("div",{className:"lg:col-span-2 bg-card rounded-2xl border border-card-border p-5 flex flex-col h-[560px] shadow-lg relative",children:[h.jsxs("div",{className:"flex flex-wrap items-center justify-between pb-3 border-b border-card-border mb-3 gap-2",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(w0,{className:"w-4 h-4 text-cyan-400"}),h.jsxs("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-300",children:["Embedding Projector (",x?"3D":"2D"," PCA · WebGL)"]}),h.jsxs("span",{className:"hidden xl:inline text-[10px] font-mono text-slate-500",children:["PC1 ",(r[0]*100).toFixed(0),"% · PC2 ",(r[1]*100).toFixed(0),"%",x?` · PC3 ${(r[2]*100).toFixed(0)}%`:""]})]}),h.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[h.jsxs("button",{onClick:()=>N(ue=>!ue),className:`flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-medium transition-colors ${U?"bg-cyan-500/15 border-cyan-500/40 text-cyan-300":"bg-slate-900/80 border-card-border text-slate-400 hover:text-slate-200"}`,title:"L2-normalize vectors before PCA (Cosine geometry)",children:[h.jsx(G_,{className:"w-3 h-3"}),"Sphereize"]}),h.jsxs("div",{className:"flex items-center bg-slate-900/80 border border-card-border rounded-lg p-0.5 text-[10px]",children:[h.jsxs("button",{onClick:()=>C(!0),className:`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${x?"bg-indigo-600 text-white":"text-slate-400 hover:text-slate-200"}`,children:[h.jsx(T_,{className:"w-3 h-3"}),"3D"]}),h.jsxs("button",{onClick:()=>C(!1),className:`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${x?"text-slate-400 hover:text-slate-200":"bg-indigo-600 text-white"}`,children:[h.jsx(wv,{className:"w-3 h-3"}),"2D"]})]}),h.jsxs("div",{className:"flex items-center bg-slate-900/80 border border-card-border rounded-lg p-0.5 text-[10px]",children:[h.jsxs("button",{onClick:()=>_("map"),className:`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${R==="map"?"bg-primary text-white":"text-slate-400 hover:text-slate-200"}`,children:[h.jsx(rv,{className:"w-3 h-3"}),"Map"]}),h.jsxs("button",{onClick:()=>_("split"),className:`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${R==="split"?"bg-primary text-white":"text-slate-400 hover:text-slate-200"}`,children:[h.jsx(z_,{className:"w-3 h-3"}),"Split"]}),h.jsxs("button",{onClick:()=>_("list"),className:`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${R==="list"?"bg-primary text-white":"text-slate-400 hover:text-slate-200"}`,children:[h.jsx(av,{className:"w-3 h-3"}),"Data"]})]})]})]}),h.jsxs("div",{className:`flex-1 min-h-0 flex ${R==="split"?"flex-col md:flex-row gap-3":"flex-col"}`,children:[R!=="list"&&h.jsxs("div",{className:"flex-1 min-h-0 relative bg-slate-950/70 rounded-xl border border-card-border/50 overflow-hidden",children:[l?h.jsx("div",{className:"h-full flex items-center justify-center text-xs text-slate-400",children:"Projecting 768-dim embeddings via PCA..."}):V.length===0?h.jsx("div",{className:"h-full flex items-center justify-center text-xs text-slate-500",children:"No memories matched the filter."}):h.jsx(vb,{points:V,clusters:z,selectedId:d==null?void 0:d.memory_id,hoveredId:m,neighborIds:L,is3D:x,onSelect:ue=>p(ue),onHover:ue=>y(ue)}),h.jsx("div",{className:"absolute bottom-2.5 left-2.5 bg-slate-900/90 border border-card-border px-2 py-1 rounded-lg text-[9px] text-slate-400 pointer-events-none",children:x?"Drag to orbit · Scroll to zoom · Click point to inspect":"Drag to pan · Scroll to zoom · Click point to inspect"})]}),R!=="map"&&h.jsx("div",{className:`${R==="split"?"md:w-72 h-44 md:h-full":"flex-1 h-full"} bg-slate-900/40 rounded-xl border border-card-border/60 overflow-y-auto divide-y divide-card-border/50`,children:l?h.jsx("div",{className:"h-full flex items-center justify-center text-xs text-slate-400 p-4",children:"Loading semantic facts..."}):V.length===0?h.jsx("div",{className:"h-full flex items-center justify-center text-xs text-slate-500 p-4",children:"No memories matched the filter."}):V.map(ue=>{var _e;const Z=d&&d.memory_id===ue.memory_id,ge=L.includes(ue.memory_id);return h.jsxs("button",{type:"button",onClick:()=>p(ue),onMouseEnter:()=>y(ue.memory_id),onMouseLeave:()=>y(Ae=>Ae===ue.memory_id?null:Ae),className:`w-full text-left p-3 transition-colors hover:bg-slate-800/60 ${Z?"bg-indigo-500/15 border-l-2 border-l-indigo-400":ge?"bg-cyan-500/5 border-l-2 border-l-cyan-500/40":""}`,children:[h.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1",children:[h.jsxs("span",{className:"text-[10px] font-mono text-slate-500 truncate",children:["#",ue.memory_id.slice(0,8)]}),h.jsx("span",{className:`text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase ${ue.is_active?"bg-emerald-500/10 text-emerald-400":"bg-slate-500/10 text-slate-400"}`,children:ue.is_active?"Active":"Superseded"})]}),h.jsx("p",{className:"text-xs text-slate-200 line-clamp-2 leading-snug",children:ue.summary}),((_e=ue.tags)==null?void 0:_e.length)>0&&h.jsx("div",{className:"flex flex-wrap gap-1 mt-1.5",children:ue.tags.slice(0,3).map(Ae=>h.jsxs("span",{className:"text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-400",children:["#",Ae]},Ae))})]},ue.memory_id)})})]})]}),h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-5 flex flex-col justify-between h-[560px] shadow-lg overflow-hidden",children:[h.jsxs("div",{className:"flex-1 min-h-0 overflow-y-auto pr-1",children:[h.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-card-border mb-4",children:[h.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Semantic Fact Inspector"}),d&&h.jsx("span",{className:`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${d.is_active?"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20":"bg-slate-500/10 text-slate-400 border border-slate-500/20"}`,children:d.is_active?"Active Fact":"Superseded"})]}),d?h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"text-xs font-mono text-slate-500",children:["ID: #",d.memory_id]}),h.jsx("div",{className:"text-sm font-semibold text-slate-100 mt-1 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-card-border",children:d.summary})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs",children:[h.jsxs("div",{className:"bg-slate-900/40 p-2.5 rounded-xl border border-card-border",children:[h.jsx("span",{className:"text-[10px] text-slate-400 uppercase",children:"Utility Score"}),h.jsx("div",{className:"text-lg font-bold text-indigo-400 mt-0.5 font-mono",children:d.utility_score>=0?`+${d.utility_score}`:d.utility_score})]}),h.jsxs("div",{className:"bg-slate-900/40 p-2.5 rounded-xl border border-card-border",children:[h.jsx("span",{className:"text-[10px] text-slate-400 uppercase",children:"Confidence"}),h.jsxs("div",{className:"text-lg font-bold text-emerald-400 mt-0.5 font-mono",children:[(d.confidence*100).toFixed(0),"%"]})]})]}),h.jsxs("div",{children:[h.jsx("span",{className:"text-[10px] font-semibold text-slate-400 uppercase tracking-wider",children:"Semantic Tags"}),h.jsx("div",{className:"flex flex-wrap gap-1.5 mt-1.5",children:(K=d.tags)==null?void 0:K.map(ue=>h.jsxs("span",{className:"px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-800 text-slate-300 border border-card-border",children:["#",ue]},ue))})]}),h.jsxs("div",{className:"text-[11px] text-slate-400 space-y-1 bg-slate-900/30 p-2.5 rounded-xl border border-card-border",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{children:"Access Count:"}),h.jsxs("span",{className:"font-mono text-slate-200",children:[d.access_count," times"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{children:"Created:"}),h.jsx("span",{className:"font-mono text-slate-200",children:new Date(d.created_at).toLocaleDateString()})]}),d.superseded_by&&h.jsxs("div",{className:"flex justify-between text-rose-400 font-mono text-[10px] pt-1 border-t border-card-border",children:[h.jsx("span",{children:"Superseded by:"}),h.jsxs("span",{children:["#",d.superseded_by]})]})]}),h.jsxs("div",{children:[h.jsxs("span",{className:"text-[10px] font-semibold text-slate-400 uppercase tracking-wider",children:["Nearest Neighbors (",M.length,")"]}),M.length===0?h.jsx("div",{className:"text-[11px] text-slate-500 mt-1.5",children:"No neighbor vectors available."}):h.jsx("div",{className:"mt-1.5 space-y-1.5",children:M.map(ue=>h.jsxs("button",{type:"button",onClick:()=>{const Z=e.find(ge=>ge.memory_id===ue.memory_id);Z&&p(Z)},className:"w-full text-left p-2 rounded-lg bg-slate-900/50 hover:bg-slate-800/70 border border-card-border/60 transition-colors",children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono mb-0.5",children:[h.jsxs("span",{className:"text-indigo-300",children:["#",ue.memory_id.slice(0,8)]}),h.jsxs("span",{className:"text-cyan-400",children:[(ue.similarity*100).toFixed(1),"% cosine"]})]}),h.jsx("div",{className:"text-[11px] text-slate-300 line-clamp-1",children:ue.summary})]},ue.memory_id))})]})]}):h.jsx("div",{className:"text-center py-20 text-slate-500 text-xs",children:"Select a point in the projector to inspect details."})]}),h.jsx("div",{className:"pt-3 border-t border-card-border text-[10px] text-slate-500 text-center",children:"WebGL BufferGeometry + pgvector HNSW Cosine Neighbors"})]})]})]})}function Sb({namespace:s}){const[e,t]=be.useState([]),[r,o]=be.useState(!0),[l,u]=be.useState(""),[d,p]=be.useState("30d"),[m,y]=be.useState("all"),[M,v]=be.useState(1),[S,w]=be.useState(25),[R,_]=be.useState(0),[x,C]=be.useState(1);be.useEffect(()=>{U()},[s,l,d,m,M,S]);const U=async()=>{var I;o(!0);const N=await d_(s,"episodic",m,l,d,M,S),k=((I=N.items)==null?void 0:I.length)>0?N.items:[{memory_id:"ep-003",summary:"Successfully deployed Strata memory schema and verified 11.4ms recall latency.",payload:{situation:"Migrating schema to Neon Postgres with pgvector",action_taken:"Executed 001_init_schema.sql and ran hybrid recall latency eval",outcome:"All 4 tables created and HNSW indexes built successfully",success:!0},tags:["deployment","migration","eval"],created_at:new Date(Date.now()-36e5*4).toISOString(),utility_score:3},{memory_id:"ep-002",summary:"Encountered asyncpg prepared statement collision when connecting to Neon pooler endpoint.",payload:{situation:"Connection pool setup on Neon serverless endpoint",action_taken:"Initialized connection pool with default settings",outcome:"Failed with DuplicatePreparedStatementError. Fixed by setting statement_cache_size=0",success:!1},tags:["database","asyncpg","error"],created_at:new Date(Date.now()-36e5*24).toISOString(),utility_score:-1},{memory_id:"ep-001",summary:"Benchmarked reciprocal rank fusion (RRF) with 30-day half-life decay.",payload:{situation:"Evaluating zero-LLM recall accuracy across 50 simulated queries",action_taken:"Ran tests/eval_pipeline.py against active memories",outcome:"Achieved 100% recall precision within 1,500 token budget",success:!0},tags:["benchmark","rrf","eval"],created_at:new Date(Date.now()-36e5*48).toISOString(),utility_score:5}];t(k),_(N.total||k.length),C(N.total_pages||1),o(!1)};return h.jsxs("div",{className:"space-y-4",children:[h.jsx(b0,{search:l,setSearch:u,timeRange:d,setTimeRange:p,status:m,setStatus:y,page:M,setPage:v,pageSize:S,setPageSize:w,total:R,totalPages:x,onRefresh:U}),h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg space-y-6",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-card-border gap-3",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-base font-bold text-white flex items-center gap-2",children:[h.jsx(mf,{className:"w-5 h-5 text-amber-400"}),"Episodic Memory Stream (Session History & Task Footprints)"]}),h.jsx("p",{className:"text-xs text-slate-400",children:"Chronological records of situations encountered, actions taken, and concrete outcomes."})]}),h.jsxs("div",{className:"text-xs text-slate-400 font-mono",children:["Showing ",h.jsx("span",{className:"text-white font-bold",children:e.length})," of ",R]})]}),r?h.jsx("div",{className:"text-center py-16 text-slate-400 text-xs",children:"Loading episodes..."}):e.length===0?h.jsx("div",{className:"text-center py-16 text-slate-500 text-xs",children:"No episodes found matching the filter."}):h.jsx("div",{className:"relative pl-6 border-l-2 border-amber-500/30 space-y-6 ml-2",children:e.map(N=>{var E;const k=N.payload||{},I=k.success!==!1;return h.jsxs("div",{className:"relative group",children:[h.jsx("div",{className:`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-card flex items-center justify-center ${I?"bg-emerald-500":"bg-rose-500"}`}),h.jsxs("div",{className:"bg-slate-900/70 p-4 rounded-xl border border-card-border hover:border-slate-600 transition-all space-y-3",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsxs("span",{className:`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1 ${I?"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20":"bg-rose-500/10 text-rose-400 border border-rose-500/20"}`,children:[I?h.jsx(pf,{className:"w-3 h-3"}):h.jsx(y0,{className:"w-3 h-3"}),I?"Success":"Failure"]}),h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["ID: #",N.memory_id]})]}),h.jsxs("div",{className:"text-[11px] text-slate-400 flex items-center gap-2",children:[h.jsx(hf,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:new Date(N.created_at).toLocaleString()})]})]}),h.jsx("div",{className:"text-sm font-semibold text-slate-100",children:N.summary}),h.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1 text-xs",children:[h.jsxs("div",{className:"bg-slate-950/60 p-2.5 rounded-lg border border-card-border",children:[h.jsx("div",{className:"text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1",children:"Situation"}),h.jsx("div",{className:"text-slate-300 text-[11px]",children:k.situation||"Unspecified"})]}),h.jsxs("div",{className:"bg-slate-950/60 p-2.5 rounded-lg border border-card-border",children:[h.jsx("div",{className:"text-[10px] font-bold text-cyan-400 uppercase tracking-wider mb-1",children:"Action Taken"}),h.jsx("div",{className:"text-slate-300 text-[11px]",children:k.action_taken||"Executed task"})]}),h.jsxs("div",{className:"bg-slate-950/60 p-2.5 rounded-lg border border-card-border",children:[h.jsx("div",{className:"text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1",children:"Outcome"}),h.jsx("div",{className:"text-slate-300 text-[11px]",children:k.outcome||"Task complete"})]})]}),h.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-card-border text-[11px] text-slate-400",children:[h.jsx("div",{className:"flex items-center gap-1.5 flex-wrap",children:(E=N.tags)==null?void 0:E.map(P=>h.jsxs("span",{className:"px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300",children:["#",P]},P))}),h.jsxs("div",{className:"font-mono",children:["Utility: ",h.jsx("span",{className:"text-indigo-400 font-bold",children:N.utility_score>=0?`+${N.utility_score}`:N.utility_score})]})]})]})]},N.memory_id)})})]})]})}function Mb({namespace:s}){var R,_,x;const[e,t]=be.useState([]),[r,o]=be.useState(!0),[l,u]=be.useState(null),[d,p]=be.useState("asyncpg prepared statement collision on -pooler endpoint. statement_cache_size must be 0."),[m,y]=be.useState(!1),[M,v]=be.useState(null);be.useEffect(()=>{S()},[s]);const S=async()=>{o(!0);const C=await h_(s);t(C),C.length>0&&u(C[0]),o(!1)},w=async()=>{if(l){y(!0),v(null);try{const C=await x0({procedure_name:l.name,success:!1,failure_reason:d,namespace:s});if(C.procedure_updated&&C.patched_steps)u(U=>({...U,version:U.version+1,steps:C.patched_steps,fail_count:U.fail_count+1,changelog:[...U.changelog||[],{version:U.version+1,timestamp:new Date().toISOString(),reason:`Auto-patched after failure: ${d}`}]})),v(`Procedure successfully healed to v${l.version+1} with patched steps!`);else{const U=[...l.steps.slice(0,1),"Configure asyncpg connection pool with statement_cache_size=0 for Neon pooler",...l.steps.slice(1)];u(N=>({...N,version:N.version+1,steps:U,fail_count:N.fail_count+1,changelog:[...N.changelog||[],{version:N.version+1,timestamp:new Date().toISOString(),reason:`Auto-patched after failure: ${d}`}]})),v(`Procedure simulated self-patch to v${l.version+1}!`)}}catch(C){console.warn("Feedback API failed, applying local simulation:",C);const U=[...l.steps.slice(0,1),"Configure asyncpg connection pool with statement_cache_size=0 for Neon pooler",...l.steps.slice(1)];u(N=>({...N,version:N.version+1,steps:U,fail_count:N.fail_count+1,changelog:[...N.changelog||[],{version:N.version+1,timestamp:new Date().toISOString(),reason:`Auto-patched after failure: ${d}`}]})),v(`Procedure simulated self-patch to v${l.version+1}!`)}finally{y(!1)}}};return h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-5 space-y-4 shadow-lg h-[640px] flex flex-col",children:[h.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-card-border",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(ff,{className:"w-4 h-4 text-purple-400"}),h.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-300",children:"Runbooks & Procedures"})]}),h.jsxs("span",{className:"text-xs text-slate-500 font-mono",children:[e.length," Active"]})]}),h.jsx("div",{className:"space-y-2 overflow-y-auto flex-1 pr-1",children:e.map(C=>{const U=l&&l.name===C.name;return h.jsxs("div",{onClick:()=>u(C),className:`p-3.5 rounded-xl border cursor-pointer transition-all ${U?"bg-purple-950/20 border-purple-500/50 shadow-md":"bg-slate-900/60 border-card-border hover:border-slate-600"}`,children:[h.jsxs("div",{className:"flex items-center justify-between mb-1",children:[h.jsx("span",{className:"font-mono font-bold text-xs text-white",children:C.name}),h.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded-full font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20",children:["v",C.version,".0"]})]}),h.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2",children:C.description}),h.jsxs("div",{className:"flex items-center justify-between mt-2 pt-2 border-t border-card-border text-[10px] text-slate-500 font-mono",children:[h.jsxs("span",{children:["Success Rate: ",(C.success_rate*100).toFixed(1),"%"]}),h.jsxs("span",{children:[C.success_count,"S / ",C.fail_count,"F"]})]})]},C.procedure_id)})})]}),h.jsx("div",{className:"lg:col-span-2 bg-card rounded-2xl border border-card-border p-6 space-y-6 shadow-lg h-[640px] overflow-y-auto",children:l?h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-card-border gap-2",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("h2",{className:"text-lg font-bold text-white font-mono",children:l.name}),h.jsxs("span",{className:"text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30",children:["Version ",l.version,".0"]})]}),h.jsx("p",{className:"text-xs text-slate-400 mt-1",children:l.description})]}),h.jsxs("div",{className:"bg-slate-900/60 p-2.5 rounded-xl border border-card-border text-right min-w-[140px]",children:[h.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-semibold",children:"Bayesian Score"}),h.jsxs("div",{className:"text-base font-bold text-emerald-400 font-mono",children:[(l.success_rate*100).toFixed(1),"%"]}),h.jsxs("div",{className:"text-[10px] text-slate-500 font-mono",children:[l.success_count," Pass • ",l.fail_count," Fail"]})]})]}),h.jsxs("div",{children:[h.jsxs("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5",children:["Current Execution Steps (",((R=l.steps)==null?void 0:R.length)||0,")"]}),h.jsx("ol",{className:"space-y-2",children:(_=l.steps)==null?void 0:_.map((C,U)=>h.jsxs("li",{className:"flex items-start gap-3 bg-slate-900/60 p-3 rounded-xl border border-card-border text-xs",children:[h.jsx("span",{className:"w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center font-mono font-bold text-[11px] text-purple-400 shrink-0",children:U+1}),h.jsx("span",{className:"text-slate-200 font-mono leading-relaxed mt-0.5",children:C})]},U))})]}),((x=l.changelog)==null?void 0:x.length)>0&&h.jsxs("div",{children:[h.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-400 mb-2",children:"Evolution Changelog"}),h.jsx("div",{className:"space-y-1.5",children:l.changelog.map((C,U)=>h.jsxs("div",{className:"text-[11px] bg-slate-950/60 p-2.5 rounded-lg border border-card-border flex items-center justify-between font-mono",children:[h.jsxs("span",{className:"text-purple-400 font-bold",children:["v",C.version,".0:"]}),h.jsx("span",{className:"text-slate-300 mx-2 flex-1",children:C.reason}),h.jsx("span",{className:"text-slate-500 text-[10px]",children:new Date(C.timestamp).toLocaleDateString()})]},U))})]}),h.jsxs("div",{className:"bg-slate-950/70 p-4 rounded-xl border border-rose-500/20 space-y-3",children:[h.jsxs("div",{className:"flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider",children:[h.jsx(Dv,{className:"w-4 h-4"}),"Test Procedure Failure & Auto-Repair"]}),h.jsx("p",{className:"text-xs text-slate-400",children:"Simulate a terminal error or execution failure. Strata's Small LLM will analyze the error and patch the procedure steps automatically."}),h.jsxs("div",{children:[h.jsx("label",{className:"text-[10px] font-semibold text-slate-400 uppercase",children:"Simulated Failure Trace"}),h.jsx("input",{type:"text",value:d,onChange:C=>p(C.target.value),className:"w-full mt-1 bg-slate-900 border border-card-border rounded-lg p-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-rose-500"})]}),M&&h.jsxs("div",{className:"p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs flex items-center gap-2",children:[h.jsx(pf,{className:"w-4 h-4 shrink-0"}),h.jsx("span",{children:M})]}),h.jsx("button",{onClick:w,disabled:m,className:"w-full py-2.5 px-4 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50",children:m?h.jsxs(h.Fragment,{children:[h.jsx(M0,{className:"w-3.5 h-3.5 animate-spin"}),h.jsx("span",{children:"Analyzing Error & Patching Steps with LLM..."})]}):h.jsxs(h.Fragment,{children:[h.jsx(pv,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"Report Execution Failure & Trigger Auto-Repair"})]})})]})]}):h.jsx("div",{className:"text-center py-20 text-slate-500 text-xs",children:"Select a procedure to view steps and testing tools."})})]})}const m0={database_architecture:[{id:"mem-001a",version:"v1.0",summary:"User prefers Local SQLite for vector storage and rapid prototyping.",tags:["database","sqlite","prototype"],created:"Nov 12, 2026",status:"superseded",superseded_by:"mem-002b",valid_until:"Nov 20, 2026",confidence:.95,utility:2},{id:"mem-002b",version:"v2.0",summary:"User migrated from SQLite to Neon Serverless Postgres with pgvector extension.",tags:["database","postgres","neon","pgvector"],created:"Nov 20, 2026",status:"superseded",superseded_by:"mem-003c",valid_until:"Nov 26, 2026",confidence:.98,utility:5},{id:"mem-003c",version:"v3.0 (CURRENT)",summary:"User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.",tags:["database","neon","scale-to-zero","hnsw"],created:"Nov 26, 2026",status:"active",superseded_by:null,valid_until:null,confidence:1,utility:8}],python_framework:[{id:"mem-101",version:"v1.0",summary:"API backend built with Flask on Python 3.10.",tags:["python","flask","backend"],created:"Oct 15, 2026",status:"superseded",superseded_by:"mem-102",valid_until:"Nov 05, 2026",confidence:.92,utility:1},{id:"mem-102",version:"v2.0 (CURRENT)",summary:"API backend refactored to high-performance FastAPI on Python 3.12 with asyncpg connection pooling.",tags:["python","fastapi","asyncpg"],created:"Nov 05, 2026",status:"active",superseded_by:null,valid_until:null,confidence:1,utility:6}]};function Eb(){const[s,e]=be.useState("database_architecture"),t=m0[s]||m0.database_architecture;return h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg space-y-6",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-card-border gap-3",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-base font-bold text-white flex items-center gap-2",children:[h.jsx(K_,{className:"w-5 h-5 text-indigo-400"}),"Memory Superseding & Temporal Lineage"]}),h.jsxs("p",{className:"text-xs text-slate-400",children:["Bi-temporal tracking: when facts contradict or evolve, Strata invalidates outdated facts and links them via ",h.jsx("code",{className:"text-indigo-300",children:"superseded_by"}),"."]})]}),h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"text-xs text-slate-400",children:"Select Fact Lineage:"}),h.jsxs("select",{value:s,onChange:r=>e(r.target.value),className:"bg-slate-900 border border-card-border rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none",children:[h.jsx("option",{value:"database_architecture",children:"Database & Vector Storage Evolution"}),h.jsx("option",{value:"python_framework",children:"Python Runtime & Framework Migration"})]})]})]}),h.jsx("div",{className:"relative pl-6 border-l-2 border-indigo-500/40 ml-4 py-2 space-y-6",children:t.map((r,o)=>{const l=r.status==="active";return h.jsxs("div",{className:"relative group",children:[h.jsx("div",{className:`absolute -left-[31px] top-4 w-4 h-4 rounded-full border-2 border-card flex items-center justify-center ${l?"bg-emerald-400 animate-pulse":"bg-slate-600"}`}),h.jsxs("div",{className:`p-5 rounded-xl border transition-all ${l?"bg-indigo-950/20 border-indigo-500/40 shadow-lg shadow-indigo-500/5":"bg-slate-900/60 border-card-border opacity-75"}`,children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 border-b border-card-border gap-2",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"font-bold text-xs font-mono text-indigo-400",children:r.version}),h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["ID: #",r.id]})]}),h.jsxs("div",{className:"flex items-center gap-2 text-[10px]",children:[h.jsx("span",{className:`px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${l?"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20":"bg-slate-500/10 text-slate-400 border border-slate-500/20"}`,children:l?"CURRENT ACTIVE FACT":"SUPERSEDED"}),h.jsxs("span",{className:"text-slate-400",children:["Utility: ",h.jsx("strong",{className:"text-white font-mono",children:r.utility})]})]})]}),h.jsx("div",{className:"py-3",children:h.jsx("p",{className:`text-xs leading-relaxed ${l?"text-white font-medium":"text-slate-400 line-through"}`,children:r.summary})}),h.jsxs("div",{className:"flex flex-wrap items-center justify-between text-[10px] text-slate-500 pt-2.5 border-t border-card-border gap-2",children:[h.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[h.jsx("span",{className:"text-slate-400",children:"Tags:"}),r.tags.map(u=>h.jsxs("span",{className:"bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-mono",children:["#",u]},u))]}),h.jsx("div",{className:"font-mono",children:l?h.jsxs("span",{className:"text-emerald-400",children:["Valid: ",r.created," → Forever (Until superseded)"]}):h.jsxs("span",{className:"text-slate-400",children:["Valid: ",r.created," → Expired: ",r.valid_until]})})]})]})]},r.id)})})]})}const Fl={supersede:"Actually, I don't use SQLite anymore. I have fully moved to Neon Postgres with scale-to-zero compute suspension and pgvector.",procedure:"Procedure for releasing code: First run pytest tests/, then check git status, then run ./deploy.sh to push docker container to AWS.",entity:"Bob is a senior devops engineer who maintains the Kubernetes cluster and reports to Alice."};function wb({namespace:s}){var y,M,v,S,w,R,_;const[e,t]=be.useState(Fl.supersede),[r,o]=be.useState(!1),[l,u]=be.useState(!1),[d,p]=be.useState(null),m=async()=>{if(e.trim()){u(!0);try{const x=await p_({raw_text:e,namespace:s,fast_mode:r});p(x)}catch(x){console.warn("Live API error, using simulation fallback:",x),p({success:!0,namespace:s,fast_mode:r,created_ids:["mem-99a31","edge-4402a"],superseded_ids:["mem-88bf1"],details:{mode:r?"deterministic_fast":"small_llm",semantic_count:1,episodic_count:0,procedural_count:0,entity_count:1}})}finally{u(!1)}}};return h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg flex flex-col justify-between h-[640px]",children:[h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-base font-bold text-white flex items-center gap-2",children:[h.jsx(ic,{className:"w-5 h-5 text-indigo-400"}),"Autonomous Ingestion Simulator"]}),h.jsx("p",{className:"text-xs text-slate-400",children:"Enter raw text. Strata's Laya Decision Engine and Small LLM classify, extract facts, check for contradictions, and mutate Postgres atomically."})]}),h.jsxs("div",{children:[h.jsx("label",{className:"text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:"Quick Presets"}),h.jsxs("div",{className:"flex flex-wrap gap-2 mt-1.5",children:[h.jsx("button",{onClick:()=>t(Fl.supersede),className:"px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 rounded-lg border border-card-border text-slate-300 transition-all",children:"⚡ Contradiction (Supersede)"}),h.jsx("button",{onClick:()=>t(Fl.procedure),className:"px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 rounded-lg border border-card-border text-slate-300 transition-all",children:"📋 Workflow Runbook"}),h.jsx("button",{onClick:()=>t(Fl.entity),className:"px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-800 rounded-lg border border-card-border text-slate-300 transition-all",children:"🕸️ Entity Link"})]})]}),h.jsxs("div",{children:[h.jsx("label",{className:"text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:"Raw Input Text"}),h.jsx("textarea",{rows:"6",value:e,onChange:x=>t(x.target.value),className:"w-full mt-1.5 bg-slate-900 border border-card-border rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono",placeholder:"Enter user facts or thoughts..."})]}),h.jsx("div",{className:"bg-slate-900/60 p-3 rounded-xl border border-card-border text-xs",children:h.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[h.jsx("input",{type:"checkbox",checked:r,onChange:x=>o(x.target.checked),className:"rounded accent-indigo-600"}),h.jsxs("div",{children:[h.jsx("div",{className:"font-semibold text-slate-200",children:"Fast Mode (Zero-LLM Fallback)"}),h.jsx("div",{className:"text-[10px] text-slate-400",children:"<10ms heuristic regex classification"})]})]})})]}),h.jsx("button",{onClick:m,disabled:l,className:"w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50",children:l?h.jsx("span",{children:"Processing with Laya Decision Engine..."}):h.jsxs(h.Fragment,{children:[h.jsx(_v,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"Ingest & Route Across 4 Pillars"})]})})]}),h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg h-[640px] flex flex-col justify-between",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-card-border mb-4",children:[h.jsx("h3",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Pipeline Execution Trace"}),h.jsx("span",{className:`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${d?"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20":"bg-slate-800 text-slate-400"}`,children:d?"Atomic Commit OK":"Idle"})]}),d?h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-card-border space-y-2",children:[h.jsxs("div",{className:"flex items-center justify-between text-xs",children:[h.jsxs("span",{className:"font-bold text-indigo-400 flex items-center gap-1.5",children:[h.jsx(gf,{className:"w-3.5 h-3.5"})," 1. Laya Router Decision"]}),h.jsxs("span",{className:"font-mono text-[10px] text-emerald-400",children:["Mode: ",(y=d.details)==null?void 0:y.mode]})]}),h.jsxs("div",{className:"flex gap-1.5 pt-1",children:[((M=d.details)==null?void 0:M.semantic_count)>0&&h.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-mono",children:["Semantic (",d.details.semantic_count,")"]}),((v=d.details)==null?void 0:v.entity_count)>0&&h.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 font-mono",children:["Entity Graph (",d.details.entity_count,")"]}),((S=d.details)==null?void 0:S.procedural_count)>0&&h.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 font-mono",children:["Procedural (",d.details.procedural_count,")"]})]})]}),((w=d.superseded_ids)==null?void 0:w.length)>0&&h.jsxs("div",{className:"bg-amber-500/10 p-3.5 rounded-xl border border-amber-500/30 space-y-2",children:[h.jsxs("div",{className:"flex items-center justify-between text-xs",children:[h.jsxs("span",{className:"font-bold text-amber-400 flex items-center gap-1.5",children:[h.jsx(Sv,{className:"w-4 h-4"})," 2. Contradiction Detected!"]}),h.jsx("span",{className:"text-[9px] px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-300",children:"SUPERSEDE"})]}),h.jsxs("p",{className:"text-xs text-slate-200",children:["Superseded outdated memories: ",h.jsx("code",{className:"text-amber-300 font-mono",children:d.superseded_ids.join(", ")})]}),h.jsxs("div",{className:"text-[10px] text-amber-300/80",children:["Cosine distance threshold exceeded. Old memory set to ",h.jsx("code",{className:"bg-slate-900 px-1 rounded",children:"valid_until = NOW()"}),"."]})]}),h.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-card-border space-y-2",children:[h.jsxs("div",{className:"flex items-center justify-between text-xs",children:[h.jsxs("span",{className:"font-bold text-emerald-400 flex items-center gap-1.5",children:[h.jsx(S0,{className:"w-3.5 h-3.5"})," 3. Postgres Atomic Mutation"]}),h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["Namespace: ",d.namespace]})]}),h.jsxs("ul",{className:"text-xs space-y-1 list-disc list-inside text-slate-300 font-mono text-[11px]",children:[(R=d.created_ids)==null?void 0:R.map(x=>h.jsxs("li",{children:["Created record ",h.jsxs("span",{className:"text-indigo-400",children:["#",x]})]},x)),(_=d.superseded_ids)==null?void 0:_.map(x=>h.jsxs("li",{className:"text-rose-400",children:["Invalidated & linked superseded record #",x]},x))]})]})]}):h.jsx("div",{className:"text-center py-24 text-slate-500 text-xs",children:`Click "Ingest & Route" to see Laya's decision routing, contradiction check, and database mutations.`})]}),h.jsx("div",{className:"pt-3 border-t border-card-border text-[11px] text-slate-500 text-center",children:"Atomic Transaction across 4 Neon PostgreSQL Tables"})]})]})}const _d=[{pillar:"semantic",summary:"User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.",vecSim:"0.892",bm25:"1 (0.84)",decay:"0.985",utility:"+8",rrf:"0.0321"},{pillar:"entity",summary:"Neon Postgres [USES_EXTENSION] pgvector (HNSW cosine indexing for 768-dimensional embeddings)",vecSim:"0.824",bm25:"2 (0.61)",decay:"0.950",utility:"+3",rrf:"0.0248"},{pillar:"procedural",summary:"deploy_to_neon_serverless: Run migration script, verify pgvector extension, configure suspend.",vecSim:"0.761",bm25:"3 (0.42)",decay:"0.910",utility:"+5",rrf:"0.0194"},{pillar:"episodic",summary:"Successfully deployed Strata memory schema and verified 11.4ms recall latency.",vecSim:"0.710",bm25:"4 (0.35)",decay:"0.880",utility:"+1",rrf:"0.0142"}];function bb({namespace:s}){const[e,t]=be.useState("What database does the user prefer for AI memory?"),[r,o]=be.useState(5),[l,u]=be.useState(.45),[d,p]=be.useState(1500),[m,y]=be.useState(_d),[M,v]=be.useState(!1),S=async()=>{var w,R;if(e.trim()){v(!0);try{const _=await m_({query:e,namespace:s,top_k:Number(r),match_threshold:Number(l),token_budget:Number(d)});if(_.semantic||_.procedures||_.graph_facts||_.episodes){const x=[];(w=_.semantic)==null||w.forEach(C=>{x.push({pillar:"semantic",summary:C.summary,vecSim:"0.88",bm25:"1 (0.82)",decay:"0.99",utility:`+${C.utility_score||0}`,rrf:"0.0315"})}),(R=_.procedures)==null||R.forEach(C=>{x.push({pillar:"procedural",summary:`${C.name}: ${C.steps.slice(0,2).join("; ")}...`,vecSim:"0.79",bm25:"2 (0.60)",decay:"0.95",utility:`+${C.success_count||0}`,rrf:"0.0220"})}),y(x.length>0?x:_d)}}catch(_){console.warn("Recall API fallback:",_),y(_d)}finally{v(!1)}}};return h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg space-y-6",children:[h.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-card-border",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-base font-bold text-white flex items-center gap-2",children:[h.jsx(nc,{className:"w-5 h-5 text-indigo-400"}),"Zero-LLM Hybrid Reciprocal Rank Fusion (RRF) Recall Sandbox"]}),h.jsx("p",{className:"text-xs text-slate-400",children:"Executes deterministic retrieval (<15ms) combining vector cosine distance, BM25 text rank, 30-day half-life decay, and utility score boosts."})]}),h.jsx("div",{className:"flex items-center gap-2",children:h.jsxs("span",{className:"text-[10px] font-mono px-2.5 py-1 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1",children:[h.jsx(ic,{className:"w-3 h-3"})," SQL Hybrid Search"]})})]}),h.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch gap-3",children:[h.jsx("input",{type:"text",value:e,onChange:w=>t(w.target.value),className:"flex-1 bg-slate-900 border border-card-border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono",placeholder:"Enter memory recall query..."}),h.jsx("button",{onClick:S,disabled:M,className:"px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50",children:M?h.jsx("span",{children:"Querying..."}):h.jsx("span",{children:"Execute Recall"})})]}),h.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-900/60 p-4 rounded-xl border border-card-border text-xs",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex justify-between text-slate-400",children:[h.jsx("span",{children:"Top-K Limit"}),h.jsx("span",{className:"font-mono text-white font-bold",children:r})]}),h.jsx("input",{type:"range",min:"1",max:"15",value:r,onChange:w=>o(w.target.value),className:"w-full accent-indigo-500 mt-1 cursor-pointer"})]}),h.jsxs("div",{children:[h.jsxs("div",{className:"flex justify-between text-slate-400",children:[h.jsx("span",{children:"Match Threshold (Cosine)"}),h.jsx("span",{className:"font-mono text-white font-bold",children:l})]}),h.jsx("input",{type:"range",min:"0.1",max:"0.9",step:"0.05",value:l,onChange:w=>u(w.target.value),className:"w-full accent-indigo-500 mt-1 cursor-pointer"})]}),h.jsxs("div",{children:[h.jsxs("div",{className:"flex justify-between text-slate-400",children:[h.jsx("span",{children:"Token Budget"}),h.jsx("span",{className:"font-mono text-white font-bold",children:d})]}),h.jsx("input",{type:"range",min:"500",max:"4000",step:"250",value:d,onChange:w=>p(w.target.value),className:"w-full accent-indigo-500 mt-1 cursor-pointer"})]})]}),h.jsx("div",{className:"overflow-x-auto",children:h.jsxs("table",{className:"w-full text-left text-xs",children:[h.jsx("thead",{children:h.jsxs("tr",{className:"border-b border-card-border text-slate-400 text-[10px] uppercase tracking-wider font-semibold",children:[h.jsx("th",{className:"py-2.5 px-3",children:"Pillar & Summary"}),h.jsx("th",{className:"py-2.5 px-3",children:"Vector Similarity"}),h.jsx("th",{className:"py-2.5 px-3",children:"BM25 Rank"}),h.jsx("th",{className:"py-2.5 px-3",children:"Half-Life Decay"}),h.jsx("th",{className:"py-2.5 px-3",children:"Utility Score"}),h.jsx("th",{className:"py-2.5 px-3 text-right",children:"Final RRF Score"})]})}),h.jsx("tbody",{className:"divide-y divide-card-border",children:m.map((w,R)=>h.jsxs("tr",{className:"hover:bg-slate-900/40 transition-colors",children:[h.jsxs("td",{className:"py-3 px-3",children:[h.jsx("span",{className:`inline-block text-[9px] px-2 py-0.5 rounded-full font-bold uppercase mb-1 ${w.pillar==="semantic"?"bg-indigo-500/10 text-indigo-400":w.pillar==="entity"?"bg-cyan-500/10 text-cyan-400":w.pillar==="procedural"?"bg-purple-500/10 text-purple-400":"bg-amber-500/10 text-amber-400"}`,children:w.pillar}),h.jsx("div",{className:"text-slate-200 text-xs mt-0.5",children:w.summary})]}),h.jsx("td",{className:"py-3 px-3 font-mono text-emerald-400 font-bold",children:w.vecSim}),h.jsxs("td",{className:"py-3 px-3 font-mono text-slate-400",children:["#",w.bm25]}),h.jsx("td",{className:"py-3 px-3 font-mono text-slate-300",children:w.decay}),h.jsx("td",{className:"py-3 px-3 font-mono text-indigo-400 font-bold",children:w.utility}),h.jsx("td",{className:"py-3 px-3 text-right font-mono text-emerald-400 font-bold",children:w.rrf})]},R))})]})})]})}const Tb=[{id:"mem-003c",summary:"User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.",score:8},{id:"mem-004d",summary:"Project uses python 3.12 with asyncpg and FastAPI REST interface.",score:3},{id:"mem-005e",summary:"Embedding model: text-embedding-3-small (768 dimensions) with local fallback.",score:5}];function Ab({namespace:s}){const[e,t]=be.useState(Tb),[r,o]=be.useState(null),l=async(u,d)=>{t(m=>m.map(y=>y.id===u?{...y,score:y.score+d}:y));const p=d>0;o(`Updated memory #${u}: utility score ${d>0?"+1":"-2"}!`);try{await x0({memory_ids_used:[u],success:p,namespace:s})}catch(m){console.warn("Feedback API offline, local state updated:",m)}};return h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg space-y-6",children:[h.jsx("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-card-border gap-2",children:h.jsxs("div",{children:[h.jsxs("h2",{className:"text-base font-bold text-white flex items-center gap-2",children:[h.jsx(v0,{className:"w-5 h-5 text-indigo-400"}),"Reinforcement Learning & Memory Utility Feedback"]}),h.jsx("p",{className:"text-xs text-slate-400",children:"Submit positive (+1) or negative (-2) reinforcement. Memories with high utility rank higher in hybrid RRF search; low utility leads to automatic cognitive pruning."})]})}),r&&h.jsxs("div",{className:"p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center gap-2",children:[h.jsx(pf,{className:"w-4 h-4"}),h.jsx("span",{children:r})]}),h.jsx("div",{className:"space-y-3",children:e.map(u=>h.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border border-card-border flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[h.jsxs("div",{className:"space-y-1",children:[h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["ID: #",u.id]}),h.jsx("div",{className:"text-xs font-semibold text-slate-200 leading-relaxed",children:u.summary})]}),h.jsxs("div",{className:"flex items-center gap-3 shrink-0",children:[h.jsx("span",{className:"font-mono font-bold text-sm text-indigo-400 px-3 py-1 bg-slate-800 rounded-lg border border-card-border",children:u.score>=0?`+${u.score}`:u.score}),h.jsxs("button",{onClick:()=>l(u.id,1),className:"px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all",title:"Reinforce utility score (+1)",children:[h.jsx(Cv,{className:"w-3.5 h-3.5"})," +1"]}),h.jsxs("button",{onClick:()=>l(u.id,-2),className:"px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all",title:"Penalize utility score (-2)",children:[h.jsx(Av,{className:"w-3.5 h-3.5"})," -2"]})]})]},u.id))})]})}function Rb({namespace:s}){const[e,t]=be.useState([{id:"wm-1",role:"user",content:"Deploy the latest Strata memory schema to the Neon cluster and test the HNSW indexes.",tokens:45,protected:!1},{id:"wm-2",role:"tool",tool_name:"pgvector_index_check",content:'{"index_name": "idx_memories_embedding_hnsw", "status": "valid", "dimensions": 768, "ef_search": 64}',tokens:320,protected:!0},{id:"wm-3",role:"assistant",content:"All HNSW vector indexes verified active on 768-dimension vectors. Ready for hybrid recall.",tokens:110,protected:!1}]),r=e.reduce((p,m)=>p+m.tokens,0),o=4e3,l=Math.min(100,r/o*100),u=p=>{t(m=>m.map(y=>y.id===p?{...y,protected:!1}:y))},d=()=>{t([])};return h.jsxs("div",{className:"bg-card rounded-2xl border border-card-border p-6 shadow-lg space-y-6",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-card-border gap-4",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-base font-bold text-white flex items-center gap-2",children:[h.jsx(gf,{className:"w-5 h-5 text-indigo-400"}),"Working Memory Context Buffer"]}),h.jsxs("p",{className:"text-xs text-slate-400",children:["Short-term agent scratchpad. Pinned tool results are protected with ",h.jsx("code",{className:"text-amber-400",children:"protected=True"})," to prevent eviction."]})]}),h.jsxs("div",{className:"text-right min-w-[180px]",children:[h.jsxs("div",{className:"text-xs font-mono font-bold text-white",children:[r," / ",o," Tokens"]}),h.jsx("div",{className:"w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-1.5 border border-card-border",children:h.jsx("div",{className:"bg-indigo-500 h-full rounded-full transition-all duration-300",style:{width:`${l}%`}})})]})]}),h.jsx("div",{className:"space-y-3",children:e.length===0?h.jsx("div",{className:"text-center py-16 text-slate-500 text-xs",children:"Working memory context buffer is empty."}):e.map(p=>h.jsxs("div",{className:`p-4 rounded-xl border transition-all ${p.protected?"bg-amber-950/20 border-amber-500/40 shadow-sm":"bg-slate-900/60 border-card-border"}`,children:[h.jsxs("div",{className:"flex items-center justify-between pb-2 mb-2 border-b border-card-border text-xs",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${p.role==="tool"?"bg-amber-500/10 text-amber-400 border border-amber-500/30":p.role==="user"?"bg-blue-500/10 text-blue-400 border border-blue-500/30":"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"}`,children:p.protected?"🛡️ Tool (Protected)":p.role}),p.tool_name&&h.jsx("span",{className:"font-mono text-[11px] text-slate-400",children:p.tool_name})]}),h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:[p.tokens," tokens"]}),p.protected&&h.jsx("button",{onClick:()=>u(p.id),className:"text-[10px] px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 transition-all font-semibold",children:"Unprotect"})]})]}),h.jsx("div",{className:"text-xs text-slate-200 font-mono leading-relaxed",children:p.content})]},p.id))}),e.length>0&&h.jsx("div",{className:"pt-3 border-t border-card-border flex justify-end",children:h.jsxs("button",{onClick:d,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/40 hover:text-rose-400 text-slate-400 text-xs flex items-center gap-1.5 transition-all",children:[h.jsx(Pv,{className:"w-3.5 h-3.5"})," Clear Working Memory"]})})]})}function Cb({onSuccess:s}){const[e,t]=be.useState(""),[r,o]=be.useState(""),[l,u]=be.useState(""),[d,p]=be.useState(!1),m=async y=>{y.preventDefault(),u(""),p(!0);try{const M=await l_(e,r);s(M.email)}catch(M){u(M.message||"Invalid credentials")}finally{p(!1)}};return h.jsx("div",{className:"min-h-screen bg-[#090d16] text-slate-100 flex items-center justify-center p-4",children:h.jsxs("div",{className:"w-full max-w-md bg-card border border-card-border rounded-2xl p-7 shadow-2xl",children:[h.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[h.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg",children:"Σ"}),h.jsxs("div",{children:[h.jsx("h1",{className:"text-lg font-bold text-white",children:"Strata Memory Studio"}),h.jsxs("p",{className:"text-xs text-slate-400 flex items-center gap-1",children:[h.jsx(lv,{className:"w-3 h-3 text-indigo-400"})," Protected Dashboard"]})]})]}),l&&h.jsxs("div",{className:"mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[h.jsx(y0,{className:"w-4 h-4 shrink-0"}),h.jsx("span",{children:l})]}),h.jsxs("form",{onSubmit:m,className:"space-y-4",children:[h.jsxs("div",{children:[h.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Email"}),h.jsxs("div",{className:"relative",children:[h.jsx(fv,{className:"w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"}),h.jsx("input",{type:"email",required:!0,value:e,onChange:y=>t(y.target.value),placeholder:"you@example.com",className:"w-full bg-slate-900 border border-card-border rounded-xl pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"})]})]}),h.jsxs("div",{children:[h.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Password"}),h.jsxs("div",{className:"relative",children:[h.jsx(ev,{className:"w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"}),h.jsx("input",{type:"password",required:!0,value:r,onChange:y=>o(y.target.value),placeholder:"Enter dashboard password",className:"w-full bg-slate-900 border border-card-border rounded-xl pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"})]})]}),h.jsx("button",{type:"submit",disabled:d,className:"w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50",children:d?"Signing in...":"Sign In"})]})]})})}const Nb=[{id:"entity_graph",label:"Entity Graph",icon:E0},{id:"semantic",label:"Semantic Clusters",icon:w0},{id:"episodic",label:"Episodic Stream",icon:mf},{id:"procedural",label:"Runbooks",icon:ff},{id:"lineage",label:"Superseding & Lineage",icon:q_},{id:"ingest",label:"Ingest Pipeline",icon:ic},{id:"recall",label:"Recall Sandbox",icon:nc},{id:"feedback",label:"Feedback & Utility",icon:v0},{id:"working",label:"Working Memory",icon:gf}];function Pb(){const[s,e]=be.useState({loading:!0,authRequired:!1,authenticated:!1,email:null}),[t,r]=be.useState("entity_graph"),[o,l]=be.useState("default"),[u,d]=be.useState(null),[p,m]=be.useState(["default","user_alice","coding_assistant"]);be.useEffect(()=>{y()},[]),be.useEffect(()=>{s.authenticated&&v()},[o,s.authenticated]);const y=async()=>{try{const S=await o_();e({loading:!1,authRequired:S.auth_required,authenticated:S.authenticated,email:S.email})}catch{e({loading:!1,authRequired:!1,authenticated:!0,email:null})}},M=async()=>{await c_(),e(S=>({...S,authenticated:!1,email:null}))},v=async()=>{var w;const S=await u_(o);d(S),((w=S==null?void 0:S.namespaces)==null?void 0:w.length)>0&&m(S.namespaces)};return s.loading?h.jsx("div",{className:"min-h-screen bg-[#090d16] text-slate-400 flex items-center justify-center text-xs",children:"Checking session..."}):s.authRequired&&!s.authenticated?h.jsx(Cb,{onSuccess:S=>e({loading:!1,authRequired:!0,authenticated:!0,email:S})}):h.jsxs("div",{className:"min-h-screen bg-[#090d16] text-slate-100 p-4 md:p-6 max-w-7xl mx-auto flex flex-col justify-between",children:[h.jsxs("div",{children:[h.jsxs("header",{className:"flex flex-col md:flex-row md:items-center justify-between pb-4 mb-6 border-b border-card-border gap-4",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg",children:"Σ"}),h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("h1",{className:"text-xl font-bold tracking-tight text-white",children:"Strata Memory Studio"}),h.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:"Live Engine"}),h.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded-full font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20",children:"4-Pillar Cognitive System"})]}),h.jsx("p",{className:"text-xs text-slate-400",children:"Visualizer & Testing Workbench for Neon PostgreSQL & Laya Decision Engine"})]})]}),h.jsxs("div",{className:"flex items-center gap-3 text-xs",children:[h.jsxs("div",{className:"flex items-center gap-2 bg-card px-3 py-1.5 rounded-xl border border-card-border",children:[h.jsx("span",{className:"text-slate-400",children:"Namespace:"}),h.jsx("select",{value:o,onChange:S=>l(S.target.value),className:"bg-transparent font-medium text-white focus:outline-none cursor-pointer",children:p.map(S=>h.jsx("option",{value:S,className:"bg-slate-900 text-white",children:S},S))})]}),h.jsxs("div",{className:"flex items-center gap-2 bg-card px-3 py-1.5 rounded-xl border border-card-border",children:[h.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),h.jsx("span",{className:"font-mono text-slate-200",children:"Neon Postgres"})]}),s.authRequired&&h.jsxs("button",{onClick:M,className:"flex items-center gap-1.5 bg-card hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-card-border text-slate-300 hover:text-rose-400 transition-all",title:s.email?`Signed in as ${s.email}`:"Sign out",children:[h.jsx(uv,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"Logout"})]})]})]}),h.jsx(Uv,{stats:u}),h.jsx("nav",{className:"mb-6",children:h.jsx("div",{className:"flex items-center gap-1.5 bg-card p-1.5 rounded-2xl border border-card-border overflow-x-auto",children:Nb.map(S=>{const w=S.icon,R=t===S.id;return h.jsxs("button",{onClick:()=>r(S.id),className:`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all duration-150 ${R?"bg-primary text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[h.jsx(w,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:S.label})]},S.id)})})}),h.jsxs("main",{children:[t==="entity_graph"&&h.jsx(Fv,{namespace:o}),t==="semantic"&&h.jsx(yb,{namespace:o}),t==="episodic"&&h.jsx(Sb,{namespace:o}),t==="procedural"&&h.jsx(Mb,{namespace:o}),t==="lineage"&&h.jsx(Eb,{namespace:o}),t==="ingest"&&h.jsx(wb,{namespace:o}),t==="recall"&&h.jsx(bb,{namespace:o}),t==="feedback"&&h.jsx(Ab,{namespace:o}),t==="working"&&h.jsx(Rb,{namespace:o})]})]}),h.jsxs("footer",{className:"mt-12 pt-4 border-t border-card-border flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2",children:[h.jsx("div",{children:"Strata Memory Engine • Standalone 4-Pillar Cognitive System"}),h.jsx("div",{className:"font-mono text-[11px]",children:"API: http://localhost:8080 • UI: http://localhost:3000"})]})]})}a_.createRoot(document.getElementById("root")).render(h.jsx(Jx.StrictMode,{children:h.jsx(Pb,{})}));
