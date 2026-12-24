window.__ModuleLoader__.load({id:"dsh-hearth",factory:function(require){var module={exports:{}};var exports=module.exports;
Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},s=(n,r,s)=>(s=n==null?{}:e(i(n)),o(r||!n||!n.__esModule||!a.call(n,`default`)?t(s,`default`,{value:n,enumerable:!0}):s,n));let c=require("react");c=s(c,1);let l=require("react/jsx-runtime");function u(e,t){return e===`light`||e===`dark`||e===`night`?e:t?`dark`:`light`}function d(e,t){return e.tokens[t]??e.tokens.dark??{}}function f(e,t,n,r=[]){let i=u(t.params.mode,n),a=d(t,i),o=Object.keys(a);for(let t of r)t in a||e.style.removeProperty(`--`+t);for(let t of o)e.style.setProperty(`--`+t,a[t]);return e.style.colorScheme=i===`light`?`light`:`dark`,e.dataset.mode=i,e.dataset.card=t.params.card,e.dataset.icons=t.params.icons,o}const p=`/_hearth`,m=encodeURIComponent;var h=class extends Error{code;status;constructor(e,t,n){super(e),this.name=`HearthApiError`,this.code=t,this.status=n}};async function g(e,t,n){let r=await fetch(`${p}${t}`,{method:e,cache:`no-store`,headers:n===void 0?void 0:{"Content-Type":`application/json`},body:n===void 0?void 0:JSON.stringify(n)}),i=await r.text(),a;if(i)try{a=JSON.parse(i)}catch{a=i}if(!r.ok)throw new h(typeof a==`object`&&a&&`message`in a?String(a.message):`HTTP ${r.status}`,typeof a==`object`&&a&&`code`in a?String(a.code):``,r.status);return a}const _={boot:()=>g(`GET`,`/api/boot`),updateSite:e=>g(`PUT`,`/api/settings`,e),updateTheme:e=>g(`PUT`,`/api/theme`,e),saveLayout:(e,t)=>g(`PUT`,`/api/layout`,{items:e,...t||{}}),getConnection:()=>g(`GET`,`/api/connection`),testConnection:e=>g(`POST`,`/api/connection/test`,{url:e}),connectRemote:e=>g(`PUT`,`/api/connection`,{url:e}),disconnectRemote:()=>g(`DELETE`,`/api/connection`),clearSyncReport:()=>g(`DELETE`,`/api/connection/sync-report`),setLayoutMode:e=>g(`PUT`,`/api/connection/layout-mode`,{layout_mode:e}),importFormalLayout:()=>g(`POST`,`/api/connection/import-layout`),embedCheck:(e,t)=>g(`GET`,`/api/apps/${m(e)}/widgets/${m(t)}/embed-check`),createApp:e=>g(`POST`,`/api/apps`,e),getApp:e=>g(`GET`,`/api/apps/${m(e)}`),addLinkApp:e=>g(`POST`,`/api/apps/link`,e),updateApp:(e,t)=>g(`PUT`,`/api/apps/${m(e)}`,t),deleteApp:e=>g(`DELETE`,`/api/apps/${m(e)}`),muteApp:(e,t)=>g(`POST`,`/api/apps/${m(e)}/mute`,{until:t}),rotateNotifyKey:e=>g(`POST`,`/api/apps/${m(e)}/notify-key`),testAppNotify:e=>g(`POST`,`/api/apps/${m(e)}/notify-test`),removeWidget:(e,t)=>g(`DELETE`,`/api/apps/${m(e)}/widgets/${m(t)}`),saveIntegration:(e,t)=>g(`POST`,`/api/apps/${m(e)}/integrations`,t),deleteIntegration:(e,t)=>g(`DELETE`,`/api/apps/${m(e)}/integrations/${m(t)}`),recentNotifications:(e=50)=>g(`GET`,`/api/notifications/recent?limit=${e}`),markSeen:e=>g(`POST`,`/api/notifications/seen`,{up_to_id:e}),setDnd:e=>g(`PUT`,`/api/notify/dnd`,e),listBarkDevices:()=>g(`GET`,`/api/notify/devices`),addBarkDevice:e=>g(`POST`,`/api/notify/devices`,e),removeBarkDevice:e=>g(`DELETE`,`/api/notify/devices/${m(e)}`),testBarkAll:()=>g(`POST`,`/api/notify/devices/test`),testBarkOne:e=>g(`POST`,`/api/notify/devices/${m(e)}/test`),watchSnapshot:()=>g(`GET`,`/api/watch/snapshot`),updateWatchRules:e=>g(`PUT`,`/api/watch/rules`,e),testWatchNotify:()=>g(`POST`,`/api/watch/test`),restoreBuiltinWatch:()=>g(`POST`,`/api/builtin/dsh-watch/restore`)};function v(e){return e===`phone`?`phone`:`desktop`}function y(e,t){switch(e){case`s`:return[2,2];case`m`:return[4,2];case`l`:return[4,4];case`xl`:return t?[4,4]:[6,4];default:return[1,1]}}const b={top:20,side:32,bottom:40},x={top:14,side:16},S=[6,4],C=[8,6,4];function w(e,t){if(!e)return 0;let n=0;for(let r of e){if(r.x===void 0||r.y===void 0||r.x<0||r.y<0)continue;let[,e]=y(r.size,t);n=Math.max(n,r.y+e)}return n}function T(e,t,n,r=0){if(e===void 0)return 6;if(e>=4&&e<=8)return e;let i=t-b.top-b.bottom,a=r>6?C:S;for(let e of a)if(e*82+(e-1)*n<=i)return e;return 4}const E=(e,t,n)=>Math.min(n,Math.max(t,e));function D(e,t,n,r){let i=(e-(t-1)*n)/t;return i>=r?Math.min(i,112):Math.max(40,i)}function O(e,t){return v(e)===`phone`?t*.75:t}const k={top:0,bottom:0};function ee({cls:e,id:t,vp:n,gap:r,bandRows:i,minBandRows:a=0,frame:o=k}){let s=v(e),c=O(e,r),l=Math.max(0,n.width),u=Math.max(0,n.height-o.top-o.bottom),d,f=0,p,m,h,g,_=0;switch(t){case`desktop-horizontal`:{d=12,f=T(i,u,c,a),m=b.top,h=b.bottom,g=b.side,p=E((u-m-h-(f-1)*c)/f,76,112);let e=u-m-h,t=f*p+(f-1)*c;_=Math.round(Math.max(0,e-t)*.4);break}case`desktop-vertical`:d=e===`tablet`?8:12,m=b.top,h=b.bottom,g=b.side,p=D(l-2*g,d,c,76);break;case`phone-horizontal`:{d=8,f=4,g=x.side,p=E(Math.min((u-x.top*2-3*c)/4,(l-2*g-7*c)/8),60,112);let e=4*p+3*c,t=Math.max(x.top,(u-e)/2);m=t,h=t;break}default:d=4,m=x.top,h=x.top,g=x.side,p=D(l-2*g,d,c,60)}let y=d*p+(d-1)*c,S=t===`desktop-horizontal`?g:Math.max(g,(l-y)/2);return{id:t,cls:e,device:s,flow:f>0?`horizontal`:`vertical`,cols:d,bandRows:f,cell:p,gap:c,bandWidth:y,padTop:m,padLeft:S,padRight:S,padBottom:h,boardLead:_}}function A(e,t){let n=t.cell+t.gap;return{left:e.x*n,top:e.y*n,width:e.w*t.cell+(e.w-1)*t.gap,height:e.h*t.cell+(e.h-1)*t.gap}}function j(e){let t=0,n=0;for(let r of e)t=Math.max(t,r.x+r.w),n=Math.max(n,r.y+r.h);return{cols:t,rows:n}}const te={cell:0,gap:0,cols:0,bandRows:0,originLeft:0,originTop:0,scroller:null};let M=te;const N=/* @__PURE__ */ new Set;function P(e,t){return e.cell===t.cell&&e.gap===t.gap&&e.cols===t.cols&&e.bandRows===t.bandRows&&e.originLeft===t.originLeft&&e.originTop===t.originTop&&e.scroller===t.scroller}function F(){return M}function ne(e){if(!P(M,e)){M=e;for(let e of[...N])e()}}function re(e){let[t,n]=(0,c.useState)(()=>I(e.current)??{width:document.documentElement.clientWidth,height:window.innerHeight}),r=(0,c.useRef)(t);return r.current=t,(0,c.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let i=()=>{let e=I(t);e&&(e.width!==r.current.width||e.height!==r.current.height)&&n(e)};if(i(),typeof ResizeObserver>`u`)return;let a=new ResizeObserver(i);return a.observe(t),()=>a.disconnect()},[e]),t}function I(e){if(!e)return null;let t=getComputedStyle(e),n=e=>e.endsWith(`px`)?parseFloat(e):0;return{width:e.clientWidth-n(t.paddingLeft)-n(t.paddingRight),height:e.clientHeight-n(t.paddingTop)-n(t.paddingBottom)}}function ie(e,t){let n=e.bandRows>0,r=n?Math.max(t.cols,e.cols):e.cols,i=n?e.bandRows:Math.max(t.rows,1);return{cols:r,rows:i,width:r*e.cell+(r-1)*e.gap,height:i*e.cell+(i-1)*e.gap}}function ae(e,t){return{width:e.padLeft+t.width+e.padRight,height:8+t.height+e.padBottom}}function oe(e,t){return t*1048576+e}function se(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=0;i<r;i++)if(e.has(oe(t+i,n+a)))return!1;return!0}function L(e,t,n){let r=t.cols<1?1:t.cols,i=t.band_rows,a=Array(e.length),o=Array(e.length).fill(!1),s=/* @__PURE__ */ new Set,c=(e,t,n,r,i,o)=>{for(let e=0;e<o;e++)for(let t=0;t<i;t++)s.add(oe(n+t,r+e));a[e]={key:t,x:n,y:r,w:i,h:o}};for(let t=0;t<e.length;t++){let a=e[t];if(a.x===void 0||a.y===void 0||a.x<0||a.y<0)continue;let[l,u]=y(a.size,n);l>r&&(l=r),i>0&&u>i&&(u=i),(i===0&&a.x+l<=r||i>0&&a.y+u<=i)&&se(s,a.x,a.y,l,u)&&(c(t,a.key,a.x,a.y,l,u),o[t]=!0)}for(let t=0;t<e.length;t++){if(o[t])continue;let a=e[t],[l,u]=y(a.size,n);l>r&&(l=r),i>0&&u>i&&(u=i);let d=!1;if(i===0){for(let e=0;!d;e++)for(let n=0;n+l<=r;n++)if(se(s,n,e,l,u)){c(t,a.key,n,e,l,u),d=!0;break}}else for(let e=0;!d;e++){let n=e*r;for(let e=0;!d&&e+u<=i;e++)for(let i=n;i+l<=n+r;i++)if(se(s,i,e,l,u)){c(t,a.key,i,e,l,u),d=!0;break}for(let e=0;!d&&e+u<=i;e++)for(let i=n+r-l+1;i<n+r;i++)if(se(s,i,e,l,u)){c(t,a.key,i,e,l,u),d=!0;break}}}return a}const ce=e=>`app:`+e;function le(){let e=/* @__PURE__ */ new Uint8Array(4);return crypto.getRandomValues(e),`spacer:`+Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}const ue=(e,t)=>e.findIndex(e=>e.key===t),de=(e,t)=>e.filter(e=>e.key!==t);function fe(e,t,n){return(n<0||n>e.length)&&(n=e.length),[...e.slice(0,n),t,...e.slice(n)]}function R(e,t,n){return e.map(e=>e.key===t?{...e,size:n}:e)}function pe(e,t){return de(e,t)}function me(e,t,n,r){return n!==`icon`&&n!==`s`||ue(e,t)>=0?[...e]:fe(e,{key:t,kind:`spacer`,size:n},r)}function he(e,t,n,r,i,a){let o=e.map(e=>({...e}));if(n<0||n>=o.length)return o;let s=L(o,t,a).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),c=t.cols<1?1:t.cols,l=s[n],u=Math.max(0,r),d=Math.max(0,i);if(t.band_rows>0){let e=Math.max(0,t.band_rows-l.h);d>e&&(d=e)}else{let e=Math.max(0,c-l.w);u>e&&(u=e)}l.x=u,l.y=d;let f=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,p=o.map((e,t)=>t).filter(e=>e!==n);t.band_rows>0?p.sort((e,t)=>s[e].x-s[t].x||s[e].y-s[t].y||e-t):p.sort((e,t)=>s[e].y-s[t].y||s[e].x-s[t].x||e-t);let m=[n];for(let e of p){let n=s[e];for(;;){let e=!1;for(let r of m){let i=s[r];if(f(n,i)){if(t.band_rows>0){let t=i.x+i.w;t>n.x&&(n.x=t,e=!0)}else{let t=i.y+i.h;t>n.y&&(n.y=t,e=!0)}}}if(!e)break}m.push(e)}return o.map((e,t)=>({...e,x:s[t].x,y:s[t].y}))}const ge=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,_e=(e,t)=>e.y<t.y+t.h&&e.y+e.h>t.y,z=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x;function B(e){return e.some(e=>e.x!==void 0&&e.y!==void 0)}function ve(e,t){let n=[...t].sort((t,n)=>e[t].x-e[n].x||e[t].y-e[n].y||t-n),r=[];for(let t of n){let n=e[t],i=0;for(let e of r)_e(e,n)&&e.x+e.w>i&&(i=e.x+e.w);n.x=i,r.push(n)}}function ye(e,t,n){let r=[...n].sort((t,n)=>e[t].x-e[n].x||e[t].y-e[n].y||t-n),i=[...t];for(let t of r){let n=e[t];for(;;){let t=!1;for(let r of i){let i=e[r];if(ge(n,i)){let e=i.x+i.w;e>n.x&&(n.x=e,t=!0)}}if(!t)break}i.push(t)}}function V(e,t,n){if(!B(e))return e.map(e=>({...e}));let r=L(e,t,n);return e.map((e,t)=>t).sort((e,t)=>r[e].y-r[t].y||r[e].x-r[t].x||e-t).map(t=>Ae(e[t]))}function be(e,t,n,r,i){let a=ue(e,t);if(a<0)return e.map(e=>({...e}));if(!B(e))return R(e,t,n);if(r.band_rows===0)return R(V(e,r,i),t,n);let o=r.cols<1?1:r.cols,s=L(e,r,i).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),c=e.map((e,t)=>t===a?{...e,size:n}:{...e}),[l,u]=y(n,i);l>o&&(l=o),u>r.band_rows&&(u=r.band_rows);let d=s[a];d.w=l,d.h=u;let f=Math.max(0,r.band_rows-u);d.y>f&&(d.y=f);let p=c.map((e,t)=>t).filter(e=>e!==a);return ye(s,[a],p),ve(s,s.map((e,t)=>t)),c.map((e,t)=>({...e,x:s[t].x,y:s[t].y}))}function xe(e,t){let n=[...t].sort((t,n)=>e[t].y-e[n].y||e[t].x-e[n].x||t-n),r=[];for(let t of n){let n=e[t],i=0;for(let e of r)z(e,n)&&e.y+e.h>i&&(i=e.y+e.h);n.y=i,r.push(n)}}function Se(e){let t=e.map((e,t)=>t),n=e.length*2+4;for(let r=0;r<n;r++){let n=e.map(e=>e.x),r=e.map(e=>e.y);ve(e,t),xe(e,t);let i=!1;for(let t=0;t<e.length;t++)if(e[t].x!==n[t]||e[t].y!==r[t]){i=!0;break}if(!i)break}}function H(e,t){return t*1048576+e}function Ce(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=0;i<r;i++)if(e.has(H(t+i,n+a)))return!1;return!0}function we(e,t,n){if(e.length===0)return 0;let r=0,i=0;for(let t of e)t.x+t.w>r&&(r=t.x+t.w),t.y+t.h>i&&(i=t.y+t.h);let a=n>0,o=a?r:i,s=a?r:t,c=a?n:i;if(s<=0||c<=0)return 0;let l=new Uint8Array(s*c),u=new Int32Array(c),d=new Int32Array(s);for(let t of e){let e=Math.max(0,t.x),n=Math.max(0,t.y),r=Math.min(s,t.x+t.w),i=Math.min(c,t.y+t.h);for(let t=n;t<i;t++){r>u[t]&&(u[t]=r);for(let n=e;n<r;n++)l[t*s+n]=1,i>d[n]&&(d[n]=i)}}let f=(e,t)=>e>=0&&t>=0&&e<s&&t<c&&l[t*s+e]===0,p=0,m=0;for(let e=0;e<c;e++)for(let t=0;t<s;t++){if(l[e*s+t]!==0||!(a?t<u[e]:e<d[t]||t<u[e]))continue;p++;let n=!1;for(let r=e-1;r<=e&&!n;r++)for(let e=t-1;e<=t&&!n;e++)f(e,r)&&f(e+1,r)&&f(e,r+1)&&f(e+1,r+1)&&(n=!0);n||m++}let h=0;if(a)for(let e=0;e<c;e++)h+=r-u[e];else for(let e=0;e<s;e++)h+=i-d[e];return o*1e3+p*80+m*120+h*10}function Te(e,t,n,r){let[i,a]=y(e.size,r);return i>t&&(i=t),n>0&&a>n&&(a=n),[i,a]}function Ee(e,t,n,r,i){let a=e.length,o=Array(a).fill(!1),s=[],c=a=>{let o=t[e[a]];if(o.kind===`spacer`)return!1;let[s,c]=Te(o,n,r,i);return s===1&&c===1},l=0;for(;l<a;){if(o[l]){l++;continue}if(!c(l)){o[l]=!0,s.push(e[l]),l++;continue}let n=[l],r=0;for(let e=l+1;e<a&&r<8&&n.length<4;e++)o[e]||(r++,c(e)&&n.push(e));if(n.length>=2){let t=n.length>=4?4:2;for(let r=0;r<t;r++){let t=n[r];o[t]=!0,s.push(e[t])}continue}let i=-1;for(let e=l+1;e<a;e++)if(!o[e]){i=e;break}i>=0&&t[e[i]].kind!==`spacer`&&!c(i)?(o[i]=!0,s.push(e[i])):(o[l]=!0,s.push(e[l]),l++)}return s}function De(e,t,n,r,i){let a=[];for(let o=0;o<e.length;o+=8){let s=e.slice(o,o+8);s.sort((e,a)=>{let[o,s]=Te(t[e],n,r,i),[c,l]=Te(t[a],n,r,i),u=c*l-o*s;return u===0?l-s:u}),a.push(...s)}return a}function Oe(e,t,n,r){let i=n.cols<1?1:n.cols,a=n.band_rows,o=a>0,s=e.map(e=>{let[n,o]=Te(t[e],i,a,r);return{origIdx:e,w:n,h:o}}),c=/* @__PURE__ */ new Set,l=[],u=(e,t,n,r)=>{if(o){if(t+r>a)return!1}else if(e+n>i)return!1;return Ce(c,e,t,n,r)};for(;s.length>0;){let e=Math.min(8,s.length),t=0,n=0,r=!1;if(o){for(let i=0;!r;i++)for(let o=0;o<a;o++)if(!c.has(H(i,o))){for(let a=0;a<e;a++)if(u(i,o,s[a].w,s[a].h)){t=i,n=o,r=!0;break}if(r)break}}else for(let a=0;!r;a++)for(let o=0;o<i;o++)if(!c.has(H(o,a))){for(let i=0;i<e;i++)if(u(o,a,s[i].w,s[i].h)){t=o,n=a,r=!0;break}if(r)break}let d=o?6:i-t,f=o?a-n:4,p=0;for(;p<d&&!c.has(H(t+p,n));)p++;let m=0;for(;m<f&&!c.has(H(t,n+m));)m++;let h=-1,g=-1/0;for(let r=0;r<e;r++){let{w:e,h:i}=s[r];if(!u(t,n,e,i))continue;let a=0;(o?i===m:e===p)&&(a+=40),e===p&&i===m&&(a+=30),e>1||i>1?t%2==0&&n%2==0&&(a+=20):(t%2==1||n%2==1||p===1||m===1)&&(a+=25),(o?(m-i)%2==0:(p-e)%2==0)&&(a+=15),a+=e*i*2,a-=r*3,a>g&&(g=a,h=r)}let _=s.splice(h,1)[0];for(let e=0;e<_.h;e++)for(let r=0;r<_.w;r++)c.add(H(t+r,n+e));l.push({origIdx:_.origIdx,rect:{x:t,y:n,w:_.w,h:_.h}})}if(o){let e=l.map(e=>e.rect);Se(e);let n=l.map((e,t)=>t).sort((t,n)=>e[t].y-e[n].y||e[t].x-e[n].x||l[t].origIdx-l[n].origIdx);return{items:n.map(n=>({...t[l[n].origIdx],x:e[n].x,y:e[n].y})),rects:n.map(t=>e[t])}}l.sort((e,t)=>e.rect.y-t.rect.y||e.rect.x-t.rect.x||e.origIdx-t.origIdx);let d=l.map(e=>Ae(t[e.origIdx]));return{items:d,rects:L(d,n,r).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h}))}}function ke(e,t,n,r=`gentle`){if(e.length===0)return null;let i=t.cols<1?1:t.cols,a=t.band_rows,o=L(e,t,n);if(r===`gentle`){if(a===0){if(!B(e))return null;let r=e.map((e,t)=>t).sort((e,t)=>o[e].y-o[t].y||o[e].x-o[t].x||e-t).map(t=>Ae(e[t])),i=L(r,t,n),a=new Map(o.map(e=>[e.key,e]));return i.some(e=>{let t=a.get(e.key);return!t||t.x!==e.x||t.y!==e.y})?r:null}let r=o.map(e=>({x:e.x,y:e.y,w:e.w,h:e.h}));Se(r);let i=!1;for(let e=0;e<r.length;e++)if(r[e].x!==o[e].x||r[e].y!==o[e].y){i=!0;break}return i?e.map((e,t)=>t).sort((e,t)=>r[e].y-r[t].y||r[e].x-r[t].x||e-t).map(t=>({...e[t],x:r[t].x,y:r[t].y})):null}let s=new Map(o.map(e=>[e.key,e])),c=we(o.map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),i,a),l=e.map((e,t)=>t).sort((e,t)=>{let n=o[e],r=o[t];return a>0?n.x-r.x||n.y-r.y||e-t:n.y-r.y||n.x-r.x||e-t}),u=[l,Ee(l,e,i,a,n),De(l,e,i,a,n)],d=null,f=c,p=1/0;for(let r of u){let o=Oe(r,e,t,n),l=we(o.rects,i,a);if(l>=c)continue;let u=0;for(let e=0;e<o.items.length;e++){let t=s.get(o.items[e].key);t&&(u+=Math.abs(o.rects[e].x-t.x)+Math.abs(o.rects[e].y-t.y))}(l<f||l===f&&u<p)&&(f=l,p=u,d=o.items)}return d}const Ae=e=>{let{x:t,y:n,...r}=e;return r};function je(){let e=/* @__PURE__ */ new Uint8Array(8);return crypto.getRandomValues(e),Array.from(e,e=>`abcdefghijklmnopqrstuvwxyz0123456789`[e%36]).join(``)}function Me(e,t){let n=new Set(t.map(e=>e.key)),r=ce(e);if(!n.has(r))return r;for(;;){let e=`${r}#${je()}`;if(!n.has(e))return e}}const Ne={viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0},Pe=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Ne,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20.5a2 2 0 0 0 4 0`})]}),Fe=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Ne,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z`})]}),Ie=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Ne,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`14`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M17.5 14.5l.75 1.95 1.95.75-1.95.75-.75 1.95-.75-1.95-1.95-.75 1.95-.75z`})]}),Le=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...Ne,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`11`,cy:`11`,r:`6.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m16 16 4.5 4.5`})]}),Re=(e,t,n)=>Math.min(n,Math.max(t,e));function ze(e,t){if(e.ctrlKey||e.shiftKey||e.deltaY===0||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return null;let n=e.deltaMode===1?40:e.deltaMode===2?t:1;return e.deltaY*n}function Be(e,t,n,r=2){return n-t<=r?{left:!1,right:!1}:{left:e>r,right:e+t<n-r}}function Ve(e,t,n,r=160,i=24){let a=n-t;if(t<=0||a<=1)return{visible:!1,width:r,left:0};let o=Re(r*t/n,i,r),s=Re(e/a,0,1);return{visible:!0,width:o,left:(r-o)*s}}function He(e,t,n,r=160,i=24){let a=n-t;if(a<=0)return 0;let o=Ve(0,t,n,r,i),s=r-o.width;return s<=0?0:Re((e-o.width/2)/s,0,1)*a}function Ue(e,t,n,r){let i=[];for(let a=0;a<e;a++)i.push(r+a*(t+n));return i}const We={s:{w:212,h:212},m:{w:436,h:212},l:{w:436,h:436},xl:{w:660,h:436}};function Ge(e,t){if(!Number.isFinite(t.width)||!Number.isFinite(t.height)||t.width<=0||t.height<=0)return null;let n=We[e];return Math.min(1,t.width/n.w,t.height/n.h)}function Ke(e,t){let n=Ge(e,t);return n===null||n>=1?null:{width:`${t.width/n}px`,height:`${t.height/n}px`,right:`auto`,bottom:`auto`,transform:`scale(${n})`,transformOrigin:`0 0`}}function qe(e,t){let n=Math.max(e.width/t.w,e.height/t.h);return{k:n,tx:-t.x*n,ty:-t.y*n}}function Je(e,t){let n=Math.min(e.width/t.w,e.height/t.h),r=t.w*n,i=t.h*n;return{k:n,left:(e.width-r)/2,top:(e.height-i)/2,width:r,height:i,tx:-t.x*n,ty:-t.y*n}}const Ye=e=>Math.round(e*1e3)/1e3;function Xe(e,t){return{width:e.ref_width,height:e.ref_height,transformOrigin:`0 0`,transform:`translate(${Ye(t.tx)}px, ${Ye(t.ty)}px) scale(${t.k})`}}function Ze(e,t){return e?.crops?.[t]??e?.crop??null}function Qe(e){let t=e??(typeof navigator<`u`?navigator.userAgent:``);if(t){if(/iPhone|iPad|iPod/i.test(t))return`webkit`;if(/Firefox\//i.test(t))return`gecko`;if(/Chrome\/|Chromium\/|Edg\/|EdgA\/|OPR\//i.test(t))return`chromium`;if(/AppleWebKit\//i.test(t))return`webkit`}}function $e(e,t){if(!e)return null;let n=t?e.engines?.[t]:void 0;return n?{...e,ref_width:n.ref_width,ref_height:n.ref_height,x:n.x,y:n.y,w:n.w,h:n.h}:e}function et(e,t){if(e===void 0)return`还没加载过`;let n=t-e;return n<6e4?`刚刚`:n<36e5?`${Math.floor(n/6e4)} 分钟前`:n<864e5?`${Math.floor(n/36e5)} 小时前`:`${Math.floor(n/864e5)} 天前`}const tt=`这个应用没有可以打开的地址`;function nt(e){let t=e.replace(/^\[|\]$/g,``);return t===`localhost`||t===`127.0.0.1`||t===`::1`}function rt(e){let t=e.replace(/^\[|\]$/g,``).toLowerCase();if(t.endsWith(`.ts.net`))return!0;let n=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(t);if(!n)return!1;let r=Number(n[1]),i=Number(n[2]);return r===100&&i>=64&&i<=127}function it(e){if(!e)return!1;try{return nt(new URL(e).hostname)}catch{return!1}}function at(e){let t=e.replace(/^\[|\]$/g,``);return t.includes(`:`)?`[${t}]`:t}function ot(e,t){return`${at(e)}:${t}`}function st(e,t){if(e.lan_port)return`http://${ot(t,e.lan_port)}/`}function ct(e,t){if(!t)return e;try{let n=new URL(t),r=new URL(e);return new URL(`${n.pathname}${n.search}${n.hash}`,r.origin).href}catch{return e}}function lt(e,t,n=!1,r){let i=()=>{if(!e.id)return{reason:tt};let i=`/apps/${encodeURIComponent(e.id)}/`;return r&&r!==`null`?{url:`${r.replace(/\/+$/,``)}${i}`}:{url:`${n?`https`:`http`}://${at(t)}${i}`}};if(e.kind===`builtin`&&!e.url&&!e.local_url&&!e.remote_url)return i();let a=n||rt(t);if(e.lan_port&&e.kind===`link`&&e.source===`discovered`&&e.url)return a&&e.remote_url?{url:ct(e.remote_url,e.url)}:{url:e.url};if(e.lan_port){let n=a&&e.remote_url?e.remote_url:st(e,t);return{url:e.kind===`link`?ct(n,e.url):n}}let o=e.local_url&&!it(e.local_url)?e.local_url:void 0,s=e.local_url&&it(e.local_url)&&nt(t)?e.local_url:void 0;return a?e.remote_url?{url:e.remote_url}:o?{url:o}:e.url?{url:e.url}:s?{url:s}:e.kind===`builtin`?i():{reason:tt}:o?{url:o}:e.url&&!e.local_url&&!e.remote_url?{url:e.url}:e.remote_url?{url:e.remote_url}:e.url?{url:e.url}:s?{url:s}:e.kind===`builtin`?i():{reason:tt}}function ut(e){if(!e)return null;try{return new URL(e).origin}catch{return null}}function dt(e){if(!e)return null;try{let t=new URL(e);return t.protocol===`https:`&&t.hostname!==``?t:null}catch{return null}}function ft(e,t,n,r=!1,i,a){let o;if(t.startsWith(`/w/`)){let e=a||(typeof window<`u`?window.location.origin:`${r?`https`:`http`}://${n}`);try{return o=new URL(t,e),{kind:`url`,url:o.href,via:`declared`}}catch{return{kind:`invalid`}}}try{o=new URL(t)}catch{return{kind:`invalid`}}if(o.protocol!==`http:`&&o.protocol!==`https:`)return{kind:`invalid`};if(r){let e=dt(i);if(e)return{kind:`url`,url:e.href,via:`remote`}}if(e.kind===`builtin`&&e.id){let t=`/apps/${encodeURIComponent(e.id)}`,i=`${t}/`;if(o.pathname===t||o.pathname===i||o.pathname.startsWith(i)){let s=lt(e,n,r,a);if(`url`in s){let e=new URL(s.url),n=o.pathname===t?i:o.pathname,a=new URL(`${n}${o.search}${o.hash}`,e.origin);if(r&&a.protocol===`http:`)return{kind:`mixed`,url:a.href};let c=a.origin===o.origin?`declared`:r?`remote`:`lan`;return{kind:`url`,url:a.href,via:c}}}}let s=st(e,n),c=ut(e.remote_url),l=/* @__PURE__ */ new Set([ut(e.local_url),ut(e.url),ut(s),c]),u=o,d=`declared`;if(l.has(o.origin)){let t=lt(e,n,r);if(`url`in t){let e=new URL(t.url);u=new URL(`${o.pathname}${o.search}${o.hash}`,e.origin),d=u.origin===o.origin?`declared`:u.origin===ut(s)?`lan`:u.origin===c?`remote`:`declared`}}return r&&u.protocol===`http:`?{kind:`mixed`,url:u.href}:{kind:`url`,url:u.href,via:d}}const pt=`allow-scripts allow-forms allow-popups`,mt=/^\/apps\/[a-z0-9][a-z0-9-]*\/?$/;function ht(e,t){if(!e||!/^[a-z][a-z0-9+.-]*:/i.test(e)||/^(about|data|javascript):/i.test(e))return pt;let n;try{n=new URL(e)}catch{return pt}return n.origin===t?mt.test(n.pathname)?void 0:pt:`allow-scripts allow-same-origin allow-forms allow-popups`}function gt(e,t){let n=ht(e,t);return n===void 0?void 0:`${n} allow-modals allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation`}function _t(e){return e.reason===`x_frame_options`||e.reason===`frame_ancestors`?`blocked`:e.reason===`invalid_url`?`invalid`:e.reason===`unreachable`?`unreachable`:`ok`}const vt=(e,t)=>Array.isArray(e.sizes)&&e.sizes.includes(t);function yt(e,t){return t===`icon`?null:e.widgets.find(e=>vt(e,t))??null}const bt=[`xl`,`l`,`m`,`s`];function xt(e,t){for(let n of bt){if(t&&n===`xl`)continue;let r=yt(e,n);if(r)return{decl:r,size:n}}return null}const St=e=>(e.source??`page`)===`embed`,Ct=(e,t)=>t&&e===`xl`?`l`:e;function wt(e,t,n){if(t===`icon`)return null;let r=yt(e,t);if(!r)return null;if(!St(r))return{kind:`page`,decl:r,size:t};if(r.embed?.preview_only===!0)return null;let i=Ct(t,n),a=Ze(r.embed,i);return a?{kind:`embed`,decl:r,size:i,crop:a}:null}function Tt(e,t){if((e.preview_url??``).trim()!==``)return{kind:`embed`};let n=xt({widgets:e.widgets.filter(e=>!St(e))},t);return n?{kind:`widget`,decl:n.decl,size:n.size}:{kind:`card`}}function Et(e,t,n,r){let i=(e.preview_url??``).trim();if(i===``){if(e.kind===`link`&&e.url)i=e.url;else{let a=lt(e,t,n,r);if(!(`url`in a))return null;i=a.url}}return ft(e,i,t,n,void 0,r)}function Dt(e,t,n){return e===`loading`?`加载中…`:e===`failed`?t===void 0?`无法显示`:`上次成功 ${et(t,n)}`:et(t,n)}function Ot(e){return e.icon.type===`emoji`&&e.icon.emoji?e.icon.emoji:[...e.name][0]}function kt(){if(typeof window>`u`)return!1;let e=window.__hearthMock?.secure;return e===void 0?window.location.protocol===`https:`:e}function At(){let[e,t]=(0,c.useState)(()=>typeof matchMedia==`function`&&matchMedia(`(prefers-color-scheme: dark)`).matches);return(0,c.useEffect)(()=>{if(typeof matchMedia!=`function`)return;let e=matchMedia(`(prefers-color-scheme: dark)`),n=()=>t(e.matches);return e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}const jt=[`n`,`s`,`w`,`e`];function Mt(e,t){if(!e)return{};let n=e.schemes;if(n&&(It(n.light?.edges)||It(n.dark?.edges))){let e=n[t];return e&&It(e.edges)?{edges:e.edges,corners:e.corners}:{}}return{edges:e.edges,corners:e.corners}}function Nt(e,t,n,r){if(!e)return`var(--card-2)`;if(e.kind===`flat`)return e.c;if(e.stops.length===0)return`var(--card-2)`;let i=n||e.stops[0].c,a=r||e.stops[e.stops.length-1].c,o=[{p:0,c:i},...e.stops,{p:1,c:a}];return`linear-gradient(to ${t===`x`?`right`:`bottom`}, ${o.map(e=>`${e.c} ${(e.p*100).toFixed(1)}%`).join(`, `)})`}const Pt=e=>`${Math.round(e*100)/100}px`;function Ft(e,t,n,r,i=`edge`){if(i!==`edge`||!n||e.width<=0||e.height<=0)return[];let a=t.left,o=t.top,s=t.width,c=t.height,l=e.width-a-s,u=e.height-o-c,d=.5,f=[],p=(e,t,n,r,i,a)=>{r<=.3||i<=.3||f.push({key:e,left:Pt(t),top:Pt(n),width:Pt(r),height:Pt(i),background:a})},m=e=>e||`var(--card-2)`;return p(`nw`,0,0,a,o,m(r?.nw)),p(`ne`,a+s,0,l,o,m(r?.ne)),p(`sw`,0,o+c,a,u,m(r?.sw)),p(`se`,a+s,o+c,l,u,m(r?.se)),o>.3&&p(`n`,a,0,s,o+d,Nt(n.n,`x`,r?.nw,r?.ne)),u>.3&&p(`s`,a,o+c-d,s,u+d,Nt(n.s,`x`,r?.sw,r?.se)),a>.3&&p(`w`,0,o,a+d,c,Nt(n.w,`y`,r?.nw,r?.sw)),l>.3&&p(`e`,a+s-d,o,l+d,c,Nt(n.e,`y`,r?.ne,r?.se)),f}function It(e){return!!e&&jt.some(t=>e[t]!==void 0)}function Lt({mark:e,appName:t,loadedAt:n,situation:r=`ok`,active:i=!0}){let[a,o]=(0,c.useState)(()=>Date.now());return(0,c.useEffect)(()=>{if(!i)return;o(Date.now());let e=window.setInterval(()=>o(Date.now()),6e4);return()=>window.clearInterval(e)},[i]),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`cf-strip`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cf-mark`,"aria-hidden":`true`,children:e}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cf-name`,children:t}),/* @__PURE__ */ (0,l.jsx)(`time`,{className:`cf-time`,dateTime:n===void 0?void 0:new Date(n).toISOString(),children:Dt(r,n,a)})]})}const Rt={reloads:0},zt=/* @__PURE__ */ new Map,Bt=/* @__PURE__ */ new Map,Vt=/* @__PURE__ */ new Map,Ht=/* @__PURE__ */ new Map,Ut=/* @__PURE__ */ new Set;function Wt(){for(let e of Ut)e()}function Gt(e){for(let t of Ht.keys())t.startsWith(e)&&Ht.delete(t)}const Kt=(e,t,n)=>`${e}/${t}/${n}`,qt=(e,t)=>`${e}/${t}`;function Jt(e){return Ut.add(e),()=>{Ut.delete(e)}}function Yt(e){let t=Ht.get(e);if(t!==void 0)return t;let n=e.indexOf(`/`),r=n>=0?e.indexOf(`/`,n+1):-1,i=n>=0?e.slice(0,n):e,a=r>=0?e.slice(0,r):e,o=zt.get(e),s=(Bt.get(a)??0)+(Vt.get(i)??0);if(o===void 0&&s===0)return Rt;let c={loadedAt:o,reloads:s};return Ht.set(e,c),c}function Xt(e,t,n,r=Date.now()){let i=Kt(e,t,n);zt.set(i,r),Ht.delete(i),Wt()}function Zt(e,t){let n=qt(e,t);Bt.set(n,(Bt.get(n)??0)+1),Gt(`${n}/`),Wt()}function Qt(e){return e.refresh>0?e.refresh*1e3:null}function $t(e,t,n){return e===null||e<=0?null:t===void 0?e:Math.min(e,Math.max(0,t+e-n))}function en(e){let[t,n]=(0,c.useState)(()=>typeof IntersectionObserver>`u`),[r,i]=(0,c.useState)(()=>typeof IntersectionObserver>`u`),[a,o]=(0,c.useState)(()=>typeof document>`u`||document.visibilityState===`visible`);return(0,c.useEffect)(()=>{let t=e.current;if(!t||typeof IntersectionObserver>`u`)return;let r=new IntersectionObserver(e=>{let t=e.some(e=>e.isIntersecting);n(t),t&&i(!0)},{rootMargin:`200px`});return r.observe(t),()=>r.disconnect()},[e]),(0,c.useEffect)(()=>{let e=()=>o(document.visibilityState===`visible`);return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),{inView:t,seen:r,active:t&&a}}function tn(e){return(0,c.useSyncExternalStore)(Jt,()=>Yt(e))}function nn({appId:e,name:t,size:n,src:r,crop:i,refresh:a=0,appName:o,mark:s,interactive:u=!1,pageOrigin:d,onLoaded:f}){let p=(0,c.useRef)(null),{width:m,height:h}=re(p),{seen:g,active:_}=en(p),v=tn(Kt(e,t,n)),y=typeof window>`u`?void 0:window.__hearthMockEmbed,b=Qt({refresh:a}),[x,S]=(0,c.useState)(0),[C,w]=(0,c.useState)(-1),[T,E]=(0,c.useState)(void 0),D=At()?`dark`:`light`,O=x+v.reloads;(0,c.useEffect)(()=>{if(!_||b===null||C!==O)return;let e=$t(b,T,Date.now());if(e===null)return;let t=window.setTimeout(()=>S(e=>e+1),e);return()=>window.clearTimeout(t)},[_,b,C,O,T]);let k=(0,c.useMemo)(()=>({width:Math.max(0,m),height:Math.max(0,h-16)}),[m,h]),ee=Qe(),A=(0,c.useMemo)(()=>$e(i,ee),[i,ee]),j=A!==null&&A.w>0&&A.h>0?A:null,te=j?j.ref_width:Math.round(k.width),M=ht(y===void 0?r:null,d??window.location.origin),N=(0,c.useMemo)(()=>j?.fit===`contain`?Je(k,j):null,[k,j]),P=(0,c.useMemo)(()=>Mt(j,D),[j,D]),F=(0,c.useMemo)(()=>N?Ft(k,N,P.edges,P.corners,j?.fill??`edge`):[],[k,N,P.edges,P.corners,j?.fill]),ne=j?N?Xe(j,{k:N.k,tx:N.tx,ty:N.ty}):Xe(j,qe(k,j)):{width:k.width,height:k.height},I=g?/* @__PURE__ */ (0,l.jsx)(rn,{appId:e,name:t,refWidth:te,src:r,sandbox:M,title:`${o} · ${t}`,style:ne,interactive:u,onLoad:()=>{let r=Date.now();w(O),E(r),Xt(e,t,n,r),f?.()}},O):null;return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`cf`,ref:p,children:[g&&F.length>0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`cf-bands`,"aria-hidden":`true`,children:F.map(e=>/* @__PURE__ */ (0,l.jsx)(`i`,{style:{left:e.left,top:e.top,width:e.width,height:e.height,background:e.background}},e.key))}),g&&(N===null?I:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`cf-clip`,style:{left:N.left,top:N.top,width:N.width,height:N.height},children:I})),!u&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`cf-cover`,"aria-hidden":`true`}),g&&C!==O&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`cf-skel`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]}),/* @__PURE__ */ (0,l.jsx)(Lt,{mark:s,appName:o,loadedAt:v.loadedAt,situation:C===O?`ok`:`loading`,active:_})]})}function rn({appId:e,name:t,refWidth:n,src:r,sandbox:i,title:a,style:o,interactive:s,onLoad:u}){let d=typeof window>`u`?void 0:window.__hearthMockEmbed,f=(0,c.useMemo)(()=>d?.(e,t,n),[d,e,t,n]);return/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:s?`cf-page is-interactive`:`cf-page`,style:o,sandbox:i,title:a,tabIndex:-1,src:f===void 0?r:void 0,srcDoc:f,onLoad:u})}const an={blocked:{title:`该页面不允许被嵌入`,desc:`目标服务设置了 X-Frame-Options 或 CSP，卡片和预览都显示不了。可以打开应用，或者让 Agent 做一个原生组件。`},unreachable:{title:`暂时无法显示`,desc:`连接超时，或者服务没有响应。`},mixed:{title:`HTTP 页面被拦截`,desc:`主屏通过 HTTPS 打开，要嵌入的页面却是 HTTP，浏览器不会加载它。给这个应用填一个 HTTPS 远程地址后，卡片会改用那个地址。`},invalid:{title:`无法显示`,desc:`嵌入地址不是有效的 http(s) 地址。`},"no-address":{title:`无法显示`,desc:`这个应用没有可以打开的地址。`}},on=[`layout.changed`,`theme.changed`,`change.recorded`,`apps.changed`,`notifications.changed`,`candidates.changed`,`snapshots.changed`,`ping`];function sn(e,t){try{return{type:e,data:JSON.parse(t)}}catch{return null}}const cn=6e4;function ln(e,t=1e3,n=3e4){return Math.min(n,t*2**Math.max(0,Math.floor(e)))}function un(){return{now:()=>Date.now(),setTimeout:(e,t)=>window.setTimeout(e,t),clearTimeout:e=>window.clearTimeout(e),doc:document,win:window}}function dn(e,t=`/api/events`,n=un()){let{now:r,doc:i,win:a}=n,o=null,s=null,c=null,l=0,u=r(),d=!1,f=!1,p=`open`,m=t=>{p!==t&&(p=t,e.onState?.(t))},h=()=>{s!==null&&n.clearTimeout(s),s=null},g=()=>{c!==null&&n.clearTimeout(c),c=null},_=e=>{s=n.setTimeout(v,e)};function v(){if(s=null,d)return;let e=r()-u;e>=6e4?S():_(cn-e)}let y=()=>{f=!0,h(),m(`down`)};function b(){let i=new a.EventSource(t);o=i,i.onopen=()=>{o===i&&(u=r(),l=0,m(`open`),f&&(f=!1,e.onReconnect?.()),h(),_(cn))},i.onerror=()=>{if(o===i&&(y(),i.readyState===2&&c===null&&!d)){let e=ln(l++);c=n.setTimeout(()=>{c=null,S()},e)}};for(let t of on)i.addEventListener(t,n=>{if(o!==i)return;u=r();let a=sn(t,n.data);a&&e.onEvent(a)})}function x(){o?.close(),o=null,h(),g()}function S(){d||(x(),y(),u=r(),b(),_(cn))}let C=()=>{i.visibilityState===`visible`&&S()},w=e=>{e.persisted&&S()},T=()=>S();return b(),_(cn),i.addEventListener(`visibilitychange`,C),a.addEventListener(`pageshow`,w),a.addEventListener(`online`,T),()=>{d=!0,x(),i.removeEventListener(`visibilitychange`,C),a.removeEventListener(`pageshow`,w),a.removeEventListener(`online`,T)}}let U={boot:`loading`,error:null,connection:`open`,siteName:`Hearth`,apps:[],layout:null,theme:null,themeNotice:null,unread:0,dnd:{enabled:!1,windows:[{start:`00:30`,end:`07:30`}]},barkDevices:[],localBaseUrl:``,remote:{mode:`local`,url:``},notifications:[],selectedKey:null,scrollLeft:0,searchQuery:``,editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,bellOpen:!1,bellSeenAtOpen:0,previewAppId:null,contextMenu:null,settingsPage:null,toast:null};const fn=/* @__PURE__ */ new Set;let pn=null,mn=!1,hn=0,gn=null;const _n=`请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。
我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：
`,vn=e=>`请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。\n我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：\n我想找一个「${e}」相关的网页或小工具。\n`;function W(){return U}function G(e){U={...U,...e};for(let e of[...fn])e()}function K(e){let[t,n]=(0,c.useState)(()=>e(U));return(0,c.useEffect)(()=>{let t=()=>n(e(U));return fn.add(t),t(),()=>{fn.delete(t)}},[]),t}function q(e,t=3e3){let n=++hn;G({toast:{id:n,text:e}}),gn!==null&&window.clearTimeout(gn),gn=window.setTimeout(()=>{U.toast?.id===n&&G({toast:null})},t)}function J(e){return e.map(e=>({...e}))}function yn(e=null){G({editing:!0,editDraft:J(U.layout?.items??[]),undoStack:[],redoStack:[],sidePanel:e,bellOpen:!1,previewAppId:null,contextMenu:null,searchQuery:``})}function bn(e){U.editing&&U.editDraft&&G({undoStack:[...U.undoStack.slice(-49),J(U.editDraft)],redoStack:[],editDraft:J(e)})}function xn(){if(!U.editing||!U.editDraft||U.undoStack.length===0)return;let e=U.undoStack[U.undoStack.length-1];G({undoStack:U.undoStack.slice(0,-1),redoStack:[...U.redoStack,J(U.editDraft)],editDraft:J(e)})}function Sn(){if(!U.editing||!U.editDraft||U.redoStack.length===0)return;let e=U.redoStack[U.redoStack.length-1];G({redoStack:U.redoStack.slice(0,-1),undoStack:[...U.undoStack,J(U.editDraft)],editDraft:J(e)})}function Cn(e){if(!U.editing||!U.editDraft)return;let t=ke(U.editDraft,e,!1);t?(bn(t),q(`已补空重排`)):q(`当前主屏已紧密排布，没有可消除的空隙`)}async function wn(){if(U.editing&&U.editDraft&&!U.savingLayout){G({savingLayout:!0});try{G({layout:await _.saveLayout(U.editDraft,{base_version:U.layout?.version,hidden:U.layout?.hidden}),editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,contextMenu:null}),q(`主屏布局已保存`)}catch(e){G({savingLayout:!1});let t=e instanceof Error?e.message:String(e);e instanceof h&&(e.code===`layout_conflict`||e.status===409)||t.includes(`conflict`)||t.includes(`409`)?(q(`布局保存冲突，正在重新加载…`,4500),Y()):q(`保存布局失败：${t}`)}}}function Tn(){G({editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,contextMenu:null})}async function Y(){try{let e=await _.boot();G({boot:`ready`,error:null,siteName:e.site?.name||`Hearth`,apps:e.apps||[],layout:e.layout,theme:e.theme,themeNotice:e.theme_notice??null,unread:Number(e.unread||0),dnd:e.dnd||U.dnd,barkDevices:e.bark_devices||[],localBaseUrl:e.local_base_url||``,remote:e.remote||{mode:`local`,url:``}})}catch(e){G({boot:U.boot===`ready`?`ready`:`error`,error:e instanceof Error?e.message:String(e)})}}async function En(){try{let e=await _.recentNotifications(50);G({notifications:e.items,unread:e.unread})}catch{}}async function Dn(){G({bellOpen:!0,contextMenu:null});try{let e=await _.recentNotifications(50);G({notifications:e.items,unread:e.unread,bellSeenAtOpen:e.seen_up_to});let t=e.items.reduce((e,t)=>Math.max(e,t.id),0);t>0&&(e.unread>0||t>e.seen_up_to)&&G({unread:(await _.markSeen(t)).unread})}catch{}}function On(){mn||(mn=!0,Y(),pn=dn({onEvent(e){let t=e.type,n=e.data||{},r=t===`change.recorded`&&n.kind===`settings`;if(t===`apps.changed`||t===`layout.changed`||t===`theme.changed`||t===`settings.changed`||r)Y();else if(t===`notifications.changed`){let e=n;typeof e.unread==`number`&&G({unread:e.unread}),e.dnd&&G({dnd:e.dnd}),e.bark_changed&&Y(),En()}},onReconnect(){Y(),U.bellOpen&&En()},onState(e){G({connection:e})}},`${p}/api/events`))}function kn(){pn&&=(pn(),null),gn!==null&&(window.clearTimeout(gn),gn=null),mn=!1}function An(e){let t=e.local_url||e.url;t?window.open(t,`_blank`,`noopener,noreferrer`):q(`这个网页暂无可打开的地址`)}const jn={blocked:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`5`,width:`16`,height:`14`,rx:`2.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9.5 9.5l5 5M14.5 9.5l-5 5`})]}),unreachable:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 12a8 8 0 0 1 14.5-4.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M18.5 4v4.5H14`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 12a8 8 0 0 1-14.5 4.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M5.5 20v-4.5H10`})]}),mixed:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`5`,y:`10.5`,width:`14`,height:`9.5`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 14.5v2.5`})]}),invalid:/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 7H8a5 5 0 0 0 0 10h2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 7h2a5 5 0 0 1 0 10h-2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]}),"no-address":/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 7H8a5 5 0 0 0 0 10h2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 7h2a5 5 0 0 1 0 10h-2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]})};function Mn({kind:e,actions:t}){let n=an[e];return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`ec-notice`,"data-kind":e,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ec-ic`,"aria-hidden":`true`,children:jn[e]}),/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`ec-tx`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{className:`ec-t`,children:n.title}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ec-d`,children:n.desc})]}),t!=null&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ec-ac`,children:t})]})}function Nn(e,t){let n={act:`open`,label:`打开应用`,primary:!1};switch(e){case`unreachable`:return t?[{act:`retry`,label:`重试`,primary:!0},n]:[n];case`mixed`:return[{...n,primary:!0},{act:`https`,label:`填 HTTPS 地址`,primary:!1}];case`blocked`:return[{...n,primary:!0}];default:return[n]}}function Pn({app:e,kind:t,onRetry:n}){let r={retry:()=>n?.(),open:()=>{let t=e.local_url||e.url;t?window.open(t,`_blank`,`noopener,noreferrer`):q(`这个应用没有可以打开的地址`)},https:()=>G({previewAppId:null,settingsPage:{kind:`app`,appId:e.id}})},i=e=>t=>{t.stopPropagation(),e()};return/* @__PURE__ */ (0,l.jsx)(l.Fragment,{children:Nn(t,n!==void 0).map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:e.primary?`btn pri`:`btn`,onClick:i(r[e.act]),children:e.label},e.act))})}const Fn=/* @__PURE__ */ new Map,In=(e,t,n)=>`${e}/${t}@${n}`;function Ln(e,t,n){let r=In(e,t,n),i=Fn.get(r);if(i&&Date.now()-i.at<6e5)return i.promise;let a={at:Date.now(),promise:Promise.resolve(`unknown`)};return a.promise=_.embedCheck(e,t).then(e=>(a.value=_t(e),a.value),()=>`unknown`),Fn.set(r,a),a.promise}function Rn(e,t,n){let r=Fn.get(In(e,t,n));return r&&Date.now()-r.at<6e5?r.value:void 0}function zn(e,t){let n=`${e}/${t}@`;for(let e of[...Fn.keys()])e.startsWith(n)&&Fn.delete(e)}function Bn(e,t,n,r,i=0){let[a,o]=(0,c.useState)(()=>({url:null})),s=a.url===n?a.verdict:n===null?void 0:Rn(e,t,n);return(0,c.useEffect)(()=>{if(n===null)return;let i=!0,a=()=>{Ln(e,t,n).then(e=>{i&&o({url:n,verdict:e})})};a();let s=r?window.setInterval(a,6e5):0;return()=>{i=!1,s!==0&&window.clearInterval(s)}},[e,t,n,r,i]),s}function Vn(){let e=K(e=>e.remote),t=K(e=>e.localBaseUrl),n=typeof window<`u`?window.location.hostname:`127.0.0.1`;if(e.mode===`remote`&&e.url)try{n=new URL(e.url).hostname}catch{}return{hostname:n,origin:t||(typeof window<`u`?window.location.origin:``)}}function Hn(e){let t=e.formal,n=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},r=e.icon?.glyph||{char:[...e.name||e.id][0]||`?`,light:{bg:n.bgLight,fg:n.fgLight},dark:{bg:n.bgDark,fg:n.fgDark}},i={type:`glyph`,...e.icon||{},glyph:r};return{id:e.id,name:e.name,description:e.description,kind:t?.kind||e.kind||`link`,source:e.source||`manual`,url:t?.url||e.external_url||void 0,local_url:t?.local_url||void 0,remote_url:t?.remote_url||void 0,alt_urls:t?.alt_urls||void 0,lan_port:t?.lan_port||void 0,icon:i,widgets:e.widgets||[],preview_url:e.preview_url||void 0,preview_orientation:e.preview_orientation||`auto`}}const Un=15e3;function Wn({app:e,decl:t,size:n,crop:r,editing:i}){let a=(0,c.useRef)(null),{active:o}=en(a),s=Vn(),u=Hn(e),[d,f]=(0,c.useState)(0),p=ft(u,t.embed?.url??``,s.hostname,kt(),t.embed?.remote_url,s.origin),m=Bn(e.id,t.name,p.kind===`url`?p.url:null,o,d),h=()=>{zn(e.id,t.name),Zt(e.id,t.name),f(e=>e+1)},g=p.kind===`mixed`?`mixed`:p.kind===`invalid`?`invalid`:m===`blocked`?`blocked`:null,_=g===null&&p.kind===`url`?p.url:``;return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec`,ref:a,"data-embed":g??`page`,children:g===null?/* @__PURE__ */ (0,l.jsx)(Gn,{app:e,decl:t,size:n,crop:r,src:_,active:o,pending:m===void 0,mark:Ot(u),noticeActions:i?void 0:/* @__PURE__ */ (0,l.jsx)(Pn,{app:e,kind:`unreachable`,onRetry:h})},`${_}:${d}`):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec-body`,children:/* @__PURE__ */ (0,l.jsx)(Mn,{kind:g,actions:i?void 0:/* @__PURE__ */ (0,l.jsx)(Pn,{app:e,kind:g})})}),/* @__PURE__ */ (0,l.jsx)(Lt,{mark:Ot(u),appName:e.name,situation:`failed`,active:o})]})})}function Gn({app:e,decl:t,size:n,crop:r,src:i,active:a,pending:o,mark:s,noticeActions:u}){let d=tn(Kt(e.id,t.name,n)),f=Qt(t),[p,m]=(0,c.useState)(null),h=p===d.reloads,g=(0,c.useRef)(null),_=(0,c.useRef)(0);return(0,c.useEffect)(()=>{if(!a||h)return;let e=g.current?.reloads===d.reloads?g.current.at:void 0,t=e===void 0?Un:f===null?null:($t(f,e,Date.now())??0)+Un;if(t===null)return;let n=d.reloads;return _.current=window.setTimeout(()=>m(n),t),()=>window.clearTimeout(_.current)},[a,h,f,d.reloads]),h?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec-body`,children:/* @__PURE__ */ (0,l.jsx)(Mn,{kind:`unreachable`,actions:u})}),/* @__PURE__ */ (0,l.jsx)(Lt,{mark:s,appName:e.name,loadedAt:d.loadedAt,situation:`failed`,active:a})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(nn,{appId:e.id,name:t.name,size:n,src:i,crop:r,refresh:t.refresh,appName:e.name,mark:s,onLoaded:()=>{let e=Date.now(),t=d.reloads;g.current={reloads:t,at:e},window.clearTimeout(_.current),f!==null&&a&&(_.current=window.setTimeout(()=>m(t),f+Un))}}),o&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`ec-wait`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]})]})}const Kn={cols:4,rows:2},qn=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),Jn=qn?`⌘`:`Ctrl+`,Yn=qn?`⇧`:`Shift+`;function Xn({size:e=22}){return/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:e,height:e,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinejoin:`round`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z`,fill:`#D9581A`})]})}const Zn=()=>/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 5v14M5 12h14`})}),Qn=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10.5 4.5 12 8.5l4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M17.5 14v6M14.5 17h6`})]}),$n=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 14a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 10a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 0 0 6.4 6.4L13 17.4`})]}),er=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`13.5`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.5 19.5 14 14M14 18.5V14h4.5`})]}),tr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9 14 4 9l5-5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 0 11H11`})]}),nr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m15 14 5-5-5-5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 9H9.5a5.5 5.5 0 0 0 0 11H13`})]});var rr=class extends c.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t`,style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:6,padding:12,textAlign:`center`},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:12,fontWeight:600},children:this.props.appName}),/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:11,color:`var(--t3)`},children:`卡片渲染异常`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,style:{height:24,fontSize:11,padding:`0 8px`},onClick:()=>this.setState({hasError:!1}),children:`重试`})]}):this.props.children}};function ir(e){let t=(e.widgets||[]).find(e=>e.as_preview);if(t)return{decl:t,size:`l`};for(let t of[`xl`,`l`,`m`,`s`]){let n=(e.widgets||[]).find(e=>Array.isArray(e.sizes)&&e.sizes.includes(t));if(n)return{decl:n,size:t}}return null}function ar(){let e=W().layout?.grid??{cols:12,band_rows:6},t=F().bandRows;return t>0?{...e,band_rows:t}:e}function or({app:e,decl:t,size:n,mode:r,themeVersion:i,localBaseUrl:a,interactive:o=!1}){let s=(0,c.useRef)(null),[u,d]=(0,c.useState)({width:0,height:0}),[f,p]=(0,c.useState)(!1),[m,h]=(0,c.useState)(0),g=t.source===`page`;(0,c.useEffect)(()=>{let e=s.current;if(!g||!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(e=>{let t=e[0]?.contentRect;t&&d(e=>e.width===t.width&&e.height===t.height?e:{width:t.width,height:t.height})});return t.observe(e),()=>t.disconnect()},[g]),(0,c.useEffect)(()=>{let e=Number(t.refresh||0);if(!Number.isFinite(e)||e<5)return;let n=window.setInterval(()=>{document.visibilityState===`visible`&&h(e=>e+1)},e*1e3);return()=>window.clearInterval(n)},[t.refresh]);let _=a?`${a}/w/${encodeURIComponent(e.id)}/${encodeURIComponent(t.name)}?size=${n}&device=desktop&mode=${r}&v=${i}${m>0?`&r=${m}`:``}${o?`&ctx=preview`:``}`:``,v=g?Ke(n,u):null;return(0,c.useEffect)(()=>{p(!1)},[_]),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`wf`,ref:s,children:[_&&/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:f?`wf-frame loaded`:`wf-frame`,style:{colorScheme:r===`light`?`light`:`dark`,...v},sandbox:o?`allow-scripts allow-popups allow-popups-to-escape-sandbox`:`allow-scripts`,referrerPolicy:`no-referrer`,loading:o?void 0:`lazy`,title:`${e.name} widget`,tabIndex:-1,src:_,onLoad:()=>p(!0)}),!o&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`wf-cover`,"aria-hidden":`true`}),!f&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`wf-skel`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]})]})}function sr({app:e}){let[t,n]=(0,c.useState)(!1);(0,c.useEffect)(()=>n(!1),[e.icon_url]);let r=e.icon;if(r?.type===`builtin`&&r.builtin&&cr[r.builtin])return/* @__PURE__ */ (0,l.jsx)(`span`,{className:`builtin-icon`,"data-builtin":r.builtin,"aria-hidden":`true`,children:/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,children:cr[r.builtin]})});if(r?.emoji&&(r.type===`emoji`||t))return/* @__PURE__ */ (0,l.jsx)(`span`,{className:`emoji`,"aria-hidden":`true`,children:r.emoji});if(e.icon_url&&!t)return/* @__PURE__ */ (0,l.jsx)(`img`,{src:e.icon_url,alt:``,loading:`lazy`,onError:()=>n(!0)});let i=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},a=r?.glyph?.char||(e.name||e.id).trim().slice(0,2).toUpperCase();return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":r?.glyph?.light.bg||i.bgLight,"--mg-fg-l":r?.glyph?.light.fg||i.fgLight,"--mg-bg-d":r?.glyph?.dark.bg||i.bgDark,"--mg-fg-d":r?.glyph?.dark.fg||i.fgDark},children:a})}const cr={system:/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`12`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M7 20h10M12 16v4`}),/* @__PURE__ */ (0,l.jsx)(`path`,{className:`acc`,d:`M7 12l2-3 2 2 2-4 2 3`})]}),containers:/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{className:`acc`,x:`7.5`,y:`3`,width:`9`,height:`8`,rx:`1.6`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`13`,width:`8.5`,height:`8`,rx:`1.6`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`12.5`,y:`13`,width:`8.5`,height:`8`,rx:`1.6`})]})};function lr({mode:e,onStartAgentSession:t}){let n=(0,c.useRef)(null),r=(0,c.useRef)(null),i=(0,c.useRef)(null),a=(0,c.useRef)(0),o=K(e=>e.boot),s=K(e=>e.error),u=K(e=>e.connection),d=K(e=>e.siteName),f=K(e=>e.apps),p=K(e=>e.layout),m=K(e=>e.theme),h=K(e=>e.unread),g=K(e=>e.bellOpen),_=K(e=>e.localBaseUrl),v=K(e=>e.remote),y=K(e=>e.selectedKey),b=K(e=>e.scrollLeft),x=K(e=>e.searchQuery),S=K(e=>e.editing),C=K(e=>e.savingLayout),T=K(e=>e.editDraft),E=K(e=>e.undoStack.length),D=K(e=>e.redoStack.length),O=K(e=>e.sidePanel),[k,M]=(0,c.useState)({width:960,height:640}),[N,P]=(0,c.useState)({left:!1,right:!1}),[F,re]=(0,c.useState)(null),[I,oe]=(0,c.useState)(null),[se,ce]=(0,c.useState)(null);(0,c.useLayoutEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{let t=e.clientWidth,n=e.clientHeight;t>0&&n>0&&M(e=>e.width===t&&e.height===n?e:{width:t,height:n})};if(t(),typeof ResizeObserver>`u`)return;let r=new ResizeObserver(t);return r.observe(e),()=>r.disconnect()},[o]),(0,c.useLayoutEffect)(()=>{let e=r.current;e&&b>0&&(e.scrollLeft=b)},[o]);let le=m?.params.gap??12,ue=m?.params.band_rows??0,de=m?.version??1,fe=(0,c.useMemo)(()=>w(p?.items,!1),[p?.items]),R=(0,c.useMemo)(()=>ee({cls:`desktop`,id:`desktop-horizontal`,vp:k,gap:le,bandRows:ue,minBandRows:fe,frame:{top:60,bottom:0}}),[k,le,ue,fe]),me=(0,c.useMemo)(()=>({cols:R.cols,band_rows:R.bandRows}),[R.cols,R.bandRows]),ge=(0,c.useMemo)(()=>new Map(f.map(e=>[e.id,e])),[f]),_e=S?se??T??[]:p?.items??[],z=S?``:x.trim().toLowerCase(),B=(0,c.useMemo)(()=>z?_e.filter(e=>{if(e.kind===`spacer`)return!1;let t=e.app_id?ge.get(e.app_id):void 0;return t?t.name.toLowerCase().includes(z)||t.id.toLowerCase().includes(z)||(t.description||``).toLowerCase().includes(z):!1}):_e,[_e,z,ge]),ve=(0,c.useMemo)(()=>L(B,me,!1),[B,me]),ye=B.length?j(ve):Kn,V=ie(R,S?{cols:Math.max(ye.cols+4,R.cols),rows:ye.rows}:ye),be=ae(R,V),xe=(0,c.useMemo)(()=>Ue(V.cols,R.cell,R.gap,R.padLeft),[V.cols,R.cell,R.gap,R.padLeft]),Se=(0,c.useMemo)(()=>A({key:`empty`,x:0,y:0,w:Kn.cols,h:Kn.rows},R),[R]);(0,c.useLayoutEffect)(()=>{ne({cell:R.cell,gap:R.gap,cols:R.cols,bandRows:R.bandRows,originLeft:R.padLeft,originTop:8,scroller:r.current})},[R.cell,R.gap,R.cols,R.bandRows,R.padLeft]),(0,c.useEffect)(()=>()=>{ne(te),window.clearTimeout(a.current)},[]);let H=()=>{let e=r.current;if(!e)return;G({scrollLeft:e.scrollLeft}),P(Be(e.scrollLeft,e.clientWidth,e.scrollWidth));let t=Ve(e.scrollLeft,e.clientWidth,e.scrollWidth,160);re(t.visible?{left:t.left,width:t.width}:null)};(0,c.useEffect)(()=>{H()},[V.width,k.width,O]);let Ce=e=>{let t=r.current;if(!t)return;let n=ze({deltaX:e.deltaX,deltaY:e.deltaY,deltaMode:e.deltaMode,shiftKey:e.shiftKey},t.clientWidth);n!==null&&n!==0&&(t.setAttribute(`data-wheeling`,``),window.clearTimeout(a.current),a.current=window.setTimeout(()=>r.current?.removeAttribute(`data-wheeling`),220),t.scrollLeft+=n,H())},we=e=>{let t=r.current;if(!t)return;let n=e.currentTarget.getBoundingClientRect();t.scrollTo({left:He(e.clientX-n.left,t.clientWidth,t.scrollWidth,n.width),behavior:`smooth`})},Te=(e,t,a,o)=>{if(!S||e.button!==0||e.target?.closest(`.del`))return;let s=J(W().editDraft??[]),c=s.findIndex(e=>e.key===t.key);if(c<0)return;let l=e.currentTarget.getBoundingClientRect(),u=e.clientX,d=e.clientY,f=u-l.left,p=d-l.top,m=R.cell+R.gap,h=!1,g=s,_=``,v=0,y=u,b=d,x=()=>{let e=n.current?.getBoundingClientRect(),r=i.current?.getBoundingClientRect();if(!e||!r)return;oe({key:t.key,label:a,width:o.width,height:o.height,left:y-f-e.left,top:b-p-e.top});let l=y-f-r.left,u=b-p-r.top,d=Math.max(0,Math.round(l/m)),h=Math.max(0,Math.round(u/m)),v=`${d},${h}`;v!==_&&(_=v,g=he(s,me,c,d,h,!1),ce(g))},C=()=>{let e=r.current;if(e&&h){let t=e.getBoundingClientRect();y>t.right-60?(e.scrollLeft+=12,H(),x()):y<t.left+60&&e.scrollLeft>0&&(e.scrollLeft=Math.max(0,e.scrollLeft-12),H(),x())}v=requestAnimationFrame(C)},w=e=>{if(y=e.clientX,b=e.clientY,!h){if(Math.hypot(e.clientX-u,e.clientY-d)<5)return;h=!0,G({contextMenu:null,selectedKey:t.app_id||t.key}),v=requestAnimationFrame(C)}x()},T=()=>{window.removeEventListener(`pointermove`,w),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,T),v&&cancelAnimationFrame(v),oe(null),ce(null),h&&_&&bn(g)};window.addEventListener(`pointermove`,w),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,T)},Ee=e=>{bn(pe(W().editDraft??[],e))},De=e=>{G({sidePanel:O===e?null:e,contextMenu:null})},Oe=()=>{t(_n)};return/* @__PURE__ */ (0,l.jsxs)(`main`,{ref:n,className:`home`,"data-flow":`horizontal`,"data-layout":`desktop-horizontal`,style:{"--bleed":`8px`},children:[/* @__PURE__ */ (0,l.jsx)(`header`,{className:`home-head`,style:{paddingTop:R.padTop,paddingLeft:R.padLeft,paddingRight:R.padRight},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`top`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`brand`,children:[/* @__PURE__ */ (0,l.jsx)(Xn,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`host`,children:d}),u===`down`&&/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`conn`,role:`status`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{className:`dot warn`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`conn-t`,children:`连接中断，正在重试`})]})]}),!S&&f.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`search`,style:{maxWidth:280},children:[/* @__PURE__ */ (0,l.jsx)(Le,{}),/* @__PURE__ */ (0,l.jsx)(`input`,{type:`search`,"data-hearth-search":`true`,placeholder:`搜索网页…`,"aria-label":`搜索网页`,value:x,onChange:e=>G({searchQuery:e.target.value}),style:{flex:1,minWidth:0,border:0,background:`transparent`,color:`var(--t1)`,font:`inherit`,outline:`none`}}),x?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,"aria-label":`清空搜索`,onClick:()=>G({searchQuery:``}),style:{fontSize:12,color:`var(--t3)`},children:`×`}):/* @__PURE__ */ (0,l.jsx)(`kbd`,{children:`/`})]}),S?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`tb ed-tb`,"data-hearth-edit-toolbar":`true`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn ed-add`,"aria-pressed":O===`add`,onClick:()=>De(`add`),children:[/* @__PURE__ */ (0,l.jsx)(Zn,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ed-txt`,children:`添加应用`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn ed-compact`,title:`消除空隙，按当前顺序紧密排布`,disabled:C,onClick:()=>Cn(me),children:[/* @__PURE__ */ (0,l.jsx)(er,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ed-txt`,children:`补空`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,"aria-pressed":O===`appearance`,onClick:()=>De(`appearance`),children:`外观`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib ed-ib`,"aria-label":`撤销`,title:`撤销（${Jn}Z）`,disabled:E===0||C,onClick:xn,children:/* @__PURE__ */ (0,l.jsx)(tr,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib ed-ib`,"aria-label":`重做`,title:`重做（${Yn}${Jn}Z）`,disabled:D===0||C,onClick:Sn,children:/* @__PURE__ */ (0,l.jsx)(nr,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,disabled:C,onClick:Tn,children:`取消`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,"data-hearth-action":`commit-edit`,disabled:C,onClick:()=>void wn(),children:C?`保存中…`:`完成`})]}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`tb`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`tb-expand-btn connect-formal-btn`,"data-hearth-action":`connect-formal`,"aria-label":v.mode===`remote`?`正式版连接设置`:`连接到正式版`,title:v.mode===`remote`?`正式版连接设置`:`连接到正式版`,onClick:()=>G({settingsPage:{kind:`connection`},bellOpen:!1,contextMenu:null}),children:[/* @__PURE__ */ (0,l.jsx)($n,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`tb-expand-lbl`,children:v.mode===`remote`?`已连接正式版`:`连接到正式版`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`tb-expand-btn agent-create-btn`,"data-hearth-action":`create-widget`,"aria-label":`让 Agent 建网页 / 组件`,title:`让 Agent 建网页 / 组件`,onClick:Oe,children:[/* @__PURE__ */ (0,l.jsx)(Qn,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`tb-expand-lbl`,children:`让 Agent 建网页 / 组件`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`ib`,"data-bell-toggle":!0,"aria-label":`通知中心`,title:`通知中心`,"aria-expanded":g,onClick:()=>g?G({bellOpen:!1}):void Dn(),children:[/* @__PURE__ */ (0,l.jsx)(Pe,{}),h>0&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`n`,children:h>99?`99+`:h})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib`,"data-settings":!0,"aria-label":`设置`,title:`设置`,onClick:()=>G({settingsPage:{kind:`appearance`},bellOpen:!1,contextMenu:null}),children:/* @__PURE__ */ (0,l.jsx)(Fe,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib`,"data-hearth-action":`enter-edit`,"aria-label":`编辑主屏`,title:`编辑主屏`,disabled:o!==`ready`,onClick:()=>yn(null),children:/* @__PURE__ */ (0,l.jsx)(Ie,{})})]})]})}),o===`error`?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`boot-error`,role:`alert`,children:[/* @__PURE__ */ (0,l.jsx)(`h1`,{children:`无法加载 Hearth 主屏`}),/* @__PURE__ */ (0,l.jsx)(`p`,{children:s||`后端服务未就绪`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:()=>void Y(),children:`重试`})]}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`scroll-wrap`,style:R.boardLead?{marginTop:R.boardLead-8}:void 0,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{ref:r,className:`scroller`,style:{scrollPaddingLeft:R.padLeft},"data-fade-left":N.left?``:void 0,"data-fade-right":N.right?``:void 0,onScroll:H,onWheel:Ce,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`canvas`,style:{width:be.width,height:be.height},children:[xe.map((e,t)=>/* @__PURE__ */ (0,l.jsx)(`span`,{className:`snap`,style:{left:e}},t)),/* @__PURE__ */ (0,l.jsx)(`div`,{ref:i,className:`board`,"data-hearth-board":`true`,style:{width:V.width,height:V.height,marginLeft:R.padLeft,marginTop:8,"--cell":`${R.cell}px`,"--g":`${R.gap}px`},children:B.length===0&&o===`ready`&&!S?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot empty`,style:{transform:`translate(${Se.left}px, ${Se.top}px)`,width:Se.width,height:Se.height},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`t w`,children:z?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`没有找到匹配的网页`}),/* @__PURE__ */ (0,l.jsxs)(`p`,{children:[`关键词「`,x,`」未命中任何卡片。`]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`acts`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,"data-hearth-action":`create-for-search`,title:`让 Agent 开发一个“${x.trim()}”`,onClick:()=>{let e=x.trim();G({searchQuery:``}),t(vn(e))},children:`让 Agent 开发一个“${x.trim().length>18?`${x.trim().slice(0,18)}…`:x.trim()}”`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({searchQuery:``}),children:`清空搜索`})]})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`欢迎来到 DSH Hearth`}),/* @__PURE__ */ (0,l.jsx)(`p`,{children:`把 DSH Agent 写的本机小工具、手动登记的网页与 Bark 通知收进同一块可自由拖拽的横向主屏。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`acts`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:Oe,children:`让 Agent 创建网页`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>yn(`add`),children:`手动添加网页`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({settingsPage:{kind:`notify`}}),children:`配置 Bark 通知`})]})]})})}):ve.map((t,r)=>{let i=B[r];if(!i)return null;let a=A(t,R),o=I?.key===i.key;if(i.kind===`spacer`)return S?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot spacer${o?` drag`:``}`,"data-key":i.key,"data-hearth-spacer":i.key,onPointerDown:e=>Te(e,i,`留白块`,a),style:{position:`absolute`,transform:`translate(${a.left}px, ${a.top}px)`,width:a.width,height:a.height},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t spacer-box`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`del`,"aria-label":`移除留白块`,title:`移除留白块`,onClick:e=>{e.stopPropagation(),Ee(i.key)},children:`−`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`sp-add`,"aria-label":`添加应用`,title:`添加应用`,onClick:e=>{e.stopPropagation(),De(`add`)},children:/* @__PURE__ */ (0,l.jsx)(`span`,{"aria-hidden":`true`,children:`＋`})})]})},i.key):null;let s=i.app_id?ge.get(i.app_id):void 0;if(!s)return null;let c=wt(Hn(s),i.size,!1),u=c?c.decl:null,d=y===s.id,f=Math.round(Math.min(a.width,a.height)*.4);return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot${o?` drag`:``}`,"data-key":i.key,"data-hearth-tile":s.id,"data-grid-x":t.x,"data-grid-y":t.y,onPointerDown:S?e=>Te(e,i,s.name,a):void 0,style:{position:`absolute`,transform:`translate(${a.left}px, ${a.top}px)`,width:a.width,height:a.height},children:/* @__PURE__ */ (0,l.jsx)(rr,{appName:s.name,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t${c?` wgt`:i.size===`icon`?` icon`:` fb`}${d?` sel`:``}`,role:`button`,tabIndex:0,"aria-label":`${s.name}${S?`（拖动调整位置）`:`（点击在浏览器打开）`}`,onMouseEnter:()=>{I||G({selectedKey:s.id})},onFocus:()=>G({selectedKey:s.id}),onKeyDown:e=>{e.key===`Enter`&&!S&&(e.preventDefault(),An(s))},onClick:()=>{S?G({selectedKey:s.id}):An(s)},onContextMenu:e=>{e.preventDefault();let t=n.current,r=t?.getBoundingClientRect(),a=r?e.clientX-r.left:e.clientX,o=r?e.clientY-r.top:e.clientY;G({selectedKey:s.id,bellOpen:!1,contextMenu:{itemKey:i.key,appId:s.id,x:a,y:o,maxW:t?.clientWidth||960,maxH:t?.clientHeight||640}})},style:{cursor:S?`grab`:`pointer`,overflow:S?`visible`:`hidden`},children:[S&&/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`del`,"aria-label":`将 ${s.name} 移出主屏`,title:`移出主屏（可在「添加应用」里放回）`,onClick:e=>{e.stopPropagation(),Ee(i.key)},children:`−`}),c?.kind===`embed`?/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:`100%`,height:`100%`,borderRadius:`var(--r)`,overflow:`hidden`,position:`relative`},children:/* @__PURE__ */ (0,l.jsx)(Wn,{app:s,decl:c.decl,size:c.size,crop:c.crop,editing:S})}):c?.kind===`page`?/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:`100%`,height:`100%`,borderRadius:`var(--r)`,overflow:`hidden`,position:`relative`},children:/* @__PURE__ */ (0,l.jsx)(or,{app:s,decl:u,size:c.size,mode:e,themeVersion:de,localBaseUrl:_})}):i.size===`icon`?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`logo`,children:/* @__PURE__ */ (0,l.jsx)(sr,{app:s})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`lbl`,children:s.name})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`logo`,style:{width:f,height:f,"--fb-logo":`${f}px`},children:/* @__PURE__ */ (0,l.jsx)(sr,{app:s})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`lbl`,children:s.name})]})]})})},i.key)})})]})}),F&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pos`,onClick:we,title:`点击跳转到对应位置`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`thumb`,style:{left:F.left,width:F.width}})})]}),I&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`drag-ghost up`,style:{position:`absolute`,width:I.width,height:I.height,transform:`translate(${I.left}px, ${I.top}px) scale(1.03)`},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`t`,style:{display:`grid`,placeItems:`center`,background:`var(--card)`,border:`2px solid var(--accent)`,fontSize:14,fontWeight:600,color:`var(--t1)`},children:I.label})})]})}const X=(e,t)=>/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,...t,children:e}),ur=()=>X(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 6l12 12M18 6 6 18`})),dr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 1 1 10 0v3.2c0 .5.2 1 .6 1.4L19 17h-4z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20a2 2 0 0 0 4 0`})]}),fr=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),pr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18`})]})),mr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 3v5h5`})]})),hr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`8`,cy:`15`,r:`4`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m11 12 8-8M17 5l2 2M14.5 7.5 17 10`})]})),gr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`4`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`14`,y:`4`,width:`6`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`14`,width:`6`,height:`6`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`13`,y:`14`,width:`7`,height:`6`,rx:`1.5`})]})),_r=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`7`,y:`2.5`,width:`10`,height:`19`,rx:`2.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M11 18.5h2`})]})),vr=()=>X(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z`})),yr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 0 1 .6-2.4M10.3 6.3A5 5 0 0 1 17 11v3.2c0 .5.2 1 .6 1.4L19 17`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20a2 2 0 0 0 4 0`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]})),br=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`9`,y:`9`,width:`11`,height:`11`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M5 15V6a2 2 0 0 1 2-2h9`})]})),xr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 4h6v6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 4 11 13`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4`})]})),Sr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 7h16`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 11v6M14 11v6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9 7V4h6v3`})]})),Cr=()=>X(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 5v6h-6`})]})),wr=()=>X(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m4 12 16-7-5 15-3.5-5.5zM11.5 14.5 20 5`})),Tr=[{value:`system`,label:`跟随系统`},{value:`light`,label:`亮色`},{value:`dark`,label:`暗色`},{value:`night`,label:`夜间`}],Er=[{value:`tonal`,label:`色阶`},{value:`raised`,label:`浮起`},{value:`outline`,label:`描边`}],Dr=[{value:`color`,label:`原色`},{value:`mono`,label:`单色`}],Or=[{value:0,label:`自适应`},{value:4,label:`4 行`},{value:5,label:`5 行`},{value:6,label:`6 行`},{value:7,label:`7 行`},{value:8,label:`8 行`}];function kr(e,t,n){let r=e.trim();if(!/^\d+$/.test(r))return null;let i=Number(r);return i>=t&&i<=n?i:null}function Z({title:e,right:t,meta:n}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sec-hd`,children:[/* @__PURE__ */ (0,l.jsx)(`h3`,{children:e}),t===void 0?n===void 0?null:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-m`,children:n}):/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-rt`,children:t})]})}function Ar({children:e}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-vv`,children:e})}function Q({icon:e,title:t,pill:n,desc:r,right:i,plain:a,end:o}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:o?`st-lead end`:i===void 0?`st-lead noact`:`st-lead`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:a?`st-ic28 plain`:`st-ic28`,children:e}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tt`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:t}),n]}),r!==void 0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:r})]}),i]})}function jr({title:e,pill:t,desc:n,right:r}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-dev`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tt`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:e}),t]}),n!==void 0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:n})]}),r]})}function Mr({on:e,label:t,disabled:n,onToggle:r}){return/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-tgl`,role:`switch`,"aria-checked":e,"aria-label":t,disabled:n,onClick:r})}function Nr({children:e}){return/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-fn`,children:e})}const Pr={min:8,max:32,presets:[12,20,28]},Fr={min:8,max:24,presets:[12,16,20]},Ir=[{id:`icon`,label:`图标`},{id:`s`,label:`S`},{id:`m`,label:`M`},{id:`l`,label:`L`},{id:`xl`,label:`XL`}];function Lr(){let e=K(e=>e.theme),[t,n]=(0,c.useState)(null);if(!e)return/* @__PURE__ */ (0,l.jsx)(`p`,{className:`pn-note`,children:`正在加载…`});let r=e.params,i=e.palettes.filter(e=>e.kind===`scheme`),a=e.palettes.filter(e=>e.kind===`neutral`),o=async e=>{try{await _.updateTheme(e),await Y(),n(null)}catch(e){let t=e instanceof Error?e.message:String(e);n(t),q(`保存主题失败：${t}`)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-form`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`模式`}),/* @__PURE__ */ (0,l.jsx)($,{label:`模式`,value:r.mode,options:Tr.map(e=>({value:e.value,label:e.value===`system`?`跟随 DSH`:e.label})),onPick:e=>void o({mode:e})}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-note`,children:`夜间是纯黑画布，手动选择，不随系统切换。`})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`配色`}),/* @__PURE__ */ (0,l.jsx)(Rr,{label:`配色`,value:r.scheme,options:i.map(e=>({value:e.id,label:e.name,palette:e})),onPick:e=>void o({scheme:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`中性色`}),/* @__PURE__ */ (0,l.jsx)(Rr,{label:`中性色`,value:r.neutral,options:[{value:`auto`,label:`随方案`},...a.map(e=>({value:e.id,label:e.name,palette:e}))],onPick:e=>void o({neutral:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`卡片`}),/* @__PURE__ */ (0,l.jsx)($,{label:`卡片`,value:r.card,options:Er,onPick:e=>void o({card:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`圆角`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-row`,children:[/* @__PURE__ */ (0,l.jsx)($,{label:`圆角`,value:String(r.radius),options:Pr.presets.map(e=>({value:String(e),label:String(e)})),onPick:e=>void o({radius:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(zr,{label:`圆角（像素）`,value:r.radius,min:Pr.min,max:Pr.max,onCommit:e=>void o({radius:e})})]})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`间距`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-row`,children:[/* @__PURE__ */ (0,l.jsx)($,{label:`间距`,value:String(r.gap),options:Fr.presets.map(e=>({value:String(e),label:String(e)})),onPick:e=>void o({gap:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(zr,{label:`间距（像素）`,value:r.gap,min:Fr.min,max:Fr.max,onCommit:e=>void o({gap:e})})]})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`图标`}),/* @__PURE__ */ (0,l.jsx)($,{label:`图标风格`,value:r.icons,options:Dr,onPick:e=>void o({icons:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`横向行数`}),/* @__PURE__ */ (0,l.jsx)($,{label:`横向行数`,value:String(r.band_rows??0),options:Or.map(e=>({value:String(e.value),label:e.label})),onPick:e=>void o({band_rows:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-note`,children:`自适应按面板高度取 6 行或 4 行；已保存的卡片落在第 7–8 行时取 8 行。`})]}),t&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-error`,role:`alert`,children:/* @__PURE__ */ (0,l.jsx)(`b`,{children:t})})]})}function $({label:e,value:t,options:n,onPick:r}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":e,children:n.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e.value===t,onClick:()=>r(e.value),children:e.label},e.value))})}function Rr({label:e,value:t,options:n,onPick:r}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-sw`,role:`radiogroup`,"aria-label":e,children:n.map(e=>/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":e.value===t,onClick:()=>r(e.value),children:[/* @__PURE__ */ (0,l.jsx)(`i`,{"aria-hidden":`true`,children:e.palette?.swatch?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`b`,{style:{background:e.palette.swatch.light}}),/* @__PURE__ */ (0,l.jsx)(`b`,{style:{background:e.palette.swatch.dark}})]}):/* @__PURE__ */ (0,l.jsx)(`b`,{className:`pn-auto`})}),e.label]},e.value))})}function zr({label:e,value:t,min:n,max:r,onCommit:i}){let[a,o]=(0,c.useState)(null),s=(0,c.useRef)(0);(0,c.useEffect)(()=>()=>window.clearTimeout(s.current),[]);let u=e=>{window.clearTimeout(s.current);let a=kr(e,n,r);a!==null&&a!==t&&i(a)},d=a!==null&&a.trim()!==``&&kr(a,n,r)===null;return/* @__PURE__ */ (0,l.jsxs)(`label`,{className:`pn-num`,children:[/* @__PURE__ */ (0,l.jsx)(`input`,{type:`number`,inputMode:`numeric`,"aria-label":e,"aria-invalid":d||void 0,min:n,max:r,step:1,value:a??String(t),onChange:e=>{let t=e.target.value;o(t),window.clearTimeout(s.current),s.current=window.setTimeout(()=>u(t),300)},onKeyDown:e=>{e.key===`Enter`&&a!==null&&u(a)},onBlur:()=>{a!==null&&u(a),o(null)}}),/* @__PURE__ */ (0,l.jsxs)(`span`,{className:d?`pn-range bad`:`pn-range`,children:[n,`–`,r]})]})}function Br({app:e}){let t=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},n=(e.name||e.id).trim().slice(0,2).toUpperCase();return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":t.bgLight,"--mg-fg-l":t.fgLight,"--mg-bg-d":t.bgDark,"--mg-fg-d":t.fgDark},children:n})}function Vr({onStartAgentSession:e}){let t=K(e=>e.settingsPage),n=K(e=>e.apps),r=K(e=>e.siteName),i=K(e=>e.barkDevices),a=K(e=>e.dnd),o=K(e=>e.localBaseUrl),s=K(e=>e.remote);if(!t)return null;let c=()=>G({settingsPage:null}),u=t.kind===`app`&&n.find(e=>e.id===t.appId)||null,d=t.kind===`appearance`?`通用`:t.kind===`notify`?`通知`:t.kind===`connection`?`连接正式版 Hearth`:u?u.name:`网页不存在`;return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-scrim`,role:`presentation`,onClick:c,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st`,role:`dialog`,"aria-modal":`true`,"aria-label":`DSH Hearth 设置`,onClick:e=>e.stopPropagation(),children:[/* @__PURE__ */ (0,l.jsxs)(`nav`,{className:`st-side`,"aria-label":`设置分组`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-side-head`,children:/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`设置`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-grp`,children:`Hearth`}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`appearance`?`page`:void 0,onClick:()=>G({settingsPage:{kind:`appearance`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(fr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`通用与外观`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`notify`?`page`:void 0,onClick:()=>G({settingsPage:{kind:`notify`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(dr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`通知与 Bark`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`connection`?`page`:void 0,onClick:()=>G({settingsPage:{kind:`connection`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(pr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`连接正式版`})]}),n.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-grp`,children:[`已托管网页 (`,n.length,`)`]}),n.map(e=>/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`app`&&t.appId===e.id?`page`:void 0,onClick:()=>G({settingsPage:{kind:`app`,appId:e.id}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:e.kind===`link`?/* @__PURE__ */ (0,l.jsx)(pr,{}):/* @__PURE__ */ (0,l.jsx)(mr,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:e.name})]},e.id))]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`st-main`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-head`,children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:d}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-hbtn`,"aria-label":`关闭设置`,title:`关闭`,onClick:c,children:/* @__PURE__ */ (0,l.jsx)(ur,{})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-body`,children:[t.kind===`appearance`&&/* @__PURE__ */ (0,l.jsx)(Hr,{siteName:r}),t.kind===`notify`&&/* @__PURE__ */ (0,l.jsx)(Ur,{barkDevices:i,dnd:a,apps:n}),t.kind===`connection`&&/* @__PURE__ */ (0,l.jsx)(Gr,{remote:s,onStartAgentSession:e}),t.kind===`app`&&u&&/* @__PURE__ */ (0,l.jsx)(Wr,{app:u,localBaseUrl:o,onStartAgentSession:e,onDeleted:()=>G({settingsPage:{kind:`appearance`}})}),t.kind===`app`&&!u&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-rowb`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tx`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tt`,children:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:`该网页已被删除`})})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>G({settingsPage:{kind:`appearance`}}),children:`返回通用设置`})]})})]})]})]})})}function Hr({siteName:e}){let[t,n]=(0,c.useState)(e);(0,c.useEffect)(()=>n(e),[e]);let r=K(e=>e.remote.mode===`remote`),i=async()=>{let n=t.trim();if(n&&n!==e)try{await _.updateSite({name:n}),await Y(),q(`已保存`)}catch(e){q(`保存失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`主屏`,meta:`失焦或回车保存`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card st-form`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-site-name`,children:`主屏名称`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-site-name`,className:`st-inp`,value:t,maxLength:r?40:48,onChange:e=>n(e.target.value),onBlur:()=>void i(),onKeyDown:e=>{e.key===`Enter`&&i()}})})]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`外观`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{G({settingsPage:null}),yn(`appearance`)},children:`在主屏旁实时调整`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,style:{padding:`14px 16px`},children:/* @__PURE__ */ (0,l.jsx)(Lr,{})})]})]})}function Ur({barkDevices:e,dnd:t,apps:n}){let[r,i]=(0,c.useState)(e.length===0),[a,o]=(0,c.useState)(``),[s,u]=(0,c.useState)(``),[d,f]=(0,c.useState)(`https://api.day.app`),[p,m]=(0,c.useState)(!1),[h,g]=(0,c.useState)(`00:30`),[v,y]=(0,c.useState)(`07:30`),b=async e=>{if(e.preventDefault(),!a.trim()||!s.trim())q(`请填写设备名称和 Bark Device Key`);else{m(!0);try{await _.addBarkDevice({name:a.trim(),key:s.trim(),server:d.trim()||`https://api.day.app`}),o(``),u(``),i(!1),await Y(),q(`已添加 Bark 设备（密钥只写不读）`)}catch(e){q(`添加失败：${e instanceof Error?e.message:String(e)}`)}finally{m(!1)}}},x=async e=>{m(!0);try{let t=e?await _.testBarkOne(e):await _.testBarkAll();if(t.length===0)q(`请先添加至少一台 Bark 设备`);else{let n=t.filter(e=>!e.ok);n.length===0?q(e?`已发送到 ${e}`:`Bark 测试推送成功（${t.length} 台设备）`):q(`发送失败：${n.map(e=>`${e.device}: ${e.error}`).join(`；`)}`,5e3)}}catch(e){q(`测试失败：${e instanceof Error?e.message:String(e)}`)}finally{m(!1)}},S=async e=>{try{await _.removeBarkDevice(e),await Y(),q(`已移除 ${e}`)}catch(e){q(`移除失败：${e instanceof Error?e.message:String(e)}`)}},C=async e=>{try{await _.setDnd(e),await Y()}catch(e){q(`保存免打扰失败：${e instanceof Error?e.message:String(e)}`)}},w=()=>{!/^\d{2}:\d{2}$/.test(h)||!/^\d{2}:\d{2}$/.test(v)?q(`请使用 HH:MM 格式`):C({enabled:t.enabled,windows:[...t.windows,{start:h,end:v}]})},T=e=>{C({enabled:t.enabled,windows:t.windows.filter((t,n)=>n!==e)})},E=async(e,t)=>{let n=t===null?null:t===-1?41024448e5:Date.now()+t*3600*1e3;try{await _.muteApp(e,n),await Y()}catch(e){q(`静音操作失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`推送通道`,right:e.length>0?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:p,onClick:()=>void x(),children:`测试全部`}):void 0}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(_r,{}),title:`Bark`,pill:e.length>0?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[e.length,` 台设备`]}):/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:`未配置`}),desc:`通过官方 api.day.app 或自建 Bark 服务器推送到手机`,right:/* @__PURE__ */ (0,l.jsx)(Ar,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,"aria-expanded":r,onClick:()=>i(e=>!e),children:r?`收起`:`添加设备`})})}),e.map(e=>/* @__PURE__ */ (0,l.jsx)(jr,{title:e.name,desc:`${e.server} · Key ${e.key_hint}`,right:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:p,onClick:()=>void x(e.name),children:`测试`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,onClick:()=>void S(e.name),children:`移除`})]})},e.name)),r&&/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void b(e),className:`st-pform`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-name`,children:`设备名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-name`,className:`st-inp`,placeholder:`例如：我的 iPhone`,value:a,onChange:e=>o(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-key`,children:`Device Key（只写不读）`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-key`,className:`st-inp`,type:`password`,placeholder:`粘贴 Bark Key`,value:s,onChange:e=>u(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld st-wide`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-srv`,children:`服务器地址`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-srv`,className:`st-inp`,placeholder:`https://api.day.app`,value:d,onChange:e=>f(e.target.value)})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-actions`,children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,disabled:p,children:`保存设备`})})]})]}),/* @__PURE__ */ (0,l.jsx)(Nr,{children:`所有网页发出的通知（非免打扰且未静音时）都会同时推往已配置的 Bark 设备。`})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`免打扰时段`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(vr,{}),title:`夜间或专注免打扰`,desc:`时段内通知照常记入站内中心与角标，但暂停 Bark 手机推送`,end:!0,right:/* @__PURE__ */ (0,l.jsx)(Ar,{children:/* @__PURE__ */ (0,l.jsx)(Mr,{on:t.enabled,label:`启用免打扰`,onToggle:()=>void C({...t,enabled:!t.enabled})})})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub`,children:[t.windows.map((e,t)=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-win`,children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-times`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-code`,children:e.start}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`至`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-code`,children:e.end})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-ibtn`,"aria-label":`删除时段`,onClick:()=>T(t),children:/* @__PURE__ */ (0,l.jsx)(Sr,{})})]},`${e.start}-${e.end}-${t}`)),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-win`,style:{marginTop:t.windows.length?12:0},children:[/* @__PURE__ */ (0,l.jsx)(`input`,{type:`time`,className:`st-inp tin`,"aria-label":`开始时间`,value:h,onChange:e=>g(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-times`,children:`至`}),/* @__PURE__ */ (0,l.jsx)(`input`,{type:`time`,className:`st-inp tin`,"aria-label":`结束时间`,value:v,onChange:e=>y(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:w,children:`添加时段`})]})]})]}),/* @__PURE__ */ (0,l.jsx)(Nr,{children:`支持跨午夜时段（如 23:00 至 07:30），最多 12 个时段。`})]}),n.length>0&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`按网页静音`,meta:`${n.length} 个网页`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:n.map(e=>{let t=!!(e.muted_until&&e.muted_until>Date.now());return/* @__PURE__ */ (0,l.jsx)(Q,{icon:t?/* @__PURE__ */ (0,l.jsx)(yr,{}):/* @__PURE__ */ (0,l.jsx)(Br,{app:e}),plain:!t,title:e.name,pill:t?/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill warn`,children:`已静音`}):void 0,desc:t?`该网页的通知不触发 Bark 推送`:`正常推送`,right:/* @__PURE__ */ (0,l.jsx)(Ar,{children:t?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void E(e.id,null),children:`取消静音`}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,1),children:`1 小时`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,8),children:`8 小时`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,-1),children:`永久`})]})})},e.id)})})]})]})}function Wr({app:e,localBaseUrl:t,onStartAgentSession:n,onDeleted:r}){let i=K(e=>e.remote),[a,o]=(0,c.useState)(null);(0,c.useEffect)(()=>{if(o(null),i.mode!==`remote`||e.origin!==`formal`)return;let t=!0;return _.getApp(e.id).then(e=>{t&&o(e)}).catch(()=>{}),()=>{t=!1}},[e.id,i.mode,e.updated_at]);let s=a||e,u=i.mode===`remote`&&s.origin===`formal`&&!s.local_only,[d,f]=(0,c.useState)(s.name),[p,m]=(0,c.useState)(s.description),[h,g]=(0,c.useState)(s.workdir),[v,y]=(0,c.useState)(s.size),[b,x]=(0,c.useState)(s.notify_note),[S,C]=(0,c.useState)(s.external_url||``),[w,T]=(0,c.useState)(s.icon_url||``),[E,D]=(0,c.useState)(s.integrations.length===0),[O,k]=(0,c.useState)(``),[ee,A]=(0,c.useState)(``),[j,te]=(0,c.useState)(`Authorization`),[M,N]=(0,c.useState)(`Bearer `),[P,F]=(0,c.useState)(``),[ne,re]=(0,c.useState)(null),[I,ie]=(0,c.useState)(null);(0,c.useEffect)(()=>{f(s.name),m(s.description),g(s.workdir),y(s.size),x(s.notify_note),C(s.external_url||``),T(s.icon_url||``),re(null),D(s.integrations.length===0)},[s.id]);let ae=async()=>{try{await _.updateApp(s.id,{name:d,description:p,workdir:h,size:v,notify_note:b,icon_url:w,...s.kind===`link`?{external_url:S}:{}}),await Y(),q(`网页档案已保存`)}catch(e){q(`保存失败：${e instanceof Error?e.message:String(e)}`)}},oe=async e=>{if(e.preventDefault(),!O.trim())q(`请填写数据源名称`);else try{await _.saveIntegration(s.id,{name:O.trim(),kind:`api`,base_url:ee.trim(),auth_header:j.trim()||`Authorization`,auth_prefix:M,secret:P.trim()||void 0}),k(``),A(``),F(``),D(!1),await Y(),q(`数据源已保存（密钥只写不读）`)}catch(e){q(`保存数据源失败：${e instanceof Error?e.message:String(e)}`)}},se=async e=>{try{await _.deleteIntegration(s.id,e),await Y(),q(`已删除数据源「${e}」`)}catch(e){q(`删除失败：${e instanceof Error?e.message:String(e)}`)}},L=async()=>{if(window.confirm(u?`将在正式版上重新生成这个应用的通知密钥（旧密钥立即作废），插件会保存新密钥供 hearth_notify 使用。确定继续？`:`重新生成后旧的通知密钥将立即失效，确定继续？`))try{let e=await _.rotateNotifyKey(s.id);re(e.notify_key),await Y(),q(u?`已生成新的正式版通知密钥，插件已保存，请及时复制`:`已生成新通知密钥，请及时复制`)}catch(e){q(`轮换失败：${e instanceof Error?e.message:String(e)}`)}},ce=async()=>{try{let e=await _.testAppNotify(s.id);if(e.suppressed_muted)q(`已记入通知中心（该网页已静音，未推 Bark）`);else if(e.suppressed_dnd)q(`已记入通知中心（免打扰时段，未推 Bark）`);else if(e.bark.length===0)q(`已记入通知中心（尚未配置 Bark 设备）`);else{let t=e.bark.filter(e=>!e.ok);q(t.length===0?`测试通知已发往 ${e.bark.length} 台 Bark 设备`:`Bark 发送失败：${t[0].error}`,4500)}}catch(e){q(`测试通知失败：${e instanceof Error?e.message:String(e)}`)}},le=async()=>{if(window.confirm(`确定删除「${s.name}」？此操作不可撤销。`))try{await _.deleteApp(s.id),await Y(),r(),q(`已删除「${s.name}」`)}catch(e){q(`删除失败：${e instanceof Error?e.message:String(e)}`)}},ue=async(e,t)=>{try{await navigator.clipboard.writeText(e),q(t)}catch{q(`复制失败，请手动选中复制`)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-page-app`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-hero`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-app-ic`,children:/* @__PURE__ */ (0,l.jsx)(Br,{app:s})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-app-id`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-nm2`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:s.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:s.kind===`link`?`网址链接`:`托管静态页`})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-meta`,children:s.local_url||s.id})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-hero-act`,children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn`,onClick:()=>An(s),children:[/* @__PURE__ */ (0,l.jsx)(xr,{}),`打开`]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`档案`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void ae(),children:`保存档案`})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card st-form`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-name`,children:`名称`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-name`,className:`st-inp`,value:d,onChange:e=>f(e.target.value)})})]}),s.kind===`link`&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-url`,children:`网址`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-url`,className:`st-inp`,value:S,onChange:e=>C(e.target.value),placeholder:`http://127.0.0.1:8080`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-desc`,children:`描述`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-desc`,className:`st-inp`,value:p,onChange:e=>m(e.target.value),placeholder:`简述该网页的用途`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-icon`,children:`图标地址`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-icon`,className:`st-inp`,value:w,onChange:e=>T(e.target.value),placeholder:`https://...（PNG/JPG，用于卡片与 Bark 通知；留空默认 Hearth 图标）`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-dir`,children:`源码目录`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-dir`,className:`st-inp`,value:h,onChange:e=>g(e.target.value),placeholder:`绝对路径，供 Agent 后续修改参考`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-lb`,children:`卡片尺寸`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`卡片尺寸`,children:Ir.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":v===e.id,onClick:()=>y(e.id),children:e.label},e.id))})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-nnote`,children:`通知说明`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-nnote`,className:`st-inp`,value:b,onChange:e=>x(e.target.value),placeholder:`例如：SSL 证书到期前 7 天提醒`})})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`数据源与只写密钥`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,"aria-expanded":E,onClick:()=>D(e=>!e),children:E?`收起`:`添加数据源`})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(hr,{}),title:`同源只读代理`,pill:s.integrations.length>0?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[s.integrations.length,` 个来源`]}):void 0,desc:`密钥写入后任何接口和 Agent 工具都无法读回明文；代理仅放行 GET / HEAD`}),s.integrations.map(e=>{let n=`${t}/api/apps/${encodeURIComponent(s.id)}/integrations/${encodeURIComponent(e.name)}/proxy/`;return/* @__PURE__ */ (0,l.jsx)(jr,{title:e.name,pill:e.key_set?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[`密钥 `,e.key_hint]}):/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:`无密钥`}),desc:`${e.base_url||`未填上游地址`} · Header ${e.auth_header} · 代理 ${n}`,right:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void ue(n,`已复制只读代理前缀`),children:[/* @__PURE__ */ (0,l.jsx)(br,{}),`复制代理`]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,onClick:()=>void se(e.name),children:`删除`})]})},e.name)}),E&&/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void oe(e),className:`st-pform`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-name`,children:`名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-name`,className:`st-inp`,placeholder:`如 github`,value:O,onChange:e=>k(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-url`,children:`上游 Base URL`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-url`,className:`st-inp`,placeholder:`https://api.github.com`,value:ee,onChange:e=>A(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-hdr`,children:`认证头名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-hdr`,className:`st-inp`,value:j,onChange:e=>te(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-pfx`,children:`认证前缀`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-pfx`,className:`st-inp`,value:M,onChange:e=>N(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld st-wide`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-sec`,children:`密钥（只写不读，留空则保留原密钥）`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-sec`,className:`st-inp`,type:`password`,placeholder:`粘贴 API Key 或 Token`,value:P,onChange:e=>F(e.target.value)})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-actions`,children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,children:`保存数据源`})})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`组件与快览`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{G({settingsPage:null}),n(`请先调用 hearth_task_open(app_id="${s.id}", task="widget")，为「${s.name}」制作或更新实时组件卡片。`)},children:`让 Agent 做组件`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:s.widgets.length===0?/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(gr,{}),title:`尚未配置组件`,desc:`点击右上角「让 Agent 做组件」即可生成模板卡或沙箱组件页`}):s.widgets.map(e=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-widget-head st-ro`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-sz-badge`,children:e.as_preview?`预览`:(e.sizes?.[0]||`M`).toUpperCase()}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sz-info`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sz-title`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-grid-size`,children:e.source===`template`?`模板卡`:`沙箱组件页`})]}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:e.as_preview?`空格快览专用交互页`:`支持尺寸：${(e.sizes||[]).join(` / `).toUpperCase()}`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,disabled:I===e.name,onClick:async()=>{if(window.confirm(`确定移除组件「${e.name}」？`)){ie(e.name);try{await _.removeWidget(s.id,e.name),await Y(),q(`已移除组件「${e.name}」`)}catch(e){q(`移除组件失败：${e instanceof Error?e.message:String(e)}`)}finally{ie(null)}}},children:`移除`})]},e.name))})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`通知接入`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(dr,{}),title:u?`正式版通知密钥`:`通知密钥`,pill:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:u?s.formal_key_held?`插件已持有`:`插件未持有`:s.notify_key_hint||`已生成`}),desc:u?`POST ${i.url}/api/notify（Authorization: Bearer <notify_key>）${s.formal_key_held?` · hearth_notify 可直接发送`:` · 点「重新生成」后 hearth_notify 才能发送`}`:`POST ${t}/api/notify（Authorization: Bearer <notify_key>）`,right:/* @__PURE__ */ (0,l.jsx)(Ar,{children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void ce(),children:[/* @__PURE__ */ (0,l.jsx)(wr,{}),`测试`]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void L(),children:[/* @__PURE__ */ (0,l.jsx)(Cr,{}),`重新生成`]})]})})}),ne&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:`新通知密钥（仅展示这一次，关闭后无法找回）：`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-key-new`,style:{display:`flex`,alignItems:`center`,gap:10},children:[/* @__PURE__ */ (0,l.jsx)(`span`,{style:{flex:1},children:ne}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void ue(ne,`已复制新通知密钥`),children:[/* @__PURE__ */ (0,l.jsx)(br,{}),`复制`]})]})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`危险操作`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-danger-zone`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tt`,children:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:`删除此网页`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:u?`在正式版上删除这个应用，两边同时消失；它的数据源密钥和历史通知一并清除，无法撤销。`:`同时清除该网页的静态托管文件、数据源密钥和历史通知，无法撤销。`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn danger`,onClick:()=>void le(),children:`删除网页`})]})})]})]})}function Gr({remote:e,onStartAgentSession:t}){let[n,r]=(0,c.useState)(e.url||``),[i,a]=(0,c.useState)(!1),[o,s]=(0,c.useState)(null),[u,d]=(0,c.useState)(null),[f,p]=(0,c.useState)(!1);(0,c.useEffect)(()=>{r(e.url||``)},[e.url]);let m=e.mode===`remote`&&!!e.url,h=e.layout_mode??null,g=async e=>{a(!0);try{await _.setLayoutMode(e),await Y(),q(e===`follow`?`主屏布局已与正式版一致`:`已改用独立布局：以正式版当前布局为起点`,4500)}catch(e){q(`切换布局模式失败：${e instanceof Error?e.message:String(e)}`,4500)}finally{a(!1)}},v=async()=>{if(!n.trim())q(`请先填写正式版 Hearth 地址`);else{a(!0),s(null);try{let e=await _.testConnection(n.trim());s(`连接测试成功：${e.host_name}${e.version?` (${e.version})`:``}`)}catch(e){let t=e instanceof Error?e.message:String(e);s(`测试失败：${t}`),q(`测试失败：${t}`,4e3)}finally{a(!1)}}},y=async e=>{if(e.preventDefault(),!n.trim())q(`请填写正式版 Hearth 地址`);else{a(!0),s(null);try{let e=await _.connectRemote(n.trim());d(e.sync||null),await Y();let t=e.sync?.pushed?.length||0,r=e.sync?.failed?.length||0;q(`已连接到正式版 Hearth（${e.host_name||e.url}）${t?`，已上传 ${t} 个本机应用`:``}${r?`，${r} 项未完成`:``}${e.layout_mode==null?`；请选择主屏布局：与正式版一致，或独立布局`:``}`,5e3)}catch(e){let t=e instanceof Error?e.message:String(e);s(`连接失败：${t}`),q(`连接失败：${t}`,4500)}finally{a(!1)}}},b=async()=>{a(!0);try{await _.disconnectRemote(),d(null),await Y(),s(null),q(`已断开正式版连接，切回本机模式`)}catch(e){q(`断开失败：${e instanceof Error?e.message:String(e)}`)}finally{a(!1)}},x=async()=>{a(!0);try{await _.importFormalLayout(),await Y(),q(`已以正式版当前的布局重新开始；之后两边的布局各自独立`)}catch(e){q(`复制布局失败：${e instanceof Error?e.message:String(e)}`,4500)}finally{a(!1)}},S=e=>navigator.clipboard.writeText(e).then(()=>q(`已复制`),()=>q(`复制失败，请手动选中复制`)),C=u||(f?null:e.sync_report||null),w=async()=>{p(!0),d(null),e.sync_report&&(await _.clearSyncReport().catch(()=>{}),await Y())};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-stack`,children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`运行模式`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(pr,{}),title:m?`已连接正式版 · ${e.host_name||e.url}${e.stale?`（离线，显示上次同步的内容，暂不能保存）`:``}`:`当前为本机模式`,desc:m?`应用、主题、主屏名称、免打扰与 Bark 都是 ${e.url}${e.version?`（v${e.version}）`:``} 上的那一份：两边的改动实时一致，只维护一套。通知走正式版的通知密钥。主屏布局默认也与正式版一致，可以在下面改为独立布局。`:`数据保存在本机 $DSH_HOME/hearth，随 DSH 启停。连接已有正式版后，本机应用会上传到正式版主屏的末尾（带上卡片尺寸、组件、预览与数据源），之后一切以正式版为准。`,right:m?/* @__PURE__ */ (0,l.jsxs)(Ar,{children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>window.open(e.url,`_blank`,`noopener,noreferrer`),children:[/* @__PURE__ */ (0,l.jsx)(xr,{}),`打开正式版`]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,disabled:i,onClick:()=>void b(),children:`断开连接`})]}):/* @__PURE__ */ (0,l.jsx)(Ar,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{G({settingsPage:null}),t(`请阅读https://gethearth.pages.dev/，为我安装hearth正式版`)},children:`让 Agent 安装正式版`})})})})]}),m&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`主屏布局`,right:h===`independent`?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:i,onClick:()=>void x(),children:`从正式版重新复制`}):void 0}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)(Q,{icon:/* @__PURE__ */ (0,l.jsx)(pr,{}),title:h===null?`同步完成，请选择：与正式版一致，还是独立布局？`:h===`follow`?`与正式版一致`:`独立布局`,desc:h===`independent`?`这块面板自己排布：以正式版当时的布局为起点复制了一份，之后两边互不影响；应用、主题、主屏名称、免打扰与 Bark 仍是正式版的那一份。`:`这块面板显示并编辑正式版的主屏：这边的排布与尺寸改动直接写回正式版，正式版那边的改动也实时出现在这里。「Agent 值守」是 DSH 专属卡片，只在这块面板上显示，排在最后。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,children:[/* @__PURE__ */ (0,l.jsx)($,{label:`主屏布局`,value:h??``,options:[{value:`follow`,label:`与正式版一致`},{value:`independent`,label:`独立布局`}],onPick:e=>void g(e)}),h===null&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,style:{marginTop:8},children:`只需要回答这一次；回答之前，面板按与正式版一致运行。`})]})]})]}),m&&C&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`首次同步结果`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,style:{display:`flex`,flexDirection:`column`,gap:8},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`已上传 `,C.pushed.length,` 个 · 正式版已有同名的 `,C.kept.length,` 个（以正式版为准）· 未完成 `,C.failed.length,` 项`]}),C.failed.map(e=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,style:{color:`var(--bad)`},children:[e.id===`*`?`全部`:e.id,`：`,e.reason]},e.id)),C.keys.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`正式版为上传的应用签发了新的通知密钥（插件原密钥已作废；新密钥仅展示这一次，插件自己留一份供 hearth_notify 使用）：`,C.keys.map(e=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-key-new`,style:{display:`flex`,alignItems:`center`,gap:10,marginTop:6},children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{style:{flex:1},children:[e.name,`：`,e.notify_key]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void S(e.notify_key),children:[/* @__PURE__ */ (0,l.jsx)(br,{}),`复制`]})]},e.id))]}),/* @__PURE__ */ (0,l.jsx)(`div`,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void w(),children:`知道了`})})]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Z,{title:`连接已有正式版 Hearth`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void y(e),className:`st-sub pad`,style:{display:`flex`,flexDirection:`column`,gap:10},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`填写另一台设备（或本机）上已运行的正式版 Hearth 地址，如局域网 `,/* @__PURE__ */ (0,l.jsx)(`code`,{children:`http://192.168.1.10:7700`}),` 或 Tailscale `,/* @__PURE__ */ (0,l.jsx)(`code`,{children:`https://nas.tailnet.ts.net`}),`。`]}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-in`,placeholder:`http://192.168.1.10:7700 或 https://host.tailnet.ts.net`,value:n,onChange:e=>r(e.target.value)}),o&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:o}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:i,onClick:()=>void v(),children:`测试连接`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn sm pri`,disabled:i,children:m?`更新并重新连接`:`连接正式版`})]})]})}),/* @__PURE__ */ (0,l.jsx)(Nr,{children:`断开后切回本机模式：上传过的应用仍留在本机，正式版那边的不变；主屏布局、主题与设置回到连接前插件自己的那一份。`})]})]})}const Kr=[{id:`icon`,label:`图标`},{id:`s`,label:`S`},{id:`m`,label:`M`},{id:`l`,label:`L`},{id:`xl`,label:`XL`}];function qr({onStartAgentSession:e}){let t=K(e=>e.editing),n=K(e=>e.sidePanel);return!t||!n?null:/* @__PURE__ */ (0,l.jsxs)(`aside`,{className:`drawer`,role:`complementary`,"aria-label":n===`add`?`添加应用`:`外观`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`dr-head`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`dr-title`,children:n===`add`?`添加应用`:`外观`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`dr-close`,"aria-label":`关闭面板`,onClick:()=>G({sidePanel:null}),children:/* @__PURE__ */ (0,l.jsx)(ur,{})})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`dr-body`,children:n===`add`?/* @__PURE__ */ (0,l.jsx)(Jr,{onStartAgentSession:e}):/* @__PURE__ */ (0,l.jsx)(Lr,{})})]})}function Jr({onStartAgentSession:e}){let t=K(e=>e.apps),n=K(e=>e.editDraft)??[],[r,i]=(0,c.useState)(`link`),[a,o]=(0,c.useState)(``),[s,u]=(0,c.useState)(``),[d,f]=(0,c.useState)(``),[p,m]=(0,c.useState)(``),[h,g]=(0,c.useState)(`icon`),[v,y]=(0,c.useState)(``),[b,x]=(0,c.useState)(!1),S=new Set(n.filter(e=>e.kind===`app`&&e.app_id).map(e=>e.app_id)),C=t.filter(e=>!S.has(e.id)),w=!t.some(e=>e.id===`dsh-watch`),T=async()=>{x(!0);try{let e=await _.restoreBuiltinWatch();await Y(),e.app&&E(e.app.id,e.app.size),q(`已恢复开箱内置应用「Agent 值守」`)}catch(e){q(`恢复失败：${e instanceof Error?e.message:String(e)}`)}finally{x(!1)}},E=(e,t)=>{let n=W().editDraft??[],r=Me(e,n);bn([...n,{key:r,kind:`app`,app_id:e,size:t}])},D=async e=>{if(e.preventDefault(),r===`link`){if(!s.trim()){q(`请填写网页地址（URL）`);return}x(!0);try{let e=await _.addLinkApp({name:a.trim(),url:s.trim(),description:d.trim(),workdir:p.trim(),size:h});await Y(),E(e.app.id,e.app.size),o(``),u(``),f(``),m(``),q(`已添加「${e.app.name}」到主屏`)}catch(e){q(`添加失败：${e instanceof Error?e.message:String(e)}`)}finally{x(!1)}}else{if(!a.trim()){q(`请填写网页名称`);return}x(!0);try{let e=await _.createApp({name:a.trim(),description:d.trim(),workdir:p.trim(),size:h,html:v.trim()||void 0});await Y(),E(e.app.id,e.app.size),o(``),f(``),m(``),y(``),q(`已创建托管网页「${e.app.name}」`)}catch(e){q(`创建失败：${e instanceof Error?e.message:String(e)}`)}finally{x(!1)}}},O=e=>{let t=W().editDraft??[];bn(me(t,le(),e,t.length)),q(`已添加 ${e===`icon`?`1×1`:`2×2`} 留白块`)};return/* @__PURE__ */ (0,l.jsxs)(`div`,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`手动添加网页`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`添加方式`,style:{marginBottom:10},children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":r===`link`,onClick:()=>i(`link`),children:`本机 / 外部网址`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":r===`static`,onClick:()=>i(`static`),children:`新建托管静态页`})]}),/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void D(e),style:{display:`flex`,flexDirection:`column`,gap:8},children:[/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:r===`link`?`网页名称（留空默认取域名）`:`网页名称（必填）`,value:a,onChange:e=>o(e.target.value),maxLength:80}),r===`link`&&/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`网址，如 http://127.0.0.1:8080 或 https://...`,value:s,onChange:e=>u(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`简短描述（可选）`,value:d,onChange:e=>f(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`源码目录 workdir（可选，供 Agent 后续修改）`,value:p,onChange:e=>m(e.target.value)}),r===`static`&&/* @__PURE__ */ (0,l.jsx)(`textarea`,{className:`st-inp`,placeholder:`初始 HTML（可选，留空生成默认页）`,value:v,onChange:e=>y(e.target.value)}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{marginTop:2},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`初始尺寸`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`初始尺寸`,children:Kr.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":h===e.id,onClick:()=>g(e.id),children:e.label},e.id))})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,disabled:b,style:{justifyContent:`center`,marginTop:4},children:b?`正在添加…`:r===`link`?`添加到主屏`:`创建并摆上主屏`})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`让 Agent 帮我开发`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 8px`},children:`直接唤起 DSH 对话，由 Agent 编写静态网页、挂接实时组件并摆上主屏。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,style:{width:`100%`,justifyContent:`center`},onClick:()=>e(_n),children:`让 Agent 建网页 / 组件`})]}),w&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`开箱内置应用`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 8px`},children:`Agent 值守：盯紧在跑的 DSH 会话，只在等你审批或回复时提醒，处理完自动清除红点。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,disabled:b,style:{width:`100%`,justifyContent:`center`},onClick:()=>void T(),children:`恢复「Agent 值守」到主屏`})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`留白占位块`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`lib-spacers`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item lib-sp`,onClick:()=>O(`icon`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-sw lib-sw-1`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:`1×1 留白`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item lib-sp`,onClick:()=>O(`s`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-sw lib-sw-2`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:`2×2 留白`})]})]})]}),C.length>0&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`add-h`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{children:`已移出主屏`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cnt`,children:C.length})]}),/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`lib-list`,children:C.map(e=>/* @__PURE__ */ (0,l.jsx)(`li`,{children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item`,onClick:()=>E(e.id,e.size),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-logo`,style:{background:`var(--card-2)`,fontSize:11,fontWeight:600},children:e.name.slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-act`,children:`+ 放回`})]})},e.id))})]}),t.length>0&&C.length<t.length&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`我的应用`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 6px`},children:`同一网页可同时放一个图标块和一张实时数据卡。`}),/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`lib-list`,children:t.filter(e=>S.has(e.id)).map(e=>/* @__PURE__ */ (0,l.jsx)(`li`,{children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item`,onClick:()=>E(e.id,`icon`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-logo`,style:{background:`var(--card-2)`,fontSize:11,fontWeight:600},children:e.name.slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-act`,children:`+ 副本`})]})},e.id))})]})]})}function Yr(e,t){if(e.origin!==`formal`){let t=ir(e);return t?{kind:`widget`,decl:t.decl,size:t.size,label:t.decl.as_preview?`快览页`:t.size.toUpperCase()}:{kind:`card`}}let n=Hn(e),r=Tt(n,!1);if(r.kind!==`embed`)return r.kind===`widget`?{kind:`widget`,decl:r.decl,size:r.size,label:r.size.toUpperCase()}:{kind:`card`};let i=Et(n,t.hostname,kt(),t.origin);if(!i)return{kind:`card`};if(i.kind===`mixed`)return{kind:`notice`,notice:`mixed`};if(i.kind===`invalid`)return{kind:`notice`,notice:`invalid`};let a=i.url;return a.startsWith(`${t.origin}/w/`)&&(a+=`${a.includes(`?`)?`&`:`?`}device=desktop&ctx=preview`),{kind:`page`,url:a,portrait:e.preview_orientation===`portrait`,label:`网页`}}function Xr({plan:e,app:t,mode:n,themeVersion:r,localBaseUrl:i,pageOrigin:a}){return e.kind===`page`?/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:`wf-frame loaded`,style:{width:`100%`,height:`100%`,border:0,display:`block`,colorScheme:n===`light`?`light`:`dark`},sandbox:gt(e.url,a),referrerPolicy:`no-referrer`,title:`${t.name} 预览`,tabIndex:-1,src:e.url}):e.kind===`notice`?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec`,style:{height:`100%`},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`ec-body`,children:/* @__PURE__ */ (0,l.jsx)(Mn,{kind:e.notice})})}):e.kind===`widget`?/* @__PURE__ */ (0,l.jsx)(or,{app:t,decl:e.decl,size:e.size,mode:n,themeVersion:r,localBaseUrl:i,interactive:!0}):null}const Zr=[{size:`icon`,label:`图标`},{size:`s`,label:`S`},{size:`m`,label:`M`},{size:`l`,label:`L`},{size:`xl`,label:`XL`}];let Qr=!1;function $r(e){let t=Math.max(0,Math.floor((Date.now()-e)/1e3));return t<60?`刚刚`:t<3600?`${Math.floor(t/60)} 分钟前`:t<86400?`${Math.floor(t/3600)} 小时前`:new Date(e).toLocaleDateString(`zh-CN`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}function ei({mode:e,onStartAgentSession:t}){let n=K(e=>e.apps),r=K(e=>e.theme),i=K(e=>e.localBaseUrl),a=K(e=>e.contextMenu),o=K(e=>e.editing),s=K(e=>e.editDraft),u=K(e=>e.layout),d=K(e=>e.previewAppId),f=K(e=>e.bellOpen),p=K(e=>e.bellSeenAtOpen),m=K(e=>e.notifications),h=K(e=>e.unread),g=K(e=>e.dnd),v=K(e=>e.barkDevices),y=K(e=>e.toast),b=K(e=>e.themeNotice);(0,c.useEffect)(()=>{b!==`band_rows`||Qr||(Qr=!0,q(`横向行数已随升级改为「自适应」：常规高度显示 6 行。要固定行数请到 设置 › 通用与外观 › 横向行数`,7e3))},[b]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{e.target?.closest(`.hearth-root .menu`)||G({contextMenu:null})};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)},[a]),(0,c.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;t?.closest(`.hearth-root .bell`)||t?.closest(`[data-bell-toggle]`)||G({bellOpen:!1})};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)},[f]);let x=a&&n.find(e=>e.id===a.appId)||null,S=(a?(o?s??[]:u?.items??[]).find(e=>e.key===a.itemKey)??null:null)?.size??x?.size??`icon`,C=d&&n.find(e=>e.id===d)||null,w=Vn(),T=C?Yr(C,w):null,E=async(e,t)=>{if(G({contextMenu:null}),o){let e=a?.itemKey;if(!e)return;bn(be(W().editDraft??[],e,t,ar(),!1))}else try{await _.updateApp(e,{size:t}),await Y()}catch(e){q(`切换尺寸失败：${e instanceof Error?e.message:String(e)}`)}},D=(e,n)=>{G({contextMenu:null,previewAppId:null}),t(`请先调用 hearth_task_open(app_id="${e}", task="widget")，了解「${n}」的档案和数据源后，为它设计并发布一张实时组件卡片（hearth_widget_set，支持合适的 s/m/l/xl 尺寸）。`)},O=async(e,t)=>{if(G({contextMenu:null}),window.confirm(`确定删除「${t}」？它的静态托管文件、数据源密钥和通知记录会一并清除。`))try{await _.deleteApp(e),await Y(),q(`已删除「${t}」`)}catch(e){q(`删除失败：${e instanceof Error?e.message:String(e)}`)}},k=async()=>{try{let e=m.reduce((e,t)=>Math.max(e,t.id),0);await _.markSeen(e),await En()}catch(e){q(`标记已读失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[a&&x&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`menu`,role:`menu`,style:{position:`absolute`,left:Math.max(12,Math.min(a.x,Math.max(12,a.maxW-260))),top:Math.max(12,Math.min(a.y,Math.max(12,a.maxH-340)))},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`hd`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`hd-logo`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":x.glyph?.bgLight||`#E8EEF9`,"--mg-fg-l":x.glyph?.fgLight||`#2F6FEB`,"--mg-bg-d":x.glyph?.bgDark||`#23324D`,"--mg-fg-d":x.glyph?.fgDark||`#82B1FF`},children:(x.name||x.id).trim().slice(0,2).toUpperCase()})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`hd-text`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:x.name}),/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[x.id,` · `,S.toUpperCase()]})]})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`sz-label`,children:`显示为`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`sizes`,role:`group`,"aria-label":`切换卡片尺寸`,children:Zr.map(({size:e,label:t})=>{let n=e===`icon`||(x.widgets||[]).some(t=>!t.as_preview&&t.sizes?.includes(e)),r=[S===e?`on`:``,n?``:`missing`].filter(Boolean).join(` `)||void 0;return/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:r,title:n?`显示为 ${t}`:`切换为 ${t}（尚未配该尺寸组件）`,onClick:()=>void E(x.id,e),children:t},e)})}),/* @__PURE__ */ (0,l.jsx)(`hr`,{}),!o&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>{G({contextMenu:null}),yn(null)},children:[`编辑主屏`,/* @__PURE__ */ (0,l.jsx)(`span`,{className:`r`,children:`拖拽排版`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>{G({contextMenu:null}),An(x)},children:`在系统浏览器打开`}),!o&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>G({contextMenu:null,previewAppId:x.id}),children:[`空格快览`,/* @__PURE__ */ (0,l.jsx)(`span`,{className:`r`,children:`Space`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>D(x.id,x.name),children:`让 Agent 做组件`}),/* @__PURE__ */ (0,l.jsx)(`hr`,{}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>G({contextMenu:null,settingsPage:{kind:`app`,appId:x.id}}),children:`网页设置（数据源 / 通知）`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi danger`,style:{width:`100%`},onClick:()=>void O(x.id,x.name),children:`删除网页`})]}),f&&/* @__PURE__ */ (0,l.jsxs)(`aside`,{className:`bell`,role:`dialog`,"aria-label":`通知中心`,"data-hearth-notif-drawer":`true`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-head`,children:[/* @__PURE__ */ (0,l.jsxs)(`b`,{children:[`通知中心 `,h>0?`(${h})`:``]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[h>0&&/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>void k(),children:`全部已读`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>G({bellOpen:!1,settingsPage:{kind:`notify`}}),children:`Bark / 免打扰`})]})]}),v.length===0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-warn`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`dot`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`尚未配置 Bark 设备，通知目前仅保留在站内中心。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({bellOpen:!1,settingsPage:{kind:`notify`}}),children:`去配置`})]}),g.enabled&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-warn`,style:{marginTop:0},children:/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[`免打扰已启用（`,g.windows.map(e=>`${e.start}–${e.end}`).join(`、`)||`未设时段`,`），时段内不推送 Bark。`]})}),m.length===0?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-empty`,children:`暂无通知记录`}):/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`bell-list`,children:m.map(e=>{let t=n.find(t=>t.id===e.app_id),r=(e.bark||[]).filter(e=>e.ok).length,i=(e.bark||[]).filter(e=>!e.ok),a=i.length,o=i.map(e=>`${e.device}: ${e.error||`失败`}`).join(`；`),s=()=>{e.unread&&_.markSeen(e.id).then(()=>En()).catch(()=>{}),e.url?window.open(e.url,`_blank`,`noopener,noreferrer`):t&&An(t)};return/* @__PURE__ */ (0,l.jsxs)(`li`,{className:`bell-row`,role:`button`,tabIndex:0,onClick:s,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),s())},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:28,height:28,borderRadius:8,background:`var(--card-2)`,display:`grid`,placeItems:`center`,fontSize:11,fontWeight:600,color:`var(--t2)`},children:(e.app_name||e.app_id).slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{minWidth:0},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-t`,children:[(e.unread||e.id>p)&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`new`,"aria-label":`新通知`}),/* @__PURE__ */ (0,l.jsx)(`span`,{style:{fontWeight:600,overflow:`hidden`,textOverflow:`ellipsis`},children:e.title})]}),e.body&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-b`,children:e.body}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-m`,children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[e.app_name,` · `,$r(e.created_at)]}),e.suppressed_dnd&&/* @__PURE__ */ (0,l.jsx)(`span`,{children:` · 免打扰静默`}),e.suppressed_muted&&/* @__PURE__ */ (0,l.jsx)(`span`,{children:` · 已静音`}),r>0&&/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[` · Bark 已推(`,r,`)`]}),a>0&&/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`bad`,title:o,children:[` · Bark 失败(`,a,`)`]})]})]})]},e.id)})})]}),C&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pvx-scrim`,"data-hearth-preview-modal":`true`,style:{position:`absolute`,inset:0,display:`grid`,placeItems:`center`},onClick:()=>{G({previewAppId:null}),document.querySelector(`[data-hearth-root]`)?.focus({preventScroll:!0})},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx pv`,role:`dialog`,"aria-modal":`true`,"aria-label":`${C.name} 快速预览`,"data-orient":T?.kind===`page`&&T.portrait?`portrait`:`landscape`,style:{position:`relative`,width:T?.kind===`page`&&T.portrait?`min(480px, calc(100% - 48px))`:`min(720px, calc(100% - 48px))`,height:T?.kind===`page`&&T.portrait?`min(660px, calc(100% - 48px))`:`min(520px, calc(100% - 48px))`},onClick:e=>e.stopPropagation(),children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pvx-page`,children:T&&T.kind!==`card`?/* @__PURE__ */ (0,l.jsx)(Xr,{plan:T,app:C,mode:e,themeVersion:r?.version??1,localBaseUrl:i,pageOrigin:w.origin}):/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{padding:28,display:`flex`,flexDirection:`column`,gap:10},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:18,fontWeight:600},children:C.name}),/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:13,color:`var(--t2)`,lineHeight:1.6},children:C.description||`该网页尚未配置组件或快览页。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{fontSize:12,color:`var(--t3)`},children:[`地址：`,C.local_url]}),C.workdir&&/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{fontSize:12,color:`var(--t3)`},children:[`源码目录：`,C.workdir]})]})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx-bar`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx-ttl`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-mini`,children:C.name.slice(0,1).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-name`,children:C.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-tag`,children:T&&`label`in T?T.label:`信息名片`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>D(C.id,C.name),children:`让 Agent 优化组件`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>G({previewAppId:null,settingsPage:{kind:`app`,appId:C.id}}),children:`设置`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:()=>An(C),children:`在浏览器打开`}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn`,onClick:()=>{G({previewAppId:null}),document.querySelector(`[data-hearth-root]`)?.focus({preventScroll:!0})},children:[`关闭 `,/* @__PURE__ */ (0,l.jsx)(`kbd`,{children:`Esc`})]})]})]})}),y&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`toast`,role:`status`,"aria-live":`polite`,style:{position:`absolute`},children:/* @__PURE__ */ (0,l.jsx)(`span`,{children:y.text})})]})}const ti=`dsh-hearth`;var ni=class extends c.Component{state={err:null};static getDerivedStateFromError(e){return{err:e instanceof Error?e.message:String(e)}}render(){return this.state.err?/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{padding:32,fontFamily:`system-ui, sans-serif`},children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{style:{fontSize:16,marginBottom:8},children:`DSH Hearth 渲染异常`}),/* @__PURE__ */ (0,l.jsx)(`p`,{style:{fontSize:13,opacity:.75,marginBottom:14},children:this.state.err}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>this.setState({err:null}),children:`重新加载主屏`})]}):this.props.children}};function ri(){return/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinejoin:`round`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z`,fill:`#D9581A`})]})}function ii({wide:e=!0}){let t=K(e=>e.unread);return t<=0?null:e?/* @__PURE__ */ (0,l.jsx)(`span`,{"data-hearth-sidebar-badge":`true`,"aria-label":`${t} 条未读通知`,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,minWidth:18,height:18,padding:`0 5px`,borderRadius:9,fontSize:11,fontWeight:600,background:`var(--dsw-alias-state-error-primary, #D03833)`,color:`#FFFFFF`,lineHeight:1},children:t>99?`99+`:t}):/* @__PURE__ */ (0,l.jsx)(`span`,{"data-hearth-sidebar-badge":`true`,"aria-label":`${t} 条未读通知`,style:{display:`block`,width:7,height:7,borderRadius:`50%`,background:`var(--dsw-alias-state-error-primary, #D03833)`}})}function ai({onStartAgentSession:e,onOpenSession:t,useTheme:n}){let r=(0,c.useRef)(null),i=K(e=>e.theme),a=K(e=>e.editing),o=K(e=>e.sidePanel),s=n?n(e=>(e?.active?.colorScheme??e?.resolved)===`dark`):!1;(0,c.useEffect)(()=>{On();let e=requestAnimationFrame(()=>{r.current?.focus({preventScroll:!0})});return()=>cancelAnimationFrame(e)},[]);let d=i?u(i.params.mode,s):s?`dark`:`light`;return(0,c.useLayoutEffect)(()=>{let e=r.current;e&&i&&(f(e,i,s,[]),e.dataset.device=`desktop`)},[i,s]),(0,c.useEffect)(()=>{let e=async e=>{let n=e.data;if(!n||typeof n!=`object`||n.type!==`hearth-watch:action`)return;let i=W(),a=String(n.action||``),o=n.payload&&typeof n.payload==`object`?n.payload:{},s=t=>{let n=r.current?.querySelector(t);return n&&e.source===n.contentWindow?n:null},c=i.previewAppId===`dsh-watch`?s(`[data-hearth-preview-modal] iframe`):null,l=c?null:s(`[data-hearth-tile="dsh-watch"] iframe`),u=c||l;if(!u||!c&&a!==`snapshot`)return;let d=typeof n.reqId==`string`?n.reqId:``,f=(t,n)=>{if(d&&e.source)try{e.source.postMessage({type:`hearth-watch:rpc-result`,reqId:d,ok:t,data:n},`*`)}catch{}},p=(()=>{try{return new URL(u.src,window.location.href).pathname}catch{return``}})();if(/^\/w\/dsh-watch\/(preview|main)$/.test(p)){if(a===`snapshot`)try{f(!0,await _.watchSnapshot())}catch(e){f(!1,{message:e instanceof Error?e.message:String(e)})}else if(a===`open-session`){let e=typeof o.sessionId==`string`?o.sessionId.trim():``;e&&t?(G({previewAppId:null}),t(e),f(!0,{opened:e})):f(!1)}else if(a===`open-notify-settings`)G({previewAppId:null,settingsPage:{kind:`notify`}}),f(!0,{opened:`notify`});else if(a===`update-rules`)try{f(!0,await _.updateWatchRules(o))}catch(e){f(!1,{message:e instanceof Error?e.message:String(e)})}else if(a===`test-notify`)try{f(!0,await _.testWatchNotify())}catch(e){f(!1,{message:e instanceof Error?e.message:String(e)})}}};return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[t]),(0,c.useEffect)(()=>{let e=e=>{let t=W();if(e.code===`Escape`){t.contextMenu?(G({contextMenu:null}),e.preventDefault()):t.previewAppId?(G({previewAppId:null}),e.preventDefault(),r.current?.focus({preventScroll:!0})):t.bellOpen?(G({bellOpen:!1}),e.preventDefault()):t.settingsPage&&(G({settingsPage:null}),e.preventDefault());return}if(t.settingsPage||t.bellOpen||t.contextMenu)return;let n=r.current;if(!n||n.offsetParent===null)return;if(t.editing){(e.metaKey||e.ctrlKey)&&e.code===`KeyZ`&&!e.altKey&&(e.preventDefault(),e.shiftKey?Sn():xn());return}let i=e.target,a=i?.tagName;if(a===`INPUT`||a===`TEXTAREA`||a===`SELECT`||i?.isContentEditable)return;let o=!!(i&&n.contains(i));if(!o||a!==`BUTTON`&&a!==`A`&&a!==`SUMMARY`){if(e.key===`/`&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!t.previewAppId){let t=n.querySelector(`[data-hearth-search]`);if(t){e.preventDefault(),t.focus();return}}if((e.code===`ArrowRight`||e.code===`ArrowLeft`)&&!t.previewAppId&&t.apps.length>0){if(!o&&i!==document.body&&!i?.closest(`aside, nav, [role="navigation"]`))return;e.preventDefault();let n=t.apps.findIndex(e=>e.id===t.selectedKey),r=n<0?0:(n+(e.code===`ArrowRight`?1:-1)+t.apps.length)%t.apps.length;G({selectedKey:t.apps[r].id})}else if(e.code===`Space`&&t.apps.length>0){let n=(t.selectedKey?t.apps.find(e=>e.id===t.selectedKey):null)||t.apps[0];if(n){e.preventDefault(),e.stopPropagation();let i=t.previewAppId===n.id;G({selectedKey:n.id,previewAppId:i?null:n.id}),i&&r.current?.focus({preventScroll:!0})}}}};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{(e.metaKey||e.ctrlKey)&&e.code===`Enter`&&(e.preventDefault(),wn())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{if(e.code!==`Escape`)return;let t=W();t.settingsPage||t.bellOpen||t.contextMenu||t.previewAppId||(e.preventDefault(),e.stopPropagation(),t.sidePanel?G({sidePanel:null}):Tn())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),/* @__PURE__ */ (0,l.jsx)(ni,{children:/* @__PURE__ */ (0,l.jsx)(`div`,{ref:r,className:`hearth-root`,"data-hearth-root":`true`,tabIndex:-1,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:a?`app editing`:`app`,"data-panel":a&&o?`side`:void 0,"data-side":`right`,children:[/* @__PURE__ */ (0,l.jsx)(lr,{mode:d,onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(qr,{onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(ei,{mode:d,onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(Vr,{onStartAgentSession:e})]})})})}const oi=[`slots`,`uiWorkspace`];function si(e){e.effect(()=>{let e=document.createElement(`style`);return e.dataset.hearthLiteStyle=`true`,e.textContent=`/* === src/design/base.css === */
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
`,document.head.appendChild(e),On(),()=>{e.remove(),kn()}},`dsh-hearth: stylesheet and realtime sync`);let t=t=>{e.uiWorkspace.startSession(void 0,{prompt:t,whenDraftExists:`append`})},n=t=>{typeof e.uiWorkspace.openSession==`function`&&e.uiWorkspace.openSession(t)};e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:ti,order:15,label:`Hearth`},ri)),e.slots.inject(`sidebar.panellist.trailing`,()=>e.slots.register({name:`sidebar.panellist.trailing`,id:ti},ii)),e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:ti,inject:()=>({onStartAgentSession:t,onOpenSession:n})},ai))}exports.apply=si,exports.inject=oi;
return module.exports;}});
