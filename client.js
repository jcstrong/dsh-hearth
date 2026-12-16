window.__ModuleLoader__.load({id:"dsh-hearth",factory:function(require){var module={exports:{}};var exports=module.exports;
Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},s=(n,r,s)=>(s=n==null?{}:e(i(n)),o(r||!n||!n.__esModule||!a.call(n,`default`)?t(s,`default`,{value:n,enumerable:!0}):s,n));let c=require("react");c=s(c,1);let l=require("react/jsx-runtime");function u(e,t){return e===`light`||e===`dark`||e===`night`?e:t?`dark`:`light`}function d(e,t){return e.tokens[t]??e.tokens.dark??{}}function f(e,t,n,r=[]){let i=u(t.params.mode,n),a=d(t,i),o=Object.keys(a);for(let t of r)t in a||e.style.removeProperty(`--`+t);for(let t of o)e.style.setProperty(`--`+t,a[t]);return e.style.colorScheme=i===`light`?`light`:`dark`,e.dataset.mode=i,e.dataset.card=t.params.card,e.dataset.icons=t.params.icons,o}const p=`/_hearth`,m=encodeURIComponent;async function h(e,t,n){let r=await fetch(`${p}${t}`,{method:e,cache:`no-store`,headers:n===void 0?void 0:{"Content-Type":`application/json`},body:n===void 0?void 0:JSON.stringify(n)}),i=await r.text(),a;if(i)try{a=JSON.parse(i)}catch{a=i}if(!r.ok){let e=typeof a==`object`&&a&&`message`in a?String(a.message):`HTTP ${r.status}`;throw Error(e)}return a}const g={boot:()=>h(`GET`,`/api/boot`),updateSite:e=>h(`PUT`,`/api/settings`,e),updateTheme:e=>h(`PUT`,`/api/theme`,e),saveLayout:(e,t)=>h(`PUT`,`/api/layout`,{items:e,...t||{}}),getConnection:()=>h(`GET`,`/api/connection`),testConnection:e=>h(`POST`,`/api/connection/test`,{url:e}),connectRemote:e=>h(`PUT`,`/api/connection`,{url:e}),disconnectRemote:()=>h(`DELETE`,`/api/connection`),createApp:e=>h(`POST`,`/api/apps`,e),addLinkApp:e=>h(`POST`,`/api/apps/link`,e),updateApp:(e,t)=>h(`PUT`,`/api/apps/${m(e)}`,t),deleteApp:e=>h(`DELETE`,`/api/apps/${m(e)}`),muteApp:(e,t)=>h(`POST`,`/api/apps/${m(e)}/mute`,{until:t}),rotateNotifyKey:e=>h(`POST`,`/api/apps/${m(e)}/notify-key`),testAppNotify:e=>h(`POST`,`/api/apps/${m(e)}/notify-test`),removeWidget:(e,t)=>h(`DELETE`,`/api/apps/${m(e)}/widgets/${m(t)}`),saveIntegration:(e,t)=>h(`POST`,`/api/apps/${m(e)}/integrations`,t),deleteIntegration:(e,t)=>h(`DELETE`,`/api/apps/${m(e)}/integrations/${m(t)}`),recentNotifications:(e=50)=>h(`GET`,`/api/notifications/recent?limit=${e}`),markSeen:e=>h(`POST`,`/api/notifications/seen`,{up_to_id:e}),setDnd:e=>h(`PUT`,`/api/notify/dnd`,e),listBarkDevices:()=>h(`GET`,`/api/notify/devices`),addBarkDevice:e=>h(`POST`,`/api/notify/devices`,e),removeBarkDevice:e=>h(`DELETE`,`/api/notify/devices/${m(e)}`),testBarkAll:()=>h(`POST`,`/api/notify/devices/test`),testBarkOne:e=>h(`POST`,`/api/notify/devices/${m(e)}/test`),watchSnapshot:()=>h(`GET`,`/api/watch/snapshot`),updateWatchRules:e=>h(`PUT`,`/api/watch/rules`,e),testWatchNotify:()=>h(`POST`,`/api/watch/test`),restoreBuiltinWatch:()=>h(`POST`,`/api/builtin/dsh-watch/restore`)};function _(e){return e===`phone`?`phone`:`desktop`}function v(e,t){switch(e){case`s`:return[2,2];case`m`:return[4,2];case`l`:return[4,4];case`xl`:return t?[4,4]:[6,4];default:return[1,1]}}const y={top:20,side:32,bottom:40},b={top:14,side:16},x=[6,4],S=[8,6,4];function C(e,t){if(!e)return 0;let n=0;for(let r of e){if(r.x===void 0||r.y===void 0||r.x<0||r.y<0)continue;let[,e]=v(r.size,t);n=Math.max(n,r.y+e)}return n}function w(e,t,n,r=0){if(e===void 0)return 6;if(e>=4&&e<=8)return e;let i=t-y.top-y.bottom,a=r>6?S:x;for(let e of a)if(e*82+(e-1)*n<=i)return e;return 4}const T=(e,t,n)=>Math.min(n,Math.max(t,e));function E(e,t,n,r){let i=(e-(t-1)*n)/t;return i>=r?Math.min(i,112):Math.max(40,i)}function D(e,t){return _(e)===`phone`?t*.75:t}const O={top:0,bottom:0};function ee({cls:e,id:t,vp:n,gap:r,bandRows:i,minBandRows:a=0,frame:o=O}){let s=_(e),c=D(e,r),l=Math.max(0,n.width),u=Math.max(0,n.height-o.top-o.bottom),d,f=0,p,m,h,g,v=0;switch(t){case`desktop-horizontal`:{d=12,f=w(i,u,c,a),m=y.top,h=y.bottom,g=y.side,p=T((u-m-h-(f-1)*c)/f,76,112);let e=u-m-h,t=f*p+(f-1)*c;v=Math.round(Math.max(0,e-t)*.4);break}case`desktop-vertical`:d=e===`tablet`?8:12,m=y.top,h=y.bottom,g=y.side,p=E(l-2*g,d,c,76);break;case`phone-horizontal`:{d=8,f=4,g=b.side,p=T(Math.min((u-b.top*2-3*c)/4,(l-2*g-7*c)/8),60,112);let e=4*p+3*c,t=Math.max(b.top,(u-e)/2);m=t,h=t;break}default:d=4,m=b.top,h=b.top,g=b.side,p=E(l-2*g,d,c,60)}let x=d*p+(d-1)*c,S=t===`desktop-horizontal`?g:Math.max(g,(l-x)/2);return{id:t,cls:e,device:s,flow:f>0?`horizontal`:`vertical`,cols:d,bandRows:f,cell:p,gap:c,bandWidth:x,padTop:m,padLeft:S,padRight:S,padBottom:h,boardLead:v}}function te(e,t){let n=t.cell+t.gap;return{left:e.x*n,top:e.y*n,width:e.w*t.cell+(e.w-1)*t.gap,height:e.h*t.cell+(e.h-1)*t.gap}}function ne(e){let t=0,n=0;for(let r of e)t=Math.max(t,r.x+r.w),n=Math.max(n,r.y+r.h);return{cols:t,rows:n}}const re={cell:0,gap:0,cols:0,bandRows:0,originLeft:0,originTop:0,scroller:null};let k=re;const ie=/* @__PURE__ */ new Set;function ae(e,t){return e.cell===t.cell&&e.gap===t.gap&&e.cols===t.cols&&e.bandRows===t.bandRows&&e.originLeft===t.originLeft&&e.originTop===t.originTop&&e.scroller===t.scroller}function oe(){return k}function se(e){if(!ae(k,e)){k=e;for(let e of[...ie])e()}}function ce(e,t){let n=e.bandRows>0,r=n?Math.max(t.cols,e.cols):e.cols,i=n?e.bandRows:Math.max(t.rows,1);return{cols:r,rows:i,width:r*e.cell+(r-1)*e.gap,height:i*e.cell+(i-1)*e.gap}}function le(e,t){return{width:e.padLeft+t.width+e.padRight,height:8+t.height+e.padBottom}}function A(e,t){return t*1048576+e}function ue(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=0;i<r;i++)if(e.has(A(t+i,n+a)))return!1;return!0}function j(e,t,n){let r=t.cols<1?1:t.cols,i=t.band_rows,a=Array(e.length),o=Array(e.length).fill(!1),s=/* @__PURE__ */ new Set,c=(e,t,n,r,i,o)=>{for(let e=0;e<o;e++)for(let t=0;t<i;t++)s.add(A(n+t,r+e));a[e]={key:t,x:n,y:r,w:i,h:o}};for(let t=0;t<e.length;t++){let a=e[t];if(a.x===void 0||a.y===void 0||a.x<0||a.y<0)continue;let[l,u]=v(a.size,n);l>r&&(l=r),i>0&&u>i&&(u=i),(i===0&&a.x+l<=r||i>0&&a.y+u<=i)&&ue(s,a.x,a.y,l,u)&&(c(t,a.key,a.x,a.y,l,u),o[t]=!0)}for(let t=0;t<e.length;t++){if(o[t])continue;let a=e[t],[l,u]=v(a.size,n);l>r&&(l=r),i>0&&u>i&&(u=i);let d=!1;if(i===0){for(let e=0;!d;e++)for(let n=0;n+l<=r;n++)if(ue(s,n,e,l,u)){c(t,a.key,n,e,l,u),d=!0;break}}else for(let e=0;!d;e++){let n=e*r;for(let e=0;!d&&e+u<=i;e++)for(let i=n;i+l<=n+r;i++)if(ue(s,i,e,l,u)){c(t,a.key,i,e,l,u),d=!0;break}for(let e=0;!d&&e+u<=i;e++)for(let i=n+r-l+1;i<n+r;i++)if(ue(s,i,e,l,u)){c(t,a.key,i,e,l,u),d=!0;break}}}return a}const M=e=>`app:`+e;function de(){let e=/* @__PURE__ */ new Uint8Array(4);return crypto.getRandomValues(e),`spacer:`+Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}const fe=(e,t)=>e.findIndex(e=>e.key===t),pe=(e,t)=>e.filter(e=>e.key!==t);function me(e,t,n){return(n<0||n>e.length)&&(n=e.length),[...e.slice(0,n),t,...e.slice(n)]}function he(e,t,n){return e.map(e=>e.key===t?{...e,size:n}:e)}function ge(e,t){return pe(e,t)}function _e(e,t,n,r){return n!==`icon`&&n!==`s`||fe(e,t)>=0?[...e]:me(e,{key:t,kind:`spacer`,size:n},r)}function ve(e,t,n,r,i,a){let o=e.map(e=>({...e}));if(n<0||n>=o.length)return o;let s=j(o,t,a).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),c=t.cols<1?1:t.cols,l=s[n],u=Math.max(0,r),d=Math.max(0,i);if(t.band_rows>0){let e=Math.max(0,t.band_rows-l.h);d>e&&(d=e)}else{let e=Math.max(0,c-l.w);u>e&&(u=e)}l.x=u,l.y=d;let f=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,p=o.map((e,t)=>t).filter(e=>e!==n);t.band_rows>0?p.sort((e,t)=>s[e].x-s[t].x||s[e].y-s[t].y||e-t):p.sort((e,t)=>s[e].y-s[t].y||s[e].x-s[t].x||e-t);let m=[n];for(let e of p){let n=s[e];for(;;){let e=!1;for(let r of m){let i=s[r];if(f(n,i)){if(t.band_rows>0){let t=i.x+i.w;t>n.x&&(n.x=t,e=!0)}else{let t=i.y+i.h;t>n.y&&(n.y=t,e=!0)}}}if(!e)break}m.push(e)}return o.map((e,t)=>({...e,x:s[t].x,y:s[t].y}))}const ye=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,N=(e,t)=>e.y<t.y+t.h&&e.y+e.h>t.y,be=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x;function P(e){return e.some(e=>e.x!==void 0&&e.y!==void 0)}function xe(e,t){let n=[...t].sort((t,n)=>e[t].x-e[n].x||e[t].y-e[n].y||t-n),r=[];for(let t of n){let n=e[t],i=0;for(let e of r)N(e,n)&&e.x+e.w>i&&(i=e.x+e.w);n.x=i,r.push(n)}}function F(e,t,n){let r=[...n].sort((t,n)=>e[t].x-e[n].x||e[t].y-e[n].y||t-n),i=[...t];for(let t of r){let n=e[t];for(;;){let t=!1;for(let r of i){let i=e[r];if(ye(n,i)){let e=i.x+i.w;e>n.x&&(n.x=e,t=!0)}}if(!t)break}i.push(t)}}function I(e,t,n){if(!P(e))return e.map(e=>({...e}));let r=j(e,t,n);return e.map((e,t)=>t).sort((e,t)=>r[e].y-r[t].y||r[e].x-r[t].x||e-t).map(t=>V(e[t]))}function Se(e,t,n,r,i){let a=fe(e,t);if(a<0)return e.map(e=>({...e}));if(!P(e))return he(e,t,n);if(r.band_rows===0)return he(I(e,r,i),t,n);let o=r.cols<1?1:r.cols,s=j(e,r,i).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),c=e.map((e,t)=>t===a?{...e,size:n}:{...e}),[l,u]=v(n,i);l>o&&(l=o),u>r.band_rows&&(u=r.band_rows);let d=s[a];d.w=l,d.h=u;let f=Math.max(0,r.band_rows-u);d.y>f&&(d.y=f);let p=c.map((e,t)=>t).filter(e=>e!==a);return F(s,[a],p),xe(s,s.map((e,t)=>t)),c.map((e,t)=>({...e,x:s[t].x,y:s[t].y}))}function Ce(e,t){let n=[...t].sort((t,n)=>e[t].y-e[n].y||e[t].x-e[n].x||t-n),r=[];for(let t of n){let n=e[t],i=0;for(let e of r)be(e,n)&&e.y+e.h>i&&(i=e.y+e.h);n.y=i,r.push(n)}}function L(e){let t=e.map((e,t)=>t),n=e.length*2+4;for(let r=0;r<n;r++){let n=e.map(e=>e.x),r=e.map(e=>e.y);xe(e,t),Ce(e,t);let i=!1;for(let t=0;t<e.length;t++)if(e[t].x!==n[t]||e[t].y!==r[t]){i=!0;break}if(!i)break}}function R(e,t){return t*1048576+e}function we(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=0;i<r;i++)if(e.has(R(t+i,n+a)))return!1;return!0}function z(e,t,n){if(e.length===0)return 0;let r=0,i=0;for(let t of e)t.x+t.w>r&&(r=t.x+t.w),t.y+t.h>i&&(i=t.y+t.h);let a=n>0,o=a?r:i,s=a?r:t,c=a?n:i;if(s<=0||c<=0)return 0;let l=new Uint8Array(s*c),u=new Int32Array(c),d=new Int32Array(s);for(let t of e){let e=Math.max(0,t.x),n=Math.max(0,t.y),r=Math.min(s,t.x+t.w),i=Math.min(c,t.y+t.h);for(let t=n;t<i;t++){r>u[t]&&(u[t]=r);for(let n=e;n<r;n++)l[t*s+n]=1,i>d[n]&&(d[n]=i)}}let f=(e,t)=>e>=0&&t>=0&&e<s&&t<c&&l[t*s+e]===0,p=0,m=0;for(let e=0;e<c;e++)for(let t=0;t<s;t++){if(l[e*s+t]!==0||!(a?t<u[e]:e<d[t]||t<u[e]))continue;p++;let n=!1;for(let r=e-1;r<=e&&!n;r++)for(let e=t-1;e<=t&&!n;e++)f(e,r)&&f(e+1,r)&&f(e,r+1)&&f(e+1,r+1)&&(n=!0);n||m++}let h=0;if(a)for(let e=0;e<c;e++)h+=r-u[e];else for(let e=0;e<s;e++)h+=i-d[e];return o*1e3+p*80+m*120+h*10}function B(e,t,n,r){let[i,a]=v(e.size,r);return i>t&&(i=t),n>0&&a>n&&(a=n),[i,a]}function Te(e,t,n,r,i){let a=e.length,o=Array(a).fill(!1),s=[],c=a=>{let o=t[e[a]];if(o.kind===`spacer`)return!1;let[s,c]=B(o,n,r,i);return s===1&&c===1},l=0;for(;l<a;){if(o[l]){l++;continue}if(!c(l)){o[l]=!0,s.push(e[l]),l++;continue}let n=[l],r=0;for(let e=l+1;e<a&&r<8&&n.length<4;e++)o[e]||(r++,c(e)&&n.push(e));if(n.length>=2){let t=n.length>=4?4:2;for(let r=0;r<t;r++){let t=n[r];o[t]=!0,s.push(e[t])}continue}let i=-1;for(let e=l+1;e<a;e++)if(!o[e]){i=e;break}i>=0&&t[e[i]].kind!==`spacer`&&!c(i)?(o[i]=!0,s.push(e[i])):(o[l]=!0,s.push(e[l]),l++)}return s}function Ee(e,t,n,r,i){let a=[];for(let o=0;o<e.length;o+=8){let s=e.slice(o,o+8);s.sort((e,a)=>{let[o,s]=B(t[e],n,r,i),[c,l]=B(t[a],n,r,i),u=c*l-o*s;return u===0?l-s:u}),a.push(...s)}return a}function De(e,t,n,r){let i=n.cols<1?1:n.cols,a=n.band_rows,o=a>0,s=e.map(e=>{let[n,o]=B(t[e],i,a,r);return{origIdx:e,w:n,h:o}}),c=/* @__PURE__ */ new Set,l=[],u=(e,t,n,r)=>{if(o){if(t+r>a)return!1}else if(e+n>i)return!1;return we(c,e,t,n,r)};for(;s.length>0;){let e=Math.min(8,s.length),t=0,n=0,r=!1;if(o){for(let i=0;!r;i++)for(let o=0;o<a;o++)if(!c.has(R(i,o))){for(let a=0;a<e;a++)if(u(i,o,s[a].w,s[a].h)){t=i,n=o,r=!0;break}if(r)break}}else for(let a=0;!r;a++)for(let o=0;o<i;o++)if(!c.has(R(o,a))){for(let i=0;i<e;i++)if(u(o,a,s[i].w,s[i].h)){t=o,n=a,r=!0;break}if(r)break}let d=o?6:i-t,f=o?a-n:4,p=0;for(;p<d&&!c.has(R(t+p,n));)p++;let m=0;for(;m<f&&!c.has(R(t,n+m));)m++;let h=-1,g=-1/0;for(let r=0;r<e;r++){let{w:e,h:i}=s[r];if(!u(t,n,e,i))continue;let a=0;(o?i===m:e===p)&&(a+=40),e===p&&i===m&&(a+=30),e>1||i>1?t%2==0&&n%2==0&&(a+=20):(t%2==1||n%2==1||p===1||m===1)&&(a+=25),(o?(m-i)%2==0:(p-e)%2==0)&&(a+=15),a+=e*i*2,a-=r*3,a>g&&(g=a,h=r)}let _=s.splice(h,1)[0];for(let e=0;e<_.h;e++)for(let r=0;r<_.w;r++)c.add(R(t+r,n+e));l.push({origIdx:_.origIdx,rect:{x:t,y:n,w:_.w,h:_.h}})}if(o){let e=l.map(e=>e.rect);L(e);let n=l.map((e,t)=>t).sort((t,n)=>e[t].y-e[n].y||e[t].x-e[n].x||l[t].origIdx-l[n].origIdx);return{items:n.map(n=>({...t[l[n].origIdx],x:e[n].x,y:e[n].y})),rects:n.map(t=>e[t])}}l.sort((e,t)=>e.rect.y-t.rect.y||e.rect.x-t.rect.x||e.origIdx-t.origIdx);let d=l.map(e=>V(t[e.origIdx]));return{items:d,rects:j(d,n,r).map(e=>({x:e.x,y:e.y,w:e.w,h:e.h}))}}function Oe(e,t,n,r=`gentle`){if(e.length===0)return null;let i=t.cols<1?1:t.cols,a=t.band_rows,o=j(e,t,n);if(r===`gentle`){if(a===0){if(!P(e))return null;let r=e.map((e,t)=>t).sort((e,t)=>o[e].y-o[t].y||o[e].x-o[t].x||e-t).map(t=>V(e[t])),i=j(r,t,n),a=new Map(o.map(e=>[e.key,e]));return i.some(e=>{let t=a.get(e.key);return!t||t.x!==e.x||t.y!==e.y})?r:null}let r=o.map(e=>({x:e.x,y:e.y,w:e.w,h:e.h}));L(r);let i=!1;for(let e=0;e<r.length;e++)if(r[e].x!==o[e].x||r[e].y!==o[e].y){i=!0;break}return i?e.map((e,t)=>t).sort((e,t)=>r[e].y-r[t].y||r[e].x-r[t].x||e-t).map(t=>({...e[t],x:r[t].x,y:r[t].y})):null}let s=new Map(o.map(e=>[e.key,e])),c=z(o.map(e=>({x:e.x,y:e.y,w:e.w,h:e.h})),i,a),l=e.map((e,t)=>t).sort((e,t)=>{let n=o[e],r=o[t];return a>0?n.x-r.x||n.y-r.y||e-t:n.y-r.y||n.x-r.x||e-t}),u=[l,Te(l,e,i,a,n),Ee(l,e,i,a,n)],d=null,f=c,p=1/0;for(let r of u){let o=De(r,e,t,n),l=z(o.rects,i,a);if(l>=c)continue;let u=0;for(let e=0;e<o.items.length;e++){let t=s.get(o.items[e].key);t&&(u+=Math.abs(o.rects[e].x-t.x)+Math.abs(o.rects[e].y-t.y))}(l<f||l===f&&u<p)&&(f=l,p=u,d=o.items)}return d}const V=e=>{let{x:t,y:n,...r}=e;return r},H={viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0},ke=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...H,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20.5a2 2 0 0 0 4 0`})]}),Ae=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...H,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z`})]}),je=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...H,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`3`,y:`14`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M17.5 14.5l.75 1.95 1.95.75-1.95.75-.75 1.95-.75-1.95-1.95-.75 1.95-.75z`})]}),Me=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{...H,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`11`,cy:`11`,r:`6.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m16 16 4.5 4.5`})]}),Ne=(e,t,n)=>Math.min(n,Math.max(t,e));function Pe(e,t){if(e.ctrlKey||e.shiftKey||e.deltaY===0||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return null;let n=e.deltaMode===1?40:e.deltaMode===2?t:1;return e.deltaY*n}function Fe(e,t,n,r=2){return n-t<=r?{left:!1,right:!1}:{left:e>r,right:e+t<n-r}}function Ie(e,t,n,r=160,i=24){let a=n-t;if(t<=0||a<=1)return{visible:!1,width:r,left:0};let o=Ne(r*t/n,i,r),s=Ne(e/a,0,1);return{visible:!0,width:o,left:(r-o)*s}}function Le(e,t,n,r=160,i=24){let a=n-t;if(a<=0)return 0;let o=Ie(0,t,n,r,i),s=r-o.width;return s<=0?0:Ne((e-o.width/2)/s,0,1)*a}function Re(e,t,n,r){let i=[];for(let a=0;a<e;a++)i.push(r+a*(t+n));return i}const ze={s:{w:212,h:212},m:{w:436,h:212},l:{w:436,h:436},xl:{w:660,h:436}};function Be(e,t){if(!Number.isFinite(t.width)||!Number.isFinite(t.height)||t.width<=0||t.height<=0)return null;let n=ze[e];return Math.min(1,t.width/n.w,t.height/n.h)}function Ve(e,t){let n=Be(e,t);return n===null||n>=1?null:{width:`${t.width/n}px`,height:`${t.height/n}px`,right:`auto`,bottom:`auto`,transform:`scale(${n})`,transformOrigin:`0 0`}}const He=[`layout.changed`,`theme.changed`,`change.recorded`,`apps.changed`,`notifications.changed`,`candidates.changed`,`snapshots.changed`,`ping`];function Ue(e,t){try{return{type:e,data:JSON.parse(t)}}catch{return null}}const We=6e4;function Ge(e,t=1e3,n=3e4){return Math.min(n,t*2**Math.max(0,Math.floor(e)))}function Ke(){return{now:()=>Date.now(),setTimeout:(e,t)=>window.setTimeout(e,t),clearTimeout:e=>window.clearTimeout(e),doc:document,win:window}}function qe(e,t=`/api/events`,n=Ke()){let{now:r,doc:i,win:a}=n,o=null,s=null,c=null,l=0,u=r(),d=!1,f=!1,p=`open`,m=t=>{p!==t&&(p=t,e.onState?.(t))},h=()=>{s!==null&&n.clearTimeout(s),s=null},g=()=>{c!==null&&n.clearTimeout(c),c=null},_=e=>{s=n.setTimeout(v,e)};function v(){if(s=null,d)return;let e=r()-u;e>=6e4?S():_(We-e)}let y=()=>{f=!0,h(),m(`down`)};function b(){let i=new a.EventSource(t);o=i,i.onopen=()=>{o===i&&(u=r(),l=0,m(`open`),f&&(f=!1,e.onReconnect?.()),h(),_(We))},i.onerror=()=>{if(o===i&&(y(),i.readyState===2&&c===null&&!d)){let e=Ge(l++);c=n.setTimeout(()=>{c=null,S()},e)}};for(let t of He)i.addEventListener(t,n=>{if(o!==i)return;u=r();let a=Ue(t,n.data);a&&e.onEvent(a)})}function x(){o?.close(),o=null,h(),g()}function S(){d||(x(),y(),u=r(),b(),_(We))}let C=()=>{i.visibilityState===`visible`&&S()},w=e=>{e.persisted&&S()},T=()=>S();return b(),_(We),i.addEventListener(`visibilitychange`,C),a.addEventListener(`pageshow`,w),a.addEventListener(`online`,T),()=>{d=!0,x(),i.removeEventListener(`visibilitychange`,C),a.removeEventListener(`pageshow`,w),a.removeEventListener(`online`,T)}}let U={boot:`loading`,error:null,connection:`open`,siteName:`Hearth`,apps:[],layout:null,theme:null,themeNotice:null,unread:0,dnd:{enabled:!1,windows:[{start:`00:30`,end:`07:30`}]},barkDevices:[],localBaseUrl:``,remote:{mode:`local`,url:``},notifications:[],selectedKey:null,scrollLeft:0,searchQuery:``,editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,bellOpen:!1,bellSeenAtOpen:0,previewAppId:null,contextMenu:null,settingsPage:null,toast:null};const Je=/* @__PURE__ */ new Set;let Ye=null,Xe=!1,Ze=0,W=null;const Qe=`请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。
我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：
`,$e=e=>`请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。\n我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：\n我想找一个「${e}」相关的网页或小工具。\n`;function G(){return U}function K(e){U={...U,...e};for(let e of[...Je])e()}function q(e){let[t,n]=(0,c.useState)(()=>e(U));return(0,c.useEffect)(()=>{let t=()=>n(e(U));return Je.add(t),t(),()=>{Je.delete(t)}},[]),t}function J(e,t=3e3){let n=++Ze;K({toast:{id:n,text:e}}),W!==null&&window.clearTimeout(W),W=window.setTimeout(()=>{U.toast?.id===n&&K({toast:null})},t)}function Y(e){return e.map(e=>({...e}))}function et(e=null){K({editing:!0,editDraft:Y(U.layout?.items??[]),undoStack:[],redoStack:[],sidePanel:e,bellOpen:!1,previewAppId:null,contextMenu:null,searchQuery:``})}function tt(e){U.editing&&U.editDraft&&K({undoStack:[...U.undoStack.slice(-49),Y(U.editDraft)],redoStack:[],editDraft:Y(e)})}function nt(){if(!U.editing||!U.editDraft||U.undoStack.length===0)return;let e=U.undoStack[U.undoStack.length-1];K({undoStack:U.undoStack.slice(0,-1),redoStack:[...U.redoStack,Y(U.editDraft)],editDraft:Y(e)})}function rt(){if(!U.editing||!U.editDraft||U.redoStack.length===0)return;let e=U.redoStack[U.redoStack.length-1];K({redoStack:U.redoStack.slice(0,-1),undoStack:[...U.undoStack,Y(U.editDraft)],editDraft:Y(e)})}function it(e){if(!U.editing||!U.editDraft)return;let t=Oe(U.editDraft,e,!1);t?(tt(t),J(`已补空重排`)):J(`当前主屏已紧密排布，没有可消除的空隙`)}async function at(){if(U.editing&&U.editDraft&&!U.savingLayout){K({savingLayout:!0});try{K({layout:await g.saveLayout(U.editDraft,{base_version:U.layout?.version,hidden:U.layout?.hidden}),editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,contextMenu:null}),J(`主屏布局已保存`)}catch(e){K({savingLayout:!1});let t=e instanceof Error?e.message:String(e);t.includes(`conflict`)||t.includes(`409`)?(J(`正式版布局已被其他设备修改，正在同步最新布局…`,4500),X()):J(`保存布局失败：${t}`)}}}function ot(){K({editing:!1,savingLayout:!1,editDraft:null,undoStack:[],redoStack:[],sidePanel:null,contextMenu:null})}async function X(){try{let e=await g.boot();K({boot:`ready`,error:null,siteName:e.site?.name||`Hearth`,apps:e.apps||[],layout:e.layout,theme:e.theme,themeNotice:e.theme_notice??null,unread:Number(e.unread||0),dnd:e.dnd||U.dnd,barkDevices:e.bark_devices||[],localBaseUrl:e.local_base_url||``,remote:e.remote||{mode:`local`,url:``}})}catch(e){K({boot:U.boot===`ready`?`ready`:`error`,error:e instanceof Error?e.message:String(e)})}}async function st(){try{let e=await g.recentNotifications(50);K({notifications:e.items,unread:e.unread})}catch{}}async function ct(){K({bellOpen:!0,contextMenu:null});try{let e=await g.recentNotifications(50);K({notifications:e.items,unread:e.unread,bellSeenAtOpen:e.seen_up_to});let t=e.items.reduce((e,t)=>Math.max(e,t.id),0);t>0&&(e.unread>0||t>e.seen_up_to)&&K({unread:(await g.markSeen(t)).unread})}catch{}}function lt(){Xe||(Xe=!0,X(),Ye=qe({onEvent(e){let t=e.type;if(t===`apps.changed`||t===`layout.changed`||t===`theme.changed`||t===`settings.changed`)X();else if(t===`notifications.changed`){let t=e.data||{};typeof t.unread==`number`&&K({unread:t.unread}),t.dnd&&K({dnd:t.dnd}),t.bark_changed&&X(),st()}},onReconnect(){X(),U.bellOpen&&st()},onState(e){K({connection:e})}},`${p}/api/events`))}function ut(){Ye&&=(Ye(),null),W!==null&&(window.clearTimeout(W),W=null),Xe=!1}function dt(e){let t=e.local_url||e.url;t?window.open(t,`_blank`,`noopener,noreferrer`):J(`这个网页暂无可打开的地址`)}const ft={cols:4,rows:2},pt=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),mt=pt?`⌘`:`Ctrl+`,ht=pt?`⇧`:`Shift+`;function gt({size:e=22}){return/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:e,height:e,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinejoin:`round`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z`,fill:`#D9581A`})]})}const _t=()=>/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 5v14M5 12h14`})}),vt=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10.5 4.5 12 8.5l4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M17.5 14v6M14.5 17h6`})]}),yt=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 14a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6.6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 10a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 0 0 6.4 6.4L13 17.4`})]}),bt=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`13.5`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.5 19.5 14 14M14 18.5V14h4.5`})]}),xt=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9 14 4 9l5-5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 0 11H11`})]}),St=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m15 14 5-5-5-5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 9H9.5a5.5 5.5 0 0 0 0 11H13`})]});var Ct=class extends c.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t`,style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:6,padding:12,textAlign:`center`},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:12,fontWeight:600},children:this.props.appName}),/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:11,color:`var(--t3)`},children:`卡片渲染异常`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,style:{height:24,fontSize:11,padding:`0 8px`},onClick:()=>this.setState({hasError:!1}),children:`重试`})]}):this.props.children}};function wt(e,t){return t===`icon`?null:(e.widgets||[]).find(e=>!e.as_preview&&Array.isArray(e.sizes)&&e.sizes.includes(t))??null}function Tt(e){let t=(e.widgets||[]).find(e=>e.as_preview);if(t)return{decl:t,size:`l`};for(let t of[`xl`,`l`,`m`,`s`]){let n=(e.widgets||[]).find(e=>Array.isArray(e.sizes)&&e.sizes.includes(t));if(n)return{decl:n,size:t}}return null}function Et(){let e=G().layout?.grid??{cols:12,band_rows:6},t=oe().bandRows;return t>0?{...e,band_rows:t}:e}function Dt({app:e,decl:t,size:n,mode:r,themeVersion:i,localBaseUrl:a,interactive:o=!1}){let s=(0,c.useRef)(null),[u,d]=(0,c.useState)({width:0,height:0}),[f,p]=(0,c.useState)(!1),[m,h]=(0,c.useState)(0),g=t.source===`page`;(0,c.useEffect)(()=>{let e=s.current;if(!g||!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(e=>{let t=e[0]?.contentRect;t&&d(e=>e.width===t.width&&e.height===t.height?e:{width:t.width,height:t.height})});return t.observe(e),()=>t.disconnect()},[g]),(0,c.useEffect)(()=>{let e=Number(t.refresh||0);if(!Number.isFinite(e)||e<5)return;let n=window.setInterval(()=>{document.visibilityState===`visible`&&h(e=>e+1)},e*1e3);return()=>window.clearInterval(n)},[t.refresh]);let _=a?`${a}/w/${encodeURIComponent(e.id)}/${encodeURIComponent(t.name)}?size=${n}&device=desktop&mode=${r}&v=${i}${m>0?`&r=${m}`:``}${o?`&ctx=preview`:``}`:``,v=g?Ve(n,u):null;return(0,c.useEffect)(()=>{p(!1)},[_]),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`wf`,ref:s,children:[_&&/* @__PURE__ */ (0,l.jsx)(`iframe`,{className:f?`wf-frame loaded`:`wf-frame`,style:{colorScheme:r===`light`?`light`:`dark`,...v},sandbox:o?`allow-scripts allow-popups allow-popups-to-escape-sandbox`:`allow-scripts`,referrerPolicy:`no-referrer`,loading:o?void 0:`lazy`,title:`${e.name} widget`,tabIndex:-1,src:_,onLoad:()=>p(!0)}),!o&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`wf-cover`,"aria-hidden":`true`}),!f&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`wf-skel`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{}),/* @__PURE__ */ (0,l.jsx)(`i`,{})]})]})}function Ot({app:e}){let[t,n]=(0,c.useState)(!1);if((0,c.useEffect)(()=>n(!1),[e.icon_url]),e.icon_url&&!t)return/* @__PURE__ */ (0,l.jsx)(`img`,{src:e.icon_url,alt:``,loading:`lazy`,onError:()=>n(!0)});let r=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},i=(e.name||e.id).trim().slice(0,2).toUpperCase();return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":r.bgLight,"--mg-fg-l":r.fgLight,"--mg-bg-d":r.bgDark,"--mg-fg-d":r.fgDark},children:i})}function kt({mode:e,onStartAgentSession:t}){let n=(0,c.useRef)(null),r=(0,c.useRef)(null),i=(0,c.useRef)(null),a=(0,c.useRef)(0),o=q(e=>e.boot),s=q(e=>e.error),u=q(e=>e.connection),d=q(e=>e.siteName),f=q(e=>e.apps),p=q(e=>e.layout),m=q(e=>e.theme),h=q(e=>e.unread),g=q(e=>e.bellOpen),_=q(e=>e.localBaseUrl),v=q(e=>e.remote),y=q(e=>e.selectedKey),b=q(e=>e.scrollLeft),x=q(e=>e.searchQuery),S=q(e=>e.editing),w=q(e=>e.savingLayout),T=q(e=>e.editDraft),E=q(e=>e.undoStack.length),D=q(e=>e.redoStack.length),O=q(e=>e.sidePanel),[k,ie]=(0,c.useState)({width:960,height:640}),[ae,oe]=(0,c.useState)({left:!1,right:!1}),[A,ue]=(0,c.useState)(null),[M,de]=(0,c.useState)(null),[fe,pe]=(0,c.useState)(null);(0,c.useLayoutEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{let t=e.clientWidth,n=e.clientHeight;t>0&&n>0&&ie(e=>e.width===t&&e.height===n?e:{width:t,height:n})};if(t(),typeof ResizeObserver>`u`)return;let r=new ResizeObserver(t);return r.observe(e),()=>r.disconnect()},[o]),(0,c.useLayoutEffect)(()=>{let e=r.current;e&&b>0&&(e.scrollLeft=b)},[o]);let me=m?.params.gap??12,he=m?.params.band_rows??0,_e=m?.version??1,ye=(0,c.useMemo)(()=>C(p?.items,!1),[p?.items]),N=(0,c.useMemo)(()=>ee({cls:`desktop`,id:`desktop-horizontal`,vp:k,gap:me,bandRows:he,minBandRows:ye,frame:{top:60,bottom:0}}),[k,me,he,ye]),be=(0,c.useMemo)(()=>({cols:N.cols,band_rows:N.bandRows}),[N.cols,N.bandRows]),P=(0,c.useMemo)(()=>new Map(f.map(e=>[e.id,e])),[f]),xe=S?fe??T??[]:p?.items??[],F=S?``:x.trim().toLowerCase(),I=(0,c.useMemo)(()=>F?xe.filter(e=>{if(e.kind===`spacer`)return!1;let t=e.app_id?P.get(e.app_id):void 0;return t?t.name.toLowerCase().includes(F)||t.id.toLowerCase().includes(F)||(t.description||``).toLowerCase().includes(F):!1}):xe,[xe,F,P]),Se=(0,c.useMemo)(()=>j(I,be,!1),[I,be]),Ce=I.length?ne(Se):ft,L=ce(N,S?{cols:Math.max(Ce.cols+4,N.cols),rows:Ce.rows}:Ce),R=le(N,L),we=(0,c.useMemo)(()=>Re(L.cols,N.cell,N.gap,N.padLeft),[L.cols,N.cell,N.gap,N.padLeft]),z=(0,c.useMemo)(()=>te({key:`empty`,x:0,y:0,w:ft.cols,h:ft.rows},N),[N]);(0,c.useLayoutEffect)(()=>{se({cell:N.cell,gap:N.gap,cols:N.cols,bandRows:N.bandRows,originLeft:N.padLeft,originTop:8,scroller:r.current})},[N.cell,N.gap,N.cols,N.bandRows,N.padLeft]),(0,c.useEffect)(()=>()=>{se(re),window.clearTimeout(a.current)},[]);let B=()=>{let e=r.current;if(!e)return;K({scrollLeft:e.scrollLeft}),oe(Fe(e.scrollLeft,e.clientWidth,e.scrollWidth));let t=Ie(e.scrollLeft,e.clientWidth,e.scrollWidth,160);ue(t.visible?{left:t.left,width:t.width}:null)};(0,c.useEffect)(()=>{B()},[L.width,k.width,O]);let Te=e=>{let t=r.current;if(!t)return;let n=Pe({deltaX:e.deltaX,deltaY:e.deltaY,deltaMode:e.deltaMode,shiftKey:e.shiftKey},t.clientWidth);n!==null&&n!==0&&(t.setAttribute(`data-wheeling`,``),window.clearTimeout(a.current),a.current=window.setTimeout(()=>r.current?.removeAttribute(`data-wheeling`),220),t.scrollLeft+=n,B())},Ee=e=>{let t=r.current;if(!t)return;let n=e.currentTarget.getBoundingClientRect();t.scrollTo({left:Le(e.clientX-n.left,t.clientWidth,t.scrollWidth,n.width),behavior:`smooth`})},De=(e,t,a,o)=>{if(!S||e.button!==0||e.target?.closest(`.del`))return;let s=Y(G().editDraft??[]),c=s.findIndex(e=>e.key===t.key);if(c<0)return;let l=e.currentTarget.getBoundingClientRect(),u=e.clientX,d=e.clientY,f=u-l.left,p=d-l.top,m=N.cell+N.gap,h=!1,g=s,_=``,v=0,y=u,b=d,x=()=>{let e=n.current?.getBoundingClientRect(),r=i.current?.getBoundingClientRect();if(!e||!r)return;de({key:t.key,label:a,width:o.width,height:o.height,left:y-f-e.left,top:b-p-e.top});let l=y-f-r.left,u=b-p-r.top,d=Math.max(0,Math.round(l/m)),h=Math.max(0,Math.round(u/m)),v=`${d},${h}`;v!==_&&(_=v,g=ve(s,be,c,d,h,!1),pe(g))},C=()=>{let e=r.current;if(e&&h){let t=e.getBoundingClientRect();y>t.right-60?(e.scrollLeft+=12,B(),x()):y<t.left+60&&e.scrollLeft>0&&(e.scrollLeft=Math.max(0,e.scrollLeft-12),B(),x())}v=requestAnimationFrame(C)},w=e=>{if(y=e.clientX,b=e.clientY,!h){if(Math.hypot(e.clientX-u,e.clientY-d)<5)return;h=!0,K({contextMenu:null,selectedKey:t.app_id||t.key}),v=requestAnimationFrame(C)}x()},T=()=>{window.removeEventListener(`pointermove`,w),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,T),v&&cancelAnimationFrame(v),de(null),pe(null),h&&_&&tt(g)};window.addEventListener(`pointermove`,w),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,T)},Oe=e=>{tt(ge(G().editDraft??[],e))},V=e=>{K({sidePanel:O===e?null:e,contextMenu:null})},H=()=>{t(Qe)};return/* @__PURE__ */ (0,l.jsxs)(`main`,{ref:n,className:`home`,"data-flow":`horizontal`,"data-layout":`desktop-horizontal`,style:{"--bleed":`8px`},children:[/* @__PURE__ */ (0,l.jsx)(`header`,{className:`home-head`,style:{paddingTop:N.padTop,paddingLeft:N.padLeft,paddingRight:N.padRight},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`top`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`brand`,children:[/* @__PURE__ */ (0,l.jsx)(gt,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`host`,children:d}),u===`down`&&/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`conn`,role:`status`,children:[/* @__PURE__ */ (0,l.jsx)(`i`,{className:`dot warn`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`conn-t`,children:`连接中断，正在重试`})]})]}),!S&&f.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`search`,style:{maxWidth:280},children:[/* @__PURE__ */ (0,l.jsx)(Me,{}),/* @__PURE__ */ (0,l.jsx)(`input`,{type:`search`,"data-hearth-search":`true`,placeholder:`搜索网页…`,"aria-label":`搜索网页`,value:x,onChange:e=>K({searchQuery:e.target.value}),style:{flex:1,minWidth:0,border:0,background:`transparent`,color:`var(--t1)`,font:`inherit`,outline:`none`}}),x?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,"aria-label":`清空搜索`,onClick:()=>K({searchQuery:``}),style:{fontSize:12,color:`var(--t3)`},children:`×`}):/* @__PURE__ */ (0,l.jsx)(`kbd`,{children:`/`})]}),S?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`tb ed-tb`,"data-hearth-edit-toolbar":`true`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn ed-add`,"aria-pressed":O===`add`,onClick:()=>V(`add`),children:[/* @__PURE__ */ (0,l.jsx)(_t,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ed-txt`,children:`添加应用`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn ed-compact`,title:`消除空隙，按当前顺序紧密排布`,disabled:w,onClick:()=>it(be),children:[/* @__PURE__ */ (0,l.jsx)(bt,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`ed-txt`,children:`补空`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,"aria-pressed":O===`appearance`,onClick:()=>V(`appearance`),children:`外观`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib ed-ib`,"aria-label":`撤销`,title:`撤销（${mt}Z）`,disabled:E===0||w,onClick:nt,children:/* @__PURE__ */ (0,l.jsx)(xt,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib ed-ib`,"aria-label":`重做`,title:`重做（${ht}${mt}Z）`,disabled:D===0||w,onClick:rt,children:/* @__PURE__ */ (0,l.jsx)(St,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,disabled:w,onClick:ot,children:`取消`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,"data-hearth-action":`commit-edit`,disabled:w,onClick:()=>void at(),children:w?`保存中…`:`完成`})]}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`tb`,children:[v.mode!==`remote`&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`tb-expand-btn connect-formal-btn`,"data-hearth-action":`connect-formal`,"aria-label":`连接到正式版`,title:`连接到正式版`,onClick:()=>t(`请阅读https://gethearth.pages.dev/，为我安装hearth正式版`),children:[/* @__PURE__ */ (0,l.jsx)(yt,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`tb-expand-lbl`,children:`连接到正式版`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`tb-expand-btn agent-create-btn`,"data-hearth-action":`create-widget`,"aria-label":`让 Agent 建网页 / 组件`,title:`让 Agent 建网页 / 组件`,onClick:H,children:[/* @__PURE__ */ (0,l.jsx)(vt,{}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`tb-expand-lbl`,children:`让 Agent 建网页 / 组件`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`ib`,"data-bell-toggle":!0,"aria-label":`通知中心`,title:`通知中心`,"aria-expanded":g,onClick:()=>g?K({bellOpen:!1}):void ct(),children:[/* @__PURE__ */ (0,l.jsx)(ke,{}),h>0&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`n`,children:h>99?`99+`:h})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib`,"data-settings":!0,"aria-label":`设置`,title:`设置`,onClick:()=>K({settingsPage:{kind:`appearance`},bellOpen:!1,contextMenu:null}),children:/* @__PURE__ */ (0,l.jsx)(Ae,{})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`ib`,"data-hearth-action":`enter-edit`,"aria-label":`编辑主屏`,title:`编辑主屏`,disabled:o!==`ready`,onClick:()=>et(null),children:/* @__PURE__ */ (0,l.jsx)(je,{})})]})]})}),o===`error`?/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`boot-error`,role:`alert`,children:[/* @__PURE__ */ (0,l.jsx)(`h1`,{children:`无法加载 Hearth 主屏`}),/* @__PURE__ */ (0,l.jsx)(`p`,{children:s||`后端服务未就绪`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:()=>void X(),children:`重试`})]}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`scroll-wrap`,style:N.boardLead?{marginTop:N.boardLead-8}:void 0,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{ref:r,className:`scroller`,style:{scrollPaddingLeft:N.padLeft},"data-fade-left":ae.left?``:void 0,"data-fade-right":ae.right?``:void 0,onScroll:B,onWheel:Te,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`canvas`,style:{width:R.width,height:R.height},children:[we.map((e,t)=>/* @__PURE__ */ (0,l.jsx)(`span`,{className:`snap`,style:{left:e}},t)),/* @__PURE__ */ (0,l.jsx)(`div`,{ref:i,className:`board`,"data-hearth-board":`true`,style:{width:L.width,height:L.height,marginLeft:N.padLeft,marginTop:8,"--cell":`${N.cell}px`,"--g":`${N.gap}px`},children:I.length===0&&o===`ready`&&!S?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot empty`,style:{transform:`translate(${z.left}px, ${z.top}px)`,width:z.width,height:z.height},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`t w`,children:F?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`没有找到匹配的网页`}),/* @__PURE__ */ (0,l.jsxs)(`p`,{children:[`关键词「`,x,`」未命中任何卡片。`]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`acts`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,"data-hearth-action":`create-for-search`,title:`让 Agent 开发一个“${x.trim()}”`,onClick:()=>{let e=x.trim();K({searchQuery:``}),t($e(e))},children:`让 Agent 开发一个“${x.trim().length>18?`${x.trim().slice(0,18)}…`:x.trim()}”`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>K({searchQuery:``}),children:`清空搜索`})]})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`欢迎来到 DSH Hearth`}),/* @__PURE__ */ (0,l.jsx)(`p`,{children:`把 DSH Agent 写的本机小工具、手动登记的网页与 Bark 通知收进同一块可自由拖拽的横向主屏。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`acts`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:H,children:`让 Agent 创建网页`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>et(`add`),children:`手动添加网页`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>K({settingsPage:{kind:`notify`}}),children:`配置 Bark 通知`})]})]})})}):Se.map((t,r)=>{let i=I[r];if(!i)return null;let a=te(t,N),o=M?.key===i.key;if(i.kind===`spacer`)return S?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot spacer${o?` drag`:``}`,"data-key":i.key,"data-hearth-spacer":i.key,onPointerDown:e=>De(e,i,`留白块`,a),style:{position:`absolute`,transform:`translate(${a.left}px, ${a.top}px)`,width:a.width,height:a.height},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t spacer-box`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`del`,"aria-label":`移除留白块`,title:`移除留白块`,onClick:e=>{e.stopPropagation(),Oe(i.key)},children:`−`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`sp-add`,"aria-label":`添加应用`,title:`添加应用`,onClick:e=>{e.stopPropagation(),V(`add`)},children:/* @__PURE__ */ (0,l.jsx)(`span`,{"aria-hidden":`true`,children:`＋`})})]})},i.key):null;let s=i.app_id?P.get(i.app_id):void 0;if(!s)return null;let c=wt(s,i.size),u=y===s.id,d=Math.round(Math.min(a.width,a.height)*.4);return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`slot${o?` drag`:``}`,"data-key":i.key,"data-hearth-tile":s.id,"data-grid-x":t.x,"data-grid-y":t.y,onPointerDown:S?e=>De(e,i,s.name,a):void 0,style:{position:`absolute`,transform:`translate(${a.left}px, ${a.top}px)`,width:a.width,height:a.height},children:/* @__PURE__ */ (0,l.jsx)(Ct,{appName:s.name,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`t${c?` wgt`:i.size===`icon`?` icon`:` fb`}${u?` sel`:``}`,role:`button`,tabIndex:0,"aria-label":`${s.name}${S?`（拖动调整位置）`:`（点击在浏览器打开）`}`,onMouseEnter:()=>{M||K({selectedKey:s.id})},onFocus:()=>K({selectedKey:s.id}),onKeyDown:e=>{e.key===`Enter`&&!S&&(e.preventDefault(),dt(s))},onClick:()=>{S?K({selectedKey:s.id}):dt(s)},onContextMenu:e=>{e.preventDefault();let t=n.current,r=t?.getBoundingClientRect(),a=r?e.clientX-r.left:e.clientX,o=r?e.clientY-r.top:e.clientY;K({selectedKey:s.id,bellOpen:!1,contextMenu:{itemKey:i.key,appId:s.id,x:a,y:o,maxW:t?.clientWidth||960,maxH:t?.clientHeight||640}})},style:{cursor:S?`grab`:`pointer`,overflow:S?`visible`:`hidden`},children:[S&&/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`del`,"aria-label":`将 ${s.name} 移出主屏`,title:`移出主屏（可在「添加应用」里放回）`,onClick:e=>{e.stopPropagation(),Oe(i.key)},children:`−`}),c?/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:`100%`,height:`100%`,borderRadius:`var(--r)`,overflow:`hidden`,position:`relative`},children:/* @__PURE__ */ (0,l.jsx)(Dt,{app:s,decl:c,size:i.size,mode:e,themeVersion:_e,localBaseUrl:_})}):i.size===`icon`?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`logo`,children:/* @__PURE__ */ (0,l.jsx)(Ot,{app:s})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`lbl`,children:s.name})]}):/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`logo`,style:{width:d,height:d,"--fb-logo":`${d}px`},children:/* @__PURE__ */ (0,l.jsx)(Ot,{app:s})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`lbl`,children:s.name})]})]})})},i.key)})})]})}),A&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pos`,onClick:Ee,title:`点击跳转到对应位置`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`thumb`,style:{left:A.left,width:A.width}})})]}),M&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`drag-ghost up`,style:{position:`absolute`,width:M.width,height:M.height,transform:`translate(${M.left}px, ${M.top}px) scale(1.03)`},children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`t`,style:{display:`grid`,placeItems:`center`,background:`var(--card)`,border:`2px solid var(--accent)`,fontSize:14,fontWeight:600,color:`var(--t1)`},children:M.label})})]})}const Z=(e,t)=>/* @__PURE__ */ (0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,...t,children:e}),At=()=>Z(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 6l12 12M18 6 6 18`})),jt=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 1 1 10 0v3.2c0 .5.2 1 .6 1.4L19 17h-4z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20a2 2 0 0 0 4 0`})]}),Mt=()=>/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),Nt=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18`})]})),Pt=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 3v5h5`})]})),Ft=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`circle`,{cx:`8`,cy:`15`,r:`4`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m11 12 8-8M17 5l2 2M14.5 7.5 17 10`})]})),It=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`4`,width:`7`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`14`,y:`4`,width:`6`,height:`7`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`4`,y:`14`,width:`6`,height:`6`,rx:`1.5`}),/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`13`,y:`14`,width:`7`,height:`6`,rx:`1.5`})]})),Lt=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`7`,y:`2.5`,width:`10`,height:`19`,rx:`2.5`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M11 18.5h2`})]})),Rt=()=>Z(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z`})),zt=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 0 1 .6-2.4M10.3 6.3A5 5 0 0 1 17 11v3.2c0 .5.2 1 .6 1.4L19 17`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 20a2 2 0 0 0 4 0`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 4l16 16`})]})),Bt=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`rect`,{x:`9`,y:`9`,width:`11`,height:`11`,rx:`2`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M5 15V6a2 2 0 0 1 2-2h9`})]})),Vt=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M14 4h6v6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 4 11 13`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4`})]})),Ht=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M4 7h16`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M10 11v6M14 11v6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M9 7V4h6v3`})]})),Ut=()=>Z(/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M20 5v6h-6`})]})),Wt=()=>Z(/* @__PURE__ */ (0,l.jsx)(`path`,{d:`m4 12 16-7-5 15-3.5-5.5zM11.5 14.5 20 5`})),Gt=[{value:`system`,label:`跟随系统`},{value:`light`,label:`亮色`},{value:`dark`,label:`暗色`},{value:`night`,label:`夜间`}],Kt=[{value:`tonal`,label:`色阶`},{value:`raised`,label:`浮起`},{value:`outline`,label:`描边`}],qt=[{value:`color`,label:`原色`},{value:`mono`,label:`单色`}],Jt=[{value:0,label:`自适应`},{value:4,label:`4 行`},{value:5,label:`5 行`},{value:6,label:`6 行`},{value:7,label:`7 行`},{value:8,label:`8 行`}];function Yt(e,t,n){let r=e.trim();if(!/^\d+$/.test(r))return null;let i=Number(r);return i>=t&&i<=n?i:null}function Q({title:e,right:t,meta:n}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sec-hd`,children:[/* @__PURE__ */ (0,l.jsx)(`h3`,{children:e}),t===void 0?n===void 0?null:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-m`,children:n}):/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-rt`,children:t})]})}function Xt({children:e}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-vv`,children:e})}function $({icon:e,title:t,pill:n,desc:r,right:i,plain:a,end:o}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:o?`st-lead end`:i===void 0?`st-lead noact`:`st-lead`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:a?`st-ic28 plain`:`st-ic28`,children:e}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tt`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:t}),n]}),r!==void 0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:r})]}),i]})}function Zt({title:e,pill:t,desc:n,right:r}){return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-dev`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tt`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:e}),t]}),n!==void 0&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:n})]}),r]})}function Qt({on:e,label:t,disabled:n,onToggle:r}){return/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-tgl`,role:`switch`,"aria-checked":e,"aria-label":t,disabled:n,onClick:r})}function $t({children:e}){return/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-fn`,children:e})}const en={min:8,max:32,presets:[12,20,28]},tn={min:8,max:24,presets:[12,16,20]},nn=[{id:`icon`,label:`图标`},{id:`s`,label:`S`},{id:`m`,label:`M`},{id:`l`,label:`L`},{id:`xl`,label:`XL`}];function rn(){let e=q(e=>e.theme),[t,n]=(0,c.useState)(null);if(!e)return/* @__PURE__ */ (0,l.jsx)(`p`,{className:`pn-note`,children:`正在加载…`});let r=e.params,i=e.palettes.filter(e=>e.kind===`scheme`),a=e.palettes.filter(e=>e.kind===`neutral`),o=async e=>{try{await g.updateTheme(e),await X(),n(null)}catch(e){let t=e instanceof Error?e.message:String(e);n(t),J(`保存主题失败：${t}`)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-form`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`模式`}),/* @__PURE__ */ (0,l.jsx)(an,{label:`模式`,value:r.mode,options:Gt.map(e=>({value:e.value,label:e.value===`system`?`跟随 DSH`:e.label})),onPick:e=>void o({mode:e})}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-note`,children:`夜间是纯黑画布，手动选择，不随系统切换。`})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`配色`}),/* @__PURE__ */ (0,l.jsx)(on,{label:`配色`,value:r.scheme,options:i.map(e=>({value:e.id,label:e.name,palette:e})),onPick:e=>void o({scheme:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`中性色`}),/* @__PURE__ */ (0,l.jsx)(on,{label:`中性色`,value:r.neutral,options:[{value:`auto`,label:`随方案`},...a.map(e=>({value:e.id,label:e.name,palette:e}))],onPick:e=>void o({neutral:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`卡片`}),/* @__PURE__ */ (0,l.jsx)(an,{label:`卡片`,value:r.card,options:Kt,onPick:e=>void o({card:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`圆角`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-row`,children:[/* @__PURE__ */ (0,l.jsx)(an,{label:`圆角`,value:String(r.radius),options:en.presets.map(e=>({value:String(e),label:String(e)})),onPick:e=>void o({radius:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(sn,{label:`圆角（像素）`,value:r.radius,min:en.min,max:en.max,onCommit:e=>void o({radius:e})})]})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`间距`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-row`,children:[/* @__PURE__ */ (0,l.jsx)(an,{label:`间距`,value:String(r.gap),options:tn.presets.map(e=>({value:String(e),label:String(e)})),onPick:e=>void o({gap:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(sn,{label:`间距（像素）`,value:r.gap,min:tn.min,max:tn.max,onCommit:e=>void o({gap:e})})]})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`图标`}),/* @__PURE__ */ (0,l.jsx)(an,{label:`图标风格`,value:r.icons,options:qt,onPick:e=>void o({icons:e})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-field`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`横向行数`}),/* @__PURE__ */ (0,l.jsx)(an,{label:`横向行数`,value:String(r.band_rows??0),options:Jt.map(e=>({value:String(e.value),label:e.label})),onPick:e=>void o({band_rows:Number(e)})}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`st-note`,children:`自适应按面板高度取 6 行或 4 行；已保存的卡片落在第 7–8 行时取 8 行。`})]}),t&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-error`,role:`alert`,children:/* @__PURE__ */ (0,l.jsx)(`b`,{children:t})})]})}function an({label:e,value:t,options:n,onPick:r}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":e,children:n.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e.value===t,onClick:()=>r(e.value),children:e.label},e.value))})}function on({label:e,value:t,options:n,onPick:r}){return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-sw`,role:`radiogroup`,"aria-label":e,children:n.map(e=>/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":e.value===t,onClick:()=>r(e.value),children:[/* @__PURE__ */ (0,l.jsx)(`i`,{"aria-hidden":`true`,children:e.palette?.swatch?/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsx)(`b`,{style:{background:e.palette.swatch.light}}),/* @__PURE__ */ (0,l.jsx)(`b`,{style:{background:e.palette.swatch.dark}})]}):/* @__PURE__ */ (0,l.jsx)(`b`,{className:`pn-auto`})}),e.label]},e.value))})}function sn({label:e,value:t,min:n,max:r,onCommit:i}){let[a,o]=(0,c.useState)(null),s=(0,c.useRef)(0);(0,c.useEffect)(()=>()=>window.clearTimeout(s.current),[]);let u=e=>{window.clearTimeout(s.current);let a=Yt(e,n,r);a!==null&&a!==t&&i(a)},d=a!==null&&a.trim()!==``&&Yt(a,n,r)===null;return/* @__PURE__ */ (0,l.jsxs)(`label`,{className:`pn-num`,children:[/* @__PURE__ */ (0,l.jsx)(`input`,{type:`number`,inputMode:`numeric`,"aria-label":e,"aria-invalid":d||void 0,min:n,max:r,step:1,value:a??String(t),onChange:e=>{let t=e.target.value;o(t),window.clearTimeout(s.current),s.current=window.setTimeout(()=>u(t),300)},onKeyDown:e=>{e.key===`Enter`&&a!==null&&u(a)},onBlur:()=>{a!==null&&u(a),o(null)}}),/* @__PURE__ */ (0,l.jsxs)(`span`,{className:d?`pn-range bad`:`pn-range`,children:[n,`–`,r]})]})}function cn({app:e}){let t=e.glyph||{bgLight:`#E8EEF9`,fgLight:`#2F6FEB`,bgDark:`#23324D`,fgDark:`#82B1FF`},n=(e.name||e.id).trim().slice(0,2).toUpperCase();return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":t.bgLight,"--mg-fg-l":t.fgLight,"--mg-bg-d":t.bgDark,"--mg-fg-d":t.fgDark},children:n})}function ln({onStartAgentSession:e}){let t=q(e=>e.settingsPage),n=q(e=>e.apps),r=q(e=>e.siteName),i=q(e=>e.barkDevices),a=q(e=>e.dnd),o=q(e=>e.localBaseUrl),s=q(e=>e.remote);if(!t)return null;let c=()=>K({settingsPage:null}),u=t.kind===`app`&&n.find(e=>e.id===t.appId)||null,d=t.kind===`appearance`?`通用`:t.kind===`notify`?`通知`:t.kind===`connection`?`连接正式版 Hearth`:u?u.name:`网页不存在`;return/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-scrim`,role:`presentation`,onClick:c,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st`,role:`dialog`,"aria-modal":`true`,"aria-label":`DSH Hearth 设置`,onClick:e=>e.stopPropagation(),children:[/* @__PURE__ */ (0,l.jsxs)(`nav`,{className:`st-side`,"aria-label":`设置分组`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-side-head`,children:/* @__PURE__ */ (0,l.jsx)(`h2`,{children:`设置`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-grp`,children:`Hearth`}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`appearance`?`page`:void 0,onClick:()=>K({settingsPage:{kind:`appearance`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(Mt,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`通用与外观`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`notify`?`page`:void 0,onClick:()=>K({settingsPage:{kind:`notify`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(jt,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`通知与 Bark`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`connection`?`page`:void 0,onClick:()=>K({settingsPage:{kind:`connection`}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:/* @__PURE__ */ (0,l.jsx)(Nt,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`连接正式版`})]}),n.length>0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-grp`,children:[`已托管网页 (`,n.length,`)`]}),n.map(e=>/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`st-nav`,"aria-current":t.kind===`app`&&t.appId===e.id?`page`:void 0,onClick:()=>K({settingsPage:{kind:`app`,appId:e.id}}),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-ni`,children:e.kind===`link`?/* @__PURE__ */ (0,l.jsx)(Nt,{}):/* @__PURE__ */ (0,l.jsx)(Pt,{})}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:e.name})]},e.id))]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`st-main`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-head`,children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{children:d}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-hbtn`,"aria-label":`关闭设置`,title:`关闭`,onClick:c,children:/* @__PURE__ */ (0,l.jsx)(At,{})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-body`,children:[t.kind===`appearance`&&/* @__PURE__ */ (0,l.jsx)(un,{siteName:r}),t.kind===`notify`&&/* @__PURE__ */ (0,l.jsx)(dn,{barkDevices:i,dnd:a,apps:n}),t.kind===`connection`&&/* @__PURE__ */ (0,l.jsx)(pn,{remote:s,onStartAgentSession:e}),t.kind===`app`&&u&&/* @__PURE__ */ (0,l.jsx)(fn,{app:u,localBaseUrl:o,onStartAgentSession:e,onDeleted:()=>K({settingsPage:{kind:`appearance`}})}),t.kind===`app`&&!u&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-rowb`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tx`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tt`,children:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:`该网页已被删除`})})}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>K({settingsPage:{kind:`appearance`}}),children:`返回通用设置`})]})})]})]})]})})}function un({siteName:e}){let[t,n]=(0,c.useState)(e);(0,c.useEffect)(()=>n(e),[e]);let r=async()=>{let n=t.trim();if(n&&n!==e)try{await g.updateSite({name:n}),await X(),J(`已保存`)}catch(e){J(`保存失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`主屏`,meta:`失焦或回车保存`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card st-form`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-site-name`,children:`主屏名称`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-site-name`,className:`st-inp`,value:t,maxLength:48,onChange:e=>n(e.target.value),onBlur:()=>void r(),onKeyDown:e=>{e.key===`Enter`&&r()}})})]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`外观`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{K({settingsPage:null}),et(`appearance`)},children:`在主屏旁实时调整`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,style:{padding:`14px 16px`},children:/* @__PURE__ */ (0,l.jsx)(rn,{})})]})]})}function dn({barkDevices:e,dnd:t,apps:n}){let[r,i]=(0,c.useState)(e.length===0),[a,o]=(0,c.useState)(``),[s,u]=(0,c.useState)(``),[d,f]=(0,c.useState)(`https://api.day.app`),[p,m]=(0,c.useState)(!1),[h,_]=(0,c.useState)(`00:30`),[v,y]=(0,c.useState)(`07:30`),b=async e=>{if(e.preventDefault(),!a.trim()||!s.trim())J(`请填写设备名称和 Bark Device Key`);else{m(!0);try{await g.addBarkDevice({name:a.trim(),key:s.trim(),server:d.trim()||`https://api.day.app`}),o(``),u(``),i(!1),await X(),J(`已添加 Bark 设备（密钥只写不读）`)}catch(e){J(`添加失败：${e instanceof Error?e.message:String(e)}`)}finally{m(!1)}}},x=async e=>{m(!0);try{let t=e?await g.testBarkOne(e):await g.testBarkAll();if(t.length===0)J(`请先添加至少一台 Bark 设备`);else{let n=t.filter(e=>!e.ok);n.length===0?J(e?`已发送到 ${e}`:`Bark 测试推送成功（${t.length} 台设备）`):J(`发送失败：${n.map(e=>`${e.device}: ${e.error}`).join(`；`)}`,5e3)}}catch(e){J(`测试失败：${e instanceof Error?e.message:String(e)}`)}finally{m(!1)}},S=async e=>{try{await g.removeBarkDevice(e),await X(),J(`已移除 ${e}`)}catch(e){J(`移除失败：${e instanceof Error?e.message:String(e)}`)}},C=async e=>{try{await g.setDnd(e),await X()}catch(e){J(`保存免打扰失败：${e instanceof Error?e.message:String(e)}`)}},w=()=>{!/^\d{2}:\d{2}$/.test(h)||!/^\d{2}:\d{2}$/.test(v)?J(`请使用 HH:MM 格式`):C({enabled:t.enabled,windows:[...t.windows,{start:h,end:v}]})},T=e=>{C({enabled:t.enabled,windows:t.windows.filter((t,n)=>n!==e)})},E=async(e,t)=>{let n=t===null?null:t===-1?41024448e5:Date.now()+t*3600*1e3;try{await g.muteApp(e,n),await X()}catch(e){J(`静音操作失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`推送通道`,right:e.length>0?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:p,onClick:()=>void x(),children:`测试全部`}):void 0}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)($,{icon:/* @__PURE__ */ (0,l.jsx)(Lt,{}),title:`Bark`,pill:e.length>0?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[e.length,` 台设备`]}):/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:`未配置`}),desc:`通过官方 api.day.app 或自建 Bark 服务器推送到手机`,right:/* @__PURE__ */ (0,l.jsx)(Xt,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,"aria-expanded":r,onClick:()=>i(e=>!e),children:r?`收起`:`添加设备`})})}),e.map(e=>/* @__PURE__ */ (0,l.jsx)(Zt,{title:e.name,desc:`${e.server} · Key ${e.key_hint}`,right:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:p,onClick:()=>void x(e.name),children:`测试`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,onClick:()=>void S(e.name),children:`移除`})]})},e.name)),r&&/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void b(e),className:`st-pform`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-name`,children:`设备名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-name`,className:`st-inp`,placeholder:`例如：我的 iPhone`,value:a,onChange:e=>o(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-key`,children:`Device Key（只写不读）`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-key`,className:`st-inp`,type:`password`,placeholder:`粘贴 Bark Key`,value:s,onChange:e=>u(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld st-wide`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-bark-srv`,children:`服务器地址`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-bark-srv`,className:`st-inp`,placeholder:`https://api.day.app`,value:d,onChange:e=>f(e.target.value)})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-actions`,children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,disabled:p,children:`保存设备`})})]})]}),/* @__PURE__ */ (0,l.jsx)($t,{children:`所有网页发出的通知（非免打扰且未静音时）都会同时推往已配置的 Bark 设备。`})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`免打扰时段`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)($,{icon:/* @__PURE__ */ (0,l.jsx)(Rt,{}),title:`夜间或专注免打扰`,desc:`时段内通知照常记入站内中心与角标，但暂停 Bark 手机推送`,end:!0,right:/* @__PURE__ */ (0,l.jsx)(Xt,{children:/* @__PURE__ */ (0,l.jsx)(Qt,{on:t.enabled,label:`启用免打扰`,onToggle:()=>void C({...t,enabled:!t.enabled})})})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub`,children:[t.windows.map((e,t)=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-win`,children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-times`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-code`,children:e.start}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`至`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-code`,children:e.end})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`st-ibtn`,"aria-label":`删除时段`,onClick:()=>T(t),children:/* @__PURE__ */ (0,l.jsx)(Ht,{})})]},`${e.start}-${e.end}-${t}`)),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-win`,style:{marginTop:t.windows.length?12:0},children:[/* @__PURE__ */ (0,l.jsx)(`input`,{type:`time`,className:`st-inp tin`,"aria-label":`开始时间`,value:h,onChange:e=>_(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-times`,children:`至`}),/* @__PURE__ */ (0,l.jsx)(`input`,{type:`time`,className:`st-inp tin`,"aria-label":`结束时间`,value:v,onChange:e=>y(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:w,children:`添加时段`})]})]})]}),/* @__PURE__ */ (0,l.jsx)($t,{children:`支持跨午夜时段（如 23:00 至 07:30），最多 12 个时段。`})]}),n.length>0&&/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`按网页静音`,meta:`${n.length} 个网页`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:n.map(e=>{let t=!!(e.muted_until&&e.muted_until>Date.now());return/* @__PURE__ */ (0,l.jsx)($,{icon:t?/* @__PURE__ */ (0,l.jsx)(zt,{}):/* @__PURE__ */ (0,l.jsx)(cn,{app:e}),plain:!t,title:e.name,pill:t?/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill warn`,children:`已静音`}):void 0,desc:t?`该网页的通知不触发 Bark 推送`:`正常推送`,right:/* @__PURE__ */ (0,l.jsx)(Xt,{children:t?/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void E(e.id,null),children:`取消静音`}):/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,1),children:`1 小时`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,8),children:`8 小时`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void E(e.id,-1),children:`永久`})]})})},e.id)})})]})]})}function fn({app:e,localBaseUrl:t,onStartAgentSession:n,onDeleted:r}){let[i,a]=(0,c.useState)(e.name),[o,s]=(0,c.useState)(e.description),[u,d]=(0,c.useState)(e.workdir),[f,p]=(0,c.useState)(e.size),[m,h]=(0,c.useState)(e.notify_note),[_,v]=(0,c.useState)(e.external_url||``),[y,b]=(0,c.useState)(e.icon_url||``),[x,S]=(0,c.useState)(e.integrations.length===0),[C,w]=(0,c.useState)(``),[T,E]=(0,c.useState)(``),[D,O]=(0,c.useState)(`Authorization`),[ee,te]=(0,c.useState)(`Bearer `),[ne,re]=(0,c.useState)(``),[k,ie]=(0,c.useState)(null),[ae,oe]=(0,c.useState)(null);(0,c.useEffect)(()=>{a(e.name),s(e.description),d(e.workdir),p(e.size),h(e.notify_note),v(e.external_url||``),b(e.icon_url||``),ie(null),S(e.integrations.length===0)},[e.id]);let se=async()=>{try{await g.updateApp(e.id,{name:i,description:o,workdir:u,size:f,notify_note:m,icon_url:y,...e.kind===`link`?{external_url:_}:{}}),await X(),J(`网页档案已保存`)}catch(e){J(`保存失败：${e instanceof Error?e.message:String(e)}`)}},ce=async t=>{if(t.preventDefault(),!C.trim())J(`请填写数据源名称`);else try{await g.saveIntegration(e.id,{name:C.trim(),kind:`api`,base_url:T.trim(),auth_header:D.trim()||`Authorization`,auth_prefix:ee,secret:ne.trim()||void 0}),w(``),E(``),re(``),S(!1),await X(),J(`数据源已保存（密钥只写不读）`)}catch(e){J(`保存数据源失败：${e instanceof Error?e.message:String(e)}`)}},le=async t=>{try{await g.deleteIntegration(e.id,t),await X(),J(`已删除数据源「${t}」`)}catch(e){J(`删除失败：${e instanceof Error?e.message:String(e)}`)}},A=async()=>{if(window.confirm(`重新生成后旧的通知密钥将立即失效，确定继续？`))try{let t=await g.rotateNotifyKey(e.id);ie(t.notify_key),await X(),J(`已生成新通知密钥，请及时复制`)}catch(e){J(`轮换失败：${e instanceof Error?e.message:String(e)}`)}},ue=async()=>{try{let t=await g.testAppNotify(e.id);if(t.suppressed_muted)J(`已记入通知中心（该网页已静音，未推 Bark）`);else if(t.suppressed_dnd)J(`已记入通知中心（免打扰时段，未推 Bark）`);else if(t.bark.length===0)J(`已记入通知中心（尚未配置 Bark 设备）`);else{let e=t.bark.filter(e=>!e.ok);J(e.length===0?`测试通知已发往 ${t.bark.length} 台 Bark 设备`:`Bark 发送失败：${e[0].error}`,4500)}}catch(e){J(`测试通知失败：${e instanceof Error?e.message:String(e)}`)}},j=async()=>{if(window.confirm(`确定删除「${e.name}」？此操作不可撤销。`))try{await g.deleteApp(e.id),await X(),r(),J(`已删除「${e.name}」`)}catch(e){J(`删除失败：${e instanceof Error?e.message:String(e)}`)}},M=async(e,t)=>{try{await navigator.clipboard.writeText(e),J(t)}catch{J(`复制失败，请手动选中复制`)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-page-app`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-hero`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-app-ic`,children:/* @__PURE__ */ (0,l.jsx)(cn,{app:e})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-app-id`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-nm2`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:e.kind===`link`?`网址链接`:`托管静态页`})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-meta`,children:e.local_url||e.id})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-hero-act`,children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn`,onClick:()=>dt(e),children:[/* @__PURE__ */ (0,l.jsx)(Vt,{}),`打开`]})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`档案`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void se(),children:`保存档案`})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card st-form`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-name`,children:`名称`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-name`,className:`st-inp`,value:i,onChange:e=>a(e.target.value)})})]}),e.kind===`link`&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-url`,children:`网址`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-url`,className:`st-inp`,value:_,onChange:e=>v(e.target.value),placeholder:`http://127.0.0.1:8080`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-desc`,children:`描述`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-desc`,className:`st-inp`,value:o,onChange:e=>s(e.target.value),placeholder:`简述该网页的用途`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-icon`,children:`图标地址`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-icon`,className:`st-inp`,value:y,onChange:e=>b(e.target.value),placeholder:`https://...（PNG/JPG，用于卡片与 Bark 通知；留空默认 Hearth 图标）`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-dir`,children:`源码目录`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-dir`,className:`st-inp`,value:u,onChange:e=>d(e.target.value),placeholder:`绝对路径，供 Agent 后续修改参考`})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-lb`,children:`卡片尺寸`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`卡片尺寸`,children:nn.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":f===e.id,onClick:()=>p(e.id),children:e.label},e.id))})})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-frow`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-app-nnote`,children:`通知说明`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-field`,children:/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-app-nnote`,className:`st-inp`,value:m,onChange:e=>h(e.target.value),placeholder:`例如：SSL 证书到期前 7 天提醒`})})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`数据源与只写密钥`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,"aria-expanded":x,onClick:()=>S(e=>!e),children:x?`收起`:`添加数据源`})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)($,{icon:/* @__PURE__ */ (0,l.jsx)(Ft,{}),title:`同源只读代理`,pill:e.integrations.length>0?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[e.integrations.length,` 个来源`]}):void 0,desc:`密钥写入后任何接口和 Agent 工具都无法读回明文；代理仅放行 GET / HEAD`}),e.integrations.map(n=>{let r=`${t}/api/apps/${encodeURIComponent(e.id)}/integrations/${encodeURIComponent(n.name)}/proxy/`;return/* @__PURE__ */ (0,l.jsx)(Zt,{title:n.name,pill:n.key_set?/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`st-pill ok`,children:[`密钥 `,n.key_hint]}):/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:`无密钥`}),desc:`${n.base_url||`未填上游地址`} · Header ${n.auth_header} · 代理 ${r}`,right:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void M(r,`已复制只读代理前缀`),children:[/* @__PURE__ */ (0,l.jsx)(Bt,{}),`复制代理`]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,onClick:()=>void le(n.name),children:`删除`})]})},n.name)}),x&&/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void ce(e),className:`st-pform`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-name`,children:`名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-name`,className:`st-inp`,placeholder:`如 github`,value:C,onChange:e=>w(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-url`,children:`上游 Base URL`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-url`,className:`st-inp`,placeholder:`https://api.github.com`,value:T,onChange:e=>E(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-hdr`,children:`认证头名称`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-hdr`,className:`st-inp`,value:D,onChange:e=>O(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-pfx`,children:`认证前缀`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-pfx`,className:`st-inp`,value:ee,onChange:e=>te(e.target.value)})]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-fld st-wide`,children:[/* @__PURE__ */ (0,l.jsx)(`label`,{htmlFor:`hl-int-sec`,children:`密钥（只写不读，留空则保留原密钥）`}),/* @__PURE__ */ (0,l.jsx)(`input`,{id:`hl-int-sec`,className:`st-inp`,type:`password`,placeholder:`粘贴 API Key 或 Token`,value:ne,onChange:e=>re(e.target.value)})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-actions`,children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,children:`保存数据源`})})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`组件与快览`,right:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,onClick:()=>{K({settingsPage:null}),n(`请先调用 hearth_task_open(app_id="${e.id}", task="widget")，为「${e.name}」制作或更新实时组件卡片。`)},children:`让 Agent 做组件`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:e.widgets.length===0?/* @__PURE__ */ (0,l.jsx)($,{icon:/* @__PURE__ */ (0,l.jsx)(It,{}),title:`尚未配置组件`,desc:`点击右上角「让 Agent 做组件」即可生成模板卡或沙箱组件页`}):e.widgets.map(t=>/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-widget-head st-ro`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-sz-badge`,children:t.as_preview?`预览`:(t.sizes?.[0]||`M`).toUpperCase()}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sz-info`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sz-title`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:t.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-grid-size`,children:t.source===`template`?`模板卡`:`沙箱组件页`})]}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:t.as_preview?`空格快览专用交互页`:`支持尺寸：${(t.sizes||[]).join(` / `).toUpperCase()}`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,disabled:ae===t.name,onClick:async()=>{if(window.confirm(`确定移除组件「${t.name}」？`)){oe(t.name);try{await g.removeWidget(e.id,t.name),await X(),J(`已移除组件「${t.name}」`)}catch(e){J(`移除组件失败：${e instanceof Error?e.message:String(e)}`)}finally{oe(null)}}},children:`移除`})]},t.name))})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`通知接入`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-card`,children:[/* @__PURE__ */ (0,l.jsx)($,{icon:/* @__PURE__ */ (0,l.jsx)(jt,{}),title:`通知密钥`,pill:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-pill`,children:e.notify_key_hint||`已生成`}),desc:`POST ${t}/api/notify（Authorization: Bearer <notify_key>）`,right:/* @__PURE__ */ (0,l.jsx)(Xt,{children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-row`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void ue(),children:[/* @__PURE__ */ (0,l.jsx)(Wt,{}),`测试`]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>void A(),children:[/* @__PURE__ */ (0,l.jsx)(Ut,{}),`重新生成`]})]})})}),k&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-sub pad`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:`新通知密钥（仅展示这一次，关闭后无法找回）：`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-key-new`,style:{display:`flex`,alignItems:`center`,gap:10},children:[/* @__PURE__ */ (0,l.jsx)(`span`,{style:{flex:1},children:k}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>void M(k,`已复制新通知密钥`),children:[/* @__PURE__ */ (0,l.jsx)(Bt,{}),`复制`]})]})]})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`危险操作`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-danger-zone`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-tx`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-tt`,children:/* @__PURE__ */ (0,l.jsx)(`span`,{className:`st-nm`,children:`删除此网页`})}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:`同时清除该网页的静态托管文件、数据源密钥和历史通知，无法撤销。`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn danger`,onClick:()=>void j(),children:`删除网页`})]})})]})]})}function pn({remote:e,onStartAgentSession:t}){let[n,r]=(0,c.useState)(e.url||``),[i,a]=(0,c.useState)(!1),[o,s]=(0,c.useState)(null);(0,c.useEffect)(()=>{r(e.url||``)},[e.url]);let u=e.mode===`remote`&&!!e.url,d=async()=>{if(!n.trim())J(`请先填写正式版 Hearth 地址`);else{a(!0),s(null);try{let e=await g.testConnection(n.trim());s(`连接测试成功：${e.host_name}${e.version?` (${e.version})`:``}`)}catch(e){let t=e instanceof Error?e.message:String(e);s(`测试失败：${t}`),J(`测试失败：${t}`,4e3)}finally{a(!1)}}},f=async e=>{if(e.preventDefault(),!n.trim())J(`请填写正式版 Hearth 地址`);else{a(!0),s(null);try{let e=await g.connectRemote(n.trim());await X(),J(`已连接到正式版 Hearth（${e.host_name||e.url}）`)}catch(e){let t=e instanceof Error?e.message:String(e);s(`连接失败：${t}`),J(`连接失败：${t}`,4500)}finally{a(!1)}}},p=async()=>{a(!0);try{await g.disconnectRemote(),await X(),s(null),J(`已断开正式版连接，切回本机轻量模式`)}catch(e){J(`断开失败：${e instanceof Error?e.message:String(e)}`)}finally{a(!1)}};return/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-stack`,children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`运行模式`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsx)($,{icon:/* @__PURE__ */ (0,l.jsx)(Nt,{}),title:u?`已连接正式版 · ${e.host_name||e.url}`:`当前为本机轻量模式`,desc:u?`实时直连 ${e.url}${e.version?`（v${e.version}）`:``}，插件与正式版同时使用、修改实时互相同步。`:`数据保存在本机 $DSH_HOME/hearth，随 DSH 启停。连接已有正式版后，所有数据、排版、通知与 Bark 将直接与正式版实时同步。`,right:u?/* @__PURE__ */ (0,l.jsxs)(Xt,{children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn sm`,onClick:()=>window.open(e.url,`_blank`,`noopener,noreferrer`),children:[/* @__PURE__ */ (0,l.jsx)(Vt,{}),`打开正式版`]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm danger`,disabled:i,onClick:()=>void p(),children:`断开连接`})]}):/* @__PURE__ */ (0,l.jsx)(Xt,{children:/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm pri`,onClick:()=>{K({settingsPage:null}),t(`请阅读https://gethearth.pages.dev/，为我安装hearth正式版`)},children:`让 Agent 安装正式版`})})})})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{children:[/* @__PURE__ */ (0,l.jsx)(Q,{title:`连接已有正式版 Hearth`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-card`,children:/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void f(e),className:`st-sub pad`,style:{display:`flex`,flexDirection:`column`,gap:10},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`st-ds`,children:[`填写另一台设备（或本机）上已运行的正式版 Hearth 地址，如局域网 `,/* @__PURE__ */ (0,l.jsx)(`code`,{children:`http://192.168.1.10:7700`}),` 或 Tailscale `,/* @__PURE__ */ (0,l.jsx)(`code`,{children:`https://nas.tailnet.ts.net`}),`。`]}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-in`,placeholder:`http://192.168.1.10:7700 或 https://host.tailnet.ts.net`,value:n,onChange:e=>r(e.target.value)}),o&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`st-ds`,children:o}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn sm`,disabled:i,onClick:()=>void d(),children:`测试连接`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn sm pri`,disabled:i,children:u?`更新并重新连接`:`连接正式版`})]})]})}),/* @__PURE__ */ (0,l.jsx)($t,{children:`连接后插件仅读写正式版的桌面横向布局（desktop-horizontal），不会影响正式版里的手机或 iPad 独立布局；断开后本机原有数据仍完好保留。`})]})]})}const mn=[{id:`icon`,label:`图标`},{id:`s`,label:`S`},{id:`m`,label:`M`},{id:`l`,label:`L`},{id:`xl`,label:`XL`}];function hn({onStartAgentSession:e}){let t=q(e=>e.editing),n=q(e=>e.sidePanel);return!t||!n?null:/* @__PURE__ */ (0,l.jsxs)(`aside`,{className:`drawer`,role:`complementary`,"aria-label":n===`add`?`添加应用`:`外观`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`dr-head`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`dr-title`,children:n===`add`?`添加应用`:`外观`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`dr-close`,"aria-label":`关闭面板`,onClick:()=>K({sidePanel:null}),children:/* @__PURE__ */ (0,l.jsx)(At,{})})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`dr-body`,children:n===`add`?/* @__PURE__ */ (0,l.jsx)(gn,{onStartAgentSession:e}):/* @__PURE__ */ (0,l.jsx)(rn,{})})]})}function gn({onStartAgentSession:e}){let t=q(e=>e.apps),n=q(e=>e.remote),r=q(e=>e.editDraft)??[],[i,a]=(0,c.useState)(`link`),[o,s]=(0,c.useState)(``),[u,d]=(0,c.useState)(``),[f,p]=(0,c.useState)(``),[m,h]=(0,c.useState)(``),[_,v]=(0,c.useState)(`icon`),[y,b]=(0,c.useState)(``),[x,S]=(0,c.useState)(!1),C=new Set(r.filter(e=>e.kind===`app`&&e.app_id).map(e=>e.app_id)),w=t.filter(e=>!C.has(e.id)),T=n.mode===`local`&&!t.some(e=>e.id===`dsh-watch`),E=async()=>{S(!0);try{let e=await g.restoreBuiltinWatch();await X(),e.app&&D(e.app.id,e.app.size),J(`已恢复开箱内置应用「Agent 值守」`)}catch(e){J(`恢复失败：${e instanceof Error?e.message:String(e)}`)}finally{S(!1)}},D=(e,t)=>{let n=G().editDraft??[],r=M(e),i=r,a=2;for(;n.some(e=>e.key===i);)i=`${r}#${a++}`;tt([...n,{key:i,kind:`app`,app_id:e,size:t}])},O=async e=>{if(e.preventDefault(),i===`link`){if(!u.trim()){J(`请填写网页地址（URL）`);return}S(!0);try{let e=await g.addLinkApp({name:o.trim(),url:u.trim(),description:f.trim(),workdir:m.trim(),size:_});await X(),D(e.app.id,e.app.size),s(``),d(``),p(``),h(``),J(`已添加「${e.app.name}」到主屏`)}catch(e){J(`添加失败：${e instanceof Error?e.message:String(e)}`)}finally{S(!1)}}else{if(!o.trim()){J(`请填写网页名称`);return}S(!0);try{let e=await g.createApp({name:o.trim(),description:f.trim(),workdir:m.trim(),size:_,html:y.trim()||void 0});await X(),D(e.app.id,e.app.size),s(``),p(``),h(``),b(``),J(`已创建托管网页「${e.app.name}」`)}catch(e){J(`创建失败：${e instanceof Error?e.message:String(e)}`)}finally{S(!1)}}},ee=e=>{let t=G().editDraft??[];tt(_e(t,de(),e,t.length)),J(`已添加 ${e===`icon`?`1×1`:`2×2`} 留白块`)};return/* @__PURE__ */ (0,l.jsxs)(`div`,{children:[/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`手动添加网页`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`添加方式`,style:{marginBottom:10},children:[/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":i===`link`,onClick:()=>a(`link`),children:`本机 / 外部网址`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":i===`static`,onClick:()=>a(`static`),children:`新建托管静态页`})]}),/* @__PURE__ */ (0,l.jsxs)(`form`,{onSubmit:e=>void O(e),style:{display:`flex`,flexDirection:`column`,gap:8},children:[/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:i===`link`?`网页名称（留空默认取域名）`:`网页名称（必填）`,value:o,onChange:e=>s(e.target.value),maxLength:80}),i===`link`&&/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`网址，如 http://127.0.0.1:8080 或 https://...`,value:u,onChange:e=>d(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`简短描述（可选）`,value:f,onChange:e=>p(e.target.value)}),/* @__PURE__ */ (0,l.jsx)(`input`,{className:`st-inp`,placeholder:`源码目录 workdir（可选，供 Agent 后续修改）`,value:m,onChange:e=>h(e.target.value)}),i===`static`&&/* @__PURE__ */ (0,l.jsx)(`textarea`,{className:`st-inp`,placeholder:`初始 HTML（可选，留空生成默认页）`,value:y,onChange:e=>b(e.target.value)}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{marginTop:2},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-label`,children:`初始尺寸`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pn-seg`,role:`radiogroup`,"aria-label":`初始尺寸`,children:mn.map(e=>/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":_===e.id,onClick:()=>v(e.id),children:e.label},e.id))})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`submit`,className:`btn pri`,disabled:x,style:{justifyContent:`center`,marginTop:4},children:x?`正在添加…`:i===`link`?`添加到主屏`:`创建并摆上主屏`})]})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`让 Agent 帮我开发`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 8px`},children:`直接唤起 DSH 对话，由 Agent 编写静态网页、挂接实时组件并摆上主屏。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,style:{width:`100%`,justifyContent:`center`},onClick:()=>e(Qe),children:`让 Agent 建网页 / 组件`})]}),T&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`开箱内置应用`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 8px`},children:`Agent 值守：盯紧在跑的 DSH 会话，只在等你审批或回复时提醒，处理完自动清除红点。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,disabled:x,style:{width:`100%`,justifyContent:`center`},onClick:()=>void E(),children:`恢复「Agent 值守」到主屏`})]}),/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`留白占位块`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`lib-spacers`,children:[/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item lib-sp`,onClick:()=>ee(`icon`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-sw lib-sw-1`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:`1×1 留白`})]}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item lib-sp`,onClick:()=>ee(`s`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-sw lib-sw-2`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:`2×2 留白`})]})]})]}),w.length>0&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`add-h`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{children:`已移出主屏`}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`cnt`,children:w.length})]}),/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`lib-list`,children:w.map(e=>/* @__PURE__ */ (0,l.jsx)(`li`,{children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item`,onClick:()=>D(e.id,e.size),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-logo`,style:{background:`var(--card-2)`,fontSize:11,fontWeight:600},children:e.name.slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-act`,children:`+ 放回`})]})},e.id))})]}),t.length>0&&w.length<t.length&&/* @__PURE__ */ (0,l.jsxs)(`section`,{className:`add-sec`,style:{borderTop:`1px solid var(--line-2)`,paddingTop:12},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`add-h`,children:`我的应用`}),/* @__PURE__ */ (0,l.jsx)(`p`,{className:`lib-hint`,style:{margin:`0 2px 6px`},children:`同一网页可同时放一个图标块和一张实时数据卡。`}),/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`lib-list`,children:t.filter(e=>C.has(e.id)).map(e=>/* @__PURE__ */ (0,l.jsx)(`li`,{children:/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`lib-item`,onClick:()=>D(e.id,`icon`),children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-logo`,style:{background:`var(--card-2)`,fontSize:11,fontWeight:600},children:e.name.slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-name`,children:e.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`lib-act`,children:`+ 副本`})]})},e.id))})]})]})}const _n=[{size:`icon`,label:`图标`},{size:`s`,label:`S`},{size:`m`,label:`M`},{size:`l`,label:`L`},{size:`xl`,label:`XL`}];let vn=!1;function yn(e){let t=Math.max(0,Math.floor((Date.now()-e)/1e3));return t<60?`刚刚`:t<3600?`${Math.floor(t/60)} 分钟前`:t<86400?`${Math.floor(t/3600)} 小时前`:new Date(e).toLocaleDateString(`zh-CN`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}function bn({mode:e,onStartAgentSession:t}){let n=q(e=>e.apps),r=q(e=>e.theme),i=q(e=>e.localBaseUrl),a=q(e=>e.contextMenu),o=q(e=>e.editing),s=q(e=>e.editDraft),u=q(e=>e.layout),d=q(e=>e.previewAppId),f=q(e=>e.bellOpen),p=q(e=>e.bellSeenAtOpen),m=q(e=>e.notifications),h=q(e=>e.unread),_=q(e=>e.dnd),v=q(e=>e.barkDevices),y=q(e=>e.toast),b=q(e=>e.themeNotice);(0,c.useEffect)(()=>{b!==`band_rows`||vn||(vn=!0,J(`横向行数已随升级改为「自适应」：常规高度显示 6 行。要固定行数请到 设置 › 通用与外观 › 横向行数`,7e3))},[b]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{e.target?.closest(`.hearth-root .menu`)||K({contextMenu:null})};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)},[a]),(0,c.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;t?.closest(`.hearth-root .bell`)||t?.closest(`[data-bell-toggle]`)||K({bellOpen:!1})};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)},[f]);let x=a&&n.find(e=>e.id===a.appId)||null,S=(a?(o?s??[]:u?.items??[]).find(e=>e.key===a.itemKey)??null:null)?.size??x?.size??`icon`,C=d&&n.find(e=>e.id===d)||null,w=C?Tt(C):null,T=async(e,t)=>{if(K({contextMenu:null}),o){let e=a?.itemKey;if(!e)return;tt(Se(G().editDraft??[],e,t,Et(),!1))}else try{await g.updateApp(e,{size:t}),await X()}catch(e){J(`切换尺寸失败：${e instanceof Error?e.message:String(e)}`)}},E=(e,n)=>{K({contextMenu:null,previewAppId:null}),t(`请先调用 hearth_task_open(app_id="${e}", task="widget")，了解「${n}」的档案和数据源后，为它设计并发布一张实时组件卡片（hearth_widget_set，支持合适的 s/m/l/xl 尺寸）。`)},D=async(e,t)=>{if(K({contextMenu:null}),window.confirm(`确定删除「${t}」？它的静态托管文件、数据源密钥和通知记录会一并清除。`))try{await g.deleteApp(e),await X(),J(`已删除「${t}」`)}catch(e){J(`删除失败：${e instanceof Error?e.message:String(e)}`)}},O=async()=>{try{let e=m.reduce((e,t)=>Math.max(e,t.id),0);await g.markSeen(e),await st()}catch(e){J(`标记已读失败：${e instanceof Error?e.message:String(e)}`)}};return/* @__PURE__ */ (0,l.jsxs)(l.Fragment,{children:[a&&x&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`menu`,role:`menu`,style:{position:`absolute`,left:Math.max(12,Math.min(a.x,Math.max(12,a.maxW-260))),top:Math.max(12,Math.min(a.y,Math.max(12,a.maxH-340)))},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`hd`,children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`hd-logo`,children:/* @__PURE__ */ (0,l.jsx)(`div`,{className:`mg`,style:{"--mg-bg-l":x.glyph?.bgLight||`#E8EEF9`,"--mg-fg-l":x.glyph?.fgLight||`#2F6FEB`,"--mg-bg-d":x.glyph?.bgDark||`#23324D`,"--mg-fg-d":x.glyph?.fgDark||`#82B1FF`},children:(x.name||x.id).trim().slice(0,2).toUpperCase()})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`hd-text`,children:[/* @__PURE__ */ (0,l.jsx)(`b`,{children:x.name}),/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[x.id,` · `,S.toUpperCase()]})]})]}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`sz-label`,children:`显示为`}),/* @__PURE__ */ (0,l.jsx)(`div`,{className:`sizes`,role:`group`,"aria-label":`切换卡片尺寸`,children:_n.map(({size:e,label:t})=>{let n=e===`icon`||(x.widgets||[]).some(t=>!t.as_preview&&t.sizes?.includes(e)),r=[S===e?`on`:``,n?``:`missing`].filter(Boolean).join(` `)||void 0;return/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:r,title:n?`显示为 ${t}`:`切换为 ${t}（尚未配该尺寸组件）`,onClick:()=>void T(x.id,e),children:t},e)})}),/* @__PURE__ */ (0,l.jsx)(`hr`,{}),!o&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>{K({contextMenu:null}),et(null)},children:[`编辑主屏`,/* @__PURE__ */ (0,l.jsx)(`span`,{className:`r`,children:`拖拽排版`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>{K({contextMenu:null}),dt(x)},children:`在系统浏览器打开`}),!o&&/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>K({contextMenu:null,previewAppId:x.id}),children:[`空格快览`,/* @__PURE__ */ (0,l.jsx)(`span`,{className:`r`,children:`Space`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>E(x.id,x.name),children:`让 Agent 做组件`}),/* @__PURE__ */ (0,l.jsx)(`hr`,{}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi`,style:{width:`100%`},onClick:()=>K({contextMenu:null,settingsPage:{kind:`app`,appId:x.id}}),children:`网页设置（数据源 / 通知）`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`mi danger`,style:{width:`100%`},onClick:()=>void D(x.id,x.name),children:`删除网页`})]}),f&&/* @__PURE__ */ (0,l.jsxs)(`aside`,{className:`bell`,role:`dialog`,"aria-label":`通知中心`,"data-hearth-notif-drawer":`true`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-head`,children:[/* @__PURE__ */ (0,l.jsxs)(`b`,{children:[`通知中心 `,h>0?`(${h})`:``]}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[h>0&&/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>void O(),children:`全部已读`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>K({bellOpen:!1,settingsPage:{kind:`notify`}}),children:`Bark / 免打扰`})]})]}),v.length===0&&/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-warn`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`dot`,"aria-hidden":`true`}),/* @__PURE__ */ (0,l.jsx)(`span`,{children:`尚未配置 Bark 设备，通知目前仅保留在站内中心。`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>K({bellOpen:!1,settingsPage:{kind:`notify`}}),children:`去配置`})]}),_.enabled&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-warn`,style:{marginTop:0},children:/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[`免打扰已启用（`,_.windows.map(e=>`${e.start}–${e.end}`).join(`、`)||`未设时段`,`），时段内不推送 Bark。`]})}),m.length===0?/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-empty`,children:`暂无通知记录`}):/* @__PURE__ */ (0,l.jsx)(`ul`,{className:`bell-list`,children:m.map(e=>{let t=n.find(t=>t.id===e.app_id),r=(e.bark||[]).filter(e=>e.ok).length,i=(e.bark||[]).filter(e=>!e.ok),a=i.length,o=i.map(e=>`${e.device}: ${e.error||`失败`}`).join(`；`),s=()=>{e.unread&&g.markSeen(e.id).then(()=>st()).catch(()=>{}),e.url?window.open(e.url,`_blank`,`noopener,noreferrer`):t&&dt(t)};return/* @__PURE__ */ (0,l.jsxs)(`li`,{className:`bell-row`,role:`button`,tabIndex:0,onClick:s,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),s())},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{width:28,height:28,borderRadius:8,background:`var(--card-2)`,display:`grid`,placeItems:`center`,fontSize:11,fontWeight:600,color:`var(--t2)`},children:(e.app_name||e.app_id).slice(0,2).toUpperCase()}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{minWidth:0},children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-t`,children:[(e.unread||e.id>p)&&/* @__PURE__ */ (0,l.jsx)(`span`,{className:`new`,"aria-label":`新通知`}),/* @__PURE__ */ (0,l.jsx)(`span`,{style:{fontWeight:600,overflow:`hidden`,textOverflow:`ellipsis`},children:e.title})]}),e.body&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`bell-b`,children:e.body}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`bell-m`,children:[/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[e.app_name,` · `,yn(e.created_at)]}),e.suppressed_dnd&&/* @__PURE__ */ (0,l.jsx)(`span`,{children:` · 免打扰静默`}),e.suppressed_muted&&/* @__PURE__ */ (0,l.jsx)(`span`,{children:` · 已静音`}),r>0&&/* @__PURE__ */ (0,l.jsxs)(`span`,{children:[` · Bark 已推(`,r,`)`]}),a>0&&/* @__PURE__ */ (0,l.jsxs)(`span`,{className:`bad`,title:o,children:[` · Bark 失败(`,a,`)`]})]})]})]},e.id)})})]}),C&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pvx-scrim`,"data-hearth-preview-modal":`true`,style:{position:`absolute`,inset:0,display:`grid`,placeItems:`center`},onClick:()=>{K({previewAppId:null}),document.querySelector(`[data-hearth-root]`)?.focus({preventScroll:!0})},children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx pv`,role:`dialog`,"aria-modal":`true`,"aria-label":`${C.name} 快速预览`,style:{position:`relative`,width:`min(720px, calc(100% - 48px))`,height:`min(520px, calc(100% - 48px))`},onClick:e=>e.stopPropagation(),children:[/* @__PURE__ */ (0,l.jsx)(`div`,{className:`pvx-page`,children:w?/* @__PURE__ */ (0,l.jsx)(Dt,{app:C,decl:w.decl,size:w.size,mode:e,themeVersion:r?.version??1,localBaseUrl:i,interactive:!0}):/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{padding:28,display:`flex`,flexDirection:`column`,gap:10},children:[/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:18,fontWeight:600},children:C.name}),/* @__PURE__ */ (0,l.jsx)(`div`,{style:{fontSize:13,color:`var(--t2)`,lineHeight:1.6},children:C.description||`该网页尚未配置组件或快览页。`}),/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{fontSize:12,color:`var(--t3)`},children:[`地址：`,C.local_url]}),C.workdir&&/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{fontSize:12,color:`var(--t3)`},children:[`源码目录：`,C.workdir]})]})}),/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx-bar`,children:[/* @__PURE__ */ (0,l.jsxs)(`div`,{className:`pvx-ttl`,children:[/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-mini`,children:C.name.slice(0,1).toUpperCase()}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-name`,children:C.name}),/* @__PURE__ */ (0,l.jsx)(`span`,{className:`pvx-tag`,children:w?w.decl.as_preview?`快览页`:w.size.toUpperCase():`信息名片`})]}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>E(C.id,C.name),children:`让 Agent 优化组件`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn`,onClick:()=>K({previewAppId:null,settingsPage:{kind:`app`,appId:C.id}}),children:`设置`}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,className:`btn pri`,onClick:()=>dt(C),children:`在浏览器打开`}),/* @__PURE__ */ (0,l.jsxs)(`button`,{type:`button`,className:`btn`,onClick:()=>{K({previewAppId:null}),document.querySelector(`[data-hearth-root]`)?.focus({preventScroll:!0})},children:[`关闭 `,/* @__PURE__ */ (0,l.jsx)(`kbd`,{children:`Esc`})]})]})]})}),y&&/* @__PURE__ */ (0,l.jsx)(`div`,{className:`toast`,role:`status`,"aria-live":`polite`,style:{position:`absolute`},children:/* @__PURE__ */ (0,l.jsx)(`span`,{children:y.text})})]})}const xn=`dsh-hearth`;var Sn=class extends c.Component{state={err:null};static getDerivedStateFromError(e){return{err:e instanceof Error?e.message:String(e)}}render(){return this.state.err?/* @__PURE__ */ (0,l.jsxs)(`div`,{style:{padding:32,fontFamily:`system-ui, sans-serif`},children:[/* @__PURE__ */ (0,l.jsx)(`h2`,{style:{fontSize:16,marginBottom:8},children:`DSH Hearth 渲染异常`}),/* @__PURE__ */ (0,l.jsx)(`p`,{style:{fontSize:13,opacity:.75,marginBottom:14},children:this.state.err}),/* @__PURE__ */ (0,l.jsx)(`button`,{type:`button`,onClick:()=>this.setState({err:null}),children:`重新加载主屏`})]}):this.props.children}};function Cn(){return/* @__PURE__ */ (0,l.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,"aria-hidden":`true`,children:[/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinejoin:`round`}),/* @__PURE__ */ (0,l.jsx)(`path`,{d:`M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z`,fill:`#D9581A`})]})}function wn({wide:e=!0}){let t=q(e=>e.unread);return t<=0?null:e?/* @__PURE__ */ (0,l.jsx)(`span`,{"data-hearth-sidebar-badge":`true`,"aria-label":`${t} 条未读通知`,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,minWidth:18,height:18,padding:`0 5px`,borderRadius:9,fontSize:11,fontWeight:600,background:`var(--dsw-alias-state-error-primary, #D03833)`,color:`#FFFFFF`,lineHeight:1},children:t>99?`99+`:t}):/* @__PURE__ */ (0,l.jsx)(`span`,{"data-hearth-sidebar-badge":`true`,"aria-label":`${t} 条未读通知`,style:{display:`block`,width:7,height:7,borderRadius:`50%`,background:`var(--dsw-alias-state-error-primary, #D03833)`}})}function Tn({onStartAgentSession:e,onOpenSession:t,useTheme:n}){let r=(0,c.useRef)(null),i=q(e=>e.theme),a=q(e=>e.editing),o=q(e=>e.sidePanel),s=n?n(e=>(e?.active?.colorScheme??e?.resolved)===`dark`):!1;(0,c.useEffect)(()=>{lt();let e=requestAnimationFrame(()=>{r.current?.focus({preventScroll:!0})});return()=>cancelAnimationFrame(e)},[]);let d=i?u(i.params.mode,s):s?`dark`:`light`;return(0,c.useLayoutEffect)(()=>{let e=r.current;e&&i&&(f(e,i,s,[]),e.dataset.device=`desktop`)},[i,s]),(0,c.useEffect)(()=>{let e=async e=>{let n=e.data;if(!n||typeof n!=`object`||n.type!==`hearth-watch:action`)return;let i=G(),a=String(n.action||``),o=n.payload&&typeof n.payload==`object`?n.payload:{},s=t=>{let n=r.current?.querySelector(t);return n&&e.source===n.contentWindow?n:null},c=i.previewAppId===`dsh-watch`?s(`[data-hearth-preview-modal] iframe`):null,l=c?null:s(`[data-hearth-tile="dsh-watch"] iframe`),u=c||l;if(!u||!c&&a!==`snapshot`)return;let d=typeof n.reqId==`string`?n.reqId:``,f=(t,n)=>{if(d&&e.source)try{e.source.postMessage({type:`hearth-watch:rpc-result`,reqId:d,ok:t,data:n},`*`)}catch{}},p=(()=>{try{return new URL(u.src,window.location.href).pathname}catch{return``}})();if(/^\/w\/dsh-watch\/(preview|main)$/.test(p)){if(a===`snapshot`)try{f(!0,await g.watchSnapshot())}catch(e){f(!1,{message:e instanceof Error?e.message:String(e)})}else if(a===`open-session`){let e=typeof o.sessionId==`string`?o.sessionId.trim():``;e&&t?(K({previewAppId:null}),t(e),f(!0,{opened:e})):f(!1)}else if(a===`open-notify-settings`)K({previewAppId:null,settingsPage:{kind:`notify`}}),f(!0,{opened:`notify`});else if(a===`update-rules`)try{f(!0,await g.updateWatchRules(o))}catch(e){f(!1,{message:e instanceof Error?e.message:String(e)})}else if(a===`test-notify`)try{f(!0,await g.testWatchNotify())}catch(e){f(!1,{message:e instanceof Error?e.message:String(e)})}}};return window.addEventListener(`message`,e),()=>window.removeEventListener(`message`,e)},[t]),(0,c.useEffect)(()=>{let e=e=>{let t=G();if(e.code===`Escape`){t.contextMenu?(K({contextMenu:null}),e.preventDefault()):t.previewAppId?(K({previewAppId:null}),e.preventDefault(),r.current?.focus({preventScroll:!0})):t.bellOpen?(K({bellOpen:!1}),e.preventDefault()):t.settingsPage&&(K({settingsPage:null}),e.preventDefault());return}if(t.settingsPage||t.bellOpen||t.contextMenu)return;let n=r.current;if(!n||n.offsetParent===null)return;if(t.editing){(e.metaKey||e.ctrlKey)&&e.code===`KeyZ`&&!e.altKey&&(e.preventDefault(),e.shiftKey?rt():nt());return}let i=e.target,a=i?.tagName;if(a===`INPUT`||a===`TEXTAREA`||a===`SELECT`||i?.isContentEditable)return;let o=!!(i&&n.contains(i));if(!o||a!==`BUTTON`&&a!==`A`&&a!==`SUMMARY`){if(e.key===`/`&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!t.previewAppId){let t=n.querySelector(`[data-hearth-search]`);if(t){e.preventDefault(),t.focus();return}}if((e.code===`ArrowRight`||e.code===`ArrowLeft`)&&!t.previewAppId&&t.apps.length>0){if(!o&&i!==document.body&&!i?.closest(`aside, nav, [role="navigation"]`))return;e.preventDefault();let n=t.apps.findIndex(e=>e.id===t.selectedKey),r=n<0?0:(n+(e.code===`ArrowRight`?1:-1)+t.apps.length)%t.apps.length;K({selectedKey:t.apps[r].id})}else if(e.code===`Space`&&t.apps.length>0){let n=(t.selectedKey?t.apps.find(e=>e.id===t.selectedKey):null)||t.apps[0];if(n){e.preventDefault(),e.stopPropagation();let i=t.previewAppId===n.id;K({selectedKey:n.id,previewAppId:i?null:n.id}),i&&r.current?.focus({preventScroll:!0})}}}};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{(e.metaKey||e.ctrlKey)&&e.code===`Enter`&&(e.preventDefault(),at())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),(0,c.useEffect)(()=>{if(!a)return;let e=e=>{if(e.code!==`Escape`)return;let t=G();t.settingsPage||t.bellOpen||t.contextMenu||t.previewAppId||(e.preventDefault(),e.stopPropagation(),t.sidePanel?K({sidePanel:null}):ot())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]),/* @__PURE__ */ (0,l.jsx)(Sn,{children:/* @__PURE__ */ (0,l.jsx)(`div`,{ref:r,className:`hearth-root`,"data-hearth-root":`true`,tabIndex:-1,children:/* @__PURE__ */ (0,l.jsxs)(`div`,{className:a?`app editing`:`app`,"data-panel":a&&o?`side`:void 0,"data-side":`right`,children:[/* @__PURE__ */ (0,l.jsx)(kt,{mode:d,onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(hn,{onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(bn,{mode:d,onStartAgentSession:e}),/* @__PURE__ */ (0,l.jsx)(ln,{onStartAgentSession:e})]})})})}const En=[`slots`,`uiWorkspace`];function Dn(e){e.effect(()=>{let e=document.createElement(`style`);return e.dataset.hearthLiteStyle=`true`,e.textContent=`/* === src/design/base.css === */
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
.hearth-root .capn{font-size:13px;color:var(--t2);margin-top:6px}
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
`,document.head.appendChild(e),lt(),()=>{e.remove(),ut()}},`dsh-hearth: stylesheet and realtime sync`);let t=t=>{e.uiWorkspace.startSession(void 0,{prompt:t,whenDraftExists:`append`})},n=t=>{typeof e.uiWorkspace.openSession==`function`&&e.uiWorkspace.openSession(t)};e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:xn,order:15,label:`Hearth`},Cn)),e.slots.inject(`sidebar.panellist.trailing`,()=>e.slots.register({name:`sidebar.panellist.trailing`,id:xn},wn)),e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:xn,inject:()=>({onStartAgentSession:t,onOpenSession:n})},Tn))}exports.apply=Dn,exports.inject=En;
return module.exports;}});
