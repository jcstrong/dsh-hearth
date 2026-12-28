window.__ModuleLoader__.load({id:"dsh-hearth",factory:function(require){var module={exports:{}};var exports=module.exports;
Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},s=(n,r,s)=>(s=n==null?{}:e(i(n)),o(r||!n||!n.__esModule||!a.call(n,`default`)?t(s,`default`,{value:n,enumerable:!0}):s,n));let c=require("react");c=s(c,1);let l=require("react/jsx-runtime");function u(e,t){return e===`light`||e===`dark`||e===`night`?e:t?`dark`:`light`}function d(e,t){return e.tokens[t]??e.tokens.dark??{}}function f(e,t,n,r=[]){let i=u(t.params.mode,n),a=d(t,i),o=Object.keys(a);for(let t of r)t in a||e.style.removeProperty(`--`+t);for(let t of o)e.style.setProperty(`--`+t,a[t]);return e.style.colorScheme=i===`light`?`light`:`dark`,e.dataset.mode=i,e.dataset.card=t.params.card,e.dataset.icons=t.params.icons,o}const p=`/_hearth`,m=`/_hearth/r`,h=encodeURIComponent,g=/^\/(?:w\/.*|apps\/.*|api\/apps\/[^/]+\/icon|api\/apps\/[^/]+\/integrations\/[^/]+\/proxy(?:\/.*)?)$/,_=/\/\.{1,2}(?:\/|$)|\/\/|\\/;function v(e){return typeof e==`string`&&g.test(e)&&!_.test(e)}function y(e){let t=RegExp(`^${m}/(?:w|apps)/([^/]+)/`).exec(e);if(!t)return null;try{return decodeURIComponent(t[1])}catch{return null}}function b(e,t){if(!e)return null;let n=e.trim();if(!n.startsWith(`/`)){let e=typeof window<`u`?window.location.origin:``;if(t&&n.startsWith(`${t}/`))n=n.slice(t.length);else if(e&&n.startsWith(`${e}/`))n=n.slice(e.length);else return null}if(n.startsWith(`//`))return null;let r;try{r=new URL(n,`http://hearth.runtime`)}catch{return null}let i=r.pathname.startsWith(`/_hearth/r/`)?r.pathname.slice(10):r.pathname;return v(i)?`${m}${i}${r.search}${r.hash}`:null}var x=class extends Error{code;status;constructor(e,t,n){super(e),this.name=`HearthApiError`,this.code=t,this.status=n}};async function S(e,t,n){let r=await fetch(`${p}${t}`,{method:e,cache:`no-store`,headers:n===void 0?void 0:{"Content-Type":`application/json`},body:n===void 0?void 0:JSON.stringify(n)}),i=await r.text(),a;if(i)try{a=JSON.parse(i)}catch{a=i}if(!r.ok)throw new x(typeof a==`object`&&a&&`message`in a?String(a.message):`HTTP ${r.status}`,typeof a==`object`&&a&&`code`in a?String(a.code):``,r.status);return a}const C={boot:()=>S(`GET`,`/api/boot`),updateSite:e=>S(`PUT`,`/api/settings`,e),updateTheme:e=>S(`PUT`,`/api/theme`,e),saveLayout:(e,t)=>S(`PUT`,`/api/layout`,{items:e,...t||{}}),getConnection:()=>S(`GET`,`/api/connection`),testConnection:e=>S(`POST`,`/api/connection/test`,{url:e}),connectRemote:e=>S(`PUT`,`/api/connection`,{url:e}),disconnectRemote:()=>S(`DELETE`,`/api/connection`),clearSyncReport:()=>S(`DELETE`,`/api/connection/sync-report`),setLayoutMode:e=>S(`PUT`,`/api/connection/layout-mode`,{layout_mode:e}),importFormalLayout:()=>S(`POST`,`/api/connection/import-layout`),embedCheck:(e,t)=>S(`GET`,`/api/apps/${h(e)}/widgets/${h(t)}/embed-check`),createApp:e=>S(`POST`,`/api/apps`,e),getApp:e=>S(`GET`,`/api/apps/${h(e)}`),addLinkApp:e=>S(`POST`,`/api/apps/link`,e),updateApp:(e,t)=>S(`PUT`,`/api/apps/${h(e)}`,t),deleteApp:e=>S(`DELETE`,`/api/apps/${h(e)}`),muteApp:(e,t)=>S(`POST`,`/api/apps/${h(e)}/mute`,{until:t}),rotateNotifyKey:e=>S(`POST`,`/api/apps/${h(e)}/notify-key`),testAppNotify:e=>S(`POST`,`/api/apps/${h(e)}/notify-test`),removeWidget:(e,t)=>S(`DELETE`,`/api/apps/${h(e)}/widgets/${h(t)}`),saveIntegration:(e,t)=>S(`POST`,`/api/apps/${h(e)}/integrations`,t),deleteIntegration:(e,t)=>S(`DELETE`,`/api/apps/${h(e)}/integrations/${h(t)}`),recentNotifications:(e=50)=>S(`GET`,`/api/notifications/recent?limit=${e}`),markSeen:e=>S(`POST`,`/api/notifications/seen`,{up_to_id:e}),setDnd:e=>S(`PUT`,`/api/notify/dnd`,e),listBarkDevices:()=>S(`GET`,`/api/notify/devices`),addBarkDevice:e=>S(`POST`,`/api/notify/devices`,e),removeBarkDevice:e=>S(`DELETE`,`/api/notify/devices/${h(e)}`),testBarkAll:()=>S(`POST`,`/api/notify/devices/test`),testBarkOne:e=>S(`POST`,`/api/notify/devices/${h(e)}/test`),watchSnapshot:()=>S(`GET`,`/api/watch/snapshot`),updateWatchRules:e=>S(`PUT`,`/api/watch/rules`,e),testWatchNotify:()=>S(`POST`,`/api/watch/test`),restoreBuiltinWatch:()=>S(`POST`,`/api/builtin/dsh-watch/restore`),runtimeRead:async(e,{method:t=`GET`,accept:n}={})=>{let r=await fetch(`${p}/api/runtime?p=${h(e)}${t===`HEAD`?`&m=HEAD`:``}`,{method:t,cache:`no-store`,headers:n?{accept:n}:void 0,signal:AbortSignal.timeout(25e3)}),i={};return r.headers.forEach((e,t)=>{i[t]=e}),{ok:r.ok,status:r.status,statusText:r.statusText,headers:i,body:t===`HEAD`?null:await r.arrayBuffer()}}};function w(e){return e===`phone`?`phone`:`desktop`}function T(e,t){switch(e){case`s`:return[2,2];case`m`:return[4,2];case`l`:return[4,4];case`xl`:return t?[4,4]:[6,4];default:return[1,1]}}const E={top:20,side:32,bottom:40},D={top:14,side:16},O=[6,4],k=[8,6,4];function ee(e,t){if(!e)return 0;let n=0;for(let r of e){if(r.x===void 0||r.y===void 0||r.x<0||r.y<0)continue;let[,e]=T(r.size,t);n=Math.max(n,r.y+e)}return n}function A(e,t,n,r=0){if(e===void 0)return 6;if(e>=4&&e<=8)return e;let i=t-E.top-E.bottom,a=r>6?k:O;for(let e of a)if(e*82+(e-1)*n<=i)return e;return 4}const j=(e,t,n)=>Math.min(n,Math.max(t,e));function te(e,t,n,r){let i=(e-(t-1)*n)/t;return i>=r?Math.min(i,112):Math.max(40,i)}function M(e,t){return w(e)===`phone`?t*.75:t}const N={top:0,bottom:0};function P({cls:e,id:t,vp:n,gap:r,bandRows:i,minBandRows:a=0,frame:o=N}){let s=w(e),c=M(e,r),l=Math.max(0,n.width),u=Math.max(0,n.height-o.top-o.bottom),d,f=0,p,m,h,g,_=0;switch(t){case`desktop-horizontal`:{d=12,f=A(i,u,c,a),m=E.top,h=E.bottom,g=E.side,p=j((u-m-h-(f-1)*c)/f,76,112);let e=u-m-h,t=f*p+(f-1)*c;_=Math.round(Math.max(0,e-t)*.4);break}case`desktop-vertical`:d=e===`tablet`?8:12,m=E.top,h=E.bottom,g=E.side,p=te(l-2*g,d,c,76);break;case`phone-horizontal`:{d=8,f=4,g=D.side,p=j(Math.min((u-D.top*2-3*c)/4,(l-2*g-7*c)/8),60,112);let e=4*p+3*c,t=Math.max(D.top,(u-e)/2);m=t,h=t;break}default:d=4,m=D.top,h=D.top,g=D.side,p=te(l-2*g,d,c,60)}let v=d*p+(d-1)*c,y=t===`desktop-horizontal`?g:Math.max(g,(l-v)/2);return{id:t,cls:e,device:s,flow:f>0?`horizontal`:`vertical`,cols:d,bandRows:f,cell:p,gap:c,bandWidth:v,padTop:m,padLeft:y,padRight:y,padBottom:h,boardLead:_}}function ne(e,t){let n=t.cell+t.gap;return{left:e.x*n,top:e.y*n,width:e.w*t.cell+(e.w-1)*t.gap,height:e.h*t.cell+(e.h-1)*t.gap}}function re(e){let t=0,n=0;for(let r of e)t=Math.max(t,r.x+r.w),n=Math.max(n,r.y+r.h);return{cols:t,rows:n}}const ie={cell:0,gap:0,cols:0,bandRows:0,originLeft:0,originTop:0,scroller:null};let ae=ie;const oe=/* @__PURE__ */ new Set;function se(e,t){return e.cell===t.cell&&e.gap===t.gap&&e.cols===t.cols&&e.bandRows===t.bandRows&&e.originLeft===t.originLeft&&e.originTop===t.originTop&&e.scroller===t.scroller}function ce(){return ae}function le(e){if(!se(ae,e)){ae=e;for(let e of[...oe])e()}}function ue(e){let[t,n]=(0,c.useState)(()=>de(e.current)??{width:document.documentElement.clientWidth,height:window.innerHeight}),r=(0,c.useRef)(t);return r.current=t,(0,c.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let i=()=>{let e=de(t);e&&(e.width!==r.current.width||e.height!==r.current.height)&&n(e)};if(i(),typeof ResizeObserver>`u`)return;let a=new ResizeObserver(i);return a.observe(t),()=>a.disconnect()},[e]),t}function de(e){if(!e)return null;let t=getComputedStyle(e),n=e=>e.endsWith(`px`)?parseFloat(e):0;return{width:e.clientWidth-n(t.paddingLeft)-n(t.paddingRight),height:e.clientHeight-n(t.paddingTop)-n(t.paddingBottom)}}function fe(e,t){let n=e.bandRows>0,r=n?Math.max(t.cols,e.cols):e.cols,i=n?e.bandRows:Math.max(t.rows,1);return{cols:r,rows:i,width:r*e.cell+(r-1)*e.gap,height:i*e.cell+(i-1)*e.gap}}function pe(e,t){return{width:e.padLeft+t.width+e.padRight,height:8+t.height+e.padBottom}}function F(e,t){return t*1048576+e}function I(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=0;i<r;i++)if(e.has(F(t+i,n+a)))return!1;return!0}function L(e,t,n){let r=t.cols<1?1:t.cols,i=t.band_rows,a=Array(e.length),o=Array(e.length).fill(!1),s=/* @__PURE__ */ new Set,c=(e,t,n,r,i,o)=>{for(let e=0;e<o;e++)for(let t=0;t<i;t++)s.add(F(n+t,r+e));a[e]={key:t,x:n,y:r,w:i,h:o}};for(let t=0;t<e.length;t++){let a=e[t];if(a.x===void 0||a.y===void 0||a.x<0||a.y<0)continue;let[l,u]=T(a.size,n);l>r&&(l=r),i>0&&u>i&&(u=i),(i===0&&a.x+l<=r||i>0&&a.y+u<=i)&&I(s,a.x,a.y,l,u)&&(c(t,a.key,a.x,a.y,l,u),o[t]=!0)}for(let t=0;t<e.length;t++){if(o[t])continue;let a=e[t],[l,u]=T(a.size,n);l>r&&(l=r),i>0&&u>i&&(u=i);let d=!1;if(i===0){for(let e=0;!d;e++)for(let n=0;n+l<=r;n++)if(I(s,n,e,l,u)){c(t,a.key,n,e,l,u),d=!0;break}}else for(let e=0;!d;e++){let n=e*r;for(let e=0;!d&&e+u<=i;e++)for(let i=n;i+l<=n+r;i++)if(I(s,i,e,l,u)){c(t,a.key,i,e,l,u),d=!0;break}for(let e=0;!d&&e+u<=i;e++)for(let i=n+r-l+1;i<n+r;i++)if(I(s,i,e,l,u)){c(t,a.key,i,e,l,u),d=!0;break}}}return a}const me=e=>`app:`+e;function he(){let e=/* @__PURE__ */ new Uint8Array(4);return crypto.getRandomValues(e),`spacer:`+Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}const R=(e,t)=>e.findIndex(e=>e.key===t),z=(e,t)=>e.filter(e=>e.key!==t);function ge(e,t,n){return(n<0||n>e.length)&&(n=e.length),[...e.slice(0,n),t,...e.slice(n)]}function _e(e,t,n){return e.map(e=>e.key===t?{...e,size:n}:e)}function ve(e,t){return z(e,t)}function B(e,t,n,r){return n!==`icon`&&n!==`s`||R(e,t)>=0?[...e]:ge(e,{key:t,kind:`spacer`,size:n},r)}function ye(e,t,n,r,i,a){let o=e.map(e=>({...e}));if(n<0||n>=o.length)return o;let s=L(o,t,a).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),c=t.cols<1?1:t.cols,l=s[n],u=Math.max(0,r),d=Math.max(0,i);if(t.band_rows>0){let e=Math.max(0,t.band_rows-l.h);d>e&&(d=e)}else{let e=Math.max(0,c-l.w);u>e&&(u=e)}l.x=u,l.y=d;let f=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,p=o.map((e,t)=>t).filter(e=>e!==n);t.band_rows>0?p.sort((e,t)=>s[e].x-s[t].x||s[e].y-s[t].y||e-t):p.sort((e,t)=>s[e].y-s[t].y||s[e].x-s[t].x||e-t);let m=[n];for(let e of p){let n=s[e];for(;;){let e=!1;for(let r of m){let i=s[r];if(f(n,i)){if(t.band_rows>0){let t=i.x+i.w;t>n.x&&(n.x=t,e=!0)}else{let t=i.y+i.h;t>n.y&&(n.y=t,e=!0)}}}if(!e)break}m.push(e)}return o.map((e,t)=>({...e,x:s[t].x,y:s[t].y}))}const be=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,xe=(e,t)=>e.y<t.y+t.h&&e.y+e.h>t.y,Se=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x;function V(e){return e.some(e=>e.x!==void 0&&e.y!==void 0)}function Ce(e,t){let n=[...t].sort((t,n)=>e[t].x-e[n].x||e[t].y-e[n].y||t-n),r=[];for(let t of n){let n=e[t],i=0;for(let e of r)xe(e,n)&&e.x+e.w>i&&(i=e.x+e.w);n.x=i,r.push(n)}}function we(e,t,n){let r=[...n].sort((t,n)=>e[t].x-e[n].x||e[t].y-e[n].y||t-n),i=[...t];for(let t of r){let n=e[t];for(;;){let t=!1;for(let r of i){let i=e[r];if(be(n,i)){let e=i.x+i.w;e>n.x&&(n.x=e,t=!0)}}if(!t)break}i.push(t)}}function Te(e,t,n){if(!V(e))return e.map(e=>({...e}));let r=L(e,t,n);return e.map((e,t)=>t).sort((e,t)=>r[e].y-r[t].y||r[e].x-r[t].x||e-t).map(t=>Le(e[t]))}function Ee(e,t,n,r,i){let a=R(e,t);if(a<0)return e.map(e=>({...e}));if(!V(e))return _e(e,t,n);if(r.band_rows===0)return _e(Te(e,r,i),t,n);let o=r.cols<1?1:r.cols,s=L(e,r,i).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),c=e.map((e,t)=>t===a?{...e,size:n}:{...e}),[l,u]=T(n,i);l>o&&(l=o),u>r.band_rows&&(u=r.band_rows);let d=s[a];d.w=l,d.h=u;let f=Math.max(0,r.band_rows-u);d.y>f&&(d.y=f);let p=c.map((e,t)=>t).filter(e=>e!==a);return we(s,[a],p),Ce(s,s.map((e,t)=>t)),c.map((e,t)=>({...e,x:s[t].x,y:s[t].y}))}function De(e,t){let n=[...t].sort((t,n)=>e[t].y-e[n].y||e[t].x-e[n].x||t-n),r=[];for(let t of n){let n=e[t],i=0;for(let e of r)Se(e,n)&&e.y+e.h>i&&(i=e.y+e.h);n.y=i,r.push(n)}}function Oe(e){let t=e.map((e,t)=>t),n=e.length*2+4;for(let r=0;r<n;r++){let n=e.map(e=>e.x),r=e.map(e=>e.y);Ce(e,t),De(e,t);let i=!1;for(let t=0;t<e.length;t++)if(e[t].x!==n[t]||e[t].y!==r[t]){i=!0;break}if(!i)break}}function ke(e,t){return t*1048576+e}function Ae(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=0;i<r;i++)if(e.has(ke(t+i,n+a)))return!1;return!0}function je(e,t,n){if(e.length===0)return 0;let r=0,i=0;for(let t of e)t.x+t.w>r&&(r=t.x+t.w),t.y+t.h>i&&(i=t.y+t.h);let a=n>0,o=a?r:i,s=a?r:t,c=a?n:i;if(s<=0||c<=0)return 0;let l=new Uint8Array(s*c),u=new Int32Array(c),d=new Int32Array(s);for(let t of e){let e=Math.max(0,t.x),n=Math.max(0,t.y),r=Math.min(s,t.x+t.w),i=Math.min(c,t.y+t.h);for(let t=n;t<i;t++){r>u[t]&&(u[t]=r);for(let n=e;n<r;n++)l[t*s+n]=1,i>d[n]&&(d[n]=i)}}let f=(e,t)=>e>=0&&t>=0&&e<s&&t<c&&l[t*s+e]===0,p=0,m=0;for(let e=0;e<c;e++)for(let t=0;t<s;t++){if(l[e*s+t]!==0||!(a?t<u[e]:e<d[t]||t<u[e]))continue;p++;let n=!1;for(let r=e-1;r<=e&&!n;r++)for(let e=t-1;e<=t&&!n;e++)f(e,r)&&f(e+1,r)&&f(e,r+1)&&f(e+1,r+1)&&(n=!0);n||m++}let h=0;if(a)for(let e=0;e<c;e++)h+=r-u[e];else for(let e=0;e<s;e++)h+=i-d[e];return o*1e3+p*80+m*120+h*10}function Me(e,t,n,r){let[i,a]=T(e.size,r);return i>t&&(i=t),n>0&&a>n&&(a=n),[i,a]}function Ne(e,t,n,r,i){let a=e.length,o=Array(a).fill(!1),s=[],c=a=>{let o=t[e[a]];if(o.kind===`spacer`)return!1;let[s,c]=Me(o,n,r,i);return s===1&&c===1},l=0;for(;l<a;){if(o[l]){l++;continue}if(!c(l)){o[l]=!0,s.push(e[l]),l++;continue}let n=[l],r=0;for(let e=l+1;e<a&&r<8&&n.length<4;e++)o[e]||(r++,c(e)&&n.push(e));if(n.length>=2){let t=n.length>=4?4:2;for(let r=0;r<t;r++){let t=n[r];o[t]=!0,s.push(e[t])}continue}let i=-1;for(let e=l+1;e<a;e++)if(!o[e]){i=e;break}i>=0&&t[e[i]].kind!==`spacer`&&!c(i)?(o[i]=!0,s.push(e[i])):(o[l]=!0,s.push(e[l]),l++)}return s}function Pe(e,t,n,r,i){let a=[];for(let o=0;o<e.length;o+=8){let s=e.slice(o,o+8);s.sort((e,a)=>{let[o,s]=Me(t[e],n,r,i),[c,l]=Me(t[a],n,r,i),u=c*l-o*s;return u===0?l-s:u}),a.push(...s)}return a}function Fe(e,t,n,r){let i=n.cols<1?1:n.cols,a=n.band_rows,o=a>0,s=e.map(e=>{let[n,o]=Me(t[e],i,a,r);return{origIdx:e,w:n,h:o}}),c=/* @__PURE__ */ new Set,l=[],u=(e,t,n,r)=>{if(o){if(t+r>a)return!1}else if(e+n>i)return!1;return Ae(c,e,t,n,r)};for(;s.length>0;){let e=Math.min(8,s.length),t=0,n=0,r=!1;if(o){for(let i=0;!r;i++)for(let o=0;o<a;o++)if(!c.has(ke(i,o))){for(let a=0;a<e;a++)if(u(i,o,s[a].w,s[a].h)){t=i,n=o,r=!0;break}if(r)break}}else for(let a=0;!r;a++)for(let o=0;o<i;o++)if(!c.has(ke(o,a))){for(let i=0;i<e;i++)if(u(o,a,s[i].w,s[i].h)){t=o,n=a,r=!0;break}if(r)break}let d=o?6:i-t,f=o?a-n:4,p=0;for(;p<d&&!c.has(ke(t+p,n));)p++;let m=0;for(;m<f&&!c.has(ke(t,n+m));)m++;let h=-1,g=-1/0;for(let r=0;r<e;r++){let{w:e,h:i}=s[r];if(!u(t,n,e,i))continue;let a=0;(o?i===m:e===p)&&(a+=40),e===p&&i===m&&(a+=30),e>1||i>1?t%2==0&&n%2==0&&(a+=20):(t%2==1||n%2==1||p===1||m===1)&&(a+=25),(o?(m-i)%2==0:(p-e)%2==0)&&(a+=15),a+=e*i*2,a-=r*3,a>g&&(g=a,h=r)}let _=s.splice(h,1)[0];for(let e=0;e<_.h;e++)for(let r=0;r<_.w;r++)c.add(ke(t+r,n+e));l.push({origIdx:_.origIdx,rect:{x:t,y:n,w:_.w,h:_.h}})}if(o){let e=l.map(e=>e.rect);Oe(e);let n=l.map((e,t)=>t).sort((t,n)=>e[t].y-e[n].y||e[t].x-e[n].x||l[t].origIdx-l[n].origIdx);return{items:n.map(n=>({...t[l[n].origIdx],x:e[n].x,y:e[n].y})),rects:n.map(t=>e[t])}}l.sort((e,t)=>e.rect.y-t.rect.y||e.rect.x-t.rect.x||e.origIdx-t.origIdx);let d=l.map(e=>Le(t[e.origIdx]));return{items:d,rects:L(d,n,r).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h}))}}function Ie(e,t,n,r=`gentle`){if(e.length===0)return null;let i=t.cols<1?1:t.cols,a=t.band_rows,o=L(e,t,n);if(r===`gentle`){if(a===0){if(!V(e))return null;let r=e.map((e,t)=>t).sort((e,t)=>o[e].y-o[t].y||o[e].x-o[t].x||e-t).map(t=>Le(e[t])),i=L(r,t,n),a=new Map(o.map(e=>[e.key,e]));return i.some(e=>{let t=a.get(e.key);return!t||t.x!==e.x||t.y!==e.y})?r:null}let r=o.map(e=>({x:e.x,y:e.y,w:e.w,h:e.h}));Oe(r);let i=!1;for(let e=0;e<r.length;e++)if(r[e].x!==o[e].x||r[e].y!==o[e].y){i=!0;break}return i?e.map((e,t)=>t).sort((e,t)=>r[e].y-r[t].y||r[e].x-r[t].x||e-t).map(t=>({...e[t],x:r[t].x,y:r[t].y})):null}let s=new Map(o.map(e=>[e.key,e])),c=je(o.map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),i,a),l=e.map((e,t)=>t).sort((e,t)=>{let n=o[e],r=o[t];return a>0?n.x-r.x||n.y-r.y||e-t:n.y-r.y||n.x-r.x||e-t}),u=[l,Ne(l,e,i,a,n),Pe(l,e,i,a,n)],d=null,f=c,p=1/0;for(let r of u){let o=Fe(r,e,t,n),l=je(o.rects,i,a);if(l>=c)continue;let u=0;for(let e=0;e<o.items.length;e++){let t=s.get(o.items[e].key);t&&(u+=Math.abs(o.rects[e].x-t.x)+Math.abs(o.rects[e].y-t.y))}(l<f||l===f&&u<p)&&(f=l,p=u,d=o.items)}return d}const Le=e=>{let{x:t,y:n,...r}=e;return r};function Re(){let e=/* @__PURE__ */ new Uint8Array(8);return crypto.getRandomValues(e),Array.from(e,e=>`abcdefghijklmnopqrstuvwxyz0123456789`[e%36]).join(``)}function ze(e,t){let n=new Set(t.map(e=>e.key)),r=me(e);if(!n.has(r))return r;for(;;){let e=`${r}#${Re()}`;if(!n.has(e))return e}}const Be={viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0},Ve=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Be,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20.5a2 2 0 0 0 4 0`})]}),He=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Be,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z`})]}),Ue=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Be,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`14`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M17.5 14.5l.75 1.95 1.95.75-1.95.75-.75 1.95-.75-1.95-1.95-.75 1.95-.75z`})]}),We=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Be,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`11`,cy:`11`,r:`6.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m16 16 4.5 4.5`})]}),Ge=(e,t,n)=>Math.min(n,Math.max(t,e));function Ke(e,t){if(e.ctrlKey||e.shiftKey||e.deltaY===0||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return null;let n=e.deltaMode===1?40:e.deltaMode===2?t:1;return e.deltaY*n}function qe(e,t,n,r=2){return n-t<=r?{left:!1,right:!1}:{left:e>r,right:e+t<n-r}}function Je(e,t,n,r=160,i=24){let a=n-t;if(t<=0||a<=1)return{visible:!1,width:r,left:0};let o=Ge(r*t/n,i,r),s=Ge(e/a,0,1);return{visible:!0,width:o,left:(r-o)*s}}function Ye(e,t,n,r=160,i=24){let a=n-t;if(a<=0)return 0;let o=Je(0,t,n,r,i),s=r-o.width;return s<=0?0:Ge((e-o.width/2)/s,0,1)*a}function Xe(e,t,n,r){let i=[];for(let a=0;a<e;a++)i.push(r+a*(t+n));return i}const Ze={s:{w:212,h:212},m:{w:436,h:212},l:{w:436,h:436},xl:{w:660,h:436}};function Qe(e,t){if(!Number.isFinite(t.width)||!Number.isFinite(t.height)||t.width<=0||t.height<=0)return null;let n=Ze[e];return Math.min(1,t.width/n.w,t.height/n.h)}function $e(e,t){let n=Qe(e,t);return n===null||n>=1?null:{width:`${t.width/n}px`,height:`${t.height/n}px`,right:`auto`,bottom:`auto`,transform:`scale(${n})`,transformOrigin:`0 0`}}const et={"zh-CN":{"app.bootError.title":`无法加载主屏`,"app.bootError.retry":`重试`,"app.toast.copy":`复制`,"app.toast.copied":`已复制`,"common.close":`关闭`,"common.cancel":`取消`,"common.save":`保存`,"common.saving":`保存中…`,"common.saved":`已保存`,"common.delete":`删除`,"common.remove":`移除`,"common.restore":`恢复`,"common.copy":`复制`,"common.copied":`已复制`,"common.retry":`重试`,"common.refresh":`刷新`,"common.edit":`编辑`,"common.done":`完成`,"common.loading":`加载中…`,"common.copyFailedRetry":`复制失败，点此重试复制`,"common.errorWithHint":`{message}（{hint}）`,"api.err.requestFailed":`请求失败（HTTP {status}）`,"api.err.checkLogs":`稍后重试，或查看 hearth serve 的日志`,"api.err.network":`网络错误`,"api.err.checkServe":`确认 hearth serve 正在运行，然后刷新页面`,"general.section.home":`主屏`,"general.section.homeMeta":`更改自动保存`,"general.displayName":`主屏名称`,"general.favicon":`Favicon`,"general.favicon.custom":`自定义图标`,"general.favicon.default":`Hearth 图标`,"general.favicon.desc":`浏览器标签页上显示的图标`,"general.favicon.collapse":`收起`,"general.favicon.change":`更换`,"general.favicon.saved":`已更换 Favicon`,"general.lang.label":`语言`,"general.lang.auto":`跟随浏览器`,"general.lang.autoHint":`当前使用 {name}；将同步到所有设备`,"general.lang.syncHint":`将同步到所有设备`,"general.section.appearance":`外观`,"general.section.openInEdit":`编辑主屏时也能打开`,"general.appearance.footnote":`配色、卡片形态、圆角与间距都在这里改。夜间是手动模式：选了才生效，不随系统切换。`,"general.section.snapshots":`布局快照`,"general.snapshots.desc":`主屏停止变动 10 分钟后自动留档，随时预览并一键还原`,"general.snapshots.view":`查看快照`,"general.section.agent":`连接 AI Agent`,"general.agent.desc":`复制指令发给 Agent，自动完成 SSH 免密连接与 MCP 挂载`,"general.agent.copy":`复制接入指令`,"general.agent.copied":`已复制接入指令`,"general.section.about":`关于`,"general.about.version":`版本`,"general.about.hostname":`主机名`,"toast.copyError":`复制错误信息`,"status.up":`运行中`,"status.down":`已停止`,"health.label":`健康状态：{status}`,"health.ok":`一切正常`,"health.warn":`有需要注意的项`,"health.bad":`有问题需要处理`,"conn.retrying":`连接中断，正在重试`,"home.board":`主屏`,"home.edit":`编辑主屏`,"home.settings":`设置`,"home.notify":`通知`,"home.notifyUnread":`通知，{count} 条未读`,"home.shortcuts":`快捷入口`,"home.search":`搜索`,"home.searchPlaceholder":`搜索主屏上的应用`,"home.searchResults":`结果`,"home.searchNoMatch":`主屏上没有这个应用`,"home.searchEmpty":`主屏上还没有应用`,"home.heightForced":`窗口高度不足 {height}px，已临时改用纵向排列`,"home.layoutError":`无法加载主屏布局`,"home.empty.title":`还没有应用`,"home.empty.desc":`复制提示词给你的 AI Agent 发布第一个应用，或先打开设置连接 Agent`,"home.empty.copyPublish":`复制给 Agent 发布首个应用`,"home.empty.openSettings":`打开设置连接 Agent`,"home.empty.promptCopied":`已复制给 Agent 的提示词`,"tile.spacer":`留白块`,"tile.spacerRemove":`移除留白块`,"tile.spacerAddAfter":`添加到这个留白块之后`,"tile.addApp":`添加应用`,"tile.removeApp":`移除 {name}`,"tile.brokenAria":`{name}（卡片没能画出来）`,"tile.brokenWhy":`这个应用的卡片没能画出来：{error}`,"tile.brokenFixHint":`{why}。点开这个应用的设置修正`,"tile.rollbackTitle":`撤销「{summary}」`,"tile.rollback":`回滚此变更`,"menu.size.icon":`图标`,"menu.appSettings":`应用设置…`,"menu.removeFromHome":`从主屏移除`,"menu.copyFailed":`复制失败，请手动复制`,"menu.removed":`已移除「{name}」`,"menu.undo":`撤销`,"menu.copyAddress":`点击复制地址`,"menu.addressCopied":`已复制地址`,"menu.previewBlockedEditing":`编辑中不能预览`,"menu.preview":`预览`,"menu.previewKey":`空格`,"menu.copyAppId":`复制 App ID`,"menu.copyAgentPrompt":`复制给 Agent 的提示词`,"menu.showAs":`显示为`,"menu.missingSize":`这个应用没有提供该尺寸，显示放大图标`,"preview.failed":`预览没能显示，已关闭`,"preview.mixedHttp":`预览地址是 HTTP 页面，在 HTTPS 打开的主屏上会被拦截；改显示应用卡片或组件`,"preview.aria":`预览 {name}`,"preview.hintTouch":`点空白处关闭`,"preview.hintDesktop":`Esc 关闭 · Enter 打开应用`,"open.noAddress":`这个应用没有可以打开的地址`,"source.manual":`手动添加`,"source.mcp":`Agent 添加`,"source.publish":`发布`,"source.builtin":`预装`,"source.port":`端口`,"crop.scale.tiny":`内容过小`,"crop.scale.small":`偏小`,"crop.scale.fine":`清晰可读`,"crop.scale.large":`放大过多会发虚`,"crop.ago.never":`还没加载过`,"crop.ago.justNow":`刚刚`,"crop.ago.minutes":`{count} 分钟前`,"crop.ago.hours":`{count} 小时前`,"crop.ago.days":`{count} 天前`,"crop.edge.n":`上边`,"crop.edge.s":`下边`,"crop.edge.w":`左边`,"crop.edge.e":`右边`,"eyedrop.howSystem":`点「吸管」用系统吸管取色`,"eyedrop.howShot":`点「吸管」从一张页面截图上取色`,"eyedrop.unreadable":`浏览器不允许直接读取这个页面上的颜色，自动取色用不了；{how}，或点色块指定。`,"eyedrop.phoneHint":`浏览器限制，手机端不支持吸管取色；建议在桌面端用 Chrome 浏览器设置`,"embed.check.ok":`已检查：这个页面允许被嵌入。`,"embed.check.frameAncestors":`这个页面的安全策略（frame-ancestors）不允许被嵌入，卡片会显示提示并保留「打开应用」。`,"embed.check.xfo":`这个页面设置了 X-Frame-Options，不允许被嵌入，卡片会显示提示并保留「打开应用」。`,"embed.check.unreachable":`Hearth 所在的机器没能看到这个页面（连不上、超时，或者它跳到了别的地址）；这只是提示，先照常显示。`,"embed.check.invalid":`嵌入地址不是有效的 http(s) 地址。`,"widget.stripFailed":`无法显示`,"widget.stripLastOk":`上次成功 {ago}`,"edit.conflict.title":`布局已被{actor}修改`,"edit.conflict.desc":`你编辑期间，这份布局有了更新的版本。以你的为准会覆盖那次修改（之后仍可在变更记录里还原）。`,"edit.conflict.discardMine":`放弃我的修改`,"edit.conflict.keepMine":`以我的为准`,"edit.discard.title":`放弃未提交的修改？`,"edit.discard.desc":`这次编辑的改动还没有提交，退出后不会保存。`,"edit.discard.confirm":`放弃修改`,"edit.discard.keep":`继续编辑`,"edit.toolbar.staleTitle":`{text}，点「完成」时可选择保留哪一份`,"edit.toolbar.addApp":`添加应用`,"edit.toolbar.addLink":`添加链接`,"edit.toolbar.addLinkTitle":`输入网址，自动识别名称、图标与地址类型并添加到主屏`,"edit.toolbar.compact":`补空`,"edit.toolbar.compactTitle":`消除空隙，按当前顺序紧密排布`,"edit.toolbar.appearance":`外观`,"edit.toolbar.snapshots":`布局快照`,"edit.toolbar.undo":`撤销`,"edit.toolbar.undoTitle":`撤销（{mod}Z）`,"edit.toolbar.redo":`重做`,"edit.toolbar.redoTitle":`重做（{shift}{mod}Z）`,"edit.qlink.hintLan":`将识别为局域网地址，自动获取名称与图标`,"edit.qlink.hintRemote":`将识别为远程地址，自动获取名称与图标`,"edit.qlink.hintDefault":`自动识别名称、图标及局域网/远程地址，添加后可在应用设置中修改`,"edit.qlink.errEmpty":`请输入网址`,"edit.qlink.errInvalid":`请输入有效的 http(s) 网址或局域网地址`,"edit.qlink.errExists":`该地址已存在对应的应用`,"edit.qlink.added":`已添加「{name}」`,"edit.qlink.title":`添加链接`,"edit.qlink.url":`网址`,"edit.qlink.placeholder":`例如 https://github.com 或 192.168.1.10:8080`,"edit.qlink.lan":`局域网`,"edit.qlink.remote":`远程`,"edit.qlink.adding":`识别中…`,"edit.qlink.add":`添加`,"edit.lib.adoptedCopied":`已采纳并复制组件需求`,"edit.lib.adoptedCopyFailed":`已采纳，但复制失败，点此重试复制`,"edit.lib.adopted":`已采纳「{name}」`,"edit.lib.deletedCand":`已删除「{name}」，可在「发现 · 未采纳」里恢复`,"edit.lib.adoptedInto":`已采纳「{name}」，移入「{dest}」`,"edit.lib.foundPorts":`发现 · 端口`,"edit.lib.foundDocker":`发现 · Docker`,"edit.lib.foundUnadopted":`发现 · 未采纳`,"edit.lib.foundSection":`发现 · {tag}`,"edit.lib.mine":`我的应用`,"edit.lib.official":`官方`,"edit.lib.officialApp":`官方应用`,"edit.lib.spacer":`留白`,"edit.lib.spacer1x1":`1×1 留白`,"edit.lib.spacer2x2":`2×2 留白`,"edit.lib.promptCopied":`已复制创建应用提示词`,"edit.lib.selectedSpacer":`所选留白块`,"edit.lib.anchorName":`「{name}」`,"edit.lib.addAfter":`添加到{anchor}之后`,"edit.lib.addEnd":`添加到末尾`,"edit.lib.scanDone":`扫描完成，发现 {count} 个新应用`,"edit.lib.scanning":`扫描中…`,"edit.lib.rescan":`重新扫描`,"edit.lib.noNewFound":`没有新发现。`,"edit.lib.manualAdd":`手动添加`,"edit.lib.agentCreate":`让 Agent 创建`,"edit.lib.agentCreateMeta":`API · CLI · 网页`,"edit.lib.deleteNote":`移除主屏上的所有位置与 Hearth 配置，不影响应用自己的程序和文件。之后可在「发现 · 未采纳」里恢复，组件与集成的密钥不会一起恢复。`,"edit.lib.deletedApp":`已删除「{name}」，可在「发现 · 未采纳」里恢复`,"edit.lib.copiedWhat":`已复制{what}`,"edit.lib.address":`地址`,"edit.lib.copyAddress":`复制地址`,"edit.lib.adopt":`采纳`,"edit.lib.addToHome":`添加到主屏`,"edit.lib.adoptAndCopy":`采纳并复制给 Agent`,"edit.session.otherActor":`其他人`,"edit.session.otherWindow":`另一个窗口`,"edit.session.undone":`已撤销`,"edit.session.redone":`已重做`,"edit.session.saveFailed":`保存失败：{error}`,"edit.session.loadFailed":`无法加载布局：{error}`,"edit.session.removedSpacer":`已移除留白块`,"edit.session.removedNamed":`已移除{name}`,"edit.session.addedNamed":`已添加{name}`,"edit.session.addedSpacer":`已添加留白块`,"edit.session.compactAlready":`布局已经很紧凑了`,"edit.session.compactTightDone":`已深度拼紧布局`,"edit.session.compactGentleDone":`已补空整理布局`,"edit.session.compactTightened":`已收紧空隙`,"edit.session.compactNoGap":`已无空隙可收`,"edit.session.compactTight":`深度拼紧`,"edit.keys.movedTo":`已移到第 {pos} 位，共 {total} 个`,"edit.keys.nudge.left":`已左移一格`,"edit.keys.nudge.right":`已右移一格`,"edit.keys.nudge.up":`已上移一行`,"edit.keys.nudge.down":`已下移一行`,"panel.appearance":`外观`,"panel.snapshots":`布局快照`,"appearance.mode":`模式`,"appearance.scheme":`配色`,"appearance.neutral":`中性色`,"appearance.neutralAuto":`随方案`,"appearance.card":`卡片`,"appearance.radius":`圆角`,"appearance.radiusPx":`圆角（像素）`,"appearance.gap":`间距`,"appearance.gapPx":`间距（像素）`,"appearance.icons":`图标`,"appearance.iconStyle":`图标风格`,"appearance.flow":`桌面流向`,"appearance.bandRows":`横向行数`,"banner.reverted":`已还原`,"banner.alreadyReverted":`这些修改已经全部还原`,"banner.revertedAll":`已全部还原`,"banner.confirmOneCount":`将同时撤销之后的 {count} 次变更`,"banner.confirmOne":`将同时撤销之后的变更`,"banner.confirmAll":`其间还有 {count} 次其他变更，将一并撤销`,"banner.agentChangedKind":`修改了{kind}：{summary}`,"banner.agentChangedCount":`做了 {count} 处修改`,"banner.confirm":`确认`,"banner.revert":`还原`,"banner.revertAll":`全部还原`,"banner.view":`查看`,"snapshots.empty":`主屏停止变动 10 分钟后会自动留下第一份布局快照，最多保留 10 份。`,"snapshots.hint":`主屏停止变动 10 分钟后自动留档，最多保留 10 份；点预览可查看各端布局与外观。`,"snapshots.lastTimeTitle":`这份状态最近一次是主屏的时间`,"snapshots.currentTag":`当前`,"snapshots.previewAria":`预览快照：{summary}`,"snapshots.preview":`预览`,"snapshots.alreadyCurrent":`主屏现在就是这份快照`,"snapshots.restore":`还原`,"snapshots.undoRestore":`已撤销这次还原`,"snapshots.thisSnapshot":`这份快照`,"snapshots.alreadyThis":`主屏已经是这份快照`,"snapshots.restoredTo":`已还原到 {when}`,"snapshots.previewTitle":`快照预览`,"snapshots.previewDialogAria":`快照预览 {heading}`,"snapshots.reading":`正在读取快照…`,"snapshots.layoutsTablist":`布局`,"snapshots.restoreNote":`还原会改回布局、主题、配色、应用的名字与图标和主屏名称；应用的打开地址与组件声明不受影响。现在的状态会先存为一份快照。`,"snapshots.restoreButton":`还原到这份快照`,"snapshots.layout.desktopHorizontal":`桌面横向`,"snapshots.layout.desktopVertical":`桌面纵向`,"snapshots.layout.phoneVertical":`手机`,"snapshots.layout.phoneHorizontal":`手机横屏`,"snapshots.layout.desktopShortH":`横向`,"snapshots.layout.desktopShortV":`纵向`,"snapshots.layoutDefault":`{name}（默认）`,"snapshots.layoutFollow":`{name}（跟随）`,"snapshots.originPreRestore":`还原前`,"snapshots.scheme.ink":`纸墨`,"snapshots.scheme.celadon":`青瓷`,"snapshots.scheme.ultramarine":`群青`,"snapshots.scheme.dusk":`暮紫`,"snapshots.mode.light":`浅色`,"snapshots.mode.dark":`深色`,"snapshots.mode.night":`夜间`,"snapshots.mode.system":`跟随系统`,"snapshots.card.raised":`浮起`,"snapshots.card.outline":`描边`,"snapshots.card.tonal":`色阶`,"snapshots.icons.color":`彩色`,"snapshots.icons.mono":`单色`,"snapshots.flow.horizontal":`横向`,"snapshots.flow.vertical":`纵向`,"snapshots.blocksCount":`{layout} {count} 块`,"snapshots.fact.theme":`主题`,"snapshots.fact.themeVal":`配色 {palette} · {mode}`,"snapshots.fact.style":`样式`,"snapshots.fact.styleVal":`卡片 {card} · 圆角 {radius} · 间距 {gap} · 图标 {icons} · 桌面流向 {flow}`,"snapshots.fact.content":`内容`,"snapshots.fact.contentVal":`{blocks} · {apps} 个应用`,"snapshots.fact.customPalettes":` · {count} 个自定义配色`,"snapshots.fact.hiddenCount":` · {count} 个已隐藏`,"snapshots.fact.name":`名称`,"snapshots.fact.nameVal":`{name} · Favicon {favicon}`,"snapshots.fact.nameUnset":`未设置`,"snapshots.fact.faviconDefault":`默认`,"snapshots.fact.faviconCustom":`已自定义`,"format.actorMe":`我`,"format.actorCli":`命令行`,"format.kind.layout":`主屏布局`,"format.kind.theme":`主题`,"format.kind.palette":`配色`,"format.kind.appearance":`应用外观`,"format.kind.app":`应用信息`,"format.kind.settings":`主屏设置`,"format.kind.default":`主屏`,"format.yesterday":`昨天 {time}`,"notify.title":`通知`,"notify.settings":`通知设置`,"notify.goSettings":`去设置`,"notify.empty":`还没有通知`,"notify.outletUnconfigured":`还没有配置通知出口，通知不会推送到手机`,"notify.outletLastFailure":`最近一次投递失败{where}：{error}`,"notify.delivery.failed":`投递失败`,"notify.delivery.pending":`重试中`,"notify.delivery.muted":`已静音`,"notify.delivery.dnd":`免打扰降级`,"notify.delivery.none":`未推送`,"push.browser.wechat":`微信`,"push.browser.huawei":`华为浏览器`,"push.browser.qq":`QQ 浏览器`,"push.browser.uc":`UC 浏览器`,"push.browser.generic":`浏览器`,"push.os.unknown":`未知系统`,"push.client.iphone":`iPhone · 添加到主屏幕`,"push.client.ipad":`iPad · 添加到主屏幕`,"push.footnote.thisDevice":`打开「此设备」后，浏览器会询问是否允许通知；允许后这台设备就能收到推送。`,"push.footnote.perDevice":`每台设备各自开启：在那台设备上打开「设置 › 通知」，打开 Web Push。`,"push.folded.iosLabel":`需添加到主屏幕`,"push.folded.iosWhy":`要先「添加到主屏幕」，才能开启`,"push.folded.deniedLabel":`需允许通知`,"push.folded.deniedWhy":`要先在浏览器设置里允许通知，才能开启`,"push.perm.iosHow":`系统设置 › 通知 › Hearth`,"push.perm.safariHow":`设置 › 网站 › 通知 › Hearth → 允许`,"push.perm.firefoxHow":`点地址栏左侧的锁图标 → 清除「屏蔽通知」→ 刷新页面`,"push.perm.chromeHow":`点地址栏左侧的锁图标 → 通知 → 允许`,"push.perm.defaultHow":`在这个浏览器的网站设置里，把 Hearth 的「通知」改为允许`,"push.status.failed":`最近投递失败`,"push.status.never":`还没推送过`,"push.status.delivered":`{ago}送达`,"push.err.unknown":`未知错误`,"push.err.direct":`直连推送服务失败（未走代理：{detail}）`,"push.err.envProxy":`经环境变量代理 {proxy} 连接失败（{detail}）`,"push.err.pushProxy":`经推送代理 {proxy} 连接失败（{detail}）`,"push.err.pushProxyNoAddr":`经推送代理连接失败（{detail}）`,"push.err.autoProxy":`经自动探测本地代理 {proxy} 连接失败（{detail}）`,"push.err.autoProxyNoAddr":`经自动探测本地代理连接失败（{detail}）`,"push.err.hintDefault":`。请检查推送代理及服务器网络是否可达`,"push.err.hintDirect":`。请检查服务器网络，或在启动 hearth serve 时配置 HTTPS_PROXY`,"push.err.hintEnv":`。请检查 HTTPS_PROXY 指向的代理是否可用`,"push.err.joiner":`；随后`,"push.err.vapidMismatch":`这个浏览器拿的是旧的推送密钥，请把「此设备接收推送」关掉再打开，让它用现在的密钥重新订阅`,"push.err.httpStatus":`推送服务返回 HTTP {status}`,"embed.notice.blockedTitle":`该页面不允许被嵌入`,"embed.notice.blockedDesc":`目标服务设置了 X-Frame-Options 或 CSP，卡片和预览都显示不了。可以打开应用，或者让 Agent 做一个原生组件。`,"embed.notice.unreachableTitle":`暂时无法显示`,"embed.notice.unreachableDesc":`连接超时，或者服务没有响应。`,"embed.notice.mixedTitle":`HTTP 页面被拦截`,"embed.notice.mixedDesc":`主屏通过 HTTPS 打开，要嵌入的页面却是 HTTP，浏览器不会加载它。给这个应用填一个 HTTPS 远程地址后，卡片会改用那个地址。`,"embed.notice.invalidTitle":`无法显示`,"embed.notice.invalidDesc":`嵌入地址不是有效的 http(s) 地址。`,"embed.notice.noAddressDesc":`{msg}。`,"embed.notice.openApp":`打开应用`,"embed.notice.fillHttps":`填 HTTPS 地址`,"embed.preview.iframeTitle":`交互预览：目标的整页`,"embed.preview.tag":`交互预览`,"embed.preview.agentActions":`预览页操作`,"embed.preview.moreActions":`更多预览操作`,"embed.preview.noCropAddress":`这个应用没有可以框选的页面地址；先在「预览」里填预览地址`,"embed.preview.cropForCard":`为主屏卡片框选区域`,"embed.preview.restoreSize":`还原`,"embed.preview.expandSize":`放大`,"widget.regionSaved":`已保存到 {size} 卡`,"picker.mode.light":`亮色`,"picker.mode.dark":`暗色`,"picker.edge.unset":`未取色`,"picker.edge.gradient":`渐变 · {count} 色`,"picker.scheme.unset":`未设置 · 卡片底色兜底`,"picker.scheme.auto":`已自动取色`,"picker.scheme.manual":`已手动吸取`,"picker.hint.unreadable":`浏览器不允许直接读取这个页面上的颜色，自动取色用不了；请点「吸管」直接取色，或点色块指定。`,"picker.hint.missingEdges":`这几条边没取到颜色（{edges}），可点色块或吸管指定。`,"picker.hint.autoSampled":`已自动取色（{mode}方案）：三边一致将统一四边，点色块或吸管可单独微调。`,"picker.hint.filledAll":`已快速填充 {hex} 到{mode}方案四边。`,"picker.hint.pickedEdge":`已吸取 {hex}（{mode}方案 · {edge}）。`,"picker.hint.eyedropAll":`已吸取 {hex} 并快速填充到{mode}方案四边。`,"picker.hint.setEdge":`已指定 {hex}（{mode}方案 · {edge}）。`,"picker.coordsFree":` · 自由`,"picker.engine.moveAll":`已移至新区域；保存默认同步覆盖全部浏览器，避免其他浏览器停在旧位置。`,"picker.engine.fromOther":`原选区来自 {from}；微调默认仅适配 {current}，不影响原浏览器。`,"picker.engine.adaptedOthers":`已分别适配 {others}；微调仅更新 {current}，重框可同步覆盖。`,"picker.engine.unknownOrigin":`原选区未记录来源浏览器；微调默认仅适配 {current}，保留原有位置。`,"picker.bands.tb":`上下各 {px}px`,"picker.bands.lr":`左右各 {px}px`,"picker.fit.tiny":`文字会明显偏小。建议让 Agent 为这个尺寸制作组件。`,"picker.fit.large":`放大得比较多，页面会发虚；把选框拉大一些会更清楚。`,"picker.fit.freeBands":`选区等比完整居中显示；留白用「{fill}」填充。`,"picker.fit.freeExact":`选区比例与卡片一致：等比完整填满，没有留白。`,"picker.fit.locked":`选框与卡片同比例：框里的内容原样填满卡片。`,"picker.fill.edge":`边缘取色延展`,"picker.fill.card":`卡片底色`,"picker.blocked.mixed":`这个页面是 HTTP 的，在 HTTPS 的主屏里打不开（混合内容）。给这个应用设置远程地址后再试。`,"picker.blocked.noUrl":`这个应用没有可以框选的页面地址。先在「预览」里填一个预览地址。`,"picker.title":`框选 · {name} · {size}`,"picker.sizeGroup":`尺寸`,"picker.sizeTaken":`{size} 已由别的组件占用；先移除它`,"picker.ratioGroup":`选框比例`,"picker.ratioLock":`锁定比例`,"picker.ratioFree":`自由尺寸`,"picker.fitWidthFree":`选区贴满页面宽度`,"picker.fitWidthLock":`贴合页面宽度`,"picker.saveToCard":`保存到卡片`,"picker.offscreenAbove":`上方`,"picker.offscreenBelow":`下方`,"picker.bringToView":`选框在{dir} · 移到当前视野`,"picker.iframeTitle":`目标页面`,"picker.pageHeightInfo":`页面高度 {height}px`,"picker.expandMore":`+ 展开下方内容`,"picker.trimHeight":`收起多余高度`,"picker.help.title":`操作`,"picker.help.body":`上下滚动浏览网页；拖选框内<b>移动</b>；拖四角<b>等比缩放</b>；拖四边中点<b>调整</b>；空白处拖动<b>重新框选</b>。按住 <b>Shift</b> 临时切换比例锁定。`,"picker.pageWidth":`页面宽度`,"picker.pageWidthPresets":`页面宽度的预设`,"picker.pageWidthHintErr":`填 {min}–{max} 之间的整数。`,"picker.pageWidthHint":`裁剪按这个宽度记下；卡片上照同样的宽度排版，再按显示比例缩放。`,"picker.pageHeight":`页面高度`,"picker.pageHeightPresets":`页面高度的预设`,"picker.pageHeightHint":`向下滚动网页会自动展开下方内容，也可点画布底部的「+ 展开下方内容」或在此指定。`,"picker.previewScaled":`实时效果（这里放不下，按 {pct}% 缩小；主屏上是真实大小）`,"picker.previewActual":`实时效果（主屏上的真实大小）`,"picker.cardLabel":`卡片`,"picker.scaleLabel":`显示比例`,"picker.bandsLabel":`留白`,"picker.quickFillTitleSys":`留白快速填充（点击直接吸管取色）`,"picker.quickFillTitle":`留白快速填充`,"picker.engineScopeGroup":`浏览器适配范围`,"picker.engineScopeCurrent":`仅微调 {engine}`,"picker.engineScopeAll":`同步覆盖全部浏览器`,"picker.fillTitle":`留白填充`,"picker.fillGroup":`留白填充方式`,"picker.schemesGroup":`亮暗配色方案`,"picker.schemeName":`{mode}方案`,"picker.schemeCurrentTag":`当前编辑`,"picker.schemeHint":`当前系统为{active}，正在编辑{active}方案；{other}未设置时主屏自动用卡片底色兜底。`,"picker.swatchTitle":`点击指定纯色`,"picker.swatchAria":`{edge}颜色`,"picker.eyedropTitleSys":`点击直接吸管取色`,"picker.eyedropTitleInput":`点击打开取色器`,"picker.eyedropLabel":`吸管`,"picker.autoSampleDisabled":`浏览器不允许直接读取这个页面上的颜色，自动取色用不了；请用吸管或色块。`,"picker.autoSampleBtn":`自动取色四边（{mode}）`,"picker.confirm.title":`同时保存到亮暗配色？`,"picker.confirm.descPrefix":`当前编辑的是`,"picker.confirm.descMid":`的留白颜色。是否同时应用到`,"picker.confirm.overwrite":`（将覆盖已有的{mode}方案）`,"picker.confirm.fallback":`（仅保存当前方案时，{mode}模式下主屏将用卡片底色兜底）`,"picker.confirm.onlyCurrent":`仅保存{mode}配色`,"picker.confirm.both":`同时保存到亮暗配色`,"look.mode.system":`跟随系统`,"look.mode.light":`亮色`,"look.mode.dark":`暗色`,"look.mode.night":`夜间`,"look.card.tonal":`色阶`,"look.card.raised":`浮起`,"look.card.outline":`描边`,"look.icon.color":`原色`,"look.icon.mono":`单色`,"look.flow.horizontal":`横向滚动`,"look.flow.vertical":`纵向滚动`,"look.bandRows.auto":`自适应`,"look.bandRows.n":`{count} 行`,"look.nightHint":`夜间是纯黑画布，手动选择，不随系统切换。`,"look.summary":`{scheme} · {card} · 圆角 {radius} · 间距 {gap}`,"nav.general":`通用`,"nav.notify":`通知`,"nav.network":`网络与远程访问`,"nav.diagnostics":`诊断`,"nav.apps":`应用`,"nav.appFallback":`应用`,"nav.spacerTitle":`把留白块变成应用`,"nav.manualTitle":`手动添加应用`,"diag.status.ok":`正常`,"diag.status.warn":`注意`,"diag.status.bad":`异常`,"diag.status.off":`不适用`,"general.nameHintWithHost":`显示在主屏左上角；留空则用主机名 {hostname}`,"general.nameHint":`显示在主屏左上角；留空则用主机名`,"parts.sendFailed":`发送失败：{error}`,"dnd.err.empty":`至少留一个时段，或者关掉免打扰`,"dnd.err.incomplete":`第 {index} 个时段还缺开始或结束时间`,"dnd.err.duplicate":`有两个时段完全相同，请改掉其中一个或者删掉它`,"preview.orient.auto":`自动`,"preview.orient.portrait":`竖屏`,"preview.orient.landscape":`横屏`,"preview.urlProblem":`填完整的 http(s) 地址（如 http://192.168.1.10:8096/），或托管预览路径 /w/{appId}/<name>`,"preview.refused":`该页面不允许被嵌入，无法配置为预览`,"preview.mixed":`主屏通过 HTTPS 打开，HTTP 页面会被浏览器拦截；这个地址没有保存，请填 HTTPS 地址`,"preview.mixedUpgrade":`主屏通过 HTTPS 打开，HTTP 页面会被浏览器拦截；可先改用 https 后再保存`,"addr.lan":`局域网`,"addr.lanHint":`局域网内可直接打开的地址`,"addr.unset":`未配置`,"addr.remote":`远程`,"addr.unexposed":`未暴露`,"addr.remoteHint":`Tailnet 或公网远程访问地址`,"addr.hearthPort":`Hearth 访问端口`,"addr.hearthPortHint":`由 Hearth 分配的局域网访问端口，转发到本机应用`,"addr.other":`其他`,"addr.otherN":`其他{n}`,"addr.otherUnusableHint":`仅本机可用或不可直接访问的地址（扫描/发布时自动填入）`,"addr.otherUsableHint":`该应用的其他可用地址（如原 HTTP 远程地址或扫描合并的其他端口地址）`,"addr.err.keepOne":`至少保留一个有效地址`,"addr.err.invalid":`地址格式不正确，未保存`,"appform.kind.service":`本机服务`,"appform.kind.link":`链接`,"appform.kind.static":`静态页面`,"appform.kind.builtin":`官方`,"appform.source.discovered":`发现`,"appform.health.unknown":`未知`,"appform.mute.none":`未静音`,"appform.mute.forever":`已静音，直到取消`,"appform.mute.until":`静音到 {time}`,"appform.refresh.none":`不自动刷新`,"appform.refresh.sec":`每 {count} 秒刷新`,"appform.refresh.min":`每 {count} 分钟刷新`,"appform.refresh.hour":`每 {count} 小时刷新`,"appform.refresh.day":`每 {count} 天刷新`,"appform.refresh.level":`{label}刷新`,"appform.widget.page":`自由组件页`,"appform.widget.template":`结构化模板`,"appform.widget.embed":`页面区域`,"appform.hero.widgets":`{count} 个组件`,"appform.hero.iconOnly":`只有图标`,"appform.hero.previews":`{count} 个预览页`,"appform.muteStatus.1h":`静音 1 小时`,"appform.muteStatus.8h":`静音 8 小时`,"appform.muteStatus.forever":`一直静音`,"appform.muteStatus.normal":`正常接收`,"appform.lan.sameHearth":`随 Hearth 地址`,"appform.lan.noHearth":`不经 Hearth`,"appform.addressMeta.static":`{kind} · 由 Hearth 托管`,"appform.keyHintNone":`无`,"appform.layout.desktopH":`桌面横屏`,"appform.layout.desktopV":`桌面竖屏`,"appform.layout.phoneV":`手机竖屏`,"appform.layout.phoneH":`手机横屏`,"appform.info.kind":`类型`,"appform.info.source":`来源`,"appform.info.owner":`归属`,"appform.info.workdir":`代码目录`,"appform.info.workdirNone":`未登记`,"appform.info.serviceUnit":`守护服务`,"appform.info.container":`容器`,"appform.info.image":`镜像`,"appform.info.process":`进程`,"appform.info.placed":`主屏位置`,"appform.info.createdAt":`创建时间`,"appform.info.version":`版本`,"appform.info.health":`健康`,"appform.info.checkedAt":` · 检查于 {time}`,"appform.rotate.title":`重新生成通知 key？`,"appform.rotate.p1Lead":`立即生效。`,"appform.rotate.p1Rest":`旧 key 从这一刻起失效，不用重启 Hearth。`,"appform.rotate.p2Lead":`还在用旧 key 的地方会开始收到 401`,"appform.rotate.p2Rest":`：网页里的脚本、定时任务、Agent，以及按 Bark 兼容路径填写的地方，直到换成新 key。`,"appform.rotate.p3Lead":`完整的新 key 只显示这一次。`,"appform.rotate.p3Rest":`请马上复制并交给它们。`,"appform.delete.title":`删除应用`,"appform.delete.body":`删除「{name}」？主屏上它的所有位置都会移除；Hearth 为它创建的远程访问配置也会删除，应用自己的程序和文件不受影响。之后可在「添加应用 › 发现 · 未采纳」里恢复，组件与集成的密钥不会一起恢复。`,"appform.int.cli":`本机 CLI`,"appform.int.local":`本地数据`,"appform.int.heldKey":`已代持密钥{hint}`,"appform.int.errNameLen":`名称需要 1–40 个字`,"appform.int.errNameChars":`名称里不能包含 / ? # \\`,"appform.int.errNoteLen":`说明最多 200 个字`,"appform.int.errKind":`类型需要是 api、cli 或 local`,"appform.int.errCliUrl":`CLI 或本地数据来源不需要填写 HTTP 地址，请填到命令/路径栏`,"appform.int.errCliAuth":`CLI 或本地数据来源不保存 API 鉴权或密钥`,"appform.int.errTarget":`命令或路径需为单行且最多 500 个字`,"appform.int.errApiTarget":`HTTP API 类型请使用地址栏，不要填写命令/路径`,"appform.int.errUrlSecret":`地址里不要放 key 或 token，请填到下方密钥栏`,"appform.int.errUrlInvalid":`地址需要是 http(s) 地址`,"appform.int.errAuthHeader":`请填写请求头字段名（字母、数字、- 或 _）`,"appform.int.errAuthQuery":`请填写 URL 参数名（字母、数字、- 或 _）`,"appform.int.errKeyLen":`密钥过长（最多 2048 字节）`,"net.ts.connected":`已连接`,"net.ts.notRunning":`未连接`,"net.ts.notRunningTitle":`已安装，但还没有登录，或已经停止`,"net.ts.denied":`无权限`,"net.ts.deniedTitle":`已安装，但当前用户不是 operator`,"net.ts.unconfigured":`未配置`,"net.ts.leadConnected":`已连接 · {dnsName}`,"net.ts.noHttps":`已连接，但没有开启 HTTPS 证书`,"net.ts.deniedDesc":`已安装，但 Hearth 没有权限读写它的 serve 配置`,"net.ts.unconfiguredDesc":`连不上 Tailscale 的本地接口：没有安装，或没有在运行`,"net.ts.guideDeniedWarn":`Hearth 通过 Tailscale 的本地接口读写 serve 配置，当前用户需要是 operator`,"net.ts.guideDeniedText":`局域网访问不受影响；已经写入的条目继续有效，但 Hearth 不会再维护它们。`,"net.ts.guideDeniedFoot":`把运行 Hearth 的用户设为 operator 后点「重新检查」。`,"net.ts.guideNotRunningText":`登录后，Hearth 会把它自己和已发布的应用一并暴露到你的 tailnet。`,"net.ts.guideNotRunningFoot":`运行上面的命令登录，再点「重新检查」。`,"net.ts.guideUnconfText":`不配置也能在局域网里正常使用。配置后，Hearth 会把它自己和已发布的应用一并暴露到你的 tailnet。`,"net.ts.guideUnconfFoot":`装好并登录 Tailscale 后，把运行 Hearth 的用户设为 operator，再回来重新检查。`,"net.self.manualNote":`这条 serve 条目是你手动添加的，Hearth 只读识别，不会改动它。`,"net.self.brokenLabel":`指向的端口没有服务`,"net.self.brokenTitle":`条目在，但它转发到的本机端口上没有服务在监听`,"net.self.brokenManualNote":`这条是你手动添加的 serve 条目，Hearth 只读识别，不会改动它；请确认它指向的端口上有服务在监听。`,"net.self.brokenNote":`确认 Hearth 正在运行后重新写入。`,"net.self.removedLabel":`条目已被移除`,"net.self.removedTitle":`这条 serve 条目被手动移除，Hearth 不会自动补回`,"net.self.removedNote":`手动移除的条目不会自动补回。`,"net.self.changedLabel":`条目被手动改了指向`,"net.self.changedNote":`Hearth 不再维护它；下一次对账时会在另一个端口新建一条。`,"net.self.funnelLabel":`端口开着 Funnel`,"net.self.funnelNote":`这个端口允许 Funnel（对公网开放）。Hearth 没有登录，不会把自己写到这个端口。`,"net.self.pendingLabel":`等待写入`,"net.self.pendingTitle":`下一次对账时写入，最多一分钟`,"net.app.httpDirectNote":`经 Tailscale IP 直连，不经 tailscale serve。`,"net.app.manualNote":`经你手动添加的 serve 条目暴露，Hearth 不改动它。`,"net.app.brokenNote":`条目在，但应用没有在运行。`,"net.app.changedNote":`Hearth 不再维护这条条目。`,"net.app.funnelNote":`端口 {port} 上开着 Funnel（对公网开放），Hearth 没有把应用写到上面。`,"net.app.autoPendingNote":`Tailscale 可用后由 hearth serve 自动暴露，无需操作。`,"net.pill.exposed":`已暴露`,"net.pill.manualTitle":`经一条不是 Hearth 创建的 serve 条目暴露`,"net.pill.broken":`打不开`,"net.pill.brokenTitle":`条目在，但应用没有在运行`,"net.pill.changed":`被手动改过`,"net.pill.changedTitle":`这条条目被手动改了指向，Hearth 不再维护它`,"net.pill.removed":`已移除`,"net.pill.funnel":`未写入`,"net.pill.funnelTitle":`这个端口允许 Funnel（对公网开放），Hearth 没有把应用写到上面`,"net.pill.noExpose":`不暴露`,"net.pill.noExposeTitle":`不自动暴露到 tailnet，需要时可手动暴露`,"net.pill.selfTitle":`官方应用由 Hearth 自己的地址提供`,"net.pill.external":`外部链接`,"net.pill.externalTitle":`外部链接直接打开原地址`,"net.pill.autoPending":`等待暴露`,"net.pill.manualPendingTitle":`链接应用要点「暴露」才暴露`,"net.lan.port":`端口 {port}`,"net.lan.sameHearth":`同 Hearth`,"net.appsMetaExposed":`{total} 个应用 · {exposed} 个已暴露到 tailnet`,"net.appsMetaTotal":`{total} 个应用`,"net.appsFootUsable":`局域网端口由 Hearth 分配并转发到应用。tailnet 一列只有 Hearth 自己创建的条目会被改动。`,"net.appsFootLan":`局域网端口由 Hearth 分配并转发到应用。`,"net.appsFootNoHttps":`{lan}开启 HTTPS 证书后，已发布的应用才会暴露到 tailnet。`,"net.appsFootDenied":`{lan}Hearth 现在读不到 Tailscale 的配置，远程一列暂时无法显示。`,"net.appsFootUnconf":`{lan}配置 Tailscale 后，这里会出现每个应用的远程地址。`,"net.lanFootnote":`每个应用有自己的访问端口（8500–8599），由 Hearth 转发到应用；下面就是手机上要打开的地址。`,"net.banner.deniedTitle":`Hearth 没有 Tailscale 权限`,"net.banner.deniedDesc":`远程地址和应用条目不会再自动维护`,"net.banner.lanTitle":`局域网设备访问不到 Hearth`,"net.banner.lanDesc":`现在只监听 {listen}`,"net.banner.funnelTitle":`Hearth 的远程地址没有写入`,"net.banner.funnelDesc":`端口上开着 Funnel（对公网开放）`,"net.banner.removedTitle":`Hearth 还没有远程地址`,"net.banner.brokenTitle":`Hearth 的远程地址打不开`,"net.listenReachable":`监听 {listen} · 同一网络里的手机和电脑直接打开`,"net.listenLocalOnly":`只监听 {listen} · 局域网里的设备访问不到`,"notifySettings.bannerFailed":`最近一次推送失败`,"notifySettings.bannerUnconfTitle":`还没有设备接收推送`,"notifySettings.bannerUnconfDesc":`通知只会留在通知中心，不会推到手机或电脑`,"notifySettings.unread":`{count} 条未读`,"notifySettings.7dCount":`近 7 天 {count} 条`,"notifySettings.7dNone":`近 7 天没有通知`,"notifySettings.7dUnsent":`近 7 天未发送`,"notifySettings.lastSent":`最近送达 {time}`,"notifySettings.muteOff":`关闭`,"notifySettings.mute1h":`1 小时`,"notifySettings.mute8h":`8 小时`,"notifySettings.muteForever":`直到取消`,"notifySettings.samplePayload":`{"title":"备份完成","body":"耗时 3 分钟"}`,"notifySettings.barkNoteBefore":`已有的 Bark 脚本不用改：把服务器指向 `,"notifySettings.barkNoteAfter":`，设备 key 换成应用的通知 key。`,"wrows.tpl.metric":`数值卡`,"wrows.tpl.list":`列表`,"wrows.tpl.status":`状态`,"wrows.removedSizes":`已移除 {sizes} 组件`,"wrows.removedPreview":`已移除预览页「{name}」`,"wrows.previewUsed":`仅用于交互预览，不出现在主屏卡片`,"wrows.previewUnused":`预览地址没有指向它，空格预览不会显示它`,"wrows.lintNone":`尚无 lint 结果`,"wrows.lintNoneHint":`登记页面时静态检查的结果会显示在这里`,"wrows.lintOk":`静态 lint 通过`,"wrows.lintBad":`lint 有 {count} 处发现`,"wrows.lintBadHint":`下方列出了静态检查发现与修改建议`,"wrows.refresh.60":`实时`,"wrows.refresh.300":`每 5 分钟`,"wrows.refresh.3600":`每 1 小时`,"wrows.refresh.21600":`每 6 小时`,"wrows.refresh.86400":`每天`,"wrows.rowMetaEmpty":`一般配置 1–3 个尺寸即可；手机上 XL 自动降为 L`,"wrows.rowMetaCrop":`{refresh} · 选区 {w} × {h}`,"wrows.rowMetaNoCrop":`尚未框选区域`,"wrows.removeBody":`「{name}」同时用于 {sizes}，移除后这几个尺寸都不再显示组件。主屏上的位置不变。`,"wrows.dev.desktop":`桌面`,"wrows.dev.tablet":`平板`,"wrows.dev.phone":`手机`,"wrows.failEmpty":`{dev}页面空白`,"wrows.failOverflowX":`横向 {px}px`,"wrows.failOverflowY":`纵向 {px}px`,"wrows.failOverflow":`{dev}溢出 {parts}`,"wrows.measuredNoneHint":`浏览器实测的结果会显示在这里`,"wrows.measuredStale":`实测结果早于当前版本`,"wrows.measuredStaleHint":`页面更新后还没有在浏览器里重新打开`,"wrows.measuredOverflow":`实测有溢出`,"wrows.measuredEmpty":`实测空白`,"wrows.measuredFail":`实测未通过`,"wrows.measuredNone":`尚无实测结果`,"wrows.measuredPass":`已通过实测`,"wrows.measuredNoOverflow":`无溢出`,"wrows.checkNone":`尚无 lint 与实测结果`,"wrows.checkNoneHint":`静态检查与浏览器实测的结果会显示在这里`,"wrows.checkAllPass":`静态 lint 与浏览器实测均通过`,"wrows.checkMeasuredPass":`浏览器实测通过`,"wrows.checkLintPassMeasuredStale":`静态 lint 通过 · 实测结果早于当前版本`,"wrows.checkLintPassMeasuredFail":`静态 lint 通过 · 浏览器实测未通过`,"wrows.checkLintPassMeasuredNone":`静态 lint 通过 · 尚无实测结果`,"wrows.checkMeasuredFail":`浏览器实测未通过`,"addrRail.copied":`已复制{label}地址`,"addrRail.copyFail":`复制失败`,"addrRail.label":`地址`,"addrRail.groupAria":`应用地址`,"addrRail.showTitle":`显示{label}地址`,"addrRail.editAria":`编辑{label}地址`,"addrRail.editTitle":`失焦或回车自动校验并保存；Esc 取消`,"addrRail.clickEditTitle":`点击编辑{label}地址：{url}`,"addrRail.clickCopyTitle":`点击复制{label}地址：{url}`,"addrRail.copyAria":`复制{label}地址`,"addrRail.addAria":`添加{label}地址`,"addrRail.unusableNote":`扫描或发布时自动填入的本机地址，其他设备无法直接访问。`,"addrRail.switching":`正在切换…`,"addrRail.exposing":`正在暴露…`,"addrRail.useHttps":`改用 https`,"addrRail.exposeTailnet":`暴露到 tailnet`,"addrRail.directHttpNote":`远程地址当前为 HTTP，可经 Tailscale 升级为 HTTPS`,"addrRail.exposeNote":`经 Tailscale 生成 HTTPS 远程地址`,"bark.added":`已添加 {name}`,"bark.sentTo":`已发送到 {device}`,"bark.optional":`可选`,"bark.desc":`已经在用 Bark App？可以同时再推一份，与 Web Push 互不影响`,"bark.collapse":`收起`,"bark.addDevice":`添加设备`,"bark.name":`名称`,"bark.nameHint":`只用小写字母、数字和 -`,"bark.nameErr":`只能用小写字母、数字和 -`,"bark.key":`设备 key`,"bark.keyErr":`只填 Bark App 里地址 api.day.app/ 后面的那一段`,"bark.server":`服务器（可选）`,"bark.serverPlaceholder":`https://api.day.app（自建服务器填它的地址）`,"bark.serverErr":`填完整的 http(s) 地址`,"bark.moreActions":`更多操作`,"bark.sendTest":`发送测试`,"bark.footnote":`支持自建服务器。agent 和网页不直接调用 Bark，仍走 Hearth 的通知入口。`,"dnd.multiLabel":`第 {index} 个时段的{field}时间`,"dnd.singleLabel":`免打扰{field}时间`,"dnd.start":`开始`,"dnd.end":`结束`,"dnd.title":`免打扰`,"dnd.active":`进行中`,"dnd.silencedPill":`已静音 {count} 条`,"dnd.desc":`时段内收到的通知不提醒，结束后汇总推送一条`,"dnd.addWindow":`添加时段`,"dnd.from":`从`,"dnd.to":`到`,"dnd.removeWindow":`删除第 {index} 个时段`,"dnd.nowActive":`现在处于免打扰 · {end} 结束`,"dnd.footnote":`对所有推送方式和应用生效。`,"icon.tab.lib":`图标库`,"icon.tab.url":`地址`,"icon.tab.upload":`上传`,"icon.sourceAria":`图标来源`,"icon.agentCreate":`复制给 Agent 创建图标`,"icon.restoreDefault":`恢复默认`,"icon.default":`默认`,"icon.searchPlaceholder":`搜索图标，例如 immich`,"icon.notFound":`没有找到`,"icon.use":`使用`,"icon.urlErr":`填完整的 http(s) 地址`,"icon.emojiErr":`只能填一个 emoji`,"icon.uploadErr":`图片超过 64KB，请换一张更小的`,"notifyApps.sentCount":`已发送到 {count} 台设备`,"notifyApps.mute":`静音`,"notifyApps.sendTest":`发送测试通知`,"notifyApps.openSettings":`打开应用设置`,"notifyApps.testHint":`测试通知不受静音与免打扰影响`,"notifyApps.activeTitle":`已接入提醒`,"notifyApps.allTitle":`应用`,"notifyApps.mutedCount":`{count} 个已静音`,"notifyApps.empty":`还没有应用。`,"notifyApps.hideOthers":`收起其他应用（{count}）`,"notifyApps.showOthers":`展开其他应用（{count}）`,"notifyApps.footnote":`列出所有能发通知的应用。静音的应用不再推送，通知仍会记入通知中心。`,"notifyPage.methods":`推送方式`,"notifyPage.howTo":`接入方式`,"notifyPage.howToDesc":`网页、脚本与 Agent 都走 Hearth 的统一通知入口`,"notifyPage.keyHint":`每个应用有自己的「通知 key」，发布时只显示一次：`,"notifyPage.copyCmd":`复制命令`,"settings.appDeleted":`这个应用已被删除`,"settings.back":`返回`,"diag.copiedCmd":`已复制命令`,"diag.report.title":`# Hearth 脱敏诊断报告 ({time})`,"diag.report.summary":`总体状态: {summary}`,"diag.report.env":`运行环境: version={version} os={os}/{arch} listen={listen} db={db}`,"diag.report.stats":`统计: apps={apps} widgets={widgets} push_subs={push} bark={bark}`,"diag.report.proxy":`推送代理: configured={configured} auto_healed={healed}`,"diag.report.none":`无`,"diag.report.checks":`## 检查项`,"diag.report.fixPrefix":` | 建议: {hint}`,"diag.report.pushTitle":`## Web Push 探测结果`,"diag.report.recProxy":`推荐推送代理: {proxy}`,"diag.report.healthTitle":`## 即时健康探测: 共 {probed} 个 (正常 {up}, 异常 {down})`,"diag.proxySaved":`已将固定推送代理设为 {proxy}`,"diag.healthProbed":`已重测 {probed} 个应用：{up} 正常，{down} 异常`,"diag.reportCopied":`已复制脱敏诊断报告`,"diag.banner.loading":`正在读取诊断…`,"diag.banner.ok":`运行正常，没有待处理异常`,"diag.banner.issues":`发现 {count} 项需要关注或修复`,"diag.banner.checkedAt":`最近检查：{time}`,"diag.banner.healed":` · 推送已自动自愈经 {proxy}`,"diag.banner.checkingDesc":`正在检查通知、容器、端口、应用与组件状态`,"diag.checking":`检查中…`,"diag.refresh":`刷新检查`,"diag.copyReport":`复制脱敏报告`,"diag.section.issues":`异常与待修复`,"diag.section.probes":`主动探测`,"diag.probePush.title":`Web Push 推送网络探测`,"diag.probePush.desc":`实测服务器直连与本机常见本地代理到 FCM / Apple / Mozilla 推送网关的连通性`,"diag.probing":`探测中…`,"diag.probePush.btn":`探测推送连通性`,"diag.probePush.recHint":`直连 FCM 不可达，探测到本地代理`,"diag.probePush.recHintEnd":`可正常访问推送服务`,"diag.probePush.setProxy":`设为固定推送代理`,"diag.probePush.ok":`可达 · {ms}ms`,"diag.probePush.unreachable":`不可达`,"diag.probeHealth.title":`应用健康即时重测`,"diag.probeHealth.desc":`立即并发探测本机所有服务与静态应用端口，不等待后台周期巡检`,"diag.probeHealth.btn":`立即重测应用健康`,"diag.probeHealth.summary":`本次共探测 {probed} 个应用：正常 {up} 个，异常 {down} 个`,"diag.section.overview":`正常与运行概览`,"diag.waitTitle":`等待检查`,"diag.waitDesc":`点击右上角刷新检查`,"diag.rt.version":`版本与平台`,"diag.rt.listenDb":`监听与数据库`,"diag.rt.unrecorded":`未记录`,"diag.rt.scale":`规模`,"diag.rt.scaleVal":`{apps} 应用 · {widgets} 组件 · {push} Web Push · {bark} Bark`,"diag.rt.proxy":`推送代理`,"diag.rt.proxyFixed":`固定 {proxy}`,"diag.rt.proxyHealed":`自动自愈 {proxy}`,"diag.rt.proxyDirect":`直连 / 环境变量`,"previewSec.editingBlocked":`编辑主屏时不能预览`,"previewSec.notOnBoard":`当前布局的主屏上没有这个应用的块；放上去以后可以从这里预览`,"previewSec.noHttpsRemote":`应用已暴露，但未获取到 HTTPS 远程地址`,"previewSec.title":`预览`,"previewSec.copyAgent":`复制给 Agent`,"previewSec.interactive":`交互预览`,"previewSec.interactiveDesc":`触发时才加载，预览中可点击与滑动`,"previewSec.openPreview":`打开预览`,"previewSec.urlLabel":`预览地址`,"previewSec.urlPlaceholder":`填写后空格预览将显示该交互页面`,"previewSec.upgrading":`正在切换并保存…`,"previewSec.upgradeBtn":`改用 https 并保存`,"previewSec.mixedExtra":`{msg}，或点右上角「复制给 Agent」生成同源托管预览页`,"previewSec.hostedBadge":`Hearth 托管预览页`,"previewSec.hostedHint":`登录墙应用可交给 Agent 用集成 API 生成交互预览`,"previewSec.defaultHint":`未设置时，空格预览显示应用卡片或组件`,"previewSec.orientLabel":`画幅方向`,"previewSec.footnote":`主屏卡片仍是单击在新标签页打开；预览不会抢占主屏的交互。`,"pushSec.toggleAria":`此设备接收推送`,"pushSec.sendFailed":`发送失败：{msg}`,"pushSec.sendFailedRaw":`发送失败：{msg}
原始错误：{raw}`,"pushSec.disabled":`已关闭此设备的推送`,"pushSec.followGuide":`按卡片里的说明处理后才能开启`,"pushSec.promptHint":`浏览器会弹窗询问是否允许通知，允许后即订阅`,"pushSec.enabled":`已开启此设备的推送`,"pushSec.selfTested":`已向此设备发送测试通知`,"pushSec.deviceTested":`已向 {name} 发送测试通知`,"pushSec.unsubscribed":`已取消 {name} 的推送`,"pushSec.defaultBadge":`默认`,"pushSec.desc":`用浏览器或「添加到主屏幕」后的 PWA 接收，不用装其他 App`,"pushSec.reqsAria":`Web Push 生效条件`,"pushSec.reqsTitle":`Web Push 生效需要满足以下条件`,"pushSec.reqSecureTitle":`安全地址`,"pushSec.reqSecureDesc":`通过 https://（如 Tailscale HTTPS）或本机 127.0.0.1 / localhost 访问；纯局域网 HTTP 不会启用。`,"pushSec.reqDeviceTitle":`设备与权限`,"pushSec.reqDeviceDesc":`iPhone / iPad 需先在 Safari「添加到主屏幕」并从主屏打开，macOS Safari 需「添加到程序坞」；浏览器与系统设置均需允许通知。`,"pushSec.reqNetTitle":`服务端网络`,"pushSec.reqNetDesc":`Apple（Safari / iOS）和微软（Edge）推送可直连；Chrome / Android 走 Google FCM。直连超时时 Hearth 会尝试本机常见本地代理端口（未开 TUN 也能自动自愈），但有时仍需要明确指定。`,"pushSec.probeNetBtn":`前往诊断探测推送网络`,"pushSec.unsupportedTitle":`这个浏览器不支持 Web Push`,"pushSec.unsupportedDesc":`常见于微信等 App 的内置浏览器。请改用 Safari、Chrome 或 Edge 打开 Hearth。`,"pushSec.thisDevice":`此设备`,"pushSec.howToEnable":`如何开启`,"pushSec.justDelivered":`刚刚送达`,"pushSec.deniedTitle":`通知权限已被拒绝，网页无法再次弹出询问`,"pushSec.deniedDesc":`到浏览器设置里把 Hearth 的「通知」改为允许，再回到这个页面：`,"pushSec.iosTitle":`{device} 上要先「添加到主屏幕」，才能接收推送`,"pushSec.iosStep1Ipad":`点地址栏旁边的「分享」按钮`,"pushSec.iosStep1Iphone":`点底部的「分享」按钮`,"pushSec.iosStep2":`选「添加到主屏幕」`,"pushSec.iosStep3":`从主屏幕打开 Hearth`,"pushSec.iosAfter":`然后回到这里，打开「此设备」。`,"pushSec.deviceNameAria":`设备名称`,"pushSec.nameLenErr":`名称要用 1 到 64 个字符`,"pushSec.rename":`重命名`,"pushSec.unsubscribe":`取消订阅`,"spacer.gone":`这个留白块已经不在正在编辑的主屏上了。`,"spacer.created":`已创建「{name}」`,"spacer.introSpacer":`填好名称和地址，这个留白块就会变成一个打开该地址的应用。`,"spacer.introManual":`填好名称和地址，创建一个打开该地址的应用并添加到主屏。`,"spacer.agentTitle":`让 AI Agent 制作应用`,"spacer.agentDesc":`复制提示词发给 Agent，自动构建、发布并配好主屏组件`,"spacer.agentBtn":`复制给 Agent 制作应用`,"spacer.basicInfo":`基本信息`,"spacer.name":`名称`,"spacer.nameErr":`名称需要 1–40 个字`,"spacer.icon":`图标`,"spacer.lanUrl":`局域网地址`,"spacer.lanUrlErr":`填完整的 http(s) 地址，例如 http://192.168.1.10:8096/`,"spacer.remoteUrl":`远程地址`,"spacer.remoteUrlErr":`填完整的 http(s) 地址，例如 https://example.ts.net/`,"spacer.needOneUrl":`局域网地址和远程地址至少填一个`,"spacer.urlHint":`局域网和远程地址至少填一个；Hearth 会按当前访问环境自动选择`,"spacer.desc":`说明`,"spacer.descPlaceholder":`简短说明这个应用的用途`,"spacer.previewMeta":`空格 / 右键 / 长按触发`,"spacer.previewDesc":`可选；未设置时，空格预览显示应用卡片`,"spacer.previewHint":`可与打开地址不同；若目标页面禁止嵌入，保存时会提示`,"spacer.creating":`正在创建…`,"spacer.createBtn":`创建应用`,"int.title":`数据来源与集成`,"int.addSource":`添加来源`,"int.emptyTitle":`还没有登记`,"int.emptyDesc":`登记上游 HTTP API、本机 CLI 命令或本地数据文件；API 密钥由服务端代持，不写进组件代码`,"int.keyEntered":`已填密钥`,"int.kindLabel":`类型`,"int.optApi":`HTTP API（支持代理与密钥代持）`,"int.optCli":`本机 CLI / 脚本（仅档案登记）`,"int.optLocal":`本地数据 / 文件（仅档案登记）`,"int.namePlaceholderCli":`例如 yt-dlp 或 备份脚本`,"int.namePlaceholderLocal":`例如 本地数据库 或 定时巡检`,"int.namePlaceholderApi":`例如 plex 或 immich`,"int.urlLabel":`地址`,"int.urlPlaceholder":`https://或http:// 根地址（不含 ?）`,"int.authKind":`鉴权方式`,"int.authNone":`无密钥`,"int.authHeader":`自定义请求头`,"int.authQuery":`URL 查询参数`,"int.headerName":`请求头名`,"int.paramName":`参数名`,"int.headerPlaceholder":`例如 X-Api-Key 或 X-Plex-Token`,"int.paramPlaceholder":`例如 X-Plex-Token`,"int.apiKey":`API 密钥`,"int.keyCreatePlaceholder":`仅服务端保存，创建后只显示掩码`,"int.keyKeepPlaceholder":`已保存 {hint}；留空保持不变`,"int.keyAction":`密钥操作`,"int.clearKey":`清除已保存密钥（{hint}）`,"int.targetCli":`命令 / 脚本`,"int.targetLocal":`路径 / 单元`,"int.targetPlaceholderCli":`例如 yt-dlp 或 ~/scripts/backup.sh`,"int.targetPlaceholderLocal":`例如 /var/lib/app/state.db 或 docker.sock`,"int.footnote":`HTTP API 密钥只保存在服务端，不写入提示词、变更快照或前端代码，托管组件经同源只读代理访问；本机 CLI 与本地数据仅作应用档案登记与跨会话上下文，不经代理执行。`,"appPage.confirm.rotateBtn":`重新生成`,"appPage.confirm.removeWidget":`移除组件`,"appPage.exposed":`已暴露：{url}`,"appPage.sizeOccupied":`{size} 已是{source}组件；先移除它`,"appPage.noCropAddr":`这个应用没有可以框选的地址；先在「预览」里填预览地址`,"appPage.iconDesc":`支持图标库、上传、首字图标或让 Agent 创建`,"appPage.iconPromptCopied":`已复制图标创建指令`,"appPage.descPlaceholder":`简短说明这个应用的用途，文字会显示在预览中`,"appPage.notifyMeta":`Web Push + Bark`,"appPage.notifyTitle":`通知与静音`,"appPage.notifyDesc":`静音后不再推送，通知仍会记入通知中心`,"appPage.notifyNoteLabel":`通知说明`,"appPage.notifyNotePlaceholder":`例如：到期前 1 天 20:00 及当天 09:00 未续期时提醒`,"appPage.notifyKeyLabel":`通知 key`,"appPage.notifyKeyHint":`只显示前 4 位；完整值只在生成时显示一次，之后查不到`,"appPage.infoTitle":`应用信息`,"appPage.infoDesc":`App ID、代码目录、守护服务、运行载体与健康`,"appPage.copyAppId":`复制 App ID`,"appPage.deleteDesc":`移除主屏上的所有位置与 Hearth 配置，不影响应用自己的程序和文件；之后可在「添加应用 › 发现 · 未采纳」里恢复`,"appPage.deleteEditingBlocked":`编辑主屏时不能删除应用`,"netPage.copyCmd":`命令`,"netPage.kindDiscovered":`链接 · 发现采纳`,"netPage.kindManual":`链接 · 手动添加`,"netPage.copied":`已复制{label}`,"netPage.reexposedSelf":`已重新暴露 Hearth：{url}`,"netPage.selfWritten":`Hearth 的条目已写入`,"netPage.exposedApp":`已暴露「{name}」：{url}`,"netPage.unexposedApp":`已取消暴露「{name}」`,"netPage.readError":`读不到网络状态`,"netPage.tailnetFootUsable":`只改动 Hearth 自己创建的条目，你手动加的 serve 配置不会被碰。`,"netPage.tailnetFootUnusable":`开启 HTTPS 证书后，Hearth 会把它自己和已发布的应用暴露到 tailnet。`,"netPage.recheck":`重新检查`,"netPage.startCmd":`启动命令`,"netPage.copyStartCmd":`复制启动命令`,"netPage.reexpose":`重新暴露`,"netPage.remoteTitle":`远程访问（Tailscale）`,"netPage.checkedAt":`检查于 {time}`,"netPage.httpsCert":`HTTPS 证书`,"netPage.httpsOk":`可用`,"netPage.httpsOff":`未开启`,"netPage.httpsOffDesc":`开启后才有 https:// 远程地址，Web Push 也依赖它。在 Tailscale 管理后台开启 MagicDNS 与 HTTPS 证书。`,"netPage.remoteAddr":`远程地址`,"netPage.remoteAfterHttps":`开启 HTTPS 证书后生成`,"netPage.copyRemote":`复制远程地址`,"netPage.serveEntries":`serve 条目`,"netPage.serveSummary":`Hearth 创建 {managed} 条 · 其他 {others} 条`,"netPage.serveBroken":`需要看一下：{broken}`,"netPage.lanTitle":`局域网`,"netPage.lanHearthAddr":`Hearth 的局域网地址`,"netPage.copyLan":`复制局域网地址`,"netPage.lanFixHint":`换一个监听地址启动，局域网就能访问`,"netPage.otherAddrs":`其他写法`,"netPage.otherAddrsHint":`同一个地址在不同网络里可能不同；打不开时换一个试试。`,"netPage.portsTitle":`应用的访问端口`,"netPage.colApp":`应用`,"netPage.colLan":`局域网`,"netPage.colRemote":`远程（tailnet）`,"netPage.emptyApps":`还没有应用。发布或添加之后，这里就是手机上要打开的地址。`,"netPage.expose":`暴露`,"netPage.unexpose":`取消暴露`,"widgetsSec.title":`组件`,"widgetsSec.meta":`{configured} / {total} 个尺寸已配置`,"widgetsSec.add":`添加`,"widgetsSec.footnote":`组件与 App 类型解耦；每个尺寸独立配置。主屏可放同一 App 多份，尺寸仍在右键「显示为」切换。`,"widgetsSec.pickRegionTitle":`框选已有页面区域`,"widgetsSec.pickRegionDesc":`打开预览并框选；适合低频或按天刷新的信息`,"widgetsSec.promptCopied":`已复制组件需求`,"widgetsSec.askAgentTitle":`让 Agent 制作组件`,"widgetsSec.askAgentDesc":`复制需求；由 Agent 决定结构化模板或自由组件页`,"widgetsSec.addNote":`添加后只登记组件，不改变主屏已有位置；在卡片右键「显示为」切换尺寸。`,"widgetsSec.reloaded":`已让 {sizes} 组件重新加载`,"widgetsSec.sharedNote":`这个组件同时用于 {sizes}；改刷新或移除会一起生效`,"widgetsSec.source":`来源`,"widgetsSec.embedCropped":`已有页面区域裁剪 · 选区 {size}`,"widgetsSec.embedUncropped":`已有页面区域 · 还没有框选`,"widgetsSec.page":`页面`,"widgetsSec.refreshAria":`{size} 的刷新档位`,"widgetsSec.lastUpdated":`上次更新：{ago}`,"widgetsSec.fitFor":`适用`,"widgetsSec.fitForDesc":`低频或按天刷新的信息；主屏右下角显示更新时间`,"widgetsSec.repick":`重新框选`,"widgetsSec.refreshNow":`立即刷新`,"widgetsSec.template":`模板`,"widgetsSec.templateByAgent":`{kind} · 由 Agent 按需求配置`,"widgetsSec.data":`数据`,"widgetsSec.noDataUrl":`未设置数据地址`,"widgetsSec.copyEditReq":`复制给 Agent 的修改要求`,"widgetsSec.widgetPage":`组件页`,"widgetsSec.viewWidget":`查看组件`,"widgetsSec.previewUnused":`预览地址没有指向这个页面，空格预览不会显示它`,"widgetsSec.previewRefreshAria":`预览页的刷新档位`,"widgetsSec.refreshLabel":`刷新`,"widgetsSec.checkLabel":`检查`,"widgetsSec.askSameOriginPreview":`改让 Agent 制作同源预览`,"appPage.rotateKey":`重新生成 key`,"appPage.newKeyOnce":`只显示这一次，请交给对应网页或脚本`,"appPage.notifyFootnote":`网页、脚本和 agent 用这个 key 调 Hearth 的通知入口。重新生成会让旧 key 立即失效，还在用它的地方会开始收到 401，所以会先确认一次。`},en:{"app.bootError.title":`Unable to load home screen`,"app.bootError.retry":`Retry`,"app.toast.copy":`Copy`,"app.toast.copied":`Copied`,"common.close":`Close`,"common.cancel":`Cancel`,"common.save":`Save`,"common.saving":`Saving…`,"common.saved":`Saved`,"common.delete":`Delete`,"common.remove":`Remove`,"common.restore":`Restore`,"common.copy":`Copy`,"common.copied":`Copied`,"common.retry":`Retry`,"common.refresh":`Refresh`,"common.edit":`Edit`,"common.done":`Done`,"common.loading":`Loading…`,"common.copyFailedRetry":`Copy failed — click to retry`,"common.errorWithHint":`{message} ({hint})`,"api.err.requestFailed":`Request failed (HTTP {status})`,"api.err.checkLogs":`Try again later, or check hearth serve logs`,"api.err.network":`Network error`,"api.err.checkServe":`Ensure hearth serve is running, then reload the page`,"general.section.home":`Home Screen`,"general.section.homeMeta":`Changes save automatically`,"general.displayName":`Home Name`,"general.favicon":`Favicon`,"general.favicon.custom":`Custom icon`,"general.favicon.default":`Hearth icon`,"general.favicon.desc":`Icon shown on the browser tab`,"general.favicon.collapse":`Collapse`,"general.favicon.change":`Change`,"general.favicon.saved":`Favicon updated`,"general.lang.label":`Language`,"general.lang.auto":`Follow browser`,"general.lang.autoHint":`Currently using {name}; synced across all devices`,"general.lang.syncHint":`Synced across all devices`,"general.section.appearance":`Appearance`,"general.section.openInEdit":`Also available while editing`,"general.appearance.footnote":`Customize color scheme, card style, radius, and spacing. Night mode is manual and does not follow system dark mode.`,"general.section.snapshots":`Layout Snapshots`,"general.snapshots.desc":`Automatically saved 10 minutes after edits settle; preview and restore anytime`,"general.snapshots.view":`View Snapshots`,"general.section.agent":`Connect AI Agent`,"general.agent.desc":`Copy instructions for your Agent to set up passwordless SSH and Hearth MCP`,"general.agent.copy":`Copy Connect Prompt`,"general.agent.copied":`Connect prompt copied`,"general.section.about":`About`,"general.about.version":`Version`,"general.about.hostname":`Hostname`,"toast.copyError":`Copy error details`,"status.up":`Running`,"status.down":`Stopped`,"health.label":`Health: {status}`,"health.ok":`All good`,"health.warn":`Needs attention`,"health.bad":`Action required`,"conn.retrying":`Connection lost, retrying`,"home.board":`Home screen`,"home.edit":`Edit Home`,"home.settings":`Settings`,"home.notify":`Notifications`,"home.notifyUnread":`Notifications, {count} unread`,"home.shortcuts":`Quick actions`,"home.search":`Search`,"home.searchPlaceholder":`Search apps on home screen`,"home.searchResults":`Results`,"home.searchNoMatch":`No matching app on home screen`,"home.searchEmpty":`No apps on home screen yet`,"home.heightForced":`Window height is under {height}px; temporarily using vertical layout`,"home.layoutError":`Unable to load home layout`,"home.empty.title":`No apps yet`,"home.empty.desc":`Copy the prompt for your AI Agent to publish your first app, or open Settings to connect an Agent`,"home.empty.copyPublish":`Copy Prompt to Publish First App`,"home.empty.openSettings":`Open Settings to Connect Agent`,"home.empty.promptCopied":`Agent prompt copied`,"tile.spacer":`Spacer`,"tile.spacerRemove":`Remove spacer`,"tile.spacerAddAfter":`Add after this spacer`,"tile.addApp":`Add app`,"tile.removeApp":`Remove {name}`,"tile.brokenAria":`{name} (card failed to render)`,"tile.brokenWhy":`This app card failed to render: {error}`,"tile.brokenFixHint":`{why}. Open this app's settings to fix it`,"tile.rollbackTitle":`Undo "{summary}"`,"tile.rollback":`Roll back change`,"menu.size.icon":`Icon`,"menu.appSettings":`App Settings…`,"menu.removeFromHome":`Remove from Home`,"menu.copyFailed":`Copy failed, please copy manually`,"menu.removed":`Removed "{name}"`,"menu.undo":`Undo`,"menu.copyAddress":`Click to copy address`,"menu.addressCopied":`Address copied`,"menu.previewBlockedEditing":`Cannot preview while editing`,"menu.preview":`Preview`,"menu.previewKey":`Space`,"menu.copyAppId":`Copy App ID`,"menu.copyAgentPrompt":`Copy Prompt for Agent`,"menu.showAs":`Show as`,"menu.missingSize":`This app has no widget for this size; showing enlarged icon`,"preview.failed":`Preview failed to display and was closed`,"preview.mixedHttp":`Preview URL is an HTTP page, which is blocked on an HTTPS home screen; showing app card or widget instead`,"preview.aria":`Preview {name}`,"preview.hintTouch":`Tap outside to close`,"preview.hintDesktop":`Esc to close · Enter to open app`,"open.noAddress":`This app has no openable address`,"source.manual":`Manual`,"source.mcp":`Added by Agent`,"source.publish":`Published`,"source.builtin":`Built-in`,"source.port":`Port`,"crop.scale.tiny":`Too small`,"crop.scale.small":`Small`,"crop.scale.fine":`Crisp & readable`,"crop.scale.large":`Over-enlarged (may blur)`,"crop.ago.never":`Not loaded yet`,"crop.ago.justNow":`Just now`,"crop.ago.minutes":`{count}m ago`,"crop.ago.hours":`{count}h ago`,"crop.ago.days":`{count}d ago`,"crop.edge.n":`Top`,"crop.edge.s":`Bottom`,"crop.edge.w":`Left`,"crop.edge.e":`Right`,"eyedrop.howSystem":`click "Eyedropper" to pick a color with the system eyedropper`,"eyedrop.howShot":`click "Eyedropper" to pick a color from a page screenshot`,"eyedrop.unreadable":`The browser blocks reading colors directly from this page, so auto-sampling is unavailable; {how}, or click a swatch.`,"eyedrop.phoneHint":`Due to browser limits, eyedropper is not supported on mobile; configure this in desktop Chrome`,"embed.check.ok":`Checked: this page allows embedding.`,"embed.check.frameAncestors":`This page's security policy (frame-ancestors) blocks embedding; the card will show a notice with an "Open App" button.`,"embed.check.xfo":`This page sets X-Frame-Options and blocks embedding; the card will show a notice with an "Open App" button.`,"embed.check.unreachable":`The Hearth host could not reach this page (unreachable, timed out, or redirected); shown as a hint only.`,"embed.check.invalid":`Embed URL is not a valid http(s) address.`,"widget.stripFailed":`Unavailable`,"widget.stripLastOk":`Last OK {ago}`,"edit.conflict.title":`Layout modified by {actor}`,"edit.conflict.desc":`A newer version of this layout was saved while you were editing. Keeping yours will overwrite that change (you can still revert it later in change history).`,"edit.conflict.discardMine":`Discard Mine`,"edit.conflict.keepMine":`Keep Mine`,"edit.discard.title":`Discard unsaved changes?`,"edit.discard.desc":`Your edits haven't been saved yet and will be lost if you exit.`,"edit.discard.confirm":`Discard Changes`,"edit.discard.keep":`Keep Editing`,"edit.toolbar.staleTitle":`{text}; choose which version to keep when clicking Done`,"edit.toolbar.addApp":`Add App`,"edit.toolbar.addLink":`Add Link`,"edit.toolbar.addLinkTitle":`Enter a URL to auto-detect name, icon, and address type and add it to Home`,"edit.toolbar.compact":`Compact`,"edit.toolbar.compactTitle":`Remove gaps and pack blocks tightly in current order`,"edit.toolbar.appearance":`Appearance`,"edit.toolbar.snapshots":`Layout Snapshots`,"edit.toolbar.undo":`Undo`,"edit.toolbar.undoTitle":`Undo ({mod}Z)`,"edit.toolbar.redo":`Redo`,"edit.toolbar.redoTitle":`Redo ({shift}{mod}Z)`,"edit.qlink.hintLan":`Detected as LAN address; name and icon will be fetched automatically`,"edit.qlink.hintRemote":`Detected as remote address; name and icon will be fetched automatically`,"edit.qlink.hintDefault":`Auto-detects name, icon, and LAN/remote address; editable later in App Settings`,"edit.qlink.errEmpty":`Please enter a URL`,"edit.qlink.errInvalid":`Please enter a valid http(s) URL or LAN address`,"edit.qlink.errExists":`An app for this URL already exists`,"edit.qlink.added":`Added "{name}"`,"edit.qlink.title":`Add Link`,"edit.qlink.url":`URL`,"edit.qlink.placeholder":`e.g. https://github.com or 192.168.1.10:8080`,"edit.qlink.lan":`LAN`,"edit.qlink.remote":`Remote`,"edit.qlink.adding":`Detecting…`,"edit.qlink.add":`Add`,"edit.lib.adoptedCopied":`Adopted and copied widget prompt`,"edit.lib.adoptedCopyFailed":`Adopted, but copy failed — click to retry`,"edit.lib.adopted":`Adopted "{name}"`,"edit.lib.deletedCand":`Removed "{name}"; restore it in "Discovered · Unadopted"`,"edit.lib.adoptedInto":`Adopted "{name}" into "{dest}"`,"edit.lib.foundPorts":`Discovered · Ports`,"edit.lib.foundDocker":`Discovered · Docker`,"edit.lib.foundUnadopted":`Discovered · Unadopted`,"edit.lib.foundSection":`Discovered · {tag}`,"edit.lib.mine":`My Apps`,"edit.lib.official":`Official`,"edit.lib.officialApp":`Official App`,"edit.lib.spacer":`Spacer`,"edit.lib.spacer1x1":`1×1 Spacer`,"edit.lib.spacer2x2":`2×2 Spacer`,"edit.lib.promptCopied":`Create-app prompt copied`,"edit.lib.selectedSpacer":`selected spacer`,"edit.lib.anchorName":`"{name}"`,"edit.lib.addAfter":`Add after {anchor}`,"edit.lib.addEnd":`Add to end`,"edit.lib.scanDone":`Scan complete: {count} new app(s) found`,"edit.lib.scanning":`Scanning…`,"edit.lib.rescan":`Rescan`,"edit.lib.noNewFound":`Nothing new found.`,"edit.lib.manualAdd":`Add Manually`,"edit.lib.agentCreate":`Create with Agent`,"edit.lib.agentCreateMeta":`API · CLI · Web`,"edit.lib.deleteNote":`Removes all blocks from Home and Hearth config without touching the app's own files or process. You can restore it later from "Discovered · Unadopted", though widget/integration secrets won't be restored.`,"edit.lib.deletedApp":`Deleted "{name}"; restore it in "Discovered · Unadopted"`,"edit.lib.copiedWhat":`Copied {what}`,"edit.lib.address":`address`,"edit.lib.copyAddress":`Copy Address`,"edit.lib.adopt":`Adopt`,"edit.lib.addToHome":`Add to Home`,"edit.lib.adoptAndCopy":`Adopt & Copy for Agent`,"edit.session.otherActor":`someone else`,"edit.session.otherWindow":`another window`,"edit.session.undone":`Undone`,"edit.session.redone":`Redone`,"edit.session.saveFailed":`Save failed: {error}`,"edit.session.loadFailed":`Unable to load layout: {error}`,"edit.session.removedSpacer":`Removed spacer`,"edit.session.removedNamed":`Removed {name}`,"edit.session.addedNamed":`Added {name}`,"edit.session.addedSpacer":`Added spacer`,"edit.session.compactAlready":`Layout is already compact`,"edit.session.compactTightDone":`Layout tightly packed`,"edit.session.compactGentleDone":`Gaps compacted`,"edit.session.compactTightened":`Gaps tightened`,"edit.session.compactNoGap":`No gaps left to fill`,"edit.session.compactTight":`Tight Pack`,"edit.keys.movedTo":`Moved to position {pos} of {total}`,"edit.keys.nudge.left":`Moved left 1 cell`,"edit.keys.nudge.right":`Moved right 1 cell`,"edit.keys.nudge.up":`Moved up 1 row`,"edit.keys.nudge.down":`Moved down 1 row`,"panel.appearance":`Appearance`,"panel.snapshots":`Layout Snapshots`,"appearance.mode":`Mode`,"appearance.scheme":`Color Scheme`,"appearance.neutral":`Neutral`,"appearance.neutralAuto":`Follow scheme`,"appearance.card":`Card`,"appearance.radius":`Radius`,"appearance.radiusPx":`Radius (px)`,"appearance.gap":`Gap`,"appearance.gapPx":`Gap (px)`,"appearance.icons":`Icons`,"appearance.iconStyle":`Icon style`,"appearance.flow":`Desktop Flow`,"appearance.bandRows":`Horizontal Rows`,"banner.reverted":`Reverted`,"banner.alreadyReverted":`These changes have already been reverted`,"banner.revertedAll":`All changes reverted`,"banner.confirmOneCount":`Will also revert {count} later change(s)`,"banner.confirmOne":`Will also revert later changes`,"banner.confirmAll":`{count} other change(s) occurred in between and will also be reverted`,"banner.agentChangedKind":`updated {kind}: {summary}`,"banner.agentChangedCount":`made {count} changes`,"banner.confirm":`Confirm`,"banner.revert":`Revert`,"banner.revertAll":`Revert All`,"banner.view":`View`,"snapshots.empty":`The first layout snapshot is saved automatically 10 minutes after edits settle (up to 10 kept).`,"snapshots.hint":`Saved automatically 10 minutes after edits settle (up to 10 kept). Preview to inspect layouts and appearance.`,"snapshots.lastTimeTitle":`Last time this state was live on Home`,"snapshots.currentTag":`Current`,"snapshots.previewAria":`Preview snapshot: {summary}`,"snapshots.preview":`Preview`,"snapshots.alreadyCurrent":`Home is currently on this snapshot`,"snapshots.restore":`Restore`,"snapshots.undoRestore":`Restore undone`,"snapshots.thisSnapshot":`this snapshot`,"snapshots.alreadyThis":`Home is already on this snapshot`,"snapshots.restoredTo":`Restored to {when}`,"snapshots.previewTitle":`Snapshot Preview`,"snapshots.previewDialogAria":`Snapshot preview {heading}`,"snapshots.reading":`Loading snapshot…`,"snapshots.layoutsTablist":`Layouts`,"snapshots.restoreNote":`Restoring reverts layouts, theme, palette, app names & icons, and home name; app URLs and widget declarations are unaffected. Current state will be saved as a snapshot first.`,"snapshots.restoreButton":`Restore This Snapshot`,"snapshots.layout.desktopHorizontal":`Desktop Horizontal`,"snapshots.layout.desktopVertical":`Desktop Vertical`,"snapshots.layout.phoneVertical":`Phone`,"snapshots.layout.phoneHorizontal":`Phone Landscape`,"snapshots.layout.desktopShortH":`Horizontal`,"snapshots.layout.desktopShortV":`Vertical`,"snapshots.layoutDefault":`{name} (Default)`,"snapshots.layoutFollow":`{name} (Follow)`,"snapshots.originPreRestore":`Pre-restore`,"snapshots.scheme.ink":`Ink`,"snapshots.scheme.celadon":`Celadon`,"snapshots.scheme.ultramarine":`Ultramarine`,"snapshots.scheme.dusk":`Dusk`,"snapshots.mode.light":`Light`,"snapshots.mode.dark":`Dark`,"snapshots.mode.night":`Night`,"snapshots.mode.system":`System`,"snapshots.card.raised":`Raised`,"snapshots.card.outline":`Outline`,"snapshots.card.tonal":`Tonal`,"snapshots.icons.color":`Color`,"snapshots.icons.mono":`Monochrome`,"snapshots.flow.horizontal":`Horizontal`,"snapshots.flow.vertical":`Vertical`,"snapshots.blocksCount":`{layout}: {count}`,"snapshots.fact.theme":`Theme`,"snapshots.fact.themeVal":`Palette {palette} · {mode}`,"snapshots.fact.style":`Style`,"snapshots.fact.styleVal":`Card {card} · Radius {radius} · Gap {gap} · Icons {icons} · Desktop {flow}`,"snapshots.fact.content":`Content`,"snapshots.fact.contentVal":`{blocks} · {apps} apps`,"snapshots.fact.customPalettes":` · {count} custom palettes`,"snapshots.fact.hiddenCount":` · {count} hidden`,"snapshots.fact.name":`Name`,"snapshots.fact.nameVal":`{name} · Favicon {favicon}`,"snapshots.fact.nameUnset":`Unset`,"snapshots.fact.faviconDefault":`Default`,"snapshots.fact.faviconCustom":`Custom`,"format.actorMe":`Me`,"format.actorCli":`CLI`,"format.kind.layout":`home layout`,"format.kind.theme":`theme`,"format.kind.palette":`palette`,"format.kind.appearance":`app appearance`,"format.kind.app":`app info`,"format.kind.settings":`home settings`,"format.kind.default":`home`,"format.yesterday":`Yesterday {time}`,"notify.title":`Notifications`,"notify.settings":`Notification Settings`,"notify.goSettings":`Configure`,"notify.empty":`No notifications yet`,"notify.outletUnconfigured":`No notification outlet configured; notifications will not push to mobile`,"notify.outletLastFailure":`Last delivery failed{where}: {error}`,"notify.delivery.failed":`Delivery failed`,"notify.delivery.pending":`Retrying`,"notify.delivery.muted":`Muted`,"notify.delivery.dnd":`DND downgraded`,"notify.delivery.none":`Not pushed`,"push.browser.wechat":`WeChat`,"push.browser.huawei":`Huawei Browser`,"push.browser.qq":`QQ Browser`,"push.browser.uc":`UC Browser`,"push.browser.generic":`Browser`,"push.os.unknown":`Unknown OS`,"push.client.iphone":`iPhone · Add to Home Screen`,"push.client.ipad":`iPad · Add to Home Screen`,"push.footnote.thisDevice":`Enabling "This Device" prompts your browser for notification permission; once allowed, this device receives pushes.`,"push.footnote.perDevice":`Enabled per device: open Settings › Notifications on that device and turn on Web Push.`,"push.folded.iosLabel":`Add to Home Screen required`,"push.folded.iosWhy":`Add Hearth to Home Screen first to enable`,"push.folded.deniedLabel":`Permission required`,"push.folded.deniedWhy":`Allow notifications in browser settings first to enable`,"push.perm.iosHow":`Settings › Notifications › Hearth`,"push.perm.safariHow":`Settings › Websites › Notifications › Hearth → Allow`,"push.perm.firefoxHow":`Click the lock icon in the address bar → clear "Blocked" → reload`,"push.perm.chromeHow":`Click the lock icon in the address bar → Notifications → Allow`,"push.perm.defaultHow":`Allow notifications for Hearth in this browser's site settings`,"push.status.failed":`Last delivery failed`,"push.status.never":`Never pushed yet`,"push.status.delivered":`Delivered {ago}`,"push.err.unknown":`Unknown error`,"push.err.direct":`Direct push connection failed (no proxy: {detail})`,"push.err.envProxy":`Failed via env proxy {proxy} ({detail})`,"push.err.pushProxy":`Failed via push proxy {proxy} ({detail})`,"push.err.pushProxyNoAddr":`Failed via push proxy ({detail})`,"push.err.autoProxy":`Failed via auto-detected local proxy {proxy} ({detail})`,"push.err.autoProxyNoAddr":`Failed via auto-detected local proxy ({detail})`,"push.err.hintDefault":`. Check that the push proxy and server network are reachable`,"push.err.hintDirect":`. Check server network, or set HTTPS_PROXY when starting hearth serve`,"push.err.hintEnv":`. Check that the proxy specified by HTTPS_PROXY is reachable`,"push.err.joiner":`; then `,"push.err.vapidMismatch":`This browser has an outdated push key; toggle "This Device" off and back on to re-subscribe`,"push.err.httpStatus":`Push service returned HTTP {status}`,"embed.notice.blockedTitle":`Embedding blocked by this page`,"embed.notice.blockedDesc":`The target sets X-Frame-Options or CSP, so neither cards nor previews can embed it. Open the app directly, or ask your Agent to build a native widget.`,"embed.notice.unreachableTitle":`Temporarily unavailable`,"embed.notice.unreachableDesc":`Connection timed out or the service did not respond.`,"embed.notice.mixedTitle":`HTTP page blocked`,"embed.notice.mixedDesc":`Home is open over HTTPS, but this page is HTTP so the browser blocks it. Add an HTTPS remote URL for this app to use it here.`,"embed.notice.invalidTitle":`Unable to display`,"embed.notice.invalidDesc":`Embed URL is not a valid http(s) address.`,"embed.notice.noAddressDesc":`{msg}.`,"embed.notice.openApp":`Open App`,"embed.notice.fillHttps":`Set HTTPS URL`,"embed.preview.iframeTitle":`Interactive preview: full target page`,"embed.preview.tag":`Interactive`,"embed.preview.agentActions":`Preview actions`,"embed.preview.moreActions":`More preview actions`,"embed.preview.noCropAddress":`This app has no frameable page URL; set a preview URL in Preview settings first`,"embed.preview.cropForCard":`Frame Region for Card`,"embed.preview.restoreSize":`Restore`,"embed.preview.expandSize":`Expand`,"widget.regionSaved":`Saved to {size} card`,"picker.mode.light":`Light`,"picker.mode.dark":`Dark`,"picker.edge.unset":`Not set`,"picker.edge.gradient":`Gradient · {count} stops`,"picker.scheme.unset":`Unset · Card background fallback`,"picker.scheme.auto":`Auto-sampled`,"picker.scheme.manual":`Manually picked`,"picker.hint.unreadable":`The browser blocks reading colors directly from this page; click "Eyedropper" or a color swatch to set it manually.`,"picker.hint.missingEdges":`Could not sample these edges ({edges}); click a swatch or Eyedropper to set them.`,"picker.hint.autoSampled":`Auto-sampled ({mode} scheme): matching 3 edges will unify all 4; click a swatch or Eyedropper to fine-tune.`,"picker.hint.filledAll":`Filled {hex} across all 4 edges ({mode} scheme).`,"picker.hint.pickedEdge":`Picked {hex} ({mode} scheme · {edge}).`,"picker.hint.eyedropAll":`Picked {hex} and filled all 4 edges ({mode} scheme).`,"picker.hint.setEdge":`Set {hex} ({mode} scheme · {edge}).`,"picker.coordsFree":` · Free`,"picker.engine.moveAll":`Moved to a new region; saving updates all browsers by default so others don't stay on the old crop.`,"picker.engine.fromOther":`Original crop is from {from}; fine-tuning defaults to {current} only without affecting the original browser.`,"picker.engine.adaptedOthers":`Adapted separately for {others}; fine-tuning updates {current} only (re-framing syncs all).`,"picker.engine.unknownOrigin":`Original crop has no recorded browser; fine-tuning defaults to {current} only, preserving the original.`,"picker.bands.tb":`Top/Bottom {px}px`,"picker.bands.lr":`Left/Right {px}px`,"picker.fit.tiny":`Text will be very small. Consider asking your Agent to build a native widget for this size.`,"picker.fit.large":`Heavily enlarged and may look blurry; a larger selection will be sharper.`,"picker.fit.freeBands":`Selection is centered and scaled proportionally; margins are filled with "{fill}".`,"picker.fit.freeExact":`Selection matches the card aspect ratio: fills cleanly with no margins.`,"picker.fit.locked":`Selection matches the card aspect ratio: fills the card edge-to-edge.`,"picker.fill.edge":`Edge color extension`,"picker.fill.card":`Card background`,"picker.blocked.mixed":`This page is HTTP and cannot be opened on an HTTPS home screen (mixed content). Set a remote HTTPS URL for this app and retry.`,"picker.blocked.noUrl":`This app has no frameable page URL. Set a preview URL in Preview settings first.`,"picker.title":`Frame Region · {name} · {size}`,"picker.sizeGroup":`Size`,"picker.sizeTaken":`{size} is already used by another widget; remove it first`,"picker.ratioGroup":`Selection Aspect`,"picker.ratioLock":`Locked`,"picker.ratioFree":`Free`,"picker.fitWidthFree":`Fit Page Width`,"picker.fitWidthLock":`Fit Page Width`,"picker.saveToCard":`Save to Card`,"picker.offscreenAbove":`above`,"picker.offscreenBelow":`below`,"picker.bringToView":`Selection is {dir} · Scroll into view`,"picker.iframeTitle":`Target page`,"picker.pageHeightInfo":`Page height {height}px`,"picker.expandMore":`+ Expand below`,"picker.trimHeight":`Trim extra height`,"picker.help.title":`Controls`,"picker.help.body":`Scroll to browse; drag inside to <b>move</b>; drag corners to <b>scale</b>; drag edge midpoints to <b>resize</b>; drag empty space to <b>re-select</b>. Hold <b>Shift</b> to toggle aspect lock.`,"picker.pageWidth":`Page Width`,"picker.pageWidthPresets":`Page width presets`,"picker.pageWidthHintErr":`Enter an integer between {min} and {max}.`,"picker.pageWidthHint":`Recorded at this width; the card renders at the same width and scales to fit.`,"picker.pageHeight":`Page Height`,"picker.pageHeightPresets":`Page height presets`,"picker.pageHeightHint":`Scrolling down expands the page automatically, or click "+ Expand below" at the bottom.`,"picker.previewScaled":`Live Preview (scaled to {pct}% here; actual size on Home)`,"picker.previewActual":`Live Preview (actual size on Home)`,"picker.cardLabel":`Card`,"picker.scaleLabel":`Scale`,"picker.bandsLabel":`Margins`,"picker.quickFillTitleSys":`Quick-fill margins (click to use system eyedropper)`,"picker.quickFillTitle":`Quick-fill margins`,"picker.engineScopeGroup":`Browser scope`,"picker.engineScopeCurrent":`Update {engine} only`,"picker.engineScopeAll":`Sync all browsers`,"picker.fillTitle":`Margin Fill`,"picker.fillGroup":`Margin fill mode`,"picker.schemesGroup":`Light & dark schemes`,"picker.schemeName":`{mode} scheme`,"picker.schemeCurrentTag":`Editing`,"picker.schemeHint":`System is in {active} mode, editing {active} scheme; if {other} is unset, Home falls back to card background.`,"picker.swatchTitle":`Click to pick solid color`,"picker.swatchAria":`{edge} color`,"picker.eyedropTitleSys":`Click to pick with system eyedropper`,"picker.eyedropTitleInput":`Click to open color picker`,"picker.eyedropLabel":`Eyedropper`,"picker.autoSampleDisabled":`The browser blocks reading colors directly from this page; use Eyedropper or color swatches.`,"picker.autoSampleBtn":`Auto-sample 4 edges ({mode})`,"picker.confirm.title":`Save to both Light & Dark?`,"picker.confirm.descPrefix":`You are editing margin colors for the `,"picker.confirm.descMid":`. Apply to the `,"picker.confirm.overwrite":` (overwrites existing {mode} scheme)`,"picker.confirm.fallback":` (if saving current only, {mode} mode falls back to card background)`,"picker.confirm.onlyCurrent":`Save {mode} Only`,"picker.confirm.both":`Save to Both`,"look.mode.system":`Follow system`,"look.mode.light":`Light`,"look.mode.dark":`Dark`,"look.mode.night":`Night`,"look.card.tonal":`Tonal`,"look.card.raised":`Raised`,"look.card.outline":`Outline`,"look.icon.color":`Color`,"look.icon.mono":`Mono`,"look.flow.horizontal":`Horizontal`,"look.flow.vertical":`Vertical`,"look.bandRows.auto":`Auto`,"look.bandRows.n":`{count} rows`,"look.nightHint":`Night mode is a pure black canvas; selected manually and does not follow system dark mode.`,"look.summary":`{scheme} · {card} · Radius {radius} · Gap {gap}`,"nav.general":`General`,"nav.notify":`Notifications`,"nav.network":`Network & Remote Access`,"nav.diagnostics":`Diagnostics`,"nav.apps":`Apps`,"nav.appFallback":`App`,"nav.spacerTitle":`Replace Spacer with App`,"nav.manualTitle":`Add App Manually`,"diag.status.ok":`OK`,"diag.status.warn":`Warn`,"diag.status.bad":`Error`,"diag.status.off":`N/A`,"general.nameHintWithHost":`Shown at the top-left of Home; defaults to hostname {hostname} when blank`,"general.nameHint":`Shown at the top-left of Home; defaults to hostname when blank`,"parts.sendFailed":`Send failed: {error}`,"dnd.err.empty":`Keep at least one window, or turn off DND`,"dnd.err.incomplete":`Window {index} is missing a start or end time`,"dnd.err.duplicate":`Two windows are identical; edit or remove one`,"preview.orient.auto":`Auto`,"preview.orient.portrait":`Portrait`,"preview.orient.landscape":`Landscape`,"preview.urlProblem":`Enter a full http(s) URL (e.g. http://192.168.1.10:8096/), or hosted preview path /w/{appId}/<name>`,"preview.refused":`This page blocks embedding and cannot be used as a preview`,"preview.mixed":`Home is open over HTTPS, so HTTP pages are blocked by the browser; not saved — enter an HTTPS URL`,"preview.mixedUpgrade":`Home is open over HTTPS, so HTTP pages are blocked by the browser; switch to https before saving`,"addr.lan":`LAN`,"addr.lanHint":`Address reachable directly on your local network`,"addr.unset":`Not set`,"addr.remote":`Remote`,"addr.unexposed":`Not exposed`,"addr.remoteHint":`Tailnet or public remote access URL`,"addr.hearthPort":`Hearth Access Port`,"addr.hearthPortHint":`LAN port assigned by Hearth, forwarded to the local app`,"addr.other":`Other`,"addr.otherN":`Other {n}`,"addr.otherUnusableHint":`Localhost-only or non-routable address (auto-filled during scan/publish)`,"addr.otherUsableHint":`Other available URL for this app (e.g. original HTTP remote URL or merged port address)`,"addr.err.keepOne":`Keep at least one valid address`,"addr.err.invalid":`Invalid URL format; not saved`,"appform.kind.service":`Local Service`,"appform.kind.link":`Link`,"appform.kind.static":`Static Page`,"appform.kind.builtin":`Official`,"appform.source.discovered":`Discovered`,"appform.health.unknown":`Unknown`,"appform.mute.none":`Not muted`,"appform.mute.forever":`Muted until turned off`,"appform.mute.until":`Muted until {time}`,"appform.refresh.none":`Manual refresh only`,"appform.refresh.sec":`Refresh every {count}s`,"appform.refresh.min":`Refresh every {count}m`,"appform.refresh.hour":`Refresh every {count}h`,"appform.refresh.day":`Refresh every {count}d`,"appform.refresh.level":`Refresh {label}`,"appform.widget.page":`Custom Widget Page`,"appform.widget.template":`Structured Template`,"appform.widget.embed":`Page Region`,"appform.hero.widgets":`{count} widget(s)`,"appform.hero.iconOnly":`Icon only`,"appform.hero.previews":`{count} preview page(s)`,"appform.muteStatus.1h":`Muted 1h`,"appform.muteStatus.8h":`Muted 8h`,"appform.muteStatus.forever":`Muted`,"appform.muteStatus.normal":`Active`,"appform.lan.sameHearth":`Same as Hearth`,"appform.lan.noHearth":`Direct (not via Hearth)`,"appform.addressMeta.static":`{kind} · Hosted by Hearth`,"appform.keyHintNone":`None`,"appform.layout.desktopH":`Desktop Horizontal`,"appform.layout.desktopV":`Desktop Vertical`,"appform.layout.phoneV":`Phone Portrait`,"appform.layout.phoneH":`Phone Landscape`,"appform.info.kind":`Kind`,"appform.info.source":`Source`,"appform.info.owner":`Owner`,"appform.info.workdir":`Workdir`,"appform.info.workdirNone":`Not set`,"appform.info.serviceUnit":`Service Unit`,"appform.info.container":`Container`,"appform.info.image":`Image`,"appform.info.process":`Process`,"appform.info.placed":`Home Placement`,"appform.info.createdAt":`Created`,"appform.info.version":`Version`,"appform.info.health":`Health`,"appform.info.checkedAt":` · Checked {time}`,"appform.rotate.title":`Regenerate notification key?`,"appform.rotate.p1Lead":`Takes effect immediately.`,"appform.rotate.p1Rest":` The old key stops working right away — no Hearth restart needed.`,"appform.rotate.p2Lead":`Callers still using the old key will receive 401`,"appform.rotate.p2Rest":`: scripts, cron jobs, Agents, and Bark-compatible integrations until updated to the new key.`,"appform.rotate.p3Lead":`The full new key is shown only once.`,"appform.rotate.p3Rest":` Copy and share it with them now.`,"appform.delete.title":`Delete App`,"appform.delete.body":`Delete "{name}"? All blocks on Home and Hearth remote-access rules for it will be removed, while the app's own files and process remain untouched. You can restore it later from "Add App › Discovered · Unadopted", though widget/integration secrets won't be restored.`,"appform.int.cli":`Local CLI`,"appform.int.local":`Local Data`,"appform.int.heldKey":`Key stored{hint}`,"appform.int.errNameLen":`Name must be 1–40 characters`,"appform.int.errNameChars":`Name cannot contain / ? # \\`,"appform.int.errNoteLen":`Note must be at most 200 characters`,"appform.int.errKind":`Kind must be api, cli, or local`,"appform.int.errCliUrl":`CLI or local data sources should not have an HTTP URL; use the command/path field`,"appform.int.errCliAuth":`CLI or local data sources do not store API auth or keys`,"appform.int.errTarget":`Command or path must be a single line of at most 500 characters`,"appform.int.errApiTarget":`HTTP API integrations must use the URL field, not command/path`,"appform.int.errUrlSecret":`Do not put keys or tokens in the URL; use the key field below`,"appform.int.errUrlInvalid":`URL must be a valid http(s) address`,"appform.int.errAuthHeader":`Enter header name (letters, digits, - or _)`,"appform.int.errAuthQuery":`Enter query parameter name (letters, digits, - or _)`,"appform.int.errKeyLen":`Key is too long (max 2048 bytes)`,"net.ts.connected":`Connected`,"net.ts.notRunning":`Disconnected`,"net.ts.notRunningTitle":`Installed, but not logged in or stopped`,"net.ts.denied":`No Permission`,"net.ts.deniedTitle":`Installed, but current user is not a Tailscale operator`,"net.ts.unconfigured":`Not Configured`,"net.ts.leadConnected":`Connected · {dnsName}`,"net.ts.noHttps":`Connected, but HTTPS certificates are not enabled`,"net.ts.deniedDesc":`Installed, but Hearth lacks permission to read/write its serve config`,"net.ts.unconfiguredDesc":`Cannot reach Tailscale local socket: not installed or not running`,"net.ts.guideDeniedWarn":`Hearth reads and writes serve config via Tailscale's local API; the current user must be an operator`,"net.ts.guideDeniedText":`LAN access is unaffected; existing entries keep working, but Hearth will no longer maintain them.`,"net.ts.guideDeniedFoot":`Set the user running Hearth as operator, then click "Recheck".`,"net.ts.guideNotRunningText":`Once logged in, Hearth exposes itself and published apps to your tailnet.`,"net.ts.guideNotRunningFoot":`Run the command above to log in, then click "Recheck".`,"net.ts.guideUnconfText":`Works fine on LAN without Tailscale. Once configured, Hearth exposes itself and published apps to your tailnet.`,"net.ts.guideUnconfFoot":`After installing and logging in to Tailscale, set the Hearth user as operator and recheck.`,"net.self.manualNote":`This serve entry was added manually; Hearth detects it read-only and will not modify it.`,"net.self.brokenLabel":`No service on target port`,"net.self.brokenTitle":`Entry exists, but no service is listening on the local port it forwards to`,"net.self.brokenManualNote":`Manual serve entry (read-only); verify a service is listening on its target port.`,"net.self.brokenNote":`Ensure Hearth is running and re-expose.`,"net.self.removedLabel":`Entry removed`,"net.self.removedTitle":`This serve entry was manually removed; Hearth will not re-create it automatically`,"net.self.removedNote":`Manually removed entries are not restored automatically.`,"net.self.changedLabel":`Entry target modified`,"net.self.changedNote":`Hearth no longer maintains it; a new entry will be created on another port at next reconcile.`,"net.self.funnelLabel":`Funnel enabled on port`,"net.self.funnelNote":`This port allows Funnel (public internet). Hearth does not require login and will not bind itself here.`,"net.self.pendingLabel":`Pending`,"net.self.pendingTitle":`Will be written on next reconcile (up to 1 minute)`,"net.app.httpDirectNote":`Direct via Tailscale IP (not via tailscale serve).`,"net.app.manualNote":`Exposed via your manual serve entry; Hearth will not modify it.`,"net.app.brokenNote":`Entry exists, but the app is not running.`,"net.app.changedNote":`Hearth no longer maintains this entry.`,"net.app.funnelNote":`Funnel (public internet) is active on port {port}; Hearth did not bind this app there.`,"net.app.autoPendingNote":`Automatically exposed by hearth serve once Tailscale is available.`,"net.pill.exposed":`Exposed`,"net.pill.manualTitle":`Exposed via a serve entry not created by Hearth`,"net.pill.broken":`Unreachable`,"net.pill.brokenTitle":`Entry exists, but the app is not running`,"net.pill.changed":`Modified`,"net.pill.changedTitle":`This entry was modified manually; Hearth no longer maintains it`,"net.pill.removed":`Removed`,"net.pill.funnel":`Not Written`,"net.pill.funnelTitle":`Funnel (public internet) is enabled on this port; Hearth did not write the app here`,"net.pill.noExpose":`Not Exposed`,"net.pill.noExposeTitle":`Not auto-exposed to tailnet; can be exposed manually when needed`,"net.pill.selfTitle":`Official apps are served on Hearth's own address`,"net.pill.external":`External Link`,"net.pill.externalTitle":`External links open their original URL directly`,"net.pill.autoPending":`Pending`,"net.pill.manualPendingTitle":`Link apps require clicking "Expose" manually`,"net.lan.port":`Port {port}`,"net.lan.sameHearth":`Same as Hearth`,"net.appsMetaExposed":`{total} apps · {exposed} exposed to tailnet`,"net.appsMetaTotal":`{total} apps`,"net.appsFootUsable":`LAN ports are assigned by Hearth and forwarded to apps. Only entries created by Hearth are modified in the tailnet column.`,"net.appsFootLan":`LAN ports are assigned by Hearth and forwarded to apps.`,"net.appsFootNoHttps":`{lan} Enable HTTPS certificates to expose published apps to your tailnet.`,"net.appsFootDenied":`{lan} Hearth cannot read Tailscale config right now, so remote addresses are unavailable.`,"net.appsFootUnconf":`{lan} Configure Tailscale to see remote addresses for each app here.`,"net.lanFootnote":`Each app gets its own access port (8500–8599), forwarded by Hearth; open these addresses on your phone.`,"net.banner.deniedTitle":`Hearth lacks Tailscale permission`,"net.banner.deniedDesc":`Remote addresses and app entries will not be maintained automatically`,"net.banner.lanTitle":`LAN devices cannot reach Hearth`,"net.banner.lanDesc":`Currently listening only on {listen}`,"net.banner.funnelTitle":`Hearth remote address not written`,"net.banner.funnelDesc":`Funnel (public internet) is enabled on this port`,"net.banner.removedTitle":`Hearth has no remote address yet`,"net.banner.brokenTitle":`Hearth remote address is unreachable`,"net.listenReachable":`Listening on {listen} · Directly reachable from devices on the same network`,"net.listenLocalOnly":`Listening only on {listen} · LAN devices cannot connect`,"notifySettings.bannerFailed":`Last push failed`,"notifySettings.bannerUnconfTitle":`No device configured for push`,"notifySettings.bannerUnconfDesc":`Notifications stay in Notification Center and won't push to your phone or computer`,"notifySettings.unread":`{count} unread`,"notifySettings.7dCount":`{count} in 7d`,"notifySettings.7dNone":`No notifications in 7d`,"notifySettings.7dUnsent":`None sent in 7d`,"notifySettings.lastSent":`Last sent {time}`,"notifySettings.muteOff":`Off`,"notifySettings.mute1h":`1 hour`,"notifySettings.mute8h":`8 hours`,"notifySettings.muteForever":`Until turned off`,"notifySettings.samplePayload":`{"title":"Backup complete","body":"Took 3 minutes"}`,"notifySettings.barkNoteBefore":`Existing Bark scripts work as-is: point server to `,"notifySettings.barkNoteAfter":` and use the app's notify key as the device key.`,"wrows.tpl.metric":`Metric`,"wrows.tpl.list":`List`,"wrows.tpl.status":`Status`,"wrows.removedSizes":`Removed {sizes} widget`,"wrows.removedPreview":`Removed preview page "{name}"`,"wrows.previewUsed":`Interactive preview only; not shown on home cards`,"wrows.previewUnused":`Preview URL does not point here; Spacebar preview won't show it`,"wrows.lintNone":`No lint result yet`,"wrows.lintNoneHint":`Static check results appear here when a page is registered`,"wrows.lintOk":`Static lint passed`,"wrows.lintBad":`{count} lint finding(s)`,"wrows.lintBadHint":`Static check findings and suggestions are listed below`,"wrows.refresh.60":`Real-time`,"wrows.refresh.300":`Every 5m`,"wrows.refresh.3600":`Every 1h`,"wrows.refresh.21600":`Every 6h`,"wrows.refresh.86400":`Daily`,"wrows.rowMetaEmpty":`1–3 sizes recommended; XL automatically becomes L on phone`,"wrows.rowMetaCrop":`{refresh} · Region {w} × {h}`,"wrows.rowMetaNoCrop":`Region not framed yet`,"wrows.removeBody":`"{name}" is shared across {sizes}; removing it clears widgets for all of those sizes. Board placement stays intact.`,"wrows.dev.desktop":`Desktop`,"wrows.dev.tablet":`Tablet`,"wrows.dev.phone":`Phone`,"wrows.failEmpty":`{dev} blank page`,"wrows.failOverflowX":`horizontal {px}px`,"wrows.failOverflowY":`vertical {px}px`,"wrows.failOverflow":`{dev} overflow ({parts})`,"wrows.measuredNoneHint":`Browser layout check results appear here`,"wrows.measuredStale":`Measured before latest version`,"wrows.measuredStaleHint":`Not re-opened in browser since the page was updated`,"wrows.measuredOverflow":`Layout overflow`,"wrows.measuredEmpty":`Blank page`,"wrows.measuredFail":`Check failed`,"wrows.measuredNone":`Not measured yet`,"wrows.measuredPass":`Measured OK`,"wrows.measuredNoOverflow":`No overflow`,"wrows.checkNone":`No lint or measured result yet`,"wrows.checkNoneHint":`Static lint and browser check results appear here`,"wrows.checkAllPass":`Lint & browser check passed`,"wrows.checkMeasuredPass":`Browser check passed`,"wrows.checkLintPassMeasuredStale":`Lint passed · Measured before latest version`,"wrows.checkLintPassMeasuredFail":`Lint passed · Browser check failed`,"wrows.checkLintPassMeasuredNone":`Lint passed · Not measured yet`,"wrows.checkMeasuredFail":`Browser check failed`,"addrRail.copied":`Copied {label} URL`,"addrRail.copyFail":`Copy failed`,"addrRail.label":`Addresses`,"addrRail.groupAria":`App addresses`,"addrRail.showTitle":`Show {label} URL`,"addrRail.editAria":`Edit {label} URL`,"addrRail.editTitle":`Validates and saves on blur or Enter; Esc to cancel`,"addrRail.clickEditTitle":`Click to edit {label} URL: {url}`,"addrRail.clickCopyTitle":`Click to copy {label} URL: {url}`,"addrRail.copyAria":`Copy {label} URL`,"addrRail.addAria":`Add {label} URL`,"addrRail.unusableNote":`Localhost-only address auto-filled on scan/publish; not reachable from other devices.`,"addrRail.switching":`Switching…`,"addrRail.exposing":`Exposing…`,"addrRail.useHttps":`Switch to https`,"addrRail.exposeTailnet":`Expose to tailnet`,"addrRail.directHttpNote":`Remote URL is currently HTTP; can be upgraded to HTTPS via Tailscale`,"addrRail.exposeNote":`Generate an HTTPS remote URL via Tailscale`,"bark.added":`Added {name}`,"bark.sentTo":`Sent to {device}`,"bark.optional":`Optional`,"bark.desc":`Already using the Bark app? Push there too alongside Web Push`,"bark.collapse":`Collapse`,"bark.addDevice":`Add Device`,"bark.name":`Name`,"bark.nameHint":`Lowercase letters, digits, and - only`,"bark.nameErr":`Use lowercase letters, digits, and - only`,"bark.key":`Device Key`,"bark.keyErr":`Enter only the segment after api.day.app/ in the Bark app`,"bark.server":`Server (optional)`,"bark.serverPlaceholder":`https://api.day.app (or your self-hosted URL)`,"bark.serverErr":`Enter a full http(s) URL`,"bark.moreActions":`More actions`,"bark.sendTest":`Send Test`,"bark.footnote":`Supports self-hosted servers. Agents and pages still send through Hearth's notification API.`,"dnd.multiLabel":`Window {index} {field} time`,"dnd.singleLabel":`DND {field} time`,"dnd.start":`start`,"dnd.end":`end`,"dnd.title":`Do Not Disturb`,"dnd.active":`Active`,"dnd.silencedPill":`{count} silenced`,"dnd.desc":`Silence alerts during quiet hours and deliver a single digest when they end`,"dnd.addWindow":`Add Window`,"dnd.from":`From`,"dnd.to":`to`,"dnd.removeWindow":`Remove window {index}`,"dnd.nowActive":`DND active · ends at {end}`,"dnd.footnote":`Applies to all push outlets and apps.`,"icon.tab.lib":`Library`,"icon.tab.url":`URL`,"icon.tab.upload":`Upload`,"icon.sourceAria":`Icon source`,"icon.agentCreate":`Copy Prompt for Agent`,"icon.restoreDefault":`Reset Default`,"icon.default":`Default`,"icon.searchPlaceholder":`Search icons, e.g. immich`,"icon.notFound":`No icons found`,"icon.use":`Use`,"icon.urlErr":`Enter a full http(s) URL`,"icon.emojiErr":`Enter a single emoji`,"icon.uploadErr":`Image exceeds 64KB; choose a smaller file`,"notifyApps.sentCount":`Sent to {count} device(s)`,"notifyApps.mute":`Mute`,"notifyApps.sendTest":`Send Test Notification`,"notifyApps.openSettings":`Open App Settings`,"notifyApps.testHint":`Test notifications bypass mute and DND`,"notifyApps.activeTitle":`Active Notifiers`,"notifyApps.allTitle":`Apps`,"notifyApps.mutedCount":`{count} muted`,"notifyApps.empty":`No apps yet.`,"notifyApps.hideOthers":`Hide other apps ({count})`,"notifyApps.showOthers":`Show other apps ({count})`,"notifyApps.footnote":`Lists all apps that can send notifications. Muted apps stop pushing, while notifications still appear in Notification Center.`,"notifyPage.methods":`Delivery Methods`,"notifyPage.howTo":`Integration`,"notifyPage.howToDesc":`Web pages, scripts, and Agents all send through Hearth's unified notification API`,"notifyPage.keyHint":`Each app has its own notification key, shown once when published:`,"notifyPage.copyCmd":`Copy Command`,"settings.appDeleted":`This app has been deleted`,"settings.back":`Back`,"diag.copiedCmd":`Command copied`,"diag.report.title":`# Hearth Redacted Diagnostics Report ({time})`,"diag.report.summary":`Overall status: {summary}`,"diag.report.env":`Runtime: version={version} os={os}/{arch} listen={listen} db={db}`,"diag.report.stats":`Counts: apps={apps} widgets={widgets} push_subs={push} bark={bark}`,"diag.report.proxy":`Push proxy: configured={configured} auto_healed={healed}`,"diag.report.none":`none`,"diag.report.checks":`## Checks`,"diag.report.fixPrefix":` | Fix: {hint}`,"diag.report.pushTitle":`## Web Push Probe Results`,"diag.report.recProxy":`Recommended push proxy: {proxy}`,"diag.report.healthTitle":`## Live Health Probe: {probed} total ({up} up, {down} down)`,"diag.proxySaved":`Fixed push proxy set to {proxy}`,"diag.healthProbed":`Probed {probed} app(s): {up} up, {down} down`,"diag.reportCopied":`Redacted diagnostics report copied`,"diag.banner.loading":`Loading diagnostics…`,"diag.banner.ok":`All systems normal; no pending issues`,"diag.banner.issues":`{count} item(s) need attention or fixing`,"diag.banner.checkedAt":`Last checked: {time}`,"diag.banner.healed":` · Push auto-healed via {proxy}`,"diag.banner.checkingDesc":`Checking notifications, containers, ports, apps, and widgets`,"diag.checking":`Checking…`,"diag.refresh":`Refresh`,"diag.copyReport":`Copy Redacted Report`,"diag.section.issues":`Issues & Fixes`,"diag.section.probes":`Active Probes`,"diag.probePush.title":`Web Push Network Probe`,"diag.probePush.desc":`Test direct server connectivity and common local proxies to FCM / Apple / Mozilla push gateways`,"diag.probing":`Probing…`,"diag.probePush.btn":`Probe Push Connectivity`,"diag.probePush.recHint":`Direct FCM unreachable; local proxy `,"diag.probePush.recHintEnd":` can reach the push service`,"diag.probePush.setProxy":`Set as Fixed Proxy`,"diag.probePush.ok":`Reachable · {ms}ms`,"diag.probePush.unreachable":`Unreachable`,"diag.probeHealth.title":`Live App Health Probe`,"diag.probeHealth.desc":`Immediately probe all local service and static app ports without waiting for background polling`,"diag.probeHealth.btn":`Probe App Health Now`,"diag.probeHealth.summary":`Probed {probed} app(s): {up} up, {down} down`,"diag.section.overview":`Healthy & Runtime Overview`,"diag.waitTitle":`Waiting for check`,"diag.waitDesc":`Click Refresh in the top right`,"diag.rt.version":`Version & Platform`,"diag.rt.listenDb":`Listen & Database`,"diag.rt.unrecorded":`Unrecorded`,"diag.rt.scale":`Scale`,"diag.rt.scaleVal":`{apps} apps · {widgets} widgets · {push} Web Push · {bark} Bark`,"diag.rt.proxy":`Push Proxy`,"diag.rt.proxyFixed":`Fixed {proxy}`,"diag.rt.proxyHealed":`Auto-healed {proxy}`,"diag.rt.proxyDirect":`Direct / Env var`,"previewSec.editingBlocked":`Cannot preview while editing`,"previewSec.notOnBoard":`This app is not on the current layout; place it on Home to preview here`,"previewSec.noHttpsRemote":`App exposed, but no HTTPS remote URL was returned`,"previewSec.title":`Preview`,"previewSec.copyAgent":`Copy for Agent`,"previewSec.interactive":`Interactive Preview`,"previewSec.interactiveDesc":`Loads on demand; supports clicking and scrolling inside preview`,"previewSec.openPreview":`Open Preview`,"previewSec.urlLabel":`Preview URL`,"previewSec.urlPlaceholder":`Spacebar preview opens this interactive page when set`,"previewSec.upgrading":`Switching & saving…`,"previewSec.upgradeBtn":`Switch to https & Save`,"previewSec.mixedExtra":`{msg}, or click "Copy for Agent" above to build a same-origin hosted preview page`,"previewSec.hostedBadge":`Hearth Hosted Preview`,"previewSec.hostedHint":`Apps behind login walls can use an Agent with Integration APIs to render an interactive preview`,"previewSec.defaultHint":`When unset, Spacebar preview shows the app card or widget`,"previewSec.orientLabel":`Aspect Orientation`,"previewSec.footnote":`Clicking a home card still opens the app in a new tab; preview does not intercept normal clicks.`,"pushSec.toggleAria":`Receive pushes on this device`,"pushSec.sendFailed":`Send failed: {msg}`,"pushSec.sendFailedRaw":`Send failed: {msg}
Raw error: {raw}`,"pushSec.disabled":`Push disabled on this device`,"pushSec.followGuide":`Follow the instructions in the card before enabling`,"pushSec.promptHint":`Your browser will ask for notification permission; allow to subscribe`,"pushSec.enabled":`Push enabled on this device`,"pushSec.selfTested":`Test notification sent to this device`,"pushSec.deviceTested":`Test notification sent to {name}`,"pushSec.unsubscribed":`Unsubscribed {name}`,"pushSec.defaultBadge":`Default`,"pushSec.desc":`Receive via browser or "Add to Home Screen" PWA without installing another app`,"pushSec.reqsAria":`Web Push requirements`,"pushSec.reqsTitle":`Requirements for Web Push`,"pushSec.reqSecureTitle":`Secure Origin`,"pushSec.reqSecureDesc":`Access via https:// (e.g. Tailscale HTTPS) or local 127.0.0.1 / localhost; plain LAN HTTP does not support Web Push.`,"pushSec.reqDeviceTitle":`Device & Permission`,"pushSec.reqDeviceDesc":`On iPhone / iPad, use Safari "Add to Home Screen" and open from Home; on macOS Safari, "Add to Dock". Allow notifications in browser and OS settings.`,"pushSec.reqNetTitle":`Server Network`,"pushSec.reqNetDesc":`Apple (Safari / iOS) and Microsoft (Edge) push connect directly; Chrome / Android uses Google FCM. On direct timeout, Hearth tries common local proxy ports automatically, though explicit config may still be needed.`,"pushSec.probeNetBtn":`Probe Push Network in Diagnostics`,"pushSec.unsupportedTitle":`Web Push is not supported in this browser`,"pushSec.unsupportedDesc":`Common in in-app browsers like WeChat. Open Hearth in Safari, Chrome, or Edge instead.`,"pushSec.thisDevice":`This Device`,"pushSec.howToEnable":`How to enable`,"pushSec.justDelivered":`Delivered just now`,"pushSec.deniedTitle":`Notification permission was denied; the page cannot prompt again`,"pushSec.deniedDesc":`Allow notifications for Hearth in your browser settings, then return here:`,"pushSec.iosTitle":`On {device}, "Add to Home Screen" first to receive pushes`,"pushSec.iosStep1Ipad":`Tap the Share button next to the address bar`,"pushSec.iosStep1Iphone":`Tap the Share button at the bottom`,"pushSec.iosStep2":`Choose "Add to Home Screen"`,"pushSec.iosStep3":`Open Hearth from your Home Screen`,"pushSec.iosAfter":`Then come back here and turn on "This Device".`,"pushSec.deviceNameAria":`Device name`,"pushSec.nameLenErr":`Name must be 1 to 64 characters`,"pushSec.rename":`Rename`,"pushSec.unsubscribe":`Unsubscribe`,"spacer.gone":`This spacer is no longer on the home screen being edited.`,"spacer.created":`Created "{name}"`,"spacer.introSpacer":`Fill in a name and address to turn this spacer into an app.`,"spacer.introManual":`Fill in a name and address to create an app and add it to Home.`,"spacer.agentTitle":`Build App with AI Agent`,"spacer.agentDesc":`Copy the prompt for your Agent to build, publish, and configure Home widgets automatically`,"spacer.agentBtn":`Copy Prompt to Build App`,"spacer.basicInfo":`Basic Info`,"spacer.name":`Name`,"spacer.nameErr":`Name must be 1–40 characters`,"spacer.icon":`Icon`,"spacer.lanUrl":`LAN URL`,"spacer.lanUrlErr":`Enter a full http(s) URL, e.g. http://192.168.1.10:8096/`,"spacer.remoteUrl":`Remote URL`,"spacer.remoteUrlErr":`Enter a full http(s) URL, e.g. https://example.ts.net/`,"spacer.needOneUrl":`Enter at least one of LAN URL or Remote URL`,"spacer.urlHint":`At least one of LAN or Remote URL is required; Hearth picks automatically based on where you open it`,"spacer.desc":`Description`,"spacer.descPlaceholder":`Brief description of what this app does`,"spacer.previewMeta":`Spacebar / Right-click / Long-press`,"spacer.previewDesc":`Optional; when unset, Spacebar preview shows the app card`,"spacer.previewHint":`Can differ from open URL; if the target blocks embedding, you will be notified on save`,"spacer.creating":`Creating…`,"spacer.createBtn":`Create App`,"int.title":`Data Sources & Integrations`,"int.addSource":`Add Source`,"int.emptyTitle":`None registered`,"int.emptyDesc":`Register upstream HTTP APIs, local CLI commands, or local data files; API keys are held by the server and never written into widget code`,"int.keyEntered":`Key entered`,"int.kindLabel":`Kind`,"int.optApi":`HTTP API (supports proxy & server-held keys)`,"int.optCli":`Local CLI / Script (registry only)`,"int.optLocal":`Local Data / File (registry only)`,"int.namePlaceholderCli":`e.g. yt-dlp or backup-script`,"int.namePlaceholderLocal":`e.g. local-db or health-check`,"int.namePlaceholderApi":`e.g. plex or immich`,"int.urlLabel":`URL`,"int.urlPlaceholder":`https:// or http:// base URL (no ?)`,"int.authKind":`Auth`,"int.authNone":`No key`,"int.authHeader":`Custom header`,"int.authQuery":`URL query param`,"int.headerName":`Header name`,"int.paramName":`Param name`,"int.headerPlaceholder":`e.g. X-Api-Key or X-Plex-Token`,"int.paramPlaceholder":`e.g. X-Plex-Token`,"int.apiKey":`API Key`,"int.keyCreatePlaceholder":`Stored on server only; masked after creation`,"int.keyKeepPlaceholder":`Saved {hint}; leave blank to keep`,"int.keyAction":`Key Action`,"int.clearKey":`Clear saved key ({hint})`,"int.targetCli":`Command / Script`,"int.targetLocal":`Path / Unit`,"int.targetPlaceholderCli":`e.g. yt-dlp or ~/scripts/backup.sh`,"int.targetPlaceholderLocal":`e.g. /var/lib/app/state.db or docker.sock`,"int.footnote":`HTTP API keys are stored only on the server and never appear in prompts, snapshots, or frontend code; hosted widgets access them via a same-origin read-only proxy. Local CLI and data sources are for app registry and cross-session context only.`,"appPage.confirm.rotateBtn":`Regenerate`,"appPage.confirm.removeWidget":`Remove Widget`,"appPage.exposed":`Exposed: {url}`,"appPage.sizeOccupied":`{size} already has a {source} widget; remove it first`,"appPage.noCropAddr":`This app has no frameable URL; set a preview URL in Preview settings first`,"appPage.iconDesc":`Icon library, upload, monogram, or ask Agent to create`,"appPage.iconPromptCopied":`Icon creation prompt copied`,"appPage.descPlaceholder":`Brief description shown in preview`,"appPage.notifyMeta":`Web Push + Bark`,"appPage.notifyTitle":`Notifications & Mute`,"appPage.notifyDesc":`Muted apps stop pushing; notifications still appear in Notification Center`,"appPage.notifyNoteLabel":`Notify Note`,"appPage.notifyNotePlaceholder":`e.g. Alert 1 day before expiry at 20:00 and on expiry day at 09:00`,"appPage.notifyKeyLabel":`Notify Key`,"appPage.notifyKeyHint":`Only the first 4 chars are shown; full value is shown once when generated`,"appPage.infoTitle":`App Info`,"appPage.infoDesc":`App ID, workdir, service unit, runtime, and health`,"appPage.copyAppId":`Copy App ID`,"appPage.deleteDesc":`Removes all blocks on Home and Hearth config without touching the app's own files or process; restore later in "Add App › Discovered · Unadopted"`,"appPage.deleteEditingBlocked":`Cannot delete app while editing Home`,"netPage.copyCmd":`command`,"netPage.kindDiscovered":`Link · Discovered`,"netPage.kindManual":`Link · Manual`,"netPage.copied":`Copied {label}`,"netPage.reexposedSelf":`Re-exposed Hearth: {url}`,"netPage.selfWritten":`Hearth entry written`,"netPage.exposedApp":`Exposed "{name}": {url}`,"netPage.unexposedApp":`Unexposed "{name}"`,"netPage.readError":`Unable to load network status`,"netPage.tailnetFootUsable":`Only serve entries created by Hearth are modified; your manual serve configs are untouched.`,"netPage.tailnetFootUnusable":`Once HTTPS certificates are enabled, Hearth exposes itself and published apps to your tailnet.`,"netPage.recheck":`Recheck`,"netPage.startCmd":`start command`,"netPage.copyStartCmd":`Copy Start Command`,"netPage.reexpose":`Re-expose`,"netPage.remoteTitle":`Remote Access (Tailscale)`,"netPage.checkedAt":`Checked at {time}`,"netPage.httpsCert":`HTTPS Certificate`,"netPage.httpsOk":`Available`,"netPage.httpsOff":`Not Enabled`,"netPage.httpsOffDesc":`Required for https:// remote URLs and Web Push. Enable MagicDNS and HTTPS certificates in Tailscale admin.`,"netPage.remoteAddr":`Remote URL`,"netPage.remoteAfterHttps":`Generated after enabling HTTPS certificates`,"netPage.copyRemote":`Copy remote URL`,"netPage.serveEntries":`serve entries`,"netPage.serveSummary":`{managed} by Hearth · {others} other`,"netPage.serveBroken":`Needs attention: {broken}`,"netPage.lanTitle":`LAN`,"netPage.lanHearthAddr":`Hearth LAN Address`,"netPage.copyLan":`Copy LAN URL`,"netPage.lanFixHint":`Start with a different listen address to allow LAN access`,"netPage.otherAddrs":`Other Addresses`,"netPage.otherAddrsHint":`Addresses may vary across networks; try another if one doesn't open.`,"netPage.portsTitle":`App Access Ports`,"netPage.colApp":`App`,"netPage.colLan":`LAN`,"netPage.colRemote":`Remote (tailnet)`,"netPage.emptyApps":`No apps yet. After publishing or adding apps, their mobile-ready URLs appear here.`,"netPage.expose":`Expose`,"netPage.unexpose":`Unexpose`,"widgetsSec.title":`Widgets`,"widgetsSec.meta":`{configured} / {total} sizes configured`,"widgetsSec.add":`Add`,"widgetsSec.footnote":`Widgets are decoupled from app type; each size is configured independently. Place multiple copies on Home and switch sizes via right-click "Show as".`,"widgetsSec.pickRegionTitle":`Frame Existing Page Region`,"widgetsSec.pickRegionDesc":`Open preview and crop a region; best for low-frequency or daily updates`,"widgetsSec.promptCopied":`Widget prompt copied`,"widgetsSec.askAgentTitle":`Ask Agent to Build Widget`,"widgetsSec.askAgentDesc":`Copy requirements; Agent chooses between structured template or custom page`,"widgetsSec.addNote":`Registers the widget without changing existing board placements; right-click a card → "Show as" to switch sizes.`,"widgetsSec.reloaded":`Reloaded {sizes} widget`,"widgetsSec.sharedNote":`Shared across {sizes}; refresh and removal apply to all of them`,"widgetsSec.source":`Source`,"widgetsSec.embedCropped":`Page region crop · {size}`,"widgetsSec.embedUncropped":`Page region · Not framed yet`,"widgetsSec.page":`Page`,"widgetsSec.refreshAria":`Refresh interval for {size}`,"widgetsSec.lastUpdated":`Last updated: {ago}`,"widgetsSec.fitFor":`Best for`,"widgetsSec.fitForDesc":`Low-frequency or daily updates; Home card shows update time in the bottom right`,"widgetsSec.repick":`Re-frame`,"widgetsSec.refreshNow":`Refresh Now`,"widgetsSec.template":`Template`,"widgetsSec.templateByAgent":`{kind} · Configured by Agent`,"widgetsSec.data":`Data`,"widgetsSec.noDataUrl":`No data URL set`,"widgetsSec.copyEditReq":`Copy Change Request for Agent`,"widgetsSec.widgetPage":`Widget Page`,"widgetsSec.viewWidget":`View Widget`,"widgetsSec.previewUnused":`Preview URL does not point to this page; Spacebar preview won't show it`,"widgetsSec.previewRefreshAria":`Refresh interval for preview page`,"widgetsSec.refreshLabel":`Refresh`,"widgetsSec.checkLabel":`Check`,"widgetsSec.askSameOriginPreview":`Ask Agent for Same-Origin Preview`,"appPage.rotateKey":`Regenerate Key`,"appPage.newKeyOnce":`Shown once only — copy and pass to your page or script`,"appPage.notifyFootnote":`Pages, scripts, and agents use this key to call Hearth's notification endpoint. Regenerating immediately invalidates the old key (callers will receive 401), so confirmation is required.`}};function H(e,t,n=`zh-CN`){let r=et[n]?.[e]??et.en[e]??e;return t?r.replace(/\{([a-zA-Z0-9_]+)\}/g,(e,n)=>Object.prototype.hasOwnProperty.call(t,n)?String(t[n]):e):r}function tt(e,t){let n=Math.max(e.width/t.w,e.height/t.h);return{k:n,tx:-t.x*n,ty:-t.y*n}}function nt(e,t){let n=Math.min(e.width/t.w,e.height/t.h),r=t.w*n,i=t.h*n;return{k:n,left:(e.width-r)/2,top:(e.height-i)/2,width:r,height:i,tx:-t.x*n,ty:-t.y*n}}const rt=e=>Math.round(e*1e3)/1e3;function it(e,t){return{width:e.ref_width,height:e.ref_height,transformOrigin:`0 0`,transform:`translate(${rt(t.tx)}px, ${rt(t.ty)}px) scale(${t.k})`}}function at(e,t){return e?.crops?.[t]??e?.crop??null}function ot(e){let t=e??(typeof navigator<`u`?navigator.userAgent:``);if(t){if(/iPhone|iPad|iPod/i.test(t))return`webkit`;if(/Firefox\//i.test(t))return`gecko`;if(/Chrome\/|Chromium\/|Edg\/|EdgA\/|OPR\//i.test(t))return`chromium`;if(/AppleWebKit\//i.test(t))return`webkit`}}function st(e,t){if(!e)return null;let n=t?e.engines?.[t]:void 0;return n?{...e,ref_width:n.ref_width,ref_height:n.ref_height,x:n.x,y:n.y,w:n.w,h:n.h}:e}function ct(e,t){if(e===void 0)return H(`crop.ago.never`);let n=t-e;return n<6e4?H(`crop.ago.justNow`):n<36e5?H(`crop.ago.minutes`,{count:Math.floor(n/6e4)}):n<864e5?H(`crop.ago.hours`,{count:Math.floor(n/36e5)}):H(`crop.ago.days`,{count:Math.floor(n/864e5)})}const lt=`这个应用没有可以打开的地址`;function ut(e){let t=e.replace(/^\[|\]$/g,``);return t===`localhost`||t===`127.0.0.1`||t===`::1`}function dt(e){let t=e.replace(/^\[|\]$/g,``).toLowerCase();if(t.endsWith(`.ts.net`))return!0;let n=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(t);if(!n)return!1;let r=Number(n[1]),i=Number(n[2]);return r===100&&i>=64&&i<=127}function ft(e){if(!e)return!1;try{return ut(new URL(e).hostname)}catch{return!1}}function pt(e){let t=e.replace(/^\[|\]$/g,``);return t.includes(`:`)?`[${t}]`:t}function mt(e,t){return`${pt(e)}:${t}`}function ht(e,t){if(e.lan_port)return`http://${mt(t,e.lan_port)}/`}function gt(e,t){if(!t)return e;try{let n=new URL(t),r=new URL(e);return new URL(`${n.pathname}${n.search}${n.hash}`,r.origin).href}catch{return e}}function _t(e,t,n=!1,r){let i=()=>{if(!e.id)return{reason:lt};let i=`/apps/${encodeURIComponent(e.id)}/`;return r&&r!==`null`?{url:`${r.replace(/\/+$/,``)}${i}`}:{url:`${n?`https`:`http`}://${pt(t)}${i}`}};if(e.kind===`builtin`&&!e.url&&!e.local_url&&!e.remote_url)return i();let a=n||dt(t);if(e.lan_port&&e.kind===`link`&&e.source===`discovered`&&e.url)return a&&e.remote_url?{url:gt(e.remote_url,e.url)}:{url:e.url};if(e.lan_port){let n=a&&e.remote_url?e.remote_url:ht(e,t);return{url:e.kind===`link`?gt(n,e.url):n}}let o=e.local_url&&!ft(e.local_url)?e.local_url:void 0,s=e.local_url&&ft(e.local_url)&&ut(t)?e.local_url:void 0;return a?e.remote_url?{url:e.remote_url}:o?{url:o}:e.url?{url:e.url}:s?{url:s}:e.kind===`builtin`?i():{reason:lt}:o?{url:o}:e.url&&!e.local_url&&!e.remote_url?{url:e.url}:e.remote_url?{url:e.remote_url}:e.url?{url:e.url}:s?{url:s}:e.kind===`builtin`?i():{reason:lt}}function vt(e){if(!e)return null;try{return new URL(e).origin}catch{return null}}function yt(e){if(!e)return null;try{let t=new URL(e);return t.protocol===`https:`&&t.hostname!==``?t:null}catch{return null}}function bt(e,t,n,r=!1,i,a){let o;if(t.startsWith(`/w/`)){let e=a||(typeof window<`u`?window.location.origin:`${r?`https`:`http`}://${n}`);try{return o=new URL(t,e),{kind:`url`,url:o.href,via:`declared`}}catch{return{kind:`invalid`}}}try{o=new URL(t)}catch{return{kind:`invalid`}}if(o.protocol!==`http:`&&o.protocol!==`https:`)return{kind:`invalid`};if(r){let e=yt(i);if(e)return{kind:`url`,url:e.href,via:`remote`}}if(e.kind===`builtin`&&e.id){let t=`/apps/${encodeURIComponent(e.id)}`,i=`${t}/`;if(o.pathname===t||o.pathname===i||o.pathname.startsWith(i)){let s=_t(e,n,r,a);if(`url`in s){let e=new URL(s.url),n=o.pathname===t?i:o.pathname,a=new URL(`${n}${o.search}${o.hash}`,e.origin);if(r&&a.protocol===`http:`)return{kind:`mixed`,url:a.href};let c=a.origin===o.origin?`declared`:r?`remote`:`lan`;return{kind:`url`,url:a.href,via:c}}}}let s=ht(e,n),c=vt(e.remote_url),l=/* @__PURE__ */ new Set([vt(e.local_url),vt(e.url),vt(s),c]),u=o,d=`declared`;if(l.has(o.origin)){let t=_t(e,n,r);if(`url`in t){let e=new URL(t.url);u=new URL(`${o.pathname}${o.search}${o.hash}`,e.origin),d=u.origin===o.origin?`declared`:u.origin===vt(s)?`lan`:u.origin===c?`remote`:`declared`}}return r&&u.protocol===`http:`?{kind:`mixed`,url:u.href}:{kind:`url`,url:u.href,via:d}}const xt=`allow-scripts allow-forms allow-popups`,St=/^\/apps\/[a-z0-9][a-z0-9-]*\/?$/;function Ct(e,t){if(!e||!/^[a-z][a-z0-9+.-]*:/i.test(e)||/^(about|data|javascript):/i.test(e))return xt;let n;try{n=new URL(e)}catch{return xt}return n.origin===t?St.test(n.pathname)?void 0:xt:`allow-scripts allow-same-origin allow-forms allow-popups`}function wt(e,t){let n=Ct(e,t);return n===void 0?void 0:`${n} allow-modals allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation`}function Tt(e){return e.reason===`x_frame_options`||e.reason===`frame_ancestors`?`blocked`:e.reason===`invalid_url`?`invalid`:e.reason===`unreachable`?`unreachable`:`ok`}const Et=(e,t)=>Array.isArray(e.sizes)&&e.sizes.includes(t);function Dt(e,t){return t===`icon`?null:e.widgets.find(e=>Et(e,t))??null}const Ot=[`xl`,`l`,`m`,`s`];function kt(e,t){for(let n of Ot){if(t&&n===`xl`)continue;let r=Dt(e,n);if(r)return{decl:r,size:n}}return null}const At=e=>(e.source??`page`)===`embed`,jt=(e,t)=>t&&e===`xl`?`l`:e;function Mt(e,t,n){if(t===`icon`)return null;let r=Dt(e,t);if(!r)return null;if(!At(r))return{kind:`page`,decl:r,size:t};if(r.embed?.preview_only===!0)return null;let i=jt(t,n),a=at(r.embed,i);return a?{kind:`embed`,decl:r,size:i,crop:a}:null}function Nt(e,t){if((e.preview_url??``).trim()!==``)return{kind:`embed`};let n=kt({widgets:e.widgets.filter(e=>!At(e))},t);return n?{kind:`widget`,decl:n.decl,size:n.size}:{kind:`card`}}function Pt(e,t,n,r){let i=(e.preview_url??``).trim();if(i===``){if(e.kind===`link`&&e.url)i=e.url;else{let a=_t(e,t,n,r);if(!(`url`in a))return null;i=a.url}}return bt(e,i,t,n,void 0,r)}function Ft(e,t,n){return e===`loading`?H(`common.loading`):e===`failed`?t===void 0?H(`widget.stripFailed`):H(`widget.stripLastOk`,{ago:ct(t,n)}):ct(t,n)}function It(e){return e.icon.type===`emoji`&&e.icon.emoji?e.icon.emoji:[...e.name][0]}function Lt(){if(typeof window>`u`)return!1;let e=window.__hearthMock?.secure;return e===void 0?window.location.protocol===`https:`:e}function Rt(){let[e,t]=(0,c.useState)(()=>typeof matchMedia==`function`&&matchMedia(`(prefers-color-scheme: dark)`).matches);return(0,c.useEffect)(()=>{if(typeof matchMedia!=`function`)return;let e=matchMedia(`(prefers-color-scheme: dark)`),n=()=>t(e.matches);return e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}const zt=[`n`,`s`,`w`,`e`];function Bt(e,t){if(!e)return{};let n=e.schemes;if(n&&(Wt(n.light?.edges)||Wt(n.dark?.edges))){let e=n[t];return e&&Wt(e.edges)?{edges:e.edges,corners:e.corners}:{}}return{edges:e.edges,corners:e.corners}}function Vt(e,t,n,r){if(!e)return`var(--card-2)`;if(e.kind===`flat`)return e.c;if(e.stops.length===0)return`var(--card-2)`;let i=n||e.stops[0].c,a=r||e.stops[e.stops.length-1].c,o=[{p:0,c:i},...e.stops,{p:1,c:a}];return`linear-gradient(to ${t===`x`?`right`:`bottom`}, ${o.map(e=>`${e.c} ${(e.p*100).toFixed(1)}%`).join(`, `)})`}const Ht=e=>`${Math.round(e*100)/100}px`;function Ut(e,t,n,r,i=`edge`){if(i!==`edge`||!n||e.width<=0||e.height<=0)return[];let a=t.left,o=t.top,s=t.width,c=t.height,l=e.width-a-s,u=e.height-o-c,d=.5,f=[],p=(e,t,n,r,i,a)=>{r<=.3||i<=.3||f.push({key:e,left:Ht(t),top:Ht(n),width:Ht(r),height:Ht(i),background:a})},m=e=>e||`var(--card-2)`;return p(`nw`,0,0,a,o,m(r?.nw)),p(`ne`,a+s,0,l,o,m(r?.ne)),p(`sw`,0,o+c,a,u,m(r?.sw)),p(`se`,a+s,o+c,l,u,m(r?.se)),o>.3&&p(`n`,a,0,s,o+d,Vt(n.n,`x`,r?.nw,r?.ne)),u>.3&&p(`s`,a,o+c-d,s,u+d,Vt(n.s,`x`,r?.sw,r?.se)),a>.3&&p(`w`,0,o,a+d,c,Vt(n.w,`y`,r?.nw,r?.sw)),l>.3&&p(`e`,a+s-d,o,l+d,c,Vt(n.e,`y`,r?.ne,r?.se)),f}function Wt(e){return!!e&&zt.some(t=>e[t]!==void 0)}function Gt({mark:e,appName:t,loadedAt:n,situation:r=`ok`,active:i=!0}){let[a,o]=(0,c.useState)(()=>Date.now());return(0,c.useEffect)(()=>{if(!i)return;o(Date.now());let e=window.setInterval(()=>o(Date.now()),6e4);return()=>window.clearInterval(e)},[i]),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`cf-strip`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cf-mark`,"aria-hidden":`true`,children:e}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cf-name`,children:t}),/* @__PURE__ */ (0,l.jsx)(`time`,{className:`cf-time`,dateTime:n===void 0?void 0:new Date(n).toISOString(),children:Ft(r,n,a)})]})}const Kt={reloads:0},qt=/* @__PURE__ */ new Map,Jt=/* @__PURE__ */ new Map,Yt=/* @__PURE__ */ new Map,Xt=/* @__PURE__ */ new Map,Zt=/* @__PURE__ */ new Set;function Qt(){for(let e of Zt)e()}function $t(e){for(let t of Xt.keys())t.startsWith(e)&&Xt.delete(t)}const en=(e,t,n)=>`${e}/${t}/${n}`,tn=(e,t)=>`${e}/${t}`;function nn(e){return Zt.add(e),()=>{Zt.delete(e)}}function rn(e){let t=Xt.get(e);if(t!==void 0)return t;let n=e.indexOf(`/`),r=n>=0?e.indexOf(`/`,n+1):-1,i=n>=0?e.slice(0,n):e,a=r>=0?e.slice(0,r):e,o=qt.get(e),s=(Jt.get(a)??0)+(Yt.get(i)??0);if(o===void 0&&s===0)return Kt;let c={loadedAt:o,reloads:s};return Xt.set(e,c),c}function an(e,t,n,r=Date.now()){let i=en(e,t,n);qt.set(i,r),Xt.delete(i),Qt()}function on(e,t){let n=tn(e,t);Jt.set(n,(Jt.get(n)??0)+1),$t(`${n}/`),Qt()}function sn(e){return e.refresh>0?e.refresh*1e3:null}function cn(e,t,n){return e===null||e<=0?null:t===void 0?e:Math.min(e,Math.max(0,t+e-n))}function ln(e){let[t,n]=(0,c.useState)(()=>typeof IntersectionObserver>`u`),[r,i]=(0,c.useState)(()=>typeof IntersectionObserver>`u`),[a,o]=(0,c.useState)(()=>typeof document>`u`||document.visibilityState===`visible`);return(0,c.useEffect)(()=>{let t=e.current;if(!t||typeof IntersectionObserver>`u`)return;let r=new IntersectionObserver(e=>{let t=e.some(e=>e.isIntersecting);n(t),t&&i(!0)},{rootMargin:`200px`});return r.observe(t),()=>r.disconnect()},[e]),(0,c.useEffect)(()=>{let e=()=>o(document.visibilityState===`visible`);return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),{inView:t,seen:r,active:t&&a}}function un(e){return(0,c.useSyncExternalStore)(nn,()=>rn(e))}function dn({appId:e,name:t,size:n,src:r,crop:i,refresh:a=0,appName:o,mark:s,interactive:u=!1,pageOrigin:d,onLoaded:f}){let p=(0,c.useRef)(null),{width:m,height:h}=ue(p),{seen:g,active:_}=ln(p),v=un(en(e,t,n)),y=typeof window>`u`?void 0:window.__hearthMockEmbed,b=sn({refresh:a}),[x,S]=(0,c.useState)(0),[C,w]=(0,c.useState)(-1),[T,E]=(0,c.useState)(void 0),D=Rt()?`dark`:`light`,O=x+v.reloads;(0,c.useEffect)(()=>{if(!_||b===null||C!==O)return;let e=cn(b,T,Date.now());if(e===null)return;let t=window.setTimeout(()=>S(e=>e+1),e);return()=>window.clearTimeout(t)},[_,b,C,O,T]);let k=(0,c.useMemo)(()=>({width:Math.max(0,m),height:Math.max(0,h-16)}),[m,h]),ee=ot(),A=(0,c.useMemo)(()=>st(i,ee),[i,ee]),j=A!==null&&A.w>0&&A.h>0?A:null,te=j?j.ref_width:Math.round(k.width),M=Ct(y===void 0?r:null,d??window.location.origin),N=(0,c.useMemo)(()=>j?.fit===`contain`?nt(k,j):null,[k,j]),P=(0,c.useMemo)(()=>Bt(j,D),[j,D]),ne=(0,c.useMemo)(()=>N?Ut(k,N,P.edges,P.corners,j?.fill??`edge`):[],[k,N,P.edges,P.corners,j?.fill]),re=j?N?it(j,{k:N.k,tx:N.tx,ty:N.ty}):it(j,tt(k,j)):{width:k.width,height:k.height},ie=g?/* @__PURE__ */ (0,l.jsx)(fn,{appId:e,name:t,refWidth:te,src:r,sandbox:M,title:`${o} · ${t}`,style:re,interactive:u,onLoad:()=>{let r=Date.now();w(O),E(r),an(e,t,n,r),f?.()}},O):null;return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`cf`,ref:p,children:[g&&ne.length>0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`cf-bands`,"aria-hidden":`true`,children:ne.map(e=>/* @__PURE__ */ (0,l.jsx)(`i`,{style:{left:e.left,top:e.top,width:e.width,height:e.height,background:e.background}},e.key))}),g&&(N===null?ie:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`cf-clip`,style:{left:N.left,top:N.top,width:N.width,height:N.height},children:ie})),!u&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`cf-cover`,"aria-hidden":`true`}),g&&C!==O&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`cf-skel`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]}),/* @__PURE__ */ (0,l.jsx)(Gt,{mark:s,appName:o,loadedAt:v.loadedAt,situation:C===O?`ok`:`loading`,active:_})]})}function fn({appId:e,name:t,refWidth:n,src:r,sandbox:i,title:a,style:o,interactive:s,onLoad:u}){let d=typeof window>`u`?void 0:window.__hearthMockEmbed,f=(0,c.useMemo)(()=>d?.(e,t,n),[d,e,t,n]);return/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:s?`cf-page is-interactive`:`cf-page`,style:o,sandbox:i,title:a,tabIndex:-1,src:f===void 0?r:void 0,srcDoc:f,onLoad:u})}const pn={blocked:{title:`该页面不允许被嵌入`,desc:`目标服务设置了 X-Frame-Options 或 CSP，卡片和预览都显示不了。可以打开应用，或者让 Agent 做一个原生组件。`},unreachable:{title:`暂时无法显示`,desc:`连接超时，或者服务没有响应。`},mixed:{title:`HTTP 页面被拦截`,desc:`主屏通过 HTTPS 打开，要嵌入的页面却是 HTTP，浏览器不会加载它。给这个应用填一个 HTTPS 远程地址后，卡片会改用那个地址。`},invalid:{title:`无法显示`,desc:`嵌入地址不是有效的 http(s) 地址。`},"no-address":{title:`无法显示`,desc:`这个应用没有可以打开的地址。`}},mn=[`layout.changed`,`theme.changed`,`change.recorded`,`apps.changed`,`notifications.changed`,`candidates.changed`,`snapshots.changed`,`ping`];function hn(e,t){try{return{type:e,data:JSON.parse(t)}}catch{return null}}const gn=6e4;function _n(e,t=1e3,n=3e4){return Math.min(n,t*2**Math.max(0,Math.floor(e)))}function vn(){return{now:()=>Date.now(),setTimeout:(e,t)=>window.setTimeout(e,t),clearTimeout:e=>window.clearTimeout(e),doc:document,win:window}}function yn(e,t=`/api/events`,n=vn()){let{now:r,doc:i,win:a}=n,o=null,s=null,c=null,l=0,u=r(),d=!1,f=!1,p=`open`,m=t=>{p!==t&&(p=t,e.onState?.(t))},h=()=>{s!==null&&n.clearTimeout(s),s=null},g=()=>{c!==null&&n.clearTimeout(c),c=null},_=e=>{s=n.setTimeout(v,e)};function v(){if(s=null,d)return;let e=r()-u;e>=6e4?S():_(gn-e)}let y=()=>{f=!0,h(),m(`down`)};function b(){let i=new a.EventSource(t);o=i,i.onopen=()=>{o===i&&(u=r(),l=0,m(`open`),f&&(f=!1,e.onReconnect?.()),h(),_(gn))},i.onerror=()=>{if(o===i&&(y(),i.readyState===2&&c===null&&!d)){let e=_n(l++);c=n.setTimeout(()=>{c=null,S()},e)}};for(let t of mn)i.addEventListener(t,n=>{if(o!==i)return;u=r();let a=hn(t,n.data);a&&e.onEvent(a)})}function x(){o?.close(),o=null,h(),g()}function S(){d||(x(),y(),u=r(),b(),_(gn))}let C=()=>{i.visibilityState===`visible`&&S()},w=e=>{e.persisted&&S()},T=()=>S();return b(),_(gn),i.addEventListener(`visibilitychange`,C),a.addEventListener(`pageshow`,w),a.addEventListener(`online`,T),()=>{d=!0,x(),i.removeEventListener(`visibilitychange`,C),a.removeEventListener(`pageshow`,w),a.removeEventListener(`online`,T)}}let U={boot:`loading`,error:null,connection:`open`,siteName:`Hearth`,apps:[],layout:null,theme:null,themeNotice:null,unread:0,dnd:{enabled:!1,windows:[{start:`00:30`,end:`07:30`}]},barkDevices:[],localBaseUrl:``,remote:{mode:`local`,url:``},notifications:[],selectedKey:null,scrollLeft:0,searchQuery:``,editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,bellOpen:!1,bellSeenAtOpen:0,previewAppId:null,contextMenu:null,settingsPage:null,toast:null};const bn=/* @__PURE__ */ new Set;let xn=null,Sn=!1,Cn=0,wn=null;const Tn=`请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。
我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：
`,En=e=>`请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。\n我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：\n我想找一个「${e}」相关的网页或小工具。\n`;function W(){return U}function G(e){U={...U,...e};for(let e of[...bn])e()}function K(e){let[t,n]=(0,c.useState)(()=>e(U));return(0,c.useEffect)(()=>{let t=()=>n(e(U));return bn.add(t),t(),()=>{bn.delete(t)}},[]),t}function q(e,t=3e3){let n=++Cn;G({toast:{id:n,text:e}}),wn!==null&&window.clearTimeout(wn),wn=window.setTimeout(()=>{U.toast?.id===n&&G({toast:null})},t)}function J(e){return e.map(e=>({...e}))}function Dn(e=null){G({editing:!0,editDraft:J(U.layout?.items??[]),undoStack:[],redoStack:[],sidePanel:e,bellOpen:!1,previewAppId:null,contextMenu:null,searchQuery:``})}function On(e){U.editing&&U.editDraft&&G({undoStack:[...U.undoStack.slice(-49),J(U.editDraft)],redoStack:[],editDraft:J(e)})}function kn(){if(!U.editing||!U.editDraft||U.undoStack.length===0)return;let e=U.undoStack[U.undoStack.length-1];G({undoStack:U.undoStack.slice(0,-1),redoStack:[...U.redoStack,J(U.editDraft)],editDraft:J(e)})}function An(){if(!U.editing||!U.editDraft||U.redoStack.length===0)return;let e=U.redoStack[U.redoStack.length-1];G({redoStack:U.redoStack.slice(0,-1),undoStack:[...U.undoStack,J(U.editDraft)],editDraft:J(e)})}function jn(e){if(!U.editing||!U.editDraft)return;let t=Ie(U.editDraft,e,!1);t?(On(t),q(`已补空重排`)):q(`当前主屏已紧密排布，没有可消除的空隙`)}async function Mn(){if(U.editing&&U.editDraft&&!U.savingLayout){G({savingLayout:!0});try{G({layout:await C.saveLayout(U.editDraft,{base_version:U.layout?.version,hidden:U.layout?.hidden}),editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,contextMenu:null}),q(`主屏布局已保存`)}catch(e){G({savingLayout:!1});let t=e instanceof Error?e.message:String(e);e instanceof x&&(e.code===`layout_conflict`||e.status===409)||t.includes(`conflict`)||t.includes(`409`)?(q(`布局保存冲突，正在重新加载…`,4500),Y()):q(`保存布局失败：${t}`)}}}function Nn(){G({editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,contextMenu:null})}async function Y(){try{let e=await C.boot();G({boot:`ready`,error:null,siteName:e.site?.name||`Hearth`,apps:e.apps||[],layout:e.layout,theme:e.theme,themeNotice:e.theme_notice??null,unread:Number(e.unread||0),dnd:e.dnd||U.dnd,barkDevices:e.bark_devices||[],localBaseUrl:e.local_base_url||``,remote:e.remote||{mode:`local`,url:``}})}catch(e){G({boot:U.boot===`ready`?`ready`:`error`,error:e instanceof Error?e.message:String(e)})}}async function Pn(){try{let e=await C.recentNotifications(50);G({notifications:e.items,unread:e.unread})}catch{}}async function Fn(){G({bellOpen:!0,contextMenu:null});try{let e=await C.recentNotifications(50);G({notifications:e.items,unread:e.unread,bellSeenAtOpen:e.seen_up_to});let t=e.items.reduce((e,t)=>Math.max(e,t.id),0);t>0&&(e.unread>0||t>e.seen_up_to)&&G({unread:(await C.markSeen(t)).unread})}catch{}}function In(){Sn||(Sn=!0,Y(),xn=yn({onEvent(e){let t=e.type,n=e.data||{},r=t===`change.recorded`&&n.kind===`settings`;if(t===`apps.changed`||t===`layout.changed`||t===`theme.changed`||t===`settings.changed`||r)Y();else if(t===`notifications.changed`){let e=n;typeof e.unread==`number`&&G({unread:e.unread}),e.dnd&&G({dnd:e.dnd}),e.bark_changed&&Y(),Pn()}},onReconnect(){Y(),U.bellOpen&&Pn()},onState(e){G({connection:e})}},`${p}/api/events`))}function Ln(){xn&&=(xn(),null),wn!==null&&(window.clearTimeout(wn),wn=null),Sn=!1}function Rn(e){let t=e.local_url||e.url;t?window.open(t,`_blank`,`noopener,noreferrer`):q(`这个网页暂无可打开的地址`)}const zn={blocked:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`5`,width:`16`,height:`14`,rx:`2.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9.5 9.5l5 5M14.5 9.5l-5 5`})]}),unreachable:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 12a8 8 0 0 1 14.5-4.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M18.5 4v4.5H14`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 12a8 8 0 0 1-14.5 4.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M5.5 20v-4.5H10`})]}),mixed:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`5`,y:`10.5`,width:`14`,height:`9.5`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 14.5v2.5`})]}),invalid:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 7H8a5 5 0 0 0 0 10h2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 7h2a5 5 0 0 1 0 10h-2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]}),"no-address":/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 7H8a5 5 0 0 0 0 10h2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 7h2a5 5 0 0 1 0 10h-2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]})};function Bn({kind:e,actions:t}){let n=pn[e];return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`ec-notice`,"data-kind":e,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ec-ic`,"aria-hidden":`true`,children:zn[e]}),/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`ec-tx`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{className:`ec-t`,children:n.title}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ec-d`,children:n.desc})]}),t!=null&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ec-ac`,children:t})]})}function Vn(e,t){let n={act:`open`,label:`打开应用`,primary:!1};switch(e){case`unreachable`:return t?[{act:`retry`,label:`重试`,primary:!0},n]:[n];case`mixed`:return[{...n,primary:!0},{act:`https`,label:`填 HTTPS 地址`,primary:!1}];case`blocked`:return[{...n,primary:!0}];default:return[n]}}function Hn({app:e,kind:t,onRetry:n}){let r={retry:()=>n?.(),open:()=>{let t=e.local_url||e.url;t?window.open(t,`_blank`,`noopener,noreferrer`):q(`这个应用没有可以打开的地址`)},https:()=>G({previewAppId:null,settingsPage:{kind:`app`,appId:e.id}})},i=e=>t=>{t.stopPropagation(),e()};return/* @__PURE__ */ (0,l.jsx)(l.Fragment,{children:Vn(t,n!==void 0).map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:e.primary?`btn pri`:`btn`,onClick:i(r[e.act]),children:e.label},e.act))})}const Un=/* @__PURE__ */ new Map,Wn=(e,t,n)=>`${e}/${t}@${n}`;function Gn(e,t,n){let r=Wn(e,t,n),i=Un.get(r);if(i&&Date.now()-i.at<6e5)return i.promise;let a={at:Date.now(),promise:Promise.resolve(`unknown`)};return a.promise=C.embedCheck(e,t).then(e=>(a.value=Tt(e),a.value),()=>`unknown`),Un.set(r,a),a.promise}function Kn(e,t,n){let r=Un.get(Wn(e,t,n));return r&&Date.now()-r.at<6e5?r.value:void 0}function qn(e,t){let n=`${e}/${t}@`;for(let e of[...Un.keys()])e.startsWith(n)&&Un.delete(e)}function Jn(e,t,n,r,i=0){let[a,o]=(0,c.useState)(()=>({url:null})),s=a.url===n?a.verdict:n===null?void 0:Kn(e,t,n);return(0,c.useEffect)(()=>{if(n===null)return;let i=!0,a=()=>{Gn(e,t,n).then(e=>{i&&o({url:n,verdict:e})})};a();let s=r?window.setInterval(a,6e5):0;return()=>{i=!1,s!==0&&window.clearInterval(s)}},[e,t,n,r,i]),s}function Yn(){let e=K(e=>e.remote),t=typeof window<`u`?window.location.hostname:`127.0.0.1`;if(e.mode===`remote`&&e.url)try{t=new URL(e.url).hostname}catch{}let n=typeof window<`u`?window.location.origin:``;return{hostname:t,origin:n,pageOrigin:n}}function Xn(e){let t=e.formal,n=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},r=e.icon?.glyph||{char:[...e.name||e.id][0]||`?`,light:{bg:n.bgLight,fg:n.fgLight},dark:{bg:n.bgDark,fg:n.fgDark}},i={type:`glyph`,...e.icon||{},glyph:r};return{id:e.id,name:e.name,description:e.description,kind:t?.kind||e.kind||`link`,source:e.source||`manual`,url:t?.url||e.external_url||void 0,local_url:t?.local_url||void 0,remote_url:t?.remote_url||void 0,alt_urls:t?.alt_urls||void 0,lan_port:t?.lan_port||void 0,icon:i,widgets:e.widgets||[],preview_url:e.preview_url||void 0,preview_orientation:e.preview_orientation||`auto`}}const Zn=15e3;function Qn({app:e,decl:t,size:n,crop:r,editing:i}){let a=(0,c.useRef)(null),{active:o}=ln(a),s=Yn(),u=K(e=>e.localBaseUrl),d=Xn(e),[f,p]=(0,c.useState)(0),m=bt(d,t.embed?.url??``,s.hostname,Lt(),t.embed?.remote_url,s.origin),h=Jn(e.id,t.name,m.kind===`url`?m.url:null,o,f),g=()=>{qn(e.id,t.name),on(e.id,t.name),p(e=>e+1)},_=m.kind===`mixed`?`mixed`:m.kind===`invalid`?`invalid`:h===`blocked`?`blocked`:null,v=_===null&&m.kind===`url`?b(m.url,u)??m.url:``;return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec`,ref:a,"data-embed":_??`page`,children:_===null?/* @__PURE__ */ (0,l.jsx)($n,{app:e,decl:t,size:n,crop:r,src:v,active:o,pending:h===void 0,mark:It(d),noticeActions:i?void 0:/* @__PURE__ */ (0,l.jsx)(Hn,{app:e,kind:`unreachable`,onRetry:g})},`${v}:${f}`):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec-body`,children:/* @__PURE__ */ (0,l.jsx)(Bn,{kind:_,actions:i?void 0:/* @__PURE__ */ (0,l.jsx)(Hn,{app:e,kind:_})})}),/* @__PURE__ */ (0,l.jsx)(Gt,{mark:It(d),appName:e.name,situation:`failed`,active:o})]})})}function $n({app:e,decl:t,size:n,crop:r,src:i,active:a,pending:o,mark:s,noticeActions:u}){let d=un(en(e.id,t.name,n)),f=sn(t),[p,m]=(0,c.useState)(null),h=p===d.reloads,g=(0,c.useRef)(null),_=(0,c.useRef)(0);return(0,c.useEffect)(()=>{if(!a||h)return;let e=g.current?.reloads===d.reloads?g.current.at:void 0,t=e===void 0?Zn:f===null?null:(cn(f,e,Date.now())??0)+Zn;if(t===null)return;let n=d.reloads;return _.current=window.setTimeout(()=>m(n),t),()=>window.clearTimeout(_.current)},[a,h,f,d.reloads]),h?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec-body`,children:/* @__PURE__ */ (0,l.jsx)(Bn,{kind:`unreachable`,actions:u})}),/* @__PURE__ */ (0,l.jsx)(Gt,{mark:s,appName:e.name,loadedAt:d.loadedAt,situation:`failed`,active:a})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(dn,{appId:e.id,name:t.name,size:n,src:i,crop:r,refresh:t.refresh,appName:e.name,mark:s,onLoaded:()=>{let e=Date.now(),t=d.reloads;g.current={reloads:t,at:e},window.clearTimeout(_.current),f!==null&&a&&(_.current=window.setTimeout(()=>m(t),f+Zn))}}),o&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`ec-wait`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]})]})}const er={cols:4,rows:2},tr=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),nr=tr?`⌘`:`Ctrl+`,rr=tr?`⇧`:`Shift+`;function ir({size:e=22}){return/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:e,height:e,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinejoin:`round`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z`,fill:`#D9581A`})]})}const ar=()=>/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 5v14M5 12h14`})}),or=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10.5 4.5 12 8.5l4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M17.5 14v6M14.5 17h6`})]}),sr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 14a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 10a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 0 0 6.4 6.4L13 17.4`})]}),cr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`13.5`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.5 19.5 14 14M14 18.5V14h4.5`})]}),lr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9 14 4 9l5-5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 0 11H11`})]}),ur=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m15 14 5-5-5-5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 9H9.5a5.5 5.5 0 0 0 0 11H13`})]});var dr=class extends c.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t`,style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:6,padding:12,textAlign:`center`},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:12,fontWeight:600},children:this.props.appName}),/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:11,color:`var(--t3)`},children:`卡片渲染异常`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,style:{height:24,fontSize:11,padding:`0 8px`},onClick:()=>this.setState({hasError:!1}),children:`重试`})]}):this.props.children}};function fr(e){let t=(e.widgets||[]).find(e=>e.as_preview);if(t)return{decl:t,size:`l`};for(let t of[`xl`,`l`,`m`,`s`]){let n=(e.widgets||[]).find(e=>Array.isArray(e.sizes)&&e.sizes.includes(t));if(n)return{decl:n,size:t}}return null}function pr(){let e=W().layout?.grid??{cols:12,band_rows:6},t=ce().bandRows;return t>0?{...e,band_rows:t}:e}function mr({app:e,decl:t,size:n,mode:r,themeVersion:i,interactive:a=!1}){let o=(0,c.useRef)(null),[s,u]=(0,c.useState)({width:0,height:0}),[d,f]=(0,c.useState)(!1),[p,h]=(0,c.useState)(0),g=t.source===`page`;(0,c.useEffect)(()=>{let e=o.current;if(!g||!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(e=>{let t=e[0]?.contentRect;t&&u(e=>e.width===t.width&&e.height===t.height?e:{width:t.width,height:t.height})});return t.observe(e),()=>t.disconnect()},[g]),(0,c.useEffect)(()=>{let e=Number(t.refresh||0);if(!Number.isFinite(e)||e<5)return;let n=window.setInterval(()=>{document.visibilityState===`visible`&&h(e=>e+1)},e*1e3);return()=>window.clearInterval(n)},[t.refresh]);let _=`${m}/w/${encodeURIComponent(e.id)}/${encodeURIComponent(t.name)}?size=${n}&device=desktop&mode=${r}&v=${i}${p>0?`&r=${p}`:``}${a?`&ctx=preview`:``}`,v=g?$e(n,s):null;return(0,c.useEffect)(()=>{f(!1)},[_]),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`wf`,ref:o,children:[_&&/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:d?`wf-frame loaded`:`wf-frame`,style:{colorScheme:r===`light`?`light`:`dark`,...v},sandbox:a?`allow-scripts allow-popups allow-popups-to-escape-sandbox`:`allow-scripts`,referrerPolicy:`no-referrer`,loading:a?void 0:`lazy`,title:`${e.name} widget`,tabIndex:-1,src:_,onLoad:()=>f(!0)}),!a&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`wf-cover`,"aria-hidden":`true`}),!d&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`wf-skel`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]})]})}function hr({app:e}){let[t,n]=(0,c.useState)(!1),r=K(e=>e.localBaseUrl);(0,c.useEffect)(()=>n(!1),[e.icon_url]);let i=e.icon;if(i?.type===`builtin`&&i.builtin&&gr[i.builtin])return/* @__PURE__ */ (0,l.jsx)(`span`,{className:`builtin-icon`,"data-builtin":i.builtin,"aria-hidden":`true`,children:/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,children:gr[i.builtin]})});if(i?.emoji&&(i.type===`emoji`||t))return/* @__PURE__ */ (0,l.jsx)(`span`,{className:`emoji`,"aria-hidden":`true`,children:i.emoji});let a=b(e.icon_url,r)??e.icon_url;if(a&&!t)return/* @__PURE__ */ (0,l.jsx)(`img`,{src:a,alt:``,loading:`lazy`,onError:()=>n(!0)});let o=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},s=i?.glyph?.char||(e.name||e.id).trim().slice(0,2).toUpperCase();return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":i?.glyph?.light.bg||o.bgLight,"--mg-fg-l":i?.glyph?.light.fg||o.fgLight,"--mg-bg-d":i?.glyph?.dark.bg||o.bgDark,"--mg-fg-d":i?.glyph?.dark.fg||o.fgDark},children:s})}const gr={system:/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`12`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M7 20h10M12 16v4`}),/* @__PURE__ */ (0,l.jsx)(`path`,{className:`acc`,d:`M7 12l2-3 2 2 2-4 2 3`})]}),containers:/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{className:`acc`,x:`7.5`,y:`3`,width:`9`,height:`8`,rx:`1.6`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`13`,width:`8.5`,height:`8`,rx:`1.6`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`12.5`,y:`13`,width:`8.5`,height:`8`,rx:`1.6`})]})};function _r({mode:e,onStartAgentSession:t}){let n=(0,c.useRef)(null),r=(0,c.useRef)(null),i=(0,c.useRef)(null),a=(0,c.useRef)(0),o=K(e=>e.boot),s=K(e=>e.error),u=K(e=>e.connection),d=K(e=>e.siteName),f=K(e=>e.apps),p=K(e=>e.layout),m=K(e=>e.theme),h=K(e=>e.unread),g=K(e=>e.bellOpen),_=K(e=>e.remote),v=K(e=>e.selectedKey),y=K(e=>e.scrollLeft),b=K(e=>e.searchQuery),x=K(e=>e.editing),S=K(e=>e.savingLayout),C=K(e=>e.editDraft),w=K(e=>e.undoStack.length),T=K(e=>e.redoStack.length),E=K(e=>e.sidePanel),[D,O]=(0,c.useState)({width:960,height:640}),[k,A]=(0,c.useState)({left:!1,right:!1}),[j,te]=(0,c.useState)(null),[M,N]=(0,c.useState)(null),[ae,oe]=(0,c.useState)(null);(0,c.useLayoutEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{let t=e.clientWidth,n=e.clientHeight;t>0&&n>0&&O(e=>e.width===t&&e.height===n?e:{width:t,height:n})};if(t(),typeof ResizeObserver>`u`)return;let r=new ResizeObserver(t);return r.observe(e),()=>r.disconnect()},[o]),(0,c.useLayoutEffect)(()=>{let e=r.current;e&&y>0&&(e.scrollLeft=y)},[o]);let se=m?.params.gap??12,ce=m?.params.band_rows??0,ue=m?.version??1,de=(0,c.useMemo)(()=>ee(p?.items,!1),[p?.items]),F=(0,c.useMemo)(()=>P({cls:`desktop`,id:`desktop-horizontal`,vp:D,gap:se,bandRows:ce,minBandRows:de,frame:{top:60,bottom:0}}),[D,se,ce,de]),I=(0,c.useMemo)(()=>({cols:F.cols,band_rows:F.bandRows}),[F.cols,F.bandRows]),me=(0,c.useMemo)(()=>new Map(f.map(e=>[e.id,e])),[f]),he=x?ae??C??[]:p?.items??[],R=x?``:b.trim().toLowerCase(),z=(0,c.useMemo)(()=>R?he.filter(e=>{if(e.kind===`spacer`)return!1;let t=e.app_id?me.get(e.app_id):void 0;return t?t.name.toLowerCase().includes(R)||t.id.toLowerCase().includes(R)||(t.description||``).toLowerCase().includes(R):!1}):he,[he,R,me]),ge=(0,c.useMemo)(()=>L(z,I,!1),[z,I]),_e=z.length?re(ge):er,B=fe(F,x?{cols:Math.max(_e.cols+4,F.cols),rows:_e.rows}:_e),be=pe(F,B),xe=(0,c.useMemo)(()=>Xe(B.cols,F.cell,F.gap,F.padLeft),[B.cols,F.cell,F.gap,F.padLeft]),Se=(0,c.useMemo)(()=>ne({key:`empty`,x:0,y:0,w:er.cols,h:er.rows},F),[F]);(0,c.useLayoutEffect)(()=>{le({cell:F.cell,gap:F.gap,cols:F.cols,bandRows:F.bandRows,originLeft:F.padLeft,originTop:8,scroller:r.current})},[F.cell,F.gap,F.cols,F.bandRows,F.padLeft]),(0,c.useEffect)(()=>()=>{le(ie),window.clearTimeout(a.current)},[]);let V=()=>{let e=r.current;if(!e)return;G({scrollLeft:e.scrollLeft}),A(qe(e.scrollLeft,e.clientWidth,e.scrollWidth));let t=Je(e.scrollLeft,e.clientWidth,e.scrollWidth,160);te(t.visible?{left:t.left,width:t.width}:null)};(0,c.useEffect)(()=>{V()},[B.width,D.width,E]);let Ce=e=>{let t=r.current;if(!t)return;let n=Ke({deltaX:e.deltaX,deltaY:e.deltaY,deltaMode:e.deltaMode,shiftKey:e.shiftKey},t.clientWidth);n!==null&&n!==0&&(t.setAttribute(`data-wheeling`,``),window.clearTimeout(a.current),a.current=window.setTimeout(()=>r.current?.removeAttribute(`data-wheeling`),220),t.scrollLeft+=n,V())},we=e=>{let t=r.current;if(!t)return;let n=e.currentTarget.getBoundingClientRect();t.scrollTo({left:Ye(e.clientX-n.left,t.clientWidth,t.scrollWidth,n.width),behavior:`smooth`})},Te=(e,t,a,o)=>{if(!x||e.button!==0||e.target?.closest(`.del`))return;let s=J(W().editDraft??[]),c=s.findIndex(e=>e.key===t.key);if(c<0)return;let l=e.currentTarget.getBoundingClientRect(),u=e.clientX,d=e.clientY,f=u-l.left,p=d-l.top,m=F.cell+F.gap,h=!1,g=s,_=``,v=0,y=u,b=d,S=()=>{let e=n.current?.getBoundingClientRect(),r=i.current?.getBoundingClientRect();if(!e||!r)return;N({key:t.key,label:a,width:o.width,height:o.height,left:y-f-e.left,top:b-p-e.top});let l=y-f-r.left,u=b-p-r.top,d=Math.max(0,Math.round(l/m)),h=Math.max(0,Math.round(u/m)),v=`${d},${h}`;v!==_&&(_=v,g=ye(s,I,c,d,h,!1),oe(g))},C=()=>{let e=r.current;if(e&&h){let t=e.getBoundingClientRect();y>t.right-60?(e.scrollLeft+=12,V(),S()):y<t.left+60&&e.scrollLeft>0&&(e.scrollLeft=Math.max(0,e.scrollLeft-12),V(),S())}v=requestAnimationFrame(C)},w=e=>{if(y=e.clientX,b=e.clientY,!h){if(Math.hypot(e.clientX-u,e.clientY-d)<5)return;h=!0,G({contextMenu:null,selectedKey:t.app_id||t.key}),v=requestAnimationFrame(C)}S()},T=()=>{window.removeEventListener(`pointermove`,w),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,T),v&&cancelAnimationFrame(v),N(null),oe(null),h&&_&&On(g)};window.addEventListener(`pointermove`,w),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,T)},Ee=e=>{On(ve(W().editDraft??[],e))},De=e=>{G({sidePanel:E===e?null:e,contextMenu:null})},Oe=()=>{t(Tn)};return/* @__PURE__ */ (0,l.jsxs)(`main`,{ref:n,className:`home`,"data-flow":`horizontal`,"data-layout":`desktop-horizontal`,style:{"--bleed":`8px`},children:[/* @__PURE__ */ (0,l.jsx)(`header`,{className:`home-head`,style:{paddingTop:F.padTop,paddingLeft:F.padLeft,paddingRight:F.padRight},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`top`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`brand`,children:[/* @__PURE__ */ (0,l.jsx)(ir,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`host`,children:d}),u===`down`&&/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`conn`,role:`status`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{className:`dot warn`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`conn-t`,children:`连接中断，正在重试`})]})]}),!x&&f.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`search`,style:{maxWidth:280},children:[/* @__PURE__ */ (0,l.jsx)(We,{}),/* @__PURE__ */ (0,l.jsx)(`input`,{type:`search`,"data-hearth-search":`true`,placeholder:`搜索网页…`,"aria-label":`搜索网页`,value:b,onChange:e=>G({searchQuery:e.target.value}),style:{flex:1,minWidth:0,border:0,background:`transparent`,color:`var(--t1)`,font:`inherit`,outline:`none`}}),b?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,"aria-label":`清空搜索`,onClick:()=>G({searchQuery:``}),style:{fontSize:12,color:`var(--t3)`},children:`×`}):/* @__PURE__ */ (0,l.jsx)(`kbd`,{children:`/`})]}),x?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`tb ed-tb`,"data-hearth-edit-toolbar":`true`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn ed-add`,"aria-pressed":E===`add`,onClick:()=>De(`add`),children:[/* @__PURE__ */ (0,l.jsx)(ar,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ed-txt`,children:`添加应用`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn ed-compact`,title:`消除空隙，按当前顺序紧密排布`,disabled:S,onClick:()=>jn(I),children:[/* @__PURE__ */ (0,l.jsx)(cr,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ed-txt`,children:`补空`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,"aria-pressed":E===`appearance`,onClick:()=>De(`appearance`),children:`外观`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib ed-ib`,"aria-label":`撤销`,title:`撤销（${nr}Z）`,disabled:w===0||S,onClick:kn,children:/* @__PURE__ */ (0,l.jsx)(lr,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib ed-ib`,"aria-label":`重做`,title:`重做（${rr}${nr}Z）`,disabled:T===0||S,onClick:An,children:/* @__PURE__ */ (0,l.jsx)(ur,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,disabled:S,onClick:Nn,children:`取消`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,"data-hearth-action":`commit-edit`,disabled:S,onClick:()=>void Mn(),children:S?`保存中…`:`完成`})]}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`tb`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`tb-expand-btn connect-formal-btn`,"data-hearth-action":`connect-formal`,"aria-label":_.mode===`remote`?`正式版连接设置`:`连接到正式版`,title:_.mode===`remote`?`正式版连接设置`:`连接到正式版`,onClick:()=>G({settingsPage:{kind:`connection`},bellOpen:!1,contextMenu:null}),children:[/* @__PURE__ */ (0,l.jsx)(sr,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`tb-expand-lbl`,children:_.mode===`remote`?`已连接正式版`:`连接到正式版`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`tb-expand-btn agent-create-btn`,"data-hearth-action":`create-widget`,"aria-label":`让 Agent 建网页 / 组件`,title:`让 Agent 建网页 / 组件`,onClick:Oe,children:[/* @__PURE__ */ (0,l.jsx)(or,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`tb-expand-lbl`,children:`让 Agent 建网页 / 组件`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`ib`,"data-bell-toggle":!0,"aria-label":`通知中心`,title:`通知中心`,"aria-expanded":g,onClick:()=>g?G({bellOpen:!1}):void Fn(),children:[/* @__PURE__ */ (0,l.jsx)(Ve,{}),h>0&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`n`,children:h>99?`99+`:h})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib`,"data-settings":!0,"aria-label":`设置`,title:`设置`,onClick:()=>G({settingsPage:{kind:`appearance`},bellOpen:!1,contextMenu:null}),children:/* @__PURE__ */ (0,l.jsx)(He,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib`,"data-hearth-action":`enter-edit`,"aria-label":`编辑主屏`,title:`编辑主屏`,disabled:o!==`ready`,onClick:()=>Dn(null),children:/* @__PURE__ */ (0,l.jsx)(Ue,{})})]})]})}),o===`error`?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`boot-error`,role:`alert`,children:[/* @__PURE__ */ (0,l.jsx)(`h1`,{children:`无法加载 Hearth 主屏`}),/* @__PURE__ */ (0,l.jsx)(`p`,{children:s||`后端服务未就绪`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:()=>void Y(),children:`重试`})]}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`scroll-wrap`,style:F.boardLead?{marginTop:F.boardLead-8}:void 0,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{ref:r,className:`scroller`,style:{scrollPaddingLeft:F.padLeft},"data-fade-left":k.left?``:void 0,"data-fade-right":k.right?``:void 0,onScroll:V,onWheel:Ce,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`canvas`,style:{width:be.width,height:be.height},children:[xe.map((e,t)=>/* @__PURE__ */ (0,l.jsx)(`span`,{className:`snap`,style:{left:e}},t)),/* @__PURE__ */ (0,l.jsx)(`div`,{ref:i,className:`board`,"data-hearth-board":`true`,style:{width:B.width,height:B.height,marginLeft:F.padLeft,marginTop:8,"--cell":`${F.cell}px`,"--g":`${F.gap}px`},children:z.length===0&&o===`ready`&&!x?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot empty`,style:{transform:`translate(${Se.left}px, ${Se.top}px)`,width:Se.width,height:Se.height},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`t w`,children:R?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`没有找到匹配的网页`}),/* @__PURE__ */ (0,l.jsxs)(`p`,{children:[`关键词「`,b,`」未命中任何卡片。`]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`acts`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,"data-hearth-action":`create-for-search`,title:`让 Agent 开发一个“${b.trim()}”`,onClick:()=>{let e=b.trim();G({searchQuery:``}),t(En(e))},children:`让 Agent 开发一个“${b.trim().length>18?`${b.trim().slice(0,18)}…`:b.trim()}”`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({searchQuery:``}),children:`清空搜索`})]})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`欢迎来到 DSH Hearth`}),/* @__PURE__ */ (0,l.jsx)(`p`,{children:`把 DSH Agent 写的本机小工具、手动登记的网页与 Bark 通知收进同一块可自由拖拽的横向主屏。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`acts`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:Oe,children:`让 Agent 创建网页`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>Dn(`add`),children:`手动添加网页`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({settingsPage:{kind:`notify`}}),children:`配置 Bark 通知`})]})]})})}):ge.map((t,r)=>{let i=z[r];if(!i)return null;let a=ne(t,F),o=M?.key===i.key;if(i.kind===`spacer`)return x?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot spacer${o?` drag`:``}`,"data-key":i.key,"data-hearth-spacer":i.key,onPointerDown:e=>Te(e,i,`留白块`,a),style:{position:`absolute`,transform:`translate(${a.left}px, ${a.top}px)`,width:a.width,height:a.height},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t spacer-box`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`del`,"aria-label":`移除留白块`,title:`移除留白块`,onClick:e=>{e.stopPropagation(),Ee(i.key)},children:`−`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`sp-add`,"aria-label":`添加应用`,title:`添加应用`,onClick:e=>{e.stopPropagation(),De(`add`)},children:/* @__PURE__ */ (0,l.jsx)(`span`,{"aria-hidden":`true`,children:`＋`})})]})},i.key):null;let s=i.app_id?me.get(i.app_id):void 0;if(!s)return null;let c=Mt(Xn(s),i.size,!1),u=c?c.decl:null,d=v===s.id,f=Math.round(Math.min(a.width,a.height)*.4);return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot${o?` drag`:``}`,"data-key":i.key,"data-hearth-tile":s.id,"data-grid-x":t.x,"data-grid-y":t.y,onPointerDown:x?e=>Te(e,i,s.name,a):void 0,style:{position:`absolute`,transform:`translate(${a.left}px, ${a.top}px)`,width:a.width,height:a.height},children:/* @__PURE__ */ (0,l.jsx)(dr,{appName:s.name,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t${c?` wgt`:i.size===`icon`?` icon`:` fb`}${d?` sel`:``}`,role:`button`,tabIndex:0,"aria-label":`${s.name}${x?`（拖动调整位置）`:`（点击在浏览器打开）`}`,onMouseEnter:()=>{M||G({selectedKey:s.id})},onFocus:()=>G({selectedKey:s.id}),onKeyDown:e=>{e.key===`Enter`&&!x&&(e.preventDefault(),Rn(s))},onClick:()=>{x?G({selectedKey:s.id}):Rn(s)},onContextMenu:e=>{e.preventDefault();let t=n.current,r=t?.getBoundingClientRect(),a=r?e.clientX-r.left:e.clientX,o=r?e.clientY-r.top:e.clientY;G({selectedKey:s.id,bellOpen:!1,contextMenu:{itemKey:i.key,appId:s.id,x:a,y:o,maxW:t?.clientWidth||960,maxH:t?.clientHeight||640}})},style:{cursor:x?`grab`:`pointer`,overflow:x?`visible`:`hidden`},children:[x&&/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`del`,"aria-label":`将 ${s.name} 移出主屏`,title:`移出主屏（可在「添加应用」里放回）`,onClick:e=>{e.stopPropagation(),Ee(i.key)},children:`−`}),c?.kind===`embed`?/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:`100%`,height:`100%`,borderRadius:`var(--r)`,overflow:`hidden`,position:`relative`},children:/* @__PURE__ */ (0,l.jsx)(Qn,{app:s,decl:c.decl,size:c.size,crop:c.crop,editing:x})}):c?.kind===`page`?/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:`100%`,height:`100%`,borderRadius:`var(--r)`,overflow:`hidden`,position:`relative`},children:/* @__PURE__ */ (0,l.jsx)(mr,{app:s,decl:u,size:c.size,mode:e,themeVersion:ue})}):i.size===`icon`?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`logo`,children:/* @__PURE__ */ (0,l.jsx)(hr,{app:s})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`lbl`,children:s.name})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`logo`,style:{width:f,height:f,"--fb-logo":`${f}px`},children:/* @__PURE__ */ (0,l.jsx)(hr,{app:s})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`lbl`,children:s.name})]})]})})},i.key)})})]})}),j&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pos`,onClick:we,title:`点击跳转到对应位置`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`thumb`,style:{left:j.left,width:j.width}})})]}),M&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`drag-ghost up`,style:{position:`absolute`,width:M.width,height:M.height,transform:`translate(${M.left}px, ${M.top}px) scale(1.03)`},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`t`,style:{display:`grid`,placeItems:`center`,background:`var(--card)`,border:`2px solid var(--accent)`,fontSize:14,fontWeight:600,color:`var(--t1)`},children:M.label})})]})}const X=(e,t)=>/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,...t,children:e}),vr=()=>X(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 6l12 12M18 6 6 18`})),yr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 1 1 10 0v3.2c0 .5.2 1 .6 1.4L19 17h-4z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20a2 2 0 0 0 4 0`})]}),br=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),xr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18`})]})),Sr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 3v5h5`})]})),Cr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`8`,cy:`15`,r:`4`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m11 12 8-8M17 5l2 2M14.5 7.5 17 10`})]})),wr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`4`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`14`,y:`4`,width:`6`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`14`,width:`6`,height:`6`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`13`,y:`14`,width:`7`,height:`6`,rx:`1.5`})]})),Tr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`7`,y:`2.5`,width:`10`,height:`19`,rx:`2.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M11 18.5h2`})]})),Er=()=>X(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z`})),Dr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 0 1 .6-2.4M10.3 6.3A5 5 0 0 1 17 11v3.2c0 .5.2 1 .6 1.4L19 17`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20a2 2 0 0 0 4 0`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]})),Or=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`9`,y:`9`,width:`11`,height:`11`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M5 15V6a2 2 0 0 1 2-2h9`})]})),kr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 4h6v6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 4 11 13`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4`})]})),Ar=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 7h16`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 11v6M14 11v6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9 7V4h6v3`})]})),jr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 5v6h-6`})]})),Mr=()=>X(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m4 12 16-7-5 15-3.5-5.5zM11.5 14.5 20 5`})),Nr=[{value:`system`,get label(){return H(`look.mode.system`)}},{value:`light`,get label(){return H(`look.mode.light`)}},{value:`dark`,get label(){return H(`look.mode.dark`)}},{value:`night`,get label(){return H(`look.mode.night`)}}],Pr=[{value:`tonal`,get label(){return H(`look.card.tonal`)}},{value:`raised`,get label(){return H(`look.card.raised`)}},{value:`outline`,get label(){return H(`look.card.outline`)}}],Fr=[{value:`color`,get label(){return H(`look.icon.color`)}},{value:`mono`,get label(){return H(`look.icon.mono`)}}],Ir=[{value:0,get label(){return H(`look.bandRows.auto`)}},{value:4,get label(){return H(`look.bandRows.n`,{count:4})}},{value:5,get label(){return H(`look.bandRows.n`,{count:5})}},{value:6,get label(){return H(`look.bandRows.n`,{count:6})}},{value:7,get label(){return H(`look.bandRows.n`,{count:7})}},{value:8,get label(){return H(`look.bandRows.n`,{count:8})}}];function Lr(e,t,n){let r=e.trim();if(!/^\d+$/.test(r))return null;let i=Number(r);return i>=t&&i<=n?i:null}function Z({title:e,right:t,meta:n}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sec-hd`,children:[/* @__PURE__ */ (0,l.jsx)(`h3`,{children:e}),t===void 0?n===void 0?null:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-m`,children:n}):/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-rt`,children:t})]})}function Rr({children:e}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-vv`,children:e})}function Q({icon:e,title:t,pill:n,desc:r,right:i,plain:a,end:o}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:o?`st-lead end`:i===void 0?`st-lead noact`:`st-lead`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:a?`st-ic28 plain`:`st-ic28`,children:e}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tt`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:t}),n]}),r!==void 0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:r})]}),i]})}function zr({title:e,pill:t,desc:n,right:r}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-dev`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tt`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:e}),t]}),n!==void 0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:n})]}),r]})}function Br({on:e,label:t,disabled:n,onToggle:r}){return/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-tgl`,role:`switch`,"aria-checked":e,"aria-label":t,disabled:n,onClick:r})}function Vr({children:e}){return/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-fn`,children:e})}const Hr={min:8,max:32,presets:[12,20,28]},Ur={min:8,max:24,presets:[12,16,20]},Wr=[{id:`icon`,label:`图标`},{id:`s`,label:`S`},{id:`m`,label:`M`},{id:`l`,label:`L`},{id:`xl`,label:`XL`}];function Gr(){let e=K(e=>e.theme),[t,n]=(0,c.useState)(null);if(!e)return/* @__PURE__ */ (0,l.jsx)(`p`,{className:`pn-note`,children:`正在加载…`});let r=e.params,i=e.palettes.filter(e=>e.kind===`scheme`),a=e.palettes.filter(e=>e.kind===`neutral`),o=async e=>{try{await C.updateTheme(e),await Y(),n(null)}catch(e){let t=e instanceof Error?e.message:String(e);n(t),q(`保存主题失败：${t}`)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-form`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`模式`}),/* @__PURE__ */ (0,l.jsx)($,{label:`模式`,value:r.mode,options:Nr.map(e=>({value:e.value,label:e.value===`system`?`跟随 DSH`:e.label})),onPick:e=>void o({mode:e})}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-note`,children:`夜间是纯黑画布，手动选择，不随系统切换。`})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`配色`}),/* @__PURE__ */ (0,l.jsx)(Kr,{label:`配色`,value:r.scheme,options:i.map(e=>({value:e.id,label:e.name,palette:e})),onPick:e=>void o({scheme:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`中性色`}),/* @__PURE__ */ (0,l.jsx)(Kr,{label:`中性色`,value:r.neutral,options:[{value:`auto`,label:`随方案`},...a.map(e=>({value:e.id,label:e.name,palette:e}))],onPick:e=>void o({neutral:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`卡片`}),/* @__PURE__ */ (0,l.jsx)($,{label:`卡片`,value:r.card,options:Pr,onPick:e=>void o({card:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`圆角`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-row`,children:[/* @__PURE__ */ (0,l.jsx)($,{label:`圆角`,value:String(r.radius),options:Hr.presets.map(e=>({value:String(e),label:String(e)})),onPick:e=>void o({radius:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(qr,{label:`圆角（像素）`,value:r.radius,min:Hr.min,max:Hr.max,onCommit:e=>void o({radius:e})})]})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`间距`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-row`,children:[/* @__PURE__ */ (0,l.jsx)($,{label:`间距`,value:String(r.gap),options:Ur.presets.map(e=>({value:String(e),label:String(e)})),onPick:e=>void o({gap:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(qr,{label:`间距（像素）`,value:r.gap,min:Ur.min,max:Ur.max,onCommit:e=>void o({gap:e})})]})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`图标`}),/* @__PURE__ */ (0,l.jsx)($,{label:`图标风格`,value:r.icons,options:Fr,onPick:e=>void o({icons:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`横向行数`}),/* @__PURE__ */ (0,l.jsx)($,{label:`横向行数`,value:String(r.band_rows??0),options:Ir.map(e=>({value:String(e.value),label:e.label})),onPick:e=>void o({band_rows:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-note`,children:`自适应按面板高度取 6 行或 4 行；已保存的卡片落在第 7–8 行时取 8 行。`})]}),t&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-error`,role:`alert`,children:/* @__PURE__ */ (0,l.jsx)(`b`,{children:t})})]})}function $({label:e,value:t,options:n,onPick:r}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":e,children:n.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e.value===t,onClick:()=>r(e.value),children:e.label},e.value))})}function Kr({label:e,value:t,options:n,onPick:r}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-sw`,role:`radiogroup`,"aria-label":e,children:n.map(e=>/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":e.value===t,onClick:()=>r(e.value),children:[/* @__PURE__ */ (0,l.jsx)(`i`,{"aria-hidden":`true`,children:e.palette?.swatch?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`b`,{style:{background:e.palette.swatch.light}}),/* @__PURE__ */ (0,l.jsx)(`b`,{style:{background:e.palette.swatch.dark}})]}):/* @__PURE__ */ (0,l.jsx)(`b`,{className:`pn-auto`})}),e.label]},e.value))})}function qr({label:e,value:t,min:n,max:r,onCommit:i}){let[a,o]=(0,c.useState)(null),s=(0,c.useRef)(0);(0,c.useEffect)(()=>()=>window.clearTimeout(s.current),[]);let u=e=>{window.clearTimeout(s.current);let a=Lr(e,n,r);a!==null&&a!==t&&i(a)},d=a!==null&&a.trim()!==``&&Lr(a,n,r)===null;return/* @__PURE__ */ (0,l.jsxs)(`label`,{className:`pn-num`,children:[/* @__PURE__ */ (0,l.jsx)(`input`,{type:`number`,inputMode:`numeric`,"aria-label":e,"aria-invalid":d||void 0,min:n,max:r,step:1,value:a??String(t),onChange:e=>{let t=e.target.value;o(t),window.clearTimeout(s.current),s.current=window.setTimeout(()=>u(t),300)},onKeyDown:e=>{e.key===`Enter`&&a!==null&&u(a)},onBlur:()=>{a!==null&&u(a),o(null)}}),/* @__PURE__ */ (0,l.jsxs)(`span`,{className:d?`pn-range bad`:`pn-range`,children:[n,`–`,r]})]})}function Jr({app:e}){let t=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},n=(e.name||e.id).trim().slice(0,2).toUpperCase();return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":t.bgLight,"--mg-fg-l":t.fgLight,"--mg-bg-d":t.bgDark,"--mg-fg-d":t.fgDark},children:n})}function Yr({onStartAgentSession:e}){let t=K(e=>e.settingsPage),n=K(e=>e.apps),r=K(e=>e.siteName),i=K(e=>e.barkDevices),a=K(e=>e.dnd),o=K(e=>e.localBaseUrl),s=K(e=>e.remote);if(!t)return null;let c=()=>G({settingsPage:null}),u=t.kind===`app`&&n.find(e=>e.id===t.appId)||null,d=t.kind===`appearance`?`通用`:t.kind===`notify`?`通知`:t.kind===`connection`?`连接正式版 Hearth`:u?u.name:`网页不存在`;return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-scrim`,role:`presentation`,onClick:c,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st`,role:`dialog`,"aria-modal":`true`,"aria-label":`DSH Hearth 设置`,onClick:e=>e.stopPropagation(),children:[/* @__PURE__ */ (0,l.jsxs)(`nav`,{className:`st-side`,"aria-label":`设置分组`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-side-head`,children:/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`设置`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-grp`,children:`Hearth`}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`appearance`?`page`:void 0,onClick:()=>G({settingsPage:{kind:`appearance`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(br,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`通用与外观`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`notify`?`page`:void 0,onClick:()=>G({settingsPage:{kind:`notify`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(yr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`通知与 Bark`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`connection`?`page`:void 0,onClick:()=>G({settingsPage:{kind:`connection`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(xr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`连接正式版`})]}),n.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-grp`,children:[`已托管网页 (`,n.length,`)`]}),n.map(e=>/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`app`&&t.appId===e.id?`page`:void 0,onClick:()=>G({settingsPage:{kind:`app`,appId:e.id}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:e.kind===`link`?/* @__PURE__ */ (0,l.jsx)(xr,{}):/* @__PURE__ */ (0,l.jsx)(Sr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:e.name})]},e.id))]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`st-main`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-head`,children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:d}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-hbtn`,"aria-label":`关闭设置`,title:`关闭`,onClick:c,children:/* @__PURE__ */ (0,l.jsx)(vr,{})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-body`,children:[t.kind===`appearance`&&/* @__PURE__ */ (0,l.jsx)(Xr,{siteName:r}),t.kind===`notify`&&/* @__PURE__ */ (0,l.jsx)(Zr,{barkDevices:i,dnd:a,apps:n}),t.kind===`connection`&&/* @__PURE__ */ (0,l.jsx)($r,{remote:s,onStartAgentSession:e}),t.kind===`app`&&u&&/* @__PURE__ */ (0,l.jsx)(Qr,{app:u,localBaseUrl:o,onStartAgentSession:e,onDeleted:()=>G({settingsPage:{kind:`appearance`}})}),t.kind===`app`&&!u&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-rowb`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tx`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tt`,children:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:`该网页已被删除`})})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>G({settingsPage:{kind:`appearance`}}),children:`返回通用设置`})]})})]})]})]})})}function Xr({siteName:e}){let[t,n]=(0,c.useState)(e);(0,c.useEffect)(()=>n(e),[e]);let r=K(e=>e.remote.mode===`remote`),i=async()=>{let n=t.trim();if(n&&n!==e)try{await C.updateSite({name:n}),await Y(),q(`已保存`)}catch(e){q(`保存失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`主屏`,meta:`失焦或回车保存`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card st-form`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-site-name`,children:`主屏名称`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-site-name`,className:`st-inp`,value:t,maxLength:r?40:48,onChange:e=>n(e.target.value),onBlur:()=>void i(),onKeyDown:e=>{e.key===`Enter`&&i()}})})]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`外观`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{G({settingsPage:null}),Dn(`appearance`)},children:`在主屏旁实时调整`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,style:{padding:`14px 16px`},children:/* @__PURE__ */ (0,l.jsx)(Gr,{})})]})]})}function Zr({barkDevices:e,dnd:t,apps:n}){let[r,i]=(0,c.useState)(e.length===0),[a,o]=(0,c.useState)(``),[s,u]=(0,c.useState)(``),[d,f]=(0,c.useState)(`https://api.day.app`),[p,m]=(0,c.useState)(!1),[h,g]=(0,c.useState)(`00:30`),[_,v]=(0,c.useState)(`07:30`),y=async e=>{if(e.preventDefault(),!a.trim()||!s.trim())q(`请填写设备名称和 Bark Device Key`);else{m(!0);try{await C.addBarkDevice({name:a.trim(),key:s.trim(),server:d.trim()||`https://api.day.app`}),o(``),u(``),i(!1),await Y(),q(`已添加 Bark 设备（密钥只写不读）`)}catch(e){q(`添加失败：${e instanceof Error?e.message:String(e)}`)}finally{m(!1)}}},b=async e=>{m(!0);try{let t=e?await C.testBarkOne(e):await C.testBarkAll();if(t.length===0)q(`请先添加至少一台 Bark 设备`);else{let n=t.filter(e=>!e.ok);n.length===0?q(e?`已发送到 ${e}`:`Bark 测试推送成功（${t.length} 台设备）`):q(`发送失败：${n.map(e=>`${e.device}: ${e.error}`).join(`；`)}`,5e3)}}catch(e){q(`测试失败：${e instanceof Error?e.message:String(e)}`)}finally{m(!1)}},x=async e=>{try{await C.removeBarkDevice(e),await Y(),q(`已移除 ${e}`)}catch(e){q(`移除失败：${e instanceof Error?e.message:String(e)}`)}},S=async e=>{try{await C.setDnd(e),await Y()}catch(e){q(`保存免打扰失败：${e instanceof Error?e.message:String(e)}`)}},w=()=>{!/^\d{2}:\d{2}$/.test(h)||!/^\d{2}:\d{2}$/.test(_)?q(`请使用 HH:MM 格式`):S({enabled:t.enabled,windows:[...t.windows,{start:h,end:_}]})},T=e=>{S({enabled:t.enabled,windows:t.windows.filter((t,n)=>n!==e)})},E=async(e,t)=>{let n=t===null?null:t===-1?41024448e5:Date.now()+t*3600*1e3;try{await C.muteApp(e,n),await Y()}catch(e){q(`静音操作失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`推送通道`,right:e.length>0?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:p,onClick:()=>void b(),children:`测试全部`}):void 0}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(Tr,{}),title:`Bark`,pill:e.length>0?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[e.length,` 台设备`]}):/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:`未配置`}),desc:`通过官方 api.day.app 或自建 Bark 服务器推送到手机`,right:/* @__PURE__ */ (0,l.jsx)(Rr,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,"aria-expanded":r,onClick:()=>i(e=>!e),children:r?`收起`:`添加设备`})})}),e.map(e=>/* @__PURE__ */ (0,l.jsx)(zr,{title:e.name,desc:`${e.server} · Key ${e.key_hint}`,right:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:p,onClick:()=>void b(e.name),children:`测试`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,onClick:()=>void x(e.name),children:`移除`})]})},e.name)),r&&/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void y(e),className:`st-pform`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-name`,children:`设备名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-name`,className:`st-inp`,placeholder:`例如：我的 iPhone`,value:a,onChange:e=>o(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-key`,children:`Device Key（只写不读）`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-key`,className:`st-inp`,type:`password`,placeholder:`粘贴 Bark Key`,value:s,onChange:e=>u(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld st-wide`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-srv`,children:`服务器地址`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-srv`,className:`st-inp`,placeholder:`https://api.day.app`,value:d,onChange:e=>f(e.target.value)})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-actions`,children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,disabled:p,children:`保存设备`})})]})]}),/* @__PURE__ */ (0,l.jsx)(Vr,{children:`所有网页发出的通知（非免打扰且未静音时）都会同时推往已配置的 Bark 设备。`})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`免打扰时段`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(Er,{}),title:`夜间或专注免打扰`,desc:`时段内通知照常记入站内中心与角标，但暂停 Bark 手机推送`,end:!0,right:/* @__PURE__ */ (0,l.jsx)(Rr,{children:/* @__PURE__ */ (0,l.jsx)(Br,{on:t.enabled,label:`启用免打扰`,onToggle:()=>void S({...t,enabled:!t.enabled})})})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub`,children:[t.windows.map((e,t)=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-win`,children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-times`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-code`,children:e.start}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`至`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-code`,children:e.end})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-ibtn`,"aria-label":`删除时段`,onClick:()=>T(t),children:/* @__PURE__ */ (0,l.jsx)(Ar,{})})]},`${e.start}-${e.end}-${t}`)),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-win`,style:{marginTop:t.windows.length?12:0},children:[/* @__PURE__ */ (0,l.jsx)(`input`,{type:`time`,className:`st-inp tin`,"aria-label":`开始时间`,value:h,onChange:e=>g(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-times`,children:`至`}),/* @__PURE__ */ (0,l.jsx)(`input`,{type:`time`,className:`st-inp tin`,"aria-label":`结束时间`,value:_,onChange:e=>v(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:w,children:`添加时段`})]})]})]}),/* @__PURE__ */ (0,l.jsx)(Vr,{children:`支持跨午夜时段（如 23:00 至 07:30），最多 12 个时段。`})]}),n.length>0&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`按网页静音`,meta:`${n.length} 个网页`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:n.map(e=>{let t=!!(e.muted_until&&e.muted_until>Date.now());return/* @__PURE__ */ (0,l.jsx)(Q,{icon:t?/* @__PURE__ */ (0,l.jsx)(Dr,{}):/* @__PURE__ */ (0,l.jsx)(Jr,{app:e}),plain:!t,title:e.name,pill:t?/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill warn`,children:`已静音`}):void 0,desc:t?`该网页的通知不触发 Bark 推送`:`正常推送`,right:/* @__PURE__ */ (0,l.jsx)(Rr,{children:t?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void E(e.id,null),children:`取消静音`}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,1),children:`1 小时`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,8),children:`8 小时`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,-1),children:`永久`})]})})},e.id)})})]})]})}function Qr({app:e,localBaseUrl:t,onStartAgentSession:n,onDeleted:r}){let i=K(e=>e.remote),[a,o]=(0,c.useState)(null);(0,c.useEffect)(()=>{if(o(null),i.mode!==`remote`||e.origin!==`formal`)return;let t=!0;return C.getApp(e.id).then(e=>{t&&o(e)}).catch(()=>{}),()=>{t=!1}},[e.id,i.mode,e.updated_at]);let s=a||e,u=i.mode===`remote`&&s.origin===`formal`&&!s.local_only,[d,f]=(0,c.useState)(s.name),[p,m]=(0,c.useState)(s.description),[h,g]=(0,c.useState)(s.workdir),[_,v]=(0,c.useState)(s.size),[y,b]=(0,c.useState)(s.notify_note),[x,S]=(0,c.useState)(s.external_url||``),[w,T]=(0,c.useState)(s.icon_url||``),[E,D]=(0,c.useState)(s.integrations.length===0),[O,k]=(0,c.useState)(``),[ee,A]=(0,c.useState)(``),[j,te]=(0,c.useState)(`Authorization`),[M,N]=(0,c.useState)(`Bearer `),[P,ne]=(0,c.useState)(``),[re,ie]=(0,c.useState)(null),[ae,oe]=(0,c.useState)(null);(0,c.useEffect)(()=>{f(s.name),m(s.description),g(s.workdir),v(s.size),b(s.notify_note),S(s.external_url||``),T(s.icon_url||``),ie(null),D(s.integrations.length===0)},[s.id]);let se=async()=>{try{await C.updateApp(s.id,{name:d,description:p,workdir:h,size:_,notify_note:y,icon_url:w,...s.kind===`link`?{external_url:x}:{}}),await Y(),q(`网页档案已保存`)}catch(e){q(`保存失败：${e instanceof Error?e.message:String(e)}`)}},ce=async e=>{if(e.preventDefault(),!O.trim())q(`请填写数据源名称`);else try{await C.saveIntegration(s.id,{name:O.trim(),kind:`api`,base_url:ee.trim(),auth_header:j.trim()||`Authorization`,auth_prefix:M,secret:P.trim()||void 0}),k(``),A(``),ne(``),D(!1),await Y(),q(`数据源已保存（密钥只写不读）`)}catch(e){q(`保存数据源失败：${e instanceof Error?e.message:String(e)}`)}},le=async e=>{try{await C.deleteIntegration(s.id,e),await Y(),q(`已删除数据源「${e}」`)}catch(e){q(`删除失败：${e instanceof Error?e.message:String(e)}`)}},ue=async()=>{if(window.confirm(u?`将在正式版上重新生成这个应用的通知密钥（旧密钥立即作废），插件会保存新密钥供 hearth_notify 使用。确定继续？`:`重新生成后旧的通知密钥将立即失效，确定继续？`))try{let e=await C.rotateNotifyKey(s.id);ie(e.notify_key),await Y(),q(u?`已生成新的正式版通知密钥，插件已保存，请及时复制`:`已生成新通知密钥，请及时复制`)}catch(e){q(`轮换失败：${e instanceof Error?e.message:String(e)}`)}},de=async()=>{try{let e=await C.testAppNotify(s.id);if(e.suppressed_muted)q(`已记入通知中心（该网页已静音，未推 Bark）`);else if(e.suppressed_dnd)q(`已记入通知中心（免打扰时段，未推 Bark）`);else if(e.bark.length===0)q(`已记入通知中心（尚未配置 Bark 设备）`);else{let t=e.bark.filter(e=>!e.ok);q(t.length===0?`测试通知已发往 ${e.bark.length} 台 Bark 设备`:`Bark 发送失败：${t[0].error}`,4500)}}catch(e){q(`测试通知失败：${e instanceof Error?e.message:String(e)}`)}},fe=async()=>{if(window.confirm(`确定删除「${s.name}」？此操作不可撤销。`))try{await C.deleteApp(s.id),await Y(),r(),q(`已删除「${s.name}」`)}catch(e){q(`删除失败：${e instanceof Error?e.message:String(e)}`)}},pe=async(e,t)=>{try{await navigator.clipboard.writeText(e),q(t)}catch{q(`复制失败，请手动选中复制`)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-page-app`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-hero`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-app-ic`,children:/* @__PURE__ */ (0,l.jsx)(Jr,{app:s})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-app-id`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-nm2`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:s.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:s.kind===`link`?`网址链接`:`托管静态页`})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-meta`,children:s.local_url||s.id})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-hero-act`,children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn`,onClick:()=>Rn(s),children:[/* @__PURE__ */ (0,l.jsx)(kr,{}),`打开`]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`档案`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void se(),children:`保存档案`})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card st-form`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-name`,children:`名称`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-name`,className:`st-inp`,value:d,onChange:e=>f(e.target.value)})})]}),s.kind===`link`&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-url`,children:`网址`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-url`,className:`st-inp`,value:x,onChange:e=>S(e.target.value),placeholder:`http://127.0.0.1:8080`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-desc`,children:`描述`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-desc`,className:`st-inp`,value:p,onChange:e=>m(e.target.value),placeholder:`简述该网页的用途`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-icon`,children:`图标地址`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-icon`,className:`st-inp`,value:w,onChange:e=>T(e.target.value),placeholder:`https://...（PNG/JPG，用于卡片与 Bark 通知；留空默认 Hearth 图标）`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-dir`,children:`源码目录`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-dir`,className:`st-inp`,value:h,onChange:e=>g(e.target.value),placeholder:`绝对路径，供 Agent 后续修改参考`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-lb`,children:`卡片尺寸`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`卡片尺寸`,children:Wr.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":_===e.id,onClick:()=>v(e.id),children:e.label},e.id))})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-nnote`,children:`通知说明`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-nnote`,className:`st-inp`,value:y,onChange:e=>b(e.target.value),placeholder:`例如：SSL 证书到期前 7 天提醒`})})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`数据源与只写密钥`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,"aria-expanded":E,onClick:()=>D(e=>!e),children:E?`收起`:`添加数据源`})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(Cr,{}),title:`同源只读代理`,pill:s.integrations.length>0?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[s.integrations.length,` 个来源`]}):void 0,desc:`密钥写入后任何接口和 Agent 工具都无法读回明文；代理仅放行 GET / HEAD`}),s.integrations.map(e=>{let t=`/api/apps/${encodeURIComponent(s.id)}/integrations/${encodeURIComponent(e.name)}/proxy/`;return/* @__PURE__ */ (0,l.jsx)(zr,{title:e.name,pill:e.key_set?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[`密钥 `,e.key_hint]}):/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:`无密钥`}),desc:`${e.base_url||`未填上游地址`} · Header ${e.auth_header} · 组件内代理前缀 ${t}`,right:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void pe(t,`已复制组件内只读代理前缀`),children:[/* @__PURE__ */ (0,l.jsx)(Or,{}),`复制代理`]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,onClick:()=>void le(e.name),children:`删除`})]})},e.name)}),E&&/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void ce(e),className:`st-pform`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-name`,children:`名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-name`,className:`st-inp`,placeholder:`如 github`,value:O,onChange:e=>k(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-url`,children:`上游 Base URL`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-url`,className:`st-inp`,placeholder:`https://api.github.com`,value:ee,onChange:e=>A(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-hdr`,children:`认证头名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-hdr`,className:`st-inp`,value:j,onChange:e=>te(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-pfx`,children:`认证前缀`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-pfx`,className:`st-inp`,value:M,onChange:e=>N(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld st-wide`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-sec`,children:`密钥（只写不读，留空则保留原密钥）`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-sec`,className:`st-inp`,type:`password`,placeholder:`粘贴 API Key 或 Token`,value:P,onChange:e=>ne(e.target.value)})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-actions`,children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,children:`保存数据源`})})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`组件与快览`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{G({settingsPage:null}),n(`请先调用 hearth_task_open(app_id="${s.id}", task="widget")，为「${s.name}」制作或更新实时组件卡片。`)},children:`让 Agent 做组件`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:s.widgets.length===0?/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(wr,{}),title:`尚未配置组件`,desc:`点击右上角「让 Agent 做组件」即可生成模板卡或沙箱组件页`}):s.widgets.map(e=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-widget-head st-ro`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-sz-badge`,children:e.as_preview?`预览`:(e.sizes?.[0]||`M`).toUpperCase()}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sz-info`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sz-title`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-grid-size`,children:e.source===`template`?`模板卡`:`沙箱组件页`})]}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:e.as_preview?`空格快览专用交互页`:`支持尺寸：${(e.sizes||[]).join(` / `).toUpperCase()}`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,disabled:ae===e.name,onClick:async()=>{if(window.confirm(`确定移除组件「${e.name}」？`)){oe(e.name);try{await C.removeWidget(s.id,e.name),await Y(),q(`已移除组件「${e.name}」`)}catch(e){q(`移除组件失败：${e instanceof Error?e.message:String(e)}`)}finally{oe(null)}}},children:`移除`})]},e.name))})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`通知接入`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(yr,{}),title:u?`正式版通知密钥`:`通知密钥`,pill:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:u?s.formal_key_held?`插件已持有`:`插件未持有`:s.notify_key_hint||`已生成`}),desc:u?`POST ${i.url}/api/notify（Authorization: Bearer <notify_key>）${s.formal_key_held?` · hearth_notify 可直接发送`:` · 点「重新生成」后 hearth_notify 才能发送`}`:`POST ${t}/api/notify（Authorization: Bearer <notify_key>）`,right:/* @__PURE__ */ (0,l.jsx)(Rr,{children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void de(),children:[/* @__PURE__ */ (0,l.jsx)(Mr,{}),`测试`]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void ue(),children:[/* @__PURE__ */ (0,l.jsx)(jr,{}),`重新生成`]})]})})}),re&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:`新通知密钥（仅展示这一次，关闭后无法找回）：`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-key-new`,style:{display:`flex`,alignItems:`center`,gap:10},children:[/* @__PURE__ */ (0,l.jsx)(`span`,{style:{flex:1},children:re}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void pe(re,`已复制新通知密钥`),children:[/* @__PURE__ */ (0,l.jsx)(Or,{}),`复制`]})]})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`危险操作`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-danger-zone`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tt`,children:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:`删除此网页`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:u?`在正式版上删除这个应用，两边同时消失；它的数据源密钥和历史通知一并清除，无法撤销。`:`同时清除该网页的静态托管文件、数据源密钥和历史通知，无法撤销。`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn danger`,onClick:()=>void fe(),children:`删除网页`})]})})]})]})}function $r({remote:e,onStartAgentSession:t}){let[n,r]=(0,c.useState)(e.url||``),[i,a]=(0,c.useState)(!1),[o,s]=(0,c.useState)(null),[u,d]=(0,c.useState)(null),[f,p]=(0,c.useState)(!1);(0,c.useEffect)(()=>{r(e.url||``)},[e.url]);let m=e.mode===`remote`&&!!e.url,h=e.layout_mode??null,g=async e=>{a(!0);try{await C.setLayoutMode(e),await Y(),q(e===`follow`?`主屏布局已与正式版一致`:`已改用独立布局：以正式版当前布局为起点`,4500)}catch(e){q(`切换布局模式失败：${e instanceof Error?e.message:String(e)}`,4500)}finally{a(!1)}},_=async()=>{if(!n.trim())q(`请先填写正式版 Hearth 地址`);else{a(!0),s(null);try{let e=await C.testConnection(n.trim());s(`连接测试成功：${e.host_name}${e.version?` (${e.version})`:``}`)}catch(e){let t=e instanceof Error?e.message:String(e);s(`测试失败：${t}`),q(`测试失败：${t}`,4e3)}finally{a(!1)}}},v=async e=>{if(e.preventDefault(),!n.trim())q(`请填写正式版 Hearth 地址`);else{a(!0),s(null);try{let e=await C.connectRemote(n.trim());d(e.sync||null),await Y();let t=e.sync?.pushed?.length||0,r=e.sync?.failed?.length||0;q(`已连接到正式版 Hearth（${e.host_name||e.url}）${t?`，已上传 ${t} 个本机应用`:``}${r?`，${r} 项未完成`:``}${e.layout_mode==null?`；请选择主屏布局：与正式版一致，或独立布局`:``}`,5e3)}catch(e){let t=e instanceof Error?e.message:String(e);s(`连接失败：${t}`),q(`连接失败：${t}`,4500)}finally{a(!1)}}},y=async()=>{a(!0);try{await C.disconnectRemote(),d(null),await Y(),s(null),q(`已断开正式版连接，切回本机模式`)}catch(e){q(`断开失败：${e instanceof Error?e.message:String(e)}`)}finally{a(!1)}},b=async()=>{a(!0);try{await C.importFormalLayout(),await Y(),q(`已以正式版当前的布局重新开始；之后两边的布局各自独立`)}catch(e){q(`复制布局失败：${e instanceof Error?e.message:String(e)}`,4500)}finally{a(!1)}},x=e=>navigator.clipboard.writeText(e).then(()=>q(`已复制`),()=>q(`复制失败，请手动选中复制`)),S=u||(f?null:e.sync_report||null),w=async()=>{p(!0),d(null),e.sync_report&&(await C.clearSyncReport().catch(()=>{}),await Y())};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-stack`,children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`运行模式`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(xr,{}),title:m?`已连接正式版 · ${e.host_name||e.url}${e.stale?`（离线，显示上次同步的内容，暂不能保存）`:``}`:`当前为本机模式`,desc:m?`应用、主题、主屏名称、免打扰与 Bark 都是 ${e.url}${e.version?`（v${e.version}）`:``} 上的那一份：两边的改动实时一致，只维护一套。通知走正式版的通知密钥。主屏布局默认也与正式版一致，可以在下面改为独立布局。`:`数据保存在本机 $DSH_HOME/hearth，随 DSH 启停。连接已有正式版后，本机应用会上传到正式版主屏的末尾（带上卡片尺寸、组件、预览与数据源），之后一切以正式版为准。`,right:m?/* @__PURE__ */ (0,l.jsxs)(Rr,{children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>window.open(e.url,`_blank`,`noopener,noreferrer`),children:[/* @__PURE__ */ (0,l.jsx)(kr,{}),`打开正式版`]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,disabled:i,onClick:()=>void y(),children:`断开连接`})]}):/* @__PURE__ */ (0,l.jsx)(Rr,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{G({settingsPage:null}),t(`请阅读https://gethearth.pages.dev/，为我安装hearth正式版`)},children:`让 Agent 安装正式版`})})})})]}),m&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`主屏布局`,right:h===`independent`?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:i,onClick:()=>void b(),children:`从正式版重新复制`}):void 0}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(xr,{}),title:h===null?`同步完成，请选择：与正式版一致，还是独立布局？`:h===`follow`?`与正式版一致`:`独立布局`,desc:h===`independent`?`这块面板自己排布：以正式版当时的布局为起点复制了一份，之后两边互不影响；应用、主题、主屏名称、免打扰与 Bark 仍是正式版的那一份。`:`这块面板显示并编辑正式版的主屏：这边的排布与尺寸改动直接写回正式版，正式版那边的改动也实时出现在这里。「Agent 值守」是 DSH 专属卡片，只在这块面板上显示，排在最后。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,children:[/* @__PURE__ */ (0,l.jsx)($,{label:`主屏布局`,value:h??``,options:[{value:`follow`,label:`与正式版一致`},{value:`independent`,label:`独立布局`}],onPick:e=>void g(e)}),h===null&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,style:{marginTop:8},children:`只需要回答这一次；回答之前，面板按与正式版一致运行。`})]})]})]}),m&&S&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`首次同步结果`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,style:{display:`flex`,flexDirection:`column`,gap:8},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`已上传 `,S.pushed.length,` 个 · 正式版已有同名的 `,S.kept.length,` 个（以正式版为准）· 未完成 `,S.failed.length,` 项`]}),S.failed.map(e=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,style:{color:`var(--bad)`},children:[e.id===`*`?`全部`:e.id,`：`,e.reason]},e.id)),S.keys.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`正式版为上传的应用签发了新的通知密钥（插件原密钥已作废；新密钥仅展示这一次，插件自己留一份供 hearth_notify 使用）：`,S.keys.map(e=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-key-new`,style:{display:`flex`,alignItems:`center`,gap:10,marginTop:6},children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{style:{flex:1},children:[e.name,`：`,e.notify_key]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void x(e.notify_key),children:[/* @__PURE__ */ (0,l.jsx)(Or,{}),`复制`]})]},e.id))]}),/* @__PURE__ */ (0,l.jsx)(`div`,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void w(),children:`知道了`})})]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`连接已有正式版 Hearth`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void v(e),className:`st-sub pad`,style:{display:`flex`,flexDirection:`column`,gap:10},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`填写另一台设备（或本机）上已运行的正式版 Hearth 地址，如局域网 `,/* @__PURE__ */ (0,l.jsx)(`code`,{children:`http://192.168.1.10:7700`}),` 或 Tailscale `,/* @__PURE__ */ (0,l.jsx)(`code`,{children:`https://nas.tailnet.ts.net`}),`。`]}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-in`,placeholder:`http://192.168.1.10:7700 或 https://host.tailnet.ts.net`,value:n,onChange:e=>r(e.target.value)}),o&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:o}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:i,onClick:()=>void _(),children:`测试连接`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn sm pri`,disabled:i,children:m?`更新并重新连接`:`连接正式版`})]})]})}),/* @__PURE__ */ (0,l.jsx)(Vr,{children:`断开后切回本机模式：上传过的应用仍留在本机，正式版那边的不变；主屏布局、主题与设置回到连接前插件自己的那一份。`})]})]})}const ei=[{id:`icon`,label:`图标`},{id:`s`,label:`S`},{id:`m`,label:`M`},{id:`l`,label:`L`},{id:`xl`,label:`XL`}];function ti({onStartAgentSession:e}){let t=K(e=>e.editing),n=K(e=>e.sidePanel);return!t||!n?null:/* @__PURE__ */ (0,l.jsxs)(`aside`,{className:`drawer`,role:`complementary`,"aria-label":n===`add`?`添加应用`:`外观`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`dr-head`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`dr-title`,children:n===`add`?`添加应用`:`外观`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`dr-close`,"aria-label":`关闭面板`,onClick:()=>G({sidePanel:null}),children:/* @__PURE__ */ (0,l.jsx)(vr,{})})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`dr-body`,children:n===`add`?/* @__PURE__ */ (0,l.jsx)(ni,{onStartAgentSession:e}):/* @__PURE__ */ (0,l.jsx)(Gr,{})})]})}function ni({onStartAgentSession:e}){let t=K(e=>e.apps),n=K(e=>e.editDraft)??[],[r,i]=(0,c.useState)(`link`),[a,o]=(0,c.useState)(``),[s,u]=(0,c.useState)(``),[d,f]=(0,c.useState)(``),[p,m]=(0,c.useState)(``),[h,g]=(0,c.useState)(`icon`),[_,v]=(0,c.useState)(``),[y,b]=(0,c.useState)(!1),x=new Set(n.filter(e=>e.kind===`app`&&e.app_id).map(e=>e.app_id)),S=t.filter(e=>!x.has(e.id)),w=!t.some(e=>e.id===`dsh-watch`),T=async()=>{b(!0);try{let e=await C.restoreBuiltinWatch();await Y(),e.app&&E(e.app.id,e.app.size),q(`已恢复开箱内置应用「Agent 值守」`)}catch(e){q(`恢复失败：${e instanceof Error?e.message:String(e)}`)}finally{b(!1)}},E=(e,t)=>{let n=W().editDraft??[],r=ze(e,n);On([...n,{key:r,kind:`app`,app_id:e,size:t}])},D=async e=>{if(e.preventDefault(),r===`link`){if(!s.trim()){q(`请填写网页地址（URL）`);return}b(!0);try{let e=await C.addLinkApp({name:a.trim(),url:s.trim(),description:d.trim(),workdir:p.trim(),size:h});await Y(),E(e.app.id,e.app.size),o(``),u(``),f(``),m(``),q(`已添加「${e.app.name}」到主屏`)}catch(e){q(`添加失败：${e instanceof Error?e.message:String(e)}`)}finally{b(!1)}}else{if(!a.trim()){q(`请填写网页名称`);return}b(!0);try{let e=await C.createApp({name:a.trim(),description:d.trim(),workdir:p.trim(),size:h,html:_.trim()||void 0});await Y(),E(e.app.id,e.app.size),o(``),f(``),m(``),v(``),q(`已创建托管网页「${e.app.name}」`)}catch(e){q(`创建失败：${e instanceof Error?e.message:String(e)}`)}finally{b(!1)}}},O=e=>{let t=W().editDraft??[];On(B(t,he(),e,t.length)),q(`已添加 ${e===`icon`?`1×1`:`2×2`} 留白块`)};return/* @__PURE__ */ (0,l.jsxs)(`div`,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`手动添加网页`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`添加方式`,style:{marginBottom:10},children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":r===`link`,onClick:()=>i(`link`),children:`本机 / 外部网址`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":r===`static`,onClick:()=>i(`static`),children:`新建托管静态页`})]}),/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void D(e),style:{display:`flex`,flexDirection:`column`,gap:8},children:[/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:r===`link`?`网页名称（留空默认取域名）`:`网页名称（必填）`,value:a,onChange:e=>o(e.target.value),maxLength:80}),r===`link`&&/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`网址，如 http://127.0.0.1:8080 或 https://...`,value:s,onChange:e=>u(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`简短描述（可选）`,value:d,onChange:e=>f(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`源码目录 workdir（可选，供 Agent 后续修改）`,value:p,onChange:e=>m(e.target.value)}),r===`static`&&/* @__PURE__ */ (0,l.jsx)(`textarea`,{className:`st-inp`,placeholder:`初始 HTML（可选，留空生成默认页）`,value:_,onChange:e=>v(e.target.value)}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{marginTop:2},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`初始尺寸`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`初始尺寸`,children:ei.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":h===e.id,onClick:()=>g(e.id),children:e.label},e.id))})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,disabled:y,style:{justifyContent:`center`,marginTop:4},children:y?`正在添加…`:r===`link`?`添加到主屏`:`创建并摆上主屏`})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`让 Agent 帮我开发`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 8px`},children:`直接唤起 DSH 对话，由 Agent 编写静态网页、挂接实时组件并摆上主屏。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,style:{width:`100%`,justifyContent:`center`},onClick:()=>e(Tn),children:`让 Agent 建网页 / 组件`})]}),w&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`开箱内置应用`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 8px`},children:`Agent 值守：盯紧在跑的 DSH 会话，只在等你审批或回复时提醒，处理完自动清除红点。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,disabled:y,style:{width:`100%`,justifyContent:`center`},onClick:()=>void T(),children:`恢复「Agent 值守」到主屏`})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`留白占位块`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`lib-spacers`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item lib-sp`,onClick:()=>O(`icon`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-sw lib-sw-1`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:`1×1 留白`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item lib-sp`,onClick:()=>O(`s`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-sw lib-sw-2`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:`2×2 留白`})]})]})]}),S.length>0&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`add-h`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{children:`已移出主屏`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cnt`,children:S.length})]}),/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`lib-list`,children:S.map(e=>/* @__PURE__ */ (0,l.jsx)(`li`,{children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item`,onClick:()=>E(e.id,e.size),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-logo`,style:{background:`var(--card-2)`,fontSize:11,fontWeight:600},children:e.name.slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-act`,children:`+ 放回`})]})},e.id))})]}),t.length>0&&S.length<t.length&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`我的应用`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 6px`},children:`同一网页可同时放一个图标块和一张实时数据卡。`}),/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`lib-list`,children:t.filter(e=>x.has(e.id)).map(e=>/* @__PURE__ */ (0,l.jsx)(`li`,{children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item`,onClick:()=>E(e.id,`icon`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-logo`,style:{background:`var(--card-2)`,fontSize:11,fontWeight:600},children:e.name.slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-act`,children:`+ 副本`})]})},e.id))})]})]})}function ri(e,t){if(e.origin!==`formal`){let t=fr(e);return t?{kind:`widget`,decl:t.decl,size:t.size,label:t.decl.as_preview?`快览页`:t.size.toUpperCase()}:{kind:`card`}}let n=Xn(e),r=Nt(n,!1);if(r.kind!==`embed`)return r.kind===`widget`?{kind:`widget`,decl:r.decl,size:r.size,label:r.size.toUpperCase()}:{kind:`card`};let i=Pt(n,t.hostname,Lt(),t.origin);if(!i)return{kind:`card`};if(i.kind===`mixed`)return{kind:`notice`,notice:`mixed`};if(i.kind===`invalid`)return{kind:`notice`,notice:`invalid`};let a=i.url;return a.startsWith(`${t.origin}/w/`)&&(a+=`${a.includes(`?`)?`&`:`?`}device=desktop&ctx=preview`),{kind:`page`,url:b(a,``)??a,portrait:e.preview_orientation===`portrait`,label:`网页`}}function ii({plan:e,app:t,mode:n,themeVersion:r,pageOrigin:i}){return e.kind===`page`?/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:`wf-frame loaded`,style:{width:`100%`,height:`100%`,border:0,display:`block`,colorScheme:n===`light`?`light`:`dark`},sandbox:wt(e.url,i),referrerPolicy:`no-referrer`,title:`${t.name} 预览`,tabIndex:-1,src:e.url}):e.kind===`notice`?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec`,style:{height:`100%`},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec-body`,children:/* @__PURE__ */ (0,l.jsx)(Bn,{kind:e.notice})})}):e.kind===`widget`?/* @__PURE__ */ (0,l.jsx)(mr,{app:t,decl:e.decl,size:e.size,mode:n,themeVersion:r,interactive:!0}):null}const ai=[{size:`icon`,label:`图标`},{size:`s`,label:`S`},{size:`m`,label:`M`},{size:`l`,label:`L`},{size:`xl`,label:`XL`}];let oi=!1;function si(e){let t=Math.max(0,Math.floor((Date.now()-e)/1e3));return t<60?`刚刚`:t<3600?`${Math.floor(t/60)} 分钟前`:t<86400?`${Math.floor(t/3600)} 小时前`:new Date(e).toLocaleDateString(`zh-CN`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}function ci({mode:e,onStartAgentSession:t}){let n=K(e=>e.apps),r=K(e=>e.theme),i=K(e=>e.contextMenu),a=K(e=>e.editing),o=K(e=>e.editDraft),s=K(e=>e.layout),u=K(e=>e.previewAppId),d=K(e=>e.bellOpen),f=K(e=>e.bellSeenAtOpen),p=K(e=>e.notifications),m=K(e=>e.unread),h=K(e=>e.dnd),g=K(e=>e.barkDevices),_=K(e=>e.toast),v=K(e=>e.themeNotice);(0,c.useEffect)(()=>{v!==`band_rows`||oi||(oi=!0,q(`横向行数已随升级改为「自适应」：常规高度显示 6 行。要固定行数请到 设置 › 通用与外观 › 横向行数`,7e3))},[v]),(0,c.useEffect)(()=>{if(!i)return;let e=e=>{e.target?.closest(`.hearth-root .menu`)||G({contextMenu:null})};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)},[i]),(0,c.useEffect)(()=>{if(!d)return;let e=e=>{let t=e.target;t?.closest(`.hearth-root .bell`)||t?.closest(`[data-bell-toggle]`)||G({bellOpen:!1})};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)},[d]);let y=i&&n.find(e=>e.id===i.appId)||null,b=(i?(a?o??[]:s?.items??[]).find(e=>e.key===i.itemKey)??null:null)?.size??y?.size??`icon`,x=u&&n.find(e=>e.id===u)||null,S=Yn(),w=x?ri(x,S):null,T=async(e,t)=>{if(G({contextMenu:null}),a){let e=i?.itemKey;if(!e)return;On(Ee(W().editDraft??[],e,t,pr(),!1))}else try{await C.updateApp(e,{size:t}),await Y()}catch(e){q(`切换尺寸失败：${e instanceof Error?e.message:String(e)}`)}},E=(e,n)=>{G({contextMenu:null,previewAppId:null}),t(`请先调用 hearth_task_open(app_id="${e}", task="widget")，了解「${n}」的档案和数据源后，为它设计并发布一张实时组件卡片（hearth_widget_set，支持合适的 s/m/l/xl 尺寸）。`)},D=async(e,t)=>{if(G({contextMenu:null}),window.confirm(`确定删除「${t}」？它的静态托管文件、数据源密钥和通知记录会一并清除。`))try{await C.deleteApp(e),await Y(),q(`已删除「${t}」`)}catch(e){q(`删除失败：${e instanceof Error?e.message:String(e)}`)}},O=async()=>{try{let e=p.reduce((e,t)=>Math.max(e,t.id),0);await C.markSeen(e),await Pn()}catch(e){q(`标记已读失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[i&&y&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`menu`,role:`menu`,style:{position:`absolute`,left:Math.max(12,Math.min(i.x,Math.max(12,i.maxW-260))),top:Math.max(12,Math.min(i.y,Math.max(12,i.maxH-340)))},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`hd`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`hd-logo`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":y.glyph?.bgLight||`#E8EEF9`,"--mg-fg-l":y.glyph?.fgLight||`#2F6FEB`,"--mg-bg-d":y.glyph?.bgDark||`#23324D`,"--mg-fg-d":y.glyph?.fgDark||`#82B1FF`},children:(y.name||y.id).trim().slice(0,2).toUpperCase()})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`hd-text`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:y.name}),/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[y.id,` · `,b.toUpperCase()]})]})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`sz-label`,children:`显示为`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`sizes`,role:`group`,"aria-label":`切换卡片尺寸`,children:ai.map(({size:e,label:t})=>{let n=e===`icon`||(y.widgets||[]).some(t=>!t.as_preview&&t.sizes?.includes(e)),r=[b===e?`on`:``,n?``:`missing`].filter(Boolean).join(` `)||void 0;return/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:r,title:n?`显示为 ${t}`:`切换为 ${t}（尚未配该尺寸组件）`,onClick:()=>void T(y.id,e),children:t},e)})}),/* @__PURE__ */ (0,l.jsx)(`hr`,{}),!a&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>{G({contextMenu:null}),Dn(null)},children:[`编辑主屏`,/* @__PURE__ */ (0,l.jsx)(`span`,{className:`r`,children:`拖拽排版`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>{G({contextMenu:null}),Rn(y)},children:`在系统浏览器打开`}),!a&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>G({contextMenu:null,previewAppId:y.id}),children:[`空格快览`,/* @__PURE__ */ (0,l.jsx)(`span`,{className:`r`,children:`Space`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>E(y.id,y.name),children:`让 Agent 做组件`}),/* @__PURE__ */ (0,l.jsx)(`hr`,{}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>G({contextMenu:null,settingsPage:{kind:`app`,appId:y.id}}),children:`网页设置（数据源 / 通知）`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi danger`,style:{width:`100%`},onClick:()=>void D(y.id,y.name),children:`删除网页`})]}),d&&/* @__PURE__ */ (0,l.jsxs)(`aside`,{className:`bell`,role:`dialog`,"aria-label":`通知中心`,"data-hearth-notif-drawer":`true`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-head`,children:[/* @__PURE__ */ (0,l.jsxs)(`b`,{children:[`通知中心 `,m>0?`(${m})`:``]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[m>0&&/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>void O(),children:`全部已读`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>G({bellOpen:!1,settingsPage:{kind:`notify`}}),children:`Bark / 免打扰`})]})]}),g.length===0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-warn`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`dot`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`尚未配置 Bark 设备，通知目前仅保留在站内中心。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({bellOpen:!1,settingsPage:{kind:`notify`}}),children:`去配置`})]}),h.enabled&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-warn`,style:{marginTop:0},children:/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[`免打扰已启用（`,h.windows.map(e=>`${e.start}–${e.end}`).join(`、`)||`未设时段`,`），时段内不推送 Bark。`]})}),p.length===0?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-empty`,children:`暂无通知记录`}):/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`bell-list`,children:p.map(e=>{let t=n.find(t=>t.id===e.app_id),r=(e.bark||[]).filter(e=>e.ok).length,i=(e.bark||[]).filter(e=>!e.ok),a=i.length,o=i.map(e=>`${e.device}: ${e.error||`失败`}`).join(`；`),s=()=>{e.unread&&C.markSeen(e.id).then(()=>Pn()).catch(()=>{}),e.url?window.open(e.url,`_blank`,`noopener,noreferrer`):t&&Rn(t)};return/* @__PURE__ */ (0,l.jsxs)(`li`,{className:`bell-row`,role:`button`,tabIndex:0,onClick:s,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),s())},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:28,height:28,borderRadius:8,background:`var(--card-2)`,display:`grid`,placeItems:`center`,fontSize:11,fontWeight:600,color:`var(--t2)`},children:(e.app_name||e.app_id).slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{minWidth:0},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-t`,children:[(e.unread||e.id>f)&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`new`,"aria-label":`新通知`}),/* @__PURE__ */ (0,l.jsx)(`span`,{style:{fontWeight:600,overflow:`hidden`,textOverflow:`ellipsis`},children:e.title})]}),e.body&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-b`,children:e.body}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-m`,children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[e.app_name,` · `,si(e.created_at)]}),e.suppressed_dnd&&/* @__PURE__ */ (0,l.jsx)(`span`,{children:` · 免打扰静默`}),e.suppressed_muted&&/* @__PURE__ */ (0,l.jsx)(`span`,{children:` · 已静音`}),r>0&&/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[` · Bark 已推(`,r,`)`]}),a>0&&/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`bad`,title:o,children:[` · Bark 失败(`,a,`)`]})]})]})]},e.id)})})]}),x&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pvx-scrim`,"data-hearth-preview-modal":`true`,style:{position:`absolute`,inset:0,display:`grid`,placeItems:`center`},onClick:()=>{G({previewAppId:null}),document.querySelector(`[data-hearth-root]`)?.focus({preventScroll:!0})},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx pv`,role:`dialog`,"aria-modal":`true`,"aria-label":`${x.name} 快速预览`,"data-orient":w?.kind===`page`&&w.portrait?`portrait`:`landscape`,style:{position:`relative`,width:w?.kind===`page`&&w.portrait?`min(480px, calc(100% - 48px))`:`min(720px, calc(100% - 48px))`,height:w?.kind===`page`&&w.portrait?`min(660px, calc(100% - 48px))`:`min(520px, calc(100% - 48px))`},onClick:e=>e.stopPropagation(),children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pvx-page`,children:w&&w.kind!==`card`?/* @__PURE__ */ (0,l.jsx)(ii,{plan:w,app:x,mode:e,themeVersion:r?.version??1,pageOrigin:S.pageOrigin}):/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{padding:28,display:`flex`,flexDirection:`column`,gap:10},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:18,fontWeight:600},children:x.name}),/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:13,color:`var(--t2)`,lineHeight:1.6},children:x.description||`该网页尚未配置组件或快览页。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{fontSize:12,color:`var(--t3)`},children:[`地址：`,x.local_url]}),x.workdir&&/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{fontSize:12,color:`var(--t3)`},children:[`源码目录：`,x.workdir]})]})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx-bar`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx-ttl`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-mini`,children:x.name.slice(0,1).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-name`,children:x.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-tag`,children:w&&`label`in w?w.label:`信息名片`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>E(x.id,x.name),children:`让 Agent 优化组件`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({previewAppId:null,settingsPage:{kind:`app`,appId:x.id}}),children:`设置`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:()=>Rn(x),children:`在浏览器打开`}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn`,onClick:()=>{G({previewAppId:null}),document.querySelector(`[data-hearth-root]`)?.focus({preventScroll:!0})},children:[`关闭 `,/* @__PURE__ */ (0,l.jsx)(`kbd`,{children:`Esc`})]})]})]})}),_&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`toast`,role:`status`,"aria-live":`polite`,style:{position:`absolute`},children:/* @__PURE__ */ (0,l.jsx)(`span`,{children:_.text})})]})}const li=`dsh-hearth`;var ui=class extends c.Component{state={err:null};static getDerivedStateFromError(e){return{err:e instanceof Error?e.message:String(e)}}render(){return this.state.err?/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{padding:32,fontFamily:`system-ui, sans-serif`},children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{style:{fontSize:16,marginBottom:8},children:`DSH Hearth 渲染异常`}),/* @__PURE__ */ (0,l.jsx)(`p`,{style:{fontSize:13,opacity:.75,marginBottom:14},children:this.state.err}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>this.setState({err:null}),children:`重新加载主屏`})]}):this.props.children}};function di(){return/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinejoin:`round`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z`,fill:`#D9581A`})]})}function fi({wide:e=!0}){let t=K(e=>e.unread);return t<=0?null:e?/* @__PURE__ */ (0,l.jsx)(`span`,{"data-hearth-sidebar-badge":`true`,"aria-label":`${t} 条未读通知`,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,minWidth:18,height:18,padding:`0 5px`,borderRadius:9,fontSize:11,fontWeight:600,background:`var(--dsw-alias-state-error-primary, #D03833)`,color:`#FFFFFF`,lineHeight:1},children:t>99?`99+`:t}):/* @__PURE__ */ (0,l.jsx)(`span`,{"data-hearth-sidebar-badge":`true`,"aria-label":`${t} 条未读通知`,style:{display:`block`,width:7,height:7,borderRadius:`50%`,background:`var(--dsw-alias-state-error-primary, #D03833)`}})}function pi({onStartAgentSession:e,onOpenSession:t,useTheme:n}){let r=(0,c.useRef)(null),i=K(e=>e.theme),a=K(e=>e.editing),o=K(e=>e.sidePanel),s=n?n(e=>(e?.active?.colorScheme??e?.resolved)===`dark`):!1;(0,c.useEffect)(()=>{In();let e=requestAnimationFrame(()=>{r.current?.focus({preventScroll:!0})});return()=>cancelAnimationFrame(e)},[]);let d=i?u(i.params.mode,s):s?`dark`:`light`;return(0,c.useLayoutEffect)(()=>{let e=r.current;e&&i&&(f(e,i,s,[]),e.dataset.device=`desktop`)},[i,s]),(0,c.useEffect)(()=>{let e=async e=>{let n=e.data;if(!n||typeof n!=`object`)return;let i=W(),a=t=>{let n=r.current?.querySelector(t);return n&&e.source===n.contentWindow?n:null},o=e=>{try{return new URL(e.src,window.location.href).pathname}catch{return``}},s=()=>{let t=r.current?.querySelectorAll(`iframe`);if(!t)return null;for(let n of t)if(e.source===n.contentWindow)return o(n).startsWith(`/_hearth/r/`)?n:null;return null};if(n.type===`hearth-runtime:fetch`){let t=typeof n.id==`string`?n.id:``,r=typeof n.path==`string`?n.path:``,i=n.method===`HEAD`?`HEAD`:`GET`,a=s(),c=a?y(o(a)):null,l=c?encodeURIComponent(c):null,u=l!==null&&(r.startsWith(`/api/apps/${l}/`)||r.startsWith(`/apps/${l}/`)||r.startsWith(`/w/${l}/`));if(!t||!u||!v(r.split(`?`)[0]))return;let d=n.headers&&typeof n.headers==`object`?n.headers:{},f=typeof d.accept==`string`?d.accept.slice(0,300):void 0,p;try{p=await C.runtimeRead(r,{method:i,accept:f})}catch{p={ok:!1,status:0,statusText:``,headers:{},body:null}}try{e.source.postMessage({type:`hearth-runtime:result`,id:t,...p},`*`)}catch{}return}if(n.type!==`hearth-watch:action`)return;let c=String(n.action||``),l=n.payload&&typeof n.payload==`object`?n.payload:{},u=i.previewAppId===`dsh-watch`?a(`[data-hearth-preview-modal] iframe`):null,d=u?null:a(`[data-hearth-tile="dsh-watch"] iframe`),f=u||d;if(!f||!u&&c!==`snapshot`)return;let p=typeof n.reqId==`string`?n.reqId:``,m=(t,n)=>{if(p&&e.source)try{e.source.postMessage({type:`hearth-watch:rpc-result`,reqId:p,ok:t,data:n},`*`)}catch{}};if((/* @__PURE__ */ RegExp(`^/_hearth/r/w/dsh-watch/(preview|main)$`)).test(o(f))){if(c===`snapshot`)try{m(!0,await C.watchSnapshot())}catch(e){m(!1,{message:e instanceof Error?e.message:String(e)})}else if(c===`open-session`){let e=typeof l.sessionId==`string`?l.sessionId.trim():``;e&&t?(G({previewAppId:null}),t(e),m(!0,{opened:e})):m(!1)}else if(c===`open-notify-settings`)G({previewAppId:null,settingsPage:{kind:`notify`}}),m(!0,{opened:`notify`});else if(c===`update-rules`)try{m(!0,await C.updateWatchRules(l))}catch(e){m(!1,{message:e instanceof Error?e.message:String(e)})}else if(c===`test-notify`)try{m(!0,await C.testWatchNotify())}catch(e){m(!1,{message:e instanceof Error?e.message:String(e)})}}};return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[t]),(0,c.useEffect)(()=>{let e=e=>{let t=W();if(e.code===`Escape`){t.contextMenu?(G({contextMenu:null}),e.preventDefault()):t.previewAppId?(G({previewAppId:null}),e.preventDefault(),r.current?.focus({preventScroll:!0})):t.bellOpen?(G({bellOpen:!1}),e.preventDefault()):t.settingsPage&&(G({settingsPage:null}),e.preventDefault());return}if(t.settingsPage||t.bellOpen||t.contextMenu)return;let n=r.current;if(!n||n.offsetParent===null)return;if(t.editing){(e.metaKey||e.ctrlKey)&&e.code===`KeyZ`&&!e.altKey&&(e.preventDefault(),e.shiftKey?An():kn());return}let i=e.target,a=i?.tagName;if(a===`INPUT`||a===`TEXTAREA`||a===`SELECT`||i?.isContentEditable)return;let o=!!(i&&n.contains(i));if(!o||a!==`BUTTON`&&a!==`A`&&a!==`SUMMARY`){if(e.key===`/`&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!t.previewAppId){let t=n.querySelector(`[data-hearth-search]`);if(t){e.preventDefault(),t.focus();return}}if((e.code===`ArrowRight`||e.code===`ArrowLeft`)&&!t.previewAppId&&t.apps.length>0){if(!o&&i!==document.body&&!i?.closest(`aside, nav, [role="navigation"]`))return;e.preventDefault();let n=t.apps.findIndex(e=>e.id===t.selectedKey),r=n<0?0:(n+(e.code===`ArrowRight`?1:-1)+t.apps.length)%t.apps.length;G({selectedKey:t.apps[r].id})}else if(e.code===`Space`&&t.apps.length>0){let n=(t.selectedKey?t.apps.find(e=>e.id===t.selectedKey):null)||t.apps[0];if(n){e.preventDefault(),e.stopPropagation();let i=t.previewAppId===n.id;G({selectedKey:n.id,previewAppId:i?null:n.id}),i&&r.current?.focus({preventScroll:!0})}}}};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{(e.metaKey||e.ctrlKey)&&e.code===`Enter`&&(e.preventDefault(),Mn())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{if(e.code!==`Escape`)return;let t=W();t.settingsPage||t.bellOpen||t.contextMenu||t.previewAppId||(e.preventDefault(),e.stopPropagation(),t.sidePanel?G({sidePanel:null}):Nn())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),/* @__PURE__ */ (0,l.jsx)(ui,{children:/* @__PURE__ */ (0,l.jsx)(`div`,{ref:r,className:`hearth-root`,"data-hearth-root":`true`,tabIndex:-1,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:a?`app editing`:`app`,"data-panel":a&&o?`side`:void 0,"data-side":`right`,children:[/* @__PURE__ */ (0,l.jsx)(_r,{mode:d,onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(ti,{onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(ci,{mode:d,onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(Yr,{onStartAgentSession:e})]})})})}const mi=[`slots`,`uiWorkspace`];function hi(e){e.effect(()=>{let e=document.createElement(`style`);return e.dataset.hearthLiteStyle=`true`,e.textContent=`/* === src/design/base.css === */
/*
 * Base layer: variables that are not tokens, resets, focus ring, reduced motion.
 * Colours are never written here: every colour is a semantic token (--canvas,
 * --card, --t1 ...) that the server computes and injects (see design/theme.ts).
 *
 * Attributes on <html> that the stylesheets key on:
 *   data-mode    light | dark | night   (resolved; set by theme.ts; night is chosen by hand)
 *   data-card    raised | outline | tonal
 *   data-icons   color | mono
 *   data-device  desktop | tablet | phone   (set once by app/device.ts: a mouse or trackpad
 *               makes a desktop; a pure touch screen is a phone below 600px on its
 *               short edge, else a tablet. Only the phone rules are keyed on it:
 *               a tablet is drawn like a desktop.)
 *   data-rail    left | right   (a phone held sideways: the side of the cut-out,
 *               where the column of shortcut buttons stands)
 *   data-narrow  (any window under 640px: the one-column layouts)
 * \`.app.editing\` marks edit mode (set by App.tsx).
 */
.hearth-root {
  --font: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif;
  /* Frame variables of the sandbox (.frame.desk / .frame.phone) */
  --pad: 16px;
  --hero: 40px;
  color-scheme: light dark;
}
.hearth-root[data-device=phone] {
  --pad: 12px;
  --hero: 32px;
  --g: calc(var(--gap) * 0.75);
}
.hearth-root[data-mode=light] { color-scheme: light; }
.hearth-root[data-mode=dark], .hearth-root[data-mode=night] { color-scheme: dark; }

/* Reset (sandbox) */
.hearth-root *, .hearth-root *::before, .hearth-root *::after { box-sizing: border-box; margin: 0; padding: 0; }
.hearth-root button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }

.hearth-root { background: var(--canvas); }
.hearth-root {
  font-family: var(--font);
  background: var(--canvas);
  color: var(--t1);
  -webkit-font-smoothing: antialiased;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.hearth-root :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.hearth-root .app { min-height: 100vh; position: relative; }

.hearth-root .sr-only {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}

/* Boot failure card (before the first successful load) */
.hearth-root .boot-error {
  max-width: 440px; margin: 15vh auto 0; padding: 20px 24px;
  background: var(--card); color: var(--t1);
  border: 1px solid var(--line); border-radius: var(--r); box-shadow: var(--shadow);
  display: flex; flex-direction: column; gap: 10px;
}
.hearth-root .boot-error h1 { font-size: 16px; font-weight: 600; }
.hearth-root .boot-error p { font-size: 13px; color: var(--t2); }
.hearth-root .boot-error .btn { align-self: flex-start; margin-top: 4px; }

/* Calm by default; with reduced motion nothing animates at all. */
@media (prefers-reduced-motion: reduce) {
  .hearth-root *, .hearth-root *::before, .hearth-root *::after, .hearth-root *::before, .hearth-root *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}


/* === src/styles/topbar.css === */
/*
 * Top bar. Moved verbatim from docs/design/sandbox.html (rules under "顶栏").
 * Changes: the badge text colour keeps the sandbox value (marked allow-color);
 * the edit-state switches (.edit-only / .view-only) live in edit.css;
 * .ib gains a disabled state (the edit icon is disabled before the layout
 * loads).
 */
.hearth-root .top{display:flex;align-items:center;gap:12px;height:44px;margin-bottom:16px}
.hearth-root .brand{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px}
.hearth-root .brand svg{width:22px;height:22px;color:var(--t1)}
.hearth-root .dot{width:8px;height:8px;border-radius:50%;background:var(--ok);display:inline-block;flex:none}
.hearth-root .search{flex:0 1 440px;margin:0 auto;height:36px;border-radius:18px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);display:flex;align-items:center;gap:8px;padding:0 14px;color:var(--t3);font-size:13px}
.hearth-root .search kbd{margin-left:auto;font:11px var(--font);color:var(--t3);border:1px solid var(--line-2);border-radius:5px;padding:1px 5px}
.hearth-root .tb{display:flex;align-items:center;gap:8px}
.hearth-root .ib{position:relative;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;color:var(--t2)}
.hearth-root .ib:hover{background:var(--card-2)}
.hearth-root .ib:disabled{opacity:.4;cursor:default}
.hearth-root .ib:disabled:hover{background:transparent}
.hearth-root .ib svg{width:18px;height:18px}
.hearth-root .ib .n{position:absolute;top:3px;right:2px;min-width:16px;height:16px;border-radius:8px;background:var(--bad);color:#fff;font-size:10px;font-weight:600;display:grid;place-items:center;padding:0 4px} /* allow-color: white text on the bad red, as in the sandbox */
.hearth-root .btn{display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 14px;border-radius:9px;font-size:13px;font-weight:500;border:1px solid var(--line-2);color:var(--t1)}
.hearth-root .btn.pri{background:var(--accent);color:var(--on-accent);border-color:transparent}


/* === src/styles/tile.css === */
/*
 * Board, tiles and icon blocks. Moved from docs/design/sandbox.html (rules
 * under "网格" and "图标块"). Do not edit in later batches; put new rules in
 * your own css file.
 *
 * Changes from the sandbox:
 *  - .board is no longer a CSS grid. Slots are absolutely positioned from the
 *    packing result (batch plan §3.9); the grid-template, gap and grid-column /
 *    grid-row rules are dropped. home.css (B5) makes .slot absolute.
 *  - The board must define --cell (cell size) and, on a phone, --g (the sandbox
 *    sets both on the frame). The Board component sets them as inline style.
 *  - .frame[data-mode=dark] / .frame.mono become :root[data-mode=dark] /
 *    :root[data-icons=mono].
 *  - Glyph colours come from the server (IconMeta.glyph, light and dark pair);
 *    AppIcon passes them as --mg-bg-l / --mg-fg-l / --mg-bg-d / --mg-fg-d.
 *    The sandbox's per-hue colour formula is not repeated in the browser.
 *    Mono glyphs use card-2 / t2 (batch plan §3.7).
 *  - Night draws like dark (the glyph's dark pair, no plate rule here).
 *  - The \`.logo.darklogo\` rules are dropped: nothing marks a logo that way any
 *    more. A dark logo is recognised by measuring its pixels (icon/useIconMetrics)
 *    and gets its plate from icon.css.
 *  - The badge text colour keeps the sandbox value (marked allow-color).
 *  - New: .emoji, the block for an emoji icon.
 */
.hearth-root .board{position:relative}
.hearth-root .slot{position:relative;border-radius:var(--r)}
.hearth-root .t{position:absolute;inset:0;background:var(--card);border-radius:var(--r);border:1px solid var(--line);box-shadow:var(--shadow);transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}
.hearth-root .t:hover{transform:translateY(-1px)}
.hearth-root .t.sel{outline:2px solid var(--accent);outline-offset:2px}

/* 图标块 */
.hearth-root .icon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px}
.hearth-root .icon .logo{width:calc(var(--cell)*0.42);height:calc(var(--cell)*0.42);flex:none;display:grid;place-items:center;border-radius:24%}
/* The icon of an official app is the rounded square its sample draws, 56% of the cell (the drawing inside fills it). */
.hearth-root .icon .logo:has(>.builtin-icon){width:calc(var(--cell)*0.56);height:calc(var(--cell)*0.56)}
.hearth-root .icon .logo img{width:100%;height:100%;min-width:0;min-height:0;object-fit:contain;display:block}
.hearth-root[data-icons=mono] .icon .logo img{filter:grayscale(1) contrast(1.05);opacity:.82}
.hearth-root .icon .lbl{font-size:12px;color:var(--t2);max-width:88%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root[data-device=phone] .icon .lbl{font-size:11px}
.hearth-root[data-device=phone] .icon{gap:5px}
.hearth-root .mg{width:100%;height:100%;border-radius:24%;display:grid;place-items:center;font-weight:600;font-size:calc(var(--cell)*0.2);
  background:var(--mg-bg-l);color:var(--mg-fg-l)}
.hearth-root[data-mode=dark] .mg,.hearth-root[data-mode=night] .mg{background:var(--mg-bg-d);color:var(--mg-fg-d)}
.hearth-root[data-icons=mono] .mg{background:var(--card-2);color:var(--t2)}
.hearth-root .emoji{width:100%;height:100%;display:grid;place-items:center;font-size:calc(var(--cell)*0.3);line-height:1}
.hearth-root .badge{position:absolute;top:7px;right:7px;min-width:18px;height:18px;border-radius:9px;background:var(--bad);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center;padding:0 5px} /* allow-color: white text on the bad red, as in the sandbox */
.hearth-root .sdot{position:absolute;top:9px;right:9px}
.hearth-root .icon.off .logo{filter:grayscale(1);opacity:.45}
.hearth-root .icon.off .lbl{color:var(--t3)}


/* === src/styles/widget.css === */
/*
 * Widget anatomy: header / hero / caption / body / footer. Moved verbatim from
 * docs/design/sandbox.html (rules under "组件解剖"). M3 renders no widgets; M4
 * and M5 build on this.
 * Changes: .phone becomes :root[data-device=phone]; the bar track colour is the
 * server's \`track\` token, which replaces both of the sandbox's per-mode rules.
 */
.hearth-root .w{display:flex;flex-direction:column;padding:var(--pad)}
.hearth-root .wh{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:500;color:var(--t2);height:18px}
.hearth-root .wh .mini{width:16px;height:16px;border-radius:5px;display:grid;place-items:center;font-size:10px;overflow:hidden}
.hearth-root .wh .mini img{width:100%;height:100%}
.hearth-root .wh .meta{margin-left:auto;font-weight:400;color:var(--t3);font-size:11px}
.hearth-root .hero{font-size:var(--hero);font-weight:600;letter-spacing:-0.03em;line-height:1;color:var(--t1)}
.hearth-root .hero small{font-size:.4em;font-weight:500;letter-spacing:0;color:var(--t2);margin-left:3px}
.hearth-root .lead{font-size:20px;font-weight:600;letter-spacing:-0.02em;line-height:1.2;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.hearth-root .capn{font-size:13px;color:var(--t2);margin-top:6px}
.hearth-root .panel{background:var(--card-2);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}
.hearth-root .foot{margin-top:auto;font-size:11px;color:var(--t3)}
.hearth-root .bar{height:5px;border-radius:3px;background:var(--track);overflow:hidden;margin:6px 0 5px}
.hearth-root .bar b{display:block;height:100%;border-radius:3px;background:var(--accent)}
.hearth-root .bar b.warn{background:var(--warn-dot)}
.hearth-root .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:8px;margin-top:12px;min-width:0}
.hearth-root .stats div{display:flex;flex-direction:column;gap:3px;min-width:0}
.hearth-root .stats span{font-size:11px;color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .stats strong{font-size:22px;font-weight:600;letter-spacing:-0.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root[data-device=phone] .stats strong{font-size:18px}
.hearth-root .stats strong small{font-size:12px;font-weight:500;color:var(--t2);margin-left:1px}
.hearth-root .spark{margin-top:auto;height:44%;width:100%}
.hearth-root[data-device=phone] .spark{height:38%}
.hearth-root .list{margin-top:8px;display:flex;flex-direction:column}
.hearth-root .row{display:flex;align-items:center;gap:9px;height:34px;border-top:1px solid var(--line);font-size:13px}
.hearth-root .row:first-child{border-top:0}
.hearth-root .row .x{color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .row .m{margin-left:auto;font-size:11px;color:var(--t3);white-space:nowrap}
.hearth-root .row .ai{width:18px;height:18px;flex:none}
.hearth-root .row .ai img{width:100%;height:100%}
.hearth-root .dot{width:8px;height:8px;border-radius:50%;background:var(--ok);display:inline-block;flex:none}
.hearth-root .w .dot{width:7px;height:7px}
.hearth-root .dot.ok{background:var(--ok)}
.hearth-root .dot.warn{background:var(--warn-dot)}
.hearth-root .dot.bad{background:var(--bad)}
.hearth-root .dot.off{background:var(--t3);opacity:.45}
.hearth-root .dot.ring{background:transparent;box-shadow:inset 0 0 0 1.6px var(--t3)}
.hearth-root .kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-width:0}
.hearth-root .kpi{background:var(--card-2);border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;min-width:0}
.hearth-root .kpi span{font-size:11px;color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .kpi strong{font-size:20px;font-weight:600;letter-spacing:-0.02em;line-height:1.05;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root[data-device=phone] .kpi strong{font-size:17px}
.hearth-root .kpi strong small{font-size:11px;font-weight:500;color:var(--t2);margin-left:2px}
.hearth-root .split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;min-width:0;min-height:0}
.hearth-root .split>*{min-width:0;min-height:0}
.hearth-root .skel{display:flex;flex-direction:column;gap:8px;min-width:0}
.hearth-root .skel i{display:block;height:11px;border-radius:4px;background:var(--track);flex:none}
.hearth-root .skel i.lg{height:28px}
.hearth-root .chip{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:11px;background:var(--card-2);font-size:11px;color:var(--t2)}
.hearth-root .cnt{min-width:18px;height:18px;border-radius:9px;background:var(--card-2);color:var(--t1);font-size:11px;display:grid;place-items:center;padding:0 5px}
.hearth-root .cells{display:flex;flex-wrap:wrap;gap:4px;margin-top:14px}
.hearth-root .cells i{width:12px;height:12px;border-radius:3px;background:var(--ok);opacity:.55}
.hearth-root .cells i.cb{background:var(--bad);opacity:1}
.hearth-root .cells i.cw{background:var(--warn-dot);opacity:1}


/* === src/styles/menu.css === */
/*
 * Context menu: a solid floating layer, no background blur. Moved from
 * docs/design/sandbox.html (rules under "右键菜单").
 * Changes: the menu is positioned against the viewport (position: fixed) so
 * ContextMenu can place it from pointer coordinates; the sandbox's
 * display:none / .menuon switch is dropped because the component is only
 * mounted while a menu is open. The dashed style for sizes without a widget
 * (visual direction §10.1) is added by B6 in overlay.css.
 */
.hearth-root .menu{position:fixed;z-index:20;width:248px;background:var(--menu);border:1px solid var(--line-2);border-radius:14px;box-shadow:var(--shadow-lift);padding:6px;font-size:13px}
.hearth-root .menu .hd{display:flex;gap:10px;align-items:center;padding:8px 8px 10px}
.hearth-root .menu .hd img{width:32px;height:32px}
.hearth-root .menu .hd b{font-weight:600;display:block}
.hearth-root .menu .hd span{font-size:11px;color:var(--t3)}
.hearth-root .menu hr{border:0;border-top:1px solid var(--line);margin:4px 2px}
.hearth-root .mi{display:flex;align-items:center;height:32px;padding:0 10px;border-radius:8px;color:var(--t1)}
.hearth-root .mi:hover,.hearth-root .mi.h{background:var(--card-2)}
.hearth-root .mi .r{margin-left:auto;color:var(--t3);font-size:12px}
.hearth-root .mi.danger{color:var(--bad)}
.hearth-root .menu .note{margin:0;padding:6px 10px 8px;color:var(--t2);font-size:12px;line-height:1.5}
.hearth-root .sizes{display:flex;gap:4px;padding:4px 6px 6px}
.hearth-root .sizes button{flex:1;height:28px;border-radius:7px;background:var(--card-2);font-size:12px;color:var(--t2)}
.hearth-root .sizes button.on{background:var(--accent);color:var(--on-accent)}


/* === src/styles/toast.css === */
/*
 * Toast. Moved from docs/design/sandbox.html.
 * Changes: position: fixed (the sandbox's frame is the page here), shown
 * whenever mounted instead of only while editing, z-index above the menu, and
 * the action is a <button> (reset to look like the sandbox's <u>).
 */
.hearth-root .toast{position:fixed;z-index:30;left:50%;bottom:22px;transform:translateX(-50%);max-width:min(560px,calc(100vw - 24px));background:var(--t1);color:var(--canvas);border-radius:12px;padding:10px 14px;font-size:13px;display:flex;gap:12px;align-items:center;box-shadow:var(--shadow-lift)}
.hearth-root .toast>span{min-width:0;line-height:1.45;overflow-wrap:anywhere}
.hearth-root .toast-copy{flex:none;width:26px;height:26px;border-radius:7px;display:grid;place-items:center;color:var(--canvas);opacity:.78;transition:opacity .15s,background .15s}
.hearth-root .toast-copy:hover{opacity:1;background:color-mix(in srgb,var(--canvas) 14%,transparent)}
.hearth-root .toast-copy svg{width:15px;height:15px}
.hearth-root .toast u{text-decoration:none;color:var(--canvas);font-weight:600;opacity:.85}


/* === src/styles/preview.css === */
/*
 * The interactive preview of an app's page (EmbedPreview), and what the
 * preview of a widget page changes about that page (Preview). The preview of
 * an app card keeps overlay.css's .pv-scrim / .pv. Colours are semantic tokens
 * only. Stacking: preview 25, the picker 26, the toast 30.
 */

/* ---- the page of an app: whole, to click and scroll in ---- */

/* Where it goes is set inline: in the middle of a desktop's viewport, or over a phone's home screen. */
.hearth-root .pvx-scrim{position:fixed;z-index:25;background:var(--scrim);animation:pvx-fade .18s ease-out}
.hearth-root .pvx-scrim.is-closing{pointer-events:none;animation:pvx-fade-out .19s ease-in forwards}
@keyframes pvx-fade{from{opacity:0}to{opacity:1}}
@keyframes pvx-fade-out{from{opacity:1}to{opacity:0}}
.hearth-root .pvx{position:fixed;display:flex;flex-direction:column;overflow:hidden;background:var(--card);border:1px solid var(--line-2);border-radius:16px;box-shadow:var(--shadow-lift);color:var(--t1);transition:left .18s cubic-bezier(.2,.9,.2,1),top .18s cubic-bezier(.2,.9,.2,1),width .18s cubic-bezier(.2,.9,.2,1),height .18s cubic-bezier(.2,.9,.2,1)}
.hearth-root .pvx.is-entering{opacity:0;pointer-events:none;animation:none;transition:none}
.hearth-root .pvx.is-opening{transition:none;animation:pvx-in .24s cubic-bezier(.2,.9,.2,1)}
.hearth-root .pvx.is-closing{pointer-events:none;transition:none;animation:pvx-out .19s cubic-bezier(.32,0,.2,1) forwards}
.hearth-root .pvx:focus{outline:none}
/* Filling a phone's screen: square and flat. */
.hearth-root .pvx.is-full{border:0;border-radius:0;box-shadow:none}
@keyframes pvx-in{0%{opacity:.35;transform:translate3d(var(--pvx-dx,0px),var(--pvx-dy,0px),0) scale(var(--pvx-sx,.92),var(--pvx-sy,.92))}35%{opacity:1}100%{opacity:1;transform:translate3d(0,0,0) scale(1,1)}}
@keyframes pvx-out{0%{opacity:1;transform:translate3d(0,0,0) scale(1,1)}65%{opacity:1}100%{opacity:0;transform:translate3d(var(--pvx-dx,0px),var(--pvx-dy,0px),0) scale(var(--pvx-sx,.92),var(--pvx-sy,.92))}}
@media (prefers-reduced-motion:reduce){.hearth-root .pvx-scrim,.hearth-root .pvx,.hearth-root .pvx.is-opening,.hearth-root .pvx-scrim.is-closing,.hearth-root .pvx.is-closing{animation:none;transition:none}}

.hearth-root .pvx-page{position:relative;flex:1;min-height:0;background:var(--card)}
.hearth-root .pvx-frame{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;opacity:0}
.hearth-root .pvx-frame.loaded{opacity:1;transition:opacity .12s ease-out}
/* The bars while waiting, as the skeleton of a card. Delayed past the open animation so fast loads never flash a skeleton. */
.hearth-root .pvx-wait,.hearth-root .pvx-skel{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:12px;pointer-events:none}
.hearth-root .pvx-wait i,.hearth-root .pvx-skel i{display:block;height:10px;border-radius:4px;background:var(--card-2)}
.hearth-root .pvx-wait i:nth-child(1),.hearth-root .pvx-skel i:nth-child(1){width:45%}
.hearth-root .pvx-wait i:nth-child(2),.hearth-root .pvx-skel i:nth-child(2){width:70%;height:22px}
.hearth-root .pvx-wait i:nth-child(3),.hearth-root .pvx-skel i:nth-child(3){width:55%}
.hearth-root .pvx-skel{background:var(--card)}
/* Over the page while the server's look at it is still out: the opaque cover stays at once so a refused page is never flashed, while the bars wait. */
.hearth-root .pvx-wait{z-index:2;background:var(--card)}
.hearth-root .pvx-wait i,.hearth-root .pvx-skel i{opacity:0;animation:pvx-skel-in .16s ease-out .24s forwards}
@keyframes pvx-skel-in{to{opacity:1}}
@media (prefers-reduced-motion:reduce){.hearth-root .pvx-skel i,.hearth-root .pvx-wait i{animation:pvx-skel-in .01ms linear .24s forwards}}
/* A notice is laid out by the room it has. */
.hearth-root .pvx-notice{position:absolute;inset:0;container-type:size}
.hearth-root .pvx-notice .ec-ac .btn{height:30px;padding:0 12px;font-size:12.5px}

/* ---- the bar under the page: whose page it is, and the three ways out ---- */

.hearth-root .pvx-bar{flex:none;display:flex;align-items:center;flex-wrap:nowrap;gap:6px 8px;padding:8px 12px;border-top:1px solid var(--line-2);background:var(--menu);font-size:12px;color:var(--t1)}
.hearth-root .pvx.is-narrow .pvx-bar{flex-wrap:wrap}
.hearth-root .pvx-ttl{display:flex;align-items:center;gap:6px;min-width:0;margin-right:auto;white-space:nowrap;color:var(--t2)}
/* Too narrow for all on one row: the name above, the buttons below. */
.hearth-root .pvx.is-narrow .pvx-ttl{flex-basis:100%;margin-right:0}
.hearth-root .pvx-mini{width:18px;height:18px;border-radius:5px;background:var(--card-2);display:grid;place-items:center;font-size:11px;flex:none}
.hearth-root .pvx-name{min-width:0;overflow:hidden;text-overflow:ellipsis}
.hearth-root .pvx-tag{font-size:11px;color:var(--t3);flex:none}
.hearth-root .pvx-bar .btn{height:32px;padding:0 11px;border-radius:8px;font-size:12px;white-space:nowrap}
.hearth-root .pvx-bar kbd{font:inherit;font-size:11px;font-weight:400;opacity:.65}
.hearth-root .pvx-controls{display:flex;align-items:center;gap:8px;flex:0 1 auto;min-width:0}
.hearth-root .pvx.is-narrow .pvx-controls{flex:1 0 100%;justify-content:flex-start}
.hearth-root .pvx.is-narrow .pvx-controls.has-agent{justify-content:space-between}
.hearth-root .pvx-agent-actions{display:inline-flex;align-items:center;gap:6px;flex:0 1 auto;min-width:0}
.hearth-root .pvx-bar .pvx-agent-btn{height:32px;min-width:32px;max-width:112px;padding:0 10px;flex:0 1 auto;justify-content:center;overflow:hidden;background:var(--card-2)}
.hearth-root .pvx.is-narrow .pvx-bar .pvx-agent-btn{max-width:88px;padding:0 8px}
.hearth-root .pvx-bar .pvx-agent-btn.is-active{background:var(--accent-soft);border-color:var(--accent);color:var(--t1)}
.hearth-root .pvx-agent-lbl{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hearth-root .pvx-sep{width:1px;height:18px;background:var(--line-2);flex:none}
.hearth-root .pvx-sys-actions{display:inline-flex;align-items:center;gap:8px;flex:none}
.hearth-root .pvx-bar .pvx-more{width:32px;height:32px;padding:0;justify-content:center;flex:none}
.hearth-root .pvx-bar .pvx-more svg{width:16px;height:16px;display:block}
.hearth-root .pvx-bar .pvx-more.is-open{background:var(--card-2);border-color:var(--accent)}
.hearth-root .pvx-more-menu{position:fixed;z-index:26;min-width:196px;max-width:calc(100vw - 16px);padding:5px;border-radius:12px;background:var(--menu);border:1px solid var(--line-2);box-shadow:var(--shadow-lift);display:flex;flex-direction:column;gap:2px;font-size:12.5px;color:var(--t1)}
.hearth-root .pvx-more-item{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;height:32px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:var(--t1);font:inherit;text-align:left;cursor:pointer;white-space:nowrap}
.hearth-root .pvx-more-item:hover,.hearth-root .pvx-more-item:focus-visible{background:var(--card-2);outline:none}
.hearth-root .pvx-more-item.pri{color:var(--accent);font-weight:500}
.hearth-root .pvx-more-item:disabled{opacity:.45;cursor:default}
.hearth-root .pvx-more-key{font:inherit;font-size:11px;color:var(--t3)}
.hearth-root .pvx-more-sep{border:0;border-top:1px solid var(--line);margin:3px 4px}

/* ---- the page of a widget, magnified (Preview) ---- */

/* Display-only on the board (RegionFrame: the frame takes no pointer, a cover is over it); in the preview it can be clicked and scrolled. Its sandbox stays without allow-same-origin, so a page of Hearth's own never acts as the user. */
.hearth-root .pv .wf-frame{pointer-events:auto}
.hearth-root .pv .wf-cover{display:none}


/* === src/styles/edit.css === */
/*
 * Edit-mode rules. Moved from docs/design/sandbox.html (every \`.frame.editing\`
 * rule, plus .del). \`.app.editing\` replaces \`.frame.editing\`; App.tsx sets the
 * class while store.edit is not null.
 *
 * Notes for B7:
 *  - \`.slot.drag\` is the placeholder look of the block being dragged (card-2).
 *    The translate / rotate / scale in \`.slot.drag .t\` is the sandbox's frozen
 *    demo pose; a live drag sets an inline transform on \`.t\`, which overrides it.
 *  - The dot grid needs --cell and the gap (--g on a phone, otherwise --gap) as
 *    on the sandbox frame, and moves with the board.
 */
.hearth-root .edit-only{display:none}
.hearth-root .editing .edit-only{display:inline-flex}
.hearth-root .editing .view-only{display:none}

.hearth-root .editing .board{background-image:radial-gradient(circle,var(--line-2) 1.2px,transparent 1.4px);background-size:calc(var(--cell) + var(--g,var(--gap))) calc(var(--cell) + var(--g,var(--gap)));background-position:calc(var(--cell)/2 + 0px) calc(var(--cell)/2 + 0px)}
.hearth-root .editing .slot.drag{background:var(--card-2)}
.hearth-root .editing .slot.drag .t{transform:translate(46px,30px) rotate(-3deg) scale(1.04);box-shadow:var(--shadow-lift);z-index:5}
.hearth-root .editing .t .del{display:grid}
.hearth-root .del{display:none;position:absolute;top:-7px;left:-7px;width:18px;height:18px;border-radius:50%;background:var(--card-2);border:1px solid var(--line-2);color:var(--t2);place-items:center;font-size:13px;line-height:1;z-index:2}


/* === src/home/overlay.css === */
/*
 * Context menu additions and the preview (B6). styles/menu.css holds the
 * sandbox's menu rules and is not edited; everything the sandbox does not
 * have lives here. Colours are semantic tokens only.
 * Stacking: panels 15, menu 20, preview 25, toast 30 (styles/toast.css).
 */

/* ---- context menu ---- */
.hearth-root .menu { animation: ov-in .14s var(--ease, cubic-bezier(.2, .8, .2, 1)); transform-origin: top left; }
.hearth-root .menu:focus { outline: none; }
@keyframes ov-in { from { opacity: 0; transform: scale(.98); } to { opacity: 1; transform: none; } }

/* Entries are <button>s; the sandbox styled <div>s. */
.hearth-root .menu button.mi { width: 100%; text-align: left; }
.hearth-root .menu .mi:focus { outline: none; background: var(--card-2); }
.hearth-root .menu .mi[aria-disabled=true] { color: var(--t3); cursor: default; }
.hearth-root .menu .mi[aria-disabled=true]:hover { background: transparent; }
.hearth-root .menu .mi .r { max-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Header: logo box, name, status line. A button when there is a remote address to copy. */
.hearth-root .menu .hd { width: 100%; text-align: left; }
.hearth-root .menu .hd-btn { border-radius: 8px; cursor: pointer; }
.hearth-root .menu .hd-btn:hover, .hearth-root .menu .hd-btn:focus { outline: none; background: var(--card-2); }
.hearth-root .menu .hd-logo { width: 32px; height: 32px; flex: none; display: grid; place-items: center; border-radius: 24%; }
.hearth-root .menu .hd-logo img { width: 100%; height: 100%; min-width: 0; min-height: 0; object-fit: contain; display: block; }
.hearth-root .menu .hd-logo .mg { font-size: 15px; }
.hearth-root .menu .hd-logo .emoji { font-size: 22px; }
.hearth-root .menu .hd-text { min-width: 0; }
.hearth-root .menu .hd-text b, .hearth-root .menu .hd-text span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hearth-root .menu .hd-text span { display: block; }
.hearth-root .menu .hd .dot { width: 6px; height: 6px; margin-right: 5px; vertical-align: 1px; }
.hearth-root .menu .hd .hd-down { background: var(--bad); }

/* "显示为": the sandbox's inline label, and dashed buttons for sizes without a widget. */
/* In the dark looks card-2 sits within a hair of the menu, so the size buttons
   vanished into it; there they take the canvas, the one surface apart from it.
   The current size is left out: its text is on-accent (near-black) from menu.css
   and only reads on the accent background, not on the canvas. */
.hearth-root[data-mode=dark] .sizes button:not(.missing):not(.on),.hearth-root[data-mode=night] .sizes button:not(.missing):not(.on){background:var(--canvas)}
.hearth-root .sz-label { font-size: 11px; color: var(--t3); padding: 6px 10px 2px; }
.hearth-root .sizes button.missing { background: transparent; border: 1px dashed var(--line-2); }
.hearth-root .sizes button.missing.on { background: var(--accent); color: var(--on-accent); border-color: var(--on-accent); }

/* ---- preview ---- */
.hearth-root .pv-scrim {
  position: fixed;
  inset: 0;
  z-index: 25;
  display: grid;
  place-items: center;
  background: var(--scrim);
  animation: pv-fade .18s ease-out;
}
.hearth-root .pv-scrim.is-closing {
  pointer-events: none;
  animation: pv-fade-out .19s ease-in forwards;
}
@keyframes pv-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pv-fade-out { from { opacity: 1; } to { opacity: 0; } }

/* The card keeps its natural size; --pv-k magnifies it around its centre. */
.hearth-root .pv {
  flex: none;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--r);
  box-shadow: var(--shadow-lift);
  transform: scale(var(--pv-k, 1));
  animation: pv-in .22s cubic-bezier(.2, .9, .2, 1);
}
.hearth-root .pv.is-closing {
  pointer-events: none;
  animation: pv-out .19s cubic-bezier(.32, 0, .2, 1) forwards;
}
.hearth-root .pv:focus { outline: none; }
@keyframes pv-in {
  0% { opacity: .35; transform: translate3d(var(--pv-dx, 0px), var(--pv-dy, 0px), 0) scale(var(--pv-sx, calc(var(--pv-k, 1) * .94)), var(--pv-sy, calc(var(--pv-k, 1) * .94))); }
  35% { opacity: 1; }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(var(--pv-k, 1), var(--pv-k, 1)); }
}
@keyframes pv-out {
  0% { opacity: 1; transform: translate3d(0, 0, 0) scale(var(--pv-k, 1), var(--pv-k, 1)); }
  65% { opacity: 1; }
  100% { opacity: 0; transform: translate3d(var(--pv-dx, 0px), var(--pv-dy, 0px), 0) scale(var(--pv-sx, calc(var(--pv-k, 1) * .94)), var(--pv-sy, calc(var(--pv-k, 1) * .94))); }
}
.hearth-root .pv-scrim.is-closing .pv-hint {
  animation: pv-fade-out .14s ease-in forwards;
}
@media (prefers-reduced-motion: reduce) {
  .hearth-root .pv-scrim, .hearth-root .pv, .hearth-root .pv-scrim.is-closing, .hearth-root .pv.is-closing, .hearth-root .pv-scrim.is-closing .pv-hint { animation: none; }
}

/* The hint sits on the dark scrim, so it gets a solid pill of its own. */
.hearth-root .pv-hint {
  position: fixed;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--menu);
  border: 1px solid var(--line-2);
  color: var(--t2);
  font-size: 12px;
  white-space: nowrap;
}

/* App card (M3 preview content) */
.hearth-root .appcard { height: 100%; display: flex; align-items: center; gap: 20px; padding: 20px 24px; container-type: size; }
.hearth-root .ac-logo { width: 56px; height: 56px; flex: none; display: grid; place-items: center; border-radius: 24%; }
.hearth-root .ac-logo img { width: 100%; height: 100%; min-width: 0; min-height: 0; object-fit: contain; display: block; }
.hearth-root .ac-logo .mg { font-size: 27px; }
.hearth-root .ac-logo .emoji { font-size: 40px; }
.hearth-root .ac-text { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.hearth-root .ac-name { font-size: 20px; font-weight: 600; color: var(--t1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hearth-root .ac-status { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--t2); }
.hearth-root .ac-status .dot { width: 6px; height: 6px; }
.hearth-root .ac-status .ac-down { background: var(--bad); }
.hearth-root .ac-desc {
  font-size: 13px;
  color: var(--t2);
  line-height: 1.45;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.hearth-root .ac-url { font-size: 11px; color: var(--t3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Where the app came from, under the name: the tag the「添加应用」panel gives the app, then the
   container or the process and port. */
.hearth-root .ac-src { display: flex; align-items: center; gap: 6px; flex: none; min-width: 0; font-size: 12px; color: var(--t2); white-space: nowrap; overflow: hidden; }
.hearth-root .ac-src .tag { height: 18px; padding: 0 6px; border-radius: 5px; font-size: 11px; }
.hearth-root .ac-src-meta { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* The description gives way on a card too short for everything (a narrow phone): one line, then none.
   The card is two cells tall; a container query measures the room inside its padding, where the
   text needs 125px with two description lines and the status line, 106 with one line, 83 with
   none, and 21px less at each step without the status line. Each limit is a hair above what the
   fuller card needs, because the room is rarely a whole number of pixels. */
@container (max-height: 125.5px) { .hearth-root .appcard[data-status] .ac-desc { -webkit-line-clamp: 1; } }
@container (max-height: 104.5px) { .hearth-root .appcard:not([data-status]) .ac-desc { -webkit-line-clamp: 1; } }
@container (max-height: 106.5px) { .hearth-root .appcard[data-status] .ac-desc { display: none; } }
@container (max-height: 85.5px) { .hearth-root .appcard:not([data-status]) .ac-desc { display: none; } }


/* === src/home/home.css === */
/*
 * Home screen: page frame, safe areas, scroller, slots, fallback tiles, empty state.
 * Loaded after styles/*.css (HomeScreen imports it), and the slot rules are
 * scoped under .board so they win over styles/tile.css.
 * Colours are semantic tokens only; \`black\` below is a mask alpha, not a colour.
 */
.hearth-root { --rail-w: 44px; }
.hearth-root .home {
  --ease: cubic-bezier(.2, .8, .2, 1);
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  /* The cut-out and the home indicator stay clear of everything (0 on a desktop browser). */
  padding-top: env(safe-area-inset-top, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  padding-left: env(safe-area-inset-left, 0px);
}

/* Horizontal flow: the page does not scroll, the scroller does. */
.hearth-root .home[data-flow=horizontal] {
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.hearth-root .home-head { flex: none; }
.hearth-root .top .tb { margin-left: auto; }
.hearth-root .brand { min-width: 0; }
.hearth-root .brand .host { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hearth-root .btn:disabled { opacity: .5; cursor: default; }

/* A phone held sideways has no top bar while browsing; while editing a thin strip
   with the edit buttons sits above the board. */
.hearth-root .home-head.is-strip .top { height: 32px; margin-bottom: 8px; }
.hearth-root .home-head.is-strip .ed-tb .btn { height: 32px; }

/* The live connection is down: a quiet word next to the name (a dot alone on a phone). */
.hearth-root .brand .conn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 11px;
  background: var(--card-2);
  color: var(--t2);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}
.hearth-root .brand .conn .dot.warn { background: var(--warn-dot); }
.hearth-root[data-device=phone] .brand .conn { width: 22px; padding: 0; justify-content: center; }
.hearth-root[data-device=phone] .brand .conn-t { display: none; }

/* A classic scrollbar must not change the width the vertical flow is measured against. */
.hearth-root:has(.home[data-flow=vertical]) { scrollbar-gutter: stable; }
/* Horizontal flow never bounces vertically at the document level. */
.hearth-root:has(.home[data-flow=horizontal]) { overscroll-behavior-y: none; }

/* The scroller starts TOP_BLEED above the board (the canvas has the same padding on top), so
   outlines and the hover lift of the first row are not clipped while the board stays put. */
.hearth-root .scroll-wrap {
  position: relative;
  margin-top: calc(-1 * var(--bleed));
}
.hearth-root .home[data-flow=horizontal] .scroll-wrap { flex: 1; min-height: 0; }
.hearth-root .canvas { position: relative; }

.hearth-root .scroller { height: 100%; }
.hearth-root .home[data-flow=horizontal] .scroller {
  overflow-x: auto;
  overflow-y: hidden;
  /* \`none\`, not \`contain\`: contain only stops scroll chaining; an overscrolling
     horizontal swipe at an edge would still leave the page as history back /
     forward. \`none\` keeps that gesture inside the board. */
  overscroll-behavior-x: none;
  scrollbar-width: none;
  scroll-snap-type: x proximity;
  --fl: 0px;
  --fr: 0px;
  -webkit-mask-image: linear-gradient(to right, transparent 0, black var(--fl), black calc(100% - var(--fr)), transparent 100%);
  mask-image: linear-gradient(to right, transparent 0, black var(--fl), black calc(100% - var(--fr)), transparent 100%);
}
.hearth-root .home[data-flow=horizontal] .scroller::-webkit-scrollbar { display: none; }
/* A long press on an empty spot opens the board's menu: no text selection or callout under the finger. */
.hearth-root .scroller { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }

/* A panel is docked beside the home screen (App.tsx sets data-panel="side" and
   data-side). The board keeps the size it had, so nothing is repacked smaller;
   the area that shows it gets narrower and scrolls sideways for what no longer
   fits. The yield is the panel (360px, 300px on a phone) and the 12px on each side of it. */
.hearth-root .app[data-panel=side] { --panel-yield: 384px; }
.hearth-root[data-device=phone] .app[data-panel=side] { --panel-yield: 324px; }
.hearth-root .app[data-panel=side][data-side=right] .scroll-wrap { margin-right: var(--panel-yield); }
.hearth-root .app[data-panel=side][data-side=left] .scroll-wrap { margin-left: var(--panel-yield); }
.hearth-root .app[data-panel=side] .scroller {
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}
.hearth-root .app[data-panel=side] .scroller::-webkit-scrollbar { display: none; }

/* Edge fades. These must keep the full \`.home[data-flow=horizontal]\` scope: as
   bare \`.scroller[data-fade-left]\` they lose to the \`--fl: 0px\` default above
   on specificity, and the fades never show. */
.hearth-root .home[data-flow=horizontal] .scroller[data-fade-left] { --fl: 40px; }
.hearth-root .home[data-flow=horizontal] .scroller[data-fade-right] { --fr: 40px; }
/* Snapping fights small wheel steps and edge auto-scroll while dragging.
   Keep the full \`.home[data-flow=horizontal]\` scope so it beats the
   \`scroll-snap-type: x proximity\` rule above on specificity. */
.hearth-root .home[data-flow=horizontal] .scroller[data-wheeling],
.hearth-root .app.editing .home[data-flow=horizontal] .scroller { scroll-snap-type: none; }

/* One anchor per column; scroll-padding-left (inline) puts the snapped column at the margin. */
.hearth-root .snap { position: absolute; top: 0; width: 1px; height: 1px; scroll-snap-align: start; pointer-events: none; }

/* Position bar: a 160 x 4 track with a 16px tall hit area. */
.hearth-root .pos {
  position: absolute;
  left: 50%;
  bottom: 10px;
  width: 160px;
  height: 16px;
  margin-left: -80px;
  cursor: pointer;
  touch-action: none;
}
.hearth-root .pos[hidden] { display: none; }
.hearth-root .pos::before {
  content: "";
  position: absolute;
  left: 0; right: 0; top: 6px;
  height: 4px;
  border-radius: 2px;
  background: var(--track);
}
.hearth-root .pos .thumb {
  position: absolute;
  left: 0; top: 6px;
  height: 4px;
  border-radius: 2px;
  background: var(--t3);
}
.hearth-root .pos:hover .thumb { background: var(--t2); }

/* In phone-horizontal, symmetric padBottom clears the thin home indicator without leaving a blank band below .pos. */
.hearth-root .home[data-layout=phone-horizontal] { padding-bottom: 0; }
.hearth-root .home[data-layout=phone-horizontal] .pos { bottom: 2px; }

/* Slots: absolute, placed with transform, resized with width / height. */
.hearth-root .board .slot {
  position: absolute;
  left: 0;
  top: 0;
  transition: transform .2s var(--ease), width .26s var(--ease), height .26s var(--ease);
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}
@media (prefers-reduced-motion: reduce) {
  .hearth-root .board .slot { transition: none; }
}
.hearth-root .board .slot .t {
  transition: opacity .18s var(--ease), transform .2s var(--ease), box-shadow .2s;
}
.hearth-root .board .slot.is-previewing .t {
  opacity: 0;
  transform: scale(.96);
  pointer-events: none;
  transition: opacity .18s var(--ease), transform .18s var(--ease);
}
@media (prefers-reduced-motion: reduce) {
  .hearth-root .board .slot .t,
  .hearth-root .board .slot.is-previewing .t { transition: none; }
}
.hearth-root .t { cursor: pointer; }

/* Hover and the selected block: an outline in the accent colour, so both
   states are plain to see. The selected block (\`.sel\`: the one a menu is open
   on, or the last one hovered, focused or dropped) gets the full accent. */
.hearth-root .board .t:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-lift);
  outline: 2px solid color-mix(in srgb, var(--accent) 45%, transparent);
  outline-offset: 2px;
}
.hearth-root .board .t.sel { outline: 2px solid var(--accent); outline-offset: 2px; }

/* Enlarged-logo placeholder for sizes without a widget (M3). Same look as .icon, sized to the block. */
.hearth-root .fb { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
.hearth-root .fb .logo { flex: none; display: grid; place-items: center; border-radius: 24%; }
.hearth-root .fb .logo img { width: 100%; height: 100%; min-width: 0; min-height: 0; object-fit: contain; display: block; }
.hearth-root .fb .logo .mg { font-size: calc(var(--fb-logo) * .476); }
.hearth-root .fb .logo .emoji { font-size: calc(var(--fb-logo) * .714); }
.hearth-root[data-icons=mono] .fb .logo img { filter: grayscale(1) contrast(1.05); opacity: .82; }
.hearth-root .fb .lbl { font-size: 13px; font-weight: 500; color: var(--t1); max-width: 84%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* The placeholder of a block whose card could not be drawn (home/TileBoundary.tsx): the same, with the way back under the name. */
.hearth-root .fb.broken .fb-fix { flex: none; height: 26px; padding: 0 10px; border-radius: 999px; font: inherit; font-size: 12px; font-weight: 500; color: var(--t2); background: var(--card); border: 1px solid var(--line-2); cursor: pointer; }
.hearth-root .fb.broken .fb-fix:hover { color: var(--t1); border-color: var(--t3); }
.hearth-root .fb.broken .fb-fix:disabled { cursor: default; opacity: .6; }

/* Spacer: invisible while browsing, a dashed frame with a way to add something while editing. */
.hearth-root .t.spacer-box {
  background: transparent;
  border: 1.5px dashed var(--line-2);
  box-shadow: none;
  cursor: default;
}
.hearth-root .t.spacer-box:hover { transform: none; box-shadow: none; outline: none; }
.hearth-root .sp-add {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: inherit;
  color: var(--t3);
  font-size: 22px;
  line-height: 1;
}
.hearth-root .sp-add:hover, .hearth-root .sp-add:focus-visible { color: var(--t1); background: var(--card-2); }
.hearth-root .sp-add:focus-visible { outline: none; }

/* Empty state card (m size). */
.hearth-root .empty .t { cursor: default; align-items: flex-start; }
.hearth-root .empty .t:hover { transform: none; box-shadow: none; outline: none; }
.hearth-root .empty h2 { font-size: 15px; font-weight: 600; color: var(--t1); }
.hearth-root .empty p { font-size: 13px; color: var(--t2); margin-top: 6px; line-height: 1.5; }
.hearth-root .empty .btn { margin-top: auto; }

.hearth-root .layout-error { margin-top: 8vh; }

/* ---- health dot ---- */
.hearth-root .brand .hp{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:6px;margin-left:-2px}
.hearth-root .brand .hp:hover{background:var(--card-2)}
.hearth-root .brand .hp .dot.warn{background:var(--warn-dot)}
.hearth-root .brand .hp .dot.bad{background:var(--bad)}
.hearth-root .home-head .tb .ib[aria-expanded=true]{background:var(--card-2)}
.hearth-root .empty .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}
.hearth-root .empty .acts .btn{margin-top:0}


/* === src/icon/icon.css === */
/* B8 icon internals. .appicon-box fills the host .logo box and optionally
   carries the dark-mode plate (the sandbox .logo.darklogo rules, re-hosted
   here so every host — tile, fallback tile, menu header, preview card — gets
   the plate without knowing about it). Colors come from tokens only. */

.hearth-root .appicon-box {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.hearth-root .appicon-box img {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  object-fit: contain;
}

/* A dark logo in dark mode, with no dedicated dark version, sits on the
   plate with 9% padding (visual direction §6). */
.hearth-root .appicon-box.plate {
  background: var(--plate);
  padding: 9%;
  box-sizing: border-box;
  border-radius: 24%;
}

/* The mono mask (an explicit mono asset in mono icon style) paints with the
   text colour; without one, the grayscale filter in styles/tile.css applies. */
.hearth-root .appicon-box.mono-mask {
  background: var(--t1);
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

/* The icon of an official app: a rounded square in card-2 with a line
   drawing in t2 and one stroke in the accent, as the two samples draw it.
   It is not a file, so it follows the theme; in the mono icon style the
   accent stroke is t2 as well. It fills the box its host gives it. */
.hearth-root .builtin-icon {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border-radius: 27%;
  background: var(--card-2);
}

.hearth-root .builtin-icon svg {
  width: 54%;
  height: 54%;
  fill: none;
  stroke: var(--t2);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hearth-root .builtin-icon svg .acc {
  stroke: var(--accent);
}

.hearth-root[data-icons=mono] .builtin-icon svg .acc {
  stroke: var(--t2);
}


/* === src/edit/edit.css === */
/*
 * Edit mode, drag and drop, library, dialogs (B7). styles/edit.css (B4)
 * holds the sandbox's rules (dot grid, "−", the frozen .slot.drag pose) and is
 * not edited; everything live is here. Colours are semantic tokens only.
 * Stacking: drawer 15, banner 18, menu 20, preview 25, toast 30,
 * lifted block 35, dialog 40.
 */

/* ---- blocks while editing ---- */
.hearth-root .app.editing .board .slot .t { cursor: grab; }
.hearth-root .app.editing .board .slot .del { cursor: pointer; }
.hearth-root .app.editing .board .slot img { -webkit-user-drag: none; }

/* Placeholder: the block's own slot stays in the grid as a card-2 hole and
   moves with the order; its content floats in .drag-ghost. This overrides the
   sandbox's frozen demo pose on \`.slot.drag .t\`. */
.hearth-root .app.editing .board .slot.drag { background: var(--card-2); }
.hearth-root .app.editing .board .slot.drag .t { visibility: hidden; transform: none; }

.hearth-root.hearth-dragging, .hearth-root.hearth-dragging * { cursor: grabbing !important; }

/* ---- the lifted block ---- */
.hearth-root .drag-ghost {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 35;
  pointer-events: none;
  will-change: transform;
  border-radius: var(--r);
}
.hearth-root .drag-ghost > .t { transition: box-shadow .12s cubic-bezier(.2, .8, .2, 1); }
.hearth-root .drag-ghost > .t:hover { transform: none; }
.hearth-root .drag-ghost.up > .t { box-shadow: var(--shadow-lift); }
.hearth-root .drag-ghost.settle { transition: transform .22s cubic-bezier(.2, .8, .2, 1); }
.hearth-root .drag-ghost.settle > .t { box-shadow: var(--shadow); transition-duration: .22s; }
@media (prefers-reduced-motion: reduce) {
  .hearth-root .drag-ghost, .hearth-root .drag-ghost > .t { transition: none !important; }
}

/* ---- toolbar ---- */
.hearth-root .ed-tb { min-width: 0; }
.hearth-root .ed-tb .btn svg { width: 16px; height: 16px; margin-right: 0; }
.hearth-root .ed-tb .btn[aria-pressed=true] { background: var(--card-2); }
.hearth-root .ed-tb .ib[aria-pressed=true] { background: var(--card-2); color: var(--t1); }
.hearth-root .ed-ib { width: 32px; height: 32px; border-radius: 9px; }
.hearth-root .ed-ib:disabled { opacity: .4; cursor: default; }
.hearth-root .ed-ib:disabled:hover { background: transparent; }
.hearth-root .ed-stale {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: 14px;
  background: var(--card-2);
  color: var(--t2);
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.hearth-root .ed-stale .dot { background: var(--warn-dot); }
.hearth-root[data-device=phone] .ed-tb { gap: 4px; }
.hearth-root[data-device=phone] .ed-tb .ed-txt { display: none; }
.hearth-root[data-device=phone] .ed-tb .ed-add,
.hearth-root[data-device=phone] .ed-tb .ed-link,
.hearth-root[data-device=phone] .ed-tb .ed-compact { padding: 0 9px; }
.hearth-root[data-device=phone] .ed-stale { padding: 0 9px; }

/* ---- dialog ---- */
.hearth-root .ed-scrim {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: grid;
  place-items: center;
  padding: 16px;
  background: var(--scrim);
  animation: ed-fade .14s ease-out;
}
.hearth-root .ed-dlg {
  width: min(400px, 100%);
  padding: 20px 20px 16px;
  background: var(--menu);
  color: var(--t1);
  border: 1px solid var(--line-2);
  border-radius: 14px;
  box-shadow: var(--shadow-lift);
  animation: ed-in .14s cubic-bezier(.2, .8, .2, 1);
}
.hearth-root .ed-dlg h2 { font-size: 15px; font-weight: 600; }
.hearth-root .ed-dlg p { margin-top: 8px; font-size: 13px; line-height: 1.5; color: var(--t2); }
.hearth-root .ed-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; flex-wrap: wrap; }
.hearth-root .ed-qlink { width: min(440px, 100%); }
.hearth-root .ed-qlink-field { margin-top: 14px; }
.hearth-root .ed-qlink-input {
  width: 100%;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--line-2);
  border-radius: 10px;
  background: var(--card);
  color: var(--t1);
  font-size: 13.5px;
  outline: none;
  transition: border-color .12s ease;
}
.hearth-root .ed-qlink-input:focus { border-color: var(--t1); }
.hearth-root .ed-qlink-input[aria-invalid=true] { border-color: var(--bad); }
.hearth-root .ed-qlink-input:disabled { opacity: .6; }
.hearth-root .ed-qlink-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--t3);
}
.hearth-root .ed-qlink-badge {
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  border-radius: 6px;
  background: var(--card-2);
  color: var(--t2);
  font-size: 11px;
  font-weight: 500;
}
.hearth-root .ed-qlink-err {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--bad);
}
@keyframes ed-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ed-in { from { opacity: 0; transform: scale(.98); } to { opacity: 1; transform: none; } }

/* ---- library (inside the .drawer frame from panels.css) ---- */
.hearth-root .lib-head { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-left: 2px; }
.hearth-root .lib-title { font-size: 13px; font-weight: 600; line-height: 1.25; }
.hearth-root .lib-where { font-size: 11.5px; color: var(--t2); margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hearth-root .lib-sec { margin-top: 18px; }
.hearth-root .lib-hint { font-size: 12px; color: var(--t3); margin: -2px 2px 8px; }
.hearth-root .lib-list { list-style: none; display: flex; flex-direction: column; gap: 2px; }
.hearth-root .lib-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 6px 8px;
  border-radius: 9px;
  text-align: left;
  color: var(--t1);
}
.hearth-root .lib-item:hover, .hearth-root .lib-item:focus-visible { background: var(--card-2); }
.hearth-root .lib-logo { width: 28px; height: 28px; flex: none; display: grid; place-items: center; border-radius: 24%; }
.hearth-root .lib-logo img { width: 100%; height: 100%; min-width: 0; min-height: 0; object-fit: contain; display: block; }
.hearth-root .lib-logo .mg { font-size: 13px; }
.hearth-root .lib-logo .emoji { font-size: 20px; }
.hearth-root .lib-name { flex: 1; min-width: 0; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hearth-root .lib-act { flex: none; font-size: 12px; color: var(--t3); }
.hearth-root .lib-item:hover .lib-act { color: var(--t1); }
.hearth-root .lib-spacers { display: flex; gap: 6px; }
.hearth-root .lib-sp { flex: 1; }
.hearth-root .lib-sw { flex: none; display: grid; border: 1px dashed var(--line-2); border-radius: 6px; }
.hearth-root .lib-sw-1 { width: 14px; height: 14px; }
.hearth-root .lib-sw-2 { width: 24px; height: 24px; }


/* === src/edit/add.css === */
/* 「添加应用」: the sections and their cells, on the design of the settings sample.
   Semantic tokens only. Loaded after edit.css (LibraryPanel imports it). */
.hearth-root .add-sec{margin-top:14px}
.hearth-root .add-sec:first-child{margin-top:2px}
.hearth-root .add-h{display:flex;align-items:center;gap:6px;min-height:24px;margin:0 2px 6px;font-size:12px;font-weight:600;color:var(--t2)}
.hearth-root .add-sec.is-collapsed .add-h{margin-bottom:0}
.hearth-root .add-toggle{display:inline-flex;align-items:center;gap:5px;padding:3px 6px 3px 2px;border-radius:6px;font-size:12px;font-weight:600;color:var(--t2);text-align:left}
.hearth-root .add-toggle:hover,.hearth-root .add-toggle:focus-visible{background:var(--card-2);color:var(--t1)}
.hearth-root .add-chev{width:14px;height:14px;flex:none;color:var(--t3);transition:transform .16s cubic-bezier(.2,.8,.2,1)}
.hearth-root .add-sec.is-collapsed .add-chev{transform:rotate(-90deg)}
@media (prefers-reduced-motion:reduce){.hearth-root .add-chev{transition:none}}
.hearth-root .add-h .cnt{font-weight:400;color:var(--t3)}
.hearth-root .add-h .sp{flex:1}
.hearth-root .add-action{padding:2px 6px;border-radius:6px;font-size:12px;font-weight:400;color:var(--t2);flex:none}
.hearth-root .add-action:hover{background:var(--card-2);color:var(--t1)}
.hearth-root .add-action:disabled{opacity:.5;cursor:default}
.hearth-root .add-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
.hearth-root .add-it{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;padding:8px 2px 7px;border-radius:10px}
.hearth-root .add-it:hover,.hearth-root .add-it:focus-visible{background:var(--card-2)}
.hearth-root .add-it[aria-busy=true]{opacity:.5}
.hearth-root .add-ic{display:grid;place-items:center;height:44px}
.hearth-root .add-it .nm{max-width:100%;font-size:12px;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* The line under the name: a tag and a detail. Its height is kept when empty, so the cells line up. */
.hearth-root .add-it .mt{display:flex;align-items:center;gap:3px;max-width:100%;min-height:15px;margin-top:-2px;font-size:10px;color:var(--t3);white-space:nowrap;overflow:hidden}
.hearth-root .add-sp{display:grid;place-items:center;width:44px;height:44px;border-radius:10px;border:1.5px dashed var(--line-2);color:var(--t3);font-size:18px;line-height:1;font-style:normal}
.hearth-root .add-sp.s2{border-radius:12px}
.hearth-root .add-empty{margin:0 2px;font-size:12px;color:var(--t3)}


/* === src/panels/panels.css === */
/*
 * The panels of the home screen (appearance, change log) and the change banner.
 * The same \`.drawer\` frame carries「添加应用」(edit.css / add.css). How a
 * panel is placed — beside the home screen or in its place — is decided once
 * by App.tsx (data-panel / data-side on .app); the rules are at the drawer.
 * Colours are semantic tokens only. Stacking: drawer 15, menu 20,
 * preview 25, toast 30; the banner (18) sits between drawer and menu.
 */

/* ---- drawer ---- */
.hearth-root .drawer {
  position: fixed;
  z-index: 15;
  /* below the top bar so "完成" and "外观" stay reachable while it is open */
  top: 72px;
  right: 12px;
  bottom: 12px;
  width: min(360px, calc(100vw - 24px));
  display: flex;
  flex-direction: column;
  background: var(--menu);
  border: 1px solid var(--line-2);
  border-radius: 16px;
  box-shadow: var(--shadow-lift);
  font-size: 13px;
  animation: pn-in .14s cubic-bezier(.2, .8, .2, 1);
  transform-origin: top right;
}
@keyframes pn-in { from { opacity: 0; transform: scale(.98); } to { opacity: 1; transform: none; } }

/* Beside the home screen on its left edge (the default is the right one above). */
.hearth-root .app[data-panel=side][data-side=left] .drawer { left: 12px; right: auto; transform-origin: top left; }
/* On a phone held sideways the edit strip is above: the panel starts under it and stays clear of the safe areas. */
.hearth-root[data-device=phone] .app[data-panel=side] .drawer {
  top: calc(env(safe-area-inset-top, 0px) + 62px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 10px);
  width: 300px;
}
.hearth-root[data-device=phone] .app[data-panel=side][data-side=left] .drawer { left: calc(env(safe-area-inset-left, 0px) + 12px); }
.hearth-root[data-device=phone] .app[data-panel=side][data-side=right] .drawer { right: calc(env(safe-area-inset-right, 0px) + 12px); }
/* In place of the home screen (a phone held upright, a window too narrow for both):
   the whole screen, a replacement rather than a sheet over part of the board. */
.hearth-root .app[data-panel=full] .drawer {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-height: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  transform-origin: center center;
  padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
}
.hearth-root .dr-head { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 10px 8px 12px; border-bottom: 1px solid var(--line); }
.hearth-root .dr-title { font-size: 13px; font-weight: 600; padding-left: 2px; color: var(--t1); }
.hearth-root .dr-close { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; font-size: 18px; line-height: 1; color: var(--t2); flex: none; }
.hearth-root .dr-close svg { width: 18px; height: 18px; }
.hearth-root .dr-close:hover { background: var(--card-2); }
.hearth-root .dr-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px; }
.hearth-root .pn-note { color: var(--t3); font-size: 13px; line-height: 1.5; padding: 8px 4px; }

/* ---- appearance ---- */
.hearth-root .pn-form { display: flex; flex-direction: column; gap: 14px; }
.hearth-root .pn-label { font-size: 11px; color: var(--t3); margin-bottom: 5px; }
.hearth-root .pn-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.hearth-root .pn-seg { display: inline-flex; flex-wrap: wrap; gap: 4px; }
.hearth-root .pn-seg button { height: 28px; padding: 0 12px; border-radius: 7px; background: var(--card-2); font-size: 12px; color: var(--t2); }
.hearth-root .pn-seg button:hover { color: var(--t1); }
.hearth-root .pn-seg button[aria-checked=true] { background: var(--accent); color: var(--on-accent); }

.hearth-root .pn-sw { display: flex; flex-wrap: wrap; gap: 4px; }
.hearth-root .pn-sw button { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 4px 6px; border-radius: 8px; font-size: 11px; color: var(--t2); }
.hearth-root .pn-sw button:hover { background: var(--card-2); }
.hearth-root .pn-sw button[aria-checked=true] { background: var(--card-2); color: var(--t1); outline: 2px solid var(--accent); outline-offset: -2px; }
.hearth-root .pn-sw i { display: flex; width: 30px; height: 18px; border-radius: 5px; overflow: hidden; outline: 1px solid var(--line-2); }
.hearth-root .pn-sw i b { flex: 1; }
.hearth-root .pn-sw i b.pn-auto { background: var(--card-2); }

.hearth-root .pn-num { display: inline-flex; align-items: center; gap: 6px; }
.hearth-root .pn-num input {
  width: 56px; height: 28px; padding: 0 8px; border-radius: 7px;
  background: var(--card-2); border: 1px solid transparent; color: var(--t1);
  font: inherit; font-size: 12px; font-variant-numeric: tabular-nums;
}
.hearth-root .pn-num input[aria-invalid=true] { border-color: var(--bad); }
.hearth-root .pn-range { font-size: 11px; color: var(--t3); }
.hearth-root .pn-range.bad { color: var(--bad); }

.hearth-root .pn-error { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border-radius: 8px; background: var(--card-2); color: var(--t1); font-size: 12px; line-height: 1.45; }
.hearth-root .pn-error b { font-weight: 600; color: var(--bad); }
.hearth-root .pn-error span { color: var(--t2); }

/* ---- change banner ---- */
.hearth-root .bn {
  position: fixed;
  z-index: 18;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  max-width: min(680px, calc(100vw - 24px));
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  padding: 9px 14px;
  background: var(--menu);
  color: var(--t1);
  border: 1px solid var(--line-2);
  border-radius: 12px;
  box-shadow: var(--shadow-lift);
  font-size: 13px;
  animation: bn-in .14s cubic-bezier(.2, .8, .2, 1);
}
@keyframes bn-in { from { opacity: 0; transform: translateX(-50%) scale(.98); } to { opacity: 1; transform: translateX(-50%); } }
.hearth-root .bn-text b { font-weight: 600; }
.hearth-root .bn-sep, .hearth-root .bn-ask { color: var(--t3); }
.hearth-root .bn-ask { color: var(--t2); }
.hearth-root .bn-act { font-weight: 600; color: var(--t1); border-radius: 6px; padding: 2px 4px; }
.hearth-root .bn-act:hover { background: var(--card-2); }
.hearth-root .bn-act:disabled { opacity: .5; cursor: default; }
.hearth-root .bn-problem { flex-basis: 100%; font-size: 12px; color: var(--bad); }


/* === src/settings/settings.css === */
/*
 * The settings window: its shell and the pieces its pages share, on the design
 * of the settings sample. Classes are the window's own (st-), because names
 * like .card or .row are taken by the widget styles. Colours are semantic
 * tokens only. The Web Push block (push.css) and the network page
 * (network.css) keep the classes they were built with; they sit in this shell
 * unchanged.
 *
 * Placement follows <html>, which app/device.ts sets once:
 *   data-device=desktop | tablet   a centred window with both columns
 *   data-device=phone, data-narrow  the whole screen, in two levels: the list
 *                                  (the side bar) and a page
 */

/* ---- shell ---- */
.hearth-root .st-scrim{position:fixed;inset:0;z-index:24;background:var(--scrim);animation:st-fade .14s ease-out}
@keyframes st-fade{from{opacity:0}to{opacity:1}}
.hearth-root .st{position:fixed;z-index:24;left:50%;top:50%;transform:translate(-50%,-50%);width:min(880px,calc(100vw - 48px));height:min(640px,calc(100vh - 48px));height:min(640px,calc(100dvh - 48px));display:grid;grid-template-columns:220px minmax(0,1fr);background:var(--menu);border:1px solid var(--line-2);border-radius:16px;box-shadow:var(--shadow-lift);overflow:hidden;font-size:13px;line-height:1.4;animation:st-in .14s cubic-bezier(.2,.8,.2,1)}
@keyframes st-in{from{opacity:0;transform:translate(-50%,-50%) scale(.985)}to{opacity:1;transform:translate(-50%,-50%)}}
@media (prefers-reduced-motion:reduce){.hearth-root .st,.hearth-root .st-scrim{animation:none}}
/* A tablet held upright is narrower than the window's 880px. */
.hearth-root[data-device=tablet] .st{width:min(820px,calc(100vw - 48px))}

.hearth-root .st-side{border-right:1px solid var(--line-2);overflow-y:auto;padding:0 8px 10px;min-height:0;scrollbar-width:thin;scrollbar-color:var(--line-2) transparent}
.hearth-root .st-side-head{display:flex;align-items:center;justify-content:space-between;height:46px;padding:0 10px;color:var(--t1)}
.hearth-root .st-side-head h2{font-size:14px;font-weight:600}
/* The close button of the title row is only needed where the title is the top of the screen. */
.hearth-root .st-side-head .st-hbtn{display:none}
.hearth-root .st-grp{font-size:11px;font-weight:500;color:var(--t3);padding:12px 10px 4px}
.hearth-root .st-nav{width:100%;display:flex;align-items:center;gap:8px;height:32px;padding:0 8px;border-radius:8px;color:var(--t2);font-size:13px;text-align:left}
.hearth-root .st-nav:hover{background:var(--canvas)}
.hearth-root .st-nav[aria-current=page]{background:var(--line-2);color:var(--t1);font-weight:600}
.hearth-root .st-nav .st-ni{width:16px;height:16px;flex:none;display:grid;place-items:center;color:var(--t3)}
.hearth-root .st-nav .st-ni svg{width:16px;height:16px}
.hearth-root .st-nav[aria-current=page] .st-ni{color:var(--t1)}
.hearth-root .st-nav span:not(.ic):not(.st-ni){flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

.hearth-root .st-main{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;background:var(--canvas)}
.hearth-root .st-head{position:relative;z-index:1;flex:none;display:flex;align-items:center;gap:8px;height:46px;padding:0 10px 0 14px;background:var(--menu);border-bottom:1px solid var(--line-2)}
.hearth-root .st-head h2{flex:1;min-width:0;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .st-hbtn{position:relative;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:var(--t2);flex:none;touch-action:manipulation}
.hearth-root .st-hbtn:hover,.hearth-root .st-hbtn:active{background:var(--card-2);color:var(--t1)}
.hearth-root .st-hbtn svg{width:18px;height:18px}
.hearth-root .st-back{display:none}
.hearth-root .st-body{flex:1;min-height:0;overflow-y:auto;padding:20px 22px 28px;scrollbar-width:thin;scrollbar-color:var(--line-2) transparent}
.hearth-root .st-body>*:not(:empty)+*{margin-top:22px}

/* ---- section title, cards, footnotes ---- */
.hearth-root .st-sec-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:26px;margin-bottom:8px;padding:0 2px}
.hearth-root .st-sec-hd h3{margin:0;font-size:12px;font-weight:600;color:var(--t2)}
.hearth-root .st-m{font-size:12px;color:var(--t3);white-space:nowrap}
.hearth-root .st-rt{display:flex;align-items:center;gap:8px;flex:none}
.hearth-root .st-card{background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);overflow:hidden}
.hearth-root .st-card>:not(:first-child){border-top:1px solid var(--line-2)}
.hearth-root .st-fn{margin-top:8px;padding:0 2px;font-size:12px;line-height:1.5;color:var(--t2)}
/* The reminder at the top of a page, only while something is wrong. */
.hearth-root .st-banner{display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 14px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow)}
.hearth-root .st-banner>.st-dot{margin:auto}
.hearth-root .st-banner .st-ds{margin-top:2px}
/* Cards stacked inside one section (the two ways of pushing), 10px apart. A
   wrapper with nothing in it (the Web Push card is not drawn over plain HTTP,
   nor before it has loaded) takes no space. */
.hearth-root .st-stack{display:flex;flex-direction:column;gap:10px}
.hearth-root .st-stack>:empty{display:none}

/* ---- rows ---- */
/* A title row: an icon, a name with its badge and a line under it, and what can be done. */
.hearth-root .st-lead{display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:12px;min-height:44px;padding:8px 14px;text-align:left;width:100%;color:inherit}
.hearth-root .st-lead.noact{grid-template-columns:28px minmax(0,1fr)}
.hearth-root .st-lead.tap{cursor:pointer}
.hearth-root .st-lead.tap:hover{background:var(--card-2)}
.hearth-root .st-lead>.st-vv{grid-column:2}
/* The same row with \`end\`: what can be done there stands beside the text at
   the row's right end, the switch last, as the Web Push block draws「此设备」.
   The text keeps the width it has unwrapped: where the two do not fit beside
   it, what can be done drops to a line of its own, still at the end. The
   text never asks for more than what is left beside the icon, so the two
   stay together. */
.hearth-root .st-lead.end{display:flex;flex-wrap:wrap}
.hearth-root .st-lead.end>.st-tx{flex:1 1 auto;max-width:calc(100% - 40px)}
.hearth-root .st-lead.end>.st-vv{flex:none;margin-left:auto}
/* A row under a title row that belongs to it (a device, a subscription): no
   icon of its own, its text where the title row's text starts. */
.hearth-root .st-dev{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;min-height:42px;padding:7px 14px 7px 52px}
.hearth-root .st-tx{min-width:0}
.hearth-root .st-tt{display:flex;align-items:center;gap:6px;min-width:0;font-size:13px;font-weight:500;line-height:1.35;color:var(--t1)}
.hearth-root .st-nm{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .st-ds{margin-top:2px;font-size:12px;line-height:1.4;color:var(--t2);overflow-wrap:anywhere}
.hearth-root .st-ic28{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:var(--line-2);color:var(--t2);flex:none}
.hearth-root .st-ic28 svg{width:17px;height:17px}
/* An icon that is a picture of its own (an app's) is drawn without the plate under it. */
.hearth-root .st-ic28.plain{background:none}
.hearth-root .st-chev{width:16px;height:16px;color:var(--t3);flex:none;display:grid;place-items:center}
.hearth-root .st-chev svg{width:16px;height:16px;transition:transform .15s}
.hearth-root .st-lead.open .st-chev svg,.hearth-root .st-widget-head[aria-expanded=true] .st-chev svg{transform:rotate(90deg)}
/* A plain row: text, then what can be done with it. */
.hearth-root .st-rowb{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;min-height:44px;padding:8px 14px}
/* A line of controls inside what opened under a title row. */
.hearth-root .st-sub{padding:10px 14px 10px 52px}
.hearth-root .st-sub.pad{padding-left:14px}
.hearth-root .st-ctl{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px}
.hearth-root .st-ctl+.st-ctl{margin-top:10px}
.hearth-root .st-ctl>.st-lb{font-size:12px;color:var(--t2);flex:none}

/* ---- pills, switches, status dots ---- */
.hearth-root .st-pill{display:inline-flex;align-items:center;height:18px;padding:0 6px;border-radius:9px;background:var(--line-2);font-size:11px;font-weight:500;color:var(--t2);white-space:nowrap;flex:none}
.hearth-root .st-pill.acc{background:var(--accent-soft);color:var(--t1)}
.hearth-root .st-pill.st{background:color-mix(in srgb,var(--t3) 16%,transparent);color:var(--t2)}
.hearth-root .st-pill.ok,.hearth-root .st-pill.st.ok{background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok)}
.hearth-root .st-pill.st.warn{background:color-mix(in srgb,var(--warn) 20%,transparent);color:var(--warn)}
.hearth-root .st-pill.st.bad{background:color-mix(in srgb,var(--bad) 15%,transparent);color:var(--bad)}
.hearth-root .st-pill svg{width:12px;height:12px;flex:none}
.hearth-root .st-tgl{position:relative;flex:none;width:38px;height:22px;border-radius:11px;background:var(--track);border:1px solid var(--line-2);transition:background .15s,border-color .15s}
.hearth-root .st-tgl::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--plate);box-shadow:0 1px 2px rgba(0,0,0,.25);transition:left .15s,background .15s} /* allow-color: the knob's own drop shadow, as in the sample */
.hearth-root .st-tgl[aria-checked=true]{background:var(--accent);border-color:transparent}
.hearth-root .st-tgl[aria-checked=true]::after{left:18px;background:var(--on-accent);box-shadow:none}
.hearth-root .st-tgl:disabled{opacity:.5;cursor:default}

/* ---- buttons (the page's sizes of the shared .btn) ---- */
.hearth-root .st .btn{height:30px;padding:0 12px;border-radius:8px;font-size:12.5px;font-weight:500;justify-content:center;background:var(--card);white-space:nowrap;flex:none}
/* The primary button said again for this window: .st .btn weighs the same as the shared .btn.pri and loads after it, which left the accent-coloured text on a card-coloured button. */
.hearth-root .st .btn.pri{background:var(--accent);color:var(--on-accent);border-color:transparent}
.hearth-root .st .btn.sm{height:26px;padding:0 10px;font-size:12px}
.hearth-root .st .btn.icon-only{width:26px;padding:3px}
.hearth-root .st .btn svg{width:14px;height:14px}
.hearth-root .st .btn.danger{color:var(--bad)}
.hearth-root .st-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.hearth-root .st-ibtn{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;color:var(--t2);flex:none}
.hearth-root .st-ibtn:hover,.hearth-root .st-ibtn[aria-expanded=true]{background:var(--card-2);color:var(--t1)}
.hearth-root .st-ibtn svg{width:16px;height:16px}
.hearth-root .st-ibtn:disabled{opacity:.5;cursor:default}

/* ---- forms ---- */
/* The add-device form under a card's title row: two columns of fields, a wide one and the buttons across both. */
.hearth-root .st-pform{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;padding:12px 14px 12px 52px}
.hearth-root .st-pform>.st-wide,.hearth-root .st-pform>.st-actions{grid-column:1 / -1}
.hearth-root .st-pform>.st-actions{margin-top:0}
/* A card of rows: the label on the left, the field on the right. */
.hearth-root .st-form{padding:4px 0}
.hearth-root .st-frow{display:grid;grid-template-columns:104px minmax(0,1fr);gap:12px;align-items:center;min-height:44px;padding:8px 14px;font-size:12.5px}
.hearth-root .st-form>.st-frow+.st-frow,.hearth-root .st-card>.st-frow+.st-frow{border-top:1px solid var(--line-2)}
.hearth-root .st-frow>label,.hearth-root .st-frow>.st-lb{color:var(--t2)}
.hearth-root .st-frow .st-field{min-width:0}
.hearth-root .st-subhint{margin-top:5px;font-size:11px;line-height:1.45;color:var(--t3)}
.hearth-root .st-inp{width:100%;min-width:0;min-height:32px;padding:6px 10px;border-radius:8px;background:var(--card-2);border:1px solid transparent;color:var(--t1);font:inherit;font-size:12.5px}
.hearth-root .st-inp:focus{outline:2px solid var(--accent);outline-offset:-1px}
.hearth-root .st-inp::placeholder{color:var(--t3)}
.hearth-root .st-inp[aria-invalid=true]{border-color:var(--bad)}
.hearth-root textarea.st-inp{line-height:1.45;min-height:58px;resize:vertical}
.hearth-root .st-inp.tin{width:92px;min-width:92px;text-align:center;flex:none}
/* The icon picker's own fields are the shared .in; here they take the page's text size. */
.hearth-root .st .in{font-size:12.5px}
.hearth-root .st-fld{display:flex;flex-direction:column;gap:5px;min-width:0}
.hearth-root .st-fld>label{font-size:12px;color:var(--t2)}
.hearth-root .st-fe{font-size:12px;line-height:1.4;color:var(--bad)}
.hearth-root .st-hint{font-size:11px;line-height:1.4;color:var(--t3)}
.hearth-root .st-icon-edit{display:flex;align-items:center;gap:10px;min-width:0}
.hearth-root .st-icon-edit .btn{margin-left:auto}
.hearth-root .st-fav{width:36px;height:36px;display:grid;place-items:center;flex:none}
/* Only the favicon preview's own picture: an AppIcon in this box sizes its
   picture itself (its plate has padding, and 28px would hang over it). */
.hearth-root .st-fav>svg{width:28px;height:28px}
.hearth-root .st-fav>img{width:28px;height:28px;object-fit:contain}

/* ---- text kept from the earlier pages ---- */
.hearth-root .st-note{margin-top:6px;font-size:12px;line-height:1.5;color:var(--t3)}
.hearth-root .st-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.hearth-root .st-kv{display:grid;grid-template-columns:92px minmax(0,1fr);gap:9px 12px;margin:0;font-size:12.5px}
.hearth-root .st-kv dt{font-size:12px;color:var(--t3)}
.hearth-root .st-kv dd{margin:0;color:var(--t1);min-width:0;overflow-wrap:anywhere}
.hearth-root .st-vv{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.hearth-root .st-info-grid{padding:12px 14px}

/* ---- code ---- */
.hearth-root .st-code{display:inline-block;max-width:100%;margin:0;padding:2px 7px;border-radius:6px;background:var(--card-2);font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}
.hearth-root .st-code.block{display:block;margin-top:8px;padding:10px 12px;border-radius:8px;line-height:1.55;white-space:pre;overflow-x:auto;text-overflow:clip}
.hearth-root .st-fix{display:flex;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-top:8px}
.hearth-root .st-fix .st-code.block{flex:1 1 200px;min-width:0;margin:0}

/* ---- diagnostics: a status dot, a title, one word for the state, a sentence ---- */
.hearth-root .st-chk-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:26px;padding:0 2px}
.hearth-root .st-chk{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:start;gap:0;padding:9px 14px}
.hearth-root .st-chk>.st-dot{margin-top:6px}
.hearth-root .st-chk .st-tt{justify-content:space-between}
.hearth-root .st-word{flex:none;font-size:12px;font-weight:400;color:var(--t3);white-space:nowrap}
.hearth-root .st-check code{font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--t1);white-space:pre-wrap;overflow-wrap:anywhere}

/* ---- the app page ---- */
.hearth-root .st-hero{display:flex;align-items:center;gap:12px;min-width:0}
.hearth-root .st-app-ic{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;flex:none;box-shadow:inset 0 0 0 1px var(--line)}
.hearth-root .st-app-id{flex:1;min-width:0}
.hearth-root .st-app-id .st-nm2{display:flex;align-items:center;gap:8px;min-width:0}
.hearth-root .st-app-id .st-nm2 b{font-size:17px;line-height:1.35;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .st-app-id .st-meta{margin-top:4px;font-size:12px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .st-hero-act{display:flex;gap:8px;flex:none}
/* The page is one block inside .st-body, so the space between its parts is set here. */
.hearth-root .st-page-app>*+*{margin-top:22px}
/* The glyph and the emoji of the two icon boxes take their size from the home
   board's --cell, which this window does not set. */
.hearth-root .st-app-ic .appicon-box,.hearth-root .st-app-ic .mg,.hearth-root .st-app-ic .emoji{width:38px;height:38px}
.hearth-root .st-app-ic .mg{font-size:18px}
.hearth-root .st-app-ic .emoji{font-size:30px}
.hearth-root .st-fav .appicon-box,.hearth-root .st-fav .mg,.hearth-root .st-fav .emoji{width:28px;height:28px}
.hearth-root .st-fav .mg{font-size:13px}
.hearth-root .st-fav .emoji{font-size:20px}
/* The sizes of an app: a badge, what serves the size, and where it comes from. */
.hearth-root .st-widget{padding:0}
.hearth-root .st-widget-head{display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:11px;padding:11px 14px;cursor:pointer;text-align:left;width:100%;color:inherit}
.hearth-root .st-widget-head:hover{background:var(--card-2)}
/* A size row that only tells: the head's grid, without the look of something that opens. */
.hearth-root .st-widget-head.st-ro{cursor:default}
.hearth-root .st-widget-head.st-ro:hover{background:none}
.hearth-root .st-sz-badge{width:34px;height:26px;border-radius:7px;background:var(--accent);color:var(--on-accent);font-weight:600;font-size:11.5px;display:grid;place-items:center;flex:none}
.hearth-root .st-sz-badge.empty{background:var(--card);color:var(--t3);border:1px dashed var(--line-2)}
.hearth-root .st-sz-info{min-width:0;display:flex;flex-direction:column;gap:3px}
.hearth-root .st-sz-title{display:flex;align-items:center;gap:7px;min-width:0}
.hearth-root .st-sz-title b{font-weight:500;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .st-grid-size{font-size:11px;color:var(--t3);flex:none}
.hearth-root .st-sz-info>span{font-size:11.5px;line-height:1.4;color:var(--t2);overflow-wrap:anywhere}
.hearth-root .st-widget.empty .st-sz-info b{color:var(--t2)}
.hearth-root .st-widget-side{display:flex;align-items:center;gap:8px}
.hearth-root .st-widget-side .st-chev svg{width:15px;height:15px}
.hearth-root .st-detail-line{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--t2)}
.hearth-root .st-detail-line+.st-detail-line{margin-top:9px}
.hearth-root .st-detail-line .st-lb{min-width:54px;color:var(--t3)}
.hearth-root .st-detail-line .st-val{color:var(--t1);min-width:0;overflow-wrap:anywhere}
.hearth-root .st-int-name{display:flex;align-items:center;gap:8px;min-width:0}
.hearth-root .st-int-name code{font:11.5px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--t2);overflow-wrap:anywhere}
.hearth-root .st-key-new{margin-top:10px;padding:9px 10px;border-radius:8px;background:var(--card-2);font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--t1);overflow-wrap:anywhere}
.hearth-root .st-danger-zone{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px}
.hearth-root .st-danger-zone .st-ds{max-width:390px}
/* Rows of the app page are a touch taller than the others. */
.hearth-root .st-page-app .st-rowb,.hearth-root .st-page-app .st-lead{min-height:44px;padding-top:9px;padding-bottom:9px}
.hearth-root .st-page-app .st-sub{padding:12px 14px;background:color-mix(in srgb,var(--card-2) 38%,transparent)}
.hearth-root .st-page-app .st-sub .st-actions+.st-actions{margin-top:10px}
/* Code inside the app page is inline, without a plate of its own. */
.hearth-root .st-page-app .st-code{background:none;padding:0}

/* ---- do-not-disturb windows ---- */
.hearth-root .st-times{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--t2)}
.hearth-root .st-win{display:flex;align-items:center;gap:8px}
.hearth-root .st-win+.st-win{margin-top:8px}
.hearth-root .st-win .st-ibtn{color:var(--t3)}
.hearth-root .st-now{display:flex;align-items:center;gap:6px;margin-top:8px;font-size:12px;color:var(--t2)}
.hearth-root .st-now svg{width:12px;height:12px;flex:none;color:var(--t3)}

/* ---- confirmations ---- */
.hearth-root .st-confirm{position:absolute;inset:0;z-index:2;display:grid;place-items:center;background:var(--scrim)}
.hearth-root .st-dlg{width:min(380px,calc(100% - 32px));padding:18px;border-radius:14px;background:var(--menu);border:1px solid var(--line-2);box-shadow:var(--shadow-lift)}
.hearth-root .st-dlg h4{margin:0;font-size:15px;font-weight:600}
.hearth-root .st-dlg p{margin:8px 0 0;font-size:13px;line-height:1.55;color:var(--t2)}
.hearth-root .st-dlg p b{color:var(--t1);font-weight:600}
.hearth-root .st-dlg .st-actions{justify-content:flex-end;margin-top:18px}

/* ---- the icon picker ---- */
.hearth-root .ip{display:flex;gap:12px;align-items:flex-start}
.hearth-root .ip-def{font-size:11px;color:var(--t3)}
.hearth-root .ip-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}
.hearth-root .ip-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.hearth-root .ip-agent{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.hearth-root .ip-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:4px}
.hearth-root .ip-grid button{display:grid;place-items:center;height:40px;border-radius:8px}
.hearth-root .ip-grid button:hover,.hearth-root .ip-grid button:focus-visible{background:var(--card-2)}
.hearth-root .ip-grid img{width:28px;height:28px;object-fit:contain}

/* ---- phone, or a window too narrow: the whole screen, in two levels ---- */
.hearth-root[data-device=phone] .st,.hearth-root[data-narrow] .st{left:0;top:0;transform:none;width:100vw;height:100vh;height:100dvh;border:0;border-radius:0;grid-template-columns:minmax(0,1fr);animation:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}
/* The two levels only exist on that screen. Anywhere else both columns are
   always shown, whatever page is open. */
.hearth-root[data-device=phone] .st[data-view=list] .st-main,.hearth-root[data-narrow] .st[data-view=list] .st-main{display:none}
.hearth-root[data-device=phone] .st[data-view=detail] .st-side,.hearth-root[data-narrow] .st[data-view=detail] .st-side{display:none}
.hearth-root[data-device=phone] .st-side,.hearth-root[data-narrow] .st-side{border-right:0;padding:8px 8px 28px}
.hearth-root[data-device=phone] .st-side-head,.hearth-root[data-narrow] .st-side-head{height:48px;padding:2px 4px 2px 8px}
.hearth-root[data-device=phone] .st-side-head .st-hbtn,.hearth-root[data-narrow] .st-side-head .st-hbtn{display:grid}
.hearth-root[data-device=phone] .st-back,.hearth-root[data-narrow] .st-back{display:grid}
.hearth-root[data-device=phone] .st-head,.hearth-root[data-narrow] .st-head{height:48px;padding-left:6px}
/* Touch-sized header buttons with a slightly wider hit area so the top-right close button is easy to tap. */
.hearth-root[data-device=phone] .st-hbtn{width:44px;height:44px;border-radius:10px}
.hearth-root[data-device=phone] .st-hbtn svg{width:20px;height:20px}
.hearth-root[data-device=phone] .st-hbtn::after{content:"";position:absolute;inset:-6px}
.hearth-root[data-device=phone] .st-body,.hearth-root[data-narrow] .st-body{padding:14px 16px 32px}
.hearth-root[data-device=phone] .st-kv,.hearth-root[data-narrow] .st-kv{grid-template-columns:80px minmax(0,1fr)}

/* One column where the two do not fit. */
/* A title row that leads somewhere keeps a third column for its chevron. */
.hearth-root[data-device=phone] .st-lead.tap{grid-template-columns:28px minmax(0,1fr) 16px}
.hearth-root[data-device=phone] .st-dev{padding-left:14px}
.hearth-root[data-device=phone] .st-hero{align-items:flex-start;flex-wrap:wrap}
.hearth-root[data-device=phone] .st-hero-act{width:100%;padding-left:58px}
.hearth-root[data-device=phone] .st-frow,.hearth-root[data-narrow] .st-frow{grid-template-columns:minmax(0,1fr);gap:6px;padding:10px 14px}
.hearth-root[data-device=phone] .st-pform{grid-template-columns:minmax(0,1fr);padding-left:14px}
.hearth-root[data-device=phone] .st-subhint{margin-top:2px}
.hearth-root[data-device=phone] .st-lead{grid-template-columns:28px minmax(0,1fr)}
.hearth-root[data-device=phone] .st-lead>.st-vv{grid-column:2}
.hearth-root[data-device=phone] .st-widget-head{grid-template-columns:34px minmax(0,1fr) auto;gap:9px;padding:11px 12px}
.hearth-root[data-device=phone] .st-widget-side .st-src{display:none}
.hearth-root[data-device=phone] .st-sub{padding:12px}
.hearth-root[data-device=phone] .st-danger-zone{align-items:flex-start;flex-direction:column}
.hearth-root[data-device=phone] .st-danger-zone .btn{align-self:flex-start}

/* ---- phone in landscape: two-column split view with two-column cards & horizontal rows ---- */
.hearth-root[data-device=phone][data-orientation=landscape] .st{grid-template-columns:clamp(178px,28vw,226px) minmax(0,1fr);padding:0}
.hearth-root[data-device=phone][data-orientation=landscape] .st[data-view=list] .st-main{display:flex}
.hearth-root[data-device=phone][data-orientation=landscape] .st[data-view=detail] .st-side{display:block}
.hearth-root[data-device=phone][data-orientation=landscape] .st-side{display:block;border-right:1px solid var(--line-2);padding:max(8px,env(safe-area-inset-top,0px)) 8px max(12px,env(safe-area-inset-bottom,0px)) max(10px,env(safe-area-inset-left,0px))}
.hearth-root[data-device=phone][data-orientation=landscape] .st-side-head{height:44px;padding:0 8px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-side-head .st-hbtn,
.hearth-root[data-device=phone][data-orientation=landscape] .st-back{display:none}
.hearth-root[data-device=phone][data-orientation=landscape] .st-grp{padding:8px 10px 3px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-nav{height:30px}
/* Keep the top-right close button clear of the top bezel, rounded screen corner, and cut-out. */
.hearth-root[data-device=phone][data-orientation=landscape] .st-head{height:calc(44px + max(8px,env(safe-area-inset-top,0px)));padding:max(8px,env(safe-area-inset-top,0px)) max(16px,calc(env(safe-area-inset-right,0px) + 8px)) 0 16px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-body{padding:12px max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) 16px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-body>*:not(:empty)+*,
.hearth-root[data-device=phone][data-orientation=landscape] .st-page>*+*,
.hearth-root[data-device=phone][data-orientation=landscape] .st-page-app>*+*,
.hearth-root[data-device=phone][data-orientation=landscape] .nw-sec+.nw-sec,
.hearth-root[data-device=phone][data-orientation=landscape] .nw-banner+.nw-sec{margin-top:14px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-frow{grid-template-columns:88px minmax(0,1fr);gap:10px;min-height:38px;padding:7px 12px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-hero{align-items:center;flex-wrap:nowrap}
.hearth-root[data-device=phone][data-orientation=landscape] .st-hero-act{width:auto;padding-left:0}
.hearth-root[data-device=phone][data-orientation=landscape] .st-lead,
.hearth-root[data-device=phone][data-orientation=landscape] .st-lead.tap{grid-template-columns:28px minmax(0,1fr) auto;min-height:40px;padding:7px 12px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-lead>.st-vv{grid-column:auto}
.hearth-root[data-device=phone][data-orientation=landscape] .st-dev{padding-left:48px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-pform{grid-template-columns:repeat(2,minmax(0,1fr));padding-left:14px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-danger-zone{flex-direction:row;align-items:center}
.hearth-root[data-device=phone][data-orientation=landscape] .st-danger-zone .btn{align-self:center}
.hearth-root[data-device=phone][data-orientation=landscape] .st-kv{grid-template-columns:84px minmax(0,1fr)}
.hearth-root[data-device=phone][data-orientation=landscape] .dg-runtime{grid-template-columns:repeat(2,minmax(0,1fr))}
.hearth-root[data-device=phone][data-orientation=landscape] .st-widget-detail{padding:11px 14px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-source-choice{grid-template-columns:repeat(2,minmax(0,1fr))}
.hearth-root[data-device=phone][data-orientation=landscape] .st-stack{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:10px}
.hearth-root[data-device=phone][data-orientation=landscape] .st-stack>:only-child{grid-column:1 / -1}
.hearth-root[data-device=phone][data-orientation=landscape] .nw-lead{grid-template-columns:28px minmax(0,1fr) auto}
.hearth-root[data-device=phone][data-orientation=landscape] .nw-lead>.nw-vv{grid-column:auto}
.hearth-root[data-device=phone][data-orientation=landscape] .nw-nhead{display:grid}
.hearth-root[data-device=phone][data-orientation=landscape] .nw-nrow{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,1.1fr);gap:10px;padding:8px 14px}
.hearth-root[data-device=phone][data-orientation=landscape] .nw-cell.end{justify-content:flex-end;text-align:right}
.hearth-root[data-device=phone][data-orientation=landscape] .wp-steps{grid-template-columns:repeat(3,minmax(0,1fr))}

/* ---- diagnostics ---- */
/* The page is one block inside .st-body, as the app page is, so the space between the banner and the sections is set here. */
.hearth-root .st-page>*+*{margin-top:22px}
.hearth-root .dg-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;flex-wrap:wrap}
.hearth-root .dg-banner.warn{border-color:var(--warn)}
.hearth-root .dg-banner.bad{border-color:var(--bad)}
/* The text keeps 240px of its own: where the two buttons do not fit beside that, they drop to a line of their own under the text, at its end, instead of squeezing the title onto two lines. */
.hearth-root .dg-banner-tx{min-width:0;flex:1 1 240px}
.hearth-root .dg-banner-tt{font-size:14px;font-weight:600;color:var(--t1)}
.hearth-root .dg-banner-ds{margin-top:2px;font-size:12px;color:var(--t2)}
.hearth-root .dg-banner-act{display:flex;align-items:center;gap:8px;flex:none;margin-left:auto}
.hearth-root .dg-banner-act .btn{display:inline-flex;align-items:center;gap:5px}
.hearth-root .dg-banner-act .btn svg{width:14px;height:14px}
/* What to do about a problem, under its sentence: the hint takes what is left beside the button, which stands at the end of the text column; where the two do not fit beside each other, the button drops to a line of its own, still at the end. */
.hearth-root .dg-fix{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-top:8px}
.hearth-root .dg-fix-tx{font-size:12px;line-height:1.4;color:var(--t2);flex:1 1 180px;min-width:0;overflow-wrap:anywhere}
.hearth-root .dg-fix .btn{margin-left:auto;flex:none}
/* What a probe found, under its row. The row has no icon, so the block is a \`pad\` one: its content starts where the row's text does. */
.hearth-root .dg-probe-res{display:flex;flex-direction:column;gap:10px}
.hearth-root .dg-rec{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;background:var(--accent-soft);color:var(--t1);font-size:12px;flex-wrap:wrap}
.hearth-root .dg-rec>span{flex:1 1 200px;min-width:0;overflow-wrap:anywhere}
.hearth-root .dg-rec .btn{margin-left:auto}
.hearth-root .dg-rec code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere}
.hearth-root .dg-routes{display:flex;flex-direction:column;gap:8px}
.hearth-root .dg-route{padding:8px 10px;border-radius:8px;background:var(--card);border:1px solid var(--line-2)}
.hearth-root .dg-route-hd{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:500;color:var(--t1);margin-bottom:6px}
/* The targets start under the route's label: past its 8px dot and the 8px after it. */
.hearth-root .dg-targets{display:flex;flex-direction:column;gap:4px;padding-left:16px}
.hearth-root .dg-target{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px}
.hearth-root .dg-target-nm{color:var(--t2)}
.hearth-root .dg-target-st.ok{color:var(--ok)}
.hearth-root .dg-target-st.bad{color:var(--bad);text-align:right;overflow-wrap:anywhere}
.hearth-root .dg-health-sum{font-size:12.5px;color:var(--t2)}
.hearth-root .dg-runtime{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px;padding:12px 14px;background:var(--card-2)}
.hearth-root .dg-rt-item{display:flex;flex-direction:column;gap:2px;font-size:12px}
.hearth-root .dg-rt-item b{font-weight:500;color:var(--t3)}
.hearth-root .dg-rt-item span{color:var(--t1);overflow-wrap:anywhere}
.hearth-root[data-device=phone] .dg-runtime{grid-template-columns:minmax(0,1fr)}


/* === src/widget/widget-frame.css === */
.hearth-root .t.wgt{padding:0}
/* overflow:hidden lives here, not on .t.wgt, so the edit-mode remove badge
   (.del, top:-7px;left:-7px) is not clipped; the radius matches the card's
   inner curve (.t has a 1px border). */
.hearth-root .wf{position:relative;width:100%;height:100%;overflow:hidden;border-radius:calc(var(--r) - 1px)}
.hearth-root .wf-frame{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;pointer-events:none;opacity:0}
.hearth-root .wf-frame.loaded{opacity:1;transition:opacity .12s ease-out}
.hearth-root .wf-cover{position:absolute;inset:0}
.hearth-root .wf-skel{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:var(--pad);pointer-events:none;opacity:0;animation:wf-skel-in .16s ease-out .24s forwards}
.hearth-root .wf-skel i{display:block;height:12px;border-radius:4px;background:var(--card-2)}
.hearth-root .wf-skel i:nth-child(1){width:40%}
.hearth-root .wf-skel i:nth-child(2){width:65%;height:28px}
.hearth-root .wf-skel i:nth-child(3){width:55%}
@keyframes wf-skel-in{to{opacity:1}}
@media (prefers-reduced-motion:reduce){.hearth-root .wf-skel{animation:wf-skel-in .01ms linear .24s forwards}}


/* === src/widget/embed-card.css === */
/*
 * An embedded page in a block of the board (EmbedCard): what surrounds the
 * frame of CropFrame (crop-frame.css) — the notices that take the page's
 * place when it cannot be had, and the cover while the page is still being
 * looked at. Sits inside the tile's box. Colours are semantic tokens only.
 */

.hearth-root .ec{position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;border-radius:calc(var(--r) - 1px)}
/* The box above the strip; it is what a notice is laid out by. */
.hearth-root .ec-body{position:absolute;inset:0 0 16px 0;container-type:size}

/* The server's look at the page is still out: the page loads under this unseen,
   so one that refuses to be shown is never flashed. The bars are the skeleton's. */
.hearth-root .ec-wait{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;gap:8px;padding:12px;background:var(--card)}
.hearth-root .ec-wait i{display:block;height:10px;border-radius:4px;background:var(--card-2)}
.hearth-root .ec-wait i:nth-child(1){width:45%}
.hearth-root .ec-wait i:nth-child(2){width:70%;height:22px}
.hearth-root .ec-wait i:nth-child(3){width:55%}

/* ---- the notices ---- */

/* A notice lays itself out by the room it has: a column on a small card, the reason added on a taller one, everything in a row on a wide one. */
.hearth-root .ec-notice{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:12px;text-align:center;color:var(--t1)}
.hearth-root .ec-ic{flex:none;width:30px;height:30px;border-radius:9px;background:var(--accent-soft);color:var(--t1);display:grid;place-items:center}
.hearth-root .ec-ic svg{width:18px;height:18px}
.hearth-root .ec-tx{min-width:0;max-width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.hearth-root .ec-t{font-size:13px;font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.hearth-root .ec-d{display:none;font-size:11.5px;color:var(--t2);line-height:1.55;overflow-wrap:anywhere}
.hearth-root .ec-ac{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:100%}
.hearth-root .ec-ac .btn{height:24px;padding:0 8px;border-radius:7px;font-size:11px}
@container (min-height:150px){.hearth-root .ec-notice{gap:10px}.hearth-root .ec-ic{width:36px;height:36px;border-radius:11px}.hearth-root .ec-ic svg{width:22px;height:22px}.hearth-root .ec-t{font-size:14px}.hearth-root .ec-ac .btn{height:26px;padding:0 10px;font-size:11.5px}}
@container (min-height:230px){.hearth-root .ec-d{display:block}.hearth-root .ec-t{font-size:15px}.hearth-root .ec-ic{width:44px;height:44px;border-radius:13px}.hearth-root .ec-ic svg{width:26px;height:26px}.hearth-root .ec-ac .btn{height:30px;font-size:12.5px}}
@container (min-width:600px) and (min-height:330px){.hearth-root .ec-notice{flex-direction:row;text-align:left;gap:18px;padding:24px}.hearth-root .ec-tx{flex:1;align-items:flex-start;gap:6px}.hearth-root .ec-ac{flex:none;flex-direction:column;align-items:stretch;justify-content:center}}
/* On the smallest cards there is room for one button: the first, which is the one that matters. */
@container (max-height:150px) and (max-width:220px){.hearth-root .ec-ac .btn:not(:first-child){display:none}}


/* === src/widget/crop-frame.css === */
/*
 * A cropped page in a card (CropFrame): the frame that shows the page, and
 * the strip under it. Sits inside the tile's box, which brings the card's
 * colour and radius; colours here are semantic tokens only.
 */

.hearth-root .cf{position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;border-radius:calc(var(--r) - 1px)}
/* The page: laid out at its reference viewport, then moved and scaled from its corner by an inline style. */
.hearth-root .cf-bands{position:absolute;left:0;right:0;top:0;bottom:16px;pointer-events:none}
.hearth-root .cf-bands i{position:absolute;display:block}
.hearth-root .cf-clip{position:absolute;overflow:hidden}
.hearth-root .cf-page{position:absolute;left:0;top:0;border:0;display:block;transform-origin:0 0;background:transparent;pointer-events:none}
.hearth-root .cf-page.is-interactive{pointer-events:auto}
/* Over the page while it only shows. WebKit does not honour pointer-events:none on an iframe for the context menu and wheel events, so they are caught here. */
.hearth-root .cf-cover{position:absolute;inset:0;z-index:2}
/* Until each load. */
.hearth-root .cf-skel{position:absolute;left:0;right:0;top:0;bottom:16px;display:flex;flex-direction:column;gap:8px;padding:12px}
.hearth-root .cf-skel i{display:block;height:10px;border-radius:4px;background:var(--card-2)}
.hearth-root .cf-skel i:nth-child(1){width:45%}
.hearth-root .cf-skel i:nth-child(2){width:70%;height:22px}
.hearth-root .cf-skel i:nth-child(3){width:55%}
/* The strip: the app's mark, its name, and when the page last loaded. */
.hearth-root .cf-strip{position:absolute;left:0;right:0;bottom:0;height:16px;display:flex;align-items:center;gap:5px;padding:0 10px;font-size:11px;line-height:1;color:var(--t3);background:var(--card);border-top:1px solid var(--line);white-space:nowrap;overflow:hidden}
.hearth-root .cf-mark{width:13px;height:13px;border-radius:4px;display:grid;place-items:center;font-size:9px;font-weight:600;background:var(--card-2);color:var(--t2);flex:none;overflow:hidden}
.hearth-root .cf-name{min-width:0;overflow:hidden;text-overflow:ellipsis}
.hearth-root .cf-time{margin-left:auto;flex:none}


/* === src/icon/icon.css === */
/* B8 icon internals. .appicon-box fills the host .logo box and optionally
   carries the dark-mode plate (the sandbox .logo.darklogo rules, re-hosted
   here so every host — tile, fallback tile, menu header, preview card — gets
   the plate without knowing about it). Colors come from tokens only. */

.hearth-root .appicon-box {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.hearth-root .appicon-box img {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  object-fit: contain;
}

/* A dark logo in dark mode, with no dedicated dark version, sits on the
   plate with 9% padding (visual direction §6). */
.hearth-root .appicon-box.plate {
  background: var(--plate);
  padding: 9%;
  box-sizing: border-box;
  border-radius: 24%;
}

/* The mono mask (an explicit mono asset in mono icon style) paints with the
   text colour; without one, the grayscale filter in styles/tile.css applies. */
.hearth-root .appicon-box.mono-mask {
  background: var(--t1);
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

/* The icon of an official app: a rounded square in card-2 with a line
   drawing in t2 and one stroke in the accent, as the two samples draw it.
   It is not a file, so it follows the theme; in the mono icon style the
   accent stroke is t2 as well. It fills the box its host gives it. */
.hearth-root .builtin-icon {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border-radius: 27%;
  background: var(--card-2);
}

.hearth-root .builtin-icon svg {
  width: 54%;
  height: 54%;
  fill: none;
  stroke: var(--t2);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hearth-root .builtin-icon svg .acc {
  stroke: var(--accent);
}

.hearth-root[data-icons=mono] .builtin-icon svg .acc {
  stroke: var(--t2);
}


/* === src/notify/notify.css === */
.hearth-root .bell{position:fixed;z-index:20;top:64px;right:12px;width:min(380px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 88px));display:flex;flex-direction:column;background:var(--menu);border:1px solid var(--line-2);border-radius:14px;box-shadow:var(--shadow-lift);font-size:13px;animation:pn-in .14s cubic-bezier(.2,.8,.2,1);transform-origin:top right}
/* A phone (or a window too narrow for the anchored panel): a sheet from the bottom. */
.hearth-root[data-device=phone] .bell,.hearth-root[data-narrow] .bell{top:auto;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);width:auto;max-height:80vh;max-height:80dvh;transform-origin:bottom center}
/* Held sideways, clear of the cut-out and the shortcut strip inside it. */
.hearth-root[data-device=phone][data-rail=left] .bell{left:calc(max(env(safe-area-inset-left,0px),var(--rail-w,44px)) + 12px);right:calc(env(safe-area-inset-right,0px) + 12px)}
.hearth-root[data-device=phone][data-rail=right] .bell{left:calc(env(safe-area-inset-left,0px) + 12px);right:calc(max(env(safe-area-inset-right,0px),var(--rail-w,44px)) + 12px)}
@media (prefers-reduced-motion:reduce){.hearth-root .bell{animation:none}}
.hearth-root .bell-head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:12px 10px 8px 14px}
.hearth-root .bell-head b{font-size:13px;font-weight:600}
.hearth-root .bell-head button{font-size:12px;color:var(--t2);padding:4px 6px;border-radius:6px}
.hearth-root .bell-head button:hover{background:var(--card-2);color:var(--t1)}
.hearth-root .bell-warn{flex:none;display:flex;align-items:flex-start;gap:8px;margin:0 10px 8px;padding:8px 10px;border-radius:8px;background:var(--card-2);font-size:12px;line-height:1.45;color:var(--t1)}
.hearth-root .bell-warn .dot{margin-top:4px;background:var(--warn-dot)}
.hearth-root .bell-warn span:not(.dot){flex:1;min-width:0;overflow-wrap:anywhere}
.hearth-root .bell-warn .btn{height:24px;padding:0 8px;font-size:12px}
.hearth-root .bell-list{list-style:none;margin:0;padding:0 4px 6px;overflow-y:auto;flex:1;min-height:0}
.hearth-root .bell-row{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;padding:9px 10px;border-top:1px solid var(--line);cursor:pointer}
.hearth-root .bell-row:first-child{border-top:0}
.hearth-root .bell-row:hover,.hearth-root .bell-row:focus-visible{background:var(--card-2)}
.hearth-root .bell-row.hl{background:color-mix(in oklch,var(--accent) 12%,transparent);box-shadow:inset 3px 0 0 var(--accent)}
.hearth-root .bell-t{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hearth-root .bell-t .new{width:6px;height:6px;border-radius:50%;background:var(--accent);flex:none}
.hearth-root .bell-b{margin-top:2px;font-size:12px;line-height:1.45;color:var(--t2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hearth-root .bell-m{margin-top:3px;font-size:11px;color:var(--t3)}
.hearth-root .bell-m .bad{color:var(--bad)}
.hearth-root .bell-empty{padding:28px 14px;text-align:center;font-size:13px;color:var(--t3)}


.hearth-root {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--canvas);
  color: var(--t1);
  font-family: var(--font);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  outline: none;
}
.hearth-root:focus, .hearth-root:focus-visible { outline: none; }
.hearth-root .app { width: 100%; height: 100%; min-height: 0; position: relative; }
.hearth-root .app.editing { min-height: 0; }
.hearth-root .home[data-flow=horizontal] { height: 100%; min-height: 0; }

/* Topbar expandable icon buttons:
   - .connect-formal-btn: icon-only at rest, expands when pointer or focus is in .home-head
   - .agent-create-btn:   icon-only at rest, expands ONLY when hovering or focusing the button itself */
.hearth-root .tb-expand-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-width: 36px;
  padding: 0 9px;
  gap: 0;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--t2);
  font-size: 13px;
  font-weight: 500;
  overflow: hidden;
  transition: background .18s cubic-bezier(.2,.8,.2,1), color .18s cubic-bezier(.2,.8,.2,1), border-color .18s cubic-bezier(.2,.8,.2,1), padding .2s cubic-bezier(.2,.8,.2,1), gap .2s cubic-bezier(.2,.8,.2,1);
}
.hearth-root .tb-expand-btn svg { width: 18px; height: 18px; flex: none; }
.hearth-root .tb-expand-lbl {
  display: inline-block;
  max-width: 0;
  opacity: 0;
  overflow: hidden;
  white-space: nowrap;
  transition: max-width .22s cubic-bezier(.2,.8,.2,1), opacity .16s ease;
}
.hearth-root .home-head:hover .connect-formal-btn,
.hearth-root .home-head:focus-within .connect-formal-btn {
  padding: 0 12px;
  gap: 6px;
  background: var(--card-2);
  border-color: var(--line-2);
  color: var(--t1);
}
.hearth-root .connect-formal-btn:hover,
.hearth-root .connect-formal-btn:focus-visible {
  background: var(--accent);
  border-color: transparent;
  color: var(--on-accent);
}
.hearth-root .home-head:hover .connect-formal-btn .tb-expand-lbl,
.hearth-root .home-head:focus-within .connect-formal-btn .tb-expand-lbl {
  max-width: 140px;
  opacity: 1;
}
.hearth-root .agent-create-btn:hover,
.hearth-root .agent-create-btn:focus-visible {
  padding: 0 12px;
  gap: 6px;
  background: var(--accent);
  color: var(--on-accent);
}
.hearth-root .agent-create-btn:hover .tb-expand-lbl,
.hearth-root .agent-create-btn:focus-visible .tb-expand-lbl {
  max-width: 180px;
  opacity: 1;
}

/* ---- Hearth's viewport-fixed layers, re-anchored to the panel ---- */
.hearth-root .bell { top: 60px; right: 16px; max-height: calc(100% - 76px); }
.hearth-root .toast { left: 50%; bottom: 20px; max-width: min(560px, calc(100% - 24px)); }
.hearth-root .drawer { position: absolute; z-index: 15; }
.hearth-root .app[data-panel=side] .drawer { top: 60px; right: 12px; bottom: 12px; }
.hearth-root .drag-ghost { position: absolute; z-index: 35; }
.hearth-root .drag-ghost > .t { position: relative; inset: auto; width: 100%; height: 100%; }
.hearth-root .pv-scrim, .hearth-root .pvx-scrim, .hearth-root .st-scrim { position: absolute; inset: 0; }
.hearth-root .pv-hint { position: absolute; }
.hearth-root .st { width: min(880px, calc(100% - 48px)); height: min(640px, calc(100% - 48px)); }
.hearth-root .st-side { background: var(--menu); }
.hearth-root .menu { max-width: calc(100% - 24px); }
.hearth-root .app[data-panel=side][data-side=right] .scroll-wrap { margin-right: 384px; }
.hearth-root .search { min-width: 180px; }
.hearth-root .search svg { width: 15px; height: 15px; flex: none; }
.hearth-root .st-card { border-color: var(--line-2); }
.hearth-root .bell-row { border-top-color: var(--line-2); }
.hearth-root .menu hr { border-top-color: var(--line-2); }

/* ---- edit mode ---- */
.hearth-root .editing .board .slot.drag .t { visibility: hidden; }
.hearth-root .drag-ghost .t { visibility: visible; }
.hearth-root .app.editing .board .spacer-box { cursor: grab; }
.hearth-root .spacer-box .del { top: -7px; left: -7px; }
.hearth-root .drag-ghost .spacer-box .del { display: none; }
/* A widget card is a static preview while editing: its iframe must not swallow the drag. */
.hearth-root .app.editing .board .slot .wf { pointer-events: none; }
/* The empty room edit mode appends for dropping is not part of the dot grid. */
.hearth-root .app.editing .board { background-repeat: repeat; }

/* ---- this build has no icon library: the glyph is the app's plate ---- */
.hearth-root .st .appicon-box, .hearth-root .st .mg, .hearth-root .st .emoji { width: 38px; height: 38px; }
.hearth-root .st .mg { font-size: 18px; }
.hearth-root .st-fav .mg { width: 28px; height: 28px; font-size: 13px; }

/* ---- quiet scrollbars on Hearth's own surfaces ---- */
.hearth-root .st-side, .hearth-root .st-body, .hearth-root .dr-body, .hearth-root .bell-list {
  scrollbar-width: thin; scrollbar-color: var(--line-2) transparent;
}
`,document.head.appendChild(e),In(),()=>{e.remove(),Ln()}},`dsh-hearth: stylesheet and realtime sync`);let t=t=>{e.uiWorkspace.startSession(void 0,{prompt:t,whenDraftExists:`append`})},n=t=>{typeof e.uiWorkspace.openSession==`function`&&e.uiWorkspace.openSession(t)};e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:li,order:15,label:`Hearth`},di)),e.slots.inject(`sidebar.panellist.trailing`,()=>e.slots.register({name:`sidebar.panellist.trailing`,id:li},fi)),e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:li,inject:()=>({onStartAgentSession:t,onOpenSession:n})},pi))}exports.apply=hi,exports.inject=mi;
return module.exports;}});
