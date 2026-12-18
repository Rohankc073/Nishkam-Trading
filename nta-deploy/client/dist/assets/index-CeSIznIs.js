var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function te(){}var S={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function re(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return re(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function C(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?C(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var w=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},T={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=T,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return re(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return re(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=S.T,n={};S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,w)}catch(e){w(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}},e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.2.8`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ae());else{var t=n(l);t!==null&&se(x,t.startTime-e)}}}var ee=!1,te=-1,S=5,ne=-1;function re(){return g?!0:!(e.unstable_now()-ne<S)}function ie(){if(g=!1,ee){var t=e.unstable_now();ne=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():ee=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var C=new MessageChannel,oe=C.port2;C.port1.onmessage=ie,ae=function(){oe.postMessage(null)}}else ae=function(){_(ie,0)};function se(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):S=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,se(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ae()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),te=Symbol.for(`react.context`),S=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),ie=Symbol.for(`react.memo`),ae=Symbol.for(`react.lazy`),C=Symbol.for(`react.activity`),oe=Symbol.for(`react.memo_cache_sentinel`),se=Symbol.iterator;function ce(e){return typeof e!=`object`||!e?null:(e=se&&e[se]||e[`@@iterator`],typeof e==`function`?e:null)}var le=Symbol.for(`react.client.reference`);function ue(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===le?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`;case C:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case te:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case S:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ie:return t=e.displayName||null,t===null?ue(e.type)||`Memo`:t;case ae:t=e._payload,e=e._init;try{return ue(e(t))}catch{}}return null}var de=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe={pending:!1,data:null,method:null,action:null},pe=[],me=-1;function he(e){return{current:e}}function ge(e){0>me||(e.current=pe[me],pe[me]=null,me--)}function E(e,t){me++,pe[me]=e.current,e.current=t}var _e=he(null),ve=he(null),ye=he(null),be=he(null);function xe(e,t){switch(E(ye,t),E(ve,e),E(_e,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ge(_e),E(_e,e)}function Se(){ge(_e),ge(ve),ge(ye)}function Ce(e){e.memoizedState!==null&&E(be,e);var t=_e.current,n=Hd(t,e.type);t!==n&&(E(ve,e),E(_e,n))}function we(e){ve.current===e&&(ge(_e),ge(ve)),be.current===e&&(ge(be),Qf._currentValue=fe)}var Te,Ee;function De(e){if(Te===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Te=t&&t[1]||``,Ee=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Te+e+Ee}var Oe=!1;function ke(e,t){if(!e||Oe)return``;Oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Oe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?De(n):``}function Ae(e,t){switch(e.tag){case 26:case 27:case 5:return De(e.type);case 16:return De(`Lazy`);case 13:return e.child!==t&&t!==null?De(`Suspense Fallback`):De(`Suspense`);case 19:return De(`SuspenseList`);case 0:case 15:return ke(e.type,!1);case 11:return ke(e.type.render,!1);case 1:return ke(e.type,!0);case 31:return De(`Activity`);default:return``}}function je(e){try{var t=``,n=null;do t+=Ae(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Me=Object.prototype.hasOwnProperty,Ne=t.unstable_scheduleCallback,Pe=t.unstable_cancelCallback,Fe=t.unstable_shouldYield,Ie=t.unstable_requestPaint,Le=t.unstable_now,Re=t.unstable_getCurrentPriorityLevel,ze=t.unstable_ImmediatePriority,Be=t.unstable_UserBlockingPriority,Ve=t.unstable_NormalPriority,He=t.unstable_LowPriority,Ue=t.unstable_IdlePriority,We=t.log,Ge=t.unstable_setDisableYieldValue,Ke=null,qe=null;function Je(e){if(typeof We==`function`&&Ge(e),qe&&typeof qe.setStrictMode==`function`)try{qe.setStrictMode(Ke,e)}catch{}}var Ye=Math.clz32?Math.clz32:Qe,Xe=Math.log,Ze=Math.LN2;function Qe(e){return e>>>=0,e===0?32:31-(Xe(e)/Ze|0)|0}var $e=256,et=262144,tt=4194304;function nt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=nt(n))):i=nt(o):i=nt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=nt(n))):i=nt(o)):i=nt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function it(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function at(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ot(){var e=tt;return tt<<=1,!(tt&62914560)&&(tt=4194304),e}function st(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function lt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ye(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ut(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ut(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ye(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function dt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ye(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ft(e,t){var n=t&-t;return n=n&42?1:pt(n),(n&(e.suspendedLanes|t))===0?n:0}function pt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function mt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ht(){var e=T.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function gt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var _t=Math.random().toString(36).slice(2),vt=`__reactFiber$`+_t,yt=`__reactProps$`+_t,bt=`__reactContainer$`+_t,xt=`__reactEvents$`+_t,St=`__reactListeners$`+_t,Ct=`__reactHandles$`+_t,wt=`__reactResources$`+_t,Tt=`__reactMarker$`+_t;function Et(e){delete e[vt],delete e[yt],delete e[xt],delete e[St],delete e[Ct]}function Dt(e){var t=e[vt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[bt]||n[vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[vt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Ot(e){if(e=e[vt]||e[bt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function kt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function At(e){var t=e[wt];return t||=e[wt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function jt(e){e[Tt]=!0}var Mt=new Set,Nt={};function Pt(e,t){Ft(e,t),Ft(e+`Capture`,t)}function Ft(e,t){for(Nt[e]=t,e=0;e<t.length;e++)Mt.add(t[e])}var It=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Lt={},Rt={};function zt(e){return Me.call(Rt,e)?!0:Me.call(Lt,e)?!1:It.test(e)?Rt[e]=!0:(Lt[e]=!0,!1)}function Bt(e,t,n){if(zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Vt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Ht(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Ut(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Wt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Gt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Kt(e){if(!e._valueTracker){var t=Wt(e)?`checked`:`value`;e._valueTracker=Gt(e,t,``+e[t])}}function qt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Wt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Jt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Yt=/[\n"\\]/g;function Xt(e){return e.replace(Yt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Zt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Ut(t)):e.value!==``+Ut(t)&&(e.value=``+Ut(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):$t(e,o,Ut(n)):$t(e,o,Ut(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Ut(s):e.removeAttribute(`name`)}function Qt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Kt(e);return}n=n==null?``:``+Ut(n),t=t==null?n:``+Ut(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Kt(e)}function $t(e,t,n){t===`number`&&Jt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function en(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Ut(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function tn(e,t,n){if(t!=null&&(t=``+Ut(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Ut(n)}function nn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(de(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Ut(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Kt(e)}function rn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var an=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function on(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||an.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&on(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&on(e,o,t[o])}function cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var ln=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),un=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function dn(e){return un.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function fn(){}var pn=null;function mn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hn=null,gn=null;function _n(e){var t=Ot(e);if(t&&(e=t.stateNode)){var n=e[yt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Zt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Xt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[yt]||null;if(!a)throw Error(i(90));Zt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&qt(r)}break a;case`textarea`:tn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&en(e,!!n.multiple,t,!1)}}}var vn=!1;function yn(e,t,n){if(vn)return e(t,n);vn=!0;try{return e(t)}finally{if(vn=!1,(hn!==null||gn!==null)&&(bu(),hn&&(t=hn,e=gn,gn=hn=null,_n(t),e)))for(t=0;t<e.length;t++)_n(e[t])}}function bn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[yt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var xn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),Sn=!1;if(xn)try{var Cn={};Object.defineProperty(Cn,"passive",{get:function(){Sn=!0}}),window.addEventListener(`test`,Cn,Cn),window.removeEventListener(`test`,Cn,Cn)}catch{Sn=!1}var wn=null,Tn=null,En=null;function Dn(){if(En)return En;var e,t=Tn,n=t.length,r,i=`value`in wn?wn.value:wn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return En=i.slice(e,1<r?1-r:void 0)}function On(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function kn(){return!0}function An(){return!1}function jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?kn:An,this.isPropagationStopped=An,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=kn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=kn)},persist:function(){},isPersistent:kn}),t}var Mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nn=jn(Mn),Pn=h({},Mn,{view:0,detail:0}),Fn=jn(Pn),In,Ln,Rn,zn=h({},Pn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Rn&&(Rn&&e.type===`mousemove`?(In=e.screenX-Rn.screenX,Ln=e.screenY-Rn.screenY):Ln=In=0,Rn=e),In)},movementY:function(e){return`movementY`in e?e.movementY:Ln}}),Bn=jn(zn),D=jn(h({},zn,{dataTransfer:0})),Vn=jn(h({},Pn,{relatedTarget:0})),Hn=jn(h({},Mn,{animationName:0,elapsedTime:0,pseudoElement:0})),Un=jn(h({},Mn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Wn=jn(h({},Mn,{data:0})),Gn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Kn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},qn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Jn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qn[e])?!!t[e]:!1}function Yn(){return Jn}var Xn=jn(h({},Pn,{key:function(e){if(e.key){var t=Gn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=On(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Kn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yn,charCode:function(e){return e.type===`keypress`?On(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?On(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Zn=jn(h({},zn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Qn=jn(h({},Pn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yn})),$n=jn(h({},Mn,{propertyName:0,elapsedTime:0,pseudoElement:0})),O=jn(h({},zn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),er=jn(h({},Mn,{newState:0,oldState:0})),tr=[9,13,27,32],nr=xn&&`CompositionEvent`in window,rr=null;xn&&`documentMode`in document&&(rr=document.documentMode);var ir=xn&&`TextEvent`in window&&!rr,ar=xn&&(!nr||rr&&8<rr&&11>=rr),or=` `,sr=!1;function cr(e,t){switch(e){case`keyup`:return tr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function lr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ur=!1;function dr(e,t){switch(e){case`compositionend`:return lr(t);case`keypress`:return t.which===32?(sr=!0,or):null;case`textInput`:return e=t.data,e===or&&sr?null:e;default:return null}}function fr(e,t){if(ur)return e===`compositionend`||!nr&&cr(e,t)?(e=Dn(),En=Tn=wn=null,ur=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ar&&t.locale!==`ko`?null:t.data;default:return null}}var pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!pr[e.type]:t===`textarea`}function hr(e,t,n,r){hn?gn?gn.push(r):gn=[r]:hn=r,t=Ed(t,`onChange`),0<t.length&&(n=new Nn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var gr=null,_r=null;function vr(e){yd(e,0)}function yr(e){if(qt(kt(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(xn){var Sr;if(xn){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){gr&&(gr.detachEvent(`onpropertychange`,Er),_r=gr=null)}function Er(e){if(e.propertyName===`value`&&yr(_r)){var t=[];hr(t,_r,e,mn(e)),yn(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),gr=t,_r=n,gr.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(_r)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Me.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fr(e,t){var n=Pr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Pr(n)}}function Ir(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ir(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Jt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Jt(e.document)}return t}function Rr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var zr=xn&&`documentMode`in document&&11>=document.documentMode,Br=null,Vr=null,k=null,Hr=!1;function Ur(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Hr||Br==null||Br!==Jt(r)||(r=Br,`selectionStart`in r&&Rr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),k&&Nr(k,r)||(k=r,r=Ed(Vr,`onSelect`),0<r.length&&(t=new Nn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Br)))}function Wr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Gr={animationend:Wr(`Animation`,`AnimationEnd`),animationiteration:Wr(`Animation`,`AnimationIteration`),animationstart:Wr(`Animation`,`AnimationStart`),transitionrun:Wr(`Transition`,`TransitionRun`),transitionstart:Wr(`Transition`,`TransitionStart`),transitioncancel:Wr(`Transition`,`TransitionCancel`),transitionend:Wr(`Transition`,`TransitionEnd`)},Kr={},qr={};xn&&(qr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Gr.animationend.animation,delete Gr.animationiteration.animation,delete Gr.animationstart.animation),`TransitionEvent`in window||delete Gr.transitionend.transition);function Jr(e){if(Kr[e])return Kr[e];if(!Gr[e])return e;var t=Gr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qr)return Kr[e]=t[n];return e}var Yr=Jr(`animationend`),Xr=Jr(`animationiteration`),Zr=Jr(`animationstart`),A=Jr(`transitionrun`),j=Jr(`transitionstart`),Qr=Jr(`transitioncancel`),$r=Jr(`transitionend`),ei=new Map,ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ti.push(`scrollEnd`);function ni(e,t){ei.set(e,t),Pt(t,[e])}var ri=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ii=[],ai=0,oi=0;function si(){for(var e=ai,t=oi=ai=0;t<e;){var n=ii[t];ii[t++]=null;var r=ii[t];ii[t++]=null;var i=ii[t];ii[t++]=null;var a=ii[t];if(ii[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&di(n,i,a)}}function ci(e,t,n,r){ii[ai++]=e,ii[ai++]=t,ii[ai++]=n,ii[ai++]=r,oi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function li(e,t,n,r){return ci(e,t,n,r),fi(e)}function ui(e,t){return ci(e,null,null,t),fi(e)}function di(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ye(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function fi(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var pi={};function mi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(e,t,n,r){return new mi(e,t,n,r)}function gi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _i(e,t){var n=e.alternate;return n===null?(n=hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)gi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,_e.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case C:return e=hi(31,n,t,a),e.elementType=C,e.lanes=o,e;case y:return bi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=hi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ne:return e=hi(13,n,t,a),e.elementType=ne,e.lanes=o,e;case re:return e=hi(19,n,t,a),e.elementType=re,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case te:s=10;break a;case ee:s=9;break a;case S:s=11;break a;case ie:s=14;break a;case ae:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=hi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function bi(e,t,n,r){return e=hi(7,e,r,t),e.lanes=n,e}function xi(e,t,n){return e=hi(6,e,null,t),e.lanes=n,e}function M(e){var t=hi(18,null,null,0);return t.stateNode=e,t}function N(e,t,n){return t=hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Si=new WeakMap;function Ci(e,t){if(typeof e==`object`&&e){var n=Si.get(e);return n===void 0?(t={value:e,source:t,stack:je(t)},Si.set(e,t),t):n}return{value:e,source:t,stack:je(t)}}var wi=[],Ti=0,Ei=null,Di=0,Oi=[],ki=0,Ai=null,ji=1,Mi=``;function Ni(e,t){wi[Ti++]=Di,wi[Ti++]=Ei,Ei=e,Di=t}function Pi(e,t,n){Oi[ki++]=ji,Oi[ki++]=Mi,Oi[ki++]=Ai,Ai=e;var r=ji;e=Mi;var i=32-Ye(r)-1;r&=~(1<<i),n+=1;var a=32-Ye(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ji=1<<32-Ye(t)+i|n<<i|r,Mi=a+e}else ji=1<<a|n<<i|r,Mi=e}function Fi(e){e.return!==null&&(Ni(e,1),Pi(e,1,0))}function Ii(e){for(;e===Ei;)Ei=wi[--Ti],wi[Ti]=null,Di=wi[--Ti],wi[Ti]=null;for(;e===Ai;)Ai=Oi[--ki],Oi[ki]=null,Mi=Oi[--ki],Oi[ki]=null,ji=Oi[--ki],Oi[ki]=null}function Li(e,t){Oi[ki++]=ji,Oi[ki++]=Mi,Oi[ki++]=Ai,ji=t.id,Mi=t.overflow,Ai=e}var Ri=null,P=null,F=!1,zi=null,Bi=!1,Vi=Error(i(519));function Hi(e){throw Ji(Ci(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Vi}function Ui(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[vt]=e,t[yt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Qt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),nn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=fn),t=!0):t=!1,t||Hi(e,!0)}function Wi(e){for(Ri=e.return;Ri;)switch(Ri.tag){case 5:case 31:case 13:Bi=!1;return;case 27:case 3:Bi=!0;return;default:Ri=Ri.return}}function Gi(e){if(e!==Ri)return!1;if(!F)return Wi(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&P&&Hi(e),Wi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=uf(e)}else t===27?(t=P,Zd(e.type)?(e=lf,lf=null,P=e):P=t):P=Ri?cf(e.stateNode.nextSibling):null;return!0}function Ki(){P=Ri=null,F=!1}function qi(){var e=zi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),zi=null),e}function Ji(e){zi===null?zi=[e]:zi.push(e)}var Yi=he(null),Xi=null,Zi=null;function Qi(e,t,n){E(Yi,t._currentValue),t._currentValue=n}function $i(e){e._currentValue=Yi.current,ge(Yi)}function ea(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ta(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ea(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ea(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function I(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Mr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===be.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ta(t,e,n,r),t.flags|=262144}function L(e){for(e=e.firstContext;e!==null;){if(!Mr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function na(e){Xi=e,Zi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ra(e){return aa(Xi,e)}function ia(e,t){return Xi===null&&na(e),aa(e,t)}function aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Zi===null){if(e===null)throw Error(i(308));Zi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Zi=Zi.next=t;return n}var oa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},sa=t.unstable_scheduleCallback,ca=t.unstable_NormalPriority,la={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ua(){return{controller:new oa,data:new Map,refCount:0}}function da(e){e.refCount--,e.refCount===0&&sa(ca,function(){e.controller.abort()})}var fa=null,pa=0,R=0,z=null;function ma(e,t){if(fa===null){var n=fa=[];pa=0,R=dd(),z={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pa++,t.then(ha,ha),t}function ha(){if(--pa===0&&fa!==null){z!==null&&(z.status=`fulfilled`);var e=fa;fa=null,R=0,z=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ga(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var _a=w.S;w.S=function(e,t){eu=Le(),typeof t==`object`&&t&&typeof t.then==`function`&&ma(e,t),_a!==null&&_a(e,t)};var va=he(null);function ya(){var e=va.current;return e===null?q.pooledCache:e}function ba(e,t){t===null?E(va,va.current):E(va,t.pool)}function xa(){var e=ya();return e===null?null:{parent:la._currentValue,pool:e}}var Sa=Error(i(460)),Ca=Error(i(474)),wa=Error(i(542)),Ta={then:function(){}};function Ea(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Da(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(fn,fn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ka(e),e;default:if(typeof t.status==`string`)t.then(fn,fn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ka(e),e}throw V=t,Sa}}function B(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(V=e,Sa):e}}var V=null;function Oa(){if(V===null)throw Error(i(459));var e=V;return V=null,e}function ka(e){if(e===Sa||e===wa)throw Error(i(483))}var Aa=null,ja=0;function Ma(e){var t=ja;return ja+=1,Aa===null&&(Aa=[]),Da(Aa,e,t)}function Na(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Pa(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Fa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=_i(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=xi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ae&&B(i)===t.type)?(t=a(t,n.props),Na(t,n),t.return=e,t):(t=yi(n.type,n.key,n.props,null,e.mode,r),Na(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=N(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=bi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=xi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=yi(t.type,t.key,t.props,null,e.mode,n),Na(n,t),n.return=e,n;case v:return t=N(t,e.mode,n),t.return=e,t;case ae:return t=B(t),f(e,t,n)}if(de(t)||ce(t))return t=bi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ma(t),n);if(t.$$typeof===te)return f(e,ia(e,t),n);Pa(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case ae:return n=B(n),p(e,t,n,r)}if(de(n)||ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ma(n),r);if(n.$$typeof===te)return p(e,t,ia(e,n),r);Pa(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ae:return r=B(r),m(e,t,n,r,i)}if(de(r)||ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ma(r),i);if(r.$$typeof===te)return m(e,t,n,ia(t,r),i);Pa(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&Ni(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&Ni(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&Ni(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),F&&Ni(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&Ni(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),F&&Ni(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ae&&B(l)===r.type){n(e,r.sibling),c=a(r,o.props),Na(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===y?(c=bi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=yi(o.type,o.key,o.props,null,e.mode,c),Na(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=N(o,e.mode,c),c.return=e,e=c}return s(e);case ae:return o=B(o),b(e,r,o,c)}if(de(o))return h(e,r,o,c);if(ce(o)){if(l=ce(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ma(o),c);if(o.$$typeof===te)return b(e,r,ia(e,o),c);Pa(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=xi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{ja=0;var i=b(e,t,n,r);return Aa=null,i}catch(t){if(t===Sa||t===wa)throw t;var a=hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ia=Fa(!0),La=Fa(!1),Ra=!1;function za(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ba(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Va(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ha(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=fi(e),di(e,null,n),t}return ci(e,r,t,n),fi(e)}function Ua(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dt(e,n)}}function Wa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ga=!1;function Ka(){if(Ga){var e=z;if(e!==null)throw e}}function qa(e,t,n,r){Ga=!1;var i=e.updateQueue;Ra=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===R&&(Ga=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ra=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Ja(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Ya(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ja(n[e],t)}var Xa=he(null),Za=he(0);function Qa(e,t){e=Ul,E(Za,e),E(Xa,t),Ul=e|t.baseLanes}function $a(){E(Za,Ul),E(Xa,Xa.current)}function eo(){Ul=Za.current,ge(Xa),ge(Za)}var to=he(null),no=null;function ro(e){var t=e.alternate;E(co,co.current&1),E(to,e),no===null&&(t===null||Xa.current!==null||t.memoizedState!==null)&&(no=e)}function io(e){E(co,co.current),E(to,e),no===null&&(no=e)}function ao(e){e.tag===22?(E(co,co.current),E(to,e),no===null&&(no=e)):oo(e)}function oo(){E(co,co.current),E(to,to.current)}function so(e){ge(to),no===e&&(no=null),ge(co)}var co=he(0);function lo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var uo=0,H=null,U=null,fo=null,po=!1,mo=!1,ho=!1,go=0,_o=0,vo=null,yo=0;function bo(){throw Error(i(321))}function xo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function So(e,t,n,r,i,a){return uo=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?zs:Bs,ho=!1,a=n(r,i),ho=!1,mo&&(a=wo(t,n,r,i)),Co(e),a}function Co(e){w.H=Rs;var t=U!==null&&U.next!==null;if(uo=0,fo=U=H=null,po=!1,_o=0,vo=null,t)throw Error(i(300));e===null||rc||(e=e.dependencies,e!==null&&L(e)&&(rc=!0))}function wo(e,t,n,r){H=e;var a=0;do{if(mo&&(vo=null),_o=0,mo=!1,25<=a)throw Error(i(301));if(a+=1,fo=U=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=Vs,o=t(n,r)}while(mo);return o}function To(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?Mo(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function Eo(){var e=go!==0;return go=0,e}function Do(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Oo(e){if(po){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}po=!1}uo=0,fo=U=H=null,mo=!1,_o=go=0,vo=null}function ko(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fo===null?H.memoizedState=fo=e:fo=fo.next=e,fo}function Ao(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=fo===null?H.memoizedState:fo.next;if(t!==null)fo=t,U=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},fo===null?H.memoizedState=fo=e:fo=fo.next=e}return fo}function jo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mo(e){var t=_o;return _o+=1,vo===null&&(vo=[]),e=Da(vo,e,t),t=H,(fo===null?t.memoizedState:fo.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?zs:Bs),e}function No(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Mo(e);if(e.$$typeof===te)return ra(e)}throw Error(i(438,String(e)))}function Po(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=jo(),H.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=oe;return t.index++,n}function Fo(e,t){return typeof t==`function`?t(e):t}function Io(e){return Lo(Ao(),U,e)}function Lo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(uo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===R&&(d=!0);else if((uo&p)===p){u=u.next,p===R&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,Gl|=p;f=u.action,ho&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Mr(o,e.memoizedState)&&(rc=!0,d&&(n=z,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ro(e){var t=Ao(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Mr(o,t.memoizedState)||(rc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function zo(e,t,n){var r=H,a=Ao(),o=F;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Mr((U||a).memoizedState,n);if(s&&(a.memoizedState=n,rc=!0),a=a.queue,us(Ho.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||fo!==null&&fo.memoizedState.tag&1){if(r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,a,n,t),null),q===null)throw Error(i(349));o||uo&127||Bo(r,t,n)}return n}function Bo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t=jo(),H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vo(e,t,n,r){t.value=n,t.getSnapshot=r,Uo(t)&&Wo(e)}function Ho(e,t,n){return n(function(){Uo(t)&&Wo(e)})}function Uo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function Wo(e){var t=ui(e,2);t!==null&&hu(t,e,2)}function Go(e){var t=ko();if(typeof e==`function`){var n=e;if(e=n(),ho){Je(!0);try{n()}finally{Je(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:e},t}function Ko(e,t,n,r){return e.baseState=n,Lo(e,U,typeof r==`function`?r:Fo)}function qo(e,t,n,r,a){if(Fs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Jo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Jo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Yo(e,t,s)}catch(n){Zo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Yo(e,t,a)}catch(n){Zo(e,t,n)}}function Yo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Xo(e,t,n)},function(n){return Zo(e,t,n)}):Xo(e,t,n)}function Xo(e,t,n){t.status=`fulfilled`,t.value=n,Qo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Jo(e,n)))}function Zo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Qo(t),t=t.next;while(t!==r)}e.action=null}function Qo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $o(e,t){return t}function es(e,t){if(F){var n=q.formState;if(n!==null){a:{var r=H;if(F){if(P){b:{for(var i=P,a=Bi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=cf(i.nextSibling),r=i.data===`F!`;break a}}Hi(r)}r=!1}r&&(t=n[0])}}return n=ko(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:t},n.queue=r,n=Ms.bind(null,H,r),r.dispatch=n,r=Go(!1),a=Ps.bind(null,H,!1,r.queue),r=ko(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=qo.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ts(e){return ns(Ao(),U,e)}function ns(e,t,n){if(t=Lo(e,t,$o)[0],e=Io(Fo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Mo(t)}catch(e){throw e===Sa?wa:e}else r=t;t=Ao();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,as(9,{destroy:void 0},rs.bind(null,i,n),null)),[r,a,e]}function rs(e,t){e.action=t}function is(e){var t=Ao(),n=U;if(n!==null)return ns(t,n,e);Ao(),t=t.memoizedState,n=Ao();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function as(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=H.updateQueue,t===null&&(t=jo(),H.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function os(){return Ao().memoizedState}function ss(e,t,n,r){var i=ko();H.flags|=e,i.memoizedState=as(1|t,{destroy:void 0},n,r===void 0?null:r)}function cs(e,t,n,r){var i=Ao();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&xo(r,U.memoizedState.deps)?i.memoizedState=as(t,a,n,r):(H.flags|=e,i.memoizedState=as(1|t,a,n,r))}function ls(e,t){ss(8390656,8,e,t)}function us(e,t){cs(2048,8,e,t)}function ds(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=jo(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fs(e){var t=Ao().memoizedState;return ds({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ps(e,t){return cs(4,2,e,t)}function ms(e,t){return cs(4,4,e,t)}function hs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gs(e,t,n){n=n==null?null:n.concat([e]),cs(4,4,hs.bind(null,t,e),n)}function _s(){}function vs(e,t){var n=Ao();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&xo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ys(e,t){var n=Ao();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&xo(t,r[1]))return r[0];if(r=e(),ho){Je(!0);try{e()}finally{Je(!1)}}return n.memoizedState=[r,t],r}function bs(e,t,n){return n===void 0||uo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),H.lanes|=e,Gl|=e,n)}function xs(e,t,n,r){return Mr(n,t)?n:Xa.current===null?!(uo&42)||uo&1073741824&&!(Y&261930)?(rc=!0,e.memoizedState=n):(e=mu(),H.lanes|=e,Gl|=e,t):(e=bs(e,n,r),Mr(e,t)||(rc=!0),e)}function Ss(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};w.T=s,Ps(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ns(e,t,ga(c,r),pu(e)):Ns(e,t,r,pu(e))}catch(n){Ns(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function Cs(){}function ws(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Ts(e).queue;Ss(e,a,t,fe,n===null?Cs:function(){return Es(e),n(r)})}function Ts(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:fe,baseState:fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:fe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Es(e){var t=Ts(e);t.next===null&&(t=e.alternate.memoizedState),Ns(e,t.next.queue,{},pu())}function Ds(){return ra(Qf)}function Os(){return Ao().memoizedState}function ks(){return Ao().memoizedState}function As(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Va(n);var r=Ha(t,e,n);r!==null&&(hu(r,t,n),Ua(r,t,n)),t={cache:ua()},e.payload=t;return}t=t.return}}function js(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Fs(e)?Is(t,n):(n=li(e,t,n,r),n!==null&&(hu(n,e,r),Ls(n,t,r)))}function Ms(e,t,n){Ns(e,t,n,pu())}function Ns(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fs(e))Is(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o))return ci(e,t,i,0),q===null&&si(),!1}catch{}if(n=li(e,t,i,r),n!==null)return hu(n,e,r),Ls(n,t,r),!0}return!1}function Ps(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Fs(e)){if(t)throw Error(i(479))}else t=li(e,n,r,2),t!==null&&hu(t,e,2)}function Fs(e){var t=e.alternate;return e===H||t!==null&&t===H}function Is(e,t){mo=po=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ls(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dt(e,n)}}var Rs={readContext:ra,use:No,useCallback:bo,useContext:bo,useEffect:bo,useImperativeHandle:bo,useLayoutEffect:bo,useInsertionEffect:bo,useMemo:bo,useReducer:bo,useRef:bo,useState:bo,useDebugValue:bo,useDeferredValue:bo,useTransition:bo,useSyncExternalStore:bo,useId:bo,useHostTransitionStatus:bo,useFormState:bo,useActionState:bo,useOptimistic:bo,useMemoCache:bo,useCacheRefresh:bo};Rs.useEffectEvent=bo;var zs={readContext:ra,use:No,useCallback:function(e,t){return ko().memoizedState=[e,t===void 0?null:t],e},useContext:ra,useEffect:ls,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ss(4194308,4,hs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ss(4194308,4,e,t)},useInsertionEffect:function(e,t){ss(4,2,e,t)},useMemo:function(e,t){var n=ko();t=t===void 0?null:t;var r=e();if(ho){Je(!0);try{e()}finally{Je(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ko();if(n!==void 0){var i=n(t);if(ho){Je(!0);try{n(t)}finally{Je(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=js.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=ko();return e={current:e},t.memoizedState=e},useState:function(e){e=Go(e);var t=e.queue,n=Ms.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_s,useDeferredValue:function(e,t){return bs(ko(),e,t)},useTransition:function(){var e=Go(!1);return e=Ss.bind(null,H,e.queue,!0,!1),ko().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=ko();if(F){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||Bo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ls(Ho.bind(null,r,o,e),[e]),r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,o,n,t),null),n},useId:function(){var e=ko(),t=q.identifierPrefix;if(F){var n=Mi,r=ji;n=(r&~(1<<32-Ye(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=go++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=yo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ds,useFormState:es,useActionState:es,useOptimistic:function(e){var t=ko();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ps.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:Po,useCacheRefresh:function(){return ko().memoizedState=As.bind(null,H)},useEffectEvent:function(e){var t=ko(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Bs={readContext:ra,use:No,useCallback:vs,useContext:ra,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Io,useRef:os,useState:function(){return Io(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){return xs(Ao(),U.memoizedState,e,t)},useTransition:function(){var e=Io(Fo)[0],t=Ao().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:ts,useActionState:ts,useOptimistic:function(e,t){return Ko(Ao(),U,e,t)},useMemoCache:Po,useCacheRefresh:ks};Bs.useEffectEvent=fs;var Vs={readContext:ra,use:No,useCallback:vs,useContext:ra,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Ro,useRef:os,useState:function(){return Ro(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){var n=Ao();return U===null?bs(n,e,t):xs(n,U.memoizedState,e,t)},useTransition:function(){var e=Ro(Fo)[0],t=Ao().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:is,useActionState:is,useOptimistic:function(e,t){var n=Ao();return U===null?(n.baseState=e,[e,n.queue.dispatch]):Ko(n,U,e,t)},useMemoCache:Po,useCacheRefresh:ks};Vs.useEffectEvent=fs;function Hs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Us={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Va(r);i.payload=t,n!=null&&(i.callback=n),t=Ha(e,i,r),t!==null&&(hu(t,e,r),Ua(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Va(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ha(e,i,r),t!==null&&(hu(t,e,r),Ua(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Va(n);r.tag=2,t!=null&&(r.callback=t),t=Ha(e,r,n),t!==null&&(hu(t,e,n),Ua(t,e,n))}};function Ws(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function Gs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Us.enqueueReplaceState(t,t.state,null)}function Ks(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function qs(e){ri(e)}function Js(e){console.error(e)}function Ys(e){ri(e)}function Xs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){return n=Va(n),n.tag=3,n.payload={element:null},n.callback=function(){Xs(e,t)},n}function $s(e){return e=Va(e),e.tag=3,e}function ec(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Zs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Zs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function tc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&I(t,n,a,!0),n=to.current,n!==null){switch(n.tag){case 31:case 13:return no===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ta?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Ta?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(F)return t=to.current,t===null?(r!==Vi&&(t=Error(i(423),{cause:r}),Ji(Ci(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ci(r,n),a=Qs(e.stateNode,r,a),Wa(e,a),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Vi&&(e=Error(i(422),{cause:r}),Ji(Ci(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ci(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=Ci(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Qs(n.stateNode,r,e),Wa(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=$s(a),ec(a,e,n,r),Wa(n,a),!1}n=n.return}while(n!==null);return!1}var nc=Error(i(461)),rc=!1;function ic(e,t,n,r){t.child=e===null?La(t,null,n,r):Ia(t,e.child,n,r)}function ac(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return na(t),r=So(e,t,n,o,a,i),s=Eo(),e!==null&&!rc?(Do(e,t,i),kc(e,t,i)):(F&&s&&Fi(t),t.flags|=1,ic(e,t,r,i),t.child)}function oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!gi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,sc(e,t,a,r,i)):(e=yi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ac(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return kc(e,t,i)}return t.flags|=1,e=_i(a,r),e.ref=t.ref,e.return=t,t.child=e}function sc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref){if(rc=!1,t.pendingProps=r=a,Ac(e,i))e.flags&131072&&(rc=!0);else return t.lanes=e.lanes,kc(e,t,i)}}return hc(e,t,n,r,i)}function cc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ba(t,a===null?null:a.cachePool),a===null?$a():Qa(t,a),ao(t);else return r=t.lanes=536870912,uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ba(t,null),$a(),oo(t)):(ba(t,a.cachePool),Qa(t,a),oo(t),t.memoizedState=null);return ic(e,t,i,n),t.child}function lc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function uc(e,t,n,r,i){var a=ya();return a=a===null?null:{parent:la._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ba(t,null),$a(),ao(t),e!==null&&I(e,t,r,!0),t.childLanes=i,null}function dc(e,t){return t=wc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function fc(e,t,n){return Ia(t,e.child,null,n),e=dc(t,t.pendingProps),e.flags|=2,so(t),t.memoizedState=null,e}function pc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=dc(t,r),t.lanes=536870912,lc(null,e);if(io(t),(e=P)?(e=rf(e,Bi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:ji,overflow:Mi},retryLane:536870912,hydrationErrors:null},n=M(e),n.return=t,t.child=n,Ri=t,P=null)):e=null,e===null)throw Hi(t);return t.lanes=536870912,null}return dc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(io(t),a){if(t.flags&256)t.flags&=-257,t=fc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(rc||I(e,t,n,!1),a=(n&e.childLanes)!==0,rc||a){if(r=q,r!==null&&(s=ft(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ui(e,s),hu(r,e,s),nc;Du(),t=fc(e,t,n)}else e=o.treeContext,P=cf(s.nextSibling),Ri=t,F=!0,zi=null,Bi=!1,e!==null&&Li(t,e),t=dc(t,r),t.flags|=4096;return t}return e=_i(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function mc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function hc(e,t,n,r,i){return na(t),n=So(e,t,n,r,void 0,i),r=Eo(),e!==null&&!rc?(Do(e,t,i),kc(e,t,i)):(F&&r&&Fi(t),t.flags|=1,ic(e,t,n,i),t.child)}function gc(e,t,n,r,i,a){return na(t),t.updateQueue=null,n=wo(t,r,n,i),Co(e),r=Eo(),e!==null&&!rc?(Do(e,t,a),kc(e,t,a)):(F&&r&&Fi(t),t.flags|=1,ic(e,t,n,a),t.child)}function _c(e,t,n,r,i){if(na(t),t.stateNode===null){var a=pi,o=n.contextType;typeof o==`object`&&o&&(a=ra(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Us,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},za(t),o=n.contextType,a.context=typeof o==`object`&&o?ra(o):pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Hs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Us.enqueueReplaceState(a,a.state,null),qa(t,r,a,i),Ka(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ks(n,s);a.props=c;var l=a.context,u=n.contextType;o=pi,typeof u==`object`&&u&&(o=ra(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Gs(t,a,r,o),Ra=!1;var f=t.memoizedState;a.state=f,qa(t,r,a,i),Ka(),l=t.memoizedState,s||f!==l||Ra?(typeof d==`function`&&(Hs(t,n,d,r),l=t.memoizedState),(c=Ra||Ws(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ba(e,t),o=t.memoizedProps,u=Ks(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=pi,typeof l==`object`&&l&&(c=ra(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Gs(t,a,r,c),Ra=!1,f=t.memoizedState,a.state=f,qa(t,r,a,i),Ka();var p=t.memoizedState;o!==d||f!==p||Ra||e!==null&&e.dependencies!==null&&L(e.dependencies)?(typeof s==`function`&&(Hs(t,n,s,r),p=t.memoizedState),(u=Ra||Ws(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&L(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,mc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ia(t,e.child,null,i),t.child=Ia(t,null,n,i)):ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=kc(e,t,i),e}function vc(e,t,n,r){return Ki(),t.flags|=256,ic(e,t,n,r),t.child}var yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bc(e){return{baseLanes:e,cachePool:xa()}}function xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Sc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(co.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(a?ro(t):oo(t),(e=P)?(e=rf(e,Bi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:ji,overflow:Mi},retryLane:536870912,hydrationErrors:null},n=M(e),n.return=t,t.child=n,Ri=t,P=null)):e=null,e===null)throw Hi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(oo(t),a=t.mode,c=wc({mode:`hidden`,children:c},a),r=bi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(null,r)):(ro(t),Cc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(ro(t),t.flags&=-257,t=Tc(e,t,n)):t.memoizedState===null?(oo(t),c=r.fallback,a=t.mode,r=wc({mode:`visible`,children:r.children},a),c=bi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ia(t,e.child,null,n),r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,t=lc(null,r)):(oo(t),t.child=e.child,t.flags|=128,t=null);else if(ro(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Ji({value:r,source:null,stack:null}),t=Tc(e,t,n)}else if(rc||I(e,t,n,!1),s=(n&e.childLanes)!==0,rc||s){if(s=q,s!==null&&(r=ft(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ui(e,r),hu(s,e,r),nc;af(c)||Du(),t=Tc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,P=cf(c.nextSibling),Ri=t,F=!0,zi=null,Bi=!1,e!==null&&Li(t,e),t=Cc(t,r.children),t.flags|=4096);return t}return a?(oo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=_i(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=bi(c,a,n,null),c.flags|=2):c=_i(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,lc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=bc(n):(a=c.cachePool,a===null?a=xa():(l=la._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(e.child,r)):(ro(t),n=e.child,e=n.sibling,n=_i(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Cc(e,t){return t=wc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function wc(e,t){return e=hi(22,e,null,t),e.lanes=0,e}function Tc(e,t,n){return Ia(t,e.child,null,n),e=Cc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ec(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ea(e.return,t,n)}function Dc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Oc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=co.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,E(co,o),ic(e,t,r,n),r=F?Di:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ec(e,n,t);else if(e.tag===19)Ec(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&lo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Dc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&lo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Dc(t,!0,n,null,a,r);break;case`together`:Dc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function kc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(I(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=_i(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_i(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ac(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&L(e)))}function jc(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Qi(t,la,e.memoizedState.cache),Ki();break;case 27:case 5:Ce(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Qi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,io(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(ro(t),e=kc(e,t,n),e===null?null:e.sibling):Sc(e,t,n):(ro(t),t.flags|=128,null);ro(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(I(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Oc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),E(co,co.current),r)break;return null;case 22:return t.lanes=0,cc(e,t,n,t.pendingProps);case 24:Qi(t,la,e.memoizedState.cache)}return kc(e,t,n)}function Mc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)rc=!0;else{if(!Ac(e,n)&&!(t.flags&128))return rc=!1,jc(e,t,n);rc=!!(e.flags&131072)}}else rc=!1,F&&t.flags&1048576&&Pi(t,Di,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=B(t.elementType),t.type=e,typeof e==`function`)gi(e)?(r=Ks(e,r),t.tag=1,t=_c(null,t,e,r,n)):(t.tag=0,t=hc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===S){t.tag=11,t=ac(null,t,e,r,n);break a}if(a===ie){t.tag=14,t=oc(null,t,e,r,n);break a}}throw t=ue(e)||e,Error(i(306,t,``))}}return t;case 0:return hc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ks(r,t.pendingProps),_c(e,t,r,a,n);case 3:a:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ba(e,t),qa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Qi(t,la,r),r!==o.cache&&ta(t,[la],n,!0),Ka(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=vc(e,t,r,n);break a}if(r!==a){a=Ci(Error(i(424)),t),Ji(a),t=vc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(P=cf(e.firstChild),Ri=t,F=!0,zi=null,Bi=!0,n=La(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ki(),r===a){t=kc(e,t,n);break a}ic(e,t,r,n)}t=t.child}return t;case 26:return mc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(n=t.type,e=t.pendingProps,r=Bd(ye.current).createElement(n),r[vt]=t,r[yt]=e,Pd(r,n,e),jt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ce(t),e===null&&F&&(r=t.stateNode=ff(t.type,t.pendingProps,ye.current),Ri=t,Bi=!0,a=P,Zd(t.type)?(lf=a,P=cf(r.firstChild)):P=a),ic(e,t,t.pendingProps.children,n),mc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((a=r=P)&&(r=tf(r,t.type,t.pendingProps,Bi),r===null?a=!1:(t.stateNode=r,Ri=t,P=cf(r.firstChild),Bi=!1,a=!0)),a||Hi(t)),Ce(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=So(e,t,To,null,null,n),Qf._currentValue=a),mc(e,t),ic(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&(n=nf(n,t.pendingProps,Bi),n===null?e=!1:(t.stateNode=n,Ri=t,P=null,e=!0)),e||Hi(t)),null;case 13:return Sc(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ia(t,null,r,n):ic(e,t,r,n),t.child;case 11:return ac(e,t,t.type,t.pendingProps,n);case 7:return ic(e,t,t.pendingProps,n),t.child;case 8:return ic(e,t,t.pendingProps.children,n),t.child;case 12:return ic(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Qi(t,t.type,r.value),ic(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,na(t),a=ra(a),r=r(a),t.flags|=1,ic(e,t,r,n),t.child;case 14:return oc(e,t,t.type,t.pendingProps,n);case 15:return sc(e,t,t.type,t.pendingProps,n);case 19:return Oc(e,t,n);case 31:return pc(e,t,n);case 22:return cc(e,t,n,t.pendingProps);case 24:return na(t),r=ra(la),e===null?(a=ya(),a===null&&(a=q,o=ua(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},za(t),Qi(t,la,a)):((e.lanes&n)!==0&&(Ba(e,t),qa(t,null,null,n),Ka()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Qi(t,la,r),r!==a.cache&&ta(t,[la],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qi(t,la,r))),ic(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Nc(e){e.flags|=4}function Pc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw V=Ta,Ca}}else e.flags&=-16777217}function Fc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw V=Ta,Ca}}function Ic(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ot(),e.lanes|=t,Yl|=t)}function Lc(e,t){if(!F)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Rc(e,t,n){var r=t.pendingProps;switch(Ii(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(t),null;case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),$i(la),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Gi(t)?Nc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,qi())),W(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Nc(t),o===null?(W(t),Pc(t,a,null,r,n)):(W(t),Fc(t,o))):o?o===e.memoizedState?(W(t),t.flags&=-16777217):(Nc(t),W(t),Fc(t,o)):(e=e.memoizedProps,e!==r&&Nc(t),W(t),Pc(t,a,e,r,n)),null;case 27:if(we(t),n=ye.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),null}e=_e.current,Gi(t)?Ui(t,e):(e=ff(a,r,n),t.stateNode=e,Nc(t))}return W(t),null;case 5:if(we(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),null}if(o=_e.current,Gi(t))Ui(t,o);else{var s=Bd(ye.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[vt]=t,o[yt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Nc(t)}}return W(t),Pc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ye.current,Gi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Ri,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[vt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Hi(t,!0)}else e=Bd(e).createTextNode(r),e[vt]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Gi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[vt]=t}else Ki(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(so(t),t):(so(t),null);if(t.flags&128)throw Error(i(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Gi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[vt]=t}else Ki(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),a=!1}else a=qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(so(t),t):(so(t),null)}return so(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ic(t,t.updateQueue),W(t),null);case 4:return Se(),e===null&&Sd(t.stateNode.containerInfo),W(t),null;case 10:return $i(t.type),W(t),null;case 19:if(ge(co),r=t.memoizedState,r===null)return W(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Lc(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=lo(e),o!==null){for(t.flags|=128,Lc(r,!1),e=o.updateQueue,t.updateQueue=e,Ic(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vi(n,e),n=n.sibling;return E(co,co.current&1|2),F&&Ni(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Le()>tu&&(t.flags|=128,a=!0,Lc(r,!1),t.lanes=4194304)}}else{if(!a){if(e=lo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ic(t,e),Lc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!F)return W(t),null}else 2*Le()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Lc(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(W(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Le(),e.sibling=null,n=co.current,E(co,a?n&1|2:n&1),F&&Ni(t,r.treeForkCount),e);case 22:case 23:return so(t),eo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),n=t.updateQueue,n!==null&&Ic(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ge(va),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),$i(la),W(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function zc(e,t){switch(Ii(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $i(la),Se(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return we(t),null;case 31:if(t.memoizedState!==null){if(so(t),t.alternate===null)throw Error(i(340));Ki()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(so(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ki()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ge(co),null;case 4:return Se(),null;case 10:return $i(t.type),null;case 22:case 23:return so(t),eo(),e!==null&&ge(va),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $i(la),null;case 25:return null;default:return null}}function Bc(e,t){switch(Ii(t),t.tag){case 3:$i(la),Se();break;case 26:case 27:case 5:we(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&so(t);break;case 13:so(t);break;case 19:ge(co);break;case 10:$i(t.type);break;case 22:case 23:so(t),eo(),e!==null&&ge(va);break;case 24:$i(la)}}function Vc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Hc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Uc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ya(t,n)}catch(t){Z(e,e.return,t)}}}function Wc(e,t,n){n.props=Ks(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Gc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Kc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function qc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Jc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[yt]=t}catch(t){Z(e,e.return,t)}}function Yc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Xc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Yc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=fn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[vt]=e,t[yt]=n}catch(t){Z(e,e.return,t)}}var el=!1,tl=!1,nl=!1,rl=typeof WeakSet==`function`?WeakSet:Set,il=null;function al(e,t){if(e=e.containerInfo,Rd=sp,e=Lr(e),Rr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,il=t;il!==null;)if(t=il,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,il=e;else for(;il!==null;){switch(t=il,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ks(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,il=e;break}il=t.return}}function ol(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Vc(5,n);break;case 1:if(bl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ks(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Uc(n),r&512&&Gc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ya(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&$c(n);case 26:case 5:bl(e,n),t===null&&r&4&&qc(n),r&512&&Gc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||el,!r){t=t!==null&&t.memoizedState!==null||tl,i=el;var a=tl;el=r,(tl=t)&&!a?Sl(e,n,!!(n.subtreeFlags&8772)):bl(e,n),el=i,tl=a}break;case 30:break;default:bl(e,n)}}function sl(e){var t=e.alternate;t!==null&&(e.alternate=null,sl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Et(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var G=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(qe&&typeof qe.onCommitFiberUnmount==`function`)try{qe.onCommitFiberUnmount(Ke,n)}catch{}switch(n.tag){case 26:tl||Kc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tl||Kc(n,t);var r=G,i=cl;Zd(n.type)&&(G=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),G=r,cl=i;break;case 5:tl||Kc(n,t);case 6:if(r=G,i=cl,G=null,ll(e,t,n),G=r,cl=i,G!==null){if(cl)try{(G.nodeType===9?G.body:G.nodeName===`HTML`?G.ownerDocument.body:G).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{G.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:G!==null&&(cl?(e=G,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(G,n.stateNode));break;case 4:r=G,i=cl,G=n.stateNode.containerInfo,cl=!0,ll(e,t,n),G=r,cl=i;break;case 0:case 11:case 14:case 15:Hc(2,n,t),tl||Hc(4,n,t),ll(e,t,n);break;case 1:tl||(Kc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Wc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:tl=(r=tl)||n.memoizedState!==null,ll(e,t,n),tl=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rl),t;default:throw Error(i(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){G=c.stateNode,cl=!1;break a}break;case 5:G=c.stateNode,cl=!1;break a;case 3:case 4:G=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(G===null)throw Error(i(160));ul(o,s,a),G=null,cl=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Hc(3,e,e.return),Vc(3,e),Hc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&64&&el&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=gl;if(hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[Tt]||o[vt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[vt]=e,jt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[vt]=e,jt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode)}else e.stateNode=If(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),n!==null&&r&4&&Jc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),e.flags&32){a=e.stateNode;try{rn(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Jc(e,a,n===null?a:n.memoizedProps)),r&1024&&(nl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=gl,gl=gf(t.containerInfo),hl(t,e),gl=a,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}nl&&(nl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Le()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=el,d=tl;if(el=u||a,tl=d||l,hl(t,e),tl=d,el=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||el||tl||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Yc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Qc(e,Xc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(rn(o,``),n.flags&=-33),Qc(e,Xc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Zc(e,Xc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ol(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Hc(4,t,t.return),xl(t);break;case 1:Kc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Wc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Kc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Vc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ja(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Uc(a),Gc(a,a.return);break;case 27:$c(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&qc(a),Gc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Gc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&da(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Vc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Vc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Hc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Hc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;il!==null;){var n=il;switch(n.tag){case 0:case 11:case 15:Hc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:da(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,il=r;else a:for(n=e;il!==null;){r=il;var i=r.sibling,a=r.return;if(sl(r),r===n){il=null;break a}if(i!==null){i.return=a,il=i;break a}il=a}}}var Ll={getCacheForType:function(e){var t=ra(la),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ra(la).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:w.T===null?ht():dd()}function mu(){if(Jl===0){if(!(Y&536870912)||F){var e=et;et<<=1,!(et&3932160)&&(et=262144),Jl=e}else Jl=536870912}return e=to.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),ct(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||it(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Vl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Le(),10<a)){if(yu(r,t,Jl,!Bl),rt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fn},jl(t,a,d);var m=(a&62914560)===a?$l-Le():(a&4194048)===a?eu-Le():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ye(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ut(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,Zi=Xi=null,Oo(e),Aa=null,ja=0,e=J;for(;e!==null;)Bc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=_i(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=it(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ye(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,si(),n}function Cu(e,t){H=null,w.H=Rs,t===Sa||t===wa?(t=Oa(),X=3):t===Ca?(t=Oa(),X=4):X=t===nc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Xs(e,Ci(t,e.current)))}function wu(){var e=to.current;return e===null?!0:(Y&4194048)===Y?no===null:(Y&62914560)===Y||Y&536870912?e===no:!1}function Tu(){var e=w.H;return w.H=Rs,e===null?Rs:e}function Eu(){var e=w.A;return w.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&to.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:to.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Zi=Xi=null,K=r,w.H=i,w.A=a,J===null&&(q=null,Y=0,si()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),a=Eu();q!==e||Y!==t?(nu=null,tu=Le()+500,Su(e,t)):Vl=it(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(Ea(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Ea(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Zi=Xi=null,w.H=r,w.A=a,K=n,J===null?(q=null,Y=0,si(),Wl):0}function ju(){for(;J!==null&&!Fe();)Mu(J)}function Mu(e){var t=Mc(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:Oo(t);default:Bc(n,t),t=J=vi(t,Ul),t=Mc(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){Zi=Xi=null,Oo(t),Aa=null,ja=0;var i=t.return;try{if(tc(e,i,t,n,Y)){Wl=1,Xs(e,Ci(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Xs(e,Ci(n,e.current)),J=null;return}t.flags&32768?(F||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=to.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Rc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=zc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=oi,lt(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Ve,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,a=T.p,T.p=2,s=K,K|=4;try{al(e,t,n)}finally{K=s,T.p=a,w.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=Lr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ir(s.ownerDocument.documentElement,s)){if(c!==null&&Rr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Fr(s,h),v=Fr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,T.p=r,w.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=K;K|=4;try{ol(e,t.alternate,t)}finally{K=i,T.p=r,w.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Ie();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),mt(n),t=t.stateNode,qe&&typeof qe.onCommitFiberRoot==`function`)try{qe.onCommitFiberRoot(Ke,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=w.T,i=T.p,T.p=2,w.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{w.T=t,T.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,da(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=mt(su),r=w.T,a=T.p;try{T.p=32>n?32:n,w.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(i(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),qe&&typeof qe.onPostCommitFiberRoot==`function`)try{qe.onPostCommitFiberRoot(Ke,o)}catch{}return!0}finally{T.p=a,w.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ci(n,t),t=Qs(e.stateNode,t,2),e=Ha(e,t,2),e!==null&&(ct(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ci(n,e),n=$s(2),r=Ha(t,n,2),r!==null&&(ec(n,r,t,e),ct(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>Le()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=ot()),e=ui(e,t),e!==null&&(ct(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ne(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ye(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=rt(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||it(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Le(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ye(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=at(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=rt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Pe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||it(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Pe(r),mt(n)){case 2:case 8:n=Be;break;case 32:n=Ve;break;case 268435456:n=Ue;break;default:n=Ve}return r=cd.bind(null,e),n=Ne(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Pe(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=rt(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Le()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?Ne(ze,ad):od()})}function dd(){if(nd===0){var e=R;e===0&&(e=$e,$e<<=1,!($e&261888)&&($e=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:dn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[yt]||null).action),o=r.submitter;o&&(t=(t=o[yt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Nn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);ws(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),ws(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ti.length;hd++){var gd=ti[hd];ni(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ni(Yr,`onAnimationEnd`),ni(Xr,`onAnimationIteration`),ni(Zr,`onAnimationStart`),ni(`dblclick`,`onDoubleClick`),ni(`focusin`,`onFocus`),ni(`focusout`,`onBlur`),ni(A,`onTransitionRun`),ni(j,`onTransitionStart`),ni(Qr,`onTransitionCancel`),ni($r,`onTransitionEnd`),Ft(`onMouseEnter`,[`mouseout`,`mouseover`]),Ft(`onMouseLeave`,[`mouseout`,`mouseover`]),Ft(`onPointerEnter`,[`pointerout`,`pointerover`]),Ft(`onPointerLeave`,[`pointerout`,`pointerover`]),Pt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Pt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Pt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Pt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[xt];n===void 0&&(n=t[xt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Mt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!Sn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Dt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}yn(function(){var r=a,i=mn(n),s=[];a:{var c=ei.get(e);if(c!==void 0){var l=Nn,u=e;switch(e){case`keypress`:if(On(n)===0)break a;case`keydown`:case`keyup`:l=Xn;break;case`focusin`:u=`focus`,l=Vn;break;case`focusout`:u=`blur`,l=Vn;break;case`beforeblur`:case`afterblur`:l=Vn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Bn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=D;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Qn;break;case Yr:case Xr:case Zr:l=Hn;break;case $r:l=$n;break;case`scroll`:case`scrollend`:l=Fn;break;case`wheel`:l=O;break;case`copy`:case`cut`:case`paste`:l=Un;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Zn;break;case`toggle`:case`beforetoggle`:l=er}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=bn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==pn&&(u=n.relatedTarget||n.fromElement)&&(Dt(u)||u[bt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Dt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Bn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Zn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:kt(l),h=u==null?c:kt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Dt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?kt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=br;else if(mr(c)){if(xr)v=Ar;else{v=Or;var y=Dr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&cn(r.elementType)&&(v=br):v=kr;if(v&&=v(e,r)){hr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&$t(c,`number`,c.value)}switch(y=r?kt(r):window,e){case`focusin`:(mr(y)||y.contentEditable===`true`)&&(Br=y,Vr=r,k=null);break;case`focusout`:k=Vr=Br=null;break;case`mousedown`:Hr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Hr=!1,Ur(s,n,i);break;case`selectionchange`:if(zr)break;case`keydown`:case`keyup`:Ur(s,n,i)}var b;if(nr)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else ur?cr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(ar&&n.locale!==`ko`&&(ur||x!==`onCompositionStart`?x===`onCompositionEnd`&&ur&&(b=Dn()):(wn=i,Tn=`value`in wn?wn.value:wn.textContent,ur=!0)),y=Ed(r,x),0<y.length&&(x=new Wn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=lr(n),b!==null&&(x.data=b)))),(b=ir?dr(e,n):fr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Wn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=bn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=bn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=bn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=bn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||rn(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&rn(e,``+r);break;case`className`:Vt(e,`class`,r);break;case`tabIndex`:Vt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Vt(e,n,r);break;case`style`:sn(e,r,o);break;case`data`:if(t!==`object`){Vt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=dn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=dn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=fn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=dn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Bt(e,`popover`,r);break;case`xlinkActuate`:Ht(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Ht(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Ht(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Ht(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Ht(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Ht(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Ht(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Ht(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Ht(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Bt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=ln.get(n)||n,Bt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:sn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?rn(e,r):(typeof r==`number`||typeof r==`bigint`)&&rn(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=fn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Nt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[yt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Bt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Qt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&en(e,!!r,n,!0):en(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}nn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Zt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?en(e,!!n,n?[]:``,!1):en(e,!!n,t,!0)):en(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}tn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Tt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Et(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Tt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Et(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=T.d;T.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Ot(e);t!==null&&t.tag===5&&t.type===`form`?Es(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Xt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),jt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Xt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Xt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Xt(n.imageSizes)+`"]`)):i+=`[href="`+Xt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),jt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Xt(r)+`"][href="`+Xt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),jt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=At(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);jt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=At(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),jt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=At(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),jt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ye.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=At(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=At(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=At(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Xt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),jt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Xt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Xt(n.href)+`"]`);if(r)return t.instance=r,jt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),jt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,jt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),jt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,jt(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),jt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Tt]||a[vt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,jt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),jt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:te,Provider:null,Consumer:null,_currentValue:fe,_currentValue2:fe,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=st(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=st(0),this.hiddenUpdates=st(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=hi(3,null,null,t),e.current=a,a.stateNode=e,t=ua(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},za(a),e}function tp(e){return e?(e=pi,e):pi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Va(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ha(e,r,t),n!==null&&(hu(n,e,t),Ua(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ui(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=pt(t);var n=ui(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,up(e,t,n,r)}finally{T.p=a,w.T=i}}function lp(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,up(e,t,n,r)}finally{T.p=a,w.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Ot(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=nt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ye(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=Le()+500,id(0,!1))}}break;case 31:case 13:s=ui(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=mn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Dt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Re()){case ze:return 2;case Be:return 8;case Ve:case He:return 32;case Ue:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ot(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Dt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,gt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,gt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);pn=r,n.target.dispatchEvent(r),pn=null}else return t=Ot(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Ot(n);a!==null&&(e.splice(t,3),t-=3,ws(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[yt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[yt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[bt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=ht();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(i(527,Lp,`19.2.8`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ke=zp.inject(Rp),qe=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=qs,s=Js,c=Ys;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[bt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=`modulepreload`,b=function(e){return`/`+e},x={},ee=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=b(t,n),t=s(t),t in x)return;x[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:y,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},te=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,S=/^[\\/]{2}/;function ne(e,t){return t+e.replace(/\\/g,`/`)}var re=`popstate`;function ie(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ae(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return le(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:ue(t)}return w(t,n,null,e)}function C(e,t){if(e===!1||e==null)throw Error(t)}function oe(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function se(){return Math.random().toString(36).substring(2,10)}function ce(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function le(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?de(t):t,state:n,key:t&&t.key||r||se(),mask:i}}function ue({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function de(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function w(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=ie(e)?e:le(h.location,e,t);n&&n(r,e),l=u()+1;let d=ce(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=ie(e)?e:le(h.location,e,t);n&&n(r,e),l=u();let i=ce(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return T(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(re,d),c=e,()=>{i.removeEventListener(re,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function T(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),C(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:ue(t);return i=i.replace(/ $/,`%20`),!n&&S.test(i)&&(i=r+i),new URL(i,r)}function fe(e,t,n=`/`){return pe(e,t,n,!1)}function pe(e,t,n,r,i){let a=je((typeof t==`string`?de(t):t).pathname||`/`,n);if(a==null)return null;let o=i??me(e),s=null,c=Ae(a);for(let e=0;s==null&&e<o.length;++e)s=Ee(o[e],c,r);return s}function me(e){let t=he(e);return E(t),t}function he(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;C(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=ze([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(C(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),he(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:we(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=ke(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ge(e.path))a(e,t,!0,n)}),t}function ge(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ge(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function E(e){e.sort((e,t)=>e.score===t.score?Te(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var _e=/^:[\w-]+$/,ve=3,ye=2,be=1,xe=10,Se=-2,Ce=e=>e===`*`;function we(e,t){let n=e.split(`/`),r=n.length;return n.some(Ce)&&(r+=Se),t&&(r+=ye),n.filter(e=>!Ce(e)).reduce((e,t)=>e+(_e.test(t)?ve:t===``?be:xe),r)}function Te(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Ee(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Oe(u,l,s.matcher,s.compiledParams):De(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=De({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:ze([a,d.pathname]),pathnameBase:Ve(ze([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=ze([a,d.pathnameBase]))}return o}function De(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=ke(e.path,e.caseSensitive,e.end);return Oe(e,t,n,r)}function Oe(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Be(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Be(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function ke(e,t=!1,n=!0){oe(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Ae(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return oe(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function je(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Me(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?de(e):e,a;return n?(n=Re(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Ne(n.substring(1),`/`):Ne(n,t)):a=t,{pathname:a,search:He(r),hash:Ue(i)}}function Ne(e,t){let n=Be(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Pe(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Fe(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ie(e){let t=Fe(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Le(e,t,n,r=!1){let i;typeof e==`string`?i=de(e):(i={...e},C(!i.pathname||!i.pathname.includes(`?`),Pe(`?`,`pathname`,`search`,i)),C(!i.pathname||!i.pathname.includes(`#`),Pe(`#`,`pathname`,`hash`,i)),C(!i.search||!i.search.includes(`#`),Pe(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Me(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Re=e=>e.replace(/[\\/]{2,}/g,`/`),ze=e=>Re(e.join(`/`));function Be(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var Ve=e=>Be(e).replace(/^\/*/,`/`),He=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ue=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,We=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ge(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ke(e){return ze(e.map(e=>e.route.path).filter(Boolean))||`/`}var qe=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Je(e,t){let n=e;if(typeof n!=`string`||!te.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(qe)try{let e=new URL(window.location.href),r=S.test(n)?new URL(ne(n,e.protocol)):new URL(n),a=je(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{oe(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Ye=new URL(`http://localhost`);function Xe(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),Ye)}catch{return Ye}}function Ze(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function Qe(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function $e(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!Ze(i,n),s=!Ze(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!Qe(e,i)||!Ze(i,a)))throw Error(`External navigation is not allowed`)}var et=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(et);var tt=[`GET`,...et];new Set(tt);var nt=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function rt(e){try{return nt.includes(new URL(e).protocol)}catch{return!1}}var it=_.createContext(null);it.displayName=`DataRouter`;var at=_.createContext(null);at.displayName=`DataRouterState`;var ot=_.createContext(!1);function st(){return _.useContext(ot)}var ct=_.createContext({isTransitioning:!1});ct.displayName=`ViewTransition`;var lt=_.createContext(new Map);lt.displayName=`Fetchers`;var ut=_.createContext(null);ut.displayName=`Await`;var dt=_.createContext(null);dt.displayName=`Navigation`;var ft=_.createContext(null);ft.displayName=`Location`;var pt=_.createContext({outlet:null,matches:[],isDataRoute:!1});pt.displayName=`Route`;var mt=_.createContext(null);mt.displayName=`RouteError`;var ht=`REACT_ROUTER_ERROR`,gt=`REDIRECT`,_t=`ROUTE_ERROR_RESPONSE`;function vt(e){if(e.startsWith(`${ht}:${gt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function yt(e){if(e.startsWith(`${ht}:${_t}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new We(t.status,t.statusText,t.data)}catch{}}function bt(e,{relative:t}={}){C(xt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(dt),{hash:i,pathname:a,search:o}=At(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:ze([n,a])),r.createHref({pathname:s,search:o,hash:i})}function xt(){return _.useContext(ft)!=null}function St(){return C(xt(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(ft).location}var Ct=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function wt(e){_.useContext(dt).static||_.useLayoutEffect(e)}function Tt(){let{isDataRoute:e}=_.useContext(pt);return e?qt():Et()}function Et(){C(xt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(it),{basename:t,navigator:n}=_.useContext(dt),{matches:r}=_.useContext(pt),{pathname:i}=St(),a=JSON.stringify(Ie(r)),o=_.useRef(!1);return wt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(oe(o.current,Ct),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Le(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:ze([t,c.pathname])),$e(typeof r==`string`?r:ue(r),n.createHref(c),Xe(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var Dt=_.createContext(null);function Ot(e){let t=_.useContext(pt).outlet;return _.useMemo(()=>t&&_.createElement(Dt.Provider,{value:e},t),[t,e])}function kt(){let{matches:e}=_.useContext(pt);return e[e.length-1]?.params??{}}function At(e,{relative:t}={}){let{matches:n}=_.useContext(pt),{pathname:r}=St(),i=JSON.stringify(Ie(n));return _.useMemo(()=>Le(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function jt(e,t){return Mt(e,t)}function Mt(e,t,n){C(xt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(dt),{matches:i}=_.useContext(pt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Yt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=St(),d;if(t){let e=typeof t==`string`?de(t):t;C(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):fe(e,{pathname:p});oe(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),oe(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=zt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:ze([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:ze([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(ft.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Nt(){let e=Kt(),t=Ge(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var Pt=_.createElement(Nt,null),Ft=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=yt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(pt.Provider,{value:this.props.routeContext},_.createElement(mt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(Lt,{error:e},t):t}};Ft.contextType=ot;var It=new WeakMap;function Lt({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(dt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=vt(t.digest);if(e){let i=It.get(t);if(i)throw i;let a=Je(e.location,n),o=a.absoluteURL||a.to;if($e(e.location,o,Xe(r),`allow-explicit`),rt(o))throw Error(`Invalid redirect location`);if(qe&&!It.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw It.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Rt({routeContext:e,match:t,children:n}){let r=_.useContext(it);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(pt.Provider,{value:e},n)}function zt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);C(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ke(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Pt,o&&(s<0&&c===0?(Yt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(Rt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(Ft,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Bt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Vt(e){let t=_.useContext(it);return C(t,Bt(e)),t}function Ht(e){let t=_.useContext(at);return C(t,Bt(e)),t}function Ut(e){let t=_.useContext(pt);return C(t,Bt(e)),t}function Wt(e){let t=Ut(e),n=t.matches[t.matches.length-1];return C(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Gt(){return Wt(`useRouteId`)}function Kt(){let e=_.useContext(mt),t=Ht(`useRouteError`),n=Wt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function qt(){let{router:e}=Vt(`useNavigate`),t=Wt(`useNavigate`),n=_.useRef(!1);return wt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{oe(n.current,Ct),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Jt={};function Yt(e,t,n){!t&&!Jt[e]&&(Jt[e]=!0,oe(!1,n))}_.memo(Xt);function Xt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Mt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Zt({to:e,replace:t,state:n,relative:r}){C(xt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(dt);oe(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(pt),{pathname:s}=St(),c=Tt(),l=Le(e,Ie(o),s,r===`path`);$e(typeof e==`string`?e:ue(e),a.createHref(l),Xe(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function Qt(e){return Ot(e.context)}function $t(e){C(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function en({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){C(!xt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=de(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=je(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return oe(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(dt.Provider,{value:c},_.createElement(ft.Provider,{children:t,value:h}))}function tn({children:e,location:t}){return jt(nn(e),t)}_.Component;function nn(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,nn(e.props.children,i));return}C(e.type===$t,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),C(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=nn(e.props.children,i)),n.push(a)}),n}var rn=`get`,an=`application/x-www-form-urlencoded`;function on(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function sn(e){return on(e)&&e.tagName.toLowerCase()===`button`}function cn(e){return on(e)&&e.tagName.toLowerCase()===`form`}function ln(e){return on(e)&&e.tagName.toLowerCase()===`input`}function un(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function dn(e,t){return e.button===0&&(!t||t===`_self`)&&!un(e)}var fn=null;function pn(){if(fn===null)try{new FormData(document.createElement(`form`),0),fn=!1}catch{fn=!0}return fn}var mn=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function hn(e){return e!=null&&!mn.has(e)?(oe(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${an}"`),null):e}function gn(e,t){let n,r,i,a,o;if(cn(e)){let o=e.getAttribute(`action`);r=o?je(o,t):null,n=e.getAttribute(`method`)||rn,i=hn(e.getAttribute(`enctype`))||an,a=new FormData(e)}else if(sn(e)||ln(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?je(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||rn,i=hn(e.getAttribute(`formenctype`))||hn(o.getAttribute(`enctype`))||an,a=new FormData(o,e),!pn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(on(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=rn,r=null,i=an,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function _n(e,t){if(e===!1||e==null)throw Error(t)}function vn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&je(i.pathname,t)===`/`?`${Be(t)}/_root.${r}`:`${Be(i.pathname)}.${r}`,i}async function yn(e,t){if(e.id in t)return t[e.id];try{let n=await ee(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function bn(e){return e!=null&&typeof e.page==`string`}function xn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function Sn(e,t,n){return Dn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await yn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(xn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function Cn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function wn(e,t,{includeHydrateFallback:n}={}){return Tn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function Tn(e){return[...new Set(e)]}function En(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Dn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!bn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(En(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function On(){let e=_.useContext(it);return _n(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function kn(){let e=_.useContext(at);return _n(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var An=_.createContext(void 0);An.displayName=`FrameworkContext`;function jn(){let e=_.useContext(An);return _n(e,`You must render this element inside a <HydratedRouter> element`),e}function Mn(e,t){let n=_.useContext(An),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Nn(s,p),onBlur:Nn(c,m),onMouseEnter:Nn(l,p),onMouseLeave:Nn(u,m),onTouchStart:Nn(d,p)}]:[a,f,{}]:[!1,f,{}]}function Nn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Pn({page:e,...t}){let n=st(),{nonce:r}=jn(),{router:i}=On(),a=_.useMemo(()=>fe(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(In,{page:e,matches:a,...t}):_.createElement(Ln,{page:e,matches:a,...t})):null}function Fn(e){let{manifest:t,routeModules:n}=jn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return Sn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function In({page:e,matches:t,...n}){let r=St(),{future:i}=jn(),{basename:a}=On(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=vn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Ln({page:e,matches:t,...n}){let r=St(),{future:i,manifest:a,routeModules:o}=jn(),{basename:s}=On(),{loaderData:c,matches:l}=kn(),u=_.useMemo(()=>Cn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>Cn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=vn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>wn(d,a),[d,a]),m=Fn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Rn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var zn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{zn&&(window.__reactRouterVersion=`7.18.3`)}catch{}function Bn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=ae({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(en,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var D=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(dt),y=typeof l==`string`&&te.test(l),b=Je(l,h);l=b.to;let x=bt(l,{relative:r}),ee=St(),S=null;if(o){let e=Le(o,[],ee.mask?ee.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:ze([h,e.pathname])),S=g.createHref(e)}let[ne,re,ie]=Mn(n,p),ae=Gn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function C(t){e&&e(t),t.defaultPrevented||ae(t)}let oe=!(b.isExternal||i),se=_.createElement(`a`,{...p,...ie,href:(oe?S:void 0)||b.absoluteURL||x,onClick:oe?C:e,ref:Rn(m,re),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return ne&&!y?_.createElement(_.Fragment,null,se,_.createElement(Pn,{page:x})):se});D.displayName=`Link`;var Vn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=At(a,{relative:c.relative}),d=St(),f=_.useContext(at),{navigator:p,basename:m}=_.useContext(dt),h=f!=null&&Xn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=je(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,ee=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),te={isActive:x,isPending:ee,isTransitioning:h},S=x?e:void 0,ne;ne=typeof n==`function`?n(te):[n,x?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let re=typeof i==`function`?i(te):i;return _.createElement(D,{...c,"aria-current":S,className:ne,ref:l,style:re,to:a,viewTransition:o},typeof s==`function`?s(te):s)});Vn.displayName=`NavLink`;var Hn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=rn,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(dt),g=Jn(),v=Yn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&te.test(s);return _.createElement(`form`,{ref:m,method:y,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!b&&e===`render`?`true`:void 0})});Hn.displayName=`Form`;function Un(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Wn(e){let t=_.useContext(it);return C(t,Un(e)),t}function Gn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Tt(),d=St(),f=At(e,{relative:o});return _.useCallback(p=>{if(dn(p,t)){p.preventDefault();let t=n===void 0?ue(d)===ue(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Kn=0,qn=()=>`__${String(++Kn)}__`;function Jn(){let{router:e}=Wn(`useSubmit`),{basename:t}=_.useContext(dt),n=Gt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=gn(e,t);if(a.navigate===!1){let e=a.fetcherKey||qn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Yn(e,{relative:t}={}){let{basename:n}=_.useContext(dt),r=_.useContext(pt);C(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...At(e||`.`,{relative:t})},o=St();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:ze([n,a.pathname])),ue(a)}function Xn(e,{relative:t}={}){let n=_.useContext(ct);C(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Wn(`useViewTransitionState`),i=At(e,{relative:t});if(!n.isTransitioning)return!1;let a=je(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=je(n.nextLocation.pathname,r)||n.nextLocation.pathname;return De(i.pathname,o)!=null||De(i.pathname,a)!=null}var Zn=async(e,t={})=>{let n=await fetch(e,{credentials:`include`,headers:t.body instanceof FormData?{}:{"Content-Type":`application/json`},...t}),r=await n.json().catch(()=>({}));if(!n.ok)throw Error(r.error||`Request failed`);return r},Qn={get:e=>Zn(e),post:(e,t)=>Zn(e,{method:`POST`,body:t instanceof FormData?t:JSON.stringify(t)}),put:(e,t)=>Zn(e,{method:`PUT`,body:JSON.stringify(t)}),del:e=>Zn(e,{method:`DELETE`})},$n=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),O=o(((e,t)=>{t.exports=$n()}))(),er=(0,_.createContext)(null);function tr({children:e}){let[t,n]=(0,_.useState)(null),[r,i]=(0,_.useState)(!0);return(0,_.useEffect)(()=>{Qn.get(`/api/auth/me`).then(n).catch(()=>n(null)).finally(()=>i(!1))},[]),(0,O.jsx)(er.Provider,{value:{user:t,loading:r,login:async(e,t)=>{let r=await Qn.post(`/api/auth/login`,{username:e,password:t});n(r)},logout:async()=>{await Qn.post(`/api/auth/logout`),n(null)}},children:e})}var nr=()=>(0,_.useContext)(er);function rr(){let{user:e,logout:t}=nr(),n=Tt(),r=({isActive:e})=>`block px-3 py-2 rounded-md text-sm ${e?`bg-slate-800 text-slate-100`:`text-slate-400 hover:text-slate-200`}`;return(0,O.jsxs)(`div`,{className:`min-h-screen bg-slate-950 text-slate-200 flex`,children:[(0,O.jsxs)(`aside`,{className:`w-56 border-r border-slate-800 p-4 flex flex-col`,children:[(0,O.jsxs)(`div`,{className:`mb-8`,children:[(0,O.jsx)(`div`,{className:`text-slate-100 font-semibold`,children:`Nishkam`}),(0,O.jsx)(`div`,{className:`text-slate-600 text-xs`,children:`Trading Academy`})]}),(0,O.jsxs)(`nav`,{className:`space-y-1 flex-1`,children:[(0,O.jsx)(Vn,{to:`/admin/news`,className:r,children:`News`}),(0,O.jsx)(Vn,{to:`/admin/promotions`,className:r,children:`Promotions`})]}),(0,O.jsxs)(`div`,{className:`border-t border-slate-800 pt-4`,children:[(0,O.jsx)(`div`,{className:`text-slate-500 text-xs mb-2`,children:e?.username}),(0,O.jsx)(`button`,{onClick:async()=>{await t(),n(`/admin/login`)},className:`text-slate-400 hover:text-slate-200 text-sm`,children:`Sign out`})]})]}),(0,O.jsx)(`main`,{className:`flex-1 p-8 overflow-auto`,children:(0,O.jsx)(Qt,{})})]})}function ir(){let{login:e}=nr(),t=Tt(),[n,r]=(0,_.useState)({username:``,password:``}),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(!1),c=async()=>{a(``),s(!0);try{await e(n.username,n.password),t(`/admin/news`)}catch(e){a(e.message)}finally{s(!1)}};return(0,O.jsx)(`div`,{className:`min-h-screen bg-slate-950 flex items-center justify-center px-4`,children:(0,O.jsxs)(`div`,{className:`w-full max-w-sm`,children:[(0,O.jsx)(`h1`,{className:`text-slate-100 text-2xl font-semibold tracking-tight mb-1`,children:`Admin`}),(0,O.jsx)(`p`,{className:`text-slate-500 text-sm mb-8`,children:`Nishkam Trading Academy`}),(0,O.jsxs)(`div`,{className:`space-y-3`,children:[(0,O.jsx)(`input`,{className:`w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600`,placeholder:`Username`,value:n.username,onChange:e=>r({...n,username:e.target.value}),onKeyDown:e=>e.key===`Enter`&&c()}),(0,O.jsx)(`input`,{type:`password`,className:`w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600`,placeholder:`Password`,value:n.password,onChange:e=>r({...n,password:e.target.value}),onKeyDown:e=>e.key===`Enter`&&c()}),i&&(0,O.jsx)(`p`,{className:`text-red-400 text-sm`,children:i}),(0,O.jsx)(`button`,{onClick:c,disabled:o,className:`w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-md py-2.5 font-medium transition`,children:o?`Signing in…`:`Sign in`})]})]})})}var ar=[`Market Analysis`,`Academy Updates`,`Trading Insights`,`Economy`,`Events`,`Press Releases`];function or(){let{id:e}=kt(),t=Tt(),n=!!e,[r,i]=(0,_.useState)({title:``,body:``,image_path:``,category:``,published:0}),[a,o]=(0,_.useState)(``),[s,c]=(0,_.useState)(!1),[l,u]=(0,_.useState)(!1);(0,_.useEffect)(()=>{n&&Qn.get(`/api/news/all`).then(t=>{let n=t.find(t=>String(t.id)===e);n?i({...n,category:n.category||``}):o(`Post not found`)}).catch(e=>o(e.message))},[e,n]);let d=async e=>{if(e){u(!0),o(``);try{let t=new FormData;t.append(`image`,e);let{path:n}=await Qn.post(`/api/upload`,t);i(e=>({...e,image_path:n}))}catch(e){o(e.message)}finally{u(!1)}}},f=async()=>{o(``),c(!0);try{let i={title:r.title,body:r.body,image_path:r.image_path||null,category:r.category||null,published:+!!r.published};n?await Qn.put(`/api/news/${e}`,i):await Qn.post(`/api/news`,i),t(`/admin/news`)}catch(e){o(e.message)}finally{c(!1)}},p=`w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600`;return(0,O.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,O.jsx)(`h1`,{className:`text-xl font-semibold text-slate-100 mb-6`,children:n?`Edit post`:`New post`}),(0,O.jsxs)(`div`,{className:`space-y-4`,children:[(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Title`}),(0,O.jsx)(`input`,{className:p,value:r.title,onChange:e=>i({...r,title:e.target.value})})]}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Category`}),(0,O.jsxs)(`select`,{className:p,value:r.category||``,onChange:e=>i({...r,category:e.target.value}),children:[(0,O.jsx)(`option`,{value:``,children:`— No category —`}),ar.map(e=>(0,O.jsx)(`option`,{value:e,children:e},e))]}),(0,O.jsx)(`p`,{className:`text-slate-600 text-xs mt-1.5`,children:`Controls which tab the post appears under on the news page.`})]}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Body`}),(0,O.jsx)(`textarea`,{rows:10,className:p,value:r.body||``,onChange:e=>i({...r,body:e.target.value})}),(0,O.jsx)(`p`,{className:`text-slate-600 text-xs mt-1.5`,children:`Leave a blank line between paragraphs — that's what creates the breaks on the published page.`})]}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Image`}),r.image_path&&(0,O.jsxs)(`div`,{className:`mb-2 flex items-center gap-3`,children:[(0,O.jsx)(`img`,{src:r.image_path,alt:``,className:`h-20 w-32 object-cover rounded border border-slate-800`}),(0,O.jsx)(`button`,{onClick:()=>i({...r,image_path:``}),className:`text-slate-500 hover:text-red-400 text-sm`,children:`Remove`})]}),(0,O.jsx)(`input`,{type:`file`,accept:`image/*`,onChange:e=>d(e.target.files[0]),className:`text-slate-400 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-slate-800 file:text-slate-300`}),l&&(0,O.jsx)(`p`,{className:`text-slate-500 text-sm mt-1`,children:`Uploading…`})]}),(0,O.jsxs)(`label`,{className:`flex items-center gap-2 text-slate-300 text-sm`,children:[(0,O.jsx)(`input`,{type:`checkbox`,checked:!!r.published,onChange:e=>i({...r,published:+!!e.target.checked})}),`Published`]}),a&&(0,O.jsx)(`p`,{className:`text-red-400 text-sm`,children:a}),(0,O.jsxs)(`div`,{className:`flex gap-3 pt-2`,children:[(0,O.jsx)(`button`,{onClick:f,disabled:s||l,className:`bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-md text-sm font-medium`,children:s?`Saving…`:`Save`}),(0,O.jsx)(`button`,{onClick:()=>t(`/admin/news`),className:`text-slate-400 hover:text-slate-200 px-5 py-2.5 text-sm`,children:`Cancel`})]})]})]})}function sr(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)(!0),[i,a]=(0,_.useState)(``);(0,_.useEffect)(()=>{Qn.get(`/api/news/all`).then(t).catch(e=>a(e.message)).finally(()=>r(!1))},[]);let o=async(e,n)=>{if(confirm(`Delete "${n}"? This cannot be undone.`))try{await Qn.del(`/api/news/${e}`),t(t=>t.filter(t=>t.id!==e))}catch(e){alert(e.message)}};return n?(0,O.jsx)(`p`,{className:`text-slate-500`,children:`Loading…`}):i?(0,O.jsx)(`p`,{className:`text-red-400`,children:i}):(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`div`,{className:`flex items-center justify-between mb-6`,children:[(0,O.jsx)(`h1`,{className:`text-xl font-semibold text-slate-100`,children:`News`}),(0,O.jsx)(D,{to:`/admin/news/new`,className:`bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-md`,children:`New post`})]}),e.length===0?(0,O.jsx)(`p`,{className:`text-slate-500 text-sm`,children:`No posts yet.`}):(0,O.jsx)(`div`,{className:`border border-slate-800 rounded-lg divide-y divide-slate-800`,children:e.map(e=>(0,O.jsxs)(`div`,{className:`flex items-center gap-4 px-4 py-3`,children:[(0,O.jsxs)(`div`,{className:`flex-1 min-w-0`,children:[(0,O.jsx)(`div`,{className:`text-slate-100 truncate`,children:e.title}),(0,O.jsx)(`div`,{className:`text-slate-600 text-xs`,children:new Date(e.created_at).toLocaleDateString()})]}),(0,O.jsx)(`span`,{className:`text-xs px-2 py-0.5 rounded ${e.published?`bg-emerald-950 text-emerald-400`:`bg-slate-800 text-slate-500`}`,children:e.published?`Published`:`Draft`}),(0,O.jsx)(D,{to:`/admin/news/${e.id}`,className:`text-slate-400 hover:text-slate-200 text-sm`,children:`Edit`}),(0,O.jsx)(`button`,{onClick:()=>o(e.id,e.title),className:`text-slate-600 hover:text-red-400 text-sm`,children:`Delete`})]},e.id))})]})}function cr(){let{id:e}=kt(),t=Tt(),n=!!e,[r,i]=(0,_.useState)({title:``,description:``,image_path:``,starts_on:``,ends_on:``,active:1}),[a,o]=(0,_.useState)(``),[s,c]=(0,_.useState)(!1),[l,u]=(0,_.useState)(!1);(0,_.useEffect)(()=>{n&&Qn.get(`/api/promotions/${e}`).then(e=>i({...e,starts_on:e.starts_on?e.starts_on.slice(0,10):``,ends_on:e.ends_on?e.ends_on.slice(0,10):``,description:e.description||``,image_path:e.image_path||``})).catch(e=>o(e.message))},[e,n]);let d=async e=>{if(e){u(!0),o(``);try{let t=new FormData;t.append(`image`,e);let{path:n}=await Qn.post(`/api/upload`,t);i(e=>({...e,image_path:n}))}catch(e){o(e.message)}finally{u(!1)}}},f=async()=>{if(o(``),r.starts_on&&r.ends_on&&r.starts_on>r.ends_on)return o(`End date must be after the start date`);c(!0);try{let i={title:r.title,description:r.description,image_path:r.image_path||null,starts_on:r.starts_on||null,ends_on:r.ends_on||null,active:+!!r.active};n?await Qn.put(`/api/promotions/${e}`,i):await Qn.post(`/api/promotions`,i),t(`/admin/promotions`)}catch(e){o(e.message)}finally{c(!1)}},p=`w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600`;return(0,O.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,O.jsx)(`h1`,{className:`text-xl font-semibold text-slate-100 mb-6`,children:n?`Edit promotion`:`New promotion`}),(0,O.jsxs)(`div`,{className:`space-y-4`,children:[(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Title`}),(0,O.jsx)(`input`,{className:p,value:r.title,onChange:e=>i({...r,title:e.target.value})})]}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Description`}),(0,O.jsx)(`textarea`,{rows:6,className:p,value:r.description,onChange:e=>i({...r,description:e.target.value})})]}),(0,O.jsxs)(`div`,{className:`grid grid-cols-2 gap-4`,children:[(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Starts on`}),(0,O.jsx)(`input`,{type:`date`,className:p,value:r.starts_on,onChange:e=>i({...r,starts_on:e.target.value})})]}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Ends on`}),(0,O.jsx)(`input`,{type:`date`,className:p,value:r.ends_on,onChange:e=>i({...r,ends_on:e.target.value})})]})]}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`label`,{className:`block text-slate-400 text-sm mb-1.5`,children:`Image`}),r.image_path&&(0,O.jsxs)(`div`,{className:`mb-2 flex items-center gap-3`,children:[(0,O.jsx)(`img`,{src:r.image_path,alt:``,className:`h-20 w-32 object-cover rounded border border-slate-800`}),(0,O.jsx)(`button`,{onClick:()=>i({...r,image_path:``}),className:`text-slate-500 hover:text-red-400 text-sm`,children:`Remove`})]}),(0,O.jsx)(`input`,{type:`file`,accept:`image/*`,onChange:e=>d(e.target.files[0]),className:`text-slate-400 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-slate-800 file:text-slate-300`}),l&&(0,O.jsx)(`p`,{className:`text-slate-500 text-sm mt-1`,children:`Uploading…`})]}),(0,O.jsxs)(`label`,{className:`flex items-center gap-2 text-slate-300 text-sm`,children:[(0,O.jsx)(`input`,{type:`checkbox`,checked:!!r.active,onChange:e=>i({...r,active:+!!e.target.checked})}),`Active`]}),a&&(0,O.jsx)(`p`,{className:`text-red-400 text-sm`,children:a}),(0,O.jsxs)(`div`,{className:`flex gap-3 pt-2`,children:[(0,O.jsx)(`button`,{onClick:f,disabled:s||l,className:`bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-md text-sm font-medium`,children:s?`Saving…`:`Save`}),(0,O.jsx)(`button`,{onClick:()=>t(`/admin/promotions`),className:`text-slate-400 hover:text-slate-200 px-5 py-2.5 text-sm`,children:`Cancel`})]})]})]})}function lr(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)(!0),[i,a]=(0,_.useState)(``);(0,_.useEffect)(()=>{Qn.get(`/api/promotions/all`).then(t).catch(e=>a(e.message)).finally(()=>r(!1))},[]);let o=async(e,n)=>{if(confirm(`Delete "${n}"? This cannot be undone.`))try{await Qn.del(`/api/promotions/${e}`),t(t=>t.filter(t=>t.id!==e))}catch(e){alert(e.message)}},s=e=>{let t=new Date().toISOString().slice(0,10);return e.active?e.starts_on&&e.starts_on.slice(0,10)>t?{label:`Scheduled`,cls:`bg-amber-950 text-amber-400`}:e.ends_on&&e.ends_on.slice(0,10)<t?{label:`Expired`,cls:`bg-slate-800 text-slate-500`}:{label:`Live`,cls:`bg-emerald-950 text-emerald-400`}:{label:`Inactive`,cls:`bg-slate-800 text-slate-500`}},c=e=>e?new Date(e).toLocaleDateString():`—`;return n?(0,O.jsx)(`p`,{className:`text-slate-500`,children:`Loading…`}):i?(0,O.jsx)(`p`,{className:`text-red-400`,children:i}):(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`div`,{className:`flex items-center justify-between mb-6`,children:[(0,O.jsx)(`h1`,{className:`text-xl font-semibold text-slate-100`,children:`Promotions`}),(0,O.jsx)(D,{to:`/admin/promotions/new`,className:`bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-md`,children:`New promotion`})]}),e.length===0?(0,O.jsx)(`p`,{className:`text-slate-500 text-sm`,children:`No promotions yet.`}):(0,O.jsx)(`div`,{className:`border border-slate-800 rounded-lg divide-y divide-slate-800`,children:e.map(e=>{let t=s(e);return(0,O.jsxs)(`div`,{className:`flex items-center gap-4 px-4 py-3`,children:[(0,O.jsxs)(`div`,{className:`flex-1 min-w-0`,children:[(0,O.jsx)(`div`,{className:`text-slate-100 truncate`,children:e.title}),(0,O.jsxs)(`div`,{className:`text-slate-600 text-xs`,children:[c(e.starts_on),` → `,c(e.ends_on)]})]}),(0,O.jsx)(`span`,{className:`text-xs px-2 py-0.5 rounded ${t.cls}`,children:t.label}),(0,O.jsx)(D,{to:`/admin/promotions/${e.id}`,className:`text-slate-400 hover:text-slate-200 text-sm`,children:`Edit`}),(0,O.jsx)(`button`,{onClick:()=>o(e.id,e.title),className:`text-slate-600 hover:text-red-400 text-sm`,children:`Delete`})]},e.id)})})]})}var ur=[{title:`Learn`,links:[{to:`/free-learning`,label:`Free Learning`},{to:`/our-algo`,label:`Our Algo`},{to:`/news`,label:`News`},{to:`/offers`,label:`Offers`}]},{title:`Company`,links:[{to:`/`,label:`Home`},{to:`/sub-ib`,label:`Sub IB`},{to:`/contact`,label:`Contact`}]},{title:`Legal`,links:[{to:`/risk-disclosure`,label:`Risk Disclosure`},{to:`/terms`,label:`Terms of Service`},{to:`/privacy`,label:`Privacy Policy`},{to:`/refund`,label:`Refund Policy`}]}],dr=[{icon:`M4 4h16v16H4zM4 6l8 6 8-6`,label:`nishkamtraderrohit@gmail.com`,href:`mailto:info@nishkamacademy.com`},{icon:`M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z`,label:`+919660082686`,href:`tel:+910000000000`},{icon:`M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z`,label:`India · United Arab Emirates`,href:null}],fr=[{label:`Instagram`,href:`https://instagram.com/nishkam.fx`,cls:`ig`,d:`M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13.66.66 1.33 1.07 2.12 1.38.77.3 1.64.5 2.92.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.47-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.47-1.38-2.13-.66-.66-1.33-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z`},{label:`YouTube`,href:`https://youtube.com/@nishkamtraderrohitjain?si=QhghxuUpWRUcofux`,cls:`yt`,d:`M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z`},{label:`Telegram`,href:`https://t.me/Nishkamequityfx`,cls:`tg`,d:`M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.66-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.17-.19 3.24-2.98 3.3-3.23.01-.03.02-.15-.05-.21s-.18-.04-.25-.03c-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43 0-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z`},{label:`WhatsApp`,href:`https://whatsapp.com/channel/0029VbCxNPgBPzjeHCY4Ly2M`,cls:`wa`,d:`M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z`}],pr=`https://script.google.com/macros/s/AKfycbwvp6K5Y0vDtnmFxhpbcDeJIIsvULRtXIzPLs4gFHLyBYDhuHJmu2kdAcGLBGURv-Ak/exec`;function mr(){let[e,t]=(0,_.useState)(``),[n,r]=(0,_.useState)(`idle`),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(!1),c=async()=>{let n=e.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n)){a(`Enter a valid email address`);return}a(``),r(`sending`);try{await fetch(pr,{method:`POST`,mode:`no-cors`,body:new URLSearchParams({email:n,source:`footer`})}),r(`done`),t(``)}catch{r(`idle`),a(`Something went wrong. Try again.`)}};return(0,O.jsxs)(`footer`,{className:`ft`,children:[(0,O.jsx)(`style`,{children:hr}),(0,O.jsx)(`span`,{className:`ft-hair`,"aria-hidden":`true`}),(0,O.jsx)(`div`,{className:`ft-nl-zone`,children:(0,O.jsx)(`div`,{className:`ft-wrap`,children:(0,O.jsxs)(`div`,{className:`ft-nl`,children:[(0,O.jsx)(`span`,{className:`ft-nl-glow`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`ft-nl-grid`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`ft-nl-txt`,children:[(0,O.jsx)(`span`,{className:`ft-chip`,children:`Market notes`}),(0,O.jsx)(`h3`,{children:`Weekly market notes, straight to your inbox`}),(0,O.jsx)(`p`,{children:`One email a week. Charts, levels and what we're watching — educational only.`})]}),(0,O.jsx)(`div`,{className:`ft-nl-form`,children:n===`done`?(0,O.jsxs)(`p`,{className:`ft-ok`,children:[(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`19`,height:`19`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:`M20 6L9 17l-5-5`})}),`You're on the list.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`div`,{className:`ft-field`,children:[(0,O.jsx)(`input`,{type:`email`,value:e,placeholder:`name@email.com`,"aria-label":`Email address`,onChange:e=>{t(e.target.value),a(``)},onKeyDown:e=>e.key===`Enter`&&c()}),(0,O.jsxs)(`button`,{onClick:c,disabled:n===`sending`,children:[n===`sending`?`Sending`:`Subscribe`,(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`15`,height:`15`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,children:(0,O.jsx)(`path`,{d:`M5 12h13M12 5l7 7-7 7`})})]})]}),i&&(0,O.jsx)(`p`,{className:`ft-err`,children:i}),(0,O.jsx)(`p`,{className:`ft-fine`,children:`No spam. Unsubscribe in one click.`})]})})]})})}),(0,O.jsx)(`div`,{className:`ft-wrap`,children:(0,O.jsxs)(`div`,{className:`ft-grid`,children:[(0,O.jsxs)(`div`,{className:`ft-brand`,children:[(0,O.jsx)(D,{to:`/`,className:`ft-logo`,"aria-label":`Nishkam Trading Academy`,children:(0,O.jsx)(`img`,{src:`/logo12.png`,alt:`Nishkam Trading Academy`})}),(0,O.jsx)(`p`,{className:`ft-blurb`,children:`A financial-market education platform founded by Rohit Jain. We provide practical learning in Indian stock markets, forex, technical analysis, risk management and trading psychology — to promote knowledge, discipline, transparency and responsible market participation.`}),(0,O.jsx)(`span`,{className:`ft-follow`,children:`Follow us`}),(0,O.jsx)(`div`,{className:`ft-soc`,children:fr.map(e=>(0,O.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noopener noreferrer`,"aria-label":e.label,className:`ft-soc-i `+e.cls,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`19`,height:`19`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e.d})})},e.label))})]}),ur.map(e=>(0,O.jsxs)(`nav`,{className:`ft-col`,children:[(0,O.jsx)(`h4`,{children:e.title}),(0,O.jsx)(`ul`,{children:e.links.map(e=>(0,O.jsx)(`li`,{children:(0,O.jsxs)(D,{to:e.to,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),e.label]})},e.to))})]},e.title)),(0,O.jsxs)(`div`,{className:`ft-col ft-contact`,children:[(0,O.jsx)(`h4`,{children:`Get in touch`}),(0,O.jsx)(`ul`,{children:dr.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(`span`,{className:`ft-ci`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`15`,height:`15`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:e.icon})})}),e.href?(0,O.jsx)(`a`,{href:e.href,children:e.label}):(0,O.jsx)(`span`,{children:e.label})]},e.label))})]})]})}),(0,O.jsx)(`div`,{className:`ft-wrap`,children:(0,O.jsxs)(`div`,{className:`ft-legal`,children:[(0,O.jsxs)(`div`,{className:`ft-legal-h`,children:[(0,O.jsx)(`span`,{className:`ft-risk-i`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:`M12 9v4M12 17h.01M10.3 3.9L1.8 18.4A2 2 0 0 0 3.5 21.4h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`})})}),(0,O.jsx)(`strong`,{children:`Website disclaimer & risk warning`})]}),(0,O.jsx)(`p`,{className:`ft-legal-lead`,children:`Nishkam Trading Academy is an educational platform. All courses, classes, research, market commentary, tools, strategies, examples and other content are provided solely for educational and informational purposes. Nothing available on this website should be considered investment advice, financial advice, portfolio-management advice, a recommendation, or a guarantee of returns.`}),(0,O.jsx)(`div`,{className:`ft-legal-more`+(o?` on`:``),children:(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`p`,{children:`Trading and investing in stocks, forex, commodities, cryptocurrencies, futures, options, CFDs and other financial instruments involve substantial risk. Market participants may lose part or all of their invested capital. Past performance does not guarantee future results.`}),(0,O.jsx)(`p`,{children:`Users should conduct independent research, evaluate their financial circumstances, understand the risks involved, and consult an appropriately qualified financial professional where required. Nishkam Trading Academy, its founder, mentors, employees, associates and partners shall not be responsible for any trading loss arising from decisions made using the educational information provided.`}),(0,O.jsx)(`p`,{children:`Broker-related services, partnership benefits, commissions, offers and account eligibility are subject to the respective broker's official terms, jurisdictional restrictions, regulatory requirements and approval processes.`}),(0,O.jsxs)(`div`,{className:`ft-warn`,children:[(0,O.jsx)(`strong`,{children:`Risk warning`}),(0,O.jsx)(`p`,{children:`Trading leveraged financial products carries a high level of risk and may not be suitable for every individual. Never trade using borrowed money or funds that you cannot afford to lose.`})]})]})}),(0,O.jsxs)(`button`,{type:`button`,className:`ft-legal-btn`,"aria-expanded":o,onClick:()=>s(e=>!e),children:[o?`Show less`:`Read the full disclaimer`,(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:`M6 9l6 6 6-6`})})]})]})}),(0,O.jsx)(`div`,{className:`ft-bot`,children:(0,O.jsxs)(`div`,{className:`ft-wrap ft-bot-in`,children:[(0,O.jsxs)(`p`,{children:[`© `,new Date().getFullYear(),` Nishkam Trading Academy. All rights reserved.`]}),(0,O.jsxs)(`div`,{className:`ft-mini`,children:[(0,O.jsx)(D,{to:`/terms`,children:`Terms`}),(0,O.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,O.jsx)(D,{to:`/privacy`,children:`Privacy`}),(0,O.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,O.jsx)(D,{to:`/refund`,children:`Refunds`})]}),(0,O.jsxs)(`span`,{className:`ft-tagline`,children:[`Learn `,(0,O.jsx)(`i`,{children:`·`}),` Trade `,(0,O.jsx)(`i`,{children:`·`}),` Grow`]})]})})]})}var hr=`
.ft{
  --gold:#C9992A;--gold-lit:#F2D384;--gold-deep:#8A6614;
  --bg:#08080B;--bg-2:#0E0E14;--card:#13131B;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --ld:rgba(255,255,255,.075);--lg:rgba(201,153,42,.26);
  --fh:'Sora',system-ui,sans-serif;
  --fb:'Manrope',system-ui,sans-serif;
  --ez:cubic-bezier(.2,.8,.2,1);
  position:relative;background:var(--bg);color:var(--paper);font-family:var(--fb);
}
.ft-wrap{max-width:1280px;margin:0 auto;padding:0 clamp(24px,5vw,60px);}
.ft-hair{position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,rgba(201,153,42,.55) 22%,rgba(242,211,132,.9) 50%,rgba(201,153,42,.55) 78%,transparent);}

/* ── NEWSLETTER ── */
.ft-nl-zone{position:relative;padding:clamp(56px,6vw,80px) 0 0;
  background:linear-gradient(180deg,var(--bg-2),var(--bg));}
.ft-nl{position:relative;overflow:hidden;border-radius:24px;
  padding:clamp(38px,4.5vw,58px) clamp(30px,4vw,58px);
  background:linear-gradient(135deg,#16161F,#0F0F15);
  border:1px solid var(--lg);
  box-shadow:0 30px 70px -30px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);
  display:grid;grid-template-columns:1.15fr .85fr;
  gap:clamp(30px,4vw,60px);align-items:center;}
.ft-nl-glow{position:absolute;top:-60%;right:-14%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(201,153,42,.22),transparent 66%);filter:blur(60px);}
.ft-nl-grid{position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:linear-gradient(var(--ld) 1px,transparent 1px),
    linear-gradient(90deg,var(--ld) 1px,transparent 1px);
  background-size:42px 42px;
  -webkit-mask-image:radial-gradient(600px 260px at 85% 0%,#000,transparent 75%);
          mask-image:radial-gradient(600px 260px at 85% 0%,#000,transparent 75%);}
.ft-nl-txt{position:relative;z-index:2;}
.ft-chip{display:inline-flex;align-items:center;gap:7px;padding:6px 15px;border-radius:100px;
  background:rgba(201,153,42,.13);border:1px solid var(--lg);
  font-size:11px;font-weight:700;letter-spacing:.01em;
  color:var(--gold-lit);margin-bottom:18px;}
.ft-chip::before{content:'';width:6px;height:6px;border-radius:50%;
  background:var(--gold-lit);box-shadow:0 0 8px 1px var(--gold-lit);}
.ft-nl h3{font-family:var(--fh);font-size:clamp(1.35rem,2.4vw,1.85rem);font-weight:700;
  letter-spacing:-.03em;line-height:1.24;margin:0 0 12px;color:#FFF;}
.ft-nl p{font-size:14.5px;line-height:1.72;color:var(--mute);margin:0;max-width:36ch;}

.ft-nl-form{position:relative;z-index:2;}
.ft-field{display:flex;gap:9px;padding:7px;border-radius:100px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);
  transition:border-color .28s,box-shadow .28s;}
.ft-field:focus-within{border-color:var(--gold);box-shadow:0 0 0 4px rgba(201,153,42,.11);}
.ft-field input{flex:1;min-width:0;height:48px;padding:0 20px;border:none;
  background:transparent;color:var(--paper);font-family:var(--fb);font-size:14.5px;outline:none;}
.ft-field input::placeholder{color:#56534E;}
.ft-field button{display:inline-flex;align-items:center;gap:8px;flex-shrink:0;
  height:48px;padding:0 26px;border-radius:100px;border:none;cursor:pointer;
  background:linear-gradient(135deg,#F2D384,#C9992A 52%,#A87C1C);color:#150E02;
  font-family:var(--fb);font-size:13.5px;font-weight:700;
  transition:transform .26s,box-shadow .26s,opacity .2s;
  box-shadow:0 8px 22px -8px rgba(201,153,42,.75);}
.ft-field button:hover:not(:disabled){transform:translateY(-1px);
  box-shadow:0 14px 30px -10px rgba(201,153,42,.95);}
.ft-field button:disabled{opacity:.6;cursor:default;}
.ft-field button svg{transition:transform .26s;}
.ft-field button:hover:not(:disabled) svg{transform:translateX(3px);}
.ft-err{margin:12px 0 0 20px;font-size:13px;color:#E06B6B;}
.ft-fine{margin:13px 0 0 20px !important;font-size:11.5px;color:var(--dim) !important;}
.ft-ok{display:flex;align-items:center;gap:11px;margin:0;
  font-size:15px;font-weight:600;color:#4CC98A !important;}

/* ── GRID ── */
.ft-grid{display:grid;
  grid-template-columns:minmax(260px,1.6fr) repeat(4,minmax(130px,1fr));
  gap:clamp(34px,3.5vw,54px);
  padding:clamp(58px,6vw,86px) 0 clamp(46px,5vw,64px);}

.ft-logo{display:inline-block;margin-bottom:22px;}
.ft-logo img{height:92px;width:auto;display:block;
  filter:drop-shadow(0 0 20px rgba(201,153,42,.22));transition:filter .3s;}
.ft-logo:hover img{filter:drop-shadow(0 0 28px rgba(201,153,42,.45));}
.ft-blurb{font-size:13.5px;line-height:1.82;color:var(--mute);margin:0 0 26px;max-width:320px;}
.ft-follow{display:block;margin-bottom:14px;font-size:10.5px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--dim);}

/* ── SOCIAL: real brand marks, brand colour in the glyph ── */
.ft-soc{display:flex;gap:11px;}
.ft-soc-i{position:relative;display:grid;place-items:center;
  width:46px;height:46px;border-radius:15px;
  background:linear-gradient(180deg,#17171F,#101016);
  border:1px solid var(--ld);
  box-shadow:0 12px 22px -12px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.04);
  transition:transform .32s var(--ez),box-shadow .32s,border-color .32s,background .32s;}
.ft-soc-i svg{transition:transform .32s var(--ez);}
.ft-soc-i:hover{transform:translateY(-4px);}
.ft-soc-i:hover svg{transform:scale(1.1);}

.ft-soc-i.ig{color:#E1306C;}
.ft-soc-i.ig:hover{border-color:rgba(214,36,159,.5);background:rgba(214,36,159,.09);
  box-shadow:0 14px 26px -12px rgba(214,36,159,.6);}
.ft-soc-i.yt{color:#FF3D3D;}
.ft-soc-i.yt:hover{border-color:rgba(255,61,61,.5);background:rgba(255,61,61,.09);
  box-shadow:0 14px 26px -12px rgba(255,61,61,.6);}
.ft-soc-i.tg{color:#26A5E4;}
.ft-soc-i.tg:hover{border-color:rgba(38,165,228,.5);background:rgba(38,165,228,.09);
  box-shadow:0 14px 26px -12px rgba(38,165,228,.6);}
.ft-soc-i.wa{color:#25D366;}
.ft-soc-i.wa:hover{border-color:rgba(37,211,102,.5);background:rgba(37,211,102,.09);
  box-shadow:0 14px 26px -12px rgba(37,211,102,.6);}

.ft-col h4{position:relative;font-family:var(--fh);font-size:12px;font-weight:700;
  letter-spacing:.02em;color:var(--gold-lit);margin:0 0 24px;
  padding-bottom:14px;border-bottom:1px solid var(--ld);}
.ft-col h4::after{content:'';position:absolute;left:0;bottom:-1px;
  width:26px;height:1px;background:var(--gold);}
.ft-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;}
.ft-col a{display:inline-flex;align-items:center;gap:0;
  font-size:14.5px;font-weight:500;color:var(--mute);text-decoration:none;
  transition:color .25s,gap .25s;}
.ft-col a i{width:0;height:1px;background:var(--gold);
  transition:width .28s var(--ez);flex-shrink:0;}
.ft-col a:hover{color:var(--gold-lit);gap:8px;}
.ft-col a:hover i{width:12px;}

.ft-contact li{display:flex;align-items:center;gap:11px;font-size:14px;color:var(--mute);}
.ft-ci{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;flex-shrink:0;
  background:rgba(201,153,42,.1);border:1px solid rgba(201,153,42,.16);
  color:var(--gold);transition:background .28s,color .28s;}
.ft-contact li:hover .ft-ci{background:var(--gold);color:#150E02;}
.ft-contact a{font-size:14px;color:var(--mute);text-decoration:none;transition:color .25s;}
.ft-contact a:hover{color:var(--gold-lit);}

/* ── DISCLAIMER ── */
.ft-legal{position:relative;overflow:hidden;padding:26px 30px;border-radius:16px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  margin-bottom:clamp(40px,4vw,56px);}
.ft-legal::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--gold-lit),transparent);}
.ft-legal-h{display:flex;align-items:center;gap:11px;margin-bottom:14px;}
.ft-risk-i{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;
  background:rgba(201,153,42,.13);color:var(--gold-lit);flex-shrink:0;}
.ft-legal strong{font-family:var(--fh);font-size:12px;font-weight:700;
  letter-spacing:.02em;color:var(--gold-lit);}
.ft-legal p{font-size:12.5px;line-height:1.92;color:var(--dim);
  margin:0 0 14px;max-width:1000px;}
.ft-legal p:last-child{margin-bottom:0;}

.ft-legal-more{display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .45s var(--ez);}
.ft-legal-more.on{grid-template-rows:1fr;}
.ft-legal-more>div{overflow:hidden;}

.ft-warn{margin-top:18px;padding:16px 18px;border-radius:12px;
  background:rgba(201,153,42,.06);border:1px solid var(--lg);}
.ft-warn strong{display:block;margin-bottom:8px;font-size:11px;
  letter-spacing:.14em;text-transform:uppercase;}
.ft-warn p{margin:0;color:rgba(238,235,228,.55);}

.ft-legal-btn{display:inline-flex;align-items:center;gap:8px;margin-top:16px;
  padding:9px 18px;border-radius:100px;cursor:pointer;
  background:rgba(201,153,42,.09);border:1px solid rgba(201,153,42,.24);
  font-family:var(--fb);font-size:11.5px;font-weight:700;letter-spacing:.03em;
  color:var(--gold-lit);
  transition:background .26s,border-color .26s,color .26s;}
.ft-legal-btn:hover{background:rgba(201,153,42,.16);border-color:var(--gold);}
.ft-legal-btn svg{transition:transform .38s var(--ez);}
.ft-legal-btn[aria-expanded="true"] svg{transform:rotate(180deg);}

/* ── BOTTOM ── */
.ft-bot{border-top:1px solid var(--ld);background:#050507;}
.ft-bot-in{display:flex;align-items:center;justify-content:space-between;
  gap:18px;flex-wrap:wrap;padding-top:24px;padding-bottom:24px;}
.ft-bot p{font-size:13px;color:var(--dim);margin:0;}
.ft-mini{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--dim);}
.ft-mini a{color:var(--dim);text-decoration:none;transition:color .25s;}
.ft-mini a:hover{color:var(--gold-lit);}
.ft-mini span{opacity:.4;}
.ft-tagline{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--gold-deep);}
.ft-tagline i{font-style:normal;opacity:.5;}

@media (max-width:1180px){
  .ft-grid{grid-template-columns:minmax(240px,1.4fr) repeat(2,1fr);gap:44px 40px;}
  .ft-contact{grid-column:2 / -1;}
}
@media (max-width:900px){
  .ft-nl{grid-template-columns:1fr;gap:28px;}
  .ft-grid{grid-template-columns:1fr 1fr;gap:44px 32px;}
  .ft-brand{grid-column:1 / -1;}
  .ft-blurb{max-width:520px;}
  .ft-contact{grid-column:auto;}
}
@media (max-width:560px){
  .ft-grid{grid-template-columns:1fr;gap:38px;padding-top:52px;}
  .ft-field{flex-direction:column;border-radius:20px;padding:9px;}
  .ft-field input{height:46px;}
  .ft-field button{width:100%;justify-content:center;}
  .ft-err,.ft-fine{margin-left:4px;}
  .ft-logo img{height:72px;}
  .ft-legal{padding:22px 20px;}
  .ft-legal-btn{width:100%;justify-content:center;}
  .ft-bot-in{flex-direction:column;justify-content:center;text-align:center;gap:14px;}
}
@media (prefers-reduced-motion:reduce){
  .ft *{transition-duration:.01ms !important;}
}
`,gr=`/logo-mark.png`,_r=`/logo-name.png`,vr=`/logo12.png`,yr=`https://api.whatsapp.com/send?phone=+919660082686&text=Hi%2C%20I'd%20like%20to%20know%20more%20about%20Nishkam%20Trading%20Academy.`,br=[{to:`/`,label:`Home`},{to:`/free-learning`,label:`Free Learning`},{to:`/our-algo`,label:`Our Algo`},{to:`/sub-ib`,label:`Sub IB`},{to:`/news`,label:`News`},{to:`/contact`,label:`Contact`}],xr=[{label:`Instagram`,kind:`instagram`,url:`https://www.instagram.com/nishkam.fx?stkn=cWI0NnVjZmpzZmp2&utm_source=qr`,d:`M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13.66.66 1.33 1.07 2.12 1.38.77.3 1.64.5 2.92.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.47-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.47-1.38-2.13-.66-.66-1.33-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z`},{label:`Telegram`,kind:`telegram`,url:`https://t.me/Nishkamequityfx`,d:`M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.66-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.17-.19 3.24-2.98 3.3-3.23.01-.03.02-.15-.05-.21s-.18-.04-.25-.03c-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43 0-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z`},{label:`Facebook`,kind:`facebook`,url:`https://www.facebook.com/share/1DafgjS3kt/?mibextid=wwXIfr`,d:`M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z`}],Sr=[{label:`XAU/USD`,fx:`xau`,invert:!0,url:`https://www.tradingview.com/symbols/XAUUSD/`},{label:`EUR/USD`,fx:`eur`,invert:!0,url:`https://www.tradingview.com/symbols/EURUSD/`},{label:`GBP/USD`,fx:`gbp`,invert:!0,url:`https://www.tradingview.com/symbols/GBPUSD/`},{label:`USD/JPY`,fx:`jpy`,invert:!1,url:`https://www.tradingview.com/symbols/USDJPY/`},{label:`BTC/USD`,binance:`BTCUSDT`,url:`https://www.tradingview.com/symbols/BTCUSD/`},{label:`ETH/USD`,binance:`ETHUSDT`,url:`https://www.tradingview.com/symbols/ETHUSD/`},{label:`USD/INR`,fx:`inr`,invert:!1,url:`https://www.tradingview.com/symbols/USDINR/`}],Cr=`M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z`,wr=`M5 12h14M13 6l6 6-6 6`,Tr=`M6 9l6 6 6-6`,Er=e=>e==null||isNaN(e)?`—`:e>=1e3?e.toLocaleString(`en-US`,{maximumFractionDigits:2}):e>=10?e.toFixed(2):e.toFixed(4);function Dr({size:e}){let t=e===`lg`;return(0,O.jsx)(`div`,{className:`nb-socials`,children:xr.map(e=>(0,O.jsx)(`a`,{className:(t?`nb-social lg `:`nb-social `)+e.kind,href:e.url,target:`_blank`,rel:`noopener noreferrer`,"aria-label":e.label,title:e.label,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t?19:16,height:t?19:16,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e.d})})},e.label))})}function Or({lg:e}){return(0,O.jsxs)(`a`,{className:e?`nb-wa lg`:`nb-wa`,href:yr,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Chat on WhatsApp`,children:[(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:e?18:17,height:e?18:17,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Cr})}),(0,O.jsx)(`span`,{children:e?`WhatsApp us`:`WhatsApp`})]})}function kr(){let[e,t]=(0,_.useState)({}),[n,r]=(0,_.useState)(!1),i=(0,_.useRef)({});(0,_.useEffect)(()=>{let e=!0,n=(n,r,a)=>{e&&(i.current[n]=r,t(e=>({...e,[n]:{price:r,chg:a}})))},r=async()=>{let e=Sr.filter(e=>e.binance);if(e.length)try{let t=JSON.stringify(e.map(e=>e.binance));(await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(t)}`).then(e=>e.json())).forEach(t=>{let r=e.find(e=>e.binance===t.symbol);r&&n(r.label,+t.lastPrice,+t.priceChangePercent)})}catch{}let t=Sr.filter(e=>e.fx);if(t.length)try{let e=(await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json`).then(e=>e.json())).usd||{};t.forEach(t=>{let r=e[t.fx];if(r==null)return;let a=t.invert?1/r:r,o=i.current[t.label];n(t.label,a,o?(a-o)/o*100:0)})}catch{}};r();let a=setInterval(()=>{document.hidden||r()},12e3);return()=>{e=!1,clearInterval(a)}},[]);let a=t=>Sr.map(n=>{let r=e[n.label],i=r&&r.chg>1e-4,a=r&&r.chg<-1e-4;return(0,O.jsxs)(`a`,{className:`tk`,href:n.url,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`${n.label} on TradingView`,children:[(0,O.jsx)(`span`,{className:`tk-pair`,children:n.label}),(0,O.jsx)(`span`,{className:`tk-px`,children:r?Er(r.price):`…`}),(0,O.jsx)(`span`,{className:`tk-ch `+(i?`up`:a?`dn`:`flat`),children:r?`${i?`▲`:a?`▼`:`•`} ${Math.abs(r.chg).toFixed(2)}%`:`•`})]},`${t}-${n.label}`)});return(0,O.jsxs)(`div`,{className:`tkbar`,"aria-label":`Live market prices`,onMouseEnter:()=>r(!0),onMouseLeave:()=>r(!1),children:[(0,O.jsxs)(`span`,{className:`tk-live`,children:[(0,O.jsx)(`i`,{}),`Live markets`]}),(0,O.jsx)(`div`,{className:`tk-win`,children:(0,O.jsxs)(`div`,{className:`tk-track`+(n?` paused`:``),children:[a(`a`),a(`b`)]})})]})}function Ar(){let[e,t]=(0,_.useState)(!1),[n,r]=(0,_.useState)(!1),{pathname:i}=St();return(0,_.useEffect)(()=>{let e=!1,n=!1,r=()=>{let r=window.scrollY;!n&&r>24?(n=!0,t(!0)):n&&r<6&&(n=!1,t(!1)),e=!1},i=()=>{e||=(window.requestAnimationFrame(r),!0)};return i(),window.addEventListener(`scroll`,i,{passive:!0}),()=>window.removeEventListener(`scroll`,i)},[]),(0,_.useEffect)(()=>r(!1),[i]),(0,_.useEffect)(()=>(document.body.style.overflow=n?`hidden`:``,()=>{document.body.style.overflow=``}),[n]),(0,_.useEffect)(()=>{let e=e=>e.key===`Escape`&&r(!1);return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]),(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`style`,{children:jr}),(0,O.jsxs)(`header`,{className:`nb`+(e?` sm`:``),children:[(0,O.jsx)(kr,{}),(0,O.jsx)(`div`,{className:`nb-row`,children:(0,O.jsxs)(`div`,{className:`nb-in`,children:[(0,O.jsx)(D,{to:`/`,className:`nb-logo`,"aria-label":`Nishkam Trading Academy`,children:(0,O.jsxs)(`span`,{className:`nb-logo-scale`,children:[(0,O.jsx)(`img`,{className:`nb-mark`,src:gr,alt:``}),(0,O.jsx)(`img`,{className:`nb-name`,src:_r,alt:`Nishkam Trading Academy`})]})}),(0,O.jsx)(`nav`,{className:`nb-nav`,children:br.map(e=>e.kids?(0,O.jsxs)(`div`,{className:`nb-drop`,children:[(0,O.jsxs)(Vn,{to:e.to,className:({isActive:e})=>`nb-drop-t`+(e?` active`:``),children:[e.label,(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`13`,height:`13`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Tr})})]}),(0,O.jsxs)(`div`,{className:`nb-pop`,children:[(0,O.jsx)(`span`,{className:`nb-pop-arrow`,"aria-hidden":`true`}),e.kids.map(e=>(0,O.jsxs)(Vn,{to:e.to,className:({isActive:e})=>`nb-pop-i`+(e?` active`:``),children:[(0,O.jsx)(`b`,{children:e.label}),(0,O.jsx)(`small`,{children:e.d})]},e.to))]})]},e.to):(0,O.jsx)(Vn,{to:e.to,end:e.to===`/`,className:({isActive:e})=>e?`active`:``,children:e.label},e.to))}),(0,O.jsxs)(`div`,{className:`nb-right`,children:[(0,O.jsx)(Dr,{}),(0,O.jsx)(`span`,{className:`nb-div`,"aria-hidden":`true`}),(0,O.jsx)(Or,{}),(0,O.jsx)(D,{to:`/offers`,className:`nb-btn`,children:`Offers`}),(0,O.jsxs)(`button`,{className:`nb-burger`+(n?` open`:``),onClick:()=>r(!n),"aria-label":`Toggle menu`,"aria-expanded":n,children:[(0,O.jsx)(`span`,{}),(0,O.jsx)(`span`,{})]})]})]})})]}),(0,O.jsxs)(`div`,{className:`nb-menu`+(n?` on`:``),"aria-hidden":!n,children:[(0,O.jsx)(D,{to:`/`,className:`nb-menu-logo`,onClick:()=>r(!1),"aria-label":`Nishkam Trading Academy`,children:(0,O.jsx)(`img`,{src:vr,alt:`Nishkam Trading Academy`})}),(0,O.jsx)(`button`,{className:`nb-menu-x`,onClick:()=>r(!1),"aria-label":`Close menu`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`22`,height:`22`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,children:(0,O.jsx)(`path`,{d:`M18 6L6 18M6 6l12 12`})})}),(0,O.jsx)(`nav`,{className:`nb-menu-nav`,children:br.map((e,t)=>(0,O.jsxs)(`div`,{className:`nb-mi`,children:[(0,O.jsxs)(Vn,{to:e.to,end:e.to===`/`,style:{transitionDelay:n?`${140+t*60}ms`:`0ms`},children:[(0,O.jsxs)(`span`,{className:`mi-group`,children:[(0,O.jsx)(`span`,{className:`mi`,children:String(t+1).padStart(2,`0`)}),(0,O.jsx)(`span`,{className:`ml`,children:e.label})]}),(0,O.jsx)(`svg`,{className:`nav-arrow`,viewBox:`0 0 24 24`,width:`20`,height:`20`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:wr})})]}),e.kids&&(0,O.jsx)(`div`,{className:`nb-msub`,style:{transitionDelay:n?`${200+t*60}ms`:`0ms`},children:e.kids.map(e=>(0,O.jsxs)(Vn,{to:e.to,className:({isActive:e})=>`nb-msub-i`+(e?` active`:``),children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),e.label]},e.to))})]},e.to))}),(0,O.jsxs)(`div`,{className:`nb-menu-foot`,children:[(0,O.jsxs)(`div`,{className:`nb-menu-cta`,children:[(0,O.jsx)(D,{to:`/offers`,className:`nb-btn lg`,children:`View offers`}),(0,O.jsx)(Or,{lg:!0})]}),(0,O.jsxs)(`div`,{className:`nb-menu-socials`,children:[(0,O.jsx)(`span`,{children:`Follow us`}),(0,O.jsx)(Dr,{size:`lg`})]}),(0,O.jsx)(`p`,{children:`Learn · Trade · Grow`})]})]})]})}var jr=`
.nb{
  --g1:#F7E3A1;--g2:#E3B84B;--g3:#D4A02A;--g4:#A9761A;
  --void:#07070A;--paper:#F5F3ED;--mute:#8B8781;
  --wa:#25D366;--wa-2:#1DA851;
  --ld:rgba(255,255,255,.07);--lg:rgba(212,160,42,.24);
  --up:#3FBE83;--dn:#D96060;
  --ez:cubic-bezier(.22,.7,.3,1);
  --fh:'Montserrat',system-ui,sans-serif;
  position:sticky;top:0;z-index:999;font-family:var(--fh);
  overflow-anchor:none; /* stop the browser nudging scrollY to compensate
                            for the header's own height animation — this
                            is the root cause of the slow-scroll jitter */
}

/* ══ TICKER ══ */
.tkbar{display:flex;align-items:center;height:34px;overflow:hidden;
  background:#050507;border-bottom:1px solid var(--ld);}
.tk-live{display:inline-flex;align-items:center;gap:7px;flex-shrink:0;height:100%;
  padding:0 16px;background:rgba(212,160,42,.08);border-right:1px solid var(--lg);
  font-size:9.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--g2);}
.tk-live i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(63,190,131,.75);animation:blip 2.2s ease-out infinite;}
@keyframes blip{70%{box-shadow:0 0 0 6px rgba(63,190,131,0)}100%{box-shadow:0 0 0 0 rgba(63,190,131,0)}}
.tk-win{position:relative;flex:1;overflow:hidden;height:100%;}
.tk-win::after{content:'';position:absolute;top:0;bottom:0;right:0;width:70px;z-index:2;
  pointer-events:none;background:linear-gradient(-90deg,#050507,transparent);}
.tk-track{display:flex;align-items:center;gap:22px;width:max-content;height:100%;
  padding-left:20px;animation:roll 58s linear infinite;will-change:transform;}
.tk-track.paused{animation-play-state:paused;}
@keyframes roll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.tk{display:inline-flex;align-items:center;gap:7px;white-space:nowrap;font-size:11px;
  text-decoration:none;padding:4px 9px;border-radius:6px;
  transition:background .22s,transform .22s;}
.tk:hover{background:rgba(212,160,42,.12);transform:translateY(-1px);}
.tk-pair{font-weight:700;color:#FFF;letter-spacing:.03em;}
.tk-px{color:var(--g2);font-weight:600;font-variant-numeric:tabular-nums;}
.tk-ch{font-weight:700;font-size:10.5px;font-variant-numeric:tabular-nums;}
.tk-ch.up{color:var(--up)}.tk-ch.dn{color:var(--dn)}.tk-ch.flat{color:var(--mute)}

/* ══ NAV ROW ══ */
/* NOTE: the frosted-glass background lives on ::before, always blurred,
   and only its OPACITY animates. backdrop-filter itself is never
   transitioned — interpolating blur radius is what caused the scroll jank. */
.nb-row{
  position:relative;
  background:transparent;
  border-bottom:1px solid transparent;
  transition:border-color .4s var(--ez);
  isolation:isolate;
}
.nb-row::before{
  content:'';
  position:absolute;
  inset:0;
  background:rgba(7,7,10,.94);
  backdrop-filter:blur(20px) saturate(1.3);
  -webkit-backdrop-filter:blur(20px) saturate(1.3);
  opacity:0;
  transition:opacity .4s var(--ez);
  z-index:-1;
  pointer-events:none;
  will-change:opacity;
}
.nb.sm .nb-row{ border-bottom-color:var(--ld); }
.nb.sm .nb-row::before{ opacity:1; }
.nb.sm .nb-row::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:1px;z-index:1;
  background:linear-gradient(90deg,transparent,rgba(212,160,42,.45) 35%,rgba(247,227,161,.65) 50%,rgba(212,160,42,.45) 65%,transparent);}

.nb-in{position:relative;z-index:1;max-width:1440px;margin:0 auto;padding:0 clamp(18px,3vw,44px);
  height:104px;display:flex;align-items:center;gap:clamp(14px,2vw,34px);
  transition:height .4s var(--ez);}
.nb.sm .nb-in{height:84px;}

/* ── split logo — scaled via transform, not animated heights ── */
.nb-logo{flex-shrink:0;display:inline-flex;align-items:center;
  text-decoration:none;transition:opacity .25s;}
.nb-logo:hover{opacity:.9;}
.nb-logo-scale{display:inline-flex;align-items:center;gap:14px;
  transform-origin:left center;
  transition:transform .4s var(--ez);
  will-change:transform;}
.nb.sm .nb-logo-scale{transform:scale(.8);}
.nb-mark{height:78px;width:auto;display:block;
  filter:drop-shadow(0 0 14px rgba(212,160,42,.24));}
.nb-name{height:42px;width:auto;display:block;}
.nb-logo:hover .nb-mark{filter:drop-shadow(0 0 22px rgba(212,160,42,.5));}

/* ── links ── */
.nb-nav{display:flex;align-items:center;gap:clamp(6px,1vw,18px);flex:1;justify-content:center;}
.nb-nav>a{position:relative;padding:9px 12px;border-radius:8px;
  font-size:14px;font-weight:600;letter-spacing:.005em;
  color:rgba(255,255,255,.82);text-decoration:none;white-space:nowrap;
  transition:color .26s,background .26s;}
.nb-nav>a::after{content:'';position:absolute;left:12px;right:12px;bottom:3px;height:2px;
  border-radius:2px;background:linear-gradient(90deg,var(--g4),var(--g1),var(--g3));
  transform:scaleX(0);transform-origin:right;transition:transform .34s var(--ez);}
.nb-nav>a:hover{color:#FFF;background:rgba(255,255,255,.045);}
.nb-nav>a:hover::after{transform:scaleX(1);transform-origin:left;}
.nb-nav>a.active{color:var(--g1);}
.nb-nav>a.active::after{transform:scaleX(1);}

/* ── dropdown ── */
.nb-drop{position:relative;}
.nb-drop-t{position:relative;display:inline-flex;align-items:center;gap:6px;
  padding:9px 12px;border-radius:8px;
  font-size:14px;font-weight:600;letter-spacing:.005em;
  color:rgba(255,255,255,.82);text-decoration:none;white-space:nowrap;
  transition:color .26s,background .26s;}
.nb-drop-t svg{transition:transform .3s var(--ez);opacity:.6;}
.nb-drop-t::after{content:'';position:absolute;left:12px;right:12px;bottom:3px;height:2px;
  border-radius:2px;background:linear-gradient(90deg,var(--g4),var(--g1),var(--g3));
  transform:scaleX(0);transform-origin:right;transition:transform .34s var(--ez);}
.nb-drop:hover .nb-drop-t{color:#FFF;background:rgba(255,255,255,.045);}
.nb-drop:hover .nb-drop-t::after{transform:scaleX(1);transform-origin:left;}
.nb-drop:hover .nb-drop-t svg{transform:rotate(180deg);opacity:1;}
.nb-drop-t.active{color:var(--g1);}
.nb-drop-t.active::after{transform:scaleX(1);}

.nb-pop{position:absolute;top:100%;left:50%;z-index:60;
  min-width:262px;padding:8px;margin-top:10px;
  border-radius:16px;
  background:linear-gradient(158deg,#16151C,#0D0C11);
  border:1px solid var(--lg);
  box-shadow:0 30px 60px -28px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);
  opacity:0;visibility:hidden;
  transform:translate(-50%,-8px);
  transition:opacity .28s var(--ez),transform .28s var(--ez),visibility .28s;}
.nb-drop:hover .nb-pop,.nb-drop:focus-within .nb-pop{
  opacity:1;visibility:visible;transform:translate(-50%,0);}
.nb-pop::before{content:'';position:absolute;left:0;right:0;top:-14px;height:14px;}
.nb-pop-arrow{position:absolute;top:-5px;left:50%;width:9px;height:9px;
  transform:translateX(-50%) rotate(45deg);
  background:#16151C;border-left:1px solid var(--lg);border-top:1px solid var(--lg);}

.nb-pop-i{display:flex;flex-direction:column;gap:3px;
  padding:11px 14px;border-radius:11px;text-decoration:none;
  transition:background .24s,transform .24s;}
.nb-pop-i b{font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:#FFF;transition:color .24s;}
.nb-pop-i small{font-size:11px;color:var(--mute);transition:color .24s;}
.nb-pop-i:hover{background:rgba(212,160,42,.1);transform:translateX(3px);}
.nb-pop-i:hover b{color:var(--g1);}
.nb-pop-i.active{background:rgba(212,160,42,.13);}
.nb-pop-i.active b{color:var(--g2);}

.nb-right{display:flex;align-items:center;gap:10px;flex-shrink:0;}

/* ── socials ── */
.nb-socials{display:flex;align-items:center;gap:8px;}
.nb-social{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;
  flex-shrink:0;background:rgba(255,255,255,.04);border:1px solid var(--ld);
  text-decoration:none;
  transition:transform .3s var(--ez),border-color .3s,background .3s,box-shadow .3s;}
.nb-social svg{transition:transform .3s var(--ez);}
.nb-social:hover{transform:translateY(-3px);}
.nb-social:hover svg{transform:scale(1.1);}
.nb-social.lg{width:46px;height:46px;border-radius:14px;}

.nb-social.instagram{color:#E1306C;}
.nb-social.instagram:hover{border-color:rgba(214,36,159,.5);background:rgba(214,36,159,.1);
  box-shadow:0 12px 22px -12px rgba(214,36,159,.7);}
.nb-social.telegram{color:#26A5E4;}
.nb-social.telegram:hover{border-color:rgba(38,165,228,.5);background:rgba(38,165,228,.1);
  box-shadow:0 12px 22px -12px rgba(38,165,228,.7);}
.nb-social.facebook{color:#2F80F2;}
.nb-social.facebook:hover{border-color:rgba(47,128,242,.5);background:rgba(47,128,242,.1);
  box-shadow:0 12px 22px -12px rgba(47,128,242,.7);}

.nb-div{width:1px;height:22px;flex-shrink:0;
  background:linear-gradient(180deg,transparent,var(--ld) 30%,var(--ld) 70%,transparent);}

/* ── WhatsApp pill ── */
.nb-wa{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:11px 20px;border-radius:100px;text-decoration:none;
  background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  font-size:12.5px;font-weight:700;letter-spacing:.03em;white-space:nowrap;
  box-shadow:0 8px 20px -10px rgba(37,211,102,.8);
  transition:transform .3s,box-shadow .3s,filter .3s;}
.nb-wa::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.nb-wa:hover{transform:translateY(-2px);filter:brightness(1.08);
  box-shadow:0 14px 30px -12px rgba(37,211,102,.95);}
.nb-wa:hover::before{transform:translateX(130%);}
.nb-wa svg{flex-shrink:0;}
.nb-wa.lg{flex:1;padding:15px 26px;font-size:13.5px;}

/* ── gold button ── */
.nb-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;
  padding:11px 26px;border-radius:100px;
  background:linear-gradient(135deg,#F7E3A1,#E3B84B 34%,#D4A02A 70%,#A9761A);
  color:#241902;font-size:12.5px;font-weight:700;letter-spacing:.05em;
  text-decoration:none;white-space:nowrap;
  box-shadow:0 8px 20px -10px rgba(212,160,42,.85),inset 0 1px 0 rgba(255,255,255,.55);
  transition:transform .3s,box-shadow .3s;}
.nb-btn::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.75) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.nb-btn:hover{transform:translateY(-2px);
  box-shadow:0 14px 30px -12px rgba(212,160,42,1),inset 0 1px 0 rgba(255,255,255,.6);}
.nb-btn:hover::before{transform:translateX(130%);}
.nb-btn.lg{flex:1;padding:15px 26px;font-size:13.5px;}

.nb-burger{display:none;flex-direction:column;justify-content:center;gap:6px;
  width:40px;height:40px;padding:0 9px;cursor:pointer;background:none;border:0;}
.nb-burger span{display:block;height:2px;border-radius:2px;background:#FFF;
  transition:transform .34s var(--ez),width .3s,background .25s;}
.nb-burger span:first-child{width:100%;}
.nb-burger span:last-child{width:64%;align-self:flex-end;background:var(--g2);}
.nb-burger.open span:first-child{transform:translateY(4px) rotate(45deg);}
.nb-burger.open span:last-child{width:100%;transform:translateY(-4px) rotate(-45deg);background:#FFF;}

/* ══ FULL-SCREEN MENU ══ */
.nb-menu{position:fixed;inset:0;z-index:1001;
  display:flex;flex-direction:column;justify-content:center;
  padding:clamp(28px,6vw,72px);
  background:linear-gradient(160deg,#0E0E14,#07070A 60%);
  clip-path:circle(0% at calc(100% - 46px) 96px);
  transition:clip-path .62s cubic-bezier(.76,0,.24,1);
  pointer-events:none;overflow-y:auto;}
.nb-menu.on{clip-path:circle(150% at calc(100% - 46px) 96px);pointer-events:auto;}
.nb-menu::before{content:'';position:absolute;bottom:-16%;left:-12%;
  width:520px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(212,160,42,.16),transparent 68%);filter:blur(60px);}
.nb-menu::after{content:'';position:absolute;top:50%;right:-14%;transform:translateY(-50%) rotate(-6deg);
  width:56vmin;height:56vmin;pointer-events:none;z-index:0;
  background:url(${vr}) center/contain no-repeat;
  opacity:.09;}

.nb-menu-logo{position:absolute;z-index:2;
  top:clamp(22px,3vw,34px);left:clamp(22px,3vw,40px);
  display:inline-block;text-decoration:none;
  opacity:0;transform:translateY(-10px);
  transition:opacity .5s .1s,transform .5s .1s;}
.nb-menu.on .nb-menu-logo{opacity:1;transform:none;}
.nb-menu-logo img{height:clamp(46px,5vw,62px);width:auto;display:block;
  filter:drop-shadow(0 0 16px rgba(212,160,42,.3));}

.nb-menu-x{position:absolute;z-index:2;
  top:clamp(22px,3vw,34px);right:clamp(22px,3vw,40px);
  display:grid;place-items:center;width:46px;height:46px;border-radius:50%;
  background:rgba(255,255,255,.05);border:1px solid var(--ld);color:#FFF;
  cursor:pointer;transition:background .25s,transform .35s,border-color .25s;}
.nb-menu-x:hover{background:rgba(212,160,42,.14);border-color:var(--lg);transform:rotate(90deg);}

.nb-menu-nav{position:relative;z-index:1;display:flex;flex-direction:column;max-width:640px;}
.nb-mi{display:flex;flex-direction:column;}
.nb-menu-nav a{position:relative;display:flex;align-items:center;
  justify-content:space-between;gap:16px;
  padding:clamp(10px,1.4vw,16px) 2px;
  border-top:1px solid var(--ld);text-decoration:none;
  opacity:0;transform:translateY(24px);
  transition:opacity .5s,transform .5s,border-color .3s;}
.nb-mi:first-child>a{border-top:none;}
.nb-menu.on .nb-menu-nav a{opacity:1;transform:none;}
.nb-menu-nav a:hover{border-color:rgba(212,160,42,.3);}
.mi-group{display:flex;align-items:baseline;gap:16px;min-width:0;}
.mi{font-size:11px;font-weight:600;letter-spacing:.14em;color:var(--g4);flex-shrink:0;}
.ml{font-size:clamp(1.4rem,4vw,2.5rem);font-weight:700;letter-spacing:-.03em;
  color:rgba(255,255,255,.72);transition:color .28s;}
.nb-menu-nav a:hover .ml{
  background:linear-gradient(96deg,#A9761A,#D4A02A 30%,#F7E3A1 55%,#D4A02A 80%,#A9761A);
  -webkit-background-clip:text;background-clip:text;color:transparent;}
.nb-menu-nav a.active .ml{color:var(--g2);}
.nav-arrow{flex-shrink:0;color:var(--g3);opacity:0;transform:translateX(-6px);
  transition:opacity .3s,transform .3s;}
.nb-menu-nav a:hover .nav-arrow,.nb-menu-nav a.active .nav-arrow{opacity:1;transform:translateX(0);}

.nb-msub{display:flex;flex-direction:column;gap:2px;
  padding:2px 0 10px 46px;
  opacity:0;transform:translateY(14px);
  transition:opacity .5s,transform .5s;}
.nb-menu.on .nb-msub{opacity:1;transform:none;}
.nb-msub-i{display:inline-flex !important;align-items:center;gap:11px;
  padding:7px 0 !important;border-top:none !important;
  justify-content:flex-start !important;
  font-size:clamp(13px,1.6vw,15px);font-weight:600;
  color:rgba(255,255,255,.5);
  opacity:1 !important;transform:none !important;
  transition:color .26s,gap .26s;}
.nb-msub-i i{width:14px;height:1px;background:var(--g4);
  flex-shrink:0;transition:width .26s,background .26s;}
.nb-msub-i:hover{color:var(--g1);gap:14px;}
.nb-msub-i:hover i{width:20px;background:var(--g2);}
.nb-msub-i.active{color:var(--g2);}
.nb-msub-i.active i{background:var(--g2);}

.nb-menu-foot{position:relative;z-index:1;margin-top:clamp(22px,3.4vw,38px);
  max-width:640px;}
.nb-menu-cta{display:flex;align-items:stretch;gap:12px;}
.nb-menu-foot p{margin:16px 0 0;font-size:10px;font-weight:700;
  letter-spacing:.26em;text-transform:uppercase;
  background:linear-gradient(96deg,#A9761A,#D4A02A 40%,#F7E3A1 60%,#D4A02A 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;}

.nb-menu-socials{display:flex;align-items:center;justify-content:space-between;
  gap:14px;margin-top:20px;padding-top:18px;border-top:1px solid var(--ld);}
.nb-menu-socials>span{font-size:10px;font-weight:700;letter-spacing:.22em;
  text-transform:uppercase;color:var(--g4);flex-shrink:0;}
.nb-menu-socials .nb-socials{gap:10px;}

@media (max-width:1360px){
  .nb-nav{gap:4px;}
  .nb-nav>a,.nb-drop-t{font-size:13px;padding:9px 9px;}
  .nb-nav>a::after,.nb-drop-t::after{left:9px;right:9px;}
  .nb-wa span{display:none;}
  .nb-wa{padding:11px;border-radius:50%;}
}
@media (max-width:1150px){
  .nb-nav{display:none;}
  .nb-burger{display:flex;}
  .nb-right{margin-left:auto;}
  .nb-right>.nb-socials,.nb-div{display:none;}
  .nb-wa span{display:inline;}
  .nb-wa{padding:11px 20px;border-radius:100px;}
}
@media (max-width:640px){
  .nb-in{height:82px;padding:0 16px;gap:10px;}
  .nb.sm .nb-in{height:70px;}
  .nb-mark{height:58px;}
  .nb-name{height:30px;}
  .nb.sm .nb-logo-scale{transform:scale(.84);}
  .nb-logo-scale{gap:10px;}
  .nb-wa span{display:none;}
  .nb-wa{padding:10px;border-radius:50%;}
  .nb-wa.lg{border-radius:100px;padding:14px 20px;}
  .nb-wa.lg span{display:inline;}
  .nb-btn{padding:10px 18px;font-size:11.5px;}
  .tkbar{height:30px;}
  .tk-live{padding:0 11px;font-size:8.5px;letter-spacing:.14em;}
  .nb-menu{clip-path:circle(0% at calc(100% - 36px) 76px);padding:96px 22px 32px;
    justify-content:flex-start;}
  .nb-menu.on{clip-path:circle(150% at calc(100% - 36px) 76px);}
  .nb-menu-logo{top:18px;left:18px;}
  .nb-menu-x{top:18px;right:18px;width:40px;height:40px;}
  .nb-msub{padding-left:38px;}
  .nb-menu-cta{flex-direction:column;}
  .nb-menu-foot .nb-btn.lg,.nb-menu-foot .nb-wa.lg{width:100%;flex:none;}
}
@media (max-width:420px){
  .nb-name{display:none;}
  .nb-mark{height:52px;}
}
@media (prefers-reduced-motion:reduce){
  .tk-track,.tk-live i{animation:none;}
  .nb-menu{transition:opacity .2s;clip-path:none;opacity:0;visibility:hidden;}
  .nb-menu.on{opacity:1;visibility:visible;}
  .nb-menu-nav a,.nb-menu-logo,.nb-msub{opacity:1;transform:none;}
  .nb *{transition-duration:.01ms !important;}
}
`;function Mr(){return(0,O.jsxs)(`div`,{style:{minHeight:`100vh`,background:`#08080B`,color:`#EEEBE4`},children:[(0,O.jsx)(Ar,{}),(0,O.jsx)(`main`,{children:(0,O.jsx)(Qt,{})}),(0,O.jsx)(mr,{})]})}function Nr(){let{pathname:e}=St();return(0,_.useEffect)(()=>{window.scrollTo(0,0)},[e]),null}var Pr=`https://script.google.com/macros/s/AKfycbwvp6K5Y0vDtnmFxhpbcDeJIIsvULRtXIzPLs4gFHLyBYDhuHJmu2kdAcGLBGURv-Ak/exec`,Fr=`https://api.whatsapp.com/send?phone=+919660082686&text=Hi%2C%20I'd%20like%20to%20know%20more%20about%20Nishkam%20Trading%20Academy.`,Ir={arrow:`M5 12h13M12 5l7 7-7 7`,mail:`M3 5h18v14H3zM3 7l9 6.5L21 7`,phone:`M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z`,pin:`M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,check:`M20 6L9 17l-5-5`,chev:`M6 9l6 6 6-6`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,send:`M21.5 2.5L11 13M21.5 2.5l-6.8 19-3.7-8.5L2.5 9.3z`,ext:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3`,spark:`M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z`},Lr=`M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z`,Rr=[{label:`Instagram`,cls:`ig`,url:`https://www.instagram.com/nishkam.fx?stkn=cWI0NnVjZmpzZmp2&utm_source=qr`,d:`M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13.66.66 1.33 1.07 2.12 1.38.77.3 1.64.5 2.92.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.47-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.47-1.38-2.13-.66-.66-1.33-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z`},{label:`YouTube`,cls:`yt`,url:`https://youtube.com/@nishkamtraderrohitjain?si=QhghxuUpWRUcofux`,d:`M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z`},{label:`Telegram`,cls:`tg`,url:`https://t.me/Nishkamequityfx`,d:`M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.97 7.22c.1 0 .32.02.46.14a.5.5 0 0 1 .17.33c.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.66-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.17-.19 3.24-2.98 3.3-3.23.01-.03.02-.15-.05-.21s-.18-.04-.25-.03c-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43 0-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z`},{label:`Facebook`,cls:`fb`,url:`https://www.facebook.com/share/1DafgjS3kt/?mibextid=wwXIfr`,d:`M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z`}],zr=[{id:`uae`,flag:`🇦🇪`,country:`United Arab Emirates`,city:`Dubai`,tag:`Head office`,lines:[`Business Bay Tower`,`Marasi Drive, Business Bay`,`Dubai, UAE`],email:`dubai@nishkamacademy.com`,hours:`Sun – Thu · 9:00 – 18:00 GST`,map:`https://maps.app.goo.gl/jyzpKDRAdmwJcyoc7`,embed:`https://www.google.com/maps?q=25.1856887,55.2742299&z=17&output=embed`},{id:`in`,flag:`🇮🇳`,country:`India`,city:`Bangalore`,tag:`Training centre`,lines:[`Regus-Bangalore World`,`DR Rajkumar Rd`,`Malleshwaram`,`Bangalore, India`],email:`nishkamtraderrohit@gmail.com`,hours:`Mon – Sat · 10:00 – 19:00 IST`,map:`https://maps.app.goo.gl/Hh1rr7CktitEUwwM6`,embed:`https://www.google.com/maps?q=13.0110063,77.5551129&z=17&output=embed`},{id:`uk`,flag:`🇬🇧`,country:`United Kingdom`,city:`London`,tag:`Partner desk`,lines:[`167-169 Great Portland Street, 5th Floor`,`London, W1W 5PF`,`United Kingdom`],email:`nishkamtraderrohit@gmail.com`,hours:`Mon – Fri · 9:00 – 17:30 GMT`,map:`https://www.google.com/maps/search/?api=1&query=167-169+Great+Portland+Street+London+W1W+5PF+United+Kingdom`,embed:`https://www.google.com/maps?q=167-169%20Great%20Portland%20Street%20London%20W1W%205PF%20United%20Kingdom&z=17&output=embed`}],Br=[`Course enquiry`,`Free session`,`Sub IB partnership`,`Algo access`,`Something else`],Vr=[{q:`How quickly will I hear back?`,a:`Within one working day for email, usually within the hour on WhatsApp during office hours.`},{q:`Can I visit an office?`,a:`Yes — please book ahead so someone is free to sit with you. Use the form and pick the nearest location.`},{q:`Do you take calls outside these hours?`,a:`Leave a message with your timezone and we'll schedule a call that works for both sides.`}],k=({d:e,size:t=22,fill:n=`none`,sw:r=1.7})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:n,stroke:n===`none`?`currentColor`:`none`,strokeWidth:r,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})});function Hr(){let[e,t]=(0,_.useState)(0),[n,r]=(0,_.useState)(-1),[i,a]=(0,_.useState)({name:``,email:``,phone:``,topic:Br[0],location:zr[0].country,message:``}),[o,s]=(0,_.useState)(`idle`),[c,l]=(0,_.useState)({}),u=(e,t)=>{a(n=>({...n,[e]:t})),l(t=>({...t,[e]:``}))},d=()=>{let e={};return i.name.trim().length<2&&(e.name=`Please enter your name`),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.email.trim())||(e.email=`Enter a valid email address`),i.phone.replace(/\D/g,``).length<7&&(e.phone=`Enter a valid phone number`),i.message.trim().length<10&&(e.message=`Tell us a little more (10+ characters)`),l(e),Object.keys(e).length===0},f=async()=>{if(d()){s(`sending`);try{await fetch(Pr,{method:`POST`,mode:`no-cors`,body:new URLSearchParams({...i,source:`contact-page`})}),s(`done`)}catch{s(`idle`),l({form:`Something went wrong. Please try again or email us directly.`})}}},p=()=>{a({name:``,email:``,phone:``,topic:Br[0],location:zr[0].country,message:``}),s(`idle`)},m=zr[e];return(0,O.jsxs)(`div`,{className:`ct`,children:[(0,O.jsx)(`style`,{children:Ur}),(0,O.jsxs)(`section`,{className:`ct-hero`,children:[(0,O.jsx)(`span`,{className:`ct-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`ct-wrap`,children:[(0,O.jsxs)(`span`,{className:`ct-kick`,children:[(0,O.jsx)(k,{d:Ir.spark,size:13}),`Get in touch`]}),(0,O.jsxs)(`h1`,{children:[`Let's talk about `,(0,O.jsx)(`em`,{children:`where you are`}),(0,O.jsx)(`br`,{}),`and where you want to be`]}),(0,O.jsx)(`p`,{children:`Whether you're starting from zero or already trading, tell us what you need. A real person reads every message.`}),(0,O.jsxs)(`div`,{className:`ct-quick`,children:[(0,O.jsxs)(`a`,{className:`ct-q wa`,href:Fr,target:`_blank`,rel:`noopener noreferrer`,children:[(0,O.jsx)(`span`,{className:`ct-q-i`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`20`,height:`20`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Lr})})}),(0,O.jsxs)(`span`,{className:`ct-q-t`,children:[(0,O.jsx)(`b`,{children:`WhatsApp`}),(0,O.jsx)(`small`,{children:`Fastest reply · usually minutes`})]}),(0,O.jsx)(k,{d:Ir.arrow,size:16})]}),(0,O.jsxs)(`a`,{className:`ct-q`,href:`mailto:info@nishkamacademy.com`,children:[(0,O.jsx)(`span`,{className:`ct-q-i`,children:(0,O.jsx)(k,{d:Ir.mail,size:19})}),(0,O.jsxs)(`span`,{className:`ct-q-t`,children:[(0,O.jsx)(`b`,{children:`nishkamtraderrohit@gmail.com`}),(0,O.jsx)(`small`,{children:`We answer within one working day`})]}),(0,O.jsx)(k,{d:Ir.arrow,size:16})]}),(0,O.jsxs)(`a`,{className:`ct-q`,href:`tel:${m.tel}`,children:[(0,O.jsx)(`span`,{className:`ct-q-i`,children:(0,O.jsx)(k,{d:Ir.phone,size:19})}),(0,O.jsxs)(`span`,{className:`ct-q-t`,children:[(0,O.jsx)(`b`,{children:m.phone}),(0,O.jsxs)(`small`,{children:[m.city,` desk · `,m.hours.split(`·`)[1]]})]}),(0,O.jsx)(k,{d:Ir.arrow,size:16})]})]})]})]}),(0,O.jsx)(`section`,{className:`ct-main`,children:(0,O.jsxs)(`div`,{className:`ct-wrap ct-grid`,children:[(0,O.jsxs)(`div`,{className:`ct-form-card`,children:[(0,O.jsx)(`span`,{className:`ct-fc-glow`,"aria-hidden":`true`}),o===`done`?(0,O.jsxs)(`div`,{className:`ct-done`,children:[(0,O.jsx)(`span`,{className:`ct-done-i`,children:(0,O.jsx)(k,{d:Ir.check,size:30,sw:2.4})}),(0,O.jsx)(`h3`,{children:`Message sent`}),(0,O.jsx)(`p`,{children:`Thanks for reaching out. Someone from the team will reply within one working day — check your spam folder if you don't see us.`}),(0,O.jsxs)(`div`,{className:`ct-done-acts`,children:[(0,O.jsx)(`a`,{className:`ct-btn wa`,href:Fr,target:`_blank`,rel:`noopener noreferrer`,children:`Message us on WhatsApp`}),(0,O.jsx)(`button`,{type:`button`,className:`ct-btn ghost`,onClick:p,children:`Send another`})]})]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`header`,{className:`ct-fc-head`,children:[(0,O.jsx)(`h2`,{children:`Send us a message`}),(0,O.jsx)(`p`,{children:`Fill this in and we'll come back to you with a real answer, not a template.`})]}),(0,O.jsxs)(`div`,{className:`ct-field-row`,children:[(0,O.jsxs)(`label`,{className:`ct-field`,children:[(0,O.jsxs)(`span`,{children:[`Full name `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsx)(`input`,{type:`text`,value:i.name,placeholder:`Rohit Jain`,onChange:e=>u(`name`,e.target.value),className:c.name?`bad`:``}),c.name&&(0,O.jsx)(`em`,{className:`ct-err`,children:c.name})]}),(0,O.jsxs)(`label`,{className:`ct-field`,children:[(0,O.jsxs)(`span`,{children:[`Email `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsx)(`input`,{type:`email`,value:i.email,placeholder:`name@email.com`,onChange:e=>u(`email`,e.target.value),className:c.email?`bad`:``}),c.email&&(0,O.jsx)(`em`,{className:`ct-err`,children:c.email})]})]}),(0,O.jsxs)(`div`,{className:`ct-field-row`,children:[(0,O.jsxs)(`label`,{className:`ct-field`,children:[(0,O.jsxs)(`span`,{children:[`Phone / WhatsApp `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsx)(`input`,{type:`tel`,value:i.phone,placeholder:`+91 00000 00000`,onChange:e=>u(`phone`,e.target.value),className:c.phone?`bad`:``}),c.phone&&(0,O.jsx)(`em`,{className:`ct-err`,children:c.phone})]}),(0,O.jsxs)(`label`,{className:`ct-field`,children:[(0,O.jsx)(`span`,{children:`Nearest office`}),(0,O.jsxs)(`div`,{className:`ct-select`,children:[(0,O.jsx)(`select`,{value:i.location,onChange:e=>u(`location`,e.target.value),children:zr.map(e=>(0,O.jsxs)(`option`,{value:e.country,children:[e.country,` · `,e.city]},e.id))}),(0,O.jsx)(k,{d:Ir.chev,size:16})]})]})]}),(0,O.jsxs)(`div`,{className:`ct-field`,children:[(0,O.jsx)(`span`,{children:`What's this about?`}),(0,O.jsx)(`div`,{className:`ct-chips`,children:Br.map(e=>(0,O.jsx)(`button`,{type:`button`,className:`ct-chip`+(i.topic===e?` on`:``),onClick:()=>u(`topic`,e),children:e},e))})]}),(0,O.jsxs)(`label`,{className:`ct-field`,children:[(0,O.jsxs)(`span`,{children:[`Message `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsx)(`textarea`,{rows:`5`,value:i.message,placeholder:`Tell us where you're at with trading and what you're hoping to get from the programme.`,onChange:e=>u(`message`,e.target.value),className:c.message?`bad`:``}),c.message&&(0,O.jsx)(`em`,{className:`ct-err`,children:c.message})]}),c.form&&(0,O.jsx)(`p`,{className:`ct-err block`,children:c.form}),(0,O.jsxs)(`div`,{className:`ct-submit`,children:[(0,O.jsxs)(`button`,{type:`button`,className:`ct-btn gold`,onClick:f,disabled:o===`sending`,children:[o===`sending`?`Sending…`:`Send message`,(0,O.jsx)(k,{d:Ir.send,size:15,sw:2})]}),(0,O.jsx)(`p`,{className:`ct-fine`,children:`We never share your details. No newsletter unless you ask for one.`})]})]})]}),(0,O.jsxs)(`aside`,{className:`ct-side`,children:[(0,O.jsxs)(`div`,{className:`ct-panel`,children:[(0,O.jsxs)(`h3`,{children:[(0,O.jsx)(k,{d:Ir.clock,size:16}),`Office hours`]}),(0,O.jsx)(`ul`,{className:`ct-hours`,children:zr.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsxs)(`span`,{className:`ct-h-c`,children:[e.flag,` `,e.city]}),(0,O.jsx)(`span`,{className:`ct-h-t`,children:e.hours})]},e.id))}),(0,O.jsx)(`p`,{className:`ct-note`,children:`Outside these hours, leave a message with your timezone and we'll schedule a call.`})]}),(0,O.jsxs)(`div`,{className:`ct-panel`,children:[(0,O.jsx)(`h3`,{children:`Follow the desk`}),(0,O.jsx)(`p`,{className:`ct-note top`,children:`Daily market notes, setups and session announcements.`}),(0,O.jsx)(`div`,{className:`ct-soc`,children:Rr.map(e=>(0,O.jsx)(`a`,{className:`ct-soc-i `+e.cls,href:e.url,target:`_blank`,rel:`noopener noreferrer`,"aria-label":e.label,title:e.label,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`19`,height:`19`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e.d})})},e.label))})]}),(0,O.jsxs)(`div`,{className:`ct-panel accent`,children:[(0,O.jsx)(`h3`,{children:`Not sure where to start?`}),(0,O.jsx)(`p`,{className:`ct-note top`,children:`The free session covers the whole framework end to end. No card, no commitment.`}),(0,O.jsxs)(D,{to:`/free-trading`,className:`ct-btn gold full`,children:[`Book a free seat `,(0,O.jsx)(k,{d:Ir.arrow,size:15})]})]})]})]})}),(0,O.jsx)(`section`,{className:`ct-loc`,children:(0,O.jsxs)(`div`,{className:`ct-wrap`,children:[(0,O.jsxs)(`header`,{className:`ct-loc-head`,children:[(0,O.jsxs)(`span`,{className:`ct-kick sm`,children:[(0,O.jsx)(k,{d:Ir.pin,size:13}),`Our offices`]}),(0,O.jsxs)(`h2`,{children:[`Three countries, `,(0,O.jsx)(`em`,{children:`one system`})]}),(0,O.jsx)(`p`,{children:`The same programme, taught the same way, wherever you join from.`})]}),(0,O.jsxs)(`div`,{className:`ct-loc-grid`,children:[(0,O.jsx)(`div`,{className:`ct-loc-list`,children:zr.map((n,r)=>(0,O.jsxs)(`button`,{type:`button`,className:`ct-loc-card`+(r===e?` on`:``),onClick:()=>t(r),children:[(0,O.jsxs)(`span`,{className:`ct-loc-top`,children:[(0,O.jsx)(`span`,{className:`ct-flag`,children:n.flag}),(0,O.jsxs)(`span`,{className:`ct-loc-name`,children:[(0,O.jsx)(`b`,{children:n.city}),(0,O.jsx)(`small`,{children:n.country})]}),(0,O.jsx)(`span`,{className:`ct-loc-tag`,children:n.tag})]}),(0,O.jsxs)(`span`,{className:`ct-loc-body`,children:[(0,O.jsxs)(`span`,{className:`ct-loc-line`,children:[(0,O.jsx)(k,{d:Ir.pin,size:14}),n.lines.join(`, `)]}),(0,O.jsxs)(`span`,{className:`ct-loc-line`,children:[(0,O.jsx)(k,{d:Ir.mail,size:14}),n.email]}),(0,O.jsxs)(`span`,{className:`ct-loc-line`,children:[(0,O.jsx)(k,{d:Ir.clock,size:14}),n.hours]})]})]},n.id))}),(0,O.jsxs)(`div`,{className:`ct-map`,children:[(0,O.jsx)(`iframe`,{src:m.embed,title:`${m.city} office map`,loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`},m.id),(0,O.jsx)(`span`,{className:`ct-map-scrim`,"aria-hidden":`true`}),(0,O.jsxs)(`a`,{className:`ct-map-btn`,href:m.map,target:`_blank`,rel:`noopener noreferrer`,children:[`Open in Maps `,(0,O.jsx)(k,{d:Ir.ext,size:14})]})]})]})]})}),(0,O.jsx)(`section`,{className:`ct-tail`,children:(0,O.jsxs)(`div`,{className:`ct-wrap ct-tail-grid`,children:[(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`h3`,{className:`ct-tail-h`,children:`Before you write in`}),(0,O.jsx)(`div`,{className:`ct-faqs`,children:Vr.map((e,t)=>(0,O.jsxs)(`div`,{className:`ct-faq`+(n===t?` on`:``),children:[(0,O.jsxs)(`button`,{type:`button`,className:`ct-faq-q`,"aria-expanded":n===t,onClick:()=>r(n===t?-1:t),children:[(0,O.jsx)(`span`,{children:e.q}),(0,O.jsx)(k,{d:Ir.chev,size:16})]}),(0,O.jsx)(`div`,{className:`ct-faq-a`,children:(0,O.jsx)(`div`,{children:(0,O.jsx)(`p`,{children:e.a})})})]},e.q))})]}),(0,O.jsxs)(`aside`,{className:`ct-risk`,children:[(0,O.jsx)(`span`,{className:`ct-risk-i`,children:(0,O.jsx)(k,{d:Ir.alert,size:18})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`strong`,{children:`Risk disclosure`}),(0,O.jsx)(`p`,{children:`Trading foreign exchange, CFDs and other leveraged instruments carries a high level of risk and can result in the loss of more than your initial deposit. Nishkam Trading Academy provides education only — nothing here is financial advice or an offer to buy or sell any instrument.`})]})]})]})})]})}var Ur=`
.ct{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13131B;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --bad:#E06B6B;--ok:#4CC98A;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.ct *{font-family:inherit;box-sizing:border-box;}
.ct-wrap{max-width:1280px;margin:0 auto;padding:0 clamp(20px,4.5vw,56px);
  position:relative;z-index:2;}
.ct em{font-style:normal;color:var(--gold);}
.ct :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

.ct-kick{display:inline-flex;align-items:center;gap:8px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.11);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);margin-bottom:18px;}
.ct-kick.sm{margin-bottom:14px;}

/* ══ HERO ══ */
.ct-hero{position:relative;overflow:hidden;
  padding:clamp(52px,7vw,96px) 0 clamp(40px,4.5vw,64px);
  background:
    radial-gradient(900px 480px at 22% -10%,rgba(232,169,60,.12),transparent 64%),
    linear-gradient(170deg,#12121A,#08080B 66%);
  border-bottom:1px solid var(--ld);}
.ct-hero::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:
    linear-gradient(rgba(232,169,60,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.04) 1px,transparent 1px);
  background-size:74px 74px;
  -webkit-mask-image:radial-gradient(ellipse 70% 80% at 30% 20%,#000,transparent);
          mask-image:radial-gradient(ellipse 70% 80% at 30% 20%,#000,transparent);}
.ct-glow{position:absolute;top:-24%;right:-8%;width:600px;height:600px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.15),transparent 66%);filter:blur(70px);}

.ct-hero h1{margin:0 0 16px;font-size:clamp(1.85rem,4.2vw,3.1rem);font-weight:800;
  line-height:1.14;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.ct-hero>.ct-wrap>p{margin:0;max-width:56ch;
  font-size:clamp(14px,1.1vw,15.5px);line-height:1.75;color:var(--mute);}

.ct-quick{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(10px,1.2vw,16px);
  margin-top:clamp(30px,3.6vw,46px);}
.ct-q{display:flex;align-items:center;gap:14px;
  padding:16px 18px;border-radius:16px;text-decoration:none;
  background:linear-gradient(158deg,rgba(24,22,28,.82),rgba(12,11,15,.9));
  border:1px solid var(--ld);
  transition:border-color .3s,transform .3s var(--ez),background .3s,box-shadow .3s;}
.ct-q:hover{transform:translateY(-4px);border-color:var(--lg);
  box-shadow:0 20px 40px -22px rgba(232,169,60,.5);}
.ct-q-i{display:grid;place-items:center;width:44px;height:44px;flex-shrink:0;
  border-radius:13px;background:rgba(232,169,60,.11);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .3s,color .3s;}
.ct-q:hover .ct-q-i{background:var(--gold);color:#1A1203;}
.ct-q-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}
.ct-q-t b{font-size:13.5px;font-weight:700;color:#FFF;letter-spacing:-.01em;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.ct-q-t small{font-size:11px;color:var(--dim);}
.ct-q>svg{flex-shrink:0;color:rgba(255,255,255,.22);transition:transform .3s,color .3s;}
.ct-q:hover>svg{transform:translateX(4px);color:var(--gold);}
.ct-q.wa .ct-q-i{background:rgba(37,211,102,.12);border-color:rgba(37,211,102,.28);color:var(--wa);}
.ct-q.wa:hover{border-color:rgba(37,211,102,.45);box-shadow:0 20px 40px -22px rgba(37,211,102,.55);}
.ct-q.wa:hover .ct-q-i{background:var(--wa);color:#04220F;}
.ct-q.wa:hover>svg{color:var(--wa);}

/* ══ FORM + SIDEBAR ══ */
.ct-main{position:relative;padding:clamp(46px,5.5vw,82px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.ct-grid{display:grid;grid-template-columns:1.35fr .65fr;
  gap:clamp(20px,2.6vw,36px);align-items:start;}

.ct-form-card{position:relative;overflow:hidden;
  padding:clamp(26px,3.4vw,44px);border-radius:22px;
  background:linear-gradient(158deg,#16151C,#0E0D12);
  border:1px solid var(--lg);
  box-shadow:0 40px 90px -46px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);}
.ct-fc-glow{position:absolute;top:-40%;right:-14%;width:420px;height:420px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(60px);}
.ct-fc-head{position:relative;z-index:2;margin-bottom:clamp(22px,2.6vw,32px);}
.ct-fc-head h2{margin:0 0 8px;font-size:clamp(1.3rem,2.2vw,1.7rem);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ct-fc-head p{margin:0;font-size:13.5px;line-height:1.7;color:var(--mute);}

.ct-field-row{position:relative;z-index:2;
  display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,1.4vw,18px);}
.ct-field{position:relative;z-index:2;display:block;margin-bottom:clamp(14px,1.6vw,20px);}
.ct-field>span{display:block;margin-bottom:9px;
  font-size:11px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;
  color:rgba(238,235,228,.62);}
.ct-field>span i{font-style:normal;color:var(--gold);margin-left:2px;}

.ct-field input,.ct-field textarea,.ct-select select{
  width:100%;padding:14px 16px;border-radius:12px;
  background:rgba(0,0,0,.42);border:1px solid var(--ld);
  color:var(--paper);font-size:14px;font-family:var(--fh);
  outline:none;resize:none;
  transition:border-color .26s,box-shadow .26s,background .26s;}
.ct-field input::placeholder,.ct-field textarea::placeholder{color:#4E4B47;}
.ct-field input:focus,.ct-field textarea:focus,.ct-select select:focus{
  border-color:var(--gold);background:rgba(0,0,0,.6);
  box-shadow:0 0 0 4px rgba(232,169,60,.11);}
.ct-field input.bad,.ct-field textarea.bad{border-color:rgba(224,107,107,.6);}
.ct-field textarea{line-height:1.68;min-height:130px;}

.ct-select{position:relative;}
.ct-select select{appearance:none;-webkit-appearance:none;cursor:pointer;
  padding-right:44px;}
.ct-select select option{background:#13131B;color:var(--paper);}
.ct-select>svg{position:absolute;right:16px;top:50%;transform:translateY(-50%);
  pointer-events:none;color:var(--gold);}

.ct-chips{display:flex;flex-wrap:wrap;gap:8px;}
.ct-chip{padding:10px 16px;border-radius:100px;cursor:pointer;
  background:rgba(255,255,255,.035);border:1px solid var(--ld);
  color:rgba(238,235,228,.7);font-size:12px;font-weight:600;font-family:var(--fh);
  transition:background .26s,border-color .26s,color .26s,transform .26s;}
.ct-chip:hover{border-color:var(--lg);color:#FFF;transform:translateY(-1px);}
.ct-chip.on{background:var(--gold);border-color:var(--gold);color:#1A1203;font-weight:700;
  box-shadow:0 8px 20px -10px rgba(232,169,60,.8);}

.ct-err{display:block;margin-top:7px;font-size:11.5px;font-style:normal;color:var(--bad);}
.ct-err.block{position:relative;z-index:2;margin:0 0 14px;font-size:12.5px;}

.ct-submit{position:relative;z-index:2;display:flex;align-items:center;
  gap:16px;flex-wrap:wrap;margin-top:clamp(6px,1vw,12px);}
.ct-fine{margin:0;flex:1;min-width:200px;font-size:11px;line-height:1.6;color:var(--dim);}

.ct-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:15px 30px;border-radius:100px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:13px;font-weight:700;letter-spacing:.02em;
  text-decoration:none;white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,opacity .2s;}
.ct-btn.full{width:100%;}
.ct-btn svg{transition:transform .3s;}
.ct-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.ct-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.ct-btn.gold:hover:not(:disabled){transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.ct-btn.gold:hover:not(:disabled)::before{transform:translateX(130%);}
.ct-btn.gold:hover:not(:disabled) svg{transform:translateX(3px);}
.ct-btn:disabled{opacity:.6;cursor:default;}
.ct-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.ct-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}
.ct-btn.ghost{background:rgba(255,255,255,.04);border-color:var(--ld);color:var(--paper);}
.ct-btn.ghost:hover{border-color:var(--lg);color:var(--gold);background:rgba(232,169,60,.08);}

/* success state */
.ct-done{position:relative;z-index:2;text-align:center;padding:clamp(20px,3vw,40px) 0;}
.ct-done-i{display:grid;place-items:center;width:74px;height:74px;margin:0 auto 22px;
  border-radius:50%;color:var(--ok);
  background:rgba(76,201,138,.1);border:1.5px solid rgba(76,201,138,.35);
  animation:ctPop .5s var(--ez);}
@keyframes ctPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.ct-done h3{margin:0 0 10px;font-size:1.4rem;font-weight:800;letter-spacing:-.025em;color:#FFF;}
.ct-done p{margin:0 auto 26px;max-width:44ch;font-size:13.5px;line-height:1.75;color:var(--mute);}
.ct-done-acts{display:flex;gap:11px;justify-content:center;flex-wrap:wrap;}

/* ── sidebar ── */
.ct-side{display:flex;flex-direction:column;gap:clamp(14px,1.6vw,20px);}
.ct-panel{padding:clamp(22px,2.4vw,28px);border-radius:18px;
  background:linear-gradient(158deg,rgba(22,21,26,.8),rgba(12,11,15,.9));
  border:1px solid var(--ld);}
.ct-panel.accent{border-color:var(--lg);
  background:linear-gradient(158deg,rgba(38,30,16,.7),rgba(13,11,14,.9));}
.ct-panel h3{display:flex;align-items:center;gap:9px;margin:0 0 16px;
  font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold-lit);}
.ct-panel h3 svg{color:var(--gold);}
.ct-note{margin:14px 0 0;font-size:11.5px;line-height:1.7;color:var(--dim);}
.ct-note.top{margin:0 0 18px;}

.ct-hours{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0;}
.ct-hours li{display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:12px 0;border-bottom:1px solid var(--ld);}
.ct-hours li:last-child{border-bottom:none;padding-bottom:0;}
.ct-hours li:first-child{padding-top:0;}
.ct-h-c{font-size:13px;font-weight:700;color:#FFF;flex-shrink:0;}
.ct-h-t{font-size:11px;color:var(--mute);text-align:right;}

.ct-soc{display:flex;gap:10px;flex-wrap:wrap;}
.ct-soc-i{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;
  background:linear-gradient(180deg,#17171F,#101016);
  border:1px solid var(--ld);text-decoration:none;
  transition:transform .3s var(--ez),border-color .3s,background .3s,box-shadow .3s;}
.ct-soc-i svg{transition:transform .3s var(--ez);}
.ct-soc-i:hover{transform:translateY(-4px);}
.ct-soc-i:hover svg{transform:scale(1.1);}
.ct-soc-i.ig{color:#E1306C;}
.ct-soc-i.ig:hover{border-color:rgba(214,36,159,.5);background:rgba(214,36,159,.09);
  box-shadow:0 14px 26px -12px rgba(214,36,159,.6);}
.ct-soc-i.yt{color:#FF3D3D;}
.ct-soc-i.yt:hover{border-color:rgba(255,61,61,.5);background:rgba(255,61,61,.09);
  box-shadow:0 14px 26px -12px rgba(255,61,61,.6);}
.ct-soc-i.tg{color:#26A5E4;}
.ct-soc-i.tg:hover{border-color:rgba(38,165,228,.5);background:rgba(38,165,228,.09);
  box-shadow:0 14px 26px -12px rgba(38,165,228,.6);}
.ct-soc-i.fb{color:#2F80F2;}
.ct-soc-i.fb:hover{border-color:rgba(47,128,242,.5);background:rgba(47,128,242,.09);
  box-shadow:0 14px 26px -12px rgba(47,128,242,.6);}

/* ══ LOCATIONS ══ */
.ct-loc{position:relative;padding:clamp(50px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);
  border-top:1px solid var(--ld);}
.ct-loc-head{max-width:620px;margin:0 auto clamp(30px,3.6vw,48px);text-align:center;}
.ct-loc-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  letter-spacing:-.025em;line-height:1.16;color:#FFF;}
.ct-loc-head p{margin:0;font-size:14px;line-height:1.72;color:var(--mute);}

.ct-loc-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(16px,2vw,28px);align-items:stretch;}
.ct-loc-list{display:flex;flex-direction:column;gap:clamp(10px,1.2vw,14px);}

.ct-loc-card{position:relative;overflow:hidden;text-align:left;cursor:pointer;
  padding:clamp(16px,1.8vw,22px);border-radius:16px;
  background:linear-gradient(158deg,rgba(22,21,26,.78),rgba(12,11,15,.88));
  border:1px solid var(--ld);
  transition:border-color .32s,background .32s,transform .32s var(--ez),box-shadow .32s;}
.ct-loc-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--gold-lit),var(--gold-dim));
  transform:scaleY(0);transform-origin:top;transition:transform .4s var(--ez);}
.ct-loc-card:hover{border-color:rgba(232,169,60,.4);transform:translateX(3px);}
.ct-loc-card.on{border-color:var(--gold);background:linear-gradient(158deg,rgba(38,30,16,.7),rgba(13,11,14,.9));
  box-shadow:0 18px 40px -22px rgba(232,169,60,.6);}
.ct-loc-card.on::before{transform:scaleY(1);}

.ct-loc-top{display:flex;align-items:center;gap:12px;margin-bottom:14px;}
.ct-flag{font-size:24px;line-height:1;flex-shrink:0;
  filter:drop-shadow(0 2px 6px rgba(0,0,0,.6));}
.ct-loc-name{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}
.ct-loc-name b{font-size:16px;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.ct-loc-name small{font-size:11px;color:var(--mute);}
.ct-loc-tag{flex-shrink:0;padding:5px 11px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid rgba(232,169,60,.22);
  font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--gold-lit);}

.ct-loc-body{display:flex;flex-direction:column;gap:9px;}
.ct-loc-line{display:flex;align-items:flex-start;gap:10px;
  font-size:12px;line-height:1.55;color:var(--mute);}
.ct-loc-line svg{flex-shrink:0;margin-top:1px;color:var(--gold-dim);}
.ct-loc-card.on .ct-loc-line svg{color:var(--gold);}

.ct-map{position:relative;overflow:hidden;border-radius:18px;min-height:340px;
  border:1px solid var(--lg);background:#0E0D12;
  box-shadow:0 30px 70px -34px rgba(0,0,0,.95);}
.ct-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0;
  filter:grayscale(.9) invert(.92) contrast(.86) brightness(.92) sepia(.16) hue-rotate(2deg);}
.ct-map-scrim{position:absolute;inset:0;pointer-events:none;z-index:2;
  box-shadow:inset 0 0 90px 24px rgba(8,8,11,.7);}
.ct-map-btn{position:absolute;left:16px;bottom:16px;z-index:3;
  display:inline-flex;align-items:center;gap:8px;
  padding:11px 18px;border-radius:100px;text-decoration:none;
  background:rgba(10,9,12,.72);border:1px solid rgba(232,169,60,.35);
  backdrop-filter:blur(12px);
  color:var(--gold-lit);font-size:11.5px;font-weight:700;letter-spacing:.03em;
  transition:background .3s,border-color .3s,transform .3s,color .3s;}
.ct-map-btn:hover{background:var(--gold);border-color:var(--gold);color:#1A1203;
  transform:translateY(-2px);}

/* ══ TAIL ══ */
.ct-tail{padding:clamp(44px,5vw,76px) 0 clamp(52px,6vw,88px);
  background:var(--void);border-top:1px solid var(--ld);}
.ct-tail-grid{display:grid;grid-template-columns:1.15fr .85fr;
  gap:clamp(26px,3.4vw,52px);align-items:start;}
.ct-tail-h{margin:0 0 18px;font-size:11px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:var(--gold-lit);}

.ct-faqs{border-top:1px solid var(--ld);}
.ct-faq{border-bottom:1px solid var(--ld);}
.ct-faq-q{display:flex;align-items:center;justify-content:space-between;gap:14px;
  width:100%;padding:16px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.ct-faq-q:hover,.ct-faq.on .ct-faq-q{color:var(--gold);}
.ct-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.ct-faq.on .ct-faq-q svg{transform:rotate(180deg);}
.ct-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.ct-faq.on .ct-faq-a{grid-template-rows:1fr;}
.ct-faq-a>div{overflow:hidden;}
.ct-faq-a p{margin:0;padding:0 26px 18px 2px;font-size:13px;line-height:1.75;color:var(--mute);}

.ct-risk{display:flex;gap:14px;padding:clamp(20px,2.4vw,26px);border-radius:16px;
  background:rgba(232,169,60,.05);border:1px solid var(--lg);}
.ct-risk-i{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;
  flex-shrink:0;background:var(--gold);color:#1A1203;}
.ct-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.ct-risk p{margin:0;font-size:11.5px;line-height:1.85;color:var(--dim);}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .ct-grid{grid-template-columns:1fr;}
  .ct-side{flex-direction:row;flex-wrap:wrap;}
  .ct-side .ct-panel{flex:1 1 260px;}
  .ct-loc-grid{grid-template-columns:1fr;}
  .ct-map{min-height:300px;order:-1;}
}
@media (max-width:860px){
  .ct-quick{grid-template-columns:1fr;}
  .ct-tail-grid{grid-template-columns:1fr;gap:32px;}
}
@media (max-width:620px){
  .ct-field-row{grid-template-columns:1fr;gap:0;}
  .ct-side{flex-direction:column;}
  .ct-form-card{border-radius:18px;}
  .ct-submit{flex-direction:column;align-items:stretch;}
  .ct-btn{width:100%;}
  .ct-fine{text-align:center;min-width:0;}
  .ct-done-acts .ct-btn{width:100%;}
  .ct-loc-top{flex-wrap:wrap;}
  .ct-loc-tag{order:3;}
  .ct-map{min-height:260px;border-radius:14px;}
  .ct-chip{padding:9px 14px;font-size:11.5px;}
}
@media (prefers-reduced-motion:reduce){
  .ct *{transition-duration:.01ms !important;animation:none !important;}
}
`,Wr=`/free-learning-hero.png`,Gr=`https://meet.google.com/`,Kr=`Google Meet`,qr={days:[1,2,3,4,5],hour:21,minute:30,durationMin:60,label:`9:30 PM IST`,dayLabel:`Monday – Friday`},Jr=`/founder-message.MOV`,Yr=`/founder-message-poster.jpg`,Xr=`https://api.whatsapp.com/send?phone=919660082686&text=Hi%2C%20I'd%20like%20to%20join%20the%20free%20live%20classes.`,Zr=`https://whatsapp.com/channel/0029VbCxNPgBPzjeHCY4Ly2M`,A={arrow:`M5 12h13M12 5l7 7-7 7`,down:`M12 4v13M6 12l6 6 6-6`,video:`M23 7l-7 5 7 5V7zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z`,playSolid:`M8 5.5v13l11-6.5z`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,cal:`M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z`,chart:`M3 3v18h18M7 15l3.5-4 3 2.5L21 7`,book:`M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5zM4 19.5V4.5`,shield:`M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4`,brain:`M9.5 3A3.5 3.5 0 0 0 6 6.5v.6A3 3 0 0 0 4 10a3 3 0 0 0 1 2.2A3 3 0 0 0 6 17a3.5 3.5 0 0 0 3.5 3.5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM14.5 3A3.5 3.5 0 0 1 18 6.5v.6a3 3 0 0 1 2 2.9 3 3 0 0 1-1 2.2 3 3 0 0 1-1 4.8 3.5 3.5 0 0 1-3.5 3.5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2z`,users:`M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8`,check:`M20 6L9 17l-5-5`,ban:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8`,chev:`M6 9l6 6 6-6`,spark:`M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z`,monitor:`M3 4h18v12H3zM8 20h8M12 16v4`,pen:`M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5 3 20l1.5-4.5z`,doc:`M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5`,dl:`M12 3v11M7.5 10L12 14.5 16.5 10M4 20h16`,wa:`M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z`,globe:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3z`,seed:`M12 21v-7M12 14c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6zM12 14c0-3.9 3.1-7 7-7 0 3.9-3.1 7-7 7z`,target:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z`},j=({d:e,size:t=22,sw:n=1.6,fill:r=`none`})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:r,stroke:r===`none`?`currentColor`:`none`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})}),Qr=330;function $r(e=new Date){for(let t=0;t<=8;t++){let n=new Date(e.getTime()+t*864e5),r=new Date(n.getTime()+Qr*6e4),i=r.getUTCDay();if(!qr.days.includes(i))continue;let a=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),qr.hour,qr.minute)-Qr*6e4,o=a+qr.durationMin*6e4;if(e.getTime()<o)return{start:new Date(a),end:new Date(o)}}return null}function ei(){let[e,t]=(0,_.useState)(0);(0,_.useEffect)(()=>{let e=setInterval(()=>t(e=>e+1),1e3);return()=>clearInterval(e)},[]);let n=new Date,r=$r(n),i=r&&n>=r.start,a=0,o=0,s=0,c=0;if(r&&!i){let e=r.start-n;a=Math.floor(e/864e5),o=Math.floor(e/36e5%24),s=Math.floor(e/6e4%60),c=Math.floor(e/1e3%60)}let l=r?r.start.toLocaleDateString(void 0,{weekday:`long`,day:`numeric`,month:`short`}):``;return r&&r.start.toLocaleTimeString(void 0,{hour:`numeric`,minute:`2-digit`}),(0,O.jsxs)(`div`,{className:`fl-live`+(i?` on-air`:``),children:[(0,O.jsx)(`span`,{className:`fl-live-glow`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`fl-live-edge`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fl-live-head`,children:[(0,O.jsxs)(`span`,{className:`fl-badge`+(i?` red`:``),children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),i?`Live now`:`Next session`]}),(0,O.jsxs)(`span`,{className:`fl-live-plat`,children:[(0,O.jsx)(j,{d:A.video,size:13,sw:2}),Kr]})]}),(0,O.jsx)(`h3`,{children:i?`The class has started`:l}),(0,O.jsxs)(`div`,{className:`fl-live-when`,children:[(0,O.jsxs)(`span`,{children:[(0,O.jsx)(j,{d:A.clock,size:14}),qr.label]}),(0,O.jsx)(`b`,{"aria-hidden":`true`,children:`·`})]}),!i&&r&&(0,O.jsx)(`div`,{className:`fl-cd`,children:[[`Days`,a],[`Hrs`,o],[`Min`,s],[`Sec`,c]].map(([e,t])=>(0,O.jsxs)(`span`,{className:`fl-cd-b`,children:[(0,O.jsx)(`b`,{children:String(t).padStart(2,`0`)}),(0,O.jsx)(`i`,{children:e})]},e))}),(0,O.jsxs)(`a`,{className:`fl-btn full `+(i?`red`:`gold`),href:Gr,target:`_blank`,rel:`noopener noreferrer`,children:[i?`Join the class now`:`Open the class link`,(0,O.jsx)(j,{d:A.arrow,size:15})]}),(0,O.jsx)(`p`,{className:`fl-live-note`,children:`Same link every session — save it once and it works for every class. No registration, no payment, no card.`})]},e%2)}function ti(){let[e,t]=(0,_.useState)(!1),n=(0,_.useRef)(null);return(0,O.jsxs)(`div`,{className:`fl-reel`,children:[(0,O.jsx)(`span`,{className:`fl-reel-glow`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`fl-reel-ring`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fl-reel-phone`,children:[(0,O.jsx)(`video`,{ref:n,className:`fl-reel-vid`,src:Jr,poster:Yr,controls:e,playsInline:!0,preload:`metadata`,onEnded:()=>t(!1)}),!e&&(0,O.jsxs)(`button`,{type:`button`,className:`fl-reel-cover`,onClick:()=>{t(!0),requestAnimationFrame(()=>n.current?.play().catch(()=>{}))},"aria-label":`Play the founder's message`,children:[(0,O.jsx)(`span`,{className:`fl-reel-scrim`,"aria-hidden":`true`}),(0,O.jsxs)(`span`,{className:`fl-reel-tag`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Watch first`]}),(0,O.jsx)(`span`,{className:`fl-reel-play`,children:(0,O.jsx)(j,{d:A.playSolid,size:22,fill:`currentColor`})}),(0,O.jsxs)(`span`,{className:`fl-reel-cap`,children:[(0,O.jsx)(`b`,{children:`A word from Rohit`}),(0,O.jsx)(`small`,{children:`Who the classes are for`})]})]})]})]})}var ni=[{n:`01`,icon:A.chart,t:`Market review`,d:`We start with what the market actually did — structure, key levels and what changed since the last session.`,mins:`10 min`},{n:`02`,icon:A.book,t:`The concept of the day`,d:`One idea taught properly: price action, market structure, an order type, a risk rule. Plain language, not jargon.`,mins:`20 min`},{n:`03`,icon:A.monitor,t:`Live chart walkthrough`,d:`The concept applied to real charts and current conditions, so you see how it looks in practice rather than in theory.`,mins:`20 min`},{n:`04`,icon:A.users,t:`Questions`,d:`Open floor. Ask anything — including the questions you think are too basic to ask.`,mins:`10 min`}],ri=[{icon:A.clock,t:`One hour, every weekday`,d:`Same time, same link. Nothing to book and nothing to remember beyond the time.`},{icon:A.seed,t:`Built for beginners`,d:`Rohit assumes you've never placed a trade. Nobody is left behind on jargon.`},{icon:A.shield,t:`Risk before opportunity`,d:`Capital protection comes first in every session, not as an afterthought at the end.`}],ii=[{icon:A.seed,t:`Market fundamentals`,items:[`Stock-market fundamentals`,`Forex-market fundamentals`,`Equity and cash markets`,`Futures and options`]},{icon:A.chart,t:`Technical analysis`,items:[`Price action`,`Chart patterns`,`Trendlines and market structure`,`Support and resistance`]},{icon:A.shield,t:`Risk and capital`,items:[`Order types`,`Stop-loss and target planning`,`Risk-to-reward ratios`,`Capital protection`]},{icon:A.brain,t:`Psychology and discipline`,items:[`Fear, greed and overtrading`,`Revenge trading`,`Professional trading discipline`,`Live-market examples`]}],ai=[{icon:A.seed,t:`Complete beginners`,d:`You've never placed a trade and don't know where to start. Sessions assume exactly that.`},{icon:A.target,t:`Self-taught traders`,d:`You've been trading a while but without a system, and the results show it.`},{icon:A.globe,t:`Anyone, anywhere`,d:`Sessions run in English and are open to students in India, the UAE and beyond.`}],oi=[`A notebook — writing it down beats screenshotting it`,`A charting platform open if you have one, but not essential`,`Questions from your own trading, however basic`,`An hour where you won't be interrupted`],si=[{t:`We don't give buy and sell calls`,d:`The sessions teach you to read the market yourself. We analyse charts to explain a concept, never to tell you what to enter.`},{t:`We don't promise returns`,d:`Nobody honestly can. Anyone showing you a guaranteed monthly percentage is selling something other than education.`},{t:`We don't ask for money`,d:`The live class is genuinely free. No card, no trial that converts, no upsell mid-session.`}],ci=[{q:`Is it actually free?`,a:`Yes. No card, no registration, no trial period. Open the link at the class time and join. If we ever run a paid programme it will be clearly separate from this.`},{q:`Do I need any experience?`,a:`None. Sessions are built so a complete beginner can follow, and the concepts stand alone rather than assuming you were there last week.`},{q:`What if I miss a session?`,a:`Just join the next one. Because each class covers one concept end to end, missing a day doesn't leave you behind.`},{q:`Do I need to install anything?`,a:`${Kr} runs in a browser on desktop, or through its free app on mobile. Nothing else is required.`},{q:`Will you tell me what to buy?`,a:`No. We analyse charts to teach you how to read them — that's education, not a recommendation. Any trade you place is your own decision and your own risk.`},{q:`Can I ask questions during the class?`,a:`Yes, and the last stretch is set aside for exactly that. There's no such thing as a question too basic.`}];function li(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(0),[r,i]=(0,_.useState)(0);return(0,_.useEffect)(()=>{let t=e.current?.querySelectorAll(`[data-rv]`);if(!t?.length)return;let n=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),n.unobserve(e.target))}),{threshold:.06,rootMargin:`0px 0px -60px 0px`});return t.forEach(e=>n.observe(e)),()=>n.disconnect()},[]),(0,O.jsxs)(`div`,{className:`fl`,ref:e,children:[(0,O.jsx)(`style`,{children:ui}),(0,O.jsxs)(`section`,{className:`fl-hero`,style:{backgroundImage:`url(${Wr})`},children:[(0,O.jsx)(`span`,{className:`fl-hero-scrim`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`fl-hero-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fl-wrap fl-hero-in`,children:[(0,O.jsxs)(`div`,{className:`fl-hero-txt`,children:[(0,O.jsxs)(`span`,{className:`fl-kick`,children:[(0,O.jsx)(j,{d:A.spark,size:13}),`Free live classes`]}),(0,O.jsxs)(`h1`,{children:[`Learn the markets.`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`Every weekday. No charge.`})]}),(0,O.jsx)(`p`,{children:`One live class, one hour, taught by Rohit Jain. Market structure, risk, psychology and execution — explained the way they should have been explained to you the first time.`}),(0,O.jsxs)(`div`,{className:`fl-hero-facts`,children:[(0,O.jsxs)(`span`,{children:[(0,O.jsx)(j,{d:A.cal,size:14}),qr.dayLabel]}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(j,{d:A.clock,size:14}),qr.label]}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(j,{d:A.video,size:14}),`On `,Kr]})]}),(0,O.jsxs)(`div`,{className:`fl-acts`,children:[(0,O.jsxs)(`a`,{href:`#fl-join`,className:`fl-btn gold`,children:[`Join the next class `,(0,O.jsx)(j,{d:A.down,size:15})]}),(0,O.jsxs)(`a`,{href:`#fl-resources`,className:`fl-btn line`,children:[`Free resources `,(0,O.jsx)(j,{d:A.dl,size:15})]})]})]}),(0,O.jsx)(`div`,{className:`fl-hero-card`,id:`fl-join`,children:(0,O.jsx)(ei,{})})]})]}),(0,O.jsxs)(`section`,{className:`fl-watch`,children:[(0,O.jsx)(`span`,{className:`fl-glow left`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fl-wrap fl-watch-in`,children:[(0,O.jsx)(`div`,{className:`fl-watch-vid`,"data-rv":!0,children:(0,O.jsx)(ti,{})}),(0,O.jsxs)(`div`,{className:`fl-watch-txt`,"data-rv":!0,style:{transitionDelay:`90ms`},children:[(0,O.jsxs)(`span`,{className:`fl-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Start here`]}),(0,O.jsxs)(`h2`,{children:[`A minute with `,(0,O.jsx)(`em`,{children:`the founder`})]}),(0,O.jsx)(`p`,{className:`fl-watch-lead`,children:`What the classes cover, who they're for, and what to expect on your first evening. Then join the community and you'll get a nudge before each session starts.`}),(0,O.jsx)(`ul`,{className:`fl-points`,children:ri.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(`span`,{className:`fl-points-i`,children:(0,O.jsx)(j,{d:e.icon,size:17})}),(0,O.jsxs)(`span`,{className:`fl-points-t`,children:[(0,O.jsx)(`b`,{children:e.t}),(0,O.jsx)(`small`,{children:e.d})]})]},e.t))}),(0,O.jsxs)(`div`,{className:`fl-comm`,children:[(0,O.jsx)(`span`,{className:`fl-comm-i`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`22`,height:`22`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:A.wa})})}),(0,O.jsxs)(`div`,{className:`fl-comm-t`,children:[(0,O.jsx)(`b`,{children:`Join the WhatsApp community`}),(0,O.jsx)(`small`,{children:`Class reminders, market notes, and new resources the moment they're added.`})]}),(0,O.jsxs)(`a`,{className:`fl-btn wa`,href:Zr,target:`_blank`,rel:`noopener noreferrer`,children:[(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:A.wa})}),`Join now`]})]})]})]})]}),(0,O.jsx)(`section`,{className:`fl-fmt`,children:(0,O.jsxs)(`div`,{className:`fl-wrap`,children:[(0,O.jsxs)(`header`,{className:`fl-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`fl-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`How a session runs`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Sixty minutes, `,(0,O.jsx)(`em`,{children:`same shape every time`})]}),(0,O.jsx)(`p`,{children:`No wandering, no filler. You know what you're getting before you open the link.`})]}),(0,O.jsxs)(`div`,{className:`fl-fmt-grid`,children:[(0,O.jsx)(`span`,{className:`fl-fmt-rail`,"aria-hidden":`true`}),ni.map((e,t)=>(0,O.jsxs)(`article`,{className:`fl-fmt-c`,"data-rv":!0,style:{transitionDelay:`${t*100}ms`},children:[(0,O.jsxs)(`span`,{className:`fl-fmt-top`,children:[(0,O.jsx)(`span`,{className:`fl-fmt-i`,children:(0,O.jsx)(j,{d:e.icon,size:21})}),(0,O.jsx)(`span`,{className:`fl-fmt-min`,children:e.mins})]}),(0,O.jsx)(`span`,{className:`fl-fmt-n`,children:e.n}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.n))]})]})}),(0,O.jsxs)(`section`,{className:`fl-top`,children:[(0,O.jsx)(`span`,{className:`fl-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fl-wrap fl-top-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`fl-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`What gets covered`]}),(0,O.jsxs)(`h2`,{children:[`The whole framework, `,(0,O.jsx)(`em`,{children:`one piece at a time`})]}),(0,O.jsx)(`p`,{className:`fl-top-lead`,children:`Sessions rotate through four areas. Each class stands alone, so there's no wrong week to start.`}),(0,O.jsx)(`div`,{className:`fl-pillars`,children:[`Market Knowledge`,`Risk Management`,`Trading Psychology`,`Disciplined Execution`].map(e=>(0,O.jsxs)(`span`,{className:`fl-pillar`,children:[(0,O.jsx)(j,{d:A.check,size:12,sw:2.6}),e]},e))})]}),(0,O.jsx)(`div`,{className:`fl-topics`,"data-rv":!0,style:{transitionDelay:`90ms`},children:ii.map((e,t)=>(0,O.jsxs)(`div`,{className:`fl-topic`+(r===t?` on`:``),children:[(0,O.jsxs)(`button`,{type:`button`,className:`fl-topic-q`,"aria-expanded":r===t,onClick:()=>i(r===t?-1:t),children:[(0,O.jsx)(`span`,{className:`fl-topic-i`,children:(0,O.jsx)(j,{d:e.icon,size:18})}),(0,O.jsx)(`span`,{className:`fl-topic-t`,children:e.t}),(0,O.jsx)(j,{d:A.chev,size:16})]}),(0,O.jsx)(`div`,{className:`fl-topic-a`,children:(0,O.jsx)(`div`,{children:(0,O.jsx)(`ul`,{children:e.items.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(j,{d:A.check,size:12,sw:2.6}),e]},e))})})})]},e.t))})]})]}),(0,O.jsx)(`section`,{className:`fl-who`,children:(0,O.jsxs)(`div`,{className:`fl-wrap`,children:[(0,O.jsxs)(`header`,{className:`fl-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`fl-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Who it's for`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Start wherever `,(0,O.jsx)(`em`,{children:`you actually are`})]})]}),(0,O.jsx)(`div`,{className:`fl-who-grid`,children:ai.map((e,t)=>(0,O.jsxs)(`article`,{className:`fl-who-c`,"data-rv":!0,style:{transitionDelay:`${t*90}ms`},children:[(0,O.jsx)(`span`,{className:`fl-who-i`,children:(0,O.jsx)(j,{d:e.icon,size:20})}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.t))}),(0,O.jsxs)(`div`,{className:`fl-bring`,"data-rv":!0,children:[(0,O.jsxs)(`div`,{className:`fl-bring-l`,children:[(0,O.jsx)(`span`,{className:`fl-bring-i`,children:(0,O.jsx)(j,{d:A.pen,size:20})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`b`,{children:`What to bring`}),(0,O.jsx)(`small`,{children:`Nothing you have to buy.`})]})]}),(0,O.jsx)(`ul`,{children:oi.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(j,{d:A.check,size:13,sw:2.6}),e]},e))})]})]})}),(0,O.jsx)(`section`,{className:`fl-nope`,children:(0,O.jsxs)(`div`,{className:`fl-wrap fl-nope-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`fl-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Worth saying plainly`]}),(0,O.jsxs)(`h2`,{children:[`What these classes `,(0,O.jsx)(`em`,{children:`are not`})]}),(0,O.jsx)(`p`,{className:`fl-top-lead`,children:`The industry rarely says this out loud, so we will.`})]}),(0,O.jsx)(`ul`,{className:`fl-nope-list`,"data-rv":!0,style:{transitionDelay:`80ms`},children:si.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(`span`,{className:`fl-nope-i`,children:(0,O.jsx)(j,{d:A.ban,size:16})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`b`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]})]},e.t))})]})}),(0,O.jsx)(`section`,{className:`fl-quote-sec`,children:(0,O.jsx)(`div`,{className:`fl-wrap`,children:(0,O.jsxs)(`figure`,{className:`fl-quote`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`fl-quote-i`,children:(0,O.jsx)(j,{d:A.spark,size:18})}),(0,O.jsx)(`blockquote`,{children:`When I started, access to structured and practical education was limited. I founded the academy to share what I learned the slow way — so my mission isn't followers who depend on tips, it's learners who can decide for themselves.`}),(0,O.jsxs)(`figcaption`,{children:[(0,O.jsx)(`b`,{children:`Rohit Jain`}),(0,O.jsx)(`span`,{children:`Founder, Nishkam Trading Academy`})]})]})})}),(0,O.jsx)(`section`,{className:`fl-faq`,children:(0,O.jsxs)(`div`,{className:`fl-wrap fl-faq-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`fl-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Before your first class`]}),(0,O.jsxs)(`h2`,{children:[`Questions people `,(0,O.jsx)(`em`,{children:`ask first`})]}),(0,O.jsx)(`p`,{className:`fl-top-lead`,children:`If yours isn't here, message us and you'll get a straight answer.`}),(0,O.jsxs)(`a`,{className:`fl-btn wa`,href:Xr,target:`_blank`,rel:`noopener noreferrer`,children:[(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:A.wa})}),`Ask on WhatsApp`]})]}),(0,O.jsx)(`div`,{className:`fl-faqs`,"data-rv":!0,style:{transitionDelay:`80ms`},children:ci.map((e,r)=>(0,O.jsxs)(`div`,{className:`fl-faq-i`+(t===r?` on`:``),children:[(0,O.jsxs)(`button`,{type:`button`,className:`fl-faq-q`,"aria-expanded":t===r,onClick:()=>n(t===r?-1:r),children:[(0,O.jsx)(`span`,{children:e.q}),(0,O.jsx)(j,{d:A.chev,size:17})]}),(0,O.jsx)(`div`,{className:`fl-faq-a`,children:(0,O.jsx)(`div`,{children:(0,O.jsx)(`p`,{children:e.a})})})]},e.q))})]})}),(0,O.jsx)(`section`,{className:`fl-close`,children:(0,O.jsx)(`div`,{className:`fl-wrap`,children:(0,O.jsxs)(`div`,{className:`fl-cta`,"data-rv":!0,children:[(0,O.jsxs)(`div`,{className:`fl-cta-t`,children:[(0,O.jsxs)(`span`,{className:`fl-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Tonight`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`The next class starts `,(0,O.jsx)(`em`,{children:qr.label})]}),(0,O.jsx)(`p`,{children:`Same link every session. Open it and sit in — nobody will ask you for anything.`})]}),(0,O.jsxs)(`div`,{className:`fl-cta-acts`,children:[(0,O.jsxs)(`a`,{href:Gr,className:`fl-btn gold`,target:`_blank`,rel:`noopener noreferrer`,children:[`Open the class link `,(0,O.jsx)(j,{d:A.arrow,size:15})]}),(0,O.jsx)(D,{to:`/contact`,className:`fl-btn line`,children:`Talk to the team`})]})]})})})]})}var ui=`
.fl{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --live:#E0564B;--up:#4CC98A;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.fl *{font-family:inherit;box-sizing:border-box;}
.fl-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.fl em{font-style:normal;color:var(--gold);}
.fl a{text-decoration:none;color:inherit;}
.fl :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(24px);
  transition:opacity .8s var(--ez),transform .8s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared ── */
.fl-kick{display:inline-flex;align-items:center;gap:9px;margin-bottom:16px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.fl-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.fl-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.fl-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.fl-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.fl-head h2,.fl-top-grid h2,.fl-nope-grid h2,.fl-faq-grid h2,.fl-cta-t h2,.fl-watch-txt h2{
  margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.fl-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:60ch;}
.fl-head.center{text-align:center;margin:0 auto clamp(30px,3.6vw,44px);max-width:680px;}
.fl-head.center p{margin-inline:auto;}
.fl-top-lead{margin:0 0 22px;font-size:13.5px;line-height:1.78;color:var(--mute);max-width:40ch;}

.fl-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s;}
.fl-btn.full{width:100%;}
.fl-btn svg{transition:transform .3s;flex-shrink:0;}
.fl-btn:hover svg{transform:translateX(3px);}
.fl-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.fl-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.fl-btn.gold:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.fl-btn.gold:hover::before{transform:translateX(130%);}
.fl-btn.red{background:linear-gradient(135deg,#F06B5F,#E0564B 55%,#B93A31);color:#FFF;
  box-shadow:0 10px 26px -10px rgba(224,86,75,.9);}
.fl-btn.red:hover{transform:translateY(-2px);filter:brightness(1.06);}
.fl-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.fl-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}
.fl-btn.wa:hover svg{transform:none;}
.fl-btn.line{background:rgba(255,255,255,.04);border-color:rgba(232,169,60,.45);
  color:var(--gold-lit);}
.fl-btn.line:hover{background:rgba(232,169,60,.1);border-color:var(--gold);}
.fl-btn.line:hover svg{transform:translateY(3px);}

/* ══════════ HERO ══════════ */
.fl-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center right;
  padding:clamp(46px,6vw,90px) 0 clamp(48px,6vw,88px);
  border-bottom:1px solid var(--ld);}
.fl-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.97) 0%,rgba(8,8,11,.9) 30%,rgba(8,8,11,.55) 52%,rgba(8,8,11,.35) 100%),
    linear-gradient(180deg,rgba(8,8,11,.45),transparent 26%,rgba(8,8,11,.8));}
.fl-hero-glow{position:absolute;right:8%;top:6%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;z-index:1;
  background:radial-gradient(circle,rgba(232,169,60,.13),transparent 66%);filter:blur(70px);}

.fl-hero-in{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,380px);
  gap:clamp(28px,3.6vw,56px);align-items:center;}
.fl-hero-txt{max-width:560px;}
.fl-hero h1{margin:0 0 16px;font-size:clamp(2rem,4.6vw,3.3rem);font-weight:800;
  line-height:1.06;letter-spacing:-.038em;color:#FFF;
  text-shadow:0 2px 34px rgba(0,0,0,.95);}
.fl-hero-txt>p{margin:0 0 clamp(22px,2.6vw,30px);max-width:50ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.8;color:#B4B0A8;
  text-shadow:0 1px 20px rgba(0,0,0,.95);}

.fl-hero-facts{display:flex;gap:clamp(12px,1.8vw,24px);flex-wrap:wrap;
  margin-bottom:clamp(22px,2.6vw,30px);}
.fl-hero-facts span{display:inline-flex;align-items:center;gap:8px;
  font-size:12px;font-weight:600;color:#C8C3BB;}
.fl-hero-facts svg{color:var(--gold);flex-shrink:0;}

.fl-acts{display:flex;gap:11px;flex-wrap:wrap;}

/* ── live card ── */
.fl-hero-card{position:relative;z-index:3;scroll-margin-top:120px;}
.fl-live{position:relative;overflow:hidden;
  padding:clamp(22px,2.4vw,28px);border-radius:20px;
  background:linear-gradient(158deg,rgba(23,22,30,.94),rgba(12,11,17,.96));
  border:1px solid var(--lg);backdrop-filter:blur(14px);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.98),
             0 0 60px -32px rgba(232,169,60,.4),
             inset 0 1px 0 rgba(255,255,255,.05);}
.fl-live.on-air{border-color:rgba(224,86,75,.55);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.98),
             0 0 60px -28px rgba(224,86,75,.65);}
.fl-live-edge{position:absolute;left:0;right:0;top:0;height:2px;
  background:linear-gradient(90deg,transparent,var(--gold-lit),transparent);}
.fl-live.on-air .fl-live-edge{background:linear-gradient(90deg,transparent,#F5A69E,transparent);}
.fl-live-glow{position:absolute;top:-40%;right:-20%;width:340px;height:340px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.18),transparent 66%);filter:blur(50px);}
.fl-live.on-air .fl-live-glow{background:radial-gradient(circle,rgba(224,86,75,.22),transparent 66%);}

.fl-live-head{position:relative;display:flex;align-items:center;
  justify-content:space-between;gap:12px;margin-bottom:18px;}
.fl-badge{display:inline-flex;align-items:center;gap:8px;
  padding:6px 14px;border-radius:100px;
  background:rgba(232,169,60,.13);border:1px solid rgba(232,169,60,.34);
  font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--gold-lit);}
.fl-badge i{width:6px;height:6px;border-radius:50%;background:var(--gold);
  box-shadow:0 0 0 0 rgba(232,169,60,.8);animation:flBlip 2.2s ease-out infinite;}
.fl-badge.red{background:rgba(224,86,75,.16);border-color:rgba(224,86,75,.45);
  color:#F5A69E;}
.fl-badge.red i{background:var(--live);
  box-shadow:0 0 0 0 rgba(224,86,75,.85);animation-duration:1.3s;}
@keyframes flBlip{70%{box-shadow:0 0 0 8px rgba(232,169,60,0)}100%{box-shadow:0 0 0 0 rgba(232,169,60,0)}}
.fl-live-plat{display:inline-flex;align-items:center;gap:7px;
  font-size:10.5px;font-weight:600;color:var(--dim);}
.fl-live-plat svg{color:var(--gold-dim);flex-shrink:0;}

.fl-live h3{position:relative;margin:0 0 10px;font-size:clamp(1.1rem,1.9vw,1.4rem);
  font-weight:800;letter-spacing:-.028em;color:#FFF;}
.fl-live-when{position:relative;display:flex;align-items:center;gap:9px;
  flex-wrap:wrap;margin-bottom:20px;
  font-size:12px;font-weight:600;color:var(--mute);}
.fl-live-when span{display:inline-flex;align-items:center;gap:7px;}
.fl-live-when svg{color:var(--gold-dim);flex-shrink:0;}
.fl-live-when b{opacity:.35;font-weight:400;}

.fl-cd{position:relative;display:flex;gap:7px;margin-bottom:20px;}
.fl-cd-b{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;
  padding:11px 6px;border-radius:11px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);}
.fl-cd-b b{font-size:20px;font-weight:800;letter-spacing:-.03em;line-height:1;
  color:var(--gold-lit);font-variant-numeric:tabular-nums;}
.fl-cd-b i{font-style:normal;font-size:8.5px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:var(--dim);}

.fl-live-note{position:relative;margin:13px 0 0;
  font-size:10.5px;line-height:1.65;color:var(--dim);text-align:center;}

/* ══════════ FOUNDER REEL ══════════ */
.fl-watch{position:relative;overflow:hidden;padding:clamp(52px,6.4vw,96px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.fl-glow{position:absolute;right:-8%;top:8%;width:540px;height:540px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.11),transparent 66%);filter:blur(76px);}
.fl-glow.left{right:auto;left:-10%;}

.fl-watch-in{display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr);
  gap:clamp(32px,5vw,80px);align-items:center;}

/* the reel: portrait, phone-shaped */
.fl-watch-vid{display:flex;justify-content:center;}
.fl-reel{position:relative;width:100%;max-width:330px;}
.fl-reel-glow{position:absolute;inset:-14% -22%;border-radius:50%;
  pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.22),transparent 64%);filter:blur(56px);}
.fl-reel-ring{position:absolute;inset:-14px;border-radius:34px;
  pointer-events:none;z-index:1;border:1px solid rgba(232,169,60,.22);}

.fl-reel-phone{position:relative;z-index:2;overflow:hidden;
  aspect-ratio:9/16;border-radius:26px;background:#0D0C12;
  border:1px solid var(--lg);
  box-shadow:0 50px 100px -40px rgba(0,0,0,.98),
             0 0 80px -34px rgba(232,169,60,.5),
             inset 0 1px 0 rgba(255,255,255,.06);}
.fl-reel-vid{width:100%;height:100%;display:block;object-fit:cover;
  background:#0D0C12;}

.fl-reel-cover{position:absolute;inset:0;z-index:3;
  display:block;width:100%;padding:0;border:0;cursor:pointer;
  background:none;overflow:hidden;}
.fl-reel-scrim{position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(58% 42% at 50% 46%,transparent,rgba(8,8,11,.42)),
    linear-gradient(180deg,rgba(8,8,11,.5) 0%,transparent 26%,transparent 52%,rgba(8,8,11,.92) 100%);
  transition:background .4s;}
.fl-reel-cover:hover .fl-reel-scrim{
  background:
    radial-gradient(58% 42% at 50% 46%,transparent,rgba(8,8,11,.3)),
    linear-gradient(180deg,rgba(8,8,11,.42) 0%,transparent 28%,transparent 54%,rgba(8,8,11,.88) 100%);}

.fl-reel-tag{position:absolute;top:16px;left:16px;
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 14px;border-radius:100px;
  background:rgba(10,9,13,.6);border:1px solid rgba(232,169,60,.4);
  backdrop-filter:blur(10px);
  font-size:9px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--gold-lit);}
.fl-reel-tag i{width:5px;height:5px;border-radius:50%;background:var(--gold);
  box-shadow:0 0 8px 1px rgba(232,169,60,.8);}

.fl-reel-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
  display:grid;place-items:center;
  width:clamp(66px,6vw,78px);height:clamp(66px,6vw,78px);border-radius:50%;
  background:linear-gradient(135deg,#FFD98A,#E8A93C 55%,#C08420);color:#1A1203;
  padding-left:5px;
  box-shadow:0 18px 44px -14px rgba(232,169,60,.95);
  transition:transform .34s var(--ez);
  animation:flPulse 2.6s ease-out infinite;}
@keyframes flPulse{
  0%{box-shadow:0 18px 44px -14px rgba(232,169,60,.95),0 0 0 0 rgba(232,169,60,.42);}
  70%{box-shadow:0 18px 44px -14px rgba(232,169,60,.95),0 0 0 26px rgba(232,169,60,0);}
  100%{box-shadow:0 18px 44px -14px rgba(232,169,60,.95),0 0 0 0 rgba(232,169,60,0);}}
.fl-reel-cover:hover .fl-reel-play{transform:translate(-50%,-50%) scale(1.09);}

.fl-reel-cap{position:absolute;left:20px;right:20px;bottom:22px;
  display:flex;flex-direction:column;gap:5px;text-align:left;}
.fl-reel-cap b{font-size:16px;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.fl-reel-cap small{font-size:11.5px;line-height:1.5;color:rgba(238,235,228,.7);}

/* copy beside the reel */
.fl-watch-txt{min-width:0;}
.fl-watch-lead{margin:0 0 clamp(22px,2.6vw,30px);max-width:52ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.82;color:var(--mute);}

.fl-points{list-style:none;margin:0 0 clamp(22px,2.6vw,30px);padding:0;
  display:flex;flex-direction:column;gap:12px;}
.fl-points li{display:flex;gap:14px;align-items:flex-start;}
.fl-points-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:12px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);}
.fl-points-t{display:flex;flex-direction:column;gap:4px;min-width:0;}
.fl-points-t b{font-size:14px;font-weight:700;letter-spacing:-.015em;color:#FFF;}
.fl-points-t small{font-size:12.5px;line-height:1.7;color:var(--mute);}

/* ── community card ── */
.fl-comm{display:flex;align-items:center;gap:clamp(14px,1.8vw,20px);flex-wrap:wrap;
  padding:clamp(18px,2.2vw,24px);border-radius:18px;
  background:linear-gradient(120deg,rgba(14,40,25,.6),rgba(12,11,16,.9));
  border:1px solid rgba(37,211,102,.26);}
.fl-comm-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:14px;color:var(--wa);
  background:rgba(37,211,102,.12);border:1px solid rgba(37,211,102,.3);}
.fl-comm-t{flex:1;min-width:190px;display:flex;flex-direction:column;gap:5px;}
.fl-comm-t b{font-size:14.5px;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.fl-comm-t small{font-size:11.5px;line-height:1.65;color:var(--mute);}

/* ══════════ SESSION FORMAT ══════════ */
.fl-fmt{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-fmt-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);}
.fl-fmt-rail{position:absolute;top:44px;left:8%;right:8%;height:1px;z-index:0;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.35) 10%,rgba(232,169,60,.35) 90%,transparent);}
.fl-fmt-c{position:relative;z-index:2;padding:clamp(20px,2.2vw,26px);
  border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.fl-fmt-c:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.fl-fmt-top{display:flex;align-items:center;justify-content:space-between;
  gap:10px;margin-bottom:14px;}
.fl-fmt-i{display:grid;place-items:center;width:46px;height:46px;flex-shrink:0;
  border-radius:13px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);
  transition:background .36s,color .36s,transform .36s;}
.fl-fmt-c:hover .fl-fmt-i{background:var(--gold);color:#1A1203;
  transform:rotate(-6deg) scale(1.06);}
.fl-fmt-min{padding:4px 10px;border-radius:6px;
  background:rgba(255,255,255,.05);border:1px solid var(--ld);
  font-size:9.5px;font-weight:700;letter-spacing:.06em;color:var(--dim);}
.fl-fmt-n{display:block;margin-bottom:8px;
  font-size:10px;font-weight:800;letter-spacing:.2em;color:var(--gold-dim);}
.fl-fmt-c h3{margin:0 0 9px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.fl-fmt-c p{margin:0;font-size:12.5px;line-height:1.74;color:var(--mute);}

/* ══════════ FREE RESOURCES ══════════ */
.fl-res{position:relative;overflow:hidden;padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.fl-res-grid{display:grid;grid-template-columns:repeat(2,1fr);
  gap:clamp(12px,1.5vw,18px);max-width:1000px;margin:0 auto;}
.fl-res-c{position:relative;overflow:hidden;
  display:flex;align-items:center;gap:16px;
  padding:clamp(18px,2vw,24px);border-radius:16px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .34s var(--ez),border-color .34s,box-shadow .34s;}
.fl-res-c::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,var(--gold-lit),var(--gold-dim));
  transform:scaleY(0);transform-origin:top;transition:transform .4s var(--ez);}
.fl-res-c:hover{transform:translateY(-4px);border-color:rgba(232,169,60,.45);
  box-shadow:0 24px 48px -24px rgba(232,169,60,.45);}
.fl-res-c:hover::before{transform:scaleY(1);}
.fl-res-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:14px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.fl-res-c:hover .fl-res-i{background:var(--gold);color:#1A1203;
  transform:rotate(-6deg) scale(1.05);}
.fl-res-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;}
.fl-res-t b{font-size:14.5px;font-weight:700;letter-spacing:-.02em;color:#FFF;}
.fl-res-t small{font-size:12px;line-height:1.68;color:var(--mute);}
.fl-res-t em{font-style:normal;margin-top:3px;
  font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--gold-dim);}
.fl-res-dl{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:12px;background:rgba(255,255,255,.04);
  border:1px solid var(--ld);color:var(--gold-lit);
  transition:background .3s,border-color .3s,transform .3s,color .3s;}
.fl-res-c:hover .fl-res-dl{background:rgba(232,169,60,.14);
  border-color:rgba(232,169,60,.4);transform:translateY(3px);}
.fl-res-note{max-width:640px;margin:clamp(20px,2.4vw,28px) auto 0;text-align:center;
  font-size:11.5px;line-height:1.75;color:var(--dim);}

/* ══════════ TOPICS ══════════ */
.fl-top{position:relative;overflow:hidden;padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-top-grid{display:grid;grid-template-columns:.85fr 1.15fr;
  gap:clamp(28px,4vw,60px);align-items:start;}

.fl-pillars{display:flex;flex-wrap:wrap;gap:8px;}
.fl-pillar{display:inline-flex;align-items:center;gap:8px;
  padding:9px 15px;border-radius:9px;
  background:rgba(232,169,60,.07);border:1px solid rgba(232,169,60,.2);
  font-size:11.5px;font-weight:600;color:#C8C3BB;
  transition:border-color .28s,background .28s,color .28s,transform .28s;}
.fl-pillar svg{color:var(--gold);flex-shrink:0;}
.fl-pillar:hover{border-color:rgba(232,169,60,.5);background:rgba(232,169,60,.12);
  color:#FFF;transform:translateY(-2px);}

.fl-topics{display:flex;flex-direction:column;gap:9px;}
.fl-topic{overflow:hidden;border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);transition:border-color .32s,background .32s;}
.fl-topic.on{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.045);}
.fl-topic-q{display:flex;align-items:center;gap:14px;width:100%;
  padding:16px 18px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);color:var(--paper);}
.fl-topic-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);color:var(--gold);
  transition:background .3s,color .3s;}
.fl-topic.on .fl-topic-i{background:var(--gold);color:#1A1203;}
.fl-topic-t{flex:1;min-width:0;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.fl-topic-q>svg{flex-shrink:0;color:var(--gold-dim);
  transition:transform .38s var(--ez);}
.fl-topic.on .fl-topic-q>svg{transform:rotate(180deg);}
.fl-topic-a{display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .42s var(--ez);}
.fl-topic.on .fl-topic-a{grid-template-rows:1fr;}
.fl-topic-a>div{overflow:hidden;}
.fl-topic-a ul{list-style:none;margin:0;padding:0 18px 18px 72px;
  display:flex;flex-direction:column;gap:9px;}
.fl-topic-a li{display:flex;align-items:center;gap:10px;
  font-size:12.5px;color:#B4B0A8;}
.fl-topic-a li svg{flex-shrink:0;color:var(--gold);}

/* ══════════ WHO IT'S FOR ══════════ */
.fl-who{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.fl-who-grid{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.5vw,18px);}
.fl-who-c{padding:clamp(20px,2.2vw,26px);border-radius:15px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .34s,background .34s,transform .34s var(--ez);}
.fl-who-c:hover{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.fl-who-i{display:grid;place-items:center;width:42px;height:42px;margin-bottom:14px;
  border-radius:12px;background:rgba(232,169,60,.12);color:var(--gold);}
.fl-who-c h3{margin:0 0 8px;font-size:14.5px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.fl-who-c p{margin:0;font-size:12.5px;line-height:1.72;color:var(--mute);}

.fl-bring{display:grid;grid-template-columns:auto 1fr;
  gap:clamp(20px,3vw,44px);align-items:center;
  margin-top:clamp(16px,2vw,24px);padding:clamp(20px,2.4vw,28px);
  border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.fl-bring-l{display:flex;align-items:center;gap:14px;}
.fl-bring-i{display:grid;place-items:center;width:46px;height:46px;flex-shrink:0;
  border-radius:13px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.fl-bring-l b{display:block;font-size:15px;font-weight:800;
  letter-spacing:-.02em;color:#FFF;}
.fl-bring-l small{display:block;margin-top:3px;font-size:11.5px;color:var(--dim);}
.fl-bring ul{list-style:none;margin:0;padding:0;
  display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;}
.fl-bring li{display:flex;align-items:center;gap:10px;
  font-size:12.5px;line-height:1.5;color:#B4B0A8;}
.fl-bring li svg{flex-shrink:0;color:var(--gold);}

/* ══════════ WHAT IT'S NOT ══════════ */
.fl-nope{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-nope-grid{display:grid;grid-template-columns:.85fr 1.15fr;
  gap:clamp(28px,4vw,60px);align-items:start;}
.fl-nope-list{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:11px;}
.fl-nope-list li{display:flex;gap:14px;padding:18px 20px;border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .32s,transform .32s;}
.fl-nope-list li:hover{border-color:rgba(232,169,60,.4);transform:translateX(4px);}
.fl-nope-i{display:grid;place-items:center;width:34px;height:34px;flex-shrink:0;
  border-radius:10px;background:rgba(232,169,60,.13);color:var(--gold-dim);}
.fl-nope-list b{display:block;margin-bottom:6px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.fl-nope-list p{margin:0;font-size:12.5px;line-height:1.74;color:var(--mute);}

/* ══════════ QUOTE ══════════ */
.fl-quote-sec{padding:clamp(40px,5vw,72px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.fl-quote{position:relative;max-width:780px;margin:0 auto;
  padding:clamp(28px,3.2vw,40px);border-radius:18px;text-align:center;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.fl-quote-i{position:absolute;top:-17px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:36px;height:36px;border-radius:50%;
  background:#0A090D;border:1px solid rgba(232,169,60,.42);color:var(--gold);}
.fl-quote blockquote{margin:0 0 18px;font-size:clamp(14px,1.35vw,17px);
  font-style:italic;line-height:1.78;color:#DCD7CE;text-wrap:balance;}
.fl-quote figcaption{display:flex;flex-direction:column;gap:4px;}
.fl-quote figcaption b{font-size:13px;font-weight:800;letter-spacing:-.01em;color:#FFF;}
.fl-quote figcaption span{font-size:10px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold-dim);}

/* ══════════ FAQ ══════════ */
.fl-faq{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.fl-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.fl-faqs{border-top:1px solid var(--ld);}
.fl-faq-i{border-bottom:1px solid var(--ld);}
.fl-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.fl-faq-q:hover,.fl-faq-i.on .fl-faq-q{color:var(--gold);}
.fl-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.fl-faq-i.on .fl-faq-q svg{transform:rotate(180deg);}
.fl-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.fl-faq-i.on .fl-faq-a{grid-template-rows:1fr;}
.fl-faq-a>div{overflow:hidden;}
.fl-faq-a p{margin:0;padding:0 30px 18px 2px;font-size:13px;line-height:1.82;color:var(--mute);}

/* ══════════ CLOSING ══════════ */
.fl-close{position:relative;overflow:hidden;
  padding:clamp(44px,5vw,72px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.14),transparent 66%),var(--void);}
.fl-cta{display:flex;align-items:center;justify-content:space-between;
  gap:clamp(20px,3vw,44px);flex-wrap:wrap;
  padding:clamp(24px,2.8vw,36px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.fl-cta-t{flex:1;min-width:260px;}
.fl-cta-t h2{margin:0 0 10px;}
.fl-cta-t p{margin:0;font-size:13px;line-height:1.72;color:var(--mute);max-width:44ch;}
.fl-cta-acts{display:flex;gap:11px;flex-wrap:wrap;flex-shrink:0;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .fl-hero-in{grid-template-columns:1fr;gap:32px;}
  .fl-hero-card{max-width:460px;}
  .fl-watch-in{grid-template-columns:1fr;gap:34px;}
  .fl-watch-txt{order:-1;}
  .fl-fmt-grid{grid-template-columns:repeat(2,1fr);}
  .fl-fmt-rail{display:none;}
  .fl-top-grid,.fl-nope-grid,.fl-faq-grid{grid-template-columns:1fr;gap:32px;}
  .fl-who-grid{grid-template-columns:1fr;}
  .fl-bring{grid-template-columns:1fr;gap:20px;}
}
@media (max-width:680px){
  .fl-hero{background-position:60% center;}
  .fl-fmt-grid,.fl-res-grid{grid-template-columns:1fr;}
  .fl-acts{flex-direction:column;}
  .fl-acts .fl-btn{width:100%;}
  .fl-hero-card{max-width:none;}
  .fl-cd-b b{font-size:17px;}
  .fl-reel{max-width:290px;}
  .fl-reel-ring{display:none;}
  .fl-reel-phone{border-radius:20px;}
  .fl-comm{flex-direction:column;align-items:flex-start;}
  .fl-comm .fl-btn{width:100%;}
  .fl-res-c{align-items:flex-start;}
  .fl-res-dl{display:none;}
  .fl-bring ul{grid-template-columns:1fr;}
  .fl-topic-a ul{padding-left:20px;}
  .fl-quote{text-align:left;padding:26px 20px;}
  .fl-quote-i{left:24px;transform:none;}
  .fl-cta-acts{width:100%;}
  .fl-cta-acts .fl-btn{width:100%;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .fl *{transition-duration:.01ms !important;animation:none !important;}
}
`,di=`/hero-bg.png`,fi=`/hero-portrait.png`,pi=[{icon:`M8 21h8M12 17v4M6 3h12v5a6 6 0 0 1-12 0zM6 5H3.5A2.5 2.5 0 0 0 6 9.5M18 5h2.5A2.5 2.5 0 0 1 18 9.5`,v:`10+`,l:`Years of
Trading Experience`},{icon:`M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9`,v:`5,000+`,l:`Students
Trained`},{icon:`M3 3v18h18M7 15l3.5-4 3 2.5L21 7`,v:`50+`,l:`Trading
Strategies`},{icon:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,v:`100+`,l:`Market
Sessions`},{icon:`M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5`,v:`8+`,l:`Years of
Teaching`},{icon:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3z`,v:`3`,l:`Countries
Taught In`}];function mi(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(!0),[r,i]=(0,_.useState)(!0);return(0,_.useEffect)(()=>{let e=new Image;e.onerror=()=>n(!1),e.src=di;let t=new Image;t.onerror=()=>i(!1),t.src=fi},[]),(0,_.useEffect)(()=>{let t=e.current;if(!t||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let n=0,r=()=>{n||=requestAnimationFrame(()=>{n=0,t.style.setProperty(`--p`,Math.min(window.scrollY/800,1).toFixed(4))})};return r(),window.addEventListener(`scroll`,r,{passive:!0}),()=>{window.removeEventListener(`scroll`,r),cancelAnimationFrame(n)}},[]),(0,O.jsxs)(`section`,{className:`nh`,ref:e,children:[(0,O.jsx)(`style`,{children:hi}),(0,O.jsxs)(`div`,{className:`nh-stack`,"aria-hidden":`true`,children:[(0,O.jsx)(`div`,{className:`nh-bg`+(t?``:` none`)}),(0,O.jsx)(`span`,{className:`nh-spark s1`}),(0,O.jsx)(`span`,{className:`nh-spark s2`}),(0,O.jsx)(`span`,{className:`nh-spark s3`}),(0,O.jsx)(`span`,{className:`nh-spark s4`}),(0,O.jsx)(`div`,{className:`nh-scrim`}),(0,O.jsx)(`div`,{className:`nh-veil`})]}),(0,O.jsxs)(`div`,{className:`nh-in`,children:[(0,O.jsxs)(`div`,{className:`nh-copy`,children:[(0,O.jsxs)(`span`,{className:`nh-eyebrow rv e1`,children:[(0,O.jsx)(`i`,{className:`dot`}),`Learn. Trade. Grow.`]}),(0,O.jsxs)(`h1`,{children:[(0,O.jsx)(`span`,{className:`rv e2`,children:`Master the Markets`}),(0,O.jsxs)(`span`,{className:`rv e3`,children:[`with `,(0,O.jsx)(`em`,{children:`Knowledge.`})]}),(0,O.jsxs)(`span`,{className:`rv e4`,children:[`Strategy `,(0,O.jsx)(`em`,{children:`&`}),` Discipline`]})]}),(0,O.jsx)(`p`,{className:`rv e5`,children:`Nishkam Trading Academy — empowering traders with the right education, proven strategies and advanced tools to navigate the financial markets with confidence.`}),(0,O.jsxs)(`div`,{className:`nh-acts rv e6`,children:[(0,O.jsx)(D,{to:`/free-learning`,className:`nh-btn line`,children:`Start Learning`}),(0,O.jsxs)(D,{to:`/our-algo`,className:`nh-btn fill`,children:[`Explore`,(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.6`,strokeLinecap:`round`,children:(0,O.jsx)(`path`,{d:`M5 12h13M12 5l7 7-7 7`})})]})]})]}),r&&(0,O.jsxs)(`div`,{className:`nh-person-wrap`,"aria-hidden":`true`,children:[(0,O.jsx)(`span`,{className:`nh-glow`}),(0,O.jsx)(`img`,{className:`nh-person`,src:fi,alt:``})]})]}),(0,O.jsx)(`div`,{className:`nh-stats`,children:(0,O.jsx)(`div`,{className:`nh-stats-in`,children:pi.map((e,t)=>(0,O.jsxs)(`div`,{className:`nh-stat`,style:{animationDelay:`${900+t*75}ms`},children:[(0,O.jsx)(`span`,{className:`nh-si`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`30`,height:`30`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:e.icon})})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`span`,{className:`nh-sv`,children:e.v}),(0,O.jsx)(`span`,{className:`nh-sl`,children:e.l})]})]},e.v))})})]})}var hi=`
.nh{
  --gold:#E8A93C;
  --gold-dim:#C98F26;
  --void:#07070A;--paper:#F5F3ED;
  --ink:#14141A;--ink-2:#4A4740;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;

  /* ═══ TUNING ═══
     --bg-zoom     image height vs the hero. Above 100% gives --bg-y room.
     --bg-x        horizontal crop  (0% left … 100% right)
     --bg-y        vertical crop — LOWER number = image sits HIGHER
     --bg-shift    extra px slide to the right
     --scrim-max   darkness over the text side
     --person-x    founder's centre, % from the left   (desktop)
     --person-h    founder's height as a share of the hero (desktop)
     --person-w    horizontal squeeze; 1 = natural, .90 = slimmer
     --person-lum  founder's brightness
     --bar-h       px above the hero base (lower = further down)     */
  --bg-blur:1.2px;
  --bg-zoom:100%;
  --bg-x:52%;
  --bg-y:0%;
  --bg-dim:1.1;
  --bg-shift:210px;
  --scrim-max:.82;
  --person-x:53%;
  --person-h:88%;
  --person-w:.93;
  --person-lum:.72;
  --bar-h:20px;

  --p:0;
  position:relative;overflow:hidden;isolation:isolate;
  background:var(--void);color:var(--paper);font-family:var(--fh);
  min-height:100svh;display:flex;flex-direction:column;
}
.nh *{font-family:inherit;}

.nh-stack{position:absolute;inset:0;z-index:0;pointer-events:none;
  overflow:hidden;isolation:isolate;background:var(--void);}

/* ── background ── */
.nh-bg{position:absolute;top:-20px;bottom:-20px;
  left:calc(-20px + var(--bg-shift));right:calc(-20px - var(--bg-shift));
  background-image:url('/hero-bg.png');
  background-size:auto var(--bg-zoom);
  background-position:var(--bg-x) var(--bg-y);
  background-repeat:no-repeat;
  background-color:var(--void);
  filter:blur(var(--bg-blur)) saturate(1.24) contrast(1.08) brightness(var(--bg-dim));
  transform:scale(1.03) translateY(calc(var(--p) * 20px));
  animation:bgIn 1.6s cubic-bezier(.22,.7,.3,1) both;}
@keyframes bgIn{from{opacity:0;transform:scale(1.08)}to{opacity:1}}
.nh-bg.none{background-image:none;filter:none;left:0;right:0;
  background:radial-gradient(900px 600px at 72% 44%,rgba(232,169,60,.2),transparent 66%),var(--void);}

.nh-spark{position:absolute;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.8),rgba(232,169,60,0) 70%);}
.s1{width:6px;height:6px;left:72%;top:56%;animation:float1 11s ease-in-out infinite;}
.s2{width:4px;height:4px;left:84%;top:34%;animation:float2 14s ease-in-out infinite;}
.s3{width:8px;height:8px;left:91%;top:64%;animation:float1 17s ease-in-out 2s infinite;}
.s4{width:5px;height:5px;left:78%;top:18%;animation:float2 13s ease-in-out 1s infinite;}
@keyframes float1{0%,100%{transform:translate(0,0);opacity:.25}
  50%{transform:translate(14px,-34px);opacity:.8}}
@keyframes float2{0%,100%{transform:translate(0,0);opacity:.2}
  50%{transform:translate(-18px,-26px);opacity:.65}}

.nh-scrim{position:absolute;inset:0;
  background:linear-gradient(100deg,
      rgba(7,7,10,var(--scrim-max)) 0%,
      rgba(7,7,10,calc(var(--scrim-max) - .08)) 22%,
      rgba(7,7,10,.5) 38%,
      rgba(7,7,10,.14) 54%,
      rgba(7,7,10,0) 68%);}
.nh-veil{position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(7,7,10,.44),transparent 20%,transparent 64%,rgba(7,7,10,.86));}

/* ── founder (desktop: absolute) ── */
.nh-person-wrap{position:absolute;left:var(--person-x);
  bottom:var(--bar-h);height:var(--person-h);z-index:1;
  transform:translateX(-50%) translateY(calc(var(--p) * -18px)) scaleX(var(--person-w));
  transform-origin:bottom center;
  display:flex;align-items:flex-end;justify-content:center;pointer-events:none;}
.nh-glow{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);
  width:84%;height:56%;border-radius:50%;
  background:radial-gradient(circle,rgba(232,169,60,.16),transparent 68%);
  filter:blur(58px);animation:breathe 7s ease-in-out infinite;}
@keyframes breathe{0%,100%{opacity:.6;transform:translateX(-50%) scale(1)}
                   50%{opacity:.9;transform:translateX(-50%) scale(1.12)}}

.nh-person{position:relative;height:100%;width:auto;max-width:none;
  object-fit:contain;object-position:bottom;
  filter:brightness(var(--person-lum)) contrast(1.02) saturate(.94)
         drop-shadow(0 26px 54px rgba(0,0,0,.94));
  animation:pIn 1.3s cubic-bezier(.22,.7,.3,1) .35s both,
            sway 9s ease-in-out 1.7s infinite;}
@keyframes pIn{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
@keyframes sway{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}

/* ── copy ── */
.nh-in{position:relative;z-index:2;flex:1;width:100%;
  max-width:1400px;margin:0 auto;
  padding:clamp(30px,3.6vw,54px) clamp(28px,4vw,64px);
  display:flex;align-items:center;}
.nh-copy{max-width:min(560px,44%);}

.rv{display:block;opacity:0;animation:up .85s cubic-bezier(.22,.7,.3,1) both;}
.e1{animation-delay:.08s}.e2{animation-delay:.2s}.e3{animation-delay:.31s}
.e4{animation-delay:.42s}.e5{animation-delay:.58s}.e6{animation-delay:.72s}
@keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}

.nh-eyebrow{display:inline-flex !important;align-items:center;gap:9px;
  margin-bottom:clamp(14px,1.8vw,22px);
  font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--gold);}
.nh-eyebrow .dot{width:6px;height:6px;border-radius:50%;background:var(--gold);flex-shrink:0;}

.nh h1{margin:0;font-size:clamp(1.85rem,4vw,3.3rem);font-weight:800;
  line-height:1.12;letter-spacing:-.025em;color:#FFF;
  text-shadow:0 2px 26px rgba(0,0,0,.95);}
.nh h1 em{font-style:normal;font-weight:800;
  color:var(--gold);-webkit-text-fill-color:var(--gold);}

.nh-copy>p{margin:clamp(16px,2.2vw,26px) 0 0;max-width:430px;
  font-size:clamp(13.5px,1.05vw,15px);font-weight:400;line-height:1.7;
  color:#C4C0B8;text-shadow:0 1px 16px rgba(0,0,0,.95);}

.nh-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:clamp(20px,2.8vw,34px);}
.nh-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:clamp(12px,1.2vw,14px) clamp(22px,2.2vw,28px);border-radius:6px;
  font-size:12px;font-weight:700;letter-spacing:.02em;
  text-decoration:none;white-space:nowrap;border:1.5px solid transparent;
  transition:transform .28s,box-shadow .28s,color .28s,border-color .28s,background .28s;}
.nh-btn svg{transition:transform .28s;}
.nh-btn:hover svg{transform:translateX(3px);}
.nh-btn.fill{background:var(--gold);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.7);}
.nh-btn.fill:hover{background:#F2B84E;transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.85);}
.nh-btn.line{background:rgba(7,7,10,.35);color:#FFF;
  border-color:rgba(232,169,60,.7);backdrop-filter:blur(8px);}
.nh-btn.line:hover{border-color:var(--gold);color:var(--gold);
  background:rgba(232,169,60,.12);transform:translateY(-2px);}

/* ══ WHITE STAT BAR — 6 across, compact ══ */
.nh-stats{position:relative;z-index:4;flex-shrink:0;background:#FFF;
  box-shadow:0 -20px 50px -20px rgba(0,0,0,.6);}
.nh-stats-in{max-width:1400px;margin:0 auto;padding:0 clamp(18px,3vw,44px);
  display:grid;grid-template-columns:repeat(6,1fr);}
.nh-stat{display:flex;align-items:center;gap:11px;
  padding:clamp(14px,1.5vw,19px) clamp(8px,1vw,15px);
  border-right:1px solid rgba(20,20,26,.1);opacity:0;
  animation:up .8s cubic-bezier(.22,.7,.3,1) both;transition:background .3s;}
.nh-stat:last-child{border-right:none;}
.nh-stat:hover{background:rgba(232,169,60,.06);}
.nh-si{flex-shrink:0;color:var(--gold-dim);transition:transform .3s,color .3s;}
.nh-stat:hover .nh-si{transform:scale(1.08) rotate(-5deg);color:var(--gold);}
.nh-sv{display:block;font-size:clamp(16px,1.55vw,21px);font-weight:800;
  color:var(--ink);line-height:1.05;letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;}
.nh-sl{display:block;margin-top:2px;font-size:clamp(9.5px,.72vw,11px);
  font-weight:500;line-height:1.3;color:var(--ink-2);white-space:pre-line;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1300px){
  .nh{--person-x:53%;--person-h:84%;--bg-shift:150px;}
  .nh-copy{max-width:min(470px,47%);}
  .nh-si svg{width:26px;height:26px;}
  .nh-stat{gap:9px;}
}

/* ── tablet & mobile ── */
@media (max-width:1080px){
  .nh{
    --bg-zoom:135%;--bg-x:62%;--bg-y:4%;--bg-dim:.94;--bg-shift:0px;
    --scrim-max:.78;--person-w:.92;
    min-height:auto;
  }
  .nh-in{align-items:flex-end;gap:clamp(4px,1.2vw,14px);
    padding:clamp(26px,4.6vw,40px) clamp(14px,3vw,26px) 0;}
  .nh-copy{flex:1 1 46%;max-width:none;min-width:0;
    padding-bottom:clamp(18px,3.4vw,30px);}
  .nh-copy>p{max-width:none;}

  .nh-person-wrap{position:relative;left:auto;bottom:auto;
    flex:0 0 54%;height:auto;align-self:flex-end;max-width:54%;
    transform:scaleX(var(--person-w));transform-origin:bottom center;}
  .nh-person{height:auto;width:100%;
    max-height:min(72vh,620px);max-width:100%;object-fit:contain;
    animation:pIn 1.1s cubic-bezier(.22,.7,.3,1) .3s both;}
  .nh-glow{bottom:0;width:86%;height:52%;filter:blur(42px);}

  .nh-scrim{background:linear-gradient(104deg,
      rgba(7,7,10,.92) 0%,rgba(7,7,10,.76) 30%,
      rgba(7,7,10,.34) 56%,rgba(7,7,10,.1) 100%);}
  .nh-veil{background:linear-gradient(180deg,rgba(7,7,10,.42),transparent 24%,rgba(7,7,10,.82));}
  .nh-spark{display:none;}

  .nh-stats-in{grid-template-columns:repeat(3,1fr);}
  .nh-stat:nth-child(3n){border-right:none;}
  .nh-stat:nth-child(-n+3){border-bottom:1px solid rgba(20,20,26,.1);}
}

@media (max-width:760px){
  .nh{--bg-x:66%;}
  .nh-in{gap:2px;padding:20px 12px 0;}
  .nh h1{font-size:clamp(1.25rem,4.3vw,1.7rem);line-height:1.2;}
  .nh-eyebrow{font-size:9px;letter-spacing:.1em;gap:6px;margin-bottom:9px;}
  .nh-eyebrow .dot{width:5px;height:5px;}
  .nh-copy>p{font-size:12px;line-height:1.58;}
  .nh-acts{gap:7px;margin-top:14px;flex-direction:column;align-items:stretch;}
  .nh-btn{width:100%;padding:10px 14px;font-size:10.5px;}
  .nh-copy{flex:1 1 44%;padding-bottom:16px;}
  .nh-person-wrap{flex:0 0 56%;max-width:56%;}
  .nh-person{max-height:min(68vh,540px);}

  /* clean 2×3 grid */
  .nh-stats-in{grid-template-columns:repeat(2,1fr);
    padding:clamp(6px,2vw,12px) clamp(12px,4vw,20px);}
  .nh-stat{border-right:1px solid rgba(20,20,26,.09);
    border-bottom:1px solid rgba(20,20,26,.09);
    padding:15px 10px;gap:11px;}
  .nh-stat:nth-child(2n){border-right:none;}
  .nh-stat:nth-last-child(-n+2){border-bottom:none;}
  .nh-si svg{width:26px;height:26px;}
  .nh-sv{font-size:19px;}
  .nh-sl{font-size:10.5px;margin-top:3px;}
}

@media (max-width:520px){
  .nh{--bg-x:70%;--person-w:.91;}
  .nh-in{padding:16px 10px 0;}
  .nh h1{font-size:clamp(1.05rem,5vw,1.4rem);letter-spacing:-.02em;}
  .nh-copy>p{font-size:11px;line-height:1.55;margin-top:10px;}
  .nh-acts{margin-top:12px;}
  .nh-btn{padding:9px 11px;font-size:10px;}
  .nh-copy{flex:1 1 42%;padding-bottom:14px;}
  .nh-person-wrap{flex:0 0 58%;max-width:58%;}
  .nh-person{max-height:min(64vh,470px);}
  .nh-stat{padding:13px 8px;gap:9px;}
  .nh-si svg{width:23px;height:23px;}
  .nh-sv{font-size:17px;}
  .nh-sl{font-size:9.5px;}
}

@media (max-width:380px){
  .nh h1{font-size:.98rem;}
  .nh-copy>p{display:none;}
  .nh-person{max-height:min(58vh,400px);}
  .nh-stats-in{grid-template-columns:1fr;}
  .nh-stat{border-right:none;padding:12px 6px;}
  .nh-stat:last-child{border-bottom:none;}
}

@media (max-height:760px) and (min-width:1081px){
  .nh h1{font-size:clamp(1.75rem,3.3vw,2.6rem);}
  .nh-copy>p{display:none;}
  .nh{--person-h:80%;}
}

@media (prefers-reduced-motion:reduce){
  .rv,.nh-person,.nh-stat,.nh-bg{opacity:1;animation:none;}
  .nh-glow,.nh-spark{animation:none;}
  .nh-bg{transform:scale(1.03);}
}
`,gi=`Rohit Jain`,_i=`/founder-portrait.png`,vi=[`Entrepreneur`,`Investor`,`Business Consultant`,`Trading Mentor`],yi=[{v:`10+`,l:`Years of market experience`,d:`Indian equities and forex`},{v:`30+`,l:`Business associations`,d:`Worked with, consulted or invested`},{v:`2×`,l:`TEDx performer`,d:`Ideas shared on the TEDx stage`},{v:`2.6M+`,l:`Digital community`,d:`Across social platforms`}],bi=[`Technical Analysis`,`Price Action`,`Market Structure`,`Risk Management`,`Trading Psychology`,`Futures & Options`,`Gold & Currency Pairs`,`Capital Management`,`Business Consulting`,`Import–Export`],xi=[{img:`/founder-1.JPG`,kicker:`From learning the market`,title:`to building a trading community`,body:`What started with a curious mind and a passion for the financial markets has grown into years of experience, research and real market learning.`},{img:`/founder-2.JPG`,kicker:`Ten years`,title:`of live market experience`,body:`Every strategy taught has been traded with real capital first. The wins and the losses both shaped the framework we teach today.`},{img:`/founder-3.JPG`,kicker:`Teaching across`,title:`India, the UAE and beyond`,body:`Students across multiple regions, all working from the same system — one approach, applied the same way every time.`}],M={arrow:`M5 12h13M12 5l7 7-7 7`,book:`M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5A2.5 2.5 0 0 0 4 20.5zM4 19.5V4.5`,play:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5l6 3.5-6 3.5z`,cpu:`M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M6 6h12v12H6zM10 10h4v4h-4z`,users:`M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8`,quote:`M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13h6V7zM9 13c0 2.8-1.6 4.6-4 5M21 7h-3.5A2.5 2.5 0 0 0 15 9.5V13h6V7zM21 13c0 2.8-1.6 4.6-4 5`,chev:`M6 9l6 6 6-6`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,left:`M15 6l-6 6 6 6`,right:`M9 6l6 6-6 6`,seed:`M12 21v-7M12 14c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6zM12 14c0-3.9 3.1-7 7-7 0 3.9-3.1 7-7 7z`,target:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z`,bank:`M3 10h18M4 10v9M9 10v9M15 10v9M20 10v9M2 21h20M12 2.5L21.5 8h-19z`,globe:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3z`,peak:`M2 20h20L14.5 6l-3.2 6-2-3z`,flag:`M5 21V4M5 4h11l-2 3.5L16 11H5`,star:`M12 2.6l2.85 5.9 6.45.92-4.67 4.5 1.11 6.4L12 17.3l-5.74 3.02 1.11-6.4L2.7 9.42l6.45-.92z`,check:`M20 6L9 17l-5-5`,trophy:`M8 21h8M12 17.5V21M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 5H4a2.5 2.5 0 0 0 2.5 4.5M17.5 5H20a2.5 2.5 0 0 1-2.5 4.5`,shield:`M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4`,brain:`M9.5 3A3.5 3.5 0 0 0 6 6.5v.6A3 3 0 0 0 4 10a3 3 0 0 0 1 2.2A3 3 0 0 0 6 17a3.5 3.5 0 0 0 3.5 3.5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM14.5 3A3.5 3.5 0 0 1 18 6.5v.6a3 3 0 0 1 2 2.9 3 3 0 0 1-1 2.2 3 3 0 0 1-1 4.8 3.5 3.5 0 0 1-3.5 3.5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2z`,scale:`M12 3v18M7 21h10M12 6L5 9l3.5 5L12 9l3.5 5L19 9z`,eye:`M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z`,refresh:`M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6`,chat:`M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`,spark:`M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z`},N=({d:e,size:t=22,fill:n=`none`,sw:r=1.6})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:n,stroke:n===`none`?`currentColor`:`none`,strokeWidth:r,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})}),Si=[{y:`2016`,t:`The Beginning`,d:`Rohit Jain began his journey in financial markets with curiosity, limited resources, and a strong desire to understand how markets operate. The early stage involved extensive observation, self-learning, and practical experimentation.`,icon:M.seed,img:`/journey-1.png`,x:8.33,node:12},{y:`2017`,t:`Building the Foundation`,d:`He started studying charts, price action, market structure, order types, and trading behaviour more seriously. Long hours of learning and regular market participation helped him develop a stronger foundation.`,icon:M.book,img:`/journey-2.png`,x:25,node:18},{y:`2019`,t:`Lessons Through Experience`,d:`Profits, losses, mistakes, and changing market conditions taught him that trading success depends on much more than finding an entry.`,icon:M.target,img:`/journey-3.png`,x:41.67,node:27},{y:`2021`,t:`Sharing Knowledge`,d:`After gaining years of practical experience, Rohit began sharing his knowledge with a growing group of aspiring traders. His objective was to simplify complex trading concepts and help beginners avoid common mistakes.`,icon:M.users,img:`/journey-4.png`,x:58.33,node:38.5},{y:`2023`,t:`Building the Academy`,d:`Rohit established Nishkam Trading Academy to create a structured learning ecosystem for Indian stock-market and forex traders. The academy brought education, mentoring, research, and community learning together under one platform.`,icon:M.bank,img:`/journey-5.png`,x:75,node:54},{y:`2026`,t:`Expanding the Mission`,d:`The academy continued expanding its educational programs, online learning sessions, trading resources, community support, and market-focused initiatives for students from India, the UAE, and other regions.`,icon:M.globe,img:null,x:91.67,node:74}],Ci=[{n:`01`,y:`2020`,t1:`EXCELLENCE`,t3:`IN TRADING`,body:`Presented in recognition of outstanding knowledge, discipline and consistent performance in financial markets, along with a valuable contribution to trading education and mentorship.`,quote:`Successful trading is built on discipline, patience and responsible risk management.`,img:`/award-1.JPG`},{n:`02`,y:`2021`,t1:`EMERGING`,t2:`ENTREPRENEUR`,t3:`AWARD`,body:`Honoured for demonstrating an innovative entrepreneurial vision, building impactful ventures and inspiring aspiring entrepreneurs to transform their ideas into successful businesses.`,quote:`Entrepreneurship is about creating opportunities, solving problems and empowering others to grow.`,img:`/award-5.JPG`},{n:`03`,y:`2022`,t1:`BUSINESS`,t2:`LEADERSHIP`,t3:`AWARD`,body:`Recognised for exceptional business leadership, strategic thinking and contributions to the growth of multiple ventures across trading, consulting and international business.`,quote:`True leadership is measured by the value we create and the people we empower.`,img:`/award-3.JPG`},{n:`04`,y:`2023`,t1:`EXCELLENCE IN MENTORSHIP`,body:`Presented in recognition of dedicated mentorship and commitment to providing practical financial and business education to traders, entrepreneurs and aspiring professionals.`,quote:`Knowledge becomes powerful when it is shared with the purpose of helping others succeed.`,org:`Awarding body`,img:`/award-4.JPG`},{n:`05`,y:`2024`,t1:`CHAMPIONS`,t2:`OF CHANGE`,t3:`AWARD`,body:`Rohit Jain was honoured with the prestigious Champions of Change Award at Kushabhau Thakre Hall, Bhopal, in recognition of his dedicated contribution to social service, entrepreneurship and startup development.`,quote:`Empowering entrepreneurs and serving society are essential steps towards building a stronger and self-reliant India.`,org:`Presented by the Honourable Governor of Madhya Pradesh, Shri Mangubhai C. Patel`,img:`/award-5.jpeg`}],wi=[{icon:M.target,v:`10+`,t:`Years of Market Experience`,d:`More than a decade of practical exposure to Indian and international financial markets.`},{icon:M.bank,v:`30+`,t:`Business Associations`,d:`Working with, consulting or investing across more than thirty companies and ventures.`},{icon:M.users,v:`2×`,t:`TEDx Performer`,d:`Recognised for sharing ideas and experience through the TEDx platform on two occasions.`},{icon:M.globe,v:`2.6M+`,t:`Digital Community`,d:`A large online audience built through business, education and financial-market content.`}],Ti=[{icon:M.book,t:`Knowledge`,d:`We believe every trading decision should begin with proper education and market understanding.`},{icon:M.scale,t:`Discipline`,d:`A good strategy produces results only when it is followed with patience and consistency.`},{icon:M.shield,t:`Risk Management`,d:`Capital protection is more important than chasing quick profits.`},{icon:M.eye,t:`Transparency`,d:`Trading involves financial risk. We communicate both its opportunities and realities responsibly.`},{icon:M.users,t:`Community`,d:`Students learn faster when they are supported by mentors and a serious learning community.`},{icon:M.refresh,t:`Continuous Improvement`,d:`Markets continuously evolve. Therefore, traders must keep learning, analysing, and adapting.`}],Ei=[{icon:M.target,t:`Practical Market Education`,d:`Our programs focus on the application of concepts rather than theory alone.`},{icon:M.seed,t:`Beginner-Friendly Learning`,d:`Complex financial concepts are explained in simple and understandable language.`},{icon:M.trophy,t:`Experienced Mentorship`,d:`Learn from more than 10 years of practical market experience.`},{icon:M.shield,t:`Risk-First Approach`,d:`Students are taught to protect capital, control risk, and avoid emotionally driven decisions.`},{icon:M.globe,t:`Indian and Global Markets`,d:`The academy covers Indian equities, forex, gold, currency pairs, and broader market concepts.`},{icon:M.brain,t:`Trading Psychology`,d:`We help students understand fear, greed, overtrading, revenge trading, and other emotional challenges.`},{icon:M.chat,t:`Community Support`,d:`Students become part of a learning community where they can receive updates, guidance, and educational support.`},{icon:M.cpu,t:`Technology and Trading Tools`,d:`The academy works on market-research resources and technology-based tools designed to support analysis and informed decision-making.`}],Di=[{n:`Rahul Mehta`,r:`Student · 2023 cohort`,loc:`Delhi`,s:5,q:`The risk module alone changed how I trade. I stopped blowing accounts within two months — not because I found better entries, but because I finally had rules I'd follow on a bad day.`},{n:`Priya Sharma`,r:`Student · 2024 cohort`,loc:`Mumbai`,s:5,q:`First place I've seen a teacher show their losing trades. That's what made me trust everything else in the programme.`},{n:`Arjun Kapoor`,r:`Sub IB partner`,loc:`Dubai`,s:5,q:`Payouts are clear and on time. No chasing, no surprises buried in the reporting. As a partner that's all I actually need.`},{n:`Sneha Iyer`,r:`Student · 2023 cohort`,loc:`Bengaluru`,s:5,q:`I came in having never placed a trade. The first modules assume exactly that, so I never felt like I was catching up to everyone else.`},{n:`Vikram Singh`,r:`Advanced track`,loc:`London`,s:5,q:`The algo isn't a black box. Every rule it follows was taught in class first, so I can audit why it did what it did. That transparency is rare.`},{n:`Ananya Desai`,r:`Student · 2024 cohort`,loc:`Pune`,s:5,q:`Four hours a week alongside a full-time job. The recorded sessions meant the schedule bent around me instead of the other way round.`},{n:`Karan Malhotra`,r:`Student · 2022 cohort`,loc:`Dubai`,s:5,q:`Two years in and I still use the trade journal template from the early modules every single session. Simple thing, enormous difference.`},{n:`Meera Nair`,r:`Student · 2024 cohort`,loc:`Kochi`,s:5,q:`No signals, no hype, no promises of monthly returns. After three other courses that sold exactly that, this was the one that actually taught me something.`},{n:`Rohan Gupta`,r:`Sub IB partner`,loc:`Jaipur`,s:5,q:`The referral structure is clear and written down. I knew what to expect before I sent a single person their way.`},{n:`Aisha Khan`,r:`Student · 2023 cohort`,loc:`Dubai`,s:5,q:`The live sessions are the real value. Watching charts read in real time, including the setups that didn't work out, taught me more than any recording could.`},{n:`Sameer Joshi`,r:`Advanced track`,loc:`Ahmedabad`,s:5,q:`I'd been trading five years and still learned things in the psychology module I'd never had anyone articulate properly before.`},{n:`Divya Reddy`,r:`Student · 2025 cohort`,loc:`Hyderabad`,s:5,q:`Asked for a refund in week one because I panicked. They processed it without a single push-back — then I re-enrolled a month later. That's why I trust them.`}],Oi=[{icon:M.book,t:`Free Trading Education`,d:`Beginner-friendly sessions covering the fundamentals of Indian and international financial markets.`},{icon:M.play,t:`Live-Market Learning`,d:`Practical explanations using real charts and current conditions, for educational purposes.`},{icon:M.cpu,t:`Trading Tools & Resources`,d:`Selected analytical tools and structured materials developed from practical market experience.`},{icon:M.users,t:`Sub-IB Partnership`,d:`Partnership opportunities for educators, creators and community leaders, subject to broker terms.`}];function ki(){let e=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let t=e.current?.querySelectorAll(`[data-rv]`);if(!t?.length)return;let n=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),n.unobserve(e.target))}),{threshold:.06,rootMargin:`0px 0px -50px 0px`});return t.forEach(e=>n.observe(e)),()=>n.disconnect()},[]),e}function Ai({items:e,reverse:t,dur:n}){let r=(e,t,n)=>(0,O.jsxs)(`article`,{className:`ts-card`,"aria-hidden":n===`b`,children:[(0,O.jsx)(`span`,{className:`ts-mark`,"aria-hidden":`true`,children:`”`}),(0,O.jsx)(`div`,{className:`ts-stars`,"aria-label":`${e.s} out of 5`,children:Array.from({length:e.s}).map((e,t)=>(0,O.jsx)(N,{d:M.star,size:13,fill:`currentColor`},t))}),(0,O.jsx)(`p`,{className:`ts-q`,children:e.q}),(0,O.jsxs)(`div`,{className:`ts-who`,children:[(0,O.jsx)(`span`,{className:`ts-av`,children:e.n.charAt(0)}),(0,O.jsxs)(`div`,{className:`ts-meta`,children:[(0,O.jsxs)(`strong`,{children:[e.n,(0,O.jsx)(`i`,{className:`ts-tick`,title:`Verified student`,children:(0,O.jsx)(N,{d:M.check,size:9,sw:3.2})})]}),(0,O.jsxs)(`span`,{children:[e.r,` · `,e.loc]})]})]})]},`${n}-${e.n}-${t}`);return(0,O.jsx)(`div`,{className:`ts-row`+(t?` rev`:``),children:(0,O.jsxs)(`div`,{className:`ts-track`,style:{"--dur":n},children:[e.map((e,t)=>r(e,t,`a`)),e.map((e,t)=>r(e,t,`b`))]})})}function ji(){let e=ki(),[t,n]=(0,_.useState)(0),[r,i]=(0,_.useState)(!1),[a,o]=(0,_.useState)(0),[s,c]=(0,_.useState)(!1),[l,u]=(0,_.useState)({});(0,_.useEffect)(()=>{if(r||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=setTimeout(()=>n(e=>(e+1)%xi.length),6e3);return()=>clearTimeout(e)},[t,r]),(0,_.useEffect)(()=>{if(s||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=setTimeout(()=>o(e=>(e+1)%Ci.length),7e3);return()=>clearTimeout(e)},[a,s]);let d=e=>{n((e+xi.length)%xi.length),i(!0)},f=e=>{o((e+Ci.length)%Ci.length),c(!0)},p=e=>u(t=>({...t,[e]:!0}));return(0,O.jsxs)(`div`,{className:`nk`,ref:e,children:[(0,O.jsx)(`style`,{children:Mi}),(0,O.jsx)(mi,{}),(0,O.jsxs)(`section`,{className:`fp`,children:[(0,O.jsx)(`span`,{className:`fp-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fp-in`,children:[(0,O.jsxs)(`div`,{className:`fp-media`,"data-rv":!0,children:[(0,O.jsxs)(`div`,{className:`fp-frame`,children:[!l.portrait&&(0,O.jsx)(`img`,{src:_i,alt:gi,onError:()=>p(`portrait`)}),(0,O.jsx)(`span`,{className:`fp-vig`,"aria-hidden":`true`})]}),(0,O.jsx)(`span`,{className:`fp-ring`,"aria-hidden":`true`}),(0,O.jsxs)(`span`,{className:`fp-badge b1`,children:[(0,O.jsx)(`b`,{children:`10+`}),(0,O.jsxs)(`i`,{children:[`Years in`,(0,O.jsx)(`br`,{}),`the markets`]})]}),(0,O.jsxs)(`span`,{className:`fp-badge b2`,children:[(0,O.jsx)(`b`,{children:`2.6M+`}),(0,O.jsxs)(`i`,{children:[`Community`,(0,O.jsx)(`br`,{}),`worldwide`]})]})]}),(0,O.jsxs)(`div`,{className:`fp-txt`,"data-rv":!0,style:{transitionDelay:`90ms`},children:[(0,O.jsx)(`span`,{className:`fp-kick`,children:`Meet the Founder`}),(0,O.jsx)(`h2`,{children:gi}),(0,O.jsx)(`div`,{className:`fp-roles`,children:vi.map(e=>(0,O.jsx)(`span`,{className:`fp-role`,children:e},e))}),(0,O.jsx)(`p`,{className:`fp-lead`,children:`Founder of Nishkam Trading Academy, with over a decade of experience across Indian equities and the forex market — through different cycles, changing conditions, profitable phases and difficult setbacks.`}),(0,O.jsx)(`p`,{children:`Those real-market experiences shaped his understanding of trading and became the foundation of everything the academy teaches. His belief is simple: successful trading isn't luck, excitement or random tips. It takes knowledge, patience, discipline, emotional control, proper risk management and continuous learning.`}),(0,O.jsx)(`p`,{children:`Beyond the markets, Rohit has worked with and invested in more than thirty companies across consulting, international trade, import–export, digital education and community development. As a two-time TEDx performer with a community of over 2.6 million people, he uses that reach to educate rather than to sell.`}),(0,O.jsxs)(`figure`,{className:`fp-quote`,children:[(0,O.jsx)(`span`,{className:`fp-qm`,"aria-hidden":`true`,children:(0,O.jsx)(N,{d:M.quote,size:18})}),(0,O.jsx)(`blockquote`,{children:`Trading is not a shortcut to success. It is a professional skill that must be developed through knowledge, discipline, patience and responsible risk management.`})]}),(0,O.jsx)(`div`,{className:`fp-tags`,children:bi.map(e=>(0,O.jsx)(`span`,{className:`fp-tag`,children:e},e))}),(0,O.jsxs)(`div`,{className:`fp-acts`,children:[(0,O.jsxs)(D,{to:`/contact`,className:`btn gold`,children:[`Read my full story `,(0,O.jsx)(N,{d:M.arrow,size:15})]}),(0,O.jsx)(D,{to:`/free-learning`,className:`btn line dark`,children:`Start learning free`})]})]})]}),(0,O.jsx)(`div`,{className:`fp-stats`,children:yi.map((e,t)=>(0,O.jsxs)(`div`,{className:`fp-stat`,"data-rv":!0,style:{transitionDelay:`${t*90}ms`},children:[(0,O.jsx)(`b`,{children:e.v}),(0,O.jsx)(`strong`,{children:e.l}),(0,O.jsx)(`span`,{children:e.d})]},e.l))})]}),(0,O.jsxs)(`section`,{className:`fd`,children:[(0,O.jsx)(`span`,{className:`fd-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`fd-in`,children:[(0,O.jsxs)(`div`,{className:`fd-left`,"data-rv":!0,children:[(0,O.jsxs)(`div`,{className:`fd-frame`,children:[xi.map((e,n)=>!l[`f${n}`]&&(0,O.jsx)(`img`,{src:e.img,alt:``,className:`fd-img`+(n===t?` on`:``),onError:()=>p(`f${n}`)},e.img)),(0,O.jsx)(`span`,{className:`fd-corner tl`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`fd-corner br`,"aria-hidden":`true`}),(0,O.jsxs)(`span`,{className:`fd-count`,children:[(0,O.jsx)(`b`,{children:String(t+1).padStart(2,`0`)}),(0,O.jsx)(`i`,{children:`/`}),String(xi.length).padStart(2,`0`)]})]}),(0,O.jsx)(`div`,{className:`fd-thumbs`,children:xi.map((e,n)=>(0,O.jsx)(`button`,{className:`fd-thumb`+(n===t?` on`:``),onClick:()=>d(n),"aria-label":`View photo ${n+1}`,children:!l[`f${n}`]&&(0,O.jsx)(`img`,{src:e.img,alt:``,onError:()=>p(`f${n}`)})},e.img))})]}),(0,O.jsxs)(`div`,{className:`fd-right`,"data-rv":!0,style:{transitionDelay:`90ms`},children:[(0,O.jsx)(`span`,{className:`fd-kick`,children:`Our story`}),(0,O.jsxs)(`h2`,{children:[`From personal experience`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`to a learning community`})]}),(0,O.jsx)(`div`,{className:`fd-stage`,children:xi.map((e,n)=>(0,O.jsxs)(`div`,{className:`fd-slide`+(n===t?` on`:``),children:[(0,O.jsxs)(`h3`,{children:[e.kicker,` `,(0,O.jsx)(`span`,{children:e.title})]}),(0,O.jsx)(`p`,{children:e.body})]},e.img))}),(0,O.jsx)(`div`,{className:`fd-bar`,"aria-hidden":`true`,children:(0,O.jsx)(`i`,{className:r?`hold`:``},t)}),(0,O.jsxs)(`div`,{className:`fd-nav`,children:[(0,O.jsx)(`button`,{className:`fd-arrow`,onClick:()=>d(t-1),"aria-label":`Previous`,children:(0,O.jsx)(N,{d:M.left,size:16})}),(0,O.jsx)(`button`,{className:`fd-arrow`,onClick:()=>d(t+1),"aria-label":`Next`,children:(0,O.jsx)(N,{d:M.right,size:16})}),(0,O.jsx)(`span`,{className:`fd-nav-line`})]}),(0,O.jsxs)(`div`,{className:`fd-pillars`,children:[(0,O.jsx)(`span`,{className:`fd-pillars-l`,children:`Built on four pillars`}),(0,O.jsx)(`div`,{className:`fd-pillar-row`,children:[`Market Knowledge`,`Risk Management`,`Trading Psychology`,`Disciplined Execution`].map(e=>(0,O.jsxs)(`span`,{className:`fd-pillar`,children:[(0,O.jsx)(N,{d:M.check,size:12,sw:2.6}),e]},e))})]})]})]})]}),(0,O.jsxs)(`section`,{className:`jn`,children:[(0,O.jsx)(`span`,{className:`jn-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`jn-head`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`jn-kick`,children:`— My journey —`}),(0,O.jsxs)(`h2`,{children:[`From a Curious Mind to a`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`Purpose Driven Mission`})]}),(0,O.jsxs)(`p`,{children:[`A journey of learning, unlearning and relentless execution.`,(0,O.jsx)(`br`,{}),`Every step has shaped the way we trade and teach today.`]})]}),(0,O.jsxs)(`div`,{className:`jn-scene`,children:[(0,O.jsx)(`div`,{className:`jn-mount`,"aria-hidden":`true`}),(0,O.jsx)(`div`,{className:`jn-row jn-text`,children:Si.map((e,t)=>(0,O.jsxs)(`div`,{className:`jn-cell`,"data-rv":!0,style:{transitionDelay:`${t*70}ms`},children:[(0,O.jsx)(`span`,{className:`jn-y`,children:e.y}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.y))}),(0,O.jsxs)(`div`,{className:`jn-band`,children:[(0,O.jsxs)(`svg`,{className:`jn-curve`,viewBox:`0 0 100 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[(0,O.jsx)(`defs`,{children:(0,O.jsxs)(`linearGradient`,{id:`jnLine`,x1:`0`,y1:`1`,x2:`1`,y2:`0`,children:[(0,O.jsx)(`stop`,{offset:`0%`,stopColor:`#7C5B12`}),(0,O.jsx)(`stop`,{offset:`42%`,stopColor:`#D89B31`}),(0,O.jsx)(`stop`,{offset:`100%`,stopColor:`#FFE7B0`})]})}),(0,O.jsx)(`path`,{className:`jn-path`,d:`M0,90 C10,88.5 18,86 28,81 C40,75 50,68 62,58 C74,48 84,36 92,26 C95,21 98,15 100,10`,fill:`none`,stroke:`url(#jnLine)`,strokeWidth:`1.5`,vectorEffect:`non-scaling-stroke`,strokeLinecap:`round`})]}),(0,O.jsx)(`span`,{className:`jn-tip`,"aria-hidden":`true`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`30`,height:`30`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,O.jsx)(`path`,{d:`M5 19L19 5M9 5h10v10`})})}),Si.map((e,t)=>(0,O.jsx)(`span`,{className:`jn-stem`,"aria-hidden":`true`,"data-rv":!0,style:{left:`${e.x}%`,height:`${e.node}%`,transitionDelay:`${300+t*110}ms`}},`s`+e.y)),Si.map((e,t)=>(0,O.jsx)(`span`,{className:`jn-node`,"data-rv":!0,style:{left:`${e.x}%`,bottom:`${e.node}%`,transitionDelay:`${240+t*110}ms`},children:(0,O.jsx)(`span`,{className:`jn-ring`,children:(0,O.jsx)(N,{d:e.icon,size:20})})},e.y))]}),(0,O.jsx)(`div`,{className:`jn-row jn-photos`,children:Si.map((e,t)=>(0,O.jsx)(`div`,{className:`jn-cell`,children:e.img!==null&&(0,O.jsx)(`div`,{className:`jn-shot`+(l[`j${t}`]?` ph`:``),"data-rv":!0,style:{transitionDelay:`${400+t*80}ms`},children:!l[`j${t}`]&&(0,O.jsx)(`img`,{src:e.img,alt:``,onError:()=>p(`j${t}`)})})},e.y))})]}),(0,O.jsxs)(`div`,{className:`jn-mob`,children:[(0,O.jsx)(`div`,{className:`jn-mtrack`,"aria-hidden":`true`,children:(0,O.jsx)(`span`,{className:`jn-mline`})}),Si.map((e,t)=>(0,O.jsxs)(`article`,{className:`jn-mstep`+(t===Si.length-1?` last`:``),"data-rv":!0,style:{transitionDelay:`${t*80}ms`},children:[(0,O.jsx)(`span`,{className:`jn-mnode`,"aria-hidden":`true`,children:(0,O.jsx)(N,{d:e.icon,size:17})}),(0,O.jsxs)(`div`,{className:`jn-mcard`,children:[(0,O.jsxs)(`div`,{className:`jn-mtop`,children:[(0,O.jsx)(`span`,{className:`jn-my`,children:e.y}),(0,O.jsxs)(`span`,{className:`jn-mcount`,children:[String(t+1).padStart(2,`0`),(0,O.jsxs)(`i`,{children:[`/`,String(Si.length).padStart(2,`0`)]})]})]}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]})]},e.y)),(0,O.jsxs)(`div`,{className:`jn-mmark end`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`jn-mmark-peak`,"aria-hidden":`true`,children:(0,O.jsx)(N,{d:M.peak,size:16})}),(0,O.jsx)(`span`,{className:`jn-mmark-t gold`,children:`The mission continues`})]})]}),(0,O.jsxs)(`figure`,{className:`jn-quote`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`jn-qm`,children:(0,O.jsx)(N,{d:M.quote,size:22})}),(0,O.jsx)(`blockquote`,{children:`“The markets reward patience, discipline and continuous learning. My journey is proof that anyone can transform their future with the right mindset.”`})]})]}),(0,O.jsx)(`section`,{className:`ach`,children:(0,O.jsxs)(`div`,{className:`wrap`,children:[(0,O.jsxs)(`header`,{className:`head`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`tag`,children:`Achievements`}),(0,O.jsxs)(`h2`,{children:[`Experience, education `,(0,O.jsx)(`em`,{children:`and community`})]}),(0,O.jsx)(`p`,{children:`A journey combining entrepreneurship, market experience, business leadership and public speaking.`})]}),(0,O.jsx)(`div`,{className:`ach-grid`,children:wi.map((e,t)=>(0,O.jsxs)(`article`,{className:`ach-c`,"data-rv":!0,style:{transitionDelay:`${t*90}ms`},children:[(0,O.jsx)(`span`,{className:`ach-i`,children:(0,O.jsx)(N,{d:e.icon,size:21})}),(0,O.jsx)(`b`,{children:e.v}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.t))}),(0,O.jsxs)(`figure`,{className:`ach-quote`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`ach-qm`,children:(0,O.jsx)(N,{d:M.quote,size:18})}),(0,O.jsx)(`blockquote`,{children:`The most meaningful recognition comes from the people whose lives improve through your knowledge.`}),(0,O.jsxs)(`figcaption`,{children:[gi,` · Founder`]})]})]})}),(0,O.jsxs)(`section`,{className:`aw2`,onMouseEnter:()=>c(!0),children:[(0,O.jsx)(`span`,{className:`aw2-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`aw2-head`,children:[(0,O.jsxs)(`span`,{className:`aw2-kick`,children:[(0,O.jsx)(N,{d:M.trophy,size:13}),`Recognition`]}),(0,O.jsxs)(`h2`,{children:[`Awards & `,(0,O.jsx)(`em`,{children:`honours`})]})]}),(0,O.jsxs)(`div`,{className:`aw2-main`,children:[(0,O.jsxs)(`div`,{className:`aw2-media`,children:[Ci.map((e,t)=>!l[`a${t}`]&&(0,O.jsx)(`img`,{src:e.img,alt:``,className:`aw2-img`+(t===a?` on`:``),onError:()=>p(`a${t}`)},e.n)),(0,O.jsx)(`span`,{className:`aw2-scrim`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`aw2-frame`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`aw2-sig`,children:[(0,O.jsx)(`span`,{className:`aw2-sig-n`,children:gi}),(0,O.jsx)(`span`,{className:`aw2-sig-r`,children:`Founder & Mentor`})]})]}),(0,O.jsxs)(`div`,{className:`aw2-copy`,children:[(0,O.jsxs)(`div`,{className:`aw2-top`,children:[(0,O.jsx)(`span`,{className:`aw2-ghost`,children:Ci[a].n},`g`+a),(0,O.jsxs)(`div`,{className:`aw2-meta`,children:[(0,O.jsx)(`span`,{className:`aw2-year`,children:Ci[a].y},`y`+a),(0,O.jsxs)(`span`,{className:`aw2-count`,children:[(0,O.jsx)(`b`,{children:Ci[a].n}),` /`,` `,String(Ci.length).padStart(2,`0`)]})]})]}),(0,O.jsx)(`div`,{className:`aw2-stage`,children:Ci.map((e,t)=>(0,O.jsxs)(`div`,{className:`aw2-slide`+(t===a?` on`:``),children:[(0,O.jsxs)(`h3`,{children:[e.t1,(0,O.jsx)(`br`,{}),e.t2,` `,(0,O.jsx)(`em`,{children:e.t3})]}),e.org&&(0,O.jsxs)(`span`,{className:`aw2-org`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),e.org]}),(0,O.jsx)(`p`,{children:e.body}),(0,O.jsxs)(`blockquote`,{children:[(0,O.jsx)(N,{d:M.quote,size:16}),(0,O.jsxs)(`span`,{children:[`“`,e.quote,`”`]})]})]},e.n))})]})]}),(0,O.jsx)(`button`,{className:`aw2-arrow prev`,onClick:()=>f(a-1),"aria-label":`Previous award`,children:(0,O.jsx)(N,{d:M.left,size:18})}),(0,O.jsx)(`button`,{className:`aw2-arrow next`,onClick:()=>f(a+1),"aria-label":`Next award`,children:(0,O.jsx)(N,{d:M.right,size:18})}),(0,O.jsx)(`div`,{className:`aw2-strip`,children:Ci.map((e,t)=>(0,O.jsxs)(`button`,{className:`aw2-card`+(t===a?` on`:``),onClick:()=>f(t),"aria-label":`Award ${e.n}`,children:[(0,O.jsx)(`span`,{className:`aw2-card-img`,children:!l[`a${t}`]&&(0,O.jsx)(`img`,{src:e.img,alt:``,onError:()=>p(`a${t}`)})}),(0,O.jsxs)(`span`,{className:`aw2-card-txt`,children:[(0,O.jsx)(`span`,{className:`aw2-card-n`,children:e.y}),(0,O.jsxs)(`span`,{className:`aw2-card-t`,children:[e.t1,` `,e.t2]}),(0,O.jsx)(`span`,{className:`aw2-card-d`,children:e.short})]})]},e.n))})]}),(0,O.jsxs)(`section`,{className:`val`,children:[(0,O.jsx)(`span`,{className:`val-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`wrap`,children:[(0,O.jsxs)(`header`,{className:`head center-d`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`tag`,children:`Our core values`}),(0,O.jsxs)(`h2`,{children:[`Knowledge before capital.`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`Discipline before profit.`})]})]}),(0,O.jsx)(`div`,{className:`val-grid`,children:Ti.map((e,t)=>(0,O.jsxs)(`article`,{className:`val-c`,"data-rv":!0,style:{transitionDelay:`${t*70}ms`},children:[(0,O.jsx)(`span`,{className:`val-n`,children:String(t+1).padStart(2,`0`)}),(0,O.jsx)(`span`,{className:`val-i`,children:(0,O.jsx)(N,{d:e.icon,size:20})}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.t))}),(0,O.jsxs)(`div`,{className:`val-mv`,children:[(0,O.jsxs)(`div`,{className:`val-mv-c`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`val-mv-l`,children:`Our mission`}),(0,O.jsx)(`p`,{children:`To create informed, disciplined and responsible market participants by delivering practical trading education in a simple and understandable format — moving students away from gambling-based decisions, random tips, unrealistic expectations and emotionally driven trading.`})]}),(0,O.jsxs)(`div`,{className:`val-mv-c`,"data-rv":!0,style:{transitionDelay:`90ms`},children:[(0,O.jsx)(`span`,{className:`val-mv-l`,children:`Our vision`}),(0,O.jsx)(`p`,{children:`To build a trusted global learning community where individuals can access practical market education, professional mentorship, modern trading resources and long-term support — empowering traders to make their own informed financial decisions.`})]})]})]})]}),(0,O.jsxs)(`section`,{className:`wc`,children:[(0,O.jsx)(`span`,{className:`wc-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`wrap`,children:[(0,O.jsxs)(`header`,{className:`head center-d`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`tag`,children:`Why choose us`}),(0,O.jsxs)(`h2`,{children:[`Eight reasons students `,(0,O.jsx)(`em`,{children:`stay`})]}),(0,O.jsx)(`p`,{children:`Practical education, taught in plain language, with risk placed ahead of opportunity.`})]}),(0,O.jsx)(`div`,{className:`wc-grid`,children:Ei.map((e,t)=>(0,O.jsxs)(`article`,{className:`wc-c`,"data-rv":!0,style:{transitionDelay:`${t*60}ms`},children:[(0,O.jsx)(`span`,{className:`wc-i`,children:(0,O.jsx)(N,{d:e.icon,size:20})}),(0,O.jsxs)(`div`,{className:`wc-t`,children:[(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]})]},e.t))}),(0,O.jsxs)(`div`,{className:`wc-foot`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`wc-foot-t`,children:[(0,O.jsx)(N,{d:M.spark,size:15}),`His approach focuses on understanding risk first and opportunity second.`]}),(0,O.jsxs)(D,{to:`/free-learning`,className:`btn gold`,children:[`Start learning free `,(0,O.jsx)(N,{d:M.arrow,size:15})]})]})]})]}),(0,O.jsx)(`section`,{className:`sec light`,children:(0,O.jsxs)(`div`,{className:`wrap`,children:[(0,O.jsxs)(`header`,{className:`head`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`tag`,children:`Programs and services`}),(0,O.jsxs)(`h2`,{children:[`Everything you need, `,(0,O.jsx)(`em`,{children:`in one place`})]}),(0,O.jsx)(`p`,{children:`Structured tracks that build on each other. Most people start free.`})]}),(0,O.jsx)(`div`,{className:`cards c4`,children:Oi.map((e,t)=>(0,O.jsxs)(`article`,{className:`card`,"data-rv":!0,style:{transitionDelay:`${t*80}ms`},children:[(0,O.jsx)(`span`,{className:`c-i`,children:(0,O.jsx)(N,{d:e.icon})}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.t))})]})}),(0,O.jsxs)(`section`,{className:`ts`,children:[(0,O.jsx)(`span`,{className:`ts-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`ts-head`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`ts-kick`,children:`Testimonials`}),(0,O.jsxs)(`h2`,{children:[`What students `,(0,O.jsx)(`em`,{children:`actually say`})]}),(0,O.jsx)(`p`,{children:`Unedited feedback from people who finished the programme.`}),(0,O.jsxs)(`div`,{className:`ts-score`,children:[(0,O.jsx)(`span`,{className:`ts-score-n`,children:`4.9`}),(0,O.jsxs)(`span`,{className:`ts-score-b`,children:[(0,O.jsx)(`span`,{className:`ts-stars lg`,"aria-label":`4.9 out of 5`,children:Array.from({length:5}).map((e,t)=>(0,O.jsx)(N,{d:M.star,size:14,fill:`currentColor`},t))}),(0,O.jsx)(`span`,{className:`ts-score-t`,children:`from 1,240+ verified reviews`})]})]})]}),(0,O.jsx)(`div`,{className:`ts-rows`,children:(0,O.jsx)(Ai,{items:Di,dur:`110s`})}),(0,O.jsx)(`div`,{className:`ts-foot`,"data-rv":!0,children:(0,O.jsxs)(D,{to:`/free-learning`,className:`btn gold`,children:[`Join the next class `,(0,O.jsx)(N,{d:M.arrow,size:15})]})})]}),(0,O.jsx)(`section`,{className:`cta`,children:(0,O.jsxs)(`div`,{className:`wrap`,"data-rv":!0,children:[(0,O.jsxs)(`h2`,{children:[`Your trading journey should `,(0,O.jsx)(`em`,{children:`begin with education`})]}),(0,O.jsx)(`p`,{children:`Build your foundation, understand market risk, strengthen your psychology, and learn to trade with a structured approach.`}),(0,O.jsxs)(`div`,{className:`acts center`,children:[(0,O.jsxs)(D,{to:`/free-learning`,className:`btn gold lg`,children:[`Join free classes `,(0,O.jsx)(N,{d:M.arrow,size:16})]}),(0,O.jsx)(D,{to:`/contact`,className:`btn line dark`,children:`Contact our team`})]})]})})]})}var Mi=`
.nk{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card-d:#14141C;
  --paper:#FBFAF7;--paper-2:#FFF;--ink:#14141A;
  --mute-d:#8E8A82;--mute-l:#55524C;--mute-3:#8A867F;
  --ld:rgba(255,255,255,.08);--ll:rgba(20,20,26,.1);--lg:rgba(232,169,60,.28);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:#EEEBE4;
}
.nk *{font-family:inherit;}
.nk .wrap{max-width:1240px;margin:0 auto;padding:0 clamp(22px,4.5vw,56px);position:relative;z-index:2;}
.nk em{font-style:normal;color:var(--gold);}
.nk :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:6px;}

[data-rv]{opacity:0;transform:translateY(22px);
  transition:opacity .75s var(--ez),transform .75s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ══ BUTTONS ══ */
.nk .btn{display:inline-flex;align-items:center;gap:9px;padding:14px 28px;border-radius:8px;
  font-size:12.5px;font-weight:700;letter-spacing:.02em;text-decoration:none;
  white-space:nowrap;border:1.5px solid transparent;
  transition:transform .3s,box-shadow .3s,color .3s,border-color .3s,background .3s;}
.nk .btn.lg{padding:16px 34px;font-size:13.5px;}
.nk .btn svg{transition:transform .3s;}
.nk .btn:hover svg{transform:translateX(4px);}
.nk .btn.gold{background:var(--gold);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.7);}
.nk .btn.gold:hover{background:#F2B84E;transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.85);}
.nk .btn.line.dark{color:#EEEBE4;border-color:rgba(232,169,60,.55);
  background:rgba(255,255,255,.04);}
.nk .btn.line.dark:hover{border-color:var(--gold);color:var(--gold);
  background:rgba(232,169,60,.1);transform:translateY(-2px);}
.acts{display:flex;flex-wrap:wrap;gap:12px;}
.acts.center{justify-content:center;}

/* ══════════ FOUNDER — PROFILE ══════════ */
.fp{position:relative;overflow:hidden;
  background:
    radial-gradient(880px 520px at 20% 10%,rgba(232,169,60,.1),transparent 62%),
    linear-gradient(172deg,#101018,#08080B 62%);
  padding:clamp(56px,6.6vw,104px) 0 0;
  border-top:1px solid var(--ld);}
.fp::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:
    linear-gradient(rgba(232,169,60,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.04) 1px,transparent 1px);
  background-size:78px 78px;
  -webkit-mask-image:radial-gradient(ellipse 74% 68% at 34% 40%,#000,transparent);
          mask-image:radial-gradient(ellipse 74% 68% at 34% 40%,#000,transparent);}
.fp-glow{position:absolute;top:-14%;left:-10%;width:620px;height:620px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.15),transparent 68%);filter:blur(76px);}

.fp-in{position:relative;z-index:2;max-width:1240px;margin:0 auto;
  padding:0 clamp(22px,4.5vw,56px);
  display:grid;grid-template-columns:.82fr 1.18fr;
  gap:clamp(32px,4.6vw,72px);align-items:center;}

.fp-media{position:relative;}
.fp-frame{position:relative;z-index:2;width:100%;aspect-ratio:4/5;
  border-radius:22px;overflow:hidden;
  background:radial-gradient(70% 80% at 50% 24%,rgba(232,169,60,.14),transparent 70%),#14141C;
  border:1px solid rgba(232,169,60,.26);
  box-shadow:0 46px 100px -38px rgba(0,0,0,.96),inset 0 1px 0 rgba(255,255,255,.05);}
.fp-frame img{width:100%;height:100%;object-fit:cover;object-position:center 18%;
  display:block;transition:transform 1.2s var(--ez);}
.fp-media:hover .fp-frame img{transform:scale(1.03);}
.fp-vig{position:absolute;inset:0;pointer-events:none;
  background:
    linear-gradient(180deg,rgba(8,8,11,.3),transparent 34%,transparent 56%,rgba(8,8,11,.76)),
    radial-gradient(120% 90% at 50% 0%,transparent 52%,rgba(8,8,11,.48));}
.fp-ring{position:absolute;z-index:1;inset:-18px -22px 22px 18px;
  border-radius:26px;pointer-events:none;border:1px solid rgba(232,169,60,.24);}

.fp-badge{position:absolute;z-index:4;
  display:flex;flex-direction:column;gap:3px;
  padding:13px 18px;border-radius:15px;
  background:rgba(12,11,15,.82);border:1px solid rgba(232,169,60,.4);
  backdrop-filter:blur(14px);
  box-shadow:0 20px 44px -20px rgba(0,0,0,.95),0 0 30px -14px rgba(232,169,60,.7);
  animation:fpFloat 7s ease-in-out infinite;}
.fp-badge b{font-size:21px;font-weight:800;letter-spacing:-.03em;line-height:1;
  color:var(--gold);font-variant-numeric:tabular-nums;}
.fp-badge i{font-style:normal;font-size:9.5px;font-weight:600;line-height:1.4;
  letter-spacing:.05em;color:#9C988F;}
.fp-badge.b1{top:9%;right:-6%;}
.fp-badge.b2{bottom:11%;left:-8%;animation-delay:1.4s;animation-direction:reverse;}
@keyframes fpFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}

.fp-kick{display:inline-flex;align-items:center;gap:10px;
  padding:7px 17px 7px 13px;border-radius:100px;
  background:rgba(232,169,60,.1);border:1px solid rgba(232,169,60,.26);
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);margin-bottom:18px;}
.fp-kick::before{content:'';width:6px;height:6px;border-radius:50%;flex-shrink:0;
  background:var(--gold);
  box-shadow:0 0 0 0 rgba(232,169,60,.7);animation:fdPulse 2.4s ease-out infinite;}
@keyframes fdPulse{70%{box-shadow:0 0 0 7px rgba(232,169,60,0)}
  100%{box-shadow:0 0 0 0 rgba(232,169,60,0)}}

.fp-txt h2{margin:0 0 14px;font-size:clamp(1.9rem,3.8vw,2.9rem);font-weight:800;
  line-height:1.06;letter-spacing:-.035em;text-transform:uppercase;color:#FFF;}

.fp-roles{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:clamp(20px,2.4vw,28px);}
.fp-role{position:relative;padding-right:16px;
  font-size:11.5px;font-weight:700;letter-spacing:.06em;color:var(--gold-lit);}
.fp-role::after{content:'';position:absolute;right:5px;top:50%;
  width:3px;height:3px;border-radius:50%;background:rgba(232,169,60,.5);
  transform:translateY(-50%);}
.fp-role:last-child{padding-right:0;}
.fp-role:last-child::after{display:none;}

.fp-lead{margin:0 0 16px;font-size:clamp(14.5px,1.2vw,16px);line-height:1.82;color:#DAD5CC;}
.fp-txt>p{margin:0 0 16px;font-size:13.5px;line-height:1.86;color:#96928B;max-width:62ch;}

.fp-quote{position:relative;margin:clamp(20px,2.4vw,28px) 0;
  padding:20px 24px 20px 26px;border-radius:0 14px 14px 0;
  border-left:2px solid var(--gold);
  background:linear-gradient(90deg,rgba(232,169,60,.09),rgba(232,169,60,.01));}
.fp-qm{position:absolute;top:16px;left:-13px;
  display:grid;place-items:center;width:26px;height:26px;border-radius:50%;
  background:#0D0C11;border:1px solid rgba(232,169,60,.4);color:var(--gold);}
.fp-quote blockquote{margin:0;padding-left:10px;
  font-size:13.5px;font-style:italic;line-height:1.76;color:#DCD7CE;}

.fp-tags{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:clamp(22px,2.6vw,30px);}
.fp-tag{padding:7px 14px;border-radius:8px;
  background:rgba(255,255,255,.035);border:1px solid var(--ld);
  font-size:10.5px;font-weight:600;letter-spacing:.02em;color:#9C988F;
  transition:border-color .28s,color .28s,background .28s,transform .28s;}
.fp-tag:hover{border-color:rgba(232,169,60,.45);color:var(--gold-lit);
  background:rgba(232,169,60,.07);transform:translateY(-2px);}

.fp-acts{display:flex;gap:11px;flex-wrap:wrap;}

.fp-stats{position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(4,1fr);
  max-width:1240px;margin:clamp(44px,5vw,76px) auto 0;
  padding:0 clamp(22px,4.5vw,56px);}
.fp-stat{display:flex;flex-direction:column;gap:6px;
  padding:clamp(22px,2.6vw,30px) clamp(14px,1.8vw,26px);
  border-left:1px solid var(--ld);border-top:1px solid var(--ld);
  transition:background .34s;}
.fp-stat:last-child{border-right:1px solid var(--ld);}
.fp-stat:hover{background:rgba(232,169,60,.045);}
.fp-stat b{font-size:clamp(1.7rem,3vw,2.4rem);font-weight:800;line-height:1;
  letter-spacing:-.04em;color:var(--gold);font-variant-numeric:tabular-nums;
  text-shadow:0 2px 22px rgba(232,169,60,.45);}
.fp-stat strong{font-size:12.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;}
.fp-stat span{font-size:11px;line-height:1.5;color:#6E6B65;}

/* ══════════ FOUNDER — OUR STORY ══════════ */
.fd{position:relative;overflow:hidden;
  background:
    radial-gradient(900px 500px at 78% 12%,rgba(232,169,60,.09),transparent 62%),
    linear-gradient(168deg,#0B0A0E,#08080B 64%);
  color:#EEEBE4;padding:clamp(54px,6.4vw,100px) 0;
  border-block:1px solid var(--ld);}
.fd-glow{position:absolute;top:-16%;right:-12%;width:660px;height:660px;
  border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 68%);filter:blur(70px);}
.fd-in{position:relative;z-index:2;max-width:1240px;margin:0 auto;
  padding:0 clamp(22px,4.5vw,56px);
  display:grid;grid-template-columns:.92fr 1.08fr;
  gap:clamp(34px,5vw,76px);align-items:center;}

.fd-left{position:relative;}
.fd-left::after{content:'';position:absolute;z-index:0;
  left:-14px;top:20px;right:22px;bottom:-16px;border-radius:22px;
  border:1px solid rgba(232,169,60,.22);pointer-events:none;}
.fd-frame{position:relative;z-index:1;width:100%;aspect-ratio:4/5;
  border-radius:20px;overflow:hidden;
  background:radial-gradient(70% 80% at 50% 24%,rgba(232,169,60,.12),transparent 70%),#14141C;
  border:1px solid rgba(232,169,60,.2);
  box-shadow:0 44px 96px -36px rgba(0,0,0,.95),0 0 0 1px rgba(255,255,255,.04) inset;}
.fd-img{position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center 20%;
  opacity:0;transform:scale(1.07);
  transition:opacity .9s var(--ez),transform 1.5s var(--ez);}
.fd-img.on{opacity:1;transform:scale(1);}
.fd-frame::after{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,transparent 52%,rgba(8,8,11,.62));}
.fd-corner{position:absolute;width:46px;height:46px;pointer-events:none;z-index:3;}
.fd-corner.tl{top:18px;left:18px;
  border-top:2px solid var(--gold);border-left:2px solid var(--gold);
  border-top-left-radius:12px;}
.fd-corner.br{bottom:18px;right:18px;
  border-bottom:2px solid var(--gold);border-right:2px solid var(--gold);
  border-bottom-right-radius:12px;}
.fd-count{position:absolute;left:18px;bottom:18px;z-index:3;
  display:inline-flex;align-items:baseline;
  padding:9px 16px;border-radius:100px;
  background:rgba(232,169,60,.16);border:1px solid rgba(232,169,60,.42);
  backdrop-filter:blur(12px);
  color:#F7DFA8;font-size:11px;font-weight:700;letter-spacing:.06em;
  font-variant-numeric:tabular-nums;}
.fd-count b{font-size:15px;font-weight:800;color:#FFF;}
.fd-count i{font-style:normal;opacity:.45;margin:0 5px;}

.fd-thumbs{display:flex;gap:10px;margin-top:16px;}
.fd-thumb{flex:1;aspect-ratio:1;padding:0;border:0;cursor:pointer;
  border-radius:12px;overflow:hidden;background:#14141C;
  opacity:.42;filter:grayscale(1);
  transition:opacity .35s,filter .35s,transform .35s,box-shadow .35s;}
.fd-thumb img{width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;}
.fd-thumb:hover{opacity:.8;filter:grayscale(.35);transform:translateY(-2px);}
.fd-thumb.on{opacity:1;filter:none;transform:translateY(-4px);
  box-shadow:0 0 0 2px var(--gold),0 12px 26px -10px rgba(232,169,60,.7);}

.fd-kick{display:inline-block;padding:7px 16px;border-radius:100px;
  background:rgba(232,169,60,.1);border:1px solid rgba(232,169,60,.26);
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);margin-bottom:20px;}

.fd h2{margin:0 0 clamp(24px,3vw,34px);
  font-size:clamp(1.5rem,2.9vw,2.2rem);font-weight:800;
  line-height:1.18;letter-spacing:-.028em;color:#FFF;}

.fd-stage{position:relative;min-height:196px;
  padding:24px 26px;border-radius:16px;
  background:rgba(255,255,255,.028);
  border:1px solid rgba(255,255,255,.07);backdrop-filter:blur(6px);}
.fd-slide{position:absolute;inset:24px 26px;
  opacity:0;transform:translateY(14px);pointer-events:none;
  transition:opacity .5s var(--ez),transform .5s var(--ez);}
.fd-slide.on{opacity:1;transform:none;pointer-events:auto;}
.fd-slide h3{margin:0 0 12px;font-size:clamp(16.5px,1.6vw,20px);
  font-weight:700;line-height:1.4;letter-spacing:-.015em;color:#FFF;}
.fd-slide h3 span{color:var(--gold);}
.fd-slide p{margin:0;font-size:14.5px;line-height:1.78;color:#A5A099;max-width:50ch;}

.fd-bar{height:3px;border-radius:3px;background:rgba(255,255,255,.08);
  margin-top:14px;overflow:hidden;}
.fd-bar i{display:block;height:100%;border-radius:3px;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold));
  box-shadow:0 0 10px rgba(232,169,60,.6);
  transform-origin:left;animation:fdFill 6s linear forwards;}
.fd-bar i.hold{animation:none;transform:scaleX(1);}
@keyframes fdFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

.fd-nav{display:flex;align-items:center;gap:10px;margin-top:22px;}
.fd-arrow{display:grid;place-items:center;width:44px;height:44px;
  border-radius:14px;cursor:pointer;
  background:rgba(255,255,255,.04);border:1px solid rgba(232,169,60,.28);
  color:#EEEBE4;
  transition:background .28s,color .28s,border-color .28s,transform .28s,box-shadow .28s;}
.fd-arrow:hover{background:var(--gold);color:#1A1203;border-color:var(--gold);
  transform:translateY(-2px);box-shadow:0 10px 24px -10px rgba(232,169,60,.75);}
.fd-nav-line{flex:1;height:1px;
  background:linear-gradient(90deg,rgba(232,169,60,.3),transparent);}

.fd-pillars{margin-top:clamp(26px,3.2vw,36px);padding-top:clamp(22px,2.6vw,28px);
  border-top:1px solid var(--ld);}
.fd-pillars-l{display:block;margin-bottom:14px;
  font-size:9.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold-dim);}
.fd-pillar-row{display:flex;flex-wrap:wrap;gap:9px;}
.fd-pillar{display:inline-flex;align-items:center;gap:8px;
  padding:9px 15px;border-radius:9px;
  background:rgba(232,169,60,.07);border:1px solid rgba(232,169,60,.2);
  font-size:11.5px;font-weight:600;color:#C8C3BB;
  transition:border-color .28s,background .28s,color .28s,transform .28s;}
.fd-pillar svg{color:var(--gold);flex-shrink:0;}
.fd-pillar:hover{border-color:rgba(232,169,60,.5);background:rgba(232,169,60,.12);
  color:#FFF;transform:translateY(-2px);}

/* ══════════ MY JOURNEY ══════════ */
.jn{position:relative;overflow:hidden;
  --mount-w:46%;--mount-h:82%;--mount-r:0px;--mount-px:66%;
  background:linear-gradient(180deg,#08080B,#0A090C 45%,#08080B);
  padding:clamp(54px,5.5vw,84px) clamp(20px,3.4vw,48px) clamp(44px,4.6vw,68px);
  border-block:1px solid var(--ld);}
.jn-glow{position:absolute;right:6%;top:12%;width:460px;height:460px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.12),transparent 66%);filter:blur(70px);}

.jn-head{position:relative;z-index:5;text-align:center;
  max-width:660px;margin:0 auto clamp(24px,2.8vw,38px);}
.jn-kick{display:inline-block;margin-bottom:12px;
  font-size:10.5px;font-weight:700;letter-spacing:.26em;text-transform:uppercase;
  color:var(--gold);}
.jn-head h2{margin:0 0 14px;font-size:clamp(1.5rem,3vw,2.3rem);
  font-weight:700;line-height:1.2;letter-spacing:-.02em;color:#FFF;}
.jn-head p{margin:0;font-size:13.5px;line-height:1.72;color:#9A968F;}

.jn-scene{position:relative;z-index:2;max-width:1320px;margin:0 auto;}

.jn-mount{position:absolute;z-index:1;pointer-events:none;bottom:0;
  right:calc(50% - 50vw + var(--mount-r));
  width:calc(var(--mount-w) + 50vw - 50% - var(--mount-r));
  height:var(--mount-h);
  background-image:url('/journey-mountain.png');
  background-size:cover;background-position:var(--mount-px) bottom;
  background-repeat:no-repeat;opacity:.9;
  -webkit-mask-image:linear-gradient(94deg,transparent 0,rgba(0,0,0,.3) 14%,#000 44%);
          mask-image:linear-gradient(94deg,transparent 0,rgba(0,0,0,.3) 14%,#000 44%);}

.jn-row{position:relative;z-index:3;
  display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(10px,1.4vw,22px);}
.jn-cell{min-width:0;}

.jn-text .jn-cell{min-height:118px;}
.jn-y{display:block;font-size:clamp(19px,1.8vw,25px);font-weight:700;
  color:var(--gold);line-height:1;margin-bottom:8px;font-variant-numeric:tabular-nums;}
.jn-text h3{margin:0 0 8px;font-size:clamp(12.5px,1.05vw,14.5px);
  font-weight:700;line-height:1.3;color:#FFF;letter-spacing:-.01em;
  text-shadow:0 1px 10px rgba(0,0,0,.85);}
.jn-text p{margin:0;font-size:clamp(10.5px,.86vw,12px);line-height:1.6;
  color:#95918A;padding-right:10px;text-shadow:0 1px 10px rgba(0,0,0,.9);}

.jn-band{position:relative;z-index:3;
  height:clamp(190px,19vw,250px);margin:0 0 clamp(8px,1vw,14px);overflow:visible;}
.jn-curve{position:absolute;inset:0;width:100%;height:100%;
  pointer-events:none;z-index:2;overflow:visible;}
.jn-path{stroke-dasharray:1700;stroke-dashoffset:1700;
  filter:drop-shadow(0 0 7px rgba(232,169,60,.62));
  animation:jnDraw 2.4s var(--ez) .3s forwards;}
@keyframes jnDraw{to{stroke-dashoffset:0}}

.jn-tip{position:absolute;right:-16px;bottom:84%;z-index:5;
  color:#FFE7B0;pointer-events:none;
  filter:drop-shadow(0 0 14px rgba(255,215,130,.95));
  opacity:0;animation:jnTip .55s var(--ez) 2.35s forwards;}
@keyframes jnTip{from{opacity:0;transform:translate(-14px,14px)}to{opacity:1;transform:none}}

.jn-stem{position:absolute;bottom:0;width:1px;z-index:3;
  transform:translateX(-50%);transform-origin:bottom;
  background:linear-gradient(180deg,rgba(232,169,60,.9),rgba(232,169,60,.3));}
.jn-stem[data-rv]{opacity:0;transform:translateX(-50%) scaleY(.2);}
.jn-stem[data-rv].in{opacity:1;transform:translateX(-50%) scaleY(1);}
.jn-stem::after{content:'';position:absolute;bottom:-4px;left:50%;
  transform:translateX(-50%);
  width:8px;height:8px;border-radius:50%;background:var(--gold);
  box-shadow:0 0 11px rgba(232,169,60,.95);}

.jn-node{position:absolute;z-index:4;pointer-events:none;}
.jn-node[data-rv]{opacity:0;transform:translate(-50%,50%) scale(.7);}
.jn-node[data-rv].in{opacity:1;transform:translate(-50%,50%) scale(1);}
.jn-ring{display:grid;place-items:center;width:48px;height:48px;
  border-radius:50%;flex-shrink:0;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.72);color:var(--gold);
  box-shadow:0 0 0 6px rgba(8,8,11,.92),0 0 24px -5px rgba(232,169,60,.7);}

.jn-shot{height:clamp(100px,10vw,132px);border-radius:12px;overflow:hidden;
  background:linear-gradient(150deg,#1A1712,#0D0C0E);
  border:1px solid rgba(232,169,60,.32);
  box-shadow:0 18px 36px -20px rgba(0,0,0,.95);
  transition:transform .35s var(--ez),border-color .35s,box-shadow .35s;}
.jn-shot img{width:100%;height:100%;object-fit:cover;display:block;}
.jn-shot.ph{background:
  radial-gradient(60% 80% at 30% 20%,rgba(232,169,60,.14),transparent 70%),
  linear-gradient(150deg,#1A1712,#0C0B0D);}
.jn-shot:hover{transform:translateY(-4px);border-color:rgba(232,169,60,.7);
  box-shadow:0 22px 42px -20px rgba(232,169,60,.42);}

.jn-mob{display:none;}

.jn-quote{position:relative;z-index:5;margin:clamp(30px,3.4vw,46px) auto 0;
  max-width:700px;padding:26px 30px;border-radius:14px;
  background:rgba(255,255,255,.032);border:1px solid rgba(232,169,60,.22);
  backdrop-filter:blur(8px);text-align:center;}
.jn-qm{position:absolute;top:-12px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:44px;height:24px;
  background:#09090B;color:var(--gold);}
.jn-quote blockquote{margin:0;font-size:13.5px;line-height:1.85;color:#B2ADA6;
  text-wrap:balance;}

/* ══════════ ACHIEVEMENTS ══════════ */
.ach{position:relative;overflow:hidden;
  padding:clamp(56px,6.6vw,100px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);
  border-bottom:1px solid var(--ld);}
.ach-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.5vw,20px);}
.ach-c{position:relative;overflow:hidden;padding:clamp(22px,2.4vw,30px);
  border-radius:16px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.ach-c::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ez);}
.ach-c:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.ach-c:hover::after{transform:scaleX(1);}
.ach-i{display:grid;place-items:center;width:44px;height:44px;margin-bottom:16px;
  border-radius:13px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.ach-c:hover .ach-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.ach-c b{display:block;margin-bottom:8px;font-size:clamp(1.6rem,2.8vw,2.2rem);
  font-weight:800;line-height:1;letter-spacing:-.04em;color:var(--gold);
  font-variant-numeric:tabular-nums;text-shadow:0 2px 20px rgba(232,169,60,.4);}
.ach-c h3{margin:0 0 9px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ach-c p{margin:0;font-size:12px;line-height:1.72;color:var(--mute-d);}

.ach-quote{position:relative;max-width:760px;
  margin:clamp(30px,3.6vw,48px) auto 0;padding:clamp(26px,3vw,36px);
  border-radius:16px;text-align:center;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.86));
  border:1px solid var(--lg);}
.ach-qm{position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:32px;height:32px;border-radius:50%;
  background:#0A090D;border:1px solid rgba(232,169,60,.4);color:var(--gold);}
.ach-quote blockquote{margin:0 0 14px;font-size:clamp(14px,1.3vw,16.5px);
  font-style:italic;line-height:1.76;color:#DCD7CE;text-wrap:balance;}
.ach-quote figcaption{font-size:10.5px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold-dim);}

/* ══════════ AWARDS ══════════ */
.aw2{position:relative;overflow:hidden;
  display:flex;flex-direction:column;
  padding-top:clamp(48px,5vw,76px);
  background:linear-gradient(158deg,#0D0B0F,#070709 62%);
  border-block:1px solid var(--ld);}
.aw2-glow{position:absolute;right:-6%;top:-8%;width:620px;height:620px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(80px);}

.aw2-head{position:relative;z-index:3;text-align:center;
  padding:0 clamp(20px,4vw,44px);margin-bottom:clamp(28px,3.4vw,46px);}
.aw2-kick{display:inline-flex;align-items:center;gap:8px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.11);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);margin-bottom:14px;}
.aw2-head h2{margin:0;font-size:clamp(1.6rem,3.2vw,2.4rem);font-weight:800;
  letter-spacing:-.025em;line-height:1.14;color:#FFF;}

.aw2-main{position:relative;z-index:2;
  display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,3vw,48px);
  max-width:1340px;margin:0 auto;width:100%;padding:0 clamp(20px,4vw,52px);}

.aw2-media{position:relative;overflow:hidden;border-radius:20px;
  background:radial-gradient(70% 80% at 50% 30%,rgba(232,169,60,.12),transparent 70%),#0C0B0F;
  min-height:clamp(360px,46vh,520px);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.95);}
.aw2-img{position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center 25%;
  opacity:0;transform:scale(1.08);
  transition:opacity 1s var(--ez),transform 1.8s var(--ez);}
.aw2-img.on{opacity:1;transform:scale(1);}
.aw2-scrim{position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,rgba(7,7,9,.5),transparent 30%,transparent 52%,rgba(7,7,9,.92));}
.aw2-frame{position:absolute;inset:14px;z-index:3;pointer-events:none;
  border-radius:12px;border:1px solid rgba(232,169,60,.24);}

.aw2-sig{position:absolute;left:clamp(24px,3vw,36px);bottom:clamp(24px,3vw,36px);z-index:4;}
.aw2-sig-n{display:block;font-family:'Segoe Script','Brush Script MT',cursive;
  font-size:clamp(26px,3.2vw,40px);line-height:1;color:var(--gold-lit);
  filter:drop-shadow(0 2px 12px rgba(232,169,60,.4));}
.aw2-sig-r{display:block;margin-top:8px;font-size:9px;font-weight:700;
  letter-spacing:.28em;text-transform:uppercase;color:rgba(237,233,226,.6);}

.aw2-copy{position:relative;display:flex;flex-direction:column;justify-content:center;
  padding:clamp(6px,1.4vw,20px) 0;}
.aw2-top{position:relative;display:flex;align-items:flex-start;
  justify-content:space-between;gap:16px;margin-bottom:clamp(6px,1.2vw,16px);}
.aw2-ghost{font-size:clamp(58px,7.6vw,110px);font-weight:800;line-height:.78;
  letter-spacing:-.05em;color:rgba(255,255,255,.055);
  font-variant-numeric:tabular-nums;animation:awGhost .7s var(--ez);}
@keyframes awGhost{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.aw2-meta{display:flex;flex-direction:column;align-items:flex-end;gap:9px;padding-top:8px;}
.aw2-year{padding:5px 14px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:11px;font-weight:800;letter-spacing:.1em;color:var(--gold-lit);
  font-variant-numeric:tabular-nums;animation:awGhost .6s var(--ez);}
.aw2-count{font-size:11.5px;font-weight:600;letter-spacing:.1em;
  color:rgba(237,233,226,.4);font-variant-numeric:tabular-nums;}
.aw2-count b{font-size:13px;font-weight:800;color:var(--gold);}

.aw2-stage{position:relative;min-height:clamp(280px,28vw,330px);}
.aw2-slide{position:absolute;inset:0;
  opacity:0;transform:translateY(20px);pointer-events:none;
  transition:opacity .6s var(--ez),transform .6s var(--ez);}
.aw2-slide.on{opacity:1;transform:none;pointer-events:auto;}
.aw2-slide h3{margin:0 0 14px;font-size:clamp(1.35rem,2.7vw,2.2rem);font-weight:800;
  line-height:1.12;letter-spacing:-.02em;text-transform:uppercase;color:#FFF;}
.aw2-slide h3 em{font-style:normal;color:var(--gold);}
.aw2-org{display:inline-flex;align-items:flex-start;gap:9px;margin-bottom:18px;
  font-size:10px;font-weight:700;letter-spacing:.14em;line-height:1.6;
  text-transform:uppercase;color:var(--gold-dim);max-width:44ch;}
.aw2-org i{width:22px;height:1px;background:var(--gold-dim);flex-shrink:0;margin-top:7px;}
.aw2-slide>p{margin:0 0 20px;font-size:clamp(13px,1.05vw,14.5px);
  line-height:1.82;color:#9C988F;max-width:46ch;}
.aw2-slide blockquote{margin:0;display:flex;gap:12px;align-items:flex-start;
  padding:16px 20px;border-radius:0 12px 12px 0;border-left:2px solid var(--gold);
  background:linear-gradient(90deg,rgba(232,169,60,.09),rgba(232,169,60,.01));
  max-width:48ch;}
.aw2-slide blockquote svg{flex-shrink:0;color:var(--gold);opacity:.7;margin-top:2px;}
.aw2-slide blockquote span{font-size:13.5px;font-style:italic;line-height:1.62;color:#DCD7CE;}

.aw2-arrow{position:absolute;top:44%;z-index:6;
  display:grid;place-items:center;width:46px;height:46px;border-radius:50%;
  cursor:pointer;color:var(--gold);
  background:rgba(10,9,12,.6);border:1px solid rgba(232,169,60,.42);
  backdrop-filter:blur(10px);
  transition:background .3s,color .3s,border-color .3s,transform .3s,box-shadow .3s;}
.aw2-arrow.prev{left:clamp(8px,1.4vw,20px);}
.aw2-arrow.next{right:clamp(8px,1.4vw,20px);}
.aw2-arrow:hover{background:var(--gold);color:#1A1203;border-color:var(--gold);
  box-shadow:0 12px 28px -10px rgba(232,169,60,.8);}
.aw2-arrow.prev:hover{transform:translateX(-3px);}
.aw2-arrow.next:hover{transform:translateX(3px);}

.aw2-strip{position:relative;z-index:5;
  display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(10px,1.1vw,16px);
  max-width:1340px;margin:0 auto;width:100%;
  padding:clamp(26px,3vw,42px) clamp(20px,4vw,52px) clamp(30px,3.4vw,50px);}
.aw2-card{display:flex;flex-direction:column;overflow:hidden;
  padding:0;border-radius:14px;cursor:pointer;text-align:left;
  background:rgba(18,16,20,.7);border:1px solid rgba(255,255,255,.07);
  transition:border-color .32s,background .32s,transform .32s,box-shadow .32s;}
.aw2-card:hover{border-color:rgba(232,169,60,.45);transform:translateY(-4px);}
.aw2-card.on{border-color:var(--gold);background:rgba(232,169,60,.08);
  transform:translateY(-6px);box-shadow:0 18px 38px -18px rgba(232,169,60,.6);}
.aw2-card-img{display:block;height:clamp(74px,7vw,96px);overflow:hidden;
  background:radial-gradient(70% 80% at 50% 30%,rgba(232,169,60,.14),transparent 70%),#14121A;}
.aw2-card-img img{width:100%;height:100%;object-fit:cover;display:block;
  filter:grayscale(1) brightness(.55);transition:filter .4s,transform .5s var(--ez);}
.aw2-card:hover .aw2-card-img img{transform:scale(1.05);}
.aw2-card.on .aw2-card-img img{filter:none;}
.aw2-card-txt{display:flex;flex-direction:column;padding:13px 14px 15px;}
.aw2-card-n{font-size:10.5px;font-weight:800;letter-spacing:.14em;
  color:var(--gold);margin-bottom:7px;font-variant-numeric:tabular-nums;}
.aw2-card-t{font-size:10.5px;font-weight:700;line-height:1.36;
  letter-spacing:.02em;text-transform:uppercase;color:#FFF;margin-bottom:6px;}
.aw2-card-d{font-size:9.5px;line-height:1.4;color:#807C75;}

/* ══════════ CORE VALUES ══════════ */
.val{position:relative;overflow:hidden;padding:clamp(56px,6.6vw,100px) 0;
  background:var(--void-2);border-bottom:1px solid var(--ld);}
.val-glow{position:absolute;left:-8%;top:6%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.1),transparent 66%);filter:blur(76px);}
.head.center-d{max-width:660px;margin:0 auto clamp(34px,4vw,50px);text-align:center;}
.head.center-d h2{color:#FFF;}
.head.center-d p{color:var(--mute-d);}

.val-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.5vw,18px);}
.val-c{position:relative;overflow:hidden;padding:clamp(22px,2.4vw,28px);
  border-radius:15px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .34s,background .34s,transform .34s var(--ez);}
.val-c:hover{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.val-n{position:absolute;top:16px;right:20px;
  font-size:34px;font-weight:800;line-height:1;letter-spacing:-.05em;
  color:rgba(255,255,255,.045);font-variant-numeric:tabular-nums;
  transition:color .34s;}
.val-c:hover .val-n{color:rgba(232,169,60,.12);}
.val-i{position:relative;display:grid;place-items:center;
  width:44px;height:44px;margin-bottom:16px;
  border-radius:12px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.val-c:hover .val-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.val-c h3{position:relative;margin:0 0 9px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.val-c p{position:relative;margin:0;font-size:12.5px;line-height:1.75;color:var(--mute-d);}

.val-mv{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,1.8vw,22px);
  margin-top:clamp(18px,2.2vw,26px);}
.val-mv-c{padding:clamp(24px,2.6vw,32px);border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.55),rgba(13,12,16,.86));
  border:1px solid var(--lg);}
.val-mv-l{display:block;margin-bottom:12px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.val-mv-c p{margin:0;font-size:13.5px;line-height:1.86;color:#B4B0A8;}

/* ══════════ WHY CHOOSE US ══════════ */
.wc{position:relative;overflow:hidden;padding:clamp(56px,6.6vw,100px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);
  border-bottom:1px solid var(--ld);}
.wc-glow{position:absolute;right:-8%;top:10%;width:560px;height:560px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.11),transparent 66%);filter:blur(78px);}

.wc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.4vw,18px);}
.wc-c{display:flex;flex-direction:column;gap:14px;
  padding:clamp(20px,2.2vw,26px);border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:transform .36s var(--ez),border-color .36s,box-shadow .36s;}
.wc-c:hover{transform:translateY(-5px);border-color:rgba(232,169,60,.42);
  box-shadow:0 22px 46px -24px rgba(232,169,60,.45);}
.wc-i{display:grid;place-items:center;width:44px;height:44px;flex-shrink:0;
  border-radius:12px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.wc-c:hover .wc-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.wc-t{min-width:0;}
.wc-t h3{margin:0 0 8px;font-size:14px;font-weight:700;
  letter-spacing:-.02em;line-height:1.34;color:#FFF;}
.wc-t p{margin:0;font-size:12px;line-height:1.74;color:var(--mute-d);}

.wc-foot{display:flex;align-items:center;justify-content:space-between;
  gap:clamp(18px,2.6vw,36px);flex-wrap:wrap;
  margin-top:clamp(20px,2.4vw,30px);padding:clamp(20px,2.4vw,28px);
  border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.wc-foot-t{display:inline-flex;align-items:center;gap:12px;flex:1;min-width:260px;
  font-size:clamp(13.5px,1.2vw,15.5px);font-weight:600;
  letter-spacing:-.015em;line-height:1.6;color:#DCD7CE;}
.wc-foot-t svg{flex-shrink:0;color:var(--gold);}

/* ══════════ TESTIMONIALS ══════════ */
.ts{position:relative;overflow:hidden;
  background:
    radial-gradient(820px 460px at 50% -8%,rgba(232,169,60,.11),transparent 66%),
    linear-gradient(180deg,#0B0A0D,#08080B 58%);
  padding:clamp(60px,7vw,108px) 0 clamp(52px,6vw,88px);
  border-block:1px solid var(--ld);}
.ts::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.45;
  background-image:
    linear-gradient(rgba(232,169,60,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.04) 1px,transparent 1px);
  background-size:82px 82px;
  -webkit-mask-image:radial-gradient(ellipse 74% 62% at 50% 26%,#000,transparent);
          mask-image:radial-gradient(ellipse 74% 62% at 50% 26%,#000,transparent);}
.ts-glow{position:absolute;left:50%;top:-14%;transform:translateX(-50%);
  width:720px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(80px);}

.ts-head{position:relative;z-index:3;text-align:center;
  max-width:660px;margin:0 auto clamp(34px,4vw,54px);
  padding:0 clamp(22px,4.5vw,56px);}
.ts-kick{display:inline-block;padding:6px 16px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold);margin-bottom:16px;}
.ts-head h2{margin:0 0 14px;font-size:clamp(1.65rem,3.2vw,2.4rem);
  font-weight:800;letter-spacing:-.025em;line-height:1.16;color:#FFF;}
.ts-head>p{margin:0;font-size:14.5px;line-height:1.72;color:var(--mute-d);}

.ts-score{display:inline-flex;align-items:center;gap:16px;
  margin-top:clamp(20px,2.4vw,28px);padding:14px 26px 14px 22px;border-radius:100px;
  background:rgba(255,255,255,.035);border:1px solid rgba(232,169,60,.26);
  backdrop-filter:blur(10px);}
.ts-score-n{font-size:34px;font-weight:800;line-height:1;color:var(--gold);
  letter-spacing:-.03em;font-variant-numeric:tabular-nums;
  text-shadow:0 2px 18px rgba(232,169,60,.5);}
.ts-score-b{display:flex;flex-direction:column;align-items:flex-start;gap:5px;}
.ts-score-t{font-size:10.5px;font-weight:600;letter-spacing:.08em;
  color:rgba(237,233,226,.5);}

.ts-stars{display:flex;gap:3px;color:var(--gold);}
.ts-stars.lg{gap:4px;filter:drop-shadow(0 1px 6px rgba(232,169,60,.55));}

.ts-rows{position:relative;z-index:2;
  display:flex;flex-direction:column;gap:clamp(14px,1.5vw,20px);}
.ts-row{position:relative;overflow:hidden;padding:6px 0;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);}
.ts-track{display:flex;gap:clamp(14px,1.4vw,20px);width:max-content;
  animation:tsRoll var(--dur,110s) linear infinite;will-change:transform;}
.ts-row.rev .ts-track{animation-direction:reverse;}
.ts-row:hover .ts-track{animation-play-state:paused;}
@keyframes tsRoll{from{transform:translateX(0)}to{transform:translateX(-50%)}}

.ts-card{position:relative;flex-shrink:0;overflow:hidden;
  width:clamp(272px,24vw,338px);padding:26px 26px 22px;border-radius:16px;
  background:linear-gradient(158deg,rgba(27,23,19,.88),rgba(12,11,14,.94));
  border:1px solid rgba(255,255,255,.07);
  transition:border-color .38s var(--ez),transform .38s var(--ez),box-shadow .38s var(--ez);}
.ts-card::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ez);}
.ts-card:hover{border-color:rgba(232,169,60,.5);transform:translateY(-6px);
  box-shadow:0 24px 50px -24px rgba(232,169,60,.42);}
.ts-card:hover::after{transform:scaleX(1);}

.ts-mark{position:absolute;top:-14px;right:14px;pointer-events:none;
  font-size:96px;font-weight:800;line-height:1;
  color:rgba(232,169,60,.08);transition:color .38s;}
.ts-card:hover .ts-mark{color:rgba(232,169,60,.16);}

.ts-card .ts-stars{margin-bottom:15px;}
.ts-q{position:relative;margin:0 0 20px;font-size:13.5px;line-height:1.78;color:#C3BEB6;}

.ts-who{display:flex;align-items:center;gap:12px;
  padding-top:17px;border-top:1px solid rgba(255,255,255,.07);}
.ts-av{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:50%;font-size:15px;font-weight:800;color:#1A1203;
  background:linear-gradient(140deg,#FFD98A,#E8A93C 55%,#B8801F);
  box-shadow:0 6px 16px -6px rgba(232,169,60,.75);}
.ts-meta{min-width:0;}
.ts-meta strong{display:flex;align-items:center;gap:6px;
  font-size:13.5px;font-weight:700;color:#FFF;letter-spacing:-.01em;}
.ts-tick{display:grid;place-items:center;width:14px;height:14px;flex-shrink:0;
  border-radius:50%;background:var(--gold);color:#1A1203;}
.ts-meta span{display:block;margin-top:3px;font-size:11px;color:#807C75;}

.ts-foot{position:relative;z-index:3;
  display:flex;justify-content:center;margin-top:clamp(32px,3.6vw,48px);}

/* ══ SECTIONS ══ */
.sec{position:relative;padding:clamp(62px,7.4vw,104px) 0;overflow:hidden;}
.sec.light{background:var(--paper);color:var(--ink);}

.head{max-width:620px;margin:0 auto clamp(40px,4.6vw,58px);text-align:center;}
.tag{display:inline-block;padding:6px 15px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--gold-dim);margin-bottom:16px;}
.ach .tag,.val .tag,.wc .tag{color:var(--gold);}
.nk h2{font-weight:800;font-size:clamp(1.65rem,3.2vw,2.4rem);
  letter-spacing:-.025em;line-height:1.16;margin:0 0 14px;text-wrap:balance;}
.light h2{color:var(--ink);}
.ach .head h2{color:#FFF;}
.head p{font-size:14.5px;line-height:1.72;margin:0;}
.light .head p{color:var(--mute-l);}
.ach .head p{color:var(--mute-d);}

/* ══ CARDS ══ */
.cards{display:grid;gap:16px;}
.c4{grid-template-columns:repeat(4,1fr);}
.card{position:relative;border-radius:14px;padding:28px 24px 30px;overflow:hidden;
  transition:transform .35s var(--ez),border-color .35s,background .35s,box-shadow .35s;}
.card::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:var(--gold);transform:scaleX(0);transform-origin:left;
  transition:transform .5s var(--ez);}
.card:hover::after{transform:scaleX(1);}
.card:hover{transform:translateY(-5px);}
.light .card{background:var(--paper-2);border:1px solid var(--ll);}
.light .card:hover{border-color:var(--lg);box-shadow:0 20px 44px -22px rgba(20,20,26,.24);}
.c-i{display:grid;place-items:center;width:46px;height:46px;border-radius:12px;
  background:rgba(232,169,60,.13);color:var(--gold-dim);margin-bottom:18px;
  transition:background .35s,color .35s,transform .35s;}
.card:hover .c-i{background:var(--gold);color:#1A1203;transform:scale(1.06) rotate(-5deg);}
.card h3{font-size:16px;font-weight:700;letter-spacing:-.015em;margin:0 0 9px;}
.light .card h3{color:var(--ink);}
.card p{font-size:14px;line-height:1.7;margin:0;}
.light .card p{color:var(--mute-l);}

/* ══ CTA ══ */
.cta{position:relative;padding:clamp(66px,7.4vw,104px) 0;text-align:center;
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.16),transparent 66%),var(--void);
  border-top:1px solid var(--ld);}
.cta h2{color:#FFF;}
.cta p{font-size:15px;color:#A5A099;margin:0 auto 32px;max-width:52ch;}

/* ══════════ RESPONSIVE ══════════ */
@media (min-width:1700px){
  .jn-scene{max-width:1520px;}
  .jn-band{height:clamp(250px,15vw,300px);}
  .jn{--mount-w:46%;--mount-h:88%;--mount-px:60%;}
  .jn-ring{width:54px;height:54px;}
  .ts-card{width:clamp(320px,20vw,368px);}
}
@media (max-width:1400px){
  .jn{--mount-w:54%;--mount-h:88%;--mount-px:62%;}
}
@media (max-width:1180px){
  .jn-text .jn-cell{min-height:140px;}
  .jn{--mount-w:58%;--mount-h:84%;}
  .wc-grid{grid-template-columns:repeat(3,1fr);}
}
@media (max-width:1080px){
  .fp-in{grid-template-columns:1fr;gap:36px;}
  .fp-media{max-width:400px;}
  .fp-badge.b1{right:-4%;}
  .fp-badge.b2{left:-4%;}
  .fp-stats{grid-template-columns:repeat(2,1fr);}
  .fp-stat:nth-child(2n){border-right:1px solid var(--ld);}
  .fp-stat:nth-child(3),.fp-stat:last-child{border-bottom:1px solid var(--ld);}
  .ach-grid{grid-template-columns:repeat(2,1fr);}
  .val-grid{grid-template-columns:repeat(2,1fr);}
}
@media (max-width:1024px){
  .aw2-main{grid-template-columns:1fr;}
  .aw2-media{min-height:clamp(320px,52vw,440px);}
  .aw2-stage{min-height:290px;}
  .aw2-arrow{top:24%;}
  .aw2-strip{grid-template-columns:repeat(3,1fr);}
  .aw2-card:nth-child(n+4){display:none;}
}
@media (max-width:1020px){
  .c4{grid-template-columns:repeat(2,1fr);}
  .val-mv{grid-template-columns:1fr;}
  .wc-grid{grid-template-columns:repeat(2,1fr);}
}

/* ══════════ JOURNEY → MOBILE VERTICAL CLIMB ══════════ */
@media (max-width:980px){
  .jn-scene{display:none;}
  .jn{padding-inline:clamp(16px,4vw,28px);
    background:
      radial-gradient(600px 400px at 84% 18%,rgba(232,169,60,.09),transparent 64%),
      linear-gradient(180deg,#08080B,#0A090C 45%,#08080B);}
  .jn-glow{display:none;}

  .jn-mob{display:block;position:relative;z-index:3;
    max-width:520px;margin:0 auto;padding-left:46px;}

  /* the spine */
  .jn-mtrack{position:absolute;left:19px;top:10px;bottom:10px;width:2px;z-index:0;}
  .jn-mline{position:absolute;inset:0;border-radius:2px;
    background:linear-gradient(180deg,
      rgba(232,169,60,.18) 0%,
      rgba(232,169,60,.55) 14%,
      rgba(232,169,60,.85) 70%,
      #FFE7B0 96%);
    box-shadow:0 0 12px -2px rgba(232,169,60,.4);}

  /* base camp / summit markers */
  .jn-mmark{position:relative;z-index:2;
    display:flex;align-items:center;gap:14px;
    margin-left:-46px;padding-left:6px;}
  .jn-mmark.start{margin-bottom:22px;}
  .jn-mmark.end{margin-top:6px;}
  .jn-mmark-dot{display:grid;place-items:center;
    width:26px;height:26px;margin-left:7px;flex-shrink:0;
    border-radius:50%;background:#0B0A0D;
    border:1.5px dashed rgba(232,169,60,.5);}
  .jn-mmark-dot::after{content:'';width:6px;height:6px;border-radius:50%;
    background:var(--gold-dim);}
  .jn-mmark-peak{display:grid;place-items:center;
    width:40px;height:40px;flex-shrink:0;border-radius:50%;
    color:#1A1203;background:linear-gradient(140deg,#FFE7B0,#E8A93C 60%,#C08420);
    box-shadow:0 0 26px -4px rgba(232,169,60,.95);}
  .jn-mmark-t{font-size:9.5px;font-weight:800;letter-spacing:.24em;
    text-transform:uppercase;color:var(--gold-dim);}
  .jn-mmark-t.gold{color:var(--gold-lit);font-size:10.5px;}

  /* each milestone */
  .jn-mstep{position:relative;z-index:2;padding-bottom:16px;}
  .jn-mstep.last{padding-bottom:20px;}

  .jn-mnode{position:absolute;left:-46px;top:14px;z-index:3;
    display:grid;place-items:center;width:38px;height:38px;
    border-radius:50%;color:var(--gold);
    background:radial-gradient(circle at 50% 28%,#1B1610,#0A090B);
    border:1.5px solid rgba(232,169,60,.65);
    box-shadow:0 0 0 5px #09080B,0 0 20px -4px rgba(232,169,60,.75);}

  .jn-mcard{position:relative;overflow:hidden;
    padding:16px 18px 18px;border-radius:14px;
    background:linear-gradient(158deg,rgba(23,21,19,.9),rgba(12,11,14,.94));
    border:1px solid rgba(255,255,255,.07);}
  .jn-mcard::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;
    background:linear-gradient(180deg,var(--gold),rgba(232,169,60,.15));}
  .jn-mstep.last .jn-mcard{border-color:rgba(232,169,60,.45);
    background:linear-gradient(158deg,rgba(38,30,16,.85),rgba(13,11,13,.94));
    box-shadow:0 18px 44px -24px rgba(232,169,60,.8);}

  .jn-mtop{display:flex;align-items:baseline;justify-content:space-between;
    gap:12px;margin-bottom:8px;}
  .jn-my{font-size:22px;font-weight:800;line-height:1;letter-spacing:-.02em;
    color:var(--gold);font-variant-numeric:tabular-nums;}
  .jn-mcount{font-size:10px;font-weight:700;letter-spacing:.12em;
    color:rgba(232,169,60,.45);font-variant-numeric:tabular-nums;}
  .jn-mcount i{font-style:normal;opacity:.55;}

  .jn-mcard h3{margin:0 0 8px;font-size:15px;font-weight:700;
    line-height:1.34;letter-spacing:-.02em;color:#FFF;}
  .jn-mcard p{margin:0;font-size:12.5px;line-height:1.75;color:#95918A;}

  .jn-quote{margin-top:clamp(26px,4vw,36px);}
}

@media (max-width:900px){
  .fd-in{grid-template-columns:1fr;gap:34px;}
  .fd-left{max-width:460px;}
  .fd-frame{aspect-ratio:5/4;}
  .fd-stage{min-height:220px;}
  .fd-left::after{left:-10px;top:16px;right:16px;bottom:-12px;}
}
@media (max-width:760px){
  .head{text-align:left;}
  .head.center-d{text-align:left;}
  .head.center-d br{display:none;}
  .jn-head{text-align:left;}
  .jn-head br{display:none;}
  .jn-quote{text-align:left;padding:24px 20px;}
  .jn-qm{left:22px;transform:none;}
  .ach-quote{text-align:left;}
  .ach-qm{left:24px;transform:none;}
  .aw2-head{text-align:left;}
  .aw2-strip{grid-template-columns:repeat(2,1fr);}
  .aw2-card:nth-child(n+3){display:none;}
  .wc-foot{flex-direction:column;align-items:flex-start;}
  .ts-card{width:clamp(250px,72vw,290px);padding:22px 22px 18px;}
  .ts-mark{font-size:80px;}
  .ts-score{gap:13px;padding:12px 20px 12px 18px;}
  .ts-score-n{font-size:29px;}
}
@media (max-width:520px){
  .c4,.ach-grid,.val-grid,.wc-grid{grid-template-columns:1fr;}
  .nk .btn{width:100%;justify-content:center;}
  .fp-frame{border-radius:16px;}
  .fp-ring{display:none;}
  .fp-badge{padding:10px 14px;}
  .fp-badge b{font-size:17px;}
  .fp-badge i{font-size:8.5px;}
  .fp-badge.b1{right:-2%;top:6%;}
  .fp-badge.b2{left:-2%;bottom:8%;}
  .fp-stats{grid-template-columns:1fr;}
  .fp-stat{border-right:1px solid var(--ld);}
  .fp-stat:nth-child(3){border-bottom:none;}
  .fd-frame{aspect-ratio:1;border-radius:16px;}
  .fd-stage{min-height:264px;padding:20px 18px;}
  .fd-slide{inset:20px 18px;}
  .fd-thumbs{gap:7px;}
  .fd-thumb{border-radius:9px;}
  .fd-left::after{display:none;}
  .jn-mob{padding-left:42px;}
  .jn-mtrack{left:17px;}
  .jn-mnode{left:-42px;width:34px;height:34px;}
  .jn-mmark{margin-left:-42px;}
  .jn-mmark-dot{margin-left:5px;}
  .jn-my{font-size:20px;}
  .jn-mcard{padding:15px 16px 17px;}
  .aw2-media{min-height:300px;border-radius:16px;}
  .aw2-ghost{font-size:60px;}
  .aw2-stage{min-height:320px;}
  .aw2-slide h3{font-size:1.3rem;}
  .aw2-strip{grid-template-columns:1fr;}
  .aw2-card:nth-child(n+2){display:none;}
  .aw2-card{flex-direction:row;align-items:stretch;}
  .aw2-card-img{width:88px;height:auto;flex-shrink:0;}
  .aw2-arrow{width:42px;height:42px;}
  .wc-foot .btn{width:100%;}
  .ts-head h2{font-size:1.5rem;}
  .ts-foot .btn{width:auto;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .jn-node[data-rv]{opacity:1;transform:translate(-50%,50%);}
  .jn-stem[data-rv]{opacity:1;transform:translateX(-50%);}
  .fp-badge{animation:none;}
  .fd-img,.aw2-img{transition:opacity .2s;transform:none;}
  .fd-bar i{animation:none;transform:scaleX(1);}
  .fp-kick::before{animation:none;}
  .jn-path{stroke-dashoffset:0;animation:none;}
  .jn-tip{opacity:1;animation:none;}
  .aw2-ghost,.aw2-year{animation:none;}
  .ts-track{animation:none;}
  .ts-row{-webkit-mask-image:none;mask-image:none;overflow-x:auto;}
  .nk *{transition-duration:.01ms !important;}
}
`,Ni=`/news-hero.png`,Pi=`https://script.google.com/macros/s/AKfycbwvp6K5Y0vDtnmFxhpbcDeJIIsvULRtXIzPLs4gFHLyBYDhuHJmu2kdAcGLBGURv-Ak/exec`,Fi=8,Ii=[`All News`,`Market Analysis`,`Academy Updates`,`Trading Insights`,`Economy`,`Events`,`Press Releases`],Li=[`Inflation`,`FederalReserve`,`Gold`,`Stocks`,`TradingStrategy`,`MarketOutlook`],Ri={Forex:[{label:`EUR/USD`,flag:`🇪🇺`,fx:`eur`,invert:!0},{label:`GBP/USD`,flag:`🇬🇧`,fx:`gbp`,invert:!0},{label:`USD/JPY`,flag:`🇯🇵`,fx:`jpy`,invert:!1},{label:`USD/INR`,flag:`🇮🇳`,fx:`inr`,invert:!1},{label:`AUD/USD`,flag:`🇦🇺`,fx:`aud`,invert:!0}],Commodities:[{label:`Gold`,flag:`🥇`,fx:`xau`,invert:!0},{label:`Silver`,flag:`🥈`,fx:`xag`,invert:!0},{label:`Platinum`,flag:`⚪`,fx:`xpt`,invert:!0},{label:`Palladium`,flag:`🔘`,fx:`xpd`,invert:!0}],Crypto:[{label:`BTC/USD`,flag:`₿`,binance:`BTCUSDT`},{label:`ETH/USD`,flag:`Ξ`,binance:`ETHUSDT`},{label:`SOL/USD`,flag:`◎`,binance:`SOLUSDT`},{label:`BNB/USD`,flag:`◈`,binance:`BNBUSDT`},{label:`XRP/USD`,flag:`✕`,binance:`XRPUSDT`}]},P={arrow:`M5 12h13M12 5l7 7-7 7`,search:`M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,cal:`M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,empty:`M4 6h16v13H4zM4 10h16M8 3v4M16 3v4`,star:`M12 2.6l2.85 5.9 6.45.92-4.67 4.5 1.11 6.4L12 17.3l-5.74 3.02 1.11-6.4L2.7 9.42l6.45-.92z`,chart:`M3 3v18h18M7 15l3.5-4 3 2.5L21 7`,mail:`M3 5h18v14H3zM3 7l9 6.5L21 7`,fire:`M12 22c4 0 6.5-2.6 6.5-6 0-4.4-4-5.6-3.2-10C12.6 7.4 12 9.6 12 11c-1-.9-1.4-2.2-1.4-3.6C8 9.6 5.5 12 5.5 16c0 3.4 2.5 6 6.5 6z`,grid:`M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z`,list:`M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01`,chev:`M6 9l6 6 6-6`,doc:`M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5`,check:`M20 6L9 17l-5-5`},F=({d:e,size:t=20,sw:n=1.7,fill:r=`none`})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:r,stroke:r===`none`?`currentColor`:`none`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})}),zi=e=>{if(!e)return``;let t=new Date(e);return isNaN(t)?``:t.toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`})},Bi=e=>{let t=(e||``).trim().split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(t/200))},Vi=(e,t=150)=>{let n=(e||``).replace(/\s+/g,` `).trim();return n.length>t?n.slice(0,t).replace(/\s\S*$/,``)+`…`:n},Hi=e=>e==null||isNaN(e)?`—`:e>=1e3?e.toLocaleString(`en-US`,{maximumFractionDigits:2}):e>=10?e.toFixed(2):e.toFixed(4);function Ui({points:e,up:t}){if(!e||e.length<2)return(0,O.jsx)(`span`,{className:`mk-spark flat`,"aria-hidden":`true`});let n=Math.min(...e),r=Math.max(...e)-n||1,i=e.map((t,i)=>`${i/(e.length-1)*56},${16-(t-n)/r*13}`).join(` L`);return(0,O.jsx)(`svg`,{className:`mk-spark`,viewBox:`0 0 56 18`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`M${i}`,fill:`none`,stroke:t?`#3FBE83`:`#D96060`,strokeWidth:`1.4`,strokeLinecap:`round`,strokeLinejoin:`round`})})}function Wi(){let[e,t]=(0,_.useState)(`Forex`),[n,r]=(0,_.useState)({}),i=(0,_.useRef)({}),a=(0,_.useRef)({});return(0,_.useEffect)(()=>{let e=!0,t=(t,n,o)=>{if(!e)return;a.current[t]=n;let s=i.current[t]||[];s.push(n),i.current[t]=s.slice(-24),r(e=>({...e,[t]:{price:n,chg:o,pts:[...i.current[t]]}}))},n=async()=>{let e=Ri.Crypto;try{let n=JSON.stringify(e.map(e=>e.binance));(await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(n)}`).then(e=>e.json())).forEach(n=>{let r=e.find(e=>e.binance===n.symbol);r&&t(r.label,+n.lastPrice,+n.priceChangePercent)})}catch{}let n=[...Ri.Forex,...Ri.Commodities];try{let e=(await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json`).then(e=>e.json())).usd||{};n.forEach(n=>{let r=e[n.fx];if(r==null)return;let i=n.invert?1/r:r,o=a.current[n.label];t(n.label,i,o?(i-o)/o*100:0)})}catch{}};n();let o=setInterval(()=>{document.hidden||n()},15e3);return()=>{e=!1,clearInterval(o)}},[]),(0,O.jsxs)(`div`,{className:`sb-card`,children:[(0,O.jsxs)(`div`,{className:`sb-head`,children:[(0,O.jsxs)(`h3`,{children:[(0,O.jsx)(F,{d:P.chart,size:16}),`Market Snapshot`]}),(0,O.jsxs)(`span`,{className:`sb-live`,children:[(0,O.jsx)(`i`,{}),`Live`]})]}),(0,O.jsx)(`div`,{className:`mk-tabs`,children:Object.keys(Ri).map(n=>(0,O.jsx)(`button`,{type:`button`,className:`mk-tab`+(e===n?` on`:``),onClick:()=>t(n),children:n},n))}),(0,O.jsx)(`ul`,{className:`mk-list`,children:Ri[e].map(e=>{let t=n[e.label],r=t&&t.chg>=0;return(0,O.jsxs)(`li`,{children:[(0,O.jsxs)(`span`,{className:`mk-sym`,children:[(0,O.jsx)(`b`,{"aria-hidden":`true`,children:e.flag}),e.label]}),(0,O.jsx)(`span`,{className:`mk-px`,children:t?Hi(t.price):`…`}),(0,O.jsx)(`span`,{className:`mk-ch `+(t?r?`up`:`dn`:`flat`),children:t?`${r?`+`:`−`}${Math.abs(t.chg).toFixed(2)}%`:`—`}),(0,O.jsx)(Ui,{points:t?.pts,up:r})]},e.label)})}),(0,O.jsx)(`p`,{className:`mk-note`,children:`Rates refresh every 15 seconds. Indicative only — not for trading decisions.`})]})}function Gi(){let[e,t]=(0,_.useState)(``),[n,r]=(0,_.useState)(`idle`),[i,a]=(0,_.useState)(``),o=async()=>{let n=e.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n)){a(`Enter a valid email`);return}a(``),r(`sending`);try{await fetch(Pi,{method:`POST`,mode:`no-cors`,body:new URLSearchParams({email:n,source:`news-sidebar`})}),r(`done`),t(``)}catch{r(`idle`),a(`Something went wrong. Try again.`)}};return(0,O.jsxs)(`div`,{className:`sb-card nl`,children:[(0,O.jsx)(`span`,{className:`nl-i`,children:(0,O.jsx)(F,{d:P.mail,size:20})}),(0,O.jsx)(`h3`,{children:`Never Miss an Update`}),(0,O.jsx)(`p`,{children:`Subscribe to our newsletter and get the latest news and insights delivered to you.`}),n===`done`?(0,O.jsxs)(`p`,{className:`nl-ok`,children:[(0,O.jsx)(F,{d:P.check,size:16,sw:2.3}),`You're on the list.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`div`,{className:`nl-row`,children:[(0,O.jsx)(`input`,{type:`email`,value:e,placeholder:`Enter your email address`,"aria-label":`Email address`,onChange:e=>{t(e.target.value),a(``)},onKeyDown:e=>e.key===`Enter`&&o()}),(0,O.jsx)(`button`,{type:`button`,onClick:o,disabled:n===`sending`,children:n===`sending`?`…`:`Subscribe`})]}),i&&(0,O.jsx)(`span`,{className:`nl-err`,children:i})]})]})}function Ki(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)(`loading`),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(Ii[0]),[c,l]=(0,_.useState)(`Latest`),[u,d]=(0,_.useState)(`grid`),[f,p]=(0,_.useState)(Fi);(0,_.useEffect)(()=>{let e=!0;return Qn.get(`/api/news`).then(n=>{e&&(t(Array.isArray(n)?n:[]),r(`ok`))}).catch(()=>e&&r(`error`)),()=>{e=!1}},[]);let m=(0,_.useMemo)(()=>{let t=i.trim().toLowerCase(),n=e;return o!==Ii[0]&&(n=n.filter(e=>e.category===o)),t&&(n=n.filter(e=>(e.title||``).toLowerCase().includes(t)||(e.body||``).toLowerCase().includes(t))),n=[...n].sort((e,t)=>{let n=new Date(t.created_at)-new Date(e.created_at);return c===`Latest`?n:-n}),n},[e,i,o,c]),[h,...g]=m,v=g.slice(0,f),y=e=>{e(),p(Fi)};return(0,O.jsxs)(`div`,{className:`nw`,children:[(0,O.jsx)(`style`,{children:qi}),(0,O.jsxs)(`section`,{className:`nw-hero`,style:{backgroundImage:`url(${Ni})`},children:[(0,O.jsx)(`span`,{className:`nw-hero-scrim`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`nw-wrap nw-hero-in`,children:[(0,O.jsxs)(`span`,{className:`nw-kick`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Stay informed. Stay ahead.`]}),(0,O.jsxs)(`h1`,{children:[`News & `,(0,O.jsx)(`em`,{children:`Insights`})]}),(0,O.jsxs)(`p`,{children:[`Expert analysis, market updates, and trading insights`,(0,O.jsx)(`br`,{}),`to help you navigate the financial markets with confidence.`]}),(0,O.jsxs)(`a`,{href:`#nw-feed`,className:`nw-btn gold`,children:[`Explore All News `,(0,O.jsx)(F,{d:P.arrow,size:15})]})]})]}),(0,O.jsx)(`div`,{className:`nw-bar`,id:`nw-feed`,children:(0,O.jsxs)(`div`,{className:`nw-wrap nw-bar-in`,children:[(0,O.jsx)(`div`,{className:`nw-cats`,children:Ii.map(e=>(0,O.jsx)(`button`,{type:`button`,className:`nw-cat`+(o===e?` on`:``),onClick:()=>y(()=>s(e)),children:e},e))}),(0,O.jsxs)(`div`,{className:`nw-tools`,children:[(0,O.jsxs)(`label`,{className:`nw-sort`,children:[(0,O.jsx)(`span`,{children:`Sort by:`}),(0,O.jsxs)(`select`,{value:c,onChange:e=>l(e.target.value),children:[(0,O.jsx)(`option`,{children:`Latest`}),(0,O.jsx)(`option`,{children:`Oldest`})]}),(0,O.jsx)(F,{d:P.chev,size:14})]}),(0,O.jsxs)(`div`,{className:`nw-view`,children:[(0,O.jsx)(`button`,{type:`button`,className:u===`grid`?`on`:``,onClick:()=>d(`grid`),"aria-label":`Grid view`,children:(0,O.jsx)(F,{d:P.grid,size:15})}),(0,O.jsx)(`button`,{type:`button`,className:u===`list`?`on`:``,onClick:()=>d(`list`),"aria-label":`List view`,children:(0,O.jsx)(F,{d:P.list,size:15})})]})]})]})}),(0,O.jsx)(`section`,{className:`nw-body`,children:(0,O.jsxs)(`div`,{className:`nw-wrap nw-shell`,children:[(0,O.jsxs)(`div`,{className:`nw-main`,children:[(0,O.jsxs)(`label`,{className:`nw-search`,children:[(0,O.jsx)(F,{d:P.search,size:16}),(0,O.jsx)(`input`,{type:`search`,value:i,placeholder:`Search articles…`,"aria-label":`Search news`,onChange:e=>y(()=>a(e.target.value))}),i&&(0,O.jsx)(`button`,{type:`button`,onClick:()=>a(``),"aria-label":`Clear search`,children:`Clear`})]}),n===`loading`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`div`,{className:`nw-skel lead`}),(0,O.jsx)(`div`,{className:`nw-grid`,children:Array.from({length:4}).map((e,t)=>(0,O.jsx)(`div`,{className:`nw-skel`},t))})]}),n===`error`&&(0,O.jsxs)(`div`,{className:`nw-msg`,children:[(0,O.jsx)(`span`,{className:`nw-msg-i err`,children:(0,O.jsx)(F,{d:P.alert,size:22})}),(0,O.jsx)(`h3`,{children:`Couldn't load the news`}),(0,O.jsx)(`p`,{children:`Something went wrong reaching the server. Please refresh, or try again in a moment.`})]}),n===`ok`&&m.length===0&&(0,O.jsxs)(`div`,{className:`nw-msg`,children:[(0,O.jsx)(`span`,{className:`nw-msg-i`,children:(0,O.jsx)(F,{d:P.empty,size:22})}),(0,O.jsx)(`h3`,{children:i||o!==Ii[0]?`No matches`:`Nothing published yet`}),(0,O.jsx)(`p`,{children:i||o!==Ii[0]?`Try a different search or category.`:`New posts will appear here as soon as they go live.`}),(i||o!==Ii[0])&&(0,O.jsx)(`button`,{type:`button`,className:`nw-btn ghost`,onClick:()=>y(()=>{a(``),s(Ii[0])}),children:`Reset filters`})]}),n===`ok`&&h&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(D,{to:`/news/${h.slug}`,className:`nw-lead`,children:[(0,O.jsxs)(`span`,{className:`nw-lead-media`,children:[h.image_path?(0,O.jsx)(`img`,{src:h.image_path,alt:``,loading:`lazy`}):(0,O.jsx)(`span`,{className:`nw-ph`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`nw-lead-scrim`,"aria-hidden":`true`}),(0,O.jsxs)(`span`,{className:`nw-feat`,children:[(0,O.jsx)(F,{d:P.star,size:11,fill:`currentColor`}),`Featured`]})]}),(0,O.jsxs)(`span`,{className:`nw-lead-txt`,children:[(0,O.jsx)(`span`,{className:`nw-date`,children:zi(h.created_at)}),(0,O.jsx)(`h2`,{children:h.title}),(0,O.jsx)(`p`,{children:Vi(h.body,190)}),(0,O.jsxs)(`span`,{className:`nw-lead-foot`,children:[(0,O.jsxs)(`span`,{className:`nw-by`,children:[(0,O.jsx)(`b`,{"aria-hidden":`true`,children:`N`}),`Nishkam Research Team`]}),(0,O.jsxs)(`span`,{className:`nw-more`,children:[`Read More `,(0,O.jsx)(F,{d:P.arrow,size:14})]})]})]})]}),(0,O.jsx)(`div`,{className:`nw-grid`+(u===`list`?` as-list`:``),children:v.map(e=>(0,O.jsxs)(D,{to:`/news/${e.slug}`,className:`nw-card`,children:[(0,O.jsx)(`span`,{className:`nw-card-media`,children:e.image_path?(0,O.jsx)(`img`,{src:e.image_path,alt:``,loading:`lazy`}):(0,O.jsx)(`span`,{className:`nw-ph`,"aria-hidden":`true`})}),(0,O.jsxs)(`span`,{className:`nw-card-txt`,children:[(0,O.jsxs)(`span`,{className:`nw-card-top`,children:[e.category&&(0,O.jsx)(`span`,{className:`nw-tagx`,children:e.category}),(0,O.jsx)(`span`,{className:`nw-date`,children:zi(e.created_at)})]}),(0,O.jsx)(`h3`,{children:e.title}),(0,O.jsx)(`p`,{children:Vi(e.body)}),(0,O.jsxs)(`span`,{className:`nw-more sm`,children:[`Read More `,(0,O.jsx)(F,{d:P.arrow,size:13})]})]})]},e.id))}),g.length>f&&(0,O.jsxs)(`div`,{className:`nw-load`,children:[(0,O.jsx)(`button`,{type:`button`,className:`nw-btn gold`,onClick:()=>p(e=>e+Fi),children:`Load more articles`}),(0,O.jsxs)(`p`,{children:[`Showing `,v.length+1,` of `,m.length]})]}),(0,O.jsxs)(`div`,{className:`nw-promo`,children:[(0,O.jsx)(`span`,{className:`nw-promo-i`,children:(0,O.jsx)(F,{d:P.doc,size:22})}),(0,O.jsxs)(`span`,{className:`nw-promo-t`,children:[(0,O.jsx)(`b`,{children:`In-Depth Analysis by Industry Experts`}),(0,O.jsx)(`small`,{children:`Get detailed reports, exclusive insights, and expert opinions to make informed trading and investment decisions.`})]}),(0,O.jsxs)(D,{to:`/free-learning`,className:`nw-btn line`,children:[`Start learning `,(0,O.jsx)(F,{d:P.arrow,size:14})]})]})]})]}),(0,O.jsxs)(`aside`,{className:`nw-side`,children:[(0,O.jsx)(Wi,{}),(0,O.jsx)(Gi,{}),(0,O.jsxs)(`div`,{className:`sb-card`,children:[(0,O.jsx)(`div`,{className:`sb-head`,children:(0,O.jsxs)(`h3`,{children:[(0,O.jsx)(F,{d:P.fire,size:16}),`Trending Topics`]})}),(0,O.jsx)(`div`,{className:`tp-wrap`,children:Li.map(e=>(0,O.jsxs)(`button`,{type:`button`,className:`tp`,onClick:()=>y(()=>a(e)),children:[`#`,e]},e))})]})]})]})})]})}var qi=`
.nw{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#121117;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --up:#3FBE83;--dn:#D96060;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.nw *{font-family:inherit;box-sizing:border-box;}
.nw-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,44px);position:relative;z-index:2;}
.nw em{font-style:normal;color:var(--gold);}
.nw a{text-decoration:none;color:inherit;}
.nw :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

/* ══ HERO ══ */
.nw-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center right;
  padding:clamp(52px,7vw,104px) 0 clamp(48px,6vw,92px);}
.nw-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.96) 0%,rgba(8,8,11,.86) 32%,rgba(8,8,11,.42) 58%,rgba(8,8,11,.2) 100%),
    linear-gradient(180deg,rgba(8,8,11,.5),transparent 30%,rgba(8,8,11,.7));}
.nw-hero-in{max-width:640px;}
.nw-kick{display:inline-flex;align-items:center;gap:11px;margin-bottom:16px;
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.nw-kick i{width:26px;height:1.5px;background:var(--gold);flex-shrink:0;}
.nw-hero h1{margin:0 0 16px;font-size:clamp(2rem,4.6vw,3.4rem);font-weight:800;
  line-height:1.08;letter-spacing:-.035em;color:#FFF;
  text-shadow:0 2px 30px rgba(0,0,0,.9);}
.nw-hero p{margin:0 0 clamp(24px,3vw,34px);font-size:clamp(13.5px,1.05vw,15px);
  line-height:1.78;color:#B4B0A8;text-shadow:0 1px 18px rgba(0,0,0,.9);}

/* ══ TOOLBAR ══ */
.nw-bar{position:relative;z-index:3;
  background:rgba(11,10,14,.96);border-block:1px solid var(--ld);
  backdrop-filter:blur(12px);}
.nw-bar-in{display:flex;align-items:center;justify-content:space-between;
  gap:18px;padding-block:12px;}
.nw-cats{display:flex;align-items:center;gap:5px;flex:1;min-width:0;
  overflow-x:auto;scrollbar-width:none;}
.nw-cats::-webkit-scrollbar{display:none;}
.nw-cat{flex-shrink:0;padding:9px 17px;border-radius:9px;border:0;cursor:pointer;
  background:none;color:rgba(238,235,228,.66);
  font-family:var(--fh);font-size:12.5px;font-weight:600;white-space:nowrap;
  transition:background .26s,color .26s;}
.nw-cat:hover{color:#FFF;background:rgba(255,255,255,.05);}
.nw-cat.on{background:var(--gold);color:#1A1203;font-weight:700;
  box-shadow:0 6px 18px -8px rgba(232,169,60,.85);}

.nw-tools{display:flex;align-items:center;gap:14px;flex-shrink:0;}
.nw-sort{position:relative;display:flex;align-items:center;gap:8px;
  font-size:11.5px;color:var(--dim);}
.nw-sort select{appearance:none;-webkit-appearance:none;cursor:pointer;
  padding:8px 26px 8px 10px;border-radius:8px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  color:var(--paper);font-family:var(--fh);font-size:12px;font-weight:600;outline:none;}
.nw-sort select option{background:#13131B;}
.nw-sort>svg{position:absolute;right:9px;pointer-events:none;color:var(--gold);}

.nw-view{display:flex;gap:3px;padding:3px;border-radius:9px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);}
.nw-view button{display:grid;place-items:center;width:30px;height:28px;
  border:0;border-radius:6px;cursor:pointer;background:none;
  color:rgba(238,235,228,.5);transition:background .24s,color .24s;}
.nw-view button:hover{color:#FFF;}
.nw-view button.on{background:var(--gold);color:#1A1203;}

/* ══ BODY ══ */
.nw-body{padding:clamp(24px,3.4vw,40px) 0 clamp(56px,6.5vw,96px);
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.nw-shell{display:grid;grid-template-columns:minmax(0,1fr) 340px;
  gap:clamp(18px,2.2vw,30px);align-items:start;}
.nw-main{min-width:0;}

.nw-search{display:flex;align-items:center;gap:11px;margin-bottom:clamp(16px,2vw,22px);
  padding:12px 17px;border-radius:12px;
  background:rgba(0,0,0,.4);border:1px solid var(--ld);
  transition:border-color .28s,box-shadow .28s;}
.nw-search:focus-within{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.nw-search>svg{flex-shrink:0;color:var(--gold);}
.nw-search input{flex:1;min-width:0;border:0;background:none;outline:none;
  color:var(--paper);font-size:13.5px;font-family:var(--fh);}
.nw-search input::placeholder{color:#4E4B47;}
.nw-search button{flex-shrink:0;border:0;background:none;cursor:pointer;color:var(--gold);
  font-family:var(--fh);font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;}

/* ── featured ── */
.nw-lead{position:relative;display:block;overflow:hidden;border-radius:16px;
  min-height:clamp(280px,32vw,380px);
  border:1px solid var(--ld);background:#0F0E13;
  transition:transform .4s var(--ez),border-color .4s,box-shadow .4s;}
.nw-lead:hover{transform:translateY(-4px);border-color:rgba(232,169,60,.45);
  box-shadow:0 30px 64px -30px rgba(232,169,60,.45);}
.nw-lead-media{position:absolute;inset:0;}
.nw-lead-media img{width:100%;height:100%;object-fit:cover;display:block;
  transition:transform .7s var(--ez);}
.nw-lead:hover .nw-lead-media img{transform:scale(1.04);}
.nw-lead-scrim{position:absolute;inset:0;
  background:linear-gradient(94deg,rgba(9,8,12,.95) 0%,rgba(9,8,12,.8) 34%,rgba(9,8,12,.25) 62%,transparent 100%);}
.nw-feat{position:absolute;top:16px;left:16px;z-index:3;
  display:inline-flex;align-items:center;gap:7px;
  padding:7px 14px;border-radius:8px;background:var(--gold);color:#1A1203;
  font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
  box-shadow:0 8px 20px -8px rgba(232,169,60,.9);}
.nw-lead-txt{position:relative;z-index:2;display:flex;flex-direction:column;
  justify-content:center;height:100%;min-height:inherit;
  max-width:56%;padding:clamp(24px,3vw,40px);}
.nw-date{font-size:11.5px;font-weight:500;color:var(--dim);}
.nw-lead-txt h2{margin:10px 0 12px;font-size:clamp(1.3rem,2.3vw,1.85rem);font-weight:800;
  line-height:1.24;letter-spacing:-.025em;color:#FFF;}
.nw-lead-txt>p{margin:0 0 24px;font-size:13px;line-height:1.76;color:#A9A49C;}
.nw-lead-foot{display:flex;align-items:center;justify-content:space-between;
  gap:16px;flex-wrap:wrap;}
.nw-by{display:inline-flex;align-items:center;gap:10px;
  font-size:11.5px;font-weight:600;color:#B4B0A8;}
.nw-by b{display:grid;place-items:center;width:28px;height:28px;flex-shrink:0;
  border-radius:50%;font-size:12px;font-weight:800;color:#1A1203;
  background:linear-gradient(140deg,#FFD98A,#E8A93C 55%,#B8801F);}

.nw-more{display:inline-flex;align-items:center;gap:8px;
  font-size:12px;font-weight:700;letter-spacing:.03em;color:var(--gold);}
.nw-more svg{transition:transform .3s;}
.nw-lead:hover .nw-more svg,.nw-card:hover .nw-more svg{transform:translateX(4px);}
.nw-more.sm{font-size:11px;margin-top:auto;padding-top:14px;}

.nw-ph{display:block;width:100%;height:100%;
  background:
    radial-gradient(70% 90% at 30% 20%,rgba(232,169,60,.16),transparent 70%),
    linear-gradient(150deg,#1A1712,#0C0B0D);}

/* ── grid ── */
.nw-grid{display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);margin-top:clamp(14px,1.8vw,22px);}
.nw-card{display:flex;flex-direction:column;overflow:hidden;border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:transform .36s var(--ez),border-color .36s,box-shadow .36s;}
.nw-card:hover{transform:translateY(-5px);border-color:rgba(232,169,60,.45);
  box-shadow:0 22px 46px -24px rgba(232,169,60,.45);}
.nw-card-media{display:block;height:clamp(110px,10vw,132px);overflow:hidden;
  background:#0F0E13;flex-shrink:0;}
.nw-card-media img{width:100%;height:100%;object-fit:cover;display:block;
  filter:brightness(.85);transition:transform .6s var(--ez),filter .4s;}
.nw-card:hover .nw-card-media img{transform:scale(1.06);filter:brightness(1);}
.nw-card-txt{display:flex;flex-direction:column;flex:1;padding:15px 16px 17px;}
.nw-card-top{display:flex;align-items:center;justify-content:space-between;
  gap:8px;flex-wrap:wrap;margin-bottom:9px;}
.nw-tagx{padding:4px 9px;border-radius:5px;
  background:rgba(232,169,60,.12);border:1px solid rgba(232,169,60,.2);
  font-size:8.5px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;
  color:var(--gold-lit);}
.nw-card-top .nw-date{font-size:10.5px;}
.nw-card-txt h3{margin:0 0 9px;font-size:13.5px;font-weight:700;
  line-height:1.42;letter-spacing:-.012em;color:#FFF;}
.nw-card-txt>p{margin:0;font-size:11.5px;line-height:1.68;color:var(--mute);}

/* list view */
.nw-grid.as-list{grid-template-columns:1fr;}
.nw-grid.as-list .nw-card{flex-direction:row;}
.nw-grid.as-list .nw-card-media{width:clamp(140px,18vw,220px);height:auto;}
.nw-grid.as-list .nw-card-txt{padding:18px 22px;}
.nw-grid.as-list .nw-card-txt h3{font-size:16px;}
.nw-grid.as-list .nw-card-txt>p{font-size:12.5px;}

/* ── load more ── */
.nw-load{display:flex;flex-direction:column;align-items:center;gap:11px;
  margin-top:clamp(26px,3vw,38px);}
.nw-load p{margin:0;font-size:11px;color:var(--dim);}

.nw-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:13px 26px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.02em;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s;}
.nw-btn svg{transition:transform .3s;}
.nw-btn:hover svg{transform:translateX(3px);}
.nw-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.nw-btn.gold:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.nw-btn.ghost{background:rgba(255,255,255,.04);border-color:var(--ld);color:var(--paper);}
.nw-btn.ghost:hover{border-color:var(--lg);color:var(--gold);background:rgba(232,169,60,.08);}
.nw-btn.line{background:none;border-color:rgba(232,169,60,.5);color:var(--gold);flex-shrink:0;}
.nw-btn.line:hover{background:var(--gold);border-color:var(--gold);color:#1A1203;}

/* ── promo strip ── */
.nw-promo{display:flex;align-items:center;gap:clamp(14px,1.8vw,22px);
  margin-top:clamp(20px,2.4vw,30px);padding:clamp(18px,2vw,24px);
  border-radius:14px;
  background:linear-gradient(120deg,rgba(34,27,14,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.nw-promo-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:12px;background:rgba(232,169,60,.13);
  border:1px solid rgba(232,169,60,.24);color:var(--gold);}
.nw-promo-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;}
.nw-promo-t b{font-size:14.5px;font-weight:700;letter-spacing:-.015em;color:#FFF;}
.nw-promo-t small{font-size:11.5px;line-height:1.65;color:var(--mute);}

/* ══ SIDEBAR ══ */
.nw-side{display:flex;flex-direction:column;gap:clamp(14px,1.6vw,18px);
  position:sticky;top:20px;}
.sb-card{padding:clamp(18px,2vw,22px);border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);}
.sb-head{display:flex;align-items:center;justify-content:space-between;
  gap:12px;margin-bottom:16px;}
.sb-head h3{display:flex;align-items:center;gap:9px;margin:0;
  font-size:13.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;}
.sb-head h3 svg{color:var(--gold);}
.sb-live{display:inline-flex;align-items:center;gap:6px;
  font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--up);}
.sb-live i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(63,190,131,.75);animation:sbBlip 2.2s ease-out infinite;}
@keyframes sbBlip{70%{box-shadow:0 0 0 6px rgba(63,190,131,0)}100%{box-shadow:0 0 0 0 rgba(63,190,131,0)}}

.mk-tabs{display:flex;gap:3px;padding:3px;margin-bottom:14px;
  border-radius:9px;background:rgba(0,0,0,.4);border:1px solid var(--ld);}
.mk-tab{flex:1;padding:8px 6px;border:0;border-radius:6px;cursor:pointer;
  background:none;color:rgba(238,235,228,.55);
  font-family:var(--fh);font-size:11px;font-weight:600;
  transition:background .24s,color .24s;}
.mk-tab:hover{color:#FFF;}
.mk-tab.on{background:rgba(232,169,60,.15);color:var(--gold-lit);font-weight:700;}

.mk-list{list-style:none;margin:0;padding:0;}
.mk-list li{display:grid;grid-template-columns:1fr auto auto 56px;
  align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--ld);}
.mk-list li:last-child{border-bottom:none;padding-bottom:0;}
.mk-sym{display:inline-flex;align-items:center;gap:9px;min-width:0;
  font-size:11.5px;font-weight:700;color:#FFF;letter-spacing:.01em;}
.mk-sym b{font-size:14px;font-weight:400;line-height:1;flex-shrink:0;}
.mk-px{font-size:11.5px;font-weight:600;color:var(--paper);
  font-variant-numeric:tabular-nums;}
.mk-ch{font-size:10.5px;font-weight:700;font-variant-numeric:tabular-nums;
  text-align:right;min-width:52px;}
.mk-ch.up{color:var(--up)}.mk-ch.dn{color:var(--dn)}.mk-ch.flat{color:var(--dim)}
.mk-spark{width:56px;height:18px;display:block;}
.mk-spark.flat{border-bottom:1px dashed rgba(255,255,255,.12);height:1px;
  align-self:center;}
.mk-note{margin:14px 0 0;font-size:9.5px;line-height:1.6;color:var(--dim);}

/* newsletter */
.sb-card.nl{background:linear-gradient(150deg,rgba(36,29,15,.7),rgba(13,12,16,.92));
  border-color:var(--lg);}
.nl-i{display:grid;place-items:center;width:44px;height:44px;margin-bottom:14px;
  border-radius:12px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.24);color:var(--gold);}
.sb-card.nl h3{margin:0 0 8px;font-size:14.5px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.sb-card.nl>p{margin:0 0 16px;font-size:11.5px;line-height:1.68;color:var(--mute);}
.nl-row{display:flex;gap:7px;}
.nl-row input{flex:1;min-width:0;padding:11px 14px;border-radius:9px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);outline:none;
  color:var(--paper);font-family:var(--fh);font-size:12px;
  transition:border-color .26s;}
.nl-row input::placeholder{color:#4E4B47;}
.nl-row input:focus{border-color:var(--gold);}
.nl-row button{flex-shrink:0;padding:11px 18px;border:0;border-radius:9px;cursor:pointer;
  background:linear-gradient(135deg,#FFD98A,#E8A93C 55%,#C08420);color:#1A1203;
  font-family:var(--fh);font-size:12px;font-weight:700;
  transition:filter .26s,transform .26s;}
.nl-row button:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px);}
.nl-row button:disabled{opacity:.6;cursor:default;}
.nl-err{display:block;margin-top:9px;font-size:10.5px;color:#E06B6B;}
.nl-ok{display:flex;align-items:center;gap:9px;margin:0;
  font-size:12.5px;font-weight:600;color:#4CC98A;}

/* trending */
.tp-wrap{display:flex;flex-wrap:wrap;gap:7px;}
.tp{padding:8px 14px;border-radius:8px;cursor:pointer;
  background:rgba(232,169,60,.09);border:1px solid rgba(232,169,60,.2);
  color:var(--gold-lit);font-family:var(--fh);font-size:11px;font-weight:600;
  transition:background .26s,border-color .26s,transform .26s,color .26s;}
.tp:hover{background:var(--gold);border-color:var(--gold);color:#1A1203;
  transform:translateY(-2px);}

/* ── states ── */
.nw-msg{max-width:420px;margin:clamp(24px,4vw,54px) auto;text-align:center;}
.nw-msg-i{display:grid;place-items:center;width:60px;height:60px;margin:0 auto 18px;
  border-radius:50%;color:var(--gold);
  background:rgba(232,169,60,.1);border:1px solid var(--lg);}
.nw-msg-i.err{color:#E06B6B;background:rgba(224,107,107,.09);border-color:rgba(224,107,107,.3);}
.nw-msg h3{margin:0 0 10px;font-size:1.1rem;font-weight:800;letter-spacing:-.02em;color:#FFF;}
.nw-msg p{margin:0 0 18px;font-size:13px;line-height:1.75;color:var(--mute);}

.nw-skel{border-radius:14px;height:200px;border:1px solid var(--ld);
  background:linear-gradient(90deg,rgba(255,255,255,.03),rgba(255,255,255,.07),rgba(255,255,255,.03));
  background-size:200% 100%;animation:nwShim 1.4s linear infinite;}
.nw-skel.lead{height:clamp(280px,32vw,380px);}
@keyframes nwShim{from{background-position:200% 0}to{background-position:-200% 0}}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1180px){
  .nw-shell{grid-template-columns:1fr;}
  .nw-side{position:static;flex-direction:row;flex-wrap:wrap;}
  .nw-side>*{flex:1 1 300px;}
  .nw-grid{grid-template-columns:repeat(3,1fr);}
}
@media (max-width:900px){
  .nw-bar-in{flex-direction:column;align-items:stretch;gap:12px;}
  .nw-tools{justify-content:space-between;}
  .nw-lead-txt{max-width:none;}
  .nw-lead-scrim{background:linear-gradient(180deg,rgba(9,8,12,.5),rgba(9,8,12,.86) 45%,rgba(9,8,12,.96));}
  .nw-grid{grid-template-columns:repeat(2,1fr);}
  .nw-promo{flex-direction:column;align-items:flex-start;text-align:left;}
  .nw-promo .nw-btn{width:100%;}
}
@media (max-width:600px){
  .nw-grid{grid-template-columns:1fr;}
  .nw-grid.as-list .nw-card{flex-direction:column;}
  .nw-grid.as-list .nw-card-media{width:100%;height:150px;}
  .nw-hero{background-position:center;}
  .nw-lead{min-height:0;}
  .nw-lead-media{position:relative;height:180px;}
  .nw-lead-txt{height:auto;}
  .nw-side>*{flex:1 1 100%;}
  .nl-row{flex-direction:column;}
  .nl-row button{width:100%;}
  .mk-list li{grid-template-columns:1fr auto auto;}
  .mk-spark{display:none;}
}
@media (prefers-reduced-motion:reduce){
  .nw *{transition-duration:.01ms !important;animation:none !important;}
}
`,Ji={arrow:`M5 12h13M12 5l7 7-7 7`,back:`M19 12H6M11 5l-7 7 7 7`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,cal:`M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,link:`M9.5 14.5l5-5M10.5 6.5l1.7-1.7a4 4 0 0 1 5.6 5.6l-1.7 1.7M13.5 17.5l-1.7 1.7a4 4 0 0 1-5.6-5.6l1.7-1.7`,check:`M20 6L9 17l-5-5`,wa:`M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z`,x:`M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z`,li:`M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0`},Yi=({d:e,size:t=20,sw:n=1.7,fill:r=`none`})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:r,stroke:r===`none`?`currentColor`:`none`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})});function Xi(){let{slug:e}=kt(),[t,n]=(0,_.useState)(null),[r,i]=(0,_.useState)([]),[a,o]=(0,_.useState)(`loading`),[s,c]=(0,_.useState)(!1),[l,u]=(0,_.useState)(0);(0,_.useEffect)(()=>{let t=!0;return o(`loading`),window.scrollTo(0,0),Qn.get(`/api/news/${e}`).then(e=>{t&&(n(e),o(`ok`))}).catch(()=>t&&o(`missing`)),Qn.get(`/api/news`).then(e=>t&&i(Array.isArray(e)?e:[])).catch(()=>{}),()=>{t=!1}},[e]),(0,_.useEffect)(()=>{let e=()=>{let e=document.documentElement.scrollHeight-window.innerHeight;u(e>0?Math.min(1,window.scrollY/e):0)};return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[a]);let d=typeof window<`u`?window.location.href:``,f=async()=>{try{await navigator.clipboard.writeText(d),c(!0),setTimeout(()=>c(!1),2200)}catch{}},p=(t?.body||``).split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean),m=r.filter(t=>t.slug!==e).slice(0,3);return(0,O.jsxs)(`div`,{className:`nw np`,children:[(0,O.jsx)(`style`,{children:qi}),(0,O.jsx)(`style`,{children:Zi}),a===`ok`&&(0,O.jsx)(`span`,{className:`np-prog`,style:{transform:`scaleX(${l})`},"aria-hidden":`true`}),a===`loading`&&(0,O.jsxs)(`div`,{className:`np-load`,children:[(0,O.jsx)(`span`,{className:`np-spin`,"aria-hidden":`true`}),(0,O.jsx)(`p`,{children:`Loading article…`})]}),a===`missing`&&(0,O.jsx)(`section`,{className:`np-gone`,children:(0,O.jsxs)(`div`,{className:`nw-wrap`,children:[(0,O.jsx)(`span`,{className:`nw-msg-i err`,children:(0,O.jsx)(Yi,{d:Ji.alert,size:22})}),(0,O.jsx)(`h1`,{children:`Article not found`}),(0,O.jsx)(`p`,{children:`This post may have been unpublished, or the link is wrong.`}),(0,O.jsxs)(D,{to:`/news`,className:`nw-btn gold`,children:[`Back to all news `,(0,O.jsx)(Yi,{d:Ji.arrow,size:15})]})]})}),a===`ok`&&t&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`article`,{children:[(0,O.jsxs)(`header`,{className:`np-head`,children:[(0,O.jsx)(`span`,{className:`np-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`nw-wrap`,children:[(0,O.jsxs)(`nav`,{className:`np-crumb`,children:[(0,O.jsx)(D,{to:`/`,children:`Home`}),(0,O.jsx)(`b`,{"aria-hidden":`true`,children:`/`}),(0,O.jsx)(D,{to:`/news`,children:`News`}),(0,O.jsx)(`b`,{"aria-hidden":`true`,children:`/`}),(0,O.jsx)(`span`,{children:t.category||`Article`})]}),t.category&&(0,O.jsx)(`span`,{className:`nw-tagx np-cat`,children:t.category}),(0,O.jsx)(`h1`,{children:t.title}),(0,O.jsxs)(`div`,{className:`np-bar`,children:[(0,O.jsxs)(`div`,{className:`np-by`,children:[(0,O.jsx)(`span`,{className:`np-av`,"aria-hidden":`true`,children:`N`}),(0,O.jsxs)(`span`,{className:`np-by-t`,children:[(0,O.jsx)(`b`,{children:`Nishkam Research Team`}),(0,O.jsxs)(`span`,{className:`np-facts`,children:[(0,O.jsxs)(`i`,{children:[(0,O.jsx)(Yi,{d:Ji.cal,size:12}),zi(t.created_at)]}),(0,O.jsx)(`em`,{"aria-hidden":`true`}),(0,O.jsxs)(`i`,{children:[(0,O.jsx)(Yi,{d:Ji.clock,size:12}),Bi(t.body),` min read`]})]})]})]}),(0,O.jsxs)(`div`,{className:`np-share-row`,children:[(0,O.jsx)(`span`,{className:`np-share-l`,children:`Share`}),(0,O.jsx)(`a`,{className:`np-sh wa`,href:`https://wa.me/?text=${encodeURIComponent(t.title+` `+d)}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Share on WhatsApp`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`15`,height:`15`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Ji.wa})})}),(0,O.jsx)(`a`,{className:`np-sh x`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(t.title)}&url=${encodeURIComponent(d)}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Share on X`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Ji.x})})}),(0,O.jsx)(`a`,{className:`np-sh li`,href:`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(d)}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Share on LinkedIn`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`15`,height:`15`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Ji.li})})}),(0,O.jsx)(`button`,{type:`button`,className:`np-sh cp`+(s?` on`:``),onClick:f,"aria-label":`Copy link`,children:(0,O.jsx)(Yi,{d:s?Ji.check:Ji.link,size:15,sw:2})})]})]})]})]}),t.image_path&&(0,O.jsx)(`div`,{className:`nw-wrap`,children:(0,O.jsx)(`figure`,{className:`np-hero-img`,children:(0,O.jsx)(`img`,{src:t.image_path,alt:t.title})})}),(0,O.jsxs)(`div`,{className:`nw-wrap`,children:[(0,O.jsx)(`div`,{className:`np-body`,children:p.length>0?p.map((e,t)=>(0,O.jsx)(`p`,{children:e},t)):(0,O.jsx)(`p`,{className:`np-empty`,children:`This post has no content yet.`})}),(0,O.jsxs)(`div`,{className:`np-foot`,children:[(0,O.jsxs)(`div`,{className:`np-foot-l`,children:[(0,O.jsx)(`span`,{children:`Found this useful?`}),(0,O.jsx)(`b`,{children:`Share it with someone who trades.`})]}),(0,O.jsxs)(`div`,{className:`np-share-row`,children:[(0,O.jsx)(`a`,{className:`np-sh wa`,href:`https://wa.me/?text=${encodeURIComponent(t.title+` `+d)}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Share on WhatsApp`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`15`,height:`15`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Ji.wa})})}),(0,O.jsx)(`a`,{className:`np-sh x`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(t.title)}&url=${encodeURIComponent(d)}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Share on X`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Ji.x})})}),(0,O.jsx)(`a`,{className:`np-sh li`,href:`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(d)}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Share on LinkedIn`,children:(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`15`,height:`15`,fill:`currentColor`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:Ji.li})})}),(0,O.jsx)(`button`,{type:`button`,className:`np-sh cp`+(s?` on`:``),onClick:f,"aria-label":`Copy link`,children:(0,O.jsx)(Yi,{d:s?Ji.check:Ji.link,size:15,sw:2})})]})]}),(0,O.jsxs)(`aside`,{className:`np-cta`,children:[(0,O.jsxs)(`div`,{className:`np-cta-t`,children:[(0,O.jsx)(`b`,{children:`Want the full framework?`}),(0,O.jsx)(`small`,{children:`The free session covers the whole system end to end. No card, no commitment.`})]}),(0,O.jsxs)(D,{to:`/free-trading`,className:`nw-btn gold`,children:[`Book a free seat `,(0,O.jsx)(Yi,{d:Ji.arrow,size:15})]})]}),(0,O.jsxs)(D,{to:`/news`,className:`np-back`,children:[(0,O.jsx)(Yi,{d:Ji.back,size:15}),`Back to all articles`]})]})]}),m.length>0&&(0,O.jsx)(`section`,{className:`np-rel`,children:(0,O.jsxs)(`div`,{className:`nw-wrap`,children:[(0,O.jsxs)(`div`,{className:`np-sep`,children:[(0,O.jsx)(`span`,{children:`Keep reading`}),(0,O.jsx)(`i`,{"aria-hidden":`true`}),(0,O.jsxs)(D,{to:`/news`,children:[`View all `,(0,O.jsx)(Yi,{d:Ji.arrow,size:13})]})]}),(0,O.jsx)(`div`,{className:`nw-grid np-rel-grid`,children:m.map(e=>(0,O.jsxs)(D,{to:`/news/${e.slug}`,className:`nw-card`,children:[(0,O.jsx)(`span`,{className:`nw-card-media`,children:e.image_path?(0,O.jsx)(`img`,{src:e.image_path,alt:``,loading:`lazy`}):(0,O.jsx)(`span`,{className:`nw-ph`,"aria-hidden":`true`})}),(0,O.jsxs)(`span`,{className:`nw-card-txt`,children:[(0,O.jsxs)(`span`,{className:`nw-card-top`,children:[e.category&&(0,O.jsx)(`span`,{className:`nw-tagx`,children:e.category}),(0,O.jsx)(`span`,{className:`nw-date`,children:zi(e.created_at)})]}),(0,O.jsx)(`h3`,{children:e.title}),(0,O.jsx)(`p`,{children:Vi(e.body)}),(0,O.jsxs)(`span`,{className:`nw-more sm`,children:[`Read More `,(0,O.jsx)(Yi,{d:Ji.arrow,size:13})]})]})]},e.id))})]})})]})]})}var Zi=`
/* ── reading progress ── */
.np-prog{position:fixed;top:0;left:0;right:0;height:3px;z-index:900;
  transform-origin:left;transform:scaleX(0);
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  box-shadow:0 0 12px rgba(232,169,60,.7);}

.np-load{display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:16px;min-height:60vh;}
.np-load p{margin:0;font-size:13px;color:var(--dim);}
.np-spin{width:34px;height:34px;border-radius:50%;
  border:2px solid rgba(232,169,60,.18);border-top-color:var(--gold);
  animation:npSpin .8s linear infinite;}
@keyframes npSpin{to{transform:rotate(360deg)}}

.np-gone{padding:clamp(70px,10vw,140px) 0;text-align:center;}
.np-gone h1{margin:0 0 12px;font-size:clamp(1.4rem,3vw,2rem);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.np-gone p{margin:0 auto 26px;max-width:42ch;font-size:14px;line-height:1.75;color:var(--mute);}

/* ══ HEADER ══ */
.np-head{position:relative;overflow:hidden;
  padding:clamp(26px,3.4vw,42px) 0 clamp(28px,3.4vw,44px);
  background:
    radial-gradient(760px 420px at 24% -20%,rgba(232,169,60,.13),transparent 64%),
    linear-gradient(170deg,#12121A,#08080B 72%);
  border-bottom:1px solid var(--ld);}
.np-glow{position:absolute;top:-34%;right:-6%;width:460px;height:460px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.13),transparent 66%);filter:blur(70px);}

.np-crumb{display:flex;align-items:center;gap:9px;flex-wrap:wrap;
  margin-bottom:clamp(18px,2.2vw,26px);
  font-size:11.5px;font-weight:500;color:var(--dim);}
.np-crumb a{color:var(--dim);transition:color .25s;}
.np-crumb a:hover{color:var(--gold);}
.np-crumb b{font-weight:400;opacity:.35;}
.np-crumb span{color:var(--gold-lit);font-weight:600;}

.np-cat{display:inline-block;margin-bottom:16px;}

.np-head h1{margin:0 0 clamp(22px,2.8vw,32px);max-width:20ch;
  font-size:clamp(1.75rem,4.2vw,3rem);font-weight:800;
  line-height:1.1;letter-spacing:-.035em;color:#FFF;text-wrap:balance;}

/* ── author + share bar ── */
.np-bar{display:flex;align-items:center;justify-content:space-between;
  gap:20px;flex-wrap:wrap;
  padding-top:clamp(18px,2.2vw,24px);border-top:1px solid var(--ld);}

.np-by{display:flex;align-items:center;gap:13px;min-width:0;}
.np-av{display:grid;place-items:center;width:42px;height:42px;flex-shrink:0;
  border-radius:50%;font-size:16px;font-weight:800;color:#1A1203;
  background:linear-gradient(140deg,#FFD98A,#E8A93C 55%,#B8801F);
  box-shadow:0 6px 18px -7px rgba(232,169,60,.8);}
.np-by-t{display:flex;flex-direction:column;gap:5px;min-width:0;}
.np-by-t>b{font-size:13.5px;font-weight:700;letter-spacing:-.01em;color:#FFF;}

.np-facts{display:flex;align-items:center;gap:10px;flex-wrap:wrap;
  font-size:11.5px;font-weight:500;color:var(--dim);}
.np-facts i{display:inline-flex;align-items:center;gap:6px;font-style:normal;}
.np-facts i svg{color:var(--gold-dim);flex-shrink:0;}
.np-facts em{width:3px;height:3px;border-radius:50%;
  background:currentColor;opacity:.4;flex-shrink:0;}

.np-share-row{display:flex;align-items:center;gap:8px;flex-shrink:0;}
.np-share-l{margin-right:2px;font-size:10px;font-weight:700;
  letter-spacing:.18em;text-transform:uppercase;color:var(--dim);}
.np-sh{display:grid;place-items:center;width:38px;height:38px;
  border-radius:11px;cursor:pointer;flex-shrink:0;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  color:rgba(238,235,228,.65);
  transition:transform .28s var(--ez),background .28s,border-color .28s,color .28s;}
.np-sh:hover{transform:translateY(-3px);}
.np-sh.wa:hover{color:#25D366;border-color:rgba(37,211,102,.5);background:rgba(37,211,102,.1);}
.np-sh.x:hover{color:#FFF;border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.1);}
.np-sh.li:hover{color:#2F80F2;border-color:rgba(47,128,242,.5);background:rgba(47,128,242,.1);}
.np-sh.cp:hover{color:var(--gold);border-color:var(--lg);background:rgba(232,169,60,.1);}
.np-sh.cp.on{color:#4CC98A;border-color:rgba(76,201,138,.5);background:rgba(76,201,138,.11);}

/* ══ HERO IMAGE ══ */
.np-hero-img{position:relative;z-index:3;margin:clamp(-26px,-2.6vw,-40px) 0 0;
  border-radius:18px;overflow:hidden;
  border:1px solid var(--lg);background:#0F0E13;
  box-shadow:0 40px 90px -46px rgba(0,0,0,.95);}
.np-hero-img img{display:block;width:100%;
  height:clamp(220px,38vw,460px);object-fit:cover;}

/* ══ BODY ══ */
.np-body{max-width:70ch;margin:clamp(34px,4.4vw,58px) auto 0;}
.np-body p{margin:0 0 clamp(18px,2vw,26px);
  font-size:clamp(14.5px,1.1vw,16px);line-height:1.95;color:#BDB8B0;}
.np-body p:first-child{font-size:clamp(15.5px,1.25vw,17.5px);line-height:1.85;
  color:#DCD7CE;padding-left:16px;border-left:2px solid var(--gold);}
.np-empty{color:var(--dim) !important;font-style:italic;
  border-left:none !important;padding-left:0 !important;}

/* ── share footer ── */
.np-foot{display:flex;align-items:center;justify-content:space-between;
  gap:18px;flex-wrap:wrap;max-width:70ch;
  margin:clamp(30px,3.6vw,46px) auto 0;padding:clamp(18px,2.2vw,24px);
  border-radius:14px;
  background:rgba(255,255,255,.028);border:1px solid var(--ld);}
.np-foot-l{display:flex;flex-direction:column;gap:4px;min-width:0;}
.np-foot-l span{font-size:10.5px;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase;color:var(--gold-dim);}
.np-foot-l b{font-size:14px;font-weight:700;letter-spacing:-.015em;color:#FFF;}

/* ── inline CTA ── */
.np-cta{display:flex;align-items:center;justify-content:space-between;
  gap:clamp(16px,2vw,26px);flex-wrap:wrap;max-width:70ch;
  margin:clamp(18px,2.2vw,26px) auto 0;padding:clamp(20px,2.4vw,28px);
  border-radius:16px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.np-cta-t{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1;}
.np-cta-t b{font-size:15px;font-weight:700;letter-spacing:-.02em;color:#FFF;}
.np-cta-t small{font-size:12px;line-height:1.68;color:var(--mute);}

.np-back{display:inline-flex;align-items:center;gap:10px;
  margin:clamp(26px,3vw,38px) auto 0;
  max-width:70ch;padding:12px 22px 12px 18px;border-radius:100px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--paper);
  transition:border-color .28s,color .28s,background .28s;}
.np-back svg{transition:transform .28s;}
.np-back:hover{border-color:var(--lg);color:var(--gold);background:rgba(232,169,60,.08);}
.np-back:hover svg{transform:translateX(-3px);}

/* ══ RELATED ══ */
.np-rel{margin-top:clamp(44px,5vw,72px);
  padding:clamp(40px,5vw,68px) 0 clamp(56px,6.5vw,92px);
  background:linear-gradient(180deg,#0B0A0E,#08080B);
  border-top:1px solid var(--ld);}
.np-sep{display:flex;align-items:center;gap:18px;margin-bottom:clamp(18px,2.2vw,26px);}
.np-sep span{flex-shrink:0;font-size:10px;font-weight:700;
  letter-spacing:.24em;text-transform:uppercase;color:var(--gold-lit);}
.np-sep i{flex:1;height:1px;background:linear-gradient(90deg,var(--lg),transparent);}
.np-sep a{flex-shrink:0;display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:700;color:var(--gold);}
.np-sep a svg{transition:transform .3s;}
.np-sep a:hover svg{transform:translateX(3px);}
.np-rel-grid{grid-template-columns:repeat(3,1fr);margin-top:0;}
.np-rel-grid .nw-card-media{height:clamp(140px,13vw,168px);}
.np-rel-grid .nw-card-txt h3{font-size:15px;}
.np-rel-grid .nw-card-txt>p{font-size:12.5px;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:900px){
  .np-rel-grid{grid-template-columns:repeat(2,1fr);}
  .np-rel-grid .nw-card:nth-child(3){display:none;}
}
@media (max-width:640px){
  .np-hero-img{margin-top:0;border-radius:14px;}
  .np-bar{flex-direction:column;align-items:flex-start;gap:16px;}
  .np-share-row{width:100%;}
  .np-share-l{display:none;}
  .np-foot{flex-direction:column;align-items:flex-start;}
  .np-cta{flex-direction:column;align-items:flex-start;}
  .np-cta .nw-btn{width:100%;}
  .np-back{width:100%;justify-content:center;}
  .np-rel-grid{grid-template-columns:1fr;}
  .np-rel-grid .nw-card:nth-child(3){display:flex;}
  .np-sep a{display:none;}
}
@media (prefers-reduced-motion:reduce){
  .np-prog{transition:none;}
}
`,Qi=`/offers-hero.jpg`,$i=[`/offer-card-1.jpg`,`/offer-card-2.jpg`,`/offer-card-3.jpg`],ea=`919000000000`,ta=`https://api.whatsapp.com/send?phone=${ea}&text=Hi%2C%20I'd%20like%20to%20know%20more%20about%20the%20current%20offers.`,I={arrow:`M5 12h13M12 5l7 7-7 7`,down:`M12 4v13M6 12l6 6 6-6`,gift:`M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z`,spark:`M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,cal:`M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 21H5a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 5 5z`,check:`M20 6L9 17l-5-5`,chev:`M6 9l6 6 6-6`,close:`M18 6L6 18M6 6l12 12`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,empty:`M4 6h16v13H4zM4 10h16M8 3v4M16 3v4`,fire:`M12 22c4 0 6.5-2.6 6.5-6 0-4.4-4-5.6-3.2-10C12.6 7.4 12 9.6 12 11c-1-.9-1.4-2.2-1.4-3.6C8 9.6 5.5 12 5.5 16c0 3.4 2.5 6 6.5 6z`,wa:`M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.58-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z`,form:`M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5`,key:`M15 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11.5 12.5L3 21v2h3v-2h2v-2h2l1.5-1.5`,trophy:`M8 21h8M12 17.5V21M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 5H4a2.5 2.5 0 0 0 2.5 4.5M17.5 5H20a2.5 2.5 0 0 1-2.5 4.5`},L=({d:e,size:t=20,sw:n=1.7,fill:r=`none`})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:r,stroke:r===`none`?`currentColor`:`none`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})}),na=e=>{if(!e)return``;let t=new Date(e);return isNaN(t)?``:t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`})},ra=e=>{if(!e)return null;let t=new Date(e);return isNaN(t)?null:(t.setHours(23,59,59,999),Math.ceil((t-Date.now())/864e5))};function ia({ends:e}){let[t,n]=(0,_.useState)(null);return(0,_.useEffect)(()=>{if(!e)return;let t=new Date(e);if(isNaN(t))return;t.setHours(23,59,59,999);let r=()=>{let e=t-Date.now();if(e<=0)return n(null);n({d:Math.floor(e/864e5),h:Math.floor(e/36e5%24),m:Math.floor(e/6e4%60),s:Math.floor(e/1e3%60)})};r();let i=setInterval(r,1e3);return()=>clearInterval(i)},[e]),t?(0,O.jsxs)(`div`,{className:`of-cd`,children:[(0,O.jsxs)(`span`,{className:`of-cd-l`,children:[(0,O.jsx)(L,{d:I.clock,size:13,sw:2}),`Ends in`]}),(0,O.jsx)(`div`,{className:`of-cd-u`,children:[[`Days`,t.d],[`Hrs`,t.h],[`Min`,t.m],[`Sec`,t.s]].map(([e,t])=>(0,O.jsxs)(`span`,{className:`of-cd-b`,children:[(0,O.jsx)(`b`,{children:String(t).padStart(2,`0`)}),(0,O.jsx)(`i`,{children:e})]},e))})]}):null}var aa=[{n:`01`,icon:I.form,t:`Pick your offer`,d:`Choose the reward you're going for and check what it takes to qualify.`},{n:`02`,icon:I.wa,t:`Tell us you're in`,d:`Message the team on WhatsApp so we can register you against that offer.`},{n:`03`,icon:I.check,t:`Hit the milestone`,d:`Complete whatever the offer asks — we'll keep you posted on where you are.`},{n:`04`,icon:I.gift,t:`Claim your reward`,d:`Once you qualify we verify it and arrange delivery or the booking directly with you.`}],oa=[{q:`Who can take part in an offer?`,a:`Anyone enrolled with the academy or registered as a Sub IB partner, unless the offer says otherwise. Some rewards are restricted by country — we'll tell you upfront if yours is affected.`},{q:`Can I be on more than one offer at a time?`,a:`Usually yes, as long as the qualifying conditions are separate. What you can't do is count the same milestone twice toward two different rewards.`},{q:`How long does the reward take to arrive?`,a:`Physical items typically ship within two to three weeks of verification. Travel rewards depend on dates and availability, so we plan those with you directly.`},{q:`What if the offer ends before I qualify?`,a:`Progress made during a live offer counts up to its end date. If you're close when one closes, talk to us — we look at those case by case rather than applying a hard cutoff.`},{q:`Can I take cash instead?`,a:`No. Rewards are the item or experience described and aren't exchangeable for cash or credit.`},{q:`Are these offers guaranteed to run?`,a:`Offers run for the dates shown and can be withdrawn or amended if circumstances require. Anything you've already qualified for is honoured.`}];function sa(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)([]),[r,i]=(0,_.useState)(`loading`),[a,o]=(0,_.useState)(null),[s,c]=(0,_.useState)(0),[l,u]=(0,_.useState)({});(0,_.useEffect)(()=>{let e=!0;return Qn.get(`/api/promotions`).then(t=>{e&&(n(Array.isArray(t)?t:[]),i(`ok`))}).catch(()=>e&&i(`error`)),()=>{e=!1}},[]),(0,_.useEffect)(()=>{let t=e.current?.querySelectorAll(`[data-rv]`);if(!t?.length)return;let n=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),n.unobserve(e.target))}),{threshold:.06,rootMargin:`0px 0px -60px 0px`});return t.forEach(e=>n.observe(e)),()=>n.disconnect()},[r,t]),(0,_.useEffect)(()=>{document.body.style.overflow=a?`hidden`:``;let e=e=>e.key===`Escape`&&o(null);return window.addEventListener(`keydown`,e),()=>{document.body.style.overflow=``,window.removeEventListener(`keydown`,e)}},[a]);let[d,...f]=t,p=(a?.description||``).split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean);return(0,O.jsxs)(`div`,{className:`of`,ref:e,children:[(0,O.jsx)(`style`,{children:ca}),(0,O.jsxs)(`section`,{className:`of-hero`,style:{backgroundImage:`url(${Qi})`},children:[(0,O.jsx)(`span`,{className:`of-hero-scrim`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`of-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`of-wrap of-hero-in`,children:[(0,O.jsxs)(`div`,{className:`of-hero-txt`,children:[(0,O.jsxs)(`span`,{className:`of-kick`,children:[(0,O.jsx)(L,{d:I.spark,size:13}),`Rewards & offers`]}),(0,O.jsxs)(`h1`,{children:[`Go further.`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`Get rewarded.`})]}),(0,O.jsx)(`p`,{children:`Real rewards for the people who put the work in — students who finish what they start, and partners who build something that lasts.`}),(0,O.jsxs)(`div`,{className:`of-hero-acts`,children:[(0,O.jsxs)(`a`,{href:`#of-live`,className:`of-btn gold`,children:[`See live offers `,(0,O.jsx)(L,{d:I.down,size:15})]}),(0,O.jsx)(`a`,{href:ta,className:`of-btn wa`,target:`_blank`,rel:`noopener noreferrer`,children:`Ask about an offer`})]}),r===`ok`&&t.length>0&&(0,O.jsxs)(`span`,{className:`of-hero-count`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),t.length,` offer`,t.length===1?``:`s`,` running right now`]})]}),(0,O.jsxs)(`div`,{className:`of-float`,"aria-hidden":`true`,children:[$i.map((e,t)=>(0,O.jsxs)(`span`,{className:`of-fl f`+(t+1),children:[(0,O.jsx)(`img`,{src:e,alt:``,onError:e=>{e.currentTarget.style.display=`none`}}),(0,O.jsx)(`i`,{})]},e)),(0,O.jsx)(`span`,{className:`of-ring`})]})]})]}),(0,O.jsx)(`section`,{className:`of-live`,id:`of-live`,children:(0,O.jsxs)(`div`,{className:`of-wrap`,children:[(0,O.jsxs)(`header`,{className:`of-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`of-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Live right now`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`What's `,(0,O.jsx)(`em`,{children:`on the table`})]}),(0,O.jsx)(`p`,{children:`Offers change through the year. What you see here is what's running today.`})]}),r===`loading`&&(0,O.jsx)(`div`,{className:`of-grid`,children:Array.from({length:3}).map((e,t)=>(0,O.jsx)(`div`,{className:`of-skel`},t))}),r===`error`&&(0,O.jsxs)(`div`,{className:`of-msg`,children:[(0,O.jsx)(`span`,{className:`of-msg-i err`,children:(0,O.jsx)(L,{d:I.alert,size:22})}),(0,O.jsx)(`h3`,{children:`Couldn't load the offers`}),(0,O.jsx)(`p`,{children:`Something went wrong reaching the server. Please refresh, or message us and we'll tell you what's running.`}),(0,O.jsx)(`a`,{className:`of-btn wa`,href:ta,target:`_blank`,rel:`noopener noreferrer`,children:`Ask on WhatsApp`})]}),r===`ok`&&t.length===0&&(0,O.jsxs)(`div`,{className:`of-msg`,children:[(0,O.jsx)(`span`,{className:`of-msg-i`,children:(0,O.jsx)(L,{d:I.empty,size:22})}),(0,O.jsx)(`h3`,{children:`No offers running today`}),(0,O.jsx)(`p`,{children:`New rewards are added through the year. Message us to hear about the next one before it goes live.`}),(0,O.jsxs)(`a`,{className:`of-btn gold`,href:ta,target:`_blank`,rel:`noopener noreferrer`,children:[`Get notified `,(0,O.jsx)(L,{d:I.arrow,size:15})]})]}),r===`ok`&&d&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`article`,{className:`of-lead`,"data-rv":!0,children:[(0,O.jsxs)(`div`,{className:`of-lead-media`,children:[d.image_path&&!l[d.id]?(0,O.jsx)(`img`,{src:d.image_path,alt:``,onError:()=>u(e=>({...e,[d.id]:!0}))}):(0,O.jsx)(`span`,{className:`of-ph`,"aria-hidden":`true`,children:(0,O.jsx)(L,{d:I.gift,size:44,sw:1.2})}),(0,O.jsx)(`span`,{className:`of-lead-scrim`,"aria-hidden":`true`}),(0,O.jsxs)(`span`,{className:`of-feat`,children:[(0,O.jsx)(L,{d:I.fire,size:12}),`Featured offer`]})]}),(0,O.jsxs)(`div`,{className:`of-lead-txt`,children:[ra(d.ends_on)!==null&&ra(d.ends_on)<=7&&(0,O.jsxs)(`span`,{className:`of-soon`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Ending soon`]}),(0,O.jsx)(`h3`,{children:d.title}),d.description&&(0,O.jsx)(`p`,{children:d.description.split(/\n\s*\n/)[0]}),(0,O.jsx)(ia,{ends:d.ends_on}),(0,O.jsxs)(`div`,{className:`of-lead-foot`,children:[(0,O.jsxs)(`button`,{type:`button`,className:`of-btn gold`,onClick:()=>o(d),children:[`Full details `,(0,O.jsx)(L,{d:I.arrow,size:15})]}),(d.starts_on||d.ends_on)&&(0,O.jsxs)(`span`,{className:`of-dates`,children:[(0,O.jsx)(L,{d:I.cal,size:13}),d.ends_on?`Until ${na(d.ends_on)}`:`From ${na(d.starts_on)}`]})]})]})]}),f.length>0&&(0,O.jsx)(`div`,{className:`of-grid`,children:f.map((e,t)=>{let n=ra(e.ends_on);return(0,O.jsxs)(`article`,{className:`of-card`,"data-rv":!0,style:{transitionDelay:`${t*80}ms`},children:[(0,O.jsxs)(`div`,{className:`of-card-media`,children:[e.image_path&&!l[e.id]?(0,O.jsx)(`img`,{src:e.image_path,alt:``,loading:`lazy`,onError:()=>u(t=>({...t,[e.id]:!0}))}):(0,O.jsx)(`span`,{className:`of-ph`,"aria-hidden":`true`,children:(0,O.jsx)(L,{d:I.gift,size:34,sw:1.2})}),n!==null&&n<=7&&(0,O.jsx)(`span`,{className:`of-tag hot`,children:n<=1?`Last day`:`${n} days left`})]}),(0,O.jsxs)(`div`,{className:`of-card-txt`,children:[(0,O.jsx)(`h3`,{children:e.title}),e.description&&(0,O.jsxs)(`p`,{children:[e.description.replace(/\s+/g,` `).trim().slice(0,120),e.description.length>120?`…`:``]}),(0,O.jsxs)(`div`,{className:`of-card-foot`,children:[e.ends_on?(0,O.jsxs)(`span`,{className:`of-dates`,children:[(0,O.jsx)(L,{d:I.cal,size:12}),`Until `,na(e.ends_on)]}):(0,O.jsxs)(`span`,{className:`of-dates`,children:[(0,O.jsx)(L,{d:I.check,size:12}),`Ongoing`]}),(0,O.jsxs)(`button`,{type:`button`,className:`of-more`,onClick:()=>o(e),children:[`Details `,(0,O.jsx)(L,{d:I.arrow,size:13})]})]})]})]},e.id)})})]})]})}),(0,O.jsx)(`section`,{className:`of-claim`,children:(0,O.jsxs)(`div`,{className:`of-wrap`,children:[(0,O.jsxs)(`header`,{className:`of-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`of-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`How it works`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Four steps to `,(0,O.jsx)(`em`,{children:`claiming yours`})]})]}),(0,O.jsxs)(`div`,{className:`of-steps`,children:[(0,O.jsx)(`span`,{className:`of-steps-rail`,"aria-hidden":`true`}),aa.map((e,t)=>(0,O.jsxs)(`article`,{className:`of-step`,"data-rv":!0,style:{transitionDelay:`${t*100}ms`},children:[(0,O.jsxs)(`span`,{className:`of-step-i`,children:[(0,O.jsx)(L,{d:e.icon,size:21}),(0,O.jsx)(`b`,{children:e.n})]}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.n))]})]})}),(0,O.jsx)(`section`,{className:`of-faq`,children:(0,O.jsxs)(`div`,{className:`of-wrap of-faq-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`of-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Before you start`]}),(0,O.jsxs)(`h2`,{children:[`Offer `,(0,O.jsx)(`em`,{children:`questions`})]}),(0,O.jsx)(`p`,{className:`of-faq-lead`,children:`Anything not covered here, ask the team and you'll get a straight answer.`}),(0,O.jsxs)(`a`,{className:`of-btn wa`,href:ta,target:`_blank`,rel:`noopener noreferrer`,children:[`Ask on WhatsApp `,(0,O.jsx)(L,{d:I.arrow,size:15})]})]}),(0,O.jsx)(`div`,{className:`of-faqs`,"data-rv":!0,style:{transitionDelay:`80ms`},children:oa.map((e,t)=>(0,O.jsxs)(`div`,{className:`of-faq-i`+(s===t?` on`:``),children:[(0,O.jsxs)(`button`,{type:`button`,className:`of-faq-q`,"aria-expanded":s===t,onClick:()=>c(s===t?-1:t),children:[(0,O.jsx)(`span`,{children:e.q}),(0,O.jsx)(L,{d:I.chev,size:17})]}),(0,O.jsx)(`div`,{className:`of-faq-a`,children:(0,O.jsx)(`div`,{children:(0,O.jsx)(`p`,{children:e.a})})})]},e.q))})]})}),(0,O.jsx)(`section`,{className:`of-close`,children:(0,O.jsxs)(`div`,{className:`of-wrap`,children:[(0,O.jsxs)(`div`,{className:`of-cta`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`of-cta-i`,children:(0,O.jsx)(L,{d:I.trophy,size:24})}),(0,O.jsxs)(`div`,{className:`of-cta-t`,children:[(0,O.jsx)(`b`,{children:`The rewards are the by-product.`}),(0,O.jsx)(`small`,{children:`Learn the system properly and the milestones take care of themselves.`})]}),(0,O.jsxs)(D,{to:`/free-learning`,className:`of-btn gold`,children:[`Start learning free `,(0,O.jsx)(L,{d:I.arrow,size:15})]})]}),(0,O.jsxs)(`aside`,{className:`of-risk`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`of-risk-i`,children:(0,O.jsx)(L,{d:I.alert,size:18})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`strong`,{children:`Offer terms`}),(0,O.jsx)(`p`,{children:`All offers run subject to the dates and conditions shown and to the full terms provided when you register for one. Rewards are not exchangeable for cash or credit, cannot be transferred, and availability may be restricted in certain countries. Nishkam Trading Academy may amend or withdraw an offer where circumstances require, though anything already qualified for will be honoured. Nothing on this page is an inducement to trade or a promise of any trading outcome — trading leveraged products carries a high risk of loss.`})]})]})]})}),a&&(0,O.jsx)(`div`,{className:`of-modal`,role:`dialog`,"aria-modal":`true`,onClick:()=>o(null),children:(0,O.jsxs)(`div`,{className:`of-modal-in`,onClick:e=>e.stopPropagation(),children:[(0,O.jsx)(`button`,{type:`button`,className:`of-modal-x`,onClick:()=>o(null),"aria-label":`Close`,children:(0,O.jsx)(L,{d:I.close,size:19,sw:2})}),(0,O.jsxs)(`div`,{className:`of-modal-media`,children:[a.image_path&&!l[a.id]?(0,O.jsx)(`img`,{src:a.image_path,alt:``}):(0,O.jsx)(`span`,{className:`of-ph`,"aria-hidden":`true`,children:(0,O.jsx)(L,{d:I.gift,size:40,sw:1.2})}),(0,O.jsx)(`span`,{className:`of-lead-scrim`,"aria-hidden":`true`})]}),(0,O.jsxs)(`div`,{className:`of-modal-body`,children:[(0,O.jsx)(`h3`,{children:a.title}),(0,O.jsxs)(`div`,{className:`of-modal-meta`,children:[a.starts_on&&(0,O.jsxs)(`span`,{children:[(0,O.jsx)(L,{d:I.cal,size:13}),`From `,na(a.starts_on)]}),a.ends_on&&(0,O.jsxs)(`span`,{children:[(0,O.jsx)(L,{d:I.clock,size:13}),`Until `,na(a.ends_on)]}),!a.ends_on&&(0,O.jsxs)(`span`,{children:[(0,O.jsx)(L,{d:I.check,size:13}),`Ongoing offer`]})]}),p.length>0?p.map((e,t)=>(0,O.jsx)(`p`,{children:e},t)):(0,O.jsx)(`p`,{className:`of-modal-empty`,children:`Full details are being finalised — message us and we'll walk you through it.`}),(0,O.jsxs)(`div`,{className:`of-modal-acts`,children:[(0,O.jsx)(`a`,{className:`of-btn wa full`,href:`https://wa.me/${ea}?text=${encodeURIComponent(`Hi, I'd like to register for the "${a.title}" offer.`)}`,target:`_blank`,rel:`noopener noreferrer`,children:`Register for this offer`}),(0,O.jsx)(`p`,{className:`of-modal-fine`,children:`Full terms are provided when you register. Rewards aren't exchangeable for cash.`})]})]})]})})]})}var ca=`
.of{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --hot:#E0764B;--up:#4CC98A;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.of *{font-family:inherit;box-sizing:border-box;}
.of-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.of em{font-style:normal;color:var(--gold);}
.of a{text-decoration:none;color:inherit;}
.of :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(24px);
  transition:opacity .8s var(--ez),transform .8s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared ── */
.of-kick{display:inline-flex;align-items:center;gap:9px;margin-bottom:16px;
  padding:7px 17px;border-radius:100px;
  background:rgba(232,169,60,.12);border:1px solid var(--lg);
  font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.of-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.of-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.of-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.of-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.of-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.of-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:60ch;}
.of-head.center{text-align:center;margin:0 auto clamp(30px,3.6vw,46px);max-width:660px;}
.of-head.center p{margin-inline:auto;}

.of-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s;}
.of-btn.full{width:100%;}
.of-btn svg{transition:transform .3s;flex-shrink:0;}
.of-btn:hover svg{transform:translateX(3px);}
.of-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.of-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.of-btn.gold:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.of-btn.gold:hover::before{transform:translateX(130%);}
.of-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.of-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}

/* ══════════ HERO ══════════ */
.of-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center;
  padding:clamp(50px,7vw,100px) 0 clamp(48px,6vw,92px);
  border-bottom:1px solid var(--ld);}
.of-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.97) 0%,rgba(8,8,11,.88) 36%,rgba(8,8,11,.5) 62%,rgba(8,8,11,.3) 100%),
    linear-gradient(180deg,rgba(8,8,11,.55),transparent 28%,rgba(8,8,11,.85));}
.of-glow{position:absolute;top:-20%;right:2%;width:620px;height:620px;
  border-radius:50%;pointer-events:none;z-index:1;
  background:radial-gradient(circle,rgba(232,169,60,.2),transparent 66%);filter:blur(80px);}

.of-hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.86fr);
  gap:clamp(28px,3.6vw,56px);align-items:center;}
.of-hero-txt{max-width:560px;}
.of-hero h1{margin:0 0 16px;font-size:clamp(2.1rem,5vw,3.6rem);font-weight:800;
  line-height:1.04;letter-spacing:-.04em;color:#FFF;
  text-shadow:0 2px 32px rgba(0,0,0,.9);}
.of-hero-txt>p{margin:0 0 clamp(24px,3vw,34px);max-width:48ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.8;color:#B4B0A8;
  text-shadow:0 1px 18px rgba(0,0,0,.9);}
.of-hero-acts{display:flex;gap:11px;flex-wrap:wrap;margin-bottom:22px;}
.of-hero-count{display:inline-flex;align-items:center;gap:9px;
  font-size:11.5px;font-weight:600;color:var(--gold-lit);}
.of-hero-count i{width:6px;height:6px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(76,201,138,.75);animation:ofBlip 2.2s ease-out infinite;}
@keyframes ofBlip{70%{box-shadow:0 0 0 7px rgba(76,201,138,0)}100%{box-shadow:0 0 0 0 rgba(76,201,138,0)}}

/* ── floating reward images ── */
.of-float{position:relative;height:clamp(280px,32vw,400px);}
.of-fl{position:absolute;display:block;overflow:hidden;border-radius:18px;
  border:1px solid var(--lg);background:#0F0E13;
  box-shadow:0 36px 80px -40px rgba(0,0,0,.95),0 0 50px -26px rgba(232,169,60,.5);}
.of-fl img{width:100%;height:100%;object-fit:cover;display:block;}
.of-fl i{position:absolute;inset:0;
  background:linear-gradient(180deg,transparent 46%,rgba(8,8,11,.6));}
.of-fl.f1{width:48%;height:56%;top:2%;left:6%;
  animation:ofDrift 8s ease-in-out infinite;}
.of-fl.f2{width:44%;height:48%;top:30%;right:2%;
  animation:ofDrift 9.5s ease-in-out .8s infinite reverse;}
.of-fl.f3{width:40%;height:42%;bottom:2%;left:22%;
  animation:ofDrift 11s ease-in-out 1.6s infinite;}
@keyframes ofDrift{0%,100%{transform:translateY(0) rotate(-1deg)}
  50%{transform:translateY(-16px) rotate(1.5deg)}}
.of-ring{position:absolute;inset:8% 12%;border-radius:50%;pointer-events:none;
  border:1px dashed rgba(232,169,60,.22);
  animation:ofSpin 40s linear infinite;}
@keyframes ofSpin{to{transform:rotate(360deg)}}

/* ══════════ LIVE OFFERS ══════════ */
.of-live{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}

/* featured */
.of-lead{display:grid;grid-template-columns:1.05fr .95fr;overflow:hidden;
  border-radius:20px;
  background:linear-gradient(158deg,#17161E,#0E0D13);
  border:1px solid var(--lg);
  box-shadow:0 40px 90px -46px rgba(0,0,0,.95);}
.of-lead-media{position:relative;min-height:clamp(240px,28vw,340px);
  overflow:hidden;background:#0F0E13;}
.of-lead-media img{width:100%;height:100%;object-fit:cover;display:block;
  transition:transform .7s var(--ez);}
.of-lead:hover .of-lead-media img{transform:scale(1.04);}
.of-lead-scrim{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(90deg,transparent 42%,rgba(17,16,22,.7));}
.of-feat{position:absolute;top:16px;left:16px;z-index:3;
  display:inline-flex;align-items:center;gap:7px;
  padding:7px 15px;border-radius:8px;background:var(--gold);color:#1A1203;
  font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
  box-shadow:0 8px 20px -8px rgba(232,169,60,.9);}

.of-lead-txt{display:flex;flex-direction:column;justify-content:center;
  padding:clamp(24px,3vw,42px);}
.of-soon{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;
  margin-bottom:14px;padding:6px 14px;border-radius:100px;
  background:rgba(224,118,75,.14);border:1px solid rgba(224,118,75,.4);
  font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
  color:var(--hot);}
.of-soon i{width:5px;height:5px;border-radius:50%;background:var(--hot);
  animation:ofPulse 1.6s ease-in-out infinite;}
@keyframes ofPulse{50%{opacity:.3}}
.of-lead-txt h3{margin:0 0 12px;font-size:clamp(1.35rem,2.5vw,2rem);font-weight:800;
  line-height:1.2;letter-spacing:-.03em;color:#FFF;}
.of-lead-txt>p{margin:0 0 22px;font-size:13.5px;line-height:1.78;color:var(--mute);}

/* countdown */
.of-cd{margin-bottom:24px;}
.of-cd-l{display:inline-flex;align-items:center;gap:7px;margin-bottom:10px;
  font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:var(--gold-dim);}
.of-cd-u{display:flex;gap:8px;}
.of-cd-b{display:flex;flex-direction:column;align-items:center;gap:3px;
  min-width:56px;padding:10px 8px;border-radius:10px;
  background:rgba(0,0,0,.42);border:1px solid var(--ld);}
.of-cd-b b{font-size:20px;font-weight:800;letter-spacing:-.03em;color:var(--gold-lit);
  font-variant-numeric:tabular-nums;line-height:1;}
.of-cd-b i{font-style:normal;font-size:8.5px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:var(--dim);}

.of-lead-foot{display:flex;align-items:center;gap:16px;flex-wrap:wrap;}
.of-dates{display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:500;color:var(--dim);}
.of-dates svg{color:var(--gold-dim);flex-shrink:0;}

/* grid */
.of-grid{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.6vw,20px);margin-top:clamp(16px,2vw,24px);}
.of-card{display:flex;flex-direction:column;overflow:hidden;border-radius:16px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.of-card:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 54px -26px rgba(232,169,60,.5);}
.of-card-media{position:relative;height:clamp(150px,15vw,186px);
  overflow:hidden;background:#0F0E13;flex-shrink:0;}
.of-card-media img{width:100%;height:100%;object-fit:cover;display:block;
  filter:brightness(.88);transition:transform .6s var(--ez),filter .4s;}
.of-card:hover .of-card-media img{transform:scale(1.06);filter:brightness(1);}
.of-tag{position:absolute;top:12px;right:12px;z-index:2;
  padding:5px 12px;border-radius:7px;
  font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;}
.of-tag.hot{background:var(--hot);color:#1A0D06;
  box-shadow:0 8px 18px -8px rgba(224,118,75,.9);}

.of-ph{display:grid;place-items:center;width:100%;height:100%;color:var(--gold-dim);
  background:
    radial-gradient(70% 90% at 30% 20%,rgba(232,169,60,.16),transparent 70%),
    linear-gradient(150deg,#1A1712,#0C0B0D);}

.of-card-txt{display:flex;flex-direction:column;flex:1;padding:clamp(16px,1.8vw,22px);}
.of-card-txt h3{margin:0 0 9px;font-size:15px;font-weight:700;
  line-height:1.34;letter-spacing:-.02em;color:#FFF;}
.of-card-txt>p{margin:0 0 18px;flex:1;font-size:12.5px;line-height:1.72;color:var(--mute);}
.of-card-foot{display:flex;align-items:center;justify-content:space-between;
  gap:12px;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--ld);}
.of-more{display:inline-flex;align-items:center;gap:7px;cursor:pointer;
  background:none;border:0;padding:0;
  font-family:var(--fh);font-size:11.5px;font-weight:700;color:var(--gold);}
.of-more svg{transition:transform .3s;}
.of-more:hover svg{transform:translateX(3px);}

/* states */
.of-msg{max-width:430px;margin:clamp(24px,4vw,54px) auto;text-align:center;}
.of-msg-i{display:grid;place-items:center;width:62px;height:62px;margin:0 auto 18px;
  border-radius:50%;color:var(--gold);
  background:rgba(232,169,60,.1);border:1px solid var(--lg);}
.of-msg-i.err{color:#E06B6B;background:rgba(224,107,107,.09);border-color:rgba(224,107,107,.3);}
.of-msg h3{margin:0 0 10px;font-size:1.15rem;font-weight:800;
  letter-spacing:-.02em;color:#FFF;}
.of-msg p{margin:0 0 20px;font-size:13px;line-height:1.75;color:var(--mute);}

.of-skel{border-radius:16px;height:300px;border:1px solid var(--ld);
  background:linear-gradient(90deg,rgba(255,255,255,.03),rgba(255,255,255,.07),rgba(255,255,255,.03));
  background-size:200% 100%;animation:ofShim 1.4s linear infinite;}
@keyframes ofShim{from{background-position:200% 0}to{background-position:-200% 0}}

/* ══════════ CLAIM STEPS ══════════ */
.of-claim{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.of-steps{position:relative;display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,20px);}
.of-steps-rail{position:absolute;top:32px;left:11%;right:11%;height:1px;z-index:0;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.4) 10%,rgba(232,169,60,.4) 90%,transparent);}
.of-step{position:relative;z-index:2;text-align:center;padding:0 8px;}
.of-step-i{position:relative;display:grid;place-items:center;
  width:64px;height:64px;margin:0 auto 16px;border-radius:50%;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.6);color:var(--gold);
  box-shadow:0 0 0 6px rgba(14,14,20,.94),0 0 26px -6px rgba(232,169,60,.6);
  transition:transform .34s var(--ez),border-color .34s;}
.of-step:hover .of-step-i{transform:translateY(-4px);border-color:var(--gold);}
.of-step-i b{position:absolute;right:-4px;bottom:-4px;
  display:grid;place-items:center;width:24px;height:24px;border-radius:50%;
  background:var(--gold);color:#1A1203;font-size:10px;font-weight:800;
  box-shadow:0 4px 12px -3px rgba(232,169,60,.9);}
.of-step h3{margin:0 0 8px;font-size:14.5px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.of-step p{margin:0;font-size:12px;line-height:1.7;color:var(--mute);}

/* ══════════ FAQ ══════════ */
.of-faq{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.of-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.of-faq-grid h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;}
.of-faq-lead{margin:0 0 24px;font-size:13.5px;line-height:1.76;color:var(--mute);
  max-width:36ch;}
.of-faqs{border-top:1px solid var(--ld);}
.of-faq-i{border-bottom:1px solid var(--ld);}
.of-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.of-faq-q:hover,.of-faq-i.on .of-faq-q{color:var(--gold);}
.of-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.of-faq-i.on .of-faq-q svg{transform:rotate(180deg);}
.of-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.of-faq-i.on .of-faq-a{grid-template-rows:1fr;}
.of-faq-a>div{overflow:hidden;}
.of-faq-a p{margin:0;padding:0 30px 18px 2px;font-size:13px;line-height:1.82;color:var(--mute);}

/* ══════════ CLOSE ══════════ */
.of-close{position:relative;overflow:hidden;
  padding:clamp(40px,5vw,68px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.13),transparent 66%),var(--void);}
.of-cta{display:flex;align-items:center;gap:clamp(16px,2.2vw,28px);flex-wrap:wrap;
  padding:clamp(22px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.of-cta-i{display:grid;place-items:center;width:54px;height:54px;flex-shrink:0;
  border-radius:15px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.of-cta-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;}
.of-cta-t b{font-size:clamp(15px,1.5vw,18px);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.of-cta-t small{font-size:12.5px;line-height:1.68;color:var(--mute);}

.of-risk{display:flex;gap:14px;margin-top:clamp(22px,2.6vw,32px);
  padding:clamp(18px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);}
.of-risk-i{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;
  border-radius:11px;background:var(--gold);color:#1A1203;}
.of-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.of-risk p{margin:0;font-size:11.5px;line-height:1.9;color:var(--dim);}

/* ══════════ MODAL ══════════ */
.of-modal{position:fixed;inset:0;z-index:1200;
  display:grid;place-items:center;padding:clamp(16px,4vw,40px);
  background:rgba(4,4,6,.86);backdrop-filter:blur(8px);
  animation:ofFade .28s var(--ez);}
@keyframes ofFade{from{opacity:0}to{opacity:1}}
.of-modal-in{position:relative;width:100%;max-width:620px;
  max-height:88vh;overflow-y:auto;border-radius:20px;
  background:linear-gradient(158deg,#17161E,#0D0C11);
  border:1px solid var(--lg);
  box-shadow:0 50px 110px -50px rgba(0,0,0,.98);
  animation:ofRise .38s var(--ez);}
@keyframes ofRise{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}
.of-modal-x{position:absolute;top:14px;right:14px;z-index:5;
  display:grid;place-items:center;width:38px;height:38px;border-radius:50%;
  cursor:pointer;background:rgba(10,9,12,.7);border:1px solid var(--ld);
  color:#FFF;backdrop-filter:blur(8px);
  transition:background .26s,transform .32s,border-color .26s;}
.of-modal-x:hover{background:var(--gold);color:#1A1203;border-color:var(--gold);
  transform:rotate(90deg);}
.of-modal-media{position:relative;height:clamp(180px,26vw,240px);
  overflow:hidden;background:#0F0E13;}
.of-modal-media img{width:100%;height:100%;object-fit:cover;display:block;}
.of-modal-media .of-lead-scrim{
  background:linear-gradient(180deg,transparent 40%,rgba(23,22,30,.95));}
.of-modal-body{padding:clamp(22px,2.6vw,32px);}
.of-modal-body h3{margin:0 0 14px;font-size:clamp(1.25rem,2.4vw,1.7rem);font-weight:800;
  line-height:1.22;letter-spacing:-.03em;color:#FFF;}
.of-modal-meta{display:flex;gap:16px;flex-wrap:wrap;
  padding-bottom:18px;margin-bottom:20px;border-bottom:1px solid var(--ld);}
.of-modal-meta span{display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:600;color:var(--dim);}
.of-modal-meta svg{color:var(--gold-dim);flex-shrink:0;}
.of-modal-body p{margin:0 0 16px;font-size:13.5px;line-height:1.85;color:#B4B0A8;}
.of-modal-empty{font-style:italic;color:var(--dim) !important;}
.of-modal-acts{margin-top:24px;padding-top:20px;border-top:1px solid var(--ld);}
.of-modal-fine{margin:12px 0 0 !important;font-size:10.5px !important;
  line-height:1.6 !important;color:var(--dim) !important;text-align:center;}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .of-hero-in{grid-template-columns:1fr;}
  .of-float{height:260px;max-width:460px;}
  .of-lead{grid-template-columns:1fr;}
  .of-lead-media{min-height:200px;}
  .of-lead-scrim{background:linear-gradient(180deg,transparent 48%,rgba(17,16,22,.75));}
  .of-grid{grid-template-columns:repeat(2,1fr);}
  .of-steps{grid-template-columns:repeat(2,1fr);gap:30px 14px;}
  .of-steps-rail{display:none;}
  .of-faq-grid{grid-template-columns:1fr;gap:32px;}
}
@media (max-width:640px){
  .of-grid{grid-template-columns:1fr;}
  .of-hero-acts{flex-direction:column;}
  .of-hero-acts .of-btn{width:100%;}
  .of-float{height:210px;}
  .of-cd-b{min-width:0;flex:1;}
  .of-steps{grid-template-columns:1fr;gap:22px;}
  .of-step{display:flex;align-items:flex-start;gap:16px;text-align:left;}
  .of-step-i{margin:0;flex-shrink:0;width:52px;height:52px;}
  .of-lead-foot{flex-direction:column;align-items:stretch;}
  .of-lead-foot .of-btn{width:100%;}
  .of-cta{flex-direction:column;align-items:flex-start;}
  .of-cta .of-btn{width:100%;}
  .of-risk{flex-direction:column;}
  .of-modal-in{max-height:92vh;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .of *{transition-duration:.01ms !important;animation:none !important;}
}
`,la=`$99`,ua=`per month`,da=`$99`,fa=`https://api.whatsapp.com/send?phone=+919660082686&text=Hi%2C%20I'd%20like%20to%20start%20the%207-day%20algo%20trial.`,pa=`https://script.google.com/macros/s/AKfycbwvp6K5Y0vDtnmFxhpbcDeJIIsvULRtXIzPLs4gFHLyBYDhuHJmu2kdAcGLBGURv-Ak/exec`,R={arrow:`M5 12h13M12 5l7 7-7 7`,down:`M12 4v13M6 12l6 6 6-6`,radar:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12l6.4-6.4`,bolt:`M13 2L4.5 13.5H11l-1 8.5L18.5 10.5H12z`,shield:`M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4`,exit:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9`,chip:`M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M6 6h12v12H6zM10 10h4v4h-4z`,check:`M20 6L9 17l-5-5`,ban:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8`,chev:`M6 9l6 6 6-6`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,mail:`M3 5h18v14H3zM3 7l9 6.5L21 7`,phone:`M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3z`,key:`M15 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11.5 12.5L3 21v2h3v-2h2v-2h2l1.5-1.5`,monitor:`M3 4h18v12H3zM8 20h8M12 16v4`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,lock:`M6 10h12v10H6zM9 10V7a3 3 0 0 1 6 0v3`,eye:`M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z`,server:`M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01`,play:`M8 5.5v13l11-6.5z`},z=({d:e,size:t=22,sw:n=1.6,fill:r=`none`})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:r,stroke:r===`none`?`currentColor`:`none`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})}),ma=[{ph:0,t:380,line:`Scanning EURUSD · M15 · momentum filter`,tone:`dim`},{ph:0,t:620,line:`Scanning XAUUSD · M15 · volatility filter`,tone:`dim`},{ph:0,t:620,line:`Scanning NAS100 · H1 · price action`,tone:`dim`},{ph:1,t:700,line:`EURUSD — momentum filter passed`,tone:`ok`},{ph:1,t:520,line:`EURUSD — volatility within range`,tone:`ok`},{ph:1,t:520,line:`Entry conditions met`,tone:`gold`},{ph:2,t:700,line:`BUY 0.10 EURUSD @ 1.0842`,tone:`gold`},{ph:2,t:480,line:`Stop loss set · 1.0824`,tone:`dim`},{ph:2,t:480,line:`Take profit set · 1.0886`,tone:`dim`},{ph:3,t:900,line:`Position moving in favour`,tone:`ok`},{ph:3,t:620,line:`Trailing stop → 1.0851`,tone:`ok`},{ph:3,t:620,line:`Trailing stop → 1.0863`,tone:`ok`},{ph:4,t:800,line:`Take profit reached — position closed`,tone:`gold`},{ph:4,t:1600,line:`Resuming scan…`,tone:`dim`}],ha=[{k:`Scanning`,icon:R.radar},{k:`Signal`,icon:R.bolt},{k:`Entry`,icon:R.chip},{k:`Managing`,icon:R.shield},{k:`Closed`,icon:R.exit}];function ga(){let[e,t]=(0,_.useState)(0),[n,r]=(0,_.useState)([]),i=(0,_.useRef)(null);(0,_.useEffect)(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){r(ma.map((e,t)=>({...e,id:t}))),t(ma.length-1);return}let n=ma[e%ma.length],i=setTimeout(()=>{r(t=>[...t,{...n,id:e}].slice(-9)),t(e=>(e+1)%ma.length)},n.t);return()=>clearTimeout(i)},[e]),(0,_.useEffect)(()=>{i.current&&(i.current.scrollTop=i.current.scrollHeight)},[n]);let a=ma[e%ma.length].ph,o=a>=2&&a<=3;return(0,O.jsxs)(`div`,{className:`al-term`,children:[(0,O.jsxs)(`div`,{className:`al-term-bar`,children:[(0,O.jsxs)(`span`,{className:`al-dots`,"aria-hidden":`true`,children:[(0,O.jsx)(`i`,{}),(0,O.jsx)(`i`,{}),(0,O.jsx)(`i`,{})]}),(0,O.jsx)(`span`,{className:`al-term-t`,children:`MetaTrader 5 — Expert Advisor`}),(0,O.jsxs)(`span`,{className:`al-term-live`,children:[(0,O.jsx)(`i`,{}),`Running`]})]}),(0,O.jsx)(`div`,{className:`al-phases`,children:ha.map((e,t)=>(0,O.jsxs)(`span`,{className:`al-phase`+(t===a?` on`:``)+(t<a?` done`:``),children:[(0,O.jsx)(z,{d:e.icon,size:13,sw:2}),e.k]},e.k))}),(0,O.jsxs)(`div`,{className:`al-log`,ref:i,children:[n.map(e=>(0,O.jsxs)(`p`,{className:`al-line `+e.tone,children:[(0,O.jsx)(`span`,{className:`al-caret`,"aria-hidden":`true`,children:`›`}),e.line]},e.id)),(0,O.jsxs)(`p`,{className:`al-line cursor`,"aria-hidden":`true`,children:[(0,O.jsx)(`span`,{className:`al-caret`,children:`›`}),(0,O.jsx)(`i`,{})]})]}),(0,O.jsxs)(`div`,{className:`al-pos`+(o?` on`:``),children:[(0,O.jsxs)(`span`,{className:`al-pos-l`,children:[(0,O.jsx)(`b`,{children:`EURUSD`}),(0,O.jsx)(`small`,{children:`BUY · 0.10`})]}),(0,O.jsxs)(`span`,{className:`al-pos-m`,children:[(0,O.jsx)(`i`,{children:`Entry`}),`1.0842`]}),(0,O.jsxs)(`span`,{className:`al-pos-m`,children:[(0,O.jsx)(`i`,{children:`SL`}),`1.0824`]}),(0,O.jsxs)(`span`,{className:`al-pos-m`,children:[(0,O.jsx)(`i`,{children:`TP`}),`1.0886`]})]}),(0,O.jsx)(`p`,{className:`al-term-note`,children:`Illustration of the trade lifecycle. Not live data, and not a record of past trades.`})]})}var _a=[{n:`01`,icon:R.radar,t:`Market Scanning`,d:`Continuously monitors EUR/USD, Gold, WTI Crude and NASDAQ 100 across multiple timeframes, identifying entry conditions from price action, momentum and volatility filters.`},{n:`02`,icon:R.bolt,t:`Automated Entry`,d:`When entry conditions are met the EA opens the trade at the optimal price — no delay, no hesitation, no emotion. Entries are calculated to the pip.`},{n:`03`,icon:R.shield,t:`Built-in Risk Management`,d:`Every trade is placed with a stop loss. The algo manages take profit levels and can trail the stop to lock in gains as a trade moves in your favour.`},{n:`04`,icon:R.exit,t:`Automatic Exit`,d:`Trades close at take profit, stop loss, or when exit conditions trigger. You never need to close a position by hand.`}],va=[{sym:`EUR/USD`,tag:`Forex`,d:`The most liquid pair on the market. Tight spreads, deep book, cleanest reaction to momentum filters.`,tf:`M15 · H1`},{sym:`XAU/USD`,tag:`Metals`,d:`Gold. Strong trending behaviour and reliable volatility, especially around the London and New York opens.`,tf:`M15 · H1`},{sym:`WTI Crude`,tag:`Energy`,d:`Oil moves on a rhythm of its own. Wider stops, fewer signals, but clear structure when conditions align.`,tf:`H1 · H4`},{sym:`NASDAQ 100`,tag:`Indices`,d:`Index CFD with pronounced momentum during the US session. Filters tighten here to avoid the open's noise.`,tf:`H1`}],ya=[{n:`01`,icon:R.key,t:`Subscribe & Trial`,d:`Start the 7-day free trial with your email and mobile number. No payment needed upfront.`,tone:`Same day`},{n:`02`,icon:R.mail,t:`Receive the EA File`,d:`We send the Expert Advisor (.ex5) and a full written setup guide by email and WhatsApp.`,tone:`Within hours`},{n:`03`,icon:R.monitor,t:`Install on MT5`,d:`Drag the EA into your MT5 platform, attach it to your charts, and set your lot size.`,tone:`About 15 min`},{n:`04`,icon:R.chip,t:`Algo Trades for You`,d:`It scans markets, opens trades, manages positions and closes them — inside your own account.`,tone:`Ongoing`}],ba=[{icon:R.monitor,k:`Platform`,v:`MetaTrader 5 only`,d:`Not compatible with MT4 or other terminals.`},{icon:R.server,k:`Hosting`,v:`VPS recommended`,d:`The EA only trades while MT5 is running and connected.`},{icon:R.chip,k:`Account balance`,v:da,d:`Suggested minimum so position sizing has room to work.`},{icon:R.lock,k:`Licence`,v:`Per account number`,d:`Issued by us and tied to the MT5 account you nominate.`}],xa=[{t:`No martingale`,d:`Losses are never doubled down on. A losing trade closes at its stop and the next signal is judged on its own.`},{t:`No grid stacking`,d:`It doesn't layer positions into a drawdown hoping the market turns. One signal, one position.`},{t:`No guaranteed returns`,d:`Nobody can honestly promise a monthly percentage. Results depend on market conditions and your own settings.`},{t:`No hidden logic`,d:`Every rule the algo follows is a rule taught in class. If you can't explain a decision it made, ask and we'll walk you through it.`}],Sa=[{q:`Do I need to know how to code?`,a:`No. The EA arrives as a compiled .ex5 file. You drag it into MT5, attach it to a chart and set your lot size. The written guide covers every click, and support will walk you through it if you get stuck.`},{q:`Does my money leave my account?`,a:`Never. The EA runs inside your own MT5 terminal, on your own broker account. We never take deposits, never have withdrawal access, and never trade on your behalf.`},{q:`What happens when the trial ends?`,a:`The licence stops on day seven. Open positions are unaffected — you keep control of them in MT5 — but the EA stops opening new ones until you subscribe.`},{q:`Can I use my existing broker?`,a:`In most cases yes, as long as they offer MT5 and the four instruments. Spreads and execution do vary between brokers, which affects results, so tell us who you're with and we'll flag anything worth knowing.`},{q:`Do I have to leave my computer on?`,a:`MT5 has to be running and connected for the EA to trade. Most people use a VPS so it runs continuously without their own machine being on.`},{q:`Can I change the settings?`,a:`Yes — lot size and risk per trade are yours to set. The entry and exit logic isn't adjustable, because that's the tested part and changing it changes the system.`},{q:`Why don't you publish performance figures?`,a:`Because published figures from an unverified source tell you nothing, and past results don't predict future ones. We'd rather you trial it on a demo account and judge the behaviour yourself.`}];function Ca(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(0),[r,i]=(0,_.useState)({email:``,phone:``}),[a,o]=(0,_.useState)(`idle`),[s,c]=(0,_.useState)(``);(0,_.useEffect)(()=>{let t=e.current?.querySelectorAll(`[data-rv]`);if(!t?.length)return;let n=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),n.unobserve(e.target))}),{threshold:.06,rootMargin:`0px 0px -60px 0px`});return t.forEach(e=>n.observe(e)),()=>n.disconnect()},[]);let l=async()=>{if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(r.email.trim())){c(`Enter a valid email address`);return}if(r.phone.replace(/\D/g,``).length<7){c(`Enter a valid mobile number`);return}c(``),o(`sending`);try{await fetch(pa,{method:`POST`,mode:`no-cors`,body:new URLSearchParams({...r,source:`algo-trial`})}),o(`done`)}catch{o(`idle`),c(`Something went wrong. Try again or message us on WhatsApp.`)}};return(0,O.jsxs)(`div`,{className:`al`,ref:e,children:[(0,O.jsx)(`style`,{children:wa}),(0,O.jsxs)(`section`,{className:`al-hero`,children:[(0,O.jsx)(`span`,{className:`al-glow`,"aria-hidden":`true`}),(0,O.jsx)(`span`,{className:`al-grid`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`al-wrap al-hero-in`,children:[(0,O.jsxs)(`div`,{className:`al-hero-txt`,children:[(0,O.jsxs)(`span`,{className:`al-kick`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`MetaTrader 5 Expert Advisor`]}),(0,O.jsxs)(`h1`,{children:[`The rules we teach,`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`running while you sleep.`})]}),(0,O.jsx)(`p`,{children:`Our algo automates the same framework taught in class — scanning four instruments, entering on defined conditions, managing risk on every position and closing without you touching the platform.`}),(0,O.jsxs)(`div`,{className:`al-hero-acts`,children:[(0,O.jsxs)(`a`,{href:`#al-trial`,className:`al-btn gold`,children:[`Start 7-day free trial `,(0,O.jsx)(z,{d:R.arrow,size:15})]}),(0,O.jsxs)(`a`,{href:`#al-how`,className:`al-btn line`,children:[`See how it works `,(0,O.jsx)(z,{d:R.down,size:15})]})]}),(0,O.jsxs)(`div`,{className:`al-hero-facts`,children:[(0,O.jsxs)(`span`,{children:[(0,O.jsx)(z,{d:R.check,size:13,sw:2.4}),`No card upfront`]}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(z,{d:R.check,size:13,sw:2.4}),`Your account, your funds`]}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(z,{d:R.check,size:13,sw:2.4}),`Cancel anytime`]})]})]}),(0,O.jsx)(`div`,{className:`al-hero-term`,"data-rv":!0,children:(0,O.jsx)(ga,{})})]})]}),(0,O.jsx)(`section`,{className:`al-life`,id:`al-how`,children:(0,O.jsxs)(`div`,{className:`al-wrap`,children:[(0,O.jsxs)(`header`,{className:`al-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`al-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`The trade lifecycle`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Four stages, `,(0,O.jsx)(`em`,{children:`every single trade`})]}),(0,O.jsx)(`p`,{children:`Nothing improvised, nothing discretionary. The same sequence runs on every signal the algo takes.`})]}),(0,O.jsxs)(`div`,{className:`al-life-grid`,children:[(0,O.jsx)(`span`,{className:`al-life-rail`,"aria-hidden":`true`}),_a.map((e,t)=>(0,O.jsxs)(`article`,{className:`al-life-c`,"data-rv":!0,style:{transitionDelay:`${t*110}ms`},children:[(0,O.jsxs)(`span`,{className:`al-life-top`,children:[(0,O.jsx)(`span`,{className:`al-life-i`,children:(0,O.jsx)(z,{d:e.icon,size:22})}),(0,O.jsx)(`b`,{children:e.n})]}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.n))]})]})}),(0,O.jsx)(`section`,{className:`al-mkt`,children:(0,O.jsxs)(`div`,{className:`al-wrap`,children:[(0,O.jsxs)(`header`,{className:`al-head`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`al-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`What it trades`]}),(0,O.jsxs)(`h2`,{children:[`Four instruments, `,(0,O.jsx)(`em`,{children:`chosen deliberately`})]}),(0,O.jsx)(`p`,{children:`Not a scattergun across fifty symbols. Four markets with the liquidity and behaviour the strategy was built around.`})]}),(0,O.jsx)(`div`,{className:`al-mkt-grid`,children:va.map((e,t)=>(0,O.jsxs)(`article`,{className:`al-mkt-c`,"data-rv":!0,style:{transitionDelay:`${t*90}ms`},children:[(0,O.jsxs)(`span`,{className:`al-mkt-top`,children:[(0,O.jsx)(`b`,{children:e.sym}),(0,O.jsx)(`span`,{className:`al-mkt-tag`,children:e.tag})]}),(0,O.jsx)(`p`,{children:e.d}),(0,O.jsxs)(`span`,{className:`al-mkt-tf`,children:[(0,O.jsx)(z,{d:R.clock,size:12,sw:2}),e.tf]})]},e.sym))})]})}),(0,O.jsx)(`section`,{className:`al-setup`,children:(0,O.jsxs)(`div`,{className:`al-wrap`,children:[(0,O.jsxs)(`header`,{className:`al-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`al-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Getting started`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`From subscription to live trading `,(0,O.jsx)(`em`,{children:`in under an hour`})]}),(0,O.jsx)(`p`,{children:`Once you subscribe we send the EA file and a step-by-step setup guide. No coding. No broker changes. Install and go.`})]}),(0,O.jsx)(`div`,{className:`al-steps`,children:ya.map((e,t)=>(0,O.jsxs)(`article`,{className:`al-step`,"data-rv":!0,style:{transitionDelay:`${t*100}ms`},children:[(0,O.jsxs)(`span`,{className:`al-step-n`,children:[`Step `,e.n]}),(0,O.jsx)(`span`,{className:`al-step-i`,children:(0,O.jsx)(z,{d:e.icon,size:21})}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d}),(0,O.jsxs)(`span`,{className:`al-step-time`,children:[(0,O.jsx)(z,{d:R.clock,size:11,sw:2.2}),e.tone]})]},e.n))})]})}),(0,O.jsx)(`section`,{className:`al-spec`,children:(0,O.jsxs)(`div`,{className:`al-wrap al-spec-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`al-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`What you'll need`]}),(0,O.jsx)(`h2`,{children:`Requirements`}),(0,O.jsx)(`ul`,{className:`al-specs`,children:ba.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(`span`,{className:`al-spec-i`,children:(0,O.jsx)(z,{d:e.icon,size:17})}),(0,O.jsxs)(`span`,{className:`al-spec-t`,children:[(0,O.jsx)(`i`,{children:e.k}),(0,O.jsx)(`b`,{children:e.v}),(0,O.jsx)(`small`,{children:e.d})]})]},e.k))})]}),(0,O.jsxs)(`div`,{"data-rv":!0,style:{transitionDelay:`90ms`},children:[(0,O.jsxs)(`span`,{className:`al-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Worth saying plainly`]}),(0,O.jsxs)(`h2`,{children:[`What it `,(0,O.jsx)(`em`,{children:`doesn't`}),` do`]}),(0,O.jsx)(`ul`,{className:`al-nope`,children:xa.map(e=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(`span`,{className:`al-nope-i`,children:(0,O.jsx)(z,{d:R.ban,size:15})}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(`b`,{children:e.t}),(0,O.jsx)(`small`,{children:e.d})]})]},e.t))})]})]})}),(0,O.jsxs)(`section`,{className:`al-trial`,id:`al-trial`,children:[(0,O.jsx)(`span`,{className:`al-trial-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`al-wrap al-trial-in`,"data-rv":!0,children:[(0,O.jsxs)(`div`,{className:`al-trial-l`,children:[(0,O.jsxs)(`span`,{className:`al-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Start free`]}),(0,O.jsxs)(`h2`,{children:[`Seven days, `,(0,O.jsx)(`em`,{children:`no card`})]}),(0,O.jsx)(`p`,{children:`Run it on a demo account first if you'd rather. The licence is issued to the MT5 account number you give us, and stops automatically on day seven — nothing to cancel.`}),(0,O.jsxs)(`div`,{className:`al-price`,children:[(0,O.jsx)(`span`,{className:`al-price-v`,children:la}),(0,O.jsxs)(`span`,{className:`al-price-c`,children:[ua,(0,O.jsx)(`small`,{children:`after the trial`})]})]}),(0,O.jsxs)(`ul`,{className:`al-price-list`,children:[(0,O.jsxs)(`li`,{children:[(0,O.jsx)(z,{d:R.check,size:14,sw:2.4}),`EA file plus written setup guide`]}),(0,O.jsxs)(`li`,{children:[(0,O.jsx)(z,{d:R.check,size:14,sw:2.4}),`Licence for one MT5 account`]}),(0,O.jsxs)(`li`,{children:[(0,O.jsx)(z,{d:R.check,size:14,sw:2.4}),`WhatsApp support during setup`]}),(0,O.jsxs)(`li`,{children:[(0,O.jsx)(z,{d:R.check,size:14,sw:2.4}),`Cancel any time, no lock-in`]})]})]}),(0,O.jsx)(`div`,{className:`al-trial-card`,children:a===`done`?(0,O.jsxs)(`div`,{className:`al-done`,children:[(0,O.jsx)(`span`,{className:`al-done-i`,children:(0,O.jsx)(z,{d:R.check,size:28,sw:2.4})}),(0,O.jsx)(`h3`,{children:`Request received`}),(0,O.jsx)(`p`,{children:`We'll issue your licence and send the EA file with the setup guide shortly. Check your email and WhatsApp.`}),(0,O.jsx)(`a`,{className:`al-btn wa full`,href:fa,target:`_blank`,rel:`noopener noreferrer`,children:`Message us on WhatsApp`})]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`div`,{className:`al-trial-head`,children:[(0,O.jsxs)(`span`,{className:`al-trial-tag`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`7 days free`]}),(0,O.jsx)(`h3`,{children:`Start your trial`}),(0,O.jsx)(`p`,{children:`We issue the licence manually, so give us a few hours during working days.`})]}),(0,O.jsxs)(`label`,{className:`al-f`,children:[(0,O.jsxs)(`span`,{children:[`Email address `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsxs)(`span`,{className:`al-in`,children:[(0,O.jsx)(z,{d:R.mail,size:16}),(0,O.jsx)(`input`,{type:`email`,value:r.email,placeholder:`name@email.com`,onChange:e=>{i({...r,email:e.target.value}),c(``)}})]})]}),(0,O.jsxs)(`label`,{className:`al-f`,children:[(0,O.jsxs)(`span`,{children:[`Mobile / WhatsApp `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsxs)(`span`,{className:`al-in`,children:[(0,O.jsx)(z,{d:R.phone,size:16}),(0,O.jsx)(`input`,{type:`tel`,value:r.phone,placeholder:`+971 00 000 0000`,onChange:e=>{i({...r,phone:e.target.value}),c(``)},onKeyDown:e=>e.key===`Enter`&&l()})]})]}),s&&(0,O.jsx)(`p`,{className:`al-err`,children:s}),(0,O.jsxs)(`button`,{type:`button`,className:`al-btn gold full`,onClick:l,disabled:a===`sending`,children:[a===`sending`?`Sending…`:`Start free trial`,(0,O.jsx)(z,{d:R.arrow,size:15})]}),(0,O.jsxs)(`p`,{className:`al-safe`,children:[(0,O.jsx)(z,{d:R.lock,size:12,sw:2}),`No payment details needed. We never share your information.`]})]})})]})]}),(0,O.jsx)(`section`,{className:`al-faq`,children:(0,O.jsxs)(`div`,{className:`al-wrap al-faq-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`al-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Before you install`]}),(0,O.jsxs)(`h2`,{children:[`Questions people `,(0,O.jsx)(`em`,{children:`actually ask`})]}),(0,O.jsx)(`p`,{className:`al-faq-lead`,children:`If yours isn't here, message us and you'll get a straight answer — including the ones we can't promise.`}),(0,O.jsxs)(`a`,{className:`al-btn wa`,href:fa,target:`_blank`,rel:`noopener noreferrer`,children:[`Ask on WhatsApp `,(0,O.jsx)(z,{d:R.arrow,size:15})]})]}),(0,O.jsx)(`div`,{className:`al-faqs`,"data-rv":!0,style:{transitionDelay:`80ms`},children:Sa.map((e,r)=>(0,O.jsxs)(`div`,{className:`al-faq-i`+(t===r?` on`:``),children:[(0,O.jsxs)(`button`,{type:`button`,className:`al-faq-q`,"aria-expanded":t===r,onClick:()=>n(t===r?-1:r),children:[(0,O.jsx)(`span`,{children:e.q}),(0,O.jsx)(z,{d:R.chev,size:17})]}),(0,O.jsx)(`div`,{className:`al-faq-a`,children:(0,O.jsx)(`div`,{children:(0,O.jsx)(`p`,{children:e.a})})})]},e.q))})]})}),(0,O.jsx)(`section`,{className:`al-close`,children:(0,O.jsxs)(`div`,{className:`al-wrap`,children:[(0,O.jsxs)(`div`,{className:`al-cta`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`al-cta-i`,children:(0,O.jsx)(z,{d:R.chip,size:24})}),(0,O.jsxs)(`div`,{className:`al-cta-t`,children:[(0,O.jsx)(`b`,{children:`Try it on a demo account first.`}),(0,O.jsx)(`small`,{children:`Seven days is long enough to watch how it behaves before a single pound of your own is at risk.`})]}),(0,O.jsxs)(`a`,{href:`#al-trial`,className:`al-btn gold`,children:[`Start the trial `,(0,O.jsx)(z,{d:R.arrow,size:15})]})]}),(0,O.jsxs)(`aside`,{className:`al-risk`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`al-risk-i`,children:(0,O.jsx)(z,{d:R.alert,size:18})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`strong`,{children:`Risk disclosure`}),(0,O.jsx)(`p`,{children:`Automated trading does not remove risk. Trading foreign exchange, CFDs and other leveraged instruments carries a high level of risk and can result in the loss of more than your initial deposit. This Expert Advisor is a tool that executes predefined rules inside your own account — it is not investment advice, not a managed service, and no outcome is promised or implied. Results depend on market conditions, your broker's spreads and execution, and the settings you choose. Past behaviour of any strategy does not indicate future results. Only trade with money you can afford to lose, and seek independent advice if you are unsure. Availability may be restricted in some jurisdictions.`})]})]})]})})]})}var wa=`
.al{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --up:#4CC98A;--bad:#E06B6B;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --fm:'SFMono-Regular',Menlo,Consolas,'Liberation Mono',monospace;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.al *{font-family:inherit;box-sizing:border-box;}
.al-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.al em{font-style:normal;color:var(--gold);}
.al a{text-decoration:none;color:inherit;}
.al :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(24px);
  transition:opacity .8s var(--ez),transform .8s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared ── */
.al-kick{display:inline-flex;align-items:center;gap:11px;margin-bottom:16px;
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.al-kick i{width:26px;height:1.5px;background:var(--gold);flex-shrink:0;}

.al-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.al-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.al-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.al-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.al-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.al-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:62ch;}
.al-head.center{text-align:center;margin:0 auto clamp(32px,3.8vw,50px);max-width:680px;}
.al-head.center p{margin-inline:auto;}

.al-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s,opacity .2s;}
.al-btn.full{width:100%;}
.al-btn svg{transition:transform .3s;flex-shrink:0;}
.al-btn:hover svg{transform:translateX(3px);}
.al-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.al-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.al-btn.gold:hover:not(:disabled){transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.al-btn.gold:hover:not(:disabled)::before{transform:translateX(130%);}
.al-btn:disabled{opacity:.6;cursor:default;}
.al-btn.line{background:rgba(255,255,255,.04);border-color:rgba(232,169,60,.42);
  color:var(--gold-lit);}
.al-btn.line:hover{background:rgba(232,169,60,.1);border-color:var(--gold);}
.al-btn.line:hover svg{transform:translateY(3px);}
.al-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.al-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}

/* ══════════ HERO ══════════ */
.al-hero{position:relative;overflow:hidden;
  padding:clamp(46px,6vw,88px) 0 clamp(48px,6vw,86px);
  background:linear-gradient(168deg,#12121A,#08080B 66%);
  border-bottom:1px solid var(--ld);}
.al-glow{position:absolute;top:-22%;right:-6%;width:640px;height:640px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.15),transparent 66%);filter:blur(78px);}
.al-grid{position:absolute;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background-image:
    linear-gradient(rgba(232,169,60,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,169,60,.045) 1px,transparent 1px);
  background-size:66px 66px;
  -webkit-mask-image:radial-gradient(ellipse 76% 76% at 32% 30%,#000,transparent);
          mask-image:radial-gradient(ellipse 76% 76% at 32% 30%,#000,transparent);}

.al-hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);
  gap:clamp(28px,3.6vw,58px);align-items:center;}
.al-hero h1{margin:0 0 16px;font-size:clamp(1.95rem,4.4vw,3.2rem);font-weight:800;
  line-height:1.08;letter-spacing:-.035em;color:#FFF;}
.al-hero-txt>p{margin:0 0 clamp(24px,3vw,32px);max-width:50ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.8;color:#ADA9A2;}
.al-hero-acts{display:flex;gap:11px;flex-wrap:wrap;margin-bottom:clamp(20px,2.4vw,28px);}
.al-hero-facts{display:flex;gap:clamp(12px,1.6vw,22px);flex-wrap:wrap;}
.al-hero-facts span{display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:600;color:var(--dim);}
.al-hero-facts svg{color:var(--gold);flex-shrink:0;}

/* ══ TERMINAL ══ */
.al-term{overflow:hidden;border-radius:16px;
  background:linear-gradient(158deg,#141319,#0B0A0F);
  border:1px solid var(--lg);
  box-shadow:0 40px 90px -44px rgba(0,0,0,.95),
             0 0 60px -30px rgba(232,169,60,.35),
             inset 0 1px 0 rgba(255,255,255,.05);}
.al-term-bar{display:flex;align-items:center;gap:12px;
  padding:11px 15px;border-bottom:1px solid var(--ld);
  background:rgba(0,0,0,.32);}
.al-dots{display:flex;gap:6px;flex-shrink:0;}
.al-dots i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.14);}
.al-dots i:first-child{background:rgba(224,107,107,.65);}
.al-dots i:nth-child(2){background:rgba(232,169,60,.6);}
.al-term-t{flex:1;min-width:0;font-size:10.5px;font-weight:600;
  letter-spacing:.06em;color:var(--dim);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.al-term-live{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;
  font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  color:var(--up);}
.al-term-live i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 0 0 rgba(76,201,138,.75);animation:alBlip 2.2s ease-out infinite;}
@keyframes alBlip{70%{box-shadow:0 0 0 6px rgba(76,201,138,0)}100%{box-shadow:0 0 0 0 rgba(76,201,138,0)}}

.al-phases{display:flex;gap:5px;padding:12px 14px;
  border-bottom:1px solid var(--ld);overflow-x:auto;scrollbar-width:none;}
.al-phases::-webkit-scrollbar{display:none;}
.al-phase{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;
  padding:6px 11px;border-radius:7px;
  background:rgba(255,255,255,.03);border:1px solid var(--ld);
  font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
  color:rgba(238,235,228,.35);
  transition:background .4s,border-color .4s,color .4s;}
.al-phase.done{color:rgba(76,201,138,.7);border-color:rgba(76,201,138,.24);}
.al-phase.on{background:rgba(232,169,60,.14);border-color:var(--gold);
  color:var(--gold-lit);
  box-shadow:0 0 18px -6px rgba(232,169,60,.7);}

.al-log{height:clamp(178px,20vw,214px);overflow:hidden;
  padding:14px 16px;background:rgba(0,0,0,.28);}
.al-line{display:flex;align-items:flex-start;gap:9px;margin:0 0 8px;
  font-family:var(--fm);font-size:11.5px;line-height:1.5;
  animation:alIn .34s var(--ez);}
@keyframes alIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.al-caret{flex-shrink:0;color:var(--gold-dim);opacity:.65;}
.al-line.dim{color:#7C7972;}
.al-line.ok{color:var(--up);}
.al-line.gold{color:var(--gold-lit);}
.al-line.cursor i{display:inline-block;width:7px;height:13px;
  background:var(--gold);animation:alCur 1s steps(2) infinite;}
@keyframes alCur{50%{opacity:0}}

.al-pos{display:flex;align-items:center;gap:clamp(12px,2vw,24px);flex-wrap:wrap;
  padding:0 16px;max-height:0;overflow:hidden;
  border-top:1px solid transparent;
  background:linear-gradient(90deg,rgba(232,169,60,.09),transparent);
  transition:max-height .45s var(--ez),padding .45s var(--ez),border-color .45s;}
.al-pos.on{max-height:70px;padding:13px 16px;border-top-color:var(--lg);}
.al-pos-l{display:flex;flex-direction:column;gap:2px;flex-shrink:0;}
.al-pos-l b{font-size:12.5px;font-weight:800;letter-spacing:.02em;color:#FFF;}
.al-pos-l small{font-size:10px;font-weight:700;letter-spacing:.1em;color:var(--up);}
.al-pos-m{display:flex;flex-direction:column;gap:3px;
  font-family:var(--fm);font-size:12px;color:var(--paper);}
.al-pos-m i{font-family:var(--fh);font-style:normal;
  font-size:8.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:var(--dim);}

.al-term-note{margin:0;padding:11px 16px;
  border-top:1px solid var(--ld);background:rgba(0,0,0,.24);
  font-size:9.5px;line-height:1.6;color:var(--dim);}

/* ══════════ LIFECYCLE ══════════ */
.al-life{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.al-life-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);}
.al-life-rail{position:absolute;top:46px;left:8%;right:8%;height:1px;z-index:0;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.35) 10%,rgba(232,169,60,.35) 90%,transparent);}
.al-life-c{position:relative;z-index:2;padding:clamp(20px,2.2vw,26px);
  border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.al-life-c:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.al-life-top{display:flex;align-items:center;justify-content:space-between;
  gap:12px;margin-bottom:16px;}
.al-life-i{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;
  border-radius:14px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.22);color:var(--gold);
  transition:background .36s,color .36s,transform .36s;}
.al-life-c:hover .al-life-i{background:var(--gold);color:#1A1203;
  transform:rotate(-6deg) scale(1.06);}
.al-life-top b{font-family:var(--fm);font-size:22px;font-weight:700;
  letter-spacing:-.04em;color:rgba(255,255,255,.09);}
.al-life-c h3{margin:0 0 10px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.al-life-c p{margin:0;font-size:12.5px;line-height:1.75;color:var(--mute);}

/* ══════════ INSTRUMENTS ══════════ */
.al-mkt{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.al-mkt-grid{display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(12px,1.4vw,18px);margin-top:clamp(26px,3vw,38px);}
.al-mkt-c{display:flex;flex-direction:column;padding:clamp(20px,2.2vw,26px);
  border-radius:15px;background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .36s,background .36s,transform .36s var(--ez);}
.al-mkt-c:hover{border-color:rgba(232,169,60,.42);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.al-mkt-top{display:flex;align-items:center;justify-content:space-between;
  gap:10px;margin-bottom:12px;}
.al-mkt-top b{font-family:var(--fm);font-size:16px;font-weight:700;
  letter-spacing:.01em;color:#FFF;}
.al-mkt-tag{padding:4px 10px;border-radius:6px;flex-shrink:0;
  background:rgba(232,169,60,.12);border:1px solid rgba(232,169,60,.2);
  font-size:8.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--gold-lit);}
.al-mkt-c p{margin:0 0 16px;flex:1;font-size:12.5px;line-height:1.74;color:var(--mute);}
.al-mkt-tf{display:inline-flex;align-items:center;gap:7px;
  font-family:var(--fm);font-size:11px;color:var(--gold-dim);}

/* ══════════ SETUP ══════════ */
.al-setup{padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.al-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.4vw,18px);}
.al-step{position:relative;overflow:hidden;padding:clamp(22px,2.4vw,28px);
  border-radius:15px;
  background:linear-gradient(158deg,rgba(21,20,26,.92),rgba(12,11,15,.95));
  border:1px solid var(--ld);
  transition:transform .38s var(--ez),border-color .38s,box-shadow .38s;}
.al-step::after{content:'';position:absolute;left:0;top:0;height:2px;width:100%;
  background:linear-gradient(90deg,var(--gold-dim),var(--gold-lit));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ez);}
.al-step:hover{transform:translateY(-6px);border-color:rgba(232,169,60,.45);
  box-shadow:0 26px 52px -26px rgba(232,169,60,.5);}
.al-step:hover::after{transform:scaleX(1);}
.al-step-n{display:block;margin-bottom:16px;
  font-family:var(--fm);font-size:10px;font-weight:700;
  letter-spacing:.22em;text-transform:uppercase;color:var(--gold);}
.al-step-i{display:grid;place-items:center;width:46px;height:46px;margin-bottom:16px;
  border-radius:50%;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.55);color:var(--gold);
  box-shadow:0 0 22px -8px rgba(232,169,60,.7);
  transition:transform .36s var(--ez),border-color .36s;}
.al-step:hover .al-step-i{transform:translateY(-3px);border-color:var(--gold);}
.al-step h3{margin:0 0 9px;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:#FFF;}
.al-step p{margin:0 0 16px;font-size:12.5px;line-height:1.74;color:var(--mute);}
.al-step-time{display:inline-flex;align-items:center;gap:6px;
  padding:5px 11px;border-radius:100px;
  background:rgba(255,255,255,.04);border:1px solid var(--ld);
  font-size:10px;font-weight:700;letter-spacing:.06em;color:var(--dim);}
.al-step-time svg{color:var(--gold-dim);}

/* ══════════ SPECS + NOPE ══════════ */
.al-spec{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.al-spec-grid{display:grid;grid-template-columns:1fr 1fr;
  gap:clamp(28px,4vw,60px);align-items:start;}
.al-spec-grid h2{margin:0 0 22px;font-size:clamp(1.35rem,2.6vw,1.9rem);font-weight:800;
  letter-spacing:-.03em;color:#FFF;}

.al-specs{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:10px;}
.al-specs li{display:flex;gap:14px;padding:16px 18px;border-radius:13px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .3s,background .3s;}
.al-specs li:hover{border-color:rgba(232,169,60,.4);background:rgba(232,169,60,.05);}
.al-spec-i{display:grid;place-items:center;width:38px;height:38px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);color:var(--gold);}
.al-spec-t{display:flex;flex-direction:column;gap:3px;min-width:0;}
.al-spec-t i{font-style:normal;font-size:9.5px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--dim);}
.al-spec-t b{font-size:14px;font-weight:700;letter-spacing:-.015em;color:#FFF;}
.al-spec-t small{font-size:11.5px;line-height:1.6;color:var(--mute);}

.al-nope{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:10px;}
.al-nope li{display:flex;gap:14px;padding:16px 18px;border-radius:13px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .3s,transform .3s;}
.al-nope li:hover{border-color:rgba(232,169,60,.4);transform:translateX(4px);}
.al-nope-i{display:grid;place-items:center;width:32px;height:32px;flex-shrink:0;
  border-radius:9px;background:rgba(232,169,60,.13);color:var(--gold-dim);}
.al-nope li b{display:block;margin-bottom:5px;font-size:13.5px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.al-nope li small{font-size:11.5px;line-height:1.7;color:var(--mute);}

/* ══════════ TRIAL ══════════ */
.al-trial{position:relative;overflow:hidden;padding:clamp(50px,6vw,90px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.al-trial-glow{position:absolute;left:50%;top:-14%;transform:translateX(-50%);
  width:760px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.14),transparent 66%);filter:blur(80px);}
.al-trial-in{display:grid;grid-template-columns:minmax(0,1fr) 380px;
  gap:clamp(24px,3.4vw,54px);align-items:center;}
.al-trial-l h2{margin:0 0 14px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  letter-spacing:-.03em;line-height:1.16;color:#FFF;}
.al-trial-l>p{margin:0 0 clamp(22px,2.6vw,30px);max-width:48ch;
  font-size:13.5px;line-height:1.8;color:var(--mute);}

.al-price{display:flex;align-items:baseline;gap:12px;
  padding-bottom:clamp(18px,2.2vw,24px);margin-bottom:clamp(18px,2.2vw,24px);
  border-bottom:1px solid var(--ld);}
.al-price-v{font-size:clamp(2.2rem,4vw,3rem);font-weight:800;
  letter-spacing:-.045em;line-height:1;color:var(--gold);
  text-shadow:0 2px 24px rgba(232,169,60,.45);}
.al-price-c{display:flex;flex-direction:column;gap:3px;
  font-size:13px;font-weight:700;color:var(--paper);}
.al-price-c small{font-size:11px;font-weight:500;color:var(--dim);}

.al-price-list{list-style:none;margin:0;padding:0;
  display:flex;flex-direction:column;gap:11px;}
.al-price-list li{display:flex;align-items:center;gap:11px;
  font-size:13px;color:#B4B0A8;}
.al-price-list svg{flex-shrink:0;color:var(--gold);}

.al-trial-card{padding:clamp(24px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(158deg,#17161E,#0E0D13);
  border:1px solid var(--lg);
  box-shadow:0 36px 80px -44px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);}
.al-trial-head{margin-bottom:20px;}
.al-trial-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:14px;
  padding:6px 15px;border-radius:100px;
  background:rgba(76,201,138,.12);border:1px solid rgba(76,201,138,.3);
  font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--up);}
.al-trial-tag i{width:5px;height:5px;border-radius:50%;background:var(--up);
  box-shadow:0 0 8px 1px rgba(76,201,138,.8);}
.al-trial-head h3{margin:0 0 7px;font-size:18px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.al-trial-head p{margin:0;font-size:12px;line-height:1.68;color:var(--mute);}

.al-f{display:block;margin-bottom:14px;}
.al-f>span:first-child{display:block;margin-bottom:7px;
  font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:rgba(238,235,228,.6);}
.al-f>span:first-child i{font-style:normal;color:var(--gold);}
.al-in{display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:10px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);
  transition:border-color .26s,box-shadow .26s;}
.al-in:focus-within{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.al-in>svg{flex-shrink:0;color:var(--gold-dim);}
.al-in input{flex:1;min-width:0;padding:13px 0;border:0;outline:none;background:none;
  color:var(--paper);font-family:var(--fh);font-size:13px;}
.al-in input::placeholder{color:#4E4B47;}
.al-err{margin:0 0 12px;font-size:11.5px;color:var(--bad);}
.al-safe{display:flex;align-items:center;justify-content:center;gap:7px;
  margin:13px 0 0;font-size:10.5px;line-height:1.5;color:var(--dim);text-align:center;}
.al-safe svg{color:var(--gold-dim);flex-shrink:0;}

.al-done{text-align:center;}
.al-done-i{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 18px;
  border-radius:50%;color:var(--up);
  background:rgba(76,201,138,.1);border:1.5px solid rgba(76,201,138,.35);
  animation:alPop .5s var(--ez);}
@keyframes alPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.al-done h3{margin:0 0 10px;font-size:17px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.al-done p{margin:0 0 22px;font-size:12.5px;line-height:1.75;color:var(--mute);}

/* ══════════ FAQ ══════════ */
.al-faq{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.al-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.al-faq-grid h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;}
.al-faq-lead{margin:0 0 24px;font-size:13.5px;line-height:1.76;color:var(--mute);
  max-width:38ch;}

.al-faqs{border-top:1px solid var(--ld);}
.al-faq-i{border-bottom:1px solid var(--ld);}
.al-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.al-faq-q:hover,.al-faq-i.on .al-faq-q{color:var(--gold);}
.al-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.al-faq-i.on .al-faq-q svg{transform:rotate(180deg);}
.al-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.al-faq-i.on .al-faq-a{grid-template-rows:1fr;}
.al-faq-a>div{overflow:hidden;}
.al-faq-a p{margin:0;padding:0 30px 18px 2px;font-size:13px;line-height:1.82;color:var(--mute);}

/* ══════════ CLOSE ══════════ */
.al-close{position:relative;overflow:hidden;
  padding:clamp(44px,5vw,72px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.13),transparent 66%),var(--void);}
.al-cta{display:flex;align-items:center;gap:clamp(16px,2.2vw,28px);flex-wrap:wrap;
  padding:clamp(22px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.al-cta-i{display:grid;place-items:center;width:54px;height:54px;flex-shrink:0;
  border-radius:15px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.al-cta-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;}
.al-cta-t b{font-size:clamp(15px,1.5vw,18px);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.al-cta-t small{font-size:12.5px;line-height:1.68;color:var(--mute);}

.al-risk{display:flex;gap:14px;margin-top:clamp(22px,2.6vw,32px);
  padding:clamp(18px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);}
.al-risk-i{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;
  border-radius:11px;background:var(--gold);color:#1A1203;}
.al-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.al-risk p{margin:0;font-size:11.5px;line-height:1.9;color:var(--dim);}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1080px){
  .al-hero-in{grid-template-columns:1fr;gap:32px;}
  .al-life-grid,.al-mkt-grid,.al-steps{grid-template-columns:repeat(2,1fr);}
  .al-life-rail{display:none;}
  .al-trial-in{grid-template-columns:1fr;}
  .al-trial-card{max-width:460px;}
  .al-spec-grid,.al-faq-grid{grid-template-columns:1fr;gap:34px;}
}
@media (max-width:640px){
  .al-life-grid,.al-mkt-grid,.al-steps{grid-template-columns:1fr;}
  .al-hero-acts{flex-direction:column;}
  .al-hero-acts .al-btn{width:100%;}
  .al-log{height:170px;}
  .al-line{font-size:10.5px;}
  .al-pos{gap:14px;}
  .al-pos.on{max-height:130px;}
  .al-cta{flex-direction:column;align-items:flex-start;}
  .al-cta .al-btn{width:100%;}
  .al-risk{flex-direction:column;}
  .al-trial-card{max-width:none;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .al *{transition-duration:.01ms !important;animation:none !important;}
}`,Ta=`/subib-hero.png`,Ea=`https://script.google.com/macros/s/AKfycbwvp6K5Y0vDtnmFxhpbcDeJIIsvULRtXIzPLs4gFHLyBYDhuHJmu2kdAcGLBGURv-Ak/exec`,Da=`https://api.whatsapp.com/send?phone=+919660082686&text=Hi%2C%20I'd%20like%20to%20know%20more%20about%20the%20Sub-IB%20partnership.`,B={arrow:`M5 12h13M12 5l7 7-7 7`,down:`M12 4v13M6 12l6 6 6-6`,badge:`M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.8L7 22l5-2.5L17 22l-1.2-8.2`,percent:`M19 5L5 19M7.5 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM16.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z`,chart:`M3 3v18h18M7 15l3.5-4 3 2.5L21 7`,mega:`M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13`,cap:`M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5`,user:`M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9`,users:`M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a4 4 0 0 1 0 7.8`,form:`M8 3h8l4 4v14H4V3h4zM15 3v5h5M8 13h8M8 17h5`,check:`M20 6L9 17l-5-5`,shield:`M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10zM9 12l2 2 4-4`,link:`M9.5 14.5l5-5M10.5 6.5l1.7-1.7a4 4 0 0 1 5.6 5.6l-1.7 1.7M13.5 17.5l-1.7 1.7a4 4 0 0 1-5.6-5.6l1.7-1.7`,phone:`M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z`,wallet:`M3 7h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1zM3 7V6a2 2 0 0 1 2-2h11M17 13h.01`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.2 1.9`,globe:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3z`,quote:`M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13h6V7zM9 13c0 2.8-1.6 4.6-4 5M21 7h-3.5A2.5 2.5 0 0 0 15 9.5V13h6V7zM21 13c0 2.8-1.6 4.6-4 5`,chev:`M6 9l6 6 6-6`,alert:`M12 9.2v4.4M12 17.2h.01M10.3 3.9L2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z`,lock:`M6 10h12v10H6zM9 10V7a3 3 0 0 1 6 0v3`,trophy:`M8 21h8M12 17.5V21M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0zM6.5 5H4a2.5 2.5 0 0 0 2.5 4.5M17.5 5H20a2.5 2.5 0 0 1-2.5 4.5`,hand:`M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 11V5a1.5 1.5 0 0 1 3 0v6M13 11V6.5a1.5 1.5 0 0 1 3 0V13M16 9.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a7 7 0 0 1-5.5-2.7L4 14.5a1.6 1.6 0 0 1 2.4-2.1L7 13`,pen:`M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5 3 20l1.5-4.5z`,video:`M23 7l-7 5 7 5V7zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z`,chatGrp:`M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`,briefcase:`M20 7H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18`,target:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z`,network:`M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 8v4M12 12l-5 4M12 12l5 4`,bank:`M3 10h18M4 10v9M9 10v9M15 10v9M20 10v9M2 21h20M12 2.5L21.5 8h-19z`},V=({d:e,size:t=22,sw:n=1.6})=>(0,O.jsx)(`svg`,{viewBox:`0 0 24 24`,width:t,height:t,fill:`none`,stroke:`currentColor`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:e})}),Oa=[{icon:B.badge,t:`Established Brand`,d:`An academy built on knowledge and transparency.`},{icon:B.chart,t:`Earning Opportunity`,d:`Commission on eligible client activity.`},{icon:B.user,t:`Dedicated Support`,d:`A relationship manager and marketing help.`}],ka=[{v:`10+`,l:`Years of market experience`},{v:`30+`,l:`Business associations`},{v:`2×`,l:`TEDx performer`},{v:`2.6M+`,l:`Digital community`}],Aa=[{icon:B.badge,t:`Trusted Educational Brand`,d:`Associate with a growing academy that focuses on knowledge, transparency, discipline and community development.`},{icon:B.percent,t:`Competitive Earning Opportunities`,d:`Partners may earn commission based on eligible client trading activity, subject to the broker's official terms, policies and applicable regulations.`},{icon:B.user,t:`Dedicated Support`,d:`Assistance from a dedicated relationship manager for onboarding, platform understanding and community support.`},{icon:B.cap,t:`Education for Your Community`,d:`Eligible partner communities can receive access to trading classes, educational resources and market-learning sessions.`},{icon:B.mega,t:`Marketing Support`,d:`Partners may receive selected promotional material, educational content and guidance to communicate professionally with their audiences.`},{icon:B.shield,t:`Transparent Partnership`,d:`Commission structures, eligibility requirements and responsibilities are communicated clearly before the partnership begins.`}],ja=[{icon:B.cap,t:`Trading educators`},{icon:B.video,t:`Finance content creators`},{icon:B.chatGrp,t:`Community administrators`},{icon:B.briefcase,t:`Business consultants`},{icon:B.mega,t:`Digital marketers`},{icon:B.bank,t:`Existing IB partners`},{icon:B.network,t:`Professional networkers`},{icon:B.users,t:`Anyone with an active trader community`}],Ma=[{n:`1`,icon:B.form,t:`Apply`,d:`Submit the enquiry form with your details and an idea of your audience.`},{n:`2`,icon:B.shield,t:`Verification`,d:`We review your information and confirm eligibility for your region.`},{n:`3`,icon:B.link,t:`Onboarding`,d:`Once approved by the broker you receive your partner setup and materials.`},{n:`4`,icon:B.hand,t:`Introduce`,d:`Share trading education with your community through your partner link.`},{n:`5`,icon:B.wallet,t:`Grow Together`,d:`Commission accrues on eligible activity under the terms agreed at onboarding.`}],Na=[{icon:B.wallet,t:`Based on eligible activity`,d:`Commission is calculated on the eligible trading activity of clients you introduce, under the broker's official terms — not on whether their trades win or lose.`},{icon:B.pen,t:`Agreed in writing first`,d:`Your commission structure, eligibility and responsibilities are set out clearly before you begin. Nothing is left to interpretation afterwards.`},{icon:B.globe,t:`Subject to regulation`,d:`Rates, eligible regions and payout terms are governed by the broker's policies and the rules that apply in your jurisdiction.`}],Pa=[{q:`What does a Sub-IB partner actually do?`,a:`You introduce your community to trading education and to supported market platforms. You are introducing, not advising — you must not give trade recommendations, promise returns or manage anyone's money.`},{q:`How is commission calculated?`,a:`Commission is based on eligible client trading activity, under the broker's official terms and policies. Because those terms vary by region, account type and instrument, we set out your exact structure in writing during onboarding rather than publishing a figure here.`},{q:`Does it cost anything to apply?`,a:`No. Applying and being onboarded carries no fee. Whether you go on to earn depends entirely on eligible activity from the people you introduce.`},{q:`Do I need a licence or qualification?`,a:`Requirements vary considerably by country, and some jurisdictions restrict this activity entirely. We confirm what applies to your region during verification, but you should also check your own local rules before you begin.`},{q:`Can I partner from any country?`,a:`Not all. Broker approval, jurisdictional restrictions and regulatory requirements all apply, and some regions are excluded. We'll confirm your eligibility as part of the review.`},{q:`What support do I get?`,a:`A named relationship manager for onboarding and ongoing questions, selected promotional material, and access to academy educational sessions for eligible partner communities.`},{q:`How long does approval take?`,a:`We aim to come back to you within two working days of your enquiry. Full onboarding also depends on the broker's own approval process, which sits outside our control.`}],Fa=[`India`,`United Arab Emirates`,`Saudi Arabia`,`Qatar`,`Kuwait`,`Oman`,`Bahrain`,`Singapore`,`Malaysia`,`United Kingdom`,`Other`],Ia=[`Under 500`,`500 – 5,000`,`5,000 – 50,000`,`50,000+`,`No audience yet`],La=[`Trading educator`,`Content creator`,`Community admin`,`Business consultant`,`Digital marketer`,`Existing IB partner`,`Other`];function Ra(){let[e,t]=(0,_.useState)({name:``,email:``,phone:``,country:Fa[0],profile:La[0],audience:Ia[0],message:``}),[n,r]=(0,_.useState)(`idle`),[i,a]=(0,_.useState)({}),o=(e,n)=>{t(t=>({...t,[e]:n})),a(t=>({...t,[e]:``}))};return n===`done`?(0,O.jsxs)(`div`,{className:`ib-form done`,children:[(0,O.jsx)(`span`,{className:`ib-done-i`,children:(0,O.jsx)(V,{d:B.check,size:28,sw:2.4})}),(0,O.jsx)(`h3`,{children:`Enquiry received`}),(0,O.jsx)(`p`,{children:`Thanks — we'll review your details and come back to you within two working days to talk through eligibility and next steps.`}),(0,O.jsx)(`a`,{className:`ib-btn wa full`,href:Da,target:`_blank`,rel:`noopener noreferrer`,children:`Message us on WhatsApp`})]}):(0,O.jsxs)(`div`,{className:`ib-form`,children:[(0,O.jsxs)(`div`,{className:`ib-form-head`,children:[(0,O.jsx)(`h3`,{children:`Become a Sub-IB Partner`}),(0,O.jsx)(`p`,{children:`Fill this in and our team will contact you to discuss eligibility.`})]}),(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsxs)(`span`,{children:[`Full name `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsxs)(`span`,{className:`ib-in`+(i.name?` bad`:``),children:[(0,O.jsx)(V,{d:B.user,size:16}),(0,O.jsx)(`input`,{type:`text`,value:e.name,placeholder:`Your full name`,onChange:e=>o(`name`,e.target.value)})]}),i.name&&(0,O.jsxs)(`em`,{children:[(0,O.jsx)(V,{d:B.alert,size:12,sw:2}),i.name]})]}),(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsxs)(`span`,{children:[`Email address `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsxs)(`span`,{className:`ib-in`+(i.email?` bad`:``),children:[(0,O.jsx)(V,{d:B.form,size:16}),(0,O.jsx)(`input`,{type:`email`,value:e.email,placeholder:`name@email.com`,onChange:e=>o(`email`,e.target.value)})]}),i.email&&(0,O.jsxs)(`em`,{children:[(0,O.jsx)(V,{d:B.alert,size:12,sw:2}),i.email]})]}),(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsxs)(`span`,{children:[`Phone / WhatsApp `,(0,O.jsx)(`i`,{children:`*`})]}),(0,O.jsxs)(`span`,{className:`ib-in`+(i.phone?` bad`:``),children:[(0,O.jsx)(V,{d:B.phone,size:16}),(0,O.jsx)(`input`,{type:`tel`,value:e.phone,placeholder:`+91 00000 00000`,onChange:e=>o(`phone`,e.target.value)})]}),i.phone&&(0,O.jsxs)(`em`,{children:[(0,O.jsx)(V,{d:B.alert,size:12,sw:2}),i.phone]})]}),(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsx)(`span`,{children:`Which best describes you?`}),(0,O.jsxs)(`span`,{className:`ib-in sel`,children:[(0,O.jsx)(V,{d:B.briefcase,size:16}),(0,O.jsx)(`select`,{value:e.profile,onChange:e=>o(`profile`,e.target.value),children:La.map(e=>(0,O.jsx)(`option`,{children:e},e))}),(0,O.jsx)(V,{d:B.chev,size:15})]})]}),(0,O.jsxs)(`div`,{className:`ib-f-row`,children:[(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsx)(`span`,{children:`Country`}),(0,O.jsxs)(`span`,{className:`ib-in sel`,children:[(0,O.jsx)(V,{d:B.globe,size:16}),(0,O.jsx)(`select`,{value:e.country,onChange:e=>o(`country`,e.target.value),children:Fa.map(e=>(0,O.jsx)(`option`,{children:e},e))}),(0,O.jsx)(V,{d:B.chev,size:15})]})]}),(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsx)(`span`,{children:`Community size`}),(0,O.jsxs)(`span`,{className:`ib-in sel`,children:[(0,O.jsx)(V,{d:B.users,size:16}),(0,O.jsx)(`select`,{value:e.audience,onChange:e=>o(`audience`,e.target.value),children:Ia.map(e=>(0,O.jsx)(`option`,{children:e},e))}),(0,O.jsx)(V,{d:B.chev,size:15})]})]})]}),(0,O.jsxs)(`label`,{className:`ib-f`,children:[(0,O.jsx)(`span`,{children:`Tell us about your community`}),(0,O.jsx)(`textarea`,{rows:`3`,value:e.message,placeholder:`Where does your audience come from, and have you partnered with a broker before?`,onChange:e=>o(`message`,e.target.value)})]}),i.form&&(0,O.jsxs)(`p`,{className:`ib-err-block`,children:[(0,O.jsx)(V,{d:B.alert,size:13,sw:2}),i.form]}),(0,O.jsxs)(`button`,{type:`button`,className:`ib-btn gold full`,onClick:async()=>{let t={};if(e.name.trim().length<2&&(t.name=`Enter your full name`),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim())||(t.email=`Enter a valid email`),e.phone.replace(/\D/g,``).length<7&&(t.phone=`Enter a valid phone number`),a(t),!Object.keys(t).length){r(`sending`);try{await fetch(Ea,{method:`POST`,mode:`no-cors`,body:new URLSearchParams({...e,source:`sub-ib-page`})}),r(`done`)}catch{r(`idle`),a({form:`Something went wrong. Please try again or message us on WhatsApp.`})}}},disabled:n===`sending`,children:[n===`sending`?`Sending…`:`Submit enquiry`,(0,O.jsx)(V,{d:B.arrow,size:15})]}),(0,O.jsxs)(`p`,{className:`ib-safe`,children:[(0,O.jsx)(V,{d:B.lock,size:12,sw:2}),`Your information is safe with us. All partnerships remain subject to eligibility and broker approval.`]})]})}function za(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(0);return(0,_.useEffect)(()=>{let t=e.current?.querySelectorAll(`[data-rv]`);if(!t?.length)return;let n=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),n.unobserve(e.target))}),{threshold:.06,rootMargin:`0px 0px -50px 0px`});return t.forEach(e=>n.observe(e)),()=>n.disconnect()},[]),(0,O.jsxs)(`div`,{className:`ib`,ref:e,children:[(0,O.jsx)(`style`,{children:Ba}),(0,O.jsxs)(`section`,{className:`ib-hero`,style:{backgroundImage:`url(${Ta})`},children:[(0,O.jsx)(`span`,{className:`ib-hero-scrim`,"aria-hidden":`true`}),(0,O.jsx)(`div`,{className:`ib-wrap ib-hero-in`,children:(0,O.jsxs)(`div`,{className:`ib-hero-txt`,children:[(0,O.jsxs)(`span`,{className:`ib-kick`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Sub-IB Partnership`]}),(0,O.jsxs)(`h1`,{children:[`Grow Together.`,(0,O.jsx)(`br`,{}),(0,O.jsx)(`em`,{children:`Succeed Together.`})]}),(0,O.jsx)(`p`,{children:`Become a Sub-IB Partner with Nishkam Trading Academy and build a trading community with the support of an established education brand.`}),(0,O.jsx)(`div`,{className:`ib-quick`,children:Oa.map(e=>(0,O.jsxs)(`div`,{className:`ib-q`,children:[(0,O.jsx)(`span`,{className:`ib-q-i`,children:(0,O.jsx)(V,{d:e.icon,size:19})}),(0,O.jsxs)(`span`,{className:`ib-q-t`,children:[(0,O.jsx)(`b`,{children:e.t}),(0,O.jsx)(`small`,{children:e.d})]})]},e.t))}),(0,O.jsxs)(`div`,{className:`ib-acts`,children:[(0,O.jsxs)(`a`,{href:`#ib-apply`,className:`ib-btn gold`,children:[`Become a Sub-IB Partner `,(0,O.jsx)(V,{d:B.arrow,size:15})]}),(0,O.jsxs)(`a`,{href:`#ib-who`,className:`ib-btn line`,children:[`Who can partner `,(0,O.jsx)(V,{d:B.down,size:15})]})]})]})}),(0,O.jsx)(`div`,{className:`ib-stats`,children:(0,O.jsx)(`div`,{className:`ib-wrap ib-stats-in`,children:ka.map(e=>(0,O.jsxs)(`div`,{className:`ib-stat`,children:[(0,O.jsx)(`b`,{children:e.v}),(0,O.jsx)(`span`,{children:e.l})]},e.l))})})]}),(0,O.jsxs)(`section`,{className:`ib-why`,id:`ib-apply`,children:[(0,O.jsx)(`span`,{className:`ib-glow`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`ib-wrap ib-why-grid`,children:[(0,O.jsxs)(`div`,{className:`ib-why-main`,children:[(0,O.jsxs)(`header`,{className:`ib-head`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`ib-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Why partner with us`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`A partnership built on `,(0,O.jsx)(`em`,{children:`transparency`})]}),(0,O.jsx)(`p`,{children:`Our model is intended for educators, community leaders, content creators, business owners and anyone who wants to introduce their network to trading education.`})]}),(0,O.jsx)(`div`,{className:`ib-cards`,children:Aa.map((e,t)=>(0,O.jsxs)(`article`,{className:`ib-card`,"data-rv":!0,style:{transitionDelay:`${t*70}ms`},children:[(0,O.jsx)(`span`,{className:`ib-card-i`,children:(0,O.jsx)(V,{d:e.icon,size:21})}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.t))})]}),(0,O.jsx)(`aside`,{className:`ib-form-wrap`,"data-rv":!0,children:(0,O.jsx)(Ra,{})})]})]}),(0,O.jsx)(`section`,{className:`ib-earn`,children:(0,O.jsxs)(`div`,{className:`ib-wrap`,children:[(0,O.jsxs)(`header`,{className:`ib-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`ib-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`How earning works`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Clear terms, `,(0,O.jsx)(`em`,{children:`agreed up front`})]}),(0,O.jsx)(`p`,{children:`We don't publish commission figures here, because rates depend on the broker's official terms, your region and the account types involved. What we can promise is that your structure is set out in writing before you start.`})]}),(0,O.jsx)(`div`,{className:`ib-earn-grid`,children:Na.map((e,t)=>(0,O.jsxs)(`div`,{className:`ib-earn-c`,"data-rv":!0,style:{transitionDelay:`${t*80}ms`},children:[(0,O.jsx)(`span`,{className:`ib-earn-i`,children:(0,O.jsx)(V,{d:e.icon,size:20})}),(0,O.jsx)(`b`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.t))}),(0,O.jsxs)(`div`,{className:`ib-note`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`ib-note-i`,children:(0,O.jsx)(V,{d:B.alert,size:17})}),(0,O.jsx)(`p`,{children:`Partnership benefits, commissions and account eligibility are subject to the respective broker's official terms, jurisdictional restrictions, regulatory requirements and approval processes. Earnings are never guaranteed.`})]})]})}),(0,O.jsxs)(`section`,{className:`ib-who`,id:`ib-who`,children:[(0,O.jsx)(`span`,{className:`ib-glow r`,"aria-hidden":`true`}),(0,O.jsxs)(`div`,{className:`ib-wrap`,children:[(0,O.jsxs)(`header`,{className:`ib-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`ib-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Who can become a partner`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Built for people who `,(0,O.jsx)(`em`,{children:`already have a community`})]}),(0,O.jsx)(`p`,{children:`You don't need to be a trader yourself. What matters is having an audience that would genuinely benefit from proper market education.`})]}),(0,O.jsx)(`div`,{className:`ib-who-grid`,children:ja.map((e,t)=>(0,O.jsxs)(`div`,{className:`ib-who-c`,"data-rv":!0,style:{transitionDelay:`${t*60}ms`},children:[(0,O.jsx)(`span`,{className:`ib-who-i`,children:(0,O.jsx)(V,{d:e.icon,size:19})}),(0,O.jsx)(`b`,{children:e.t})]},e.t))}),(0,O.jsx)(`p`,{className:`ib-who-note`,"data-rv":!0,children:`All partnerships remain subject to eligibility, applicable regulations, broker approval, and official terms and conditions.`})]})]}),(0,O.jsx)(`section`,{className:`ib-proc`,children:(0,O.jsxs)(`div`,{className:`ib-wrap`,children:[(0,O.jsxs)(`header`,{className:`ib-head center`,"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`ib-sep`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Our partnership process`,(0,O.jsx)(`i`,{"aria-hidden":`true`})]}),(0,O.jsxs)(`h2`,{children:[`Five steps, `,(0,O.jsx)(`em`,{children:`clearly explained`})]})]}),(0,O.jsxs)(`div`,{className:`ib-steps`,children:[(0,O.jsx)(`span`,{className:`ib-steps-rail`,"aria-hidden":`true`}),Ma.map((e,t)=>(0,O.jsxs)(`div`,{className:`ib-step`,"data-rv":!0,style:{transitionDelay:`${t*90}ms`},children:[(0,O.jsxs)(`span`,{className:`ib-step-i`,children:[(0,O.jsx)(V,{d:e.icon,size:22}),(0,O.jsx)(`b`,{children:e.n})]}),(0,O.jsx)(`h3`,{children:e.t}),(0,O.jsx)(`p`,{children:e.d})]},e.n))]})]})}),(0,O.jsx)(`section`,{className:`ib-quote-sec`,children:(0,O.jsx)(`div`,{className:`ib-wrap`,children:(0,O.jsxs)(`figure`,{className:`ib-quote`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`ib-quote-i`,children:(0,O.jsx)(V,{d:B.quote,size:20})}),(0,O.jsx)(`blockquote`,{children:`My mission is not to create followers who depend permanently on tips. It is to develop informed and responsible learners who can understand the market and make independent decisions.`}),(0,O.jsxs)(`figcaption`,{children:[(0,O.jsx)(`b`,{children:`Rohit Jain`}),(0,O.jsx)(`span`,{children:`Founder, Nishkam Trading Academy`})]})]})})}),(0,O.jsx)(`section`,{className:`ib-faq`,children:(0,O.jsxs)(`div`,{className:`ib-wrap ib-faq-grid`,children:[(0,O.jsxs)(`div`,{"data-rv":!0,children:[(0,O.jsxs)(`span`,{className:`ib-sep left`,children:[(0,O.jsx)(`i`,{"aria-hidden":`true`}),`Before you apply`]}),(0,O.jsxs)(`h2`,{children:[`Questions partners `,(0,O.jsx)(`em`,{children:`actually ask`})]}),(0,O.jsx)(`p`,{className:`ib-faq-lead`,children:`If yours isn't here, message us on WhatsApp and you'll get a straight answer — including the ones we can't promise.`}),(0,O.jsxs)(`a`,{className:`ib-btn wa`,href:Da,target:`_blank`,rel:`noopener noreferrer`,children:[`Ask on WhatsApp `,(0,O.jsx)(V,{d:B.arrow,size:15})]})]}),(0,O.jsx)(`div`,{className:`ib-faqs`,"data-rv":!0,style:{transitionDelay:`80ms`},children:Pa.map((e,r)=>(0,O.jsxs)(`div`,{className:`ib-faq-i`+(t===r?` on`:``),children:[(0,O.jsxs)(`button`,{type:`button`,className:`ib-faq-q`,"aria-expanded":t===r,onClick:()=>n(t===r?-1:r),children:[(0,O.jsx)(`span`,{children:e.q}),(0,O.jsx)(V,{d:B.chev,size:17})]}),(0,O.jsx)(`div`,{className:`ib-faq-a`,children:(0,O.jsx)(`div`,{children:(0,O.jsx)(`p`,{children:e.a})})})]},e.q))})]})}),(0,O.jsxs)(`section`,{className:`ib-cta`,children:[(0,O.jsxs)(`div`,{className:`ib-wrap ib-cta-in`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`ib-cta-i`,children:(0,O.jsx)(V,{d:B.trophy,size:26})}),(0,O.jsxs)(`div`,{className:`ib-cta-t`,children:[(0,O.jsx)(`b`,{children:`Your network. Our platform. One shared standard.`}),(0,O.jsx)(`small`,{children:`Together, let's build a community that learns responsibly.`})]}),(0,O.jsxs)(`a`,{href:`#ib-apply`,className:`ib-btn gold`,children:[`Partner with us today `,(0,O.jsx)(V,{d:B.arrow,size:15})]})]}),(0,O.jsx)(`div`,{className:`ib-wrap`,children:(0,O.jsxs)(`aside`,{className:`ib-risk`,"data-rv":!0,children:[(0,O.jsx)(`span`,{className:`ib-risk-i`,children:(0,O.jsx)(V,{d:B.alert,size:18})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`strong`,{children:`Important disclosure`}),(0,O.jsx)(`p`,{children:`Nishkam Trading Academy is an educational platform. Sub-IB partners introduce clients only and must not provide investment advice, guarantee returns, or manage client funds. Broker-related services, partnership benefits, commissions, offers and account eligibility are subject to the respective broker's official terms, jurisdictional restrictions, regulatory requirements and approval processes. Trading leveraged financial products carries a high level of risk and may not be suitable for every individual — participants may lose part or all of their invested capital, and past performance does not guarantee future results. Partner earnings depend entirely on eligible client activity and are never guaranteed. Check the rules that apply in your own jurisdiction before promoting any broker.`})]})]})})]})]})}var Ba=`
.ib{
  --gold:#E8A93C;--gold-dim:#C98F26;--gold-lit:#FFD98A;
  --void:#08080B;--void-2:#0E0E14;--card:#13121A;
  --paper:#EEEBE4;--mute:#8E8A82;--dim:#66635D;
  --wa:#25D366;--wa-2:#1DA851;
  --ld:rgba(255,255,255,.075);--lg:rgba(232,169,60,.26);
  --bad:#E06B6B;
  --fh:'Montserrat','Helvetica Neue',Arial,sans-serif;
  --ez:cubic-bezier(.22,.7,.3,1);
  font-family:var(--fh);background:var(--void);color:var(--paper);
}
.ib *{font-family:inherit;box-sizing:border-box;}
.ib-wrap{max-width:1300px;margin:0 auto;padding:0 clamp(18px,3.4vw,48px);
  position:relative;z-index:2;}
.ib em{font-style:normal;color:var(--gold);}
.ib a{text-decoration:none;color:inherit;}
.ib :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:8px;}

[data-rv]{opacity:0;transform:translateY(22px);
  transition:opacity .75s var(--ez),transform .75s var(--ez);}
[data-rv].in{opacity:1;transform:none;}

/* ── shared bits ── */
.ib-kick{display:inline-flex;align-items:center;gap:11px;margin-bottom:16px;
  font-size:10.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;
  color:var(--gold);}
.ib-kick i{width:26px;height:1.5px;background:var(--gold);flex-shrink:0;}

.ib-sep{display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;
  font-size:10px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;
  color:var(--gold);}
.ib-sep i{width:26px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.ib-sep i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.ib-sep.left i:first-child{background:linear-gradient(90deg,var(--gold),transparent);}

.ib-head h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.25rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;text-wrap:balance;}
.ib-head p{margin:0;font-size:14px;line-height:1.78;color:var(--mute);max-width:60ch;}
.ib-head.center{text-align:center;margin:0 auto clamp(30px,3.6vw,46px);max-width:680px;}
.ib-head.center p{margin-inline:auto;}

.ib-btn{position:relative;overflow:hidden;isolation:isolate;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:14px 28px;border-radius:9px;border:1.5px solid transparent;cursor:pointer;
  font-family:var(--fh);font-size:12.5px;font-weight:700;letter-spacing:.03em;
  white-space:nowrap;
  transition:transform .3s,box-shadow .3s,background .3s,color .3s,border-color .3s,filter .3s,opacity .2s;}
.ib-btn.full{width:100%;}
.ib-btn svg{transition:transform .3s;flex-shrink:0;}
.ib-btn:hover svg{transform:translateX(3px);}
.ib-btn.gold{background:linear-gradient(135deg,#FFD98A,#E8A93C 52%,#C08420);color:#1A1203;
  box-shadow:0 10px 26px -10px rgba(232,169,60,.8),inset 0 1px 0 rgba(255,255,255,.45);}
.ib-btn.gold::before{content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.7) 50%,transparent 62%);
  transform:translateX(-130%);transition:transform .85s var(--ez);}
.ib-btn.gold:hover:not(:disabled){transform:translateY(-2px);
  box-shadow:0 16px 34px -12px rgba(232,169,60,.95);}
.ib-btn.gold:hover:not(:disabled)::before{transform:translateX(130%);}
.ib-btn:disabled{opacity:.6;cursor:default;}
.ib-btn.line{background:rgba(10,9,12,.5);border-color:rgba(232,169,60,.5);color:var(--gold-lit);
  backdrop-filter:blur(8px);}
.ib-btn.line:hover{background:rgba(232,169,60,.12);border-color:var(--gold);}
.ib-btn.line:hover svg{transform:translateY(3px);}
.ib-btn.wa{background:linear-gradient(135deg,var(--wa),var(--wa-2));color:#FFF;
  box-shadow:0 10px 24px -12px rgba(37,211,102,.85);}
.ib-btn.wa:hover{transform:translateY(-2px);filter:brightness(1.07);}

/* ══════════ HERO ══════════ */
.ib-hero{position:relative;overflow:hidden;
  background-color:#0A0A0D;background-size:cover;background-position:center right;}
.ib-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:
    linear-gradient(96deg,rgba(8,8,11,.97) 0%,rgba(8,8,11,.88) 34%,rgba(8,8,11,.45) 60%,rgba(8,8,11,.24) 100%),
    linear-gradient(180deg,rgba(8,8,11,.5),transparent 26%,rgba(8,8,11,.82));}
.ib-hero-in{display:grid;grid-template-columns:minmax(0,1fr) auto;
  gap:clamp(24px,3vw,44px);align-items:end;
  padding-block:clamp(48px,6.5vw,96px) clamp(30px,4vw,54px);}
.ib-hero-txt{max-width:600px;}

.ib-hero h1{margin:0 0 16px;font-size:clamp(2rem,4.8vw,3.5rem);font-weight:800;
  line-height:1.06;letter-spacing:-.035em;color:#FFF;
  text-shadow:0 2px 30px rgba(0,0,0,.9);}
.ib-hero-txt>p{margin:0 0 clamp(24px,3vw,32px);max-width:52ch;
  font-size:clamp(13.5px,1.05vw,15px);line-height:1.78;color:#B4B0A8;
  text-shadow:0 1px 18px rgba(0,0,0,.9);}

.ib-quick{display:flex;gap:clamp(16px,2.4vw,32px);flex-wrap:wrap;
  margin-bottom:clamp(24px,3vw,34px);}
.ib-q{display:flex;align-items:flex-start;gap:11px;max-width:230px;}
.ib-q-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.24);color:var(--gold);}
.ib-q-t{display:flex;flex-direction:column;gap:3px;min-width:0;}
.ib-q-t b{font-size:12.5px;font-weight:700;color:#FFF;letter-spacing:-.01em;}
.ib-q-t small{font-size:11px;line-height:1.55;color:#94908A;}

.ib-acts{display:flex;gap:11px;flex-wrap:wrap;}

/* ── stat strip ── */
.ib-stats{position:relative;z-index:2;
  background:rgba(10,9,13,.82);border-top:1px solid var(--ld);
  backdrop-filter:blur(10px);}
.ib-stats-in{display:grid;grid-template-columns:repeat(4,1fr);}
.ib-stat{display:flex;flex-direction:column;gap:5px;
  padding:clamp(16px,1.8vw,22px) clamp(10px,1.4vw,20px);
  border-right:1px solid var(--ld);}
.ib-stat:last-child{border-right:none;}
.ib-stat b{font-size:clamp(18px,1.9vw,24px);font-weight:800;letter-spacing:-.025em;
  color:var(--gold);font-variant-numeric:tabular-nums;}
.ib-stat span{font-size:10.5px;font-weight:500;color:var(--dim);}

/* ══════════ WHY + FORM ══════════ */
.ib-why{position:relative;overflow:hidden;
  padding:clamp(44px,5.5vw,80px) 0 clamp(50px,6vw,88px);
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.ib-glow{position:absolute;left:-8%;top:6%;width:520px;height:520px;
  border-radius:50%;pointer-events:none;z-index:0;
  background:radial-gradient(circle,rgba(232,169,60,.11),transparent 66%);filter:blur(75px);}
.ib-glow.r{left:auto;right:-8%;top:10%;}
.ib-why-grid{display:grid;grid-template-columns:minmax(0,1fr) 372px;
  gap:clamp(20px,2.6vw,36px);align-items:start;}
.ib-why-main{min-width:0;}

.ib-cards{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.4vw,16px);margin-top:clamp(24px,2.8vw,34px);}
.ib-card{padding:clamp(20px,2.2vw,26px);border-radius:14px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:transform .36s var(--ez),border-color .36s,box-shadow .36s;}
.ib-card:hover{transform:translateY(-5px);border-color:rgba(232,169,60,.42);
  box-shadow:0 22px 46px -24px rgba(232,169,60,.45);}
.ib-card-i{display:grid;place-items:center;width:46px;height:46px;margin-bottom:16px;
  border-radius:13px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .34s,color .34s,transform .34s;}
.ib-card:hover .ib-card-i{background:var(--gold);color:#1A1203;transform:rotate(-6deg) scale(1.05);}
.ib-card h3{margin:0 0 9px;font-size:14.5px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ib-card p{margin:0;font-size:12.5px;line-height:1.72;color:var(--mute);}

/* ── form ── */
.ib-form-wrap{position:sticky;top:20px;}
.ib-form{padding:clamp(22px,2.4vw,30px);border-radius:18px;
  background:linear-gradient(158deg,#17161E,#0E0D13);
  border:1px solid var(--lg);
  box-shadow:0 36px 80px -44px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.05);}
.ib-form-head{margin-bottom:22px;}
.ib-form-head h3{margin:0 0 7px;font-size:17px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ib-form-head p{margin:0;font-size:12px;line-height:1.65;color:var(--mute);}

.ib-f{display:block;margin-bottom:17px;}
.ib-f>span:first-child{display:block;margin-bottom:8px;
  font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:rgba(238,235,228,.6);}
.ib-f>span:first-child i{font-style:normal;color:var(--gold);opacity:.85;}
.ib-f-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}

.ib-in{position:relative;display:flex;align-items:center;gap:10px;
  min-height:47px;padding:0 14px;border-radius:10px;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);
  transition:border-color .24s,box-shadow .24s,background .24s;}
.ib-in:hover{border-color:rgba(232,169,60,.32);}
.ib-in:focus-within{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.ib-in.bad{border-color:rgba(224,107,107,.55);}
.ib-in.bad:focus-within{border-color:var(--bad);box-shadow:0 0 0 3px rgba(224,107,107,.12);}
.ib-in>svg{flex-shrink:0;color:var(--gold-dim);transition:color .24s;}
.ib-in:focus-within>svg{color:var(--gold);}
.ib-in.bad>svg{color:var(--bad);}
.ib-in input,.ib-in select{flex:1;min-width:0;width:100%;padding:0;border:0;outline:none;
  background:none;color:var(--paper);font-family:var(--fh);font-size:13.5px;}
.ib-in input::placeholder{color:#4E4B47;}
.ib-in input:focus-visible,
.ib-in select:focus-visible{outline:none;box-shadow:none;}

.ib-in.sel{padding-right:34px;}
.ib-in.sel select{
  appearance:none;-webkit-appearance:none;-moz-appearance:none;
  cursor:pointer;padding-right:4px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ib-in.sel select option{background:#13121A;color:var(--paper);}
.ib-in.sel>svg:last-child{
  position:absolute;right:12px;top:50%;transform:translateY(-50%);
  pointer-events:none;color:var(--gold);flex-shrink:0;}

.ib-f textarea{width:100%;padding:13px 14px;border-radius:10px;resize:none;
  background:rgba(0,0,0,.45);border:1px solid var(--ld);outline:none;
  color:var(--paper);font-family:var(--fh);font-size:13.5px;line-height:1.65;
  transition:border-color .24s,box-shadow .24s;}
.ib-f textarea::placeholder{color:#4E4B47;}
.ib-f textarea:hover{border-color:rgba(232,169,60,.32);}
.ib-f textarea:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(232,169,60,.1);}
.ib-f textarea:focus-visible{outline:none;}
.ib-f em{display:flex;align-items:center;gap:6px;margin-top:7px;
  font-size:11px;font-style:normal;color:var(--bad);}
.ib-f em svg{flex-shrink:0;}
.ib-err-block{display:flex;align-items:center;gap:8px;margin:0 0 14px;
  padding:10px 12px;border-radius:9px;
  background:rgba(224,107,107,.08);border:1px solid rgba(224,107,107,.28);
  font-size:12px;line-height:1.5;color:var(--bad);}
.ib-err-block svg{flex-shrink:0;}

.ib-safe{display:flex;align-items:flex-start;justify-content:center;gap:7px;
  margin:14px 0 0;font-size:10.5px;line-height:1.55;color:var(--dim);text-align:center;}
.ib-safe svg{color:var(--gold-dim);flex-shrink:0;margin-top:2px;}

.ib-form.done{text-align:center;padding:clamp(30px,3.4vw,42px) clamp(22px,2.4vw,30px);}
.ib-done-i{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 18px;
  border-radius:50%;color:#4CC98A;
  background:rgba(76,201,138,.1);border:1.5px solid rgba(76,201,138,.35);
  animation:ibPop .5s var(--ez);}
@keyframes ibPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
.ib-form.done h3{margin:0 0 10px;font-size:17px;font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ib-form.done p{margin:0 0 22px;font-size:12.5px;line-height:1.75;color:var(--mute);}

/* ══════════ HOW EARNING WORKS ══════════ */
.ib-earn{position:relative;padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.ib-earn-grid{display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(12px,1.4vw,18px);}
.ib-earn-c{padding:clamp(20px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);
  transition:border-color .34s,background .34s;}
.ib-earn-c:hover{border-color:rgba(232,169,60,.4);background:rgba(232,169,60,.05);}
.ib-earn-i{display:grid;place-items:center;width:42px;height:42px;margin-bottom:14px;
  border-radius:12px;background:rgba(232,169,60,.12);color:var(--gold);}
.ib-earn-c b{display:block;margin-bottom:8px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ib-earn-c p{margin:0;font-size:12.5px;line-height:1.72;color:var(--mute);}

.ib-note{display:flex;gap:13px;align-items:flex-start;
  max-width:820px;margin:clamp(20px,2.4vw,30px) auto 0;
  padding:clamp(16px,1.8vw,20px);border-radius:13px;
  background:rgba(232,169,60,.05);border:1px solid var(--lg);}
.ib-note-i{display:grid;place-items:center;width:32px;height:32px;flex-shrink:0;
  border-radius:9px;background:rgba(232,169,60,.14);color:var(--gold);}
.ib-note p{margin:0;font-size:11.5px;line-height:1.8;color:var(--dim);}

/* ══════════ WHO CAN PARTNER ══════════ */
.ib-who{position:relative;overflow:hidden;padding:clamp(48px,6vw,88px) 0;
  background:linear-gradient(180deg,#08080B,#0B0A0E);}
.ib-who-grid{display:grid;grid-template-columns:repeat(4,1fr);
  gap:clamp(11px,1.3vw,16px);}
.ib-who-c{display:flex;align-items:center;gap:13px;
  padding:clamp(15px,1.7vw,19px);border-radius:13px;
  background:linear-gradient(158deg,rgba(21,20,26,.9),rgba(12,11,15,.94));
  border:1px solid var(--ld);
  transition:border-color .32s,background .32s,transform .32s var(--ez);}
.ib-who-c:hover{border-color:rgba(232,169,60,.45);background:rgba(232,169,60,.05);
  transform:translateY(-4px);}
.ib-who-i{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;
  border-radius:11px;background:rgba(232,169,60,.12);
  border:1px solid rgba(232,169,60,.2);color:var(--gold);
  transition:background .32s,color .32s;}
.ib-who-c:hover .ib-who-i{background:var(--gold);color:#1A1203;}
.ib-who-c b{font-size:12.5px;font-weight:700;line-height:1.4;
  letter-spacing:-.01em;color:#FFF;}
.ib-who-note{max-width:640px;margin:clamp(22px,2.6vw,32px) auto 0;text-align:center;
  font-size:11.5px;line-height:1.75;color:var(--dim);}

/* ══════════ PROCESS ══════════ */
.ib-proc{position:relative;padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.ib-steps{position:relative;display:grid;grid-template-columns:repeat(5,1fr);
  gap:clamp(10px,1.2vw,18px);}
.ib-steps-rail{position:absolute;top:31px;left:10%;right:10%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(232,169,60,.4) 12%,rgba(232,169,60,.4) 88%,transparent);}
.ib-step{position:relative;z-index:2;text-align:center;padding:0 6px;}
.ib-step-i{position:relative;display:grid;place-items:center;
  width:62px;height:62px;margin:0 auto 16px;border-radius:50%;
  background:radial-gradient(circle at 50% 28%,#191510,#0A090B);
  border:1.5px solid rgba(232,169,60,.6);color:var(--gold);
  box-shadow:0 0 0 6px rgba(14,14,20,.94),0 0 26px -6px rgba(232,169,60,.6);
  transition:transform .34s var(--ez),border-color .34s;}
.ib-step:hover .ib-step-i{transform:translateY(-4px);border-color:var(--gold);}
.ib-step-i b{position:absolute;right:-4px;bottom:-4px;
  display:grid;place-items:center;width:24px;height:24px;border-radius:50%;
  background:var(--gold);color:#1A1203;font-size:11px;font-weight:800;
  box-shadow:0 4px 12px -3px rgba(232,169,60,.9);}
.ib-step h3{margin:0 0 8px;font-size:14px;font-weight:700;
  letter-spacing:-.015em;color:#FFF;}
.ib-step p{margin:0;font-size:11.5px;line-height:1.68;color:var(--mute);}

/* ══════════ FOUNDER QUOTE ══════════ */
.ib-quote-sec{position:relative;padding:clamp(40px,5vw,72px) 0;
  background:linear-gradient(180deg,#0B0A0E,#08080B);}
.ib-quote{position:relative;max-width:780px;margin:0 auto;
  padding:clamp(28px,3.2vw,40px);border-radius:18px;text-align:center;
  background:linear-gradient(120deg,rgba(36,29,15,.6),rgba(13,12,16,.88));
  border:1px solid var(--lg);}
.ib-quote-i{position:absolute;top:-17px;left:50%;transform:translateX(-50%);
  display:grid;place-items:center;width:36px;height:36px;border-radius:50%;
  background:#0A090D;border:1px solid rgba(232,169,60,.42);color:var(--gold);}
.ib-quote blockquote{margin:0 0 18px;font-size:clamp(14px,1.35vw,17px);
  font-style:italic;line-height:1.78;color:#DCD7CE;text-wrap:balance;}
.ib-quote figcaption{display:flex;flex-direction:column;gap:4px;}
.ib-quote figcaption b{font-size:13px;font-weight:800;letter-spacing:-.01em;color:#FFF;}
.ib-quote figcaption span{font-size:10px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold-dim);}

/* ══════════ FAQ ══════════ */
.ib-faq{padding:clamp(48px,6vw,88px) 0;
  background:var(--void-2);border-block:1px solid var(--ld);}
.ib-faq-grid{display:grid;grid-template-columns:.9fr 1.1fr;
  gap:clamp(28px,4vw,64px);align-items:start;}
.ib-faq-grid h2{margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;
  line-height:1.16;letter-spacing:-.03em;color:#FFF;}
.ib-faq-lead{margin:0 0 24px;font-size:13.5px;line-height:1.76;color:var(--mute);
  max-width:38ch;}

.ib-faqs{border-top:1px solid var(--ld);}
.ib-faq-i{border-bottom:1px solid var(--ld);}
.ib-faq-q{display:flex;align-items:center;justify-content:space-between;gap:16px;
  width:100%;padding:17px 2px;background:none;border:0;cursor:pointer;text-align:left;
  font-family:var(--fh);font-size:13.5px;font-weight:700;letter-spacing:-.01em;
  color:var(--paper);transition:color .28s;}
.ib-faq-q:hover,.ib-faq-i.on .ib-faq-q{color:var(--gold);}
.ib-faq-q svg{flex-shrink:0;color:var(--gold-dim);transition:transform .38s var(--ez);}
.ib-faq-i.on .ib-faq-q svg{transform:rotate(180deg);}
.ib-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ez);}
.ib-faq-i.on .ib-faq-a{grid-template-rows:1fr;}
.ib-faq-a>div{overflow:hidden;}
.ib-faq-a p{margin:0;padding:0 30px 18px 2px;
  font-size:13px;line-height:1.8;color:var(--mute);}

/* ══════════ CLOSING CTA ══════════ */
.ib-cta{position:relative;overflow:hidden;
  padding:clamp(44px,5vw,72px) 0 clamp(50px,6vw,88px);
  background:radial-gradient(820px 380px at 50% 0%,rgba(232,169,60,.14),transparent 66%),var(--void);}
.ib-cta-in{display:flex;align-items:center;gap:clamp(16px,2.2vw,28px);
  flex-wrap:wrap;padding:clamp(22px,2.6vw,32px);border-radius:18px;
  background:linear-gradient(120deg,rgba(36,29,15,.72),rgba(13,12,16,.9));
  border:1px solid var(--lg);}
.ib-cta-i{display:grid;place-items:center;width:56px;height:56px;flex-shrink:0;
  border-radius:15px;background:rgba(232,169,60,.14);
  border:1px solid rgba(232,169,60,.26);color:var(--gold);}
.ib-cta-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;}
.ib-cta-t b{font-size:clamp(15px,1.5vw,19px);font-weight:800;
  letter-spacing:-.025em;color:#FFF;}
.ib-cta-t small{font-size:12.5px;line-height:1.68;color:var(--mute);}

.ib-risk{display:flex;gap:14px;margin-top:clamp(22px,2.6vw,32px);
  padding:clamp(18px,2.2vw,26px);border-radius:14px;
  background:rgba(255,255,255,.025);border:1px solid var(--ld);}
.ib-risk-i{display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;
  border-radius:11px;background:var(--gold);color:#1A1203;}
.ib-risk strong{display:block;margin-bottom:8px;font-size:11px;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-lit);}
.ib-risk p{margin:0;font-size:11.5px;line-height:1.9;color:var(--dim);}

/* ══════════ RESPONSIVE ══════════ */
@media (max-width:1180px){
  .ib-why-grid{grid-template-columns:1fr;}
  .ib-form-wrap{position:static;max-width:520px;}
  .ib-cards{grid-template-columns:repeat(2,1fr);}
  .ib-hero-in{grid-template-columns:1fr;align-items:start;}
  .ib-who-grid{grid-template-columns:repeat(3,1fr);}
}
@media (max-width:980px){
  .ib-steps{grid-template-columns:repeat(3,1fr);gap:26px 12px;}
  .ib-steps-rail{display:none;}
  .ib-earn-grid{grid-template-columns:1fr;}
  .ib-who-grid{grid-template-columns:repeat(2,1fr);}
  .ib-faq-grid{grid-template-columns:1fr;gap:30px;}
  .ib-stats-in{grid-template-columns:repeat(2,1fr);}
  .ib-stat:nth-child(2n){border-right:none;}
  .ib-stat:nth-child(-n+2){border-bottom:1px solid var(--ld);}
}
@media (max-width:680px){
  .ib-hero{background-position:center;}
  .ib-cards,.ib-who-grid{grid-template-columns:1fr;}
  .ib-steps{grid-template-columns:1fr;gap:20px;}
  .ib-step{display:flex;align-items:flex-start;gap:16px;text-align:left;}
  .ib-step-i{margin:0;flex-shrink:0;width:52px;height:52px;}
  .ib-quick{flex-direction:column;gap:14px;}
  .ib-q{max-width:none;}
  .ib-acts{flex-direction:column;}
  .ib-acts .ib-btn{width:100%;}
  .ib-f-row{grid-template-columns:1fr;gap:0;}
  .ib-note{flex-direction:column;}
  .ib-quote{text-align:left;padding:26px 20px;}
  .ib-quote-i{left:24px;transform:none;}
  .ib-cta-in{flex-direction:column;align-items:flex-start;}
  .ib-cta-in .ib-btn{width:100%;}
  .ib-risk{flex-direction:column;}
}
@media (prefers-reduced-motion:reduce){
  [data-rv]{opacity:1;transform:none;}
  .ib *{transition-duration:.01ms !important;animation:none !important;}
}
`;function Va({children:e}){let{user:t,loading:n}=nr();return n?(0,O.jsx)(`div`,{style:{padding:32,color:`#8A8880`,background:`#000`,minHeight:`100vh`},children:`Loading…`}):t?e:(0,O.jsx)(Zt,{to:`/admin/login`,replace:!0})}function Ha({title:e}){return(0,O.jsxs)(`div`,{style:{maxWidth:1160,margin:`0 auto`,padding:`120px clamp(20px,4vw,48px)`},children:[(0,O.jsx)(`p`,{style:{fontFamily:`'IBM Plex Mono',monospace`,fontSize:10,letterSpacing:`.22em`,textTransform:`uppercase`,color:`#D4A843`,margin:`0 0 14px`},children:`Coming soon`}),(0,O.jsx)(`h1`,{style:{fontFamily:`'DM Sans',sans-serif`,fontSize:`clamp(2rem,4vw,3rem)`,fontWeight:500,letterSpacing:`-.02em`,margin:0,color:`#F2F0EA`},children:e})]})}function Ua(){return(0,O.jsx)(tr,{children:(0,O.jsxs)(Bn,{children:[(0,O.jsx)(Nr,{}),(0,O.jsxs)(tn,{children:[(0,O.jsx)($t,{path:`/admin/login`,element:(0,O.jsx)(ir,{})}),(0,O.jsxs)($t,{path:`/admin`,element:(0,O.jsx)(Va,{children:(0,O.jsx)(rr,{})}),children:[(0,O.jsx)($t,{index:!0,element:(0,O.jsx)(Zt,{to:`news`,replace:!0})}),(0,O.jsx)($t,{path:`news`,element:(0,O.jsx)(sr,{})}),(0,O.jsx)($t,{path:`news/new`,element:(0,O.jsx)(or,{})}),(0,O.jsx)($t,{path:`news/:id`,element:(0,O.jsx)(or,{})}),(0,O.jsx)($t,{path:`promotions`,element:(0,O.jsx)(lr,{})}),(0,O.jsx)($t,{path:`promotions/new`,element:(0,O.jsx)(cr,{})}),(0,O.jsx)($t,{path:`promotions/:id`,element:(0,O.jsx)(cr,{})})]}),(0,O.jsxs)($t,{element:(0,O.jsx)(Mr,{}),children:[(0,O.jsx)($t,{path:`/`,element:(0,O.jsx)(ji,{})}),(0,O.jsx)($t,{path:`/free-learning`,element:(0,O.jsx)(li,{})}),(0,O.jsx)($t,{path:`/our-algo`,element:(0,O.jsx)(Ca,{})}),(0,O.jsx)($t,{path:`/sub-ib`,element:(0,O.jsx)(za,{})}),(0,O.jsx)($t,{path:`/news`,element:(0,O.jsx)(Ki,{})}),(0,O.jsx)($t,{path:`/news/:slug`,element:(0,O.jsx)(Xi,{})}),(0,O.jsx)($t,{path:`/contact`,element:(0,O.jsx)(Hr,{})}),(0,O.jsx)($t,{path:`/offers`,element:(0,O.jsx)(sa,{})}),(0,O.jsx)($t,{path:`*`,element:(0,O.jsx)(Ha,{title:`Page not found`})})]})]})]})})}(0,v.createRoot)(document.getElementById(`root`)).render((0,O.jsx)(_.StrictMode,{children:(0,O.jsx)(Ua,{})}));