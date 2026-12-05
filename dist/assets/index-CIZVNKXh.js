var Ih=Object.defineProperty;var Uh=(i,t,e)=>t in i?Ih(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var De=(i,t,e)=>Uh(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function F(i,t={},...e){const n=document.createElement(i);for(const[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?n.className=String(r):s==="html"?n.innerHTML=String(r):s==="text"?n.textContent=String(r):s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2).toLowerCase(),r):s==="style"&&typeof r=="object"?Object.assign(n.style,r):s in n&&typeof r!="string"?n[s]=r:n.setAttribute(s,String(r)));for(const s of e)s==null||s===!1||n.appendChild(typeof s=="string"||typeof s=="number"?document.createTextNode(String(s)):s);return n}const Ts=[{id:"start",no:"开篇",title:"与同学们谈地理",page:1,tint:"#c2714f",sections:["first-class"]},{id:"ch1",no:"第一章",title:"地球",page:5,tint:"#2f6f6a",sections:["ch1-1","ch1-2","ch1-3"]},{id:"ch2",no:"第二章",title:"地图",page:27,tint:"#8a7a4e",sections:["ch2-1","ch2-2","ch2-3"]},{id:"campus",no:"跨学科主题学习",title:"美化校园",page:41,tint:"#7f9a6a",sections:["campus"],theme:!0},{id:"ch3",no:"第三章",title:"陆地和海洋",page:43,tint:"#3a6f8a",sections:["ch3-1","ch3-2","ch3-3"]},{id:"ch4",no:"第四章",title:"天气与气候",page:65,tint:"#7a86a8",sections:["ch4-1","ch4-2","ch4-3","ch4-4"]},{id:"ch5",no:"第五章",title:"居民与文化",page:91,tint:"#a8674f",sections:["ch5-1","ch5-2","ch5-3"]},{id:"ch6",no:"第六章",title:"发展与合作",page:109,tint:"#5c6b7a",sections:["ch6"]},{id:"food",no:"跨学科主题学习",title:"探索外来食料作物传播史",page:117,tint:"#a8823c",sections:["food"],theme:!0},{id:"appendix",no:"附录",title:"读图工具页",page:120,tint:"#6b6154",sections:["appendix"]}];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bo="180",Nh=0,dl=1,Fh=2,Oc=1,kc=2,Bn=3,oi=0,Xe=1,ke=2,si=0,Qi=1,Wa=2,fl=3,ul=4,Oh=5,Si=100,kh=101,zh=102,Bh=103,Hh=104,Gh=200,Vh=201,Wh=202,Xh=203,Xa=204,$a=205,$h=206,qh=207,Yh=208,Kh=209,Zh=210,jh=211,Jh=212,Qh=213,td=214,qa=0,Ya=1,Ka=2,ns=3,Za=4,ja=5,Ja=6,Qa=7,zc=0,ed=1,nd=2,ri=0,id=1,sd=2,rd=3,ad=4,od=5,ld=6,cd=7,Bc=300,is=301,ss=302,to=303,eo=304,Hr=306,no=1e3,Ei=1001,io=1002,_n=1003,hd=1004,Gs=1005,An=1006,Kr=1007,Ti=1008,Rn=1009,Hc=1010,Gc=1011,As=1012,Ho=1013,Ci=1014,Wn=1015,Us=1016,Go=1017,Vo=1018,Cs=1020,Vc=35902,Wc=35899,Xc=1021,$c=1022,gn=1023,Rs=1026,Ps=1027,qc=1028,Wo=1029,Yc=1030,Xo=1031,$o=1033,wr=33776,Er=33777,Tr=33778,Ar=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,fo=37808,uo=37809,po=37810,mo=37811,go=37812,_o=37813,vo=37814,xo=37815,yo=37816,Mo=37817,So=37818,bo=37819,wo=37820,Eo=37821,To=36492,Ao=36494,Co=36495,Ro=36283,Po=36284,Lo=36285,Do=36286,dd=3200,fd=3201,Kc=0,ud=1,ii="",Ue="srgb",rs="srgb-linear",Pr="linear",pe="srgb",Li=7680,pl=519,pd=512,md=513,gd=514,Zc=515,_d=516,vd=517,xd=518,yd=519,Io=35044,ml="300 es",Cn=2e3,Lr=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zr=Math.PI/180,Uo=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Md(i,t){return(i%t+t)%t}function jr(i,t,e){return(1-e)*i+e*t}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],f=n[s+1],g=n[s+2],y=n[s+3];const x=r[a+0],M=r[a+1],T=r[a+2],b=r[a+3];if(o===0){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(o===1){t[e+0]=x,t[e+1]=M,t[e+2]=T,t[e+3]=b;return}if(y!==b||c!==x||f!==M||g!==T){let h=1-o;const l=c*x+f*M+g*T+y*b,_=l>=0?1:-1,E=1-l*l;if(E>Number.EPSILON){const w=Math.sqrt(E),S=Math.atan2(w,l*_);h=Math.sin(h*S)/w,o=Math.sin(o*S)/w}const u=o*_;if(c=c*h+x*u,f=f*h+M*u,g=g*h+T*u,y=y*h+b*u,h===1-o){const w=1/Math.sqrt(c*c+f*f+g*g+y*y);c*=w,f*=w,g*=w,y*=w}}t[e]=c,t[e+1]=f,t[e+2]=g,t[e+3]=y}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],f=n[s+2],g=n[s+3],y=r[a],x=r[a+1],M=r[a+2],T=r[a+3];return t[e]=o*T+g*y+c*M-f*x,t[e+1]=c*T+g*x+f*y-o*M,t[e+2]=f*T+g*M+o*x-c*y,t[e+3]=g*T-o*y-c*x-f*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,f=o(n/2),g=o(s/2),y=o(r/2),x=c(n/2),M=c(s/2),T=c(r/2);switch(a){case"XYZ":this._x=x*g*y+f*M*T,this._y=f*M*y-x*g*T,this._z=f*g*T+x*M*y,this._w=f*g*y-x*M*T;break;case"YXZ":this._x=x*g*y+f*M*T,this._y=f*M*y-x*g*T,this._z=f*g*T-x*M*y,this._w=f*g*y+x*M*T;break;case"ZXY":this._x=x*g*y-f*M*T,this._y=f*M*y+x*g*T,this._z=f*g*T+x*M*y,this._w=f*g*y-x*M*T;break;case"ZYX":this._x=x*g*y-f*M*T,this._y=f*M*y+x*g*T,this._z=f*g*T-x*M*y,this._w=f*g*y+x*M*T;break;case"YZX":this._x=x*g*y+f*M*T,this._y=f*M*y+x*g*T,this._z=f*g*T-x*M*y,this._w=f*g*y-x*M*T;break;case"XZY":this._x=x*g*y-f*M*T,this._y=f*M*y-x*g*T,this._z=f*g*T+x*M*y,this._w=f*g*y+x*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],f=e[2],g=e[6],y=e[10],x=n+o+y;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(g-c)*M,this._y=(r-f)*M,this._z=(a-s)*M}else if(n>o&&n>y){const M=2*Math.sqrt(1+n-o-y);this._w=(g-c)/M,this._x=.25*M,this._y=(s+a)/M,this._z=(r+f)/M}else if(o>y){const M=2*Math.sqrt(1+o-n-y);this._w=(r-f)/M,this._x=(s+a)/M,this._y=.25*M,this._z=(c+g)/M}else{const M=2*Math.sqrt(1+y-n-o);this._w=(a-s)/M,this._x=(r+f)/M,this._y=(c+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,f=e._z,g=e._w;return this._x=n*g+a*o+s*f-r*c,this._y=s*g+a*c+r*o-n*f,this._z=r*g+a*f+n*c-s*o,this._w=a*g-n*o-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const M=1-e;return this._w=M*a+e*this._w,this._x=M*n+e*this._x,this._y=M*s+e*this._y,this._z=M*r+e*this._z,this.normalize(),this}const f=Math.sqrt(c),g=Math.atan2(f,o),y=Math.sin((1-e)*g)/f,x=Math.sin(e*g)/f;return this._w=a*y+this._w*x,this._x=n*y+this._x*x,this._y=s*y+this._y*x,this._z=r*y+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,f=2*(a*s-o*n),g=2*(o*e-r*s),y=2*(r*n-a*e);return this.x=e+c*f+a*y-o*g,this.y=n+c*g+o*f-r*y,this.z=s+c*y+r*g-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jr.copy(this).projectOnVector(t),this.sub(Jr)}reflect(t){return this.sub(Jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new H,gl=new Ns;class Jt{constructor(t,e,n,s,r,a,o,c,f){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,f)}set(t,e,n,s,r,a,o,c,f){const g=this.elements;return g[0]=t,g[1]=s,g[2]=o,g[3]=e,g[4]=r,g[5]=c,g[6]=n,g[7]=a,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],f=n[1],g=n[4],y=n[7],x=n[2],M=n[5],T=n[8],b=s[0],h=s[3],l=s[6],_=s[1],E=s[4],u=s[7],w=s[2],S=s[5],d=s[8];return r[0]=a*b+o*_+c*w,r[3]=a*h+o*E+c*S,r[6]=a*l+o*u+c*d,r[1]=f*b+g*_+y*w,r[4]=f*h+g*E+y*S,r[7]=f*l+g*u+y*d,r[2]=x*b+M*_+T*w,r[5]=x*h+M*E+T*S,r[8]=x*l+M*u+T*d,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],f=t[7],g=t[8];return e*a*g-e*o*f-n*r*g+n*o*c+s*r*f-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],f=t[7],g=t[8],y=g*a-o*f,x=o*c-g*r,M=f*r-a*c,T=e*y+n*x+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=y*b,t[1]=(s*f-g*n)*b,t[2]=(o*n-s*a)*b,t[3]=x*b,t[4]=(g*e-s*c)*b,t[5]=(s*r-o*e)*b,t[6]=M*b,t[7]=(n*c-f*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),f=Math.sin(r);return this.set(n*c,n*f,-n*(c*a+f*o)+a+t,-s*f,s*c,-s*(-f*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new Jt;function jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=Dr("canvas");return i.style.display="block",i}const _l={};function Ls(i){i in _l||(_l[i]=!0,console.warn(i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}const ae=wd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class Ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Di===void 0&&(Di=Dr("canvas")),Di.width=t.width,Di.height=t.height;const s=Di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Td=0;class qo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ta(s[a].image)):r.push(ta(s[a]))}else r=ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ta(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const ea=new H;class $e extends ls{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Ei,s=Ei,r=An,a=Ti,o=gn,c=Rn,f=$e.DEFAULT_ANISOTROPY,g=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ai(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Bc;$e.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,f=c[0],g=c[4],y=c[8],x=c[1],M=c[5],T=c[9],b=c[2],h=c[6],l=c[10];if(Math.abs(g-x)<.01&&Math.abs(y-b)<.01&&Math.abs(T-h)<.01){if(Math.abs(g+x)<.1&&Math.abs(y+b)<.1&&Math.abs(T+h)<.1&&Math.abs(f+M+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(f+1)/2,u=(M+1)/2,w=(l+1)/2,S=(g+x)/4,d=(y+b)/4,v=(T+h)/4;return E>u&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=d/n):u>w?u<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(u),n=S/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=d/r,s=v/r),this.set(n,s,r,e),this}let _=Math.sqrt((h-T)*(h-T)+(y-b)*(y-b)+(x-g)*(x-g));return Math.abs(_)<.001&&(_=1),this.x=(h-T)/_,this.y=(y-b)/_,this.z=(x-g)/_,this.w=Math.acos((f+M+l-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new $e(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new qo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends Cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jc extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rd extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fs{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),Ws.subVectors(this.max,fs),Ii.subVectors(t.a,fs),Ui.subVectors(t.b,fs),Ni.subVectors(t.c,fs),Yn.subVectors(Ui,Ii),Kn.subVectors(Ni,Ui),fi.subVectors(Ii,Ni);let e=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-fi.z,fi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,fi.z,0,-fi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-fi.y,fi.x,0];return!na(e,Ii,Ui,Ni,Ws)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Ii,Ui,Ni,Ws))?!1:(Xs.crossVectors(Yn,Kn),e=[Xs.x,Xs.y,Xs.z],na(e,Ii,Ui,Ni,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const In=[new H,new H,new H,new H,new H,new H,new H,new H],dn=new H,Vs=new Fs,Ii=new H,Ui=new H,Ni=new H,Yn=new H,Kn=new H,fi=new H,fs=new H,Ws=new H,Xs=new H,ui=new H;function na(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);const o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=t.dot(ui),f=e.dot(ui),g=n.dot(ui);if(Math.max(-Math.max(c,f,g),Math.min(c,f,g))>o)return!1}return!0}const Pd=new Fs,us=new H,ia=new H;class Os{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(ia)),this.expandByPoint(us.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Un=new H,sa=new H,$s=new H,Zn=new H,ra=new H,qs=new H,aa=new H;class Gr{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sa.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(sa);const r=t.distanceTo(e)*.5,a=-this.direction.dot($s),o=Zn.dot(this.direction),c=-Zn.dot($s),f=Zn.lengthSq(),g=Math.abs(1-a*a);let y,x,M,T;if(g>0)if(y=a*c-o,x=a*o-c,T=r*g,y>=0)if(x>=-T)if(x<=T){const b=1/g;y*=b,x*=b,M=y*(y+a*x+2*o)+x*(a*y+x+2*c)+f}else x=r,y=Math.max(0,-(a*x+o)),M=-y*y+x*(x+2*c)+f;else x=-r,y=Math.max(0,-(a*x+o)),M=-y*y+x*(x+2*c)+f;else x<=-T?(y=Math.max(0,-(-a*r+o)),x=y>0?-r:Math.min(Math.max(-r,-c),r),M=-y*y+x*(x+2*c)+f):x<=T?(y=0,x=Math.min(Math.max(-r,-c),r),M=x*(x+2*c)+f):(y=Math.max(0,-(a*r+o)),x=y>0?r:Math.min(Math.max(-r,-c),r),M=-y*y+x*(x+2*c)+f);else x=a>0?-r:r,y=Math.max(0,-(a*x+o)),M=-y*y+x*(x+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,y),s&&s.copy(sa).addScaledVector($s,x),M}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const f=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,x=this.origin;return f>=0?(n=(t.min.x-x.x)*f,s=(t.max.x-x.x)*f):(n=(t.max.x-x.x)*f,s=(t.min.x-x.x)*f),g>=0?(r=(t.min.y-x.y)*g,a=(t.max.y-x.y)*g):(r=(t.max.y-x.y)*g,a=(t.min.y-x.y)*g),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),y>=0?(o=(t.min.z-x.z)*y,c=(t.max.z-x.z)*y):(o=(t.max.z-x.z)*y,c=(t.min.z-x.z)*y),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){ra.subVectors(e,t),qs.subVectors(n,t),aa.crossVectors(ra,qs);let a=this.direction.dot(aa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);const c=o*this.direction.dot(qs.crossVectors(Zn,qs));if(c<0)return null;const f=o*this.direction.dot(ra.cross(Zn));if(f<0||c+f>a)return null;const g=-o*Zn.dot(aa);return g<0?null:this.at(g/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,a,o,c,f,g,y,x,M,T,b,h){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,f,g,y,x,M,T,b,h)}set(t,e,n,s,r,a,o,c,f,g,y,x,M,T,b,h){const l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=s,l[1]=r,l[5]=a,l[9]=o,l[13]=c,l[2]=f,l[6]=g,l[10]=y,l[14]=x,l[3]=M,l[7]=T,l[11]=b,l[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),f=Math.sin(s),g=Math.cos(r),y=Math.sin(r);if(t.order==="XYZ"){const x=a*g,M=a*y,T=o*g,b=o*y;e[0]=c*g,e[4]=-c*y,e[8]=f,e[1]=M+T*f,e[5]=x-b*f,e[9]=-o*c,e[2]=b-x*f,e[6]=T+M*f,e[10]=a*c}else if(t.order==="YXZ"){const x=c*g,M=c*y,T=f*g,b=f*y;e[0]=x+b*o,e[4]=T*o-M,e[8]=a*f,e[1]=a*y,e[5]=a*g,e[9]=-o,e[2]=M*o-T,e[6]=b+x*o,e[10]=a*c}else if(t.order==="ZXY"){const x=c*g,M=c*y,T=f*g,b=f*y;e[0]=x-b*o,e[4]=-a*y,e[8]=T+M*o,e[1]=M+T*o,e[5]=a*g,e[9]=b-x*o,e[2]=-a*f,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const x=a*g,M=a*y,T=o*g,b=o*y;e[0]=c*g,e[4]=T*f-M,e[8]=x*f+b,e[1]=c*y,e[5]=b*f+x,e[9]=M*f-T,e[2]=-f,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const x=a*c,M=a*f,T=o*c,b=o*f;e[0]=c*g,e[4]=b-x*y,e[8]=T*y+M,e[1]=y,e[5]=a*g,e[9]=-o*g,e[2]=-f*g,e[6]=M*y+T,e[10]=x-b*y}else if(t.order==="XZY"){const x=a*c,M=a*f,T=o*c,b=o*f;e[0]=c*g,e[4]=-y,e[8]=f*g,e[1]=x*y+b,e[5]=a*g,e[9]=M*y-T,e[2]=T*y-M,e[6]=o*g,e[10]=b*y+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),jn.crossVectors(n,Qe),jn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),jn.crossVectors(n,Qe)),jn.normalize(),Ys.crossVectors(Qe,jn),s[0]=jn.x,s[4]=Ys.x,s[8]=Qe.x,s[1]=jn.y,s[5]=Ys.y,s[9]=Qe.y,s[2]=jn.z,s[6]=Ys.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],f=n[12],g=n[1],y=n[5],x=n[9],M=n[13],T=n[2],b=n[6],h=n[10],l=n[14],_=n[3],E=n[7],u=n[11],w=n[15],S=s[0],d=s[4],v=s[8],m=s[12],p=s[1],A=s[5],C=s[9],R=s[13],P=s[2],U=s[6],N=s[10],D=s[14],O=s[3],G=s[7],V=s[11],X=s[15];return r[0]=a*S+o*p+c*P+f*O,r[4]=a*d+o*A+c*U+f*G,r[8]=a*v+o*C+c*N+f*V,r[12]=a*m+o*R+c*D+f*X,r[1]=g*S+y*p+x*P+M*O,r[5]=g*d+y*A+x*U+M*G,r[9]=g*v+y*C+x*N+M*V,r[13]=g*m+y*R+x*D+M*X,r[2]=T*S+b*p+h*P+l*O,r[6]=T*d+b*A+h*U+l*G,r[10]=T*v+b*C+h*N+l*V,r[14]=T*m+b*R+h*D+l*X,r[3]=_*S+E*p+u*P+w*O,r[7]=_*d+E*A+u*U+w*G,r[11]=_*v+E*C+u*N+w*V,r[15]=_*m+E*R+u*D+w*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],f=t[13],g=t[2],y=t[6],x=t[10],M=t[14],T=t[3],b=t[7],h=t[11],l=t[15];return T*(+r*c*y-s*f*y-r*o*x+n*f*x+s*o*M-n*c*M)+b*(+e*c*M-e*f*x+r*a*x-s*a*M+s*f*g-r*c*g)+h*(+e*f*y-e*o*M-r*a*y+n*a*M+r*o*g-n*f*g)+l*(-s*o*g-e*c*y+e*o*x+s*a*y-n*a*x+n*c*g)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],f=t[7],g=t[8],y=t[9],x=t[10],M=t[11],T=t[12],b=t[13],h=t[14],l=t[15],_=y*h*f-b*x*f+b*c*M-o*h*M-y*c*l+o*x*l,E=T*x*f-g*h*f-T*c*M+a*h*M+g*c*l-a*x*l,u=g*b*f-T*y*f+T*o*M-a*b*M-g*o*l+a*y*l,w=T*y*c-g*b*c-T*o*x+a*b*x+g*o*h-a*y*h,S=e*_+n*E+s*u+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const d=1/S;return t[0]=_*d,t[1]=(b*x*r-y*h*r-b*s*M+n*h*M+y*s*l-n*x*l)*d,t[2]=(o*h*r-b*c*r+b*s*f-n*h*f-o*s*l+n*c*l)*d,t[3]=(y*c*r-o*x*r-y*s*f+n*x*f+o*s*M-n*c*M)*d,t[4]=E*d,t[5]=(g*h*r-T*x*r+T*s*M-e*h*M-g*s*l+e*x*l)*d,t[6]=(T*c*r-a*h*r-T*s*f+e*h*f+a*s*l-e*c*l)*d,t[7]=(a*x*r-g*c*r+g*s*f-e*x*f-a*s*M+e*c*M)*d,t[8]=u*d,t[9]=(T*y*r-g*b*r-T*n*M+e*b*M+g*n*l-e*y*l)*d,t[10]=(a*b*r-T*o*r+T*n*f-e*b*f-a*n*l+e*o*l)*d,t[11]=(g*o*r-a*y*r-g*n*f+e*y*f+a*n*M-e*o*M)*d,t[12]=w*d,t[13]=(g*b*s-T*y*s+T*n*x-e*b*x-g*n*h+e*y*h)*d,t[14]=(T*o*s-a*b*s-T*n*c+e*b*c+a*n*h-e*o*h)*d,t[15]=(a*y*s-g*o*s+g*n*c-e*y*c-a*n*x+e*o*x)*d,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,f=r*a,g=r*o;return this.set(f*a+n,f*o-s*c,f*c+s*o,0,f*o+s*c,g*o+n,g*c-s*a,0,f*c-s*o,g*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,f=r+r,g=a+a,y=o+o,x=r*f,M=r*g,T=r*y,b=a*g,h=a*y,l=o*y,_=c*f,E=c*g,u=c*y,w=n.x,S=n.y,d=n.z;return s[0]=(1-(b+l))*w,s[1]=(M+u)*w,s[2]=(T-E)*w,s[3]=0,s[4]=(M-u)*S,s[5]=(1-(x+l))*S,s[6]=(h+_)*S,s[7]=0,s[8]=(T+E)*d,s[9]=(h-_)*d,s[10]=(1-(x+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Fi.set(s[0],s[1],s[2]).length();const a=Fi.set(s[4],s[5],s[6]).length(),o=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);const f=1/r,g=1/a,y=1/o;return fn.elements[0]*=f,fn.elements[1]*=f,fn.elements[2]*=f,fn.elements[4]*=g,fn.elements[5]*=g,fn.elements[6]*=g,fn.elements[8]*=y,fn.elements[9]*=y,fn.elements[10]*=y,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Cn,c=!1){const f=this.elements,g=2*r/(e-t),y=2*r/(n-s),x=(e+t)/(e-t),M=(n+s)/(n-s);let T,b;if(c)T=r/(a-r),b=a*r/(a-r);else if(o===Cn)T=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Lr)T=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=g,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=y,f[9]=M,f[13]=0,f[2]=0,f[6]=0,f[10]=T,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,c=!1){const f=this.elements,g=2/(e-t),y=2/(n-s),x=-(e+t)/(e-t),M=-(n+s)/(n-s);let T,b;if(c)T=1/(a-r),b=a/(a-r);else if(o===Cn)T=-2/(a-r),b=-(a+r)/(a-r);else if(o===Lr)T=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=g,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=y,f[9]=0,f[13]=M,f[2]=0,f[6]=0,f[10]=T,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new H,fn=new ve,Ld=new H(0,0,0),Dd=new H(1,1,1),jn=new H,Ys=new H,Qe=new H,yl=new ve,Ml=new Ns;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],f=s[5],g=s[9],y=s[2],x=s[6],M=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(o,M),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-y,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-y,M),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-y,r)):(this._x=0,this._y=Math.atan2(o,M));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Yo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Id=0;const Sl=new H,Oi=new Ns,Nn=new ve,Ks=new H,ps=new H,Ud=new H,Nd=new Ns,bl=new H(1,0,0),wl=new H(0,1,0),El=new H(0,0,1),Tl={type:"added"},Fd={type:"removed"},ki={type:"childadded",child:null},oa={type:"childremoved",child:null};class Re extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new H,e=new Pn,n=new Ns,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Jt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(wl,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(wl,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ps,Ks,this.up):Nn.lookAt(Ks,ps,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let f=0,g=c.length;f<g;f++){const y=c[f];r(t.shapes,y)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,f=this.material.length;c<f;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),f=a(t.textures),g=a(t.images),y=a(t.shapes),x=a(t.skeletons),M=a(t.animations),T=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),g.length>0&&(n.images=g),y.length>0&&(n.shapes=y),x.length>0&&(n.skeletons=x),M.length>0&&(n.animations=M),T.length>0&&(n.nodes=T)}return n.object=s,n;function a(o){const c=[];for(const f in o){const g=o[f];delete g.metadata,c.push(g)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Re.DEFAULT_UP=new H(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new H,Fn=new H,la=new H,On=new H,zi=new H,Bi=new H,Al=new H,ca=new H,ha=new H,da=new H,fa=new Ee,ua=new Ee,pa=new Ee;class cn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Fn.subVectors(n,e),la.subVectors(t,e);const a=un.dot(un),o=un.dot(Fn),c=un.dot(la),f=Fn.dot(Fn),g=Fn.dot(la),y=a*f-o*o;if(y===0)return r.set(0,0,0),null;const x=1/y,M=(f*c-o*g)*x,T=(a*g-o*c)*x;return r.set(1-M-T,T,M)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(a,On.y),c.addScaledVector(o,On.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return fa.setScalar(0),ua.setScalar(0),pa.setScalar(0),fa.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(ua,r.y),a.addScaledVector(pa,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Fn.subVectors(t,e),un.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;zi.subVectors(s,n),Bi.subVectors(r,n),ca.subVectors(t,n);const c=zi.dot(ca),f=Bi.dot(ca);if(c<=0&&f<=0)return e.copy(n);ha.subVectors(t,s);const g=zi.dot(ha),y=Bi.dot(ha);if(g>=0&&y<=g)return e.copy(s);const x=c*y-g*f;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zi,a);da.subVectors(t,r);const M=zi.dot(da),T=Bi.dot(da);if(T>=0&&M<=T)return e.copy(r);const b=M*f-c*T;if(b<=0&&f>=0&&T<=0)return o=f/(f-T),e.copy(n).addScaledVector(Bi,o);const h=g*T-M*y;if(h<=0&&y-g>=0&&M-T>=0)return Al.subVectors(r,s),o=(y-g)/(y-g+(M-T)),e.copy(s).addScaledVector(Al,o);const l=1/(h+b+x);return a=b*l,o=x*l,e.copy(n).addScaledVector(zi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Md(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ma(a,r,t+1/3),this.g=ma(a,r,t),this.b=ma(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ae.workingToColorSpace(Oe.copy(this),t),Math.round(ee(Oe.r*255,0,255))*65536+Math.round(ee(Oe.g*255,0,255))*256+Math.round(ee(Oe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,f;const g=(o+a)/2;if(o===a)c=0,f=0;else{const y=a-o;switch(f=g<=.5?y/(a+o):y/(2-a-o),a){case n:c=(s-r)/y+(s<r?6:0);break;case s:c=(r-n)/y+2;break;case r:c=(n-s)/y+4;break}c/=6}return t.h=c,t.s=f,t.l=g,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ue){ae.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Zs);const n=jr(Jn.h,Zs.h,e),s=jr(Jn.s,Zs.s,e),r=jr(Jn.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new te;te.NAMES=Qc;let Od=0;class ci extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Qi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=$a,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class We extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new H,js=new Xt;let kd=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Io&&(t.usage=this.usage),t}}class th extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eh extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zd=0;const on=new ve,ga=new Re,Hi=new H,tn=new Fs,ms=new Fs,Ie=new H;class se extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jc(t)?eh:th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(tn.min,ms.min),tn.expandByPoint(Ie),Ie.addVectors(tn.max,ms.max),tn.expandByPoint(Ie)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let f=0,g=o.count;f<g;f++)Ie.fromBufferAttribute(o,f),c&&(Hi.fromBufferAttribute(t,f),Ie.add(Hi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new H,c[v]=new H;const f=new H,g=new H,y=new H,x=new Xt,M=new Xt,T=new Xt,b=new H,h=new H;function l(v,m,p){f.fromBufferAttribute(n,v),g.fromBufferAttribute(n,m),y.fromBufferAttribute(n,p),x.fromBufferAttribute(r,v),M.fromBufferAttribute(r,m),T.fromBufferAttribute(r,p),g.sub(f),y.sub(f),M.sub(x),T.sub(x);const A=1/(M.x*T.y-T.x*M.y);isFinite(A)&&(b.copy(g).multiplyScalar(T.y).addScaledVector(y,-M.y).multiplyScalar(A),h.copy(y).multiplyScalar(M.x).addScaledVector(g,-T.x).multiplyScalar(A),o[v].add(b),o[m].add(b),o[p].add(b),c[v].add(h),c[m].add(h),c[p].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let v=0,m=_.length;v<m;++v){const p=_[v],A=p.start,C=p.count;for(let R=A,P=A+C;R<P;R+=3)l(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const E=new H,u=new H,w=new H,S=new H;function d(v){w.fromBufferAttribute(s,v),S.copy(w);const m=o[v];E.copy(m),E.sub(w.multiplyScalar(w.dot(m))).normalize(),u.crossVectors(S,m);const A=u.dot(c[v])<0?-1:1;a.setXYZW(v,E.x,E.y,E.z,A)}for(let v=0,m=_.length;v<m;++v){const p=_[v],A=p.start,C=p.count;for(let R=A,P=A+C;R<P;R+=3)d(t.getX(R+0)),d(t.getX(R+1)),d(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,M=n.count;x<M;x++)n.setXYZ(x,0,0,0);const s=new H,r=new H,a=new H,o=new H,c=new H,f=new H,g=new H,y=new H;if(t)for(let x=0,M=t.count;x<M;x+=3){const T=t.getX(x+0),b=t.getX(x+1),h=t.getX(x+2);s.fromBufferAttribute(e,T),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,h),g.subVectors(a,r),y.subVectors(s,r),g.cross(y),o.fromBufferAttribute(n,T),c.fromBufferAttribute(n,b),f.fromBufferAttribute(n,h),o.add(g),c.add(g),f.add(g),n.setXYZ(T,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(h,f.x,f.y,f.z)}else for(let x=0,M=e.count;x<M;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),g.subVectors(a,r),y.subVectors(s,r),g.cross(y),n.setXYZ(x+0,g.x,g.y,g.z),n.setXYZ(x+1,g.x,g.y,g.z),n.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){const f=o.array,g=o.itemSize,y=o.normalized,x=new f.constructor(c.length*g);let M=0,T=0;for(let b=0,h=c.length;b<h;b++){o.isInterleavedBufferAttribute?M=c[b]*o.data.stride+o.offset:M=c[b]*g;for(let l=0;l<g;l++)x[T++]=f[M++]}return new en(x,g,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new se,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],f=t(c,n);e.setAttribute(o,f)}const r=this.morphAttributes;for(const o in r){const c=[],f=r[o];for(let g=0,y=f.length;g<y;g++){const x=f[g],M=t(x,n);c.push(M)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const f=n[c];t.data.attributes[c]=f.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const f=this.morphAttributes[c],g=[];for(let y=0,x=f.length;y<x;y++){const M=f[y];g.push(M.toJSON(t.data))}g.length>0&&(s[c]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const f in s){const g=s[f];this.setAttribute(f,g.clone(e))}const r=t.morphAttributes;for(const f in r){const g=[],y=r[f];for(let x=0,M=y.length;x<M;x++)g.push(y[x].clone(e));this.morphAttributes[f]=g}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let f=0,g=a.length;f<g;f++){const y=a[f];this.addGroup(y.start,y.count,y.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new ve,pi=new Gr,Js=new Os,Rl=new H,Qs=new H,tr=new H,er=new H,_a=new H,nr=new H,Pl=new H,ir=new H;class mt extends Re{constructor(t=new se,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){nr.set(0,0,0);for(let c=0,f=r.length;c<f;c++){const g=o[c],y=r[c];g!==0&&(_a.fromBufferAttribute(y,t),a?nr.addScaledVector(_a,g):nr.addScaledVector(_a.sub(e),g))}e.add(nr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(Js.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Js,Rl)===null||pi.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,f=r.attributes.uv,g=r.attributes.uv1,y=r.attributes.normal,x=r.groups,M=r.drawRange;if(o!==null)if(Array.isArray(a))for(let T=0,b=x.length;T<b;T++){const h=x[T],l=a[h.materialIndex],_=Math.max(h.start,M.start),E=Math.min(o.count,Math.min(h.start+h.count,M.start+M.count));for(let u=_,w=E;u<w;u+=3){const S=o.getX(u),d=o.getX(u+1),v=o.getX(u+2);s=sr(this,l,t,n,f,g,y,S,d,v),s&&(s.faceIndex=Math.floor(u/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{const T=Math.max(0,M.start),b=Math.min(o.count,M.start+M.count);for(let h=T,l=b;h<l;h+=3){const _=o.getX(h),E=o.getX(h+1),u=o.getX(h+2);s=sr(this,a,t,n,f,g,y,_,E,u),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let T=0,b=x.length;T<b;T++){const h=x[T],l=a[h.materialIndex],_=Math.max(h.start,M.start),E=Math.min(c.count,Math.min(h.start+h.count,M.start+M.count));for(let u=_,w=E;u<w;u+=3){const S=u,d=u+1,v=u+2;s=sr(this,l,t,n,f,g,y,S,d,v),s&&(s.faceIndex=Math.floor(u/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{const T=Math.max(0,M.start),b=Math.min(c.count,M.start+M.count);for(let h=T,l=b;h<l;h+=3){const _=h,E=h+1,u=h+2;s=sr(this,a,t,n,f,g,y,_,E,u),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}}function Bd(i,t,e,n,s,r,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===oi,o),c===null)return null;ir.copy(o),ir.applyMatrix4(i.matrixWorld);const f=e.ray.origin.distanceTo(ir);return f<e.near||f>e.far?null:{distance:f,point:ir.clone(),object:i}}function sr(i,t,e,n,s,r,a,o,c,f){i.getVertexPosition(o,Qs),i.getVertexPosition(c,tr),i.getVertexPosition(f,er);const g=Bd(i,t,e,n,Qs,tr,er,Pl);if(g){const y=new H;cn.getBarycoord(Pl,Qs,tr,er,y),s&&(g.uv=cn.getInterpolatedAttribute(s,o,c,f,y,new Xt)),r&&(g.uv1=cn.getInterpolatedAttribute(r,o,c,f,y,new Xt)),a&&(g.normal=cn.getInterpolatedAttribute(a,o,c,f,y,new H),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));const x={a:o,b:c,c:f,normal:new H,materialIndex:0};cn.getNormal(Qs,tr,er,x.normal),g.face=x,g.barycoord=y}return g}class le extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],f=[],g=[],y=[];let x=0,M=0;T("z","y","x",-1,-1,n,e,t,a,r,0),T("z","y","x",1,-1,n,e,-t,a,r,1),T("x","z","y",1,1,t,n,e,s,a,2),T("x","z","y",1,-1,t,n,-e,s,a,3),T("x","y","z",1,-1,t,e,n,s,r,4),T("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(y,2));function T(b,h,l,_,E,u,w,S,d,v,m){const p=u/d,A=w/v,C=u/2,R=w/2,P=S/2,U=d+1,N=v+1;let D=0,O=0;const G=new H;for(let V=0;V<N;V++){const X=V*A-R;for(let Q=0;Q<U;Q++){const it=Q*p-C;G[b]=it*_,G[h]=X*E,G[l]=P,f.push(G.x,G.y,G.z),G[b]=0,G[h]=0,G[l]=S>0?1:-1,g.push(G.x,G.y,G.z),y.push(Q/d),y.push(1-V/v),D+=1}}for(let V=0;V<v;V++)for(let X=0;X<d;X++){const Q=x+X+U*V,it=x+X+U*(V+1),Z=x+(X+1)+U*(V+1),st=x+(X+1)+U*V;c.push(Q,it,st),c.push(it,Z,st),O+=6}o.addGroup(M,O,m),M+=O,x+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=as(i[e]);for(const s in n)t[s]=n[s]}return t}function Hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Gd={clone:as,merge:Ge};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ih extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new H,Ll=new Xt,Dl=new Xt;class ln extends ih{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Ll,Dl),e.subVectors(Dl,Ll)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/f,s*=a.width/c,n*=a.height/f}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class Xd extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Gi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new ln(Gi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new ln(Gi,Vi,t,e);a.layers=this.layers,this.add(a);const o=new ln(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const c=new ln(Gi,Vi,t,e);c.layers=this.layers,this.add(c);const f=new ln(Gi,Vi,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const f of e)this.remove(f);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,f,g]=this.children,y=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,f),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,g),t.setRenderTarget(y,x,M),t.xr.enabled=T,n.texture.needsPMREMUpdate=!0}}class sh extends $e{constructor(t=[],e=is,n,s,r,a,o,c,f,g){super(t,e,n,s,r,a,o,c,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $d extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new le(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:si});r.uniforms.tEquirect.value=e;const a=new mt(s,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=An),new Xd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Yt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qd={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(const b of t.hand.values()){const h=e.getJointPose(b,n),l=this._getHandJoint(f,b);h!==null&&(l.matrix.fromArray(h.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=h.radius),l.visible=h!==null}const g=f.joints["index-finger-tip"],y=f.joints["thumb-tip"],x=g.position.distanceTo(y.position),M=.02,T=.005;f.inputState.pinching&&x>M+T?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&x<=M-T&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Yd extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new H;class Ir{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ko extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const gs=new H,Xi=new H,$i=new H,qi=new Xt,_s=new Xt,rh=new ve,rr=new H,vs=new H,ar=new H,Il=new Xt,xa=new Xt,Ul=new Xt;class ah extends Re{constructor(t=new Ko){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kd(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Ir(n,3,0,!1)),Wi.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new Xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),rh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-$i.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;or(rr.set(-.5,-.5,0),$i,a,Xi,s,r),or(vs.set(.5,-.5,0),$i,a,Xi,s,r),or(ar.set(.5,.5,0),$i,a,Xi,s,r),Il.set(0,0),xa.set(1,0),Ul.set(1,1);let o=t.ray.intersectTriangle(rr,vs,ar,!1,gs);if(o===null&&(or(vs.set(-.5,.5,0),$i,a,Xi,s,r),xa.set(0,1),o=t.ray.intersectTriangle(rr,ar,vs,!1,gs),o===null))return;const c=t.ray.origin.distanceTo(gs);c<t.near||c>t.far||e.push({distance:c,point:gs.clone(),uv:cn.getInterpolation(gs,rr,vs,ar,Il,xa,Ul,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function or(i,t,e,n,s,r){qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_s.x=r*qi.x-s*qi.y,_s.y=s*qi.x+r*qi.y):_s.copy(qi),i.copy(t),i.x+=_s.x,i.y+=_s.y,i.applyMatrix4(rh)}const ya=new H,Zd=new H,jd=new Jt;class ni{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ya.subVectors(n,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jd.getNormalMatrix(t),s=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new Os,Jd=new Xt(.5,.5),lr=new H;class Zo{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],f=r[3],g=r[4],y=r[5],x=r[6],M=r[7],T=r[8],b=r[9],h=r[10],l=r[11],_=r[12],E=r[13],u=r[14],w=r[15];if(s[0].setComponents(f-a,M-g,l-T,w-_).normalize(),s[1].setComponents(f+a,M+g,l+T,w+_).normalize(),s[2].setComponents(f+o,M+y,l+b,w+E).normalize(),s[3].setComponents(f-o,M-y,l-b,w-E).normalize(),n)s[4].setComponents(c,x,h,u).normalize(),s[5].setComponents(f-c,M-x,l-h,w-u).normalize();else if(s[4].setComponents(f-c,M-x,l-h,w-u).normalize(),e===Cn)s[5].setComponents(f+c,M+x,l+h,w+u).normalize();else if(e===Lr)s[5].setComponents(c,x,h,u).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);const e=Jd.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qe extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ur=new H,Nr=new H,Nl=new ve,xs=new Gr,cr=new Os,Ma=new H,Fl=new H;class yn extends Re{constructor(t=new se,e=new qe){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ur.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;Nl.copy(s).invert(),xs.copy(t.ray).applyMatrix4(Nl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,f=this.isLineSegments?2:1,g=n.index,x=n.attributes.position;if(g!==null){const M=Math.max(0,a.start),T=Math.min(g.count,a.start+a.count);for(let b=M,h=T-1;b<h;b+=f){const l=g.getX(b),_=g.getX(b+1),E=hr(this,t,xs,c,l,_,b);E&&e.push(E)}if(this.isLineLoop){const b=g.getX(T-1),h=g.getX(M),l=hr(this,t,xs,c,b,h,T-1);l&&e.push(l)}}else{const M=Math.max(0,a.start),T=Math.min(x.count,a.start+a.count);for(let b=M,h=T-1;b<h;b+=f){const l=hr(this,t,xs,c,b,b+1,b);l&&e.push(l)}if(this.isLineLoop){const b=hr(this,t,xs,c,T-1,M,T-1);b&&e.push(b)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ur.fromBufferAttribute(o,s),Nr.fromBufferAttribute(o,r),e.distanceSqToSegment(Ur,Nr,Ma,Fl)>n)return;Ma.applyMatrix4(i.matrixWorld);const f=t.ray.origin.distanceTo(Ma);if(!(f<t.near||f>t.far))return{distance:f,point:Fl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ol=new H,kl=new H;class zl extends yn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ol.fromBufferAttribute(e,s),kl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ol.distanceTo(kl);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class No extends yn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Fr extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bl=new ve,Fo=new Gr,dr=new Os,fr=new H;class Oo extends Re{constructor(t=new se,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,t.ray.intersectsSphere(dr)===!1)return;Bl.copy(s).invert(),Fo.copy(t.ray).applyMatrix4(Bl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,f=n.index,y=n.attributes.position;if(f!==null){const x=Math.max(0,a.start),M=Math.min(f.count,a.start+a.count);for(let T=x,b=M;T<b;T++){const h=f.getX(T);fr.fromBufferAttribute(y,h),Hl(fr,h,c,s,t,e,this)}}else{const x=Math.max(0,a.start),M=Math.min(y.count,a.start+a.count);for(let T=x,b=M;T<b;T++)fr.fromBufferAttribute(y,T),Hl(fr,T,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hl(i,t,e,n,s,r,a){const o=Fo.distanceSqToPoint(i);if(o<e){const c=new H;Fo.closestPointToPoint(i,c),c.applyMatrix4(n);const f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ks extends $e{constructor(t,e,n,s,r,a,o,c,f){super(t,e,n,s,r,a,o,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oh extends $e{constructor(t,e,n=Ci,s,r,a,o=_n,c=_n,f,g=Rs,y=1){if(g!==Rs&&g!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:e,depth:y};super(x,s,r,a,o,c,g,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class lh extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class jo extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],f=new H,g=new Xt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let y=0,x=3;y<=e;y++,x+=3){const M=n+y/e*s;f.x=t*Math.cos(M),f.y=t*Math.sin(M),a.push(f.x,f.y,f.z),o.push(0,0,1),g.x=(a[x]/t+1)/2,g.y=(a[x+1]/t+1)/2,c.push(g.x,g.y)}for(let y=1;y<=e;y++)r.push(y,y+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class nn extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const f=this;s=Math.floor(s),r=Math.floor(r);const g=[],y=[],x=[],M=[];let T=0;const b=[],h=n/2;let l=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(g),this.setAttribute("position",new he(y,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(M,2));function _(){const u=new H,w=new H;let S=0;const d=(e-t)/n;for(let v=0;v<=r;v++){const m=[],p=v/r,A=p*(e-t)+t;for(let C=0;C<=s;C++){const R=C/s,P=R*c+o,U=Math.sin(P),N=Math.cos(P);w.x=A*U,w.y=-p*n+h,w.z=A*N,y.push(w.x,w.y,w.z),u.set(U,d,N).normalize(),x.push(u.x,u.y,u.z),M.push(R,1-p),m.push(T++)}b.push(m)}for(let v=0;v<s;v++)for(let m=0;m<r;m++){const p=b[m][v],A=b[m+1][v],C=b[m+1][v+1],R=b[m][v+1];(t>0||m!==0)&&(g.push(p,A,R),S+=3),(e>0||m!==r-1)&&(g.push(A,C,R),S+=3)}f.addGroup(l,S,0),l+=S}function E(u){const w=T,S=new Xt,d=new H;let v=0;const m=u===!0?t:e,p=u===!0?1:-1;for(let C=1;C<=s;C++)y.push(0,h*p,0),x.push(0,p,0),M.push(.5,.5),T++;const A=T;for(let C=0;C<=s;C++){const P=C/s*c+o,U=Math.cos(P),N=Math.sin(P);d.x=m*N,d.y=h*p,d.z=m*U,y.push(d.x,d.y,d.z),x.push(0,p,0),S.x=U*.5+.5,S.y=N*.5*p+.5,M.push(S.x,S.y),T++}for(let C=0;C<s;C++){const R=w+C,P=A+C;u===!0?g.push(P,P+1,R):g.push(P+1,P,R),v+=3}f.addGroup(l,v,u===!0?1:2),l+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vn extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new vn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jo extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),f(n),g(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new H,u=new H,w=new H;for(let S=0;S<e.length;S+=3)M(e[S+0],E),M(e[S+1],u),M(e[S+2],w),c(E,u,w,_)}function c(_,E,u,w){const S=w+1,d=[];for(let v=0;v<=S;v++){d[v]=[];const m=_.clone().lerp(u,v/S),p=E.clone().lerp(u,v/S),A=S-v;for(let C=0;C<=A;C++)C===0&&v===S?d[v][C]=m:d[v][C]=m.clone().lerp(p,C/A)}for(let v=0;v<S;v++)for(let m=0;m<2*(S-v)-1;m++){const p=Math.floor(m/2);m%2===0?(x(d[v][p+1]),x(d[v+1][p]),x(d[v][p])):(x(d[v][p+1]),x(d[v+1][p+1]),x(d[v+1][p]))}}function f(_){const E=new H;for(let u=0;u<r.length;u+=3)E.x=r[u+0],E.y=r[u+1],E.z=r[u+2],E.normalize().multiplyScalar(_),r[u+0]=E.x,r[u+1]=E.y,r[u+2]=E.z}function g(){const _=new H;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const u=h(_)/2/Math.PI+.5,w=l(_)/Math.PI+.5;a.push(u,1-w)}T(),y()}function y(){for(let _=0;_<a.length;_+=6){const E=a[_+0],u=a[_+2],w=a[_+4],S=Math.max(E,u,w),d=Math.min(E,u,w);S>.9&&d<.1&&(E<.2&&(a[_+0]+=1),u<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function x(_){r.push(_.x,_.y,_.z)}function M(_,E){const u=_*3;E.x=t[u+0],E.y=t[u+1],E.z=t[u+2]}function T(){const _=new H,E=new H,u=new H,w=new H,S=new Xt,d=new Xt,v=new Xt;for(let m=0,p=0;m<r.length;m+=9,p+=6){_.set(r[m+0],r[m+1],r[m+2]),E.set(r[m+3],r[m+4],r[m+5]),u.set(r[m+6],r[m+7],r[m+8]),S.set(a[p+0],a[p+1]),d.set(a[p+2],a[p+3]),v.set(a[p+4],a[p+5]),w.copy(_).add(E).add(u).divideScalar(3);const A=h(w);b(S,p+0,_,A),b(d,p+2,E,A),b(v,p+4,u,A)}}function b(_,E,u,w){w<0&&_.x===1&&(a[E]=_.x-1),u.x===0&&u.z===0&&(a[E]=w/2/Math.PI+.5)}function h(_){return Math.atan2(_.z,-_.x)}function l(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.vertices,t.indices,t.radius,t.details)}}class ch{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,f;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),f=n[s]-a,f<0)o=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const g=n[s],x=n[s+1]-g,M=(a-g)/x;return(s+M)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Xt:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,s=[],r=[],a=[],o=new H,c=new ve;for(let M=0;M<=t;M++){const T=M/t;s[M]=this.getTangentAt(T,new H)}r[0]=new H,a[0]=new H;let f=Number.MAX_VALUE;const g=Math.abs(s[0].x),y=Math.abs(s[0].y),x=Math.abs(s[0].z);g<=f&&(f=g,n.set(1,0,0)),y<=f&&(f=y,n.set(0,1,0)),x<=f&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let M=1;M<=t;M++){if(r[M]=r[M-1].clone(),a[M]=a[M-1].clone(),o.crossVectors(s[M-1],s[M]),o.length()>Number.EPSILON){o.normalize();const T=Math.acos(ee(s[M-1].dot(s[M]),-1,1));r[M].applyMatrix4(c.makeRotationAxis(o,T))}a[M].crossVectors(s[M],r[M])}if(e===!0){let M=Math.acos(ee(r[0].dot(r[t]),-1,1));M/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(M=-M);for(let T=1;T<=t;T++)r[T].applyMatrix4(c.makeRotationAxis(s[T],M*T)),a[T].crossVectors(s[T],r[T])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Qo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,f){s(a,o,f*(o-r),f*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,f,g,y){let x=(a-r)/f-(o-r)/(f+g)+(o-a)/g,M=(o-a)/g-(c-a)/(g+y)+(c-o)/y;x*=g,M*=g,s(a,o,x,M)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ur=new H,Sa=new Qo,ba=new Qo,wa=new Qo;class Qd extends ch{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let f,g;this.closed||o>0?f=s[(o-1)%r]:(ur.subVectors(s[0],s[1]).add(s[0]),f=ur);const y=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?g=s[(o+2)%r]:(ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let T=Math.pow(f.distanceToSquared(y),M),b=Math.pow(y.distanceToSquared(x),M),h=Math.pow(x.distanceToSquared(g),M);b<1e-4&&(b=1),T<1e-4&&(T=b),h<1e-4&&(h=b),Sa.initNonuniformCatmullRom(f.x,y.x,x.x,g.x,T,b,h),ba.initNonuniformCatmullRom(f.y,y.y,x.y,g.y,T,b,h),wa.initNonuniformCatmullRom(f.z,y.z,x.z,g.z,T,b,h)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(f.x,y.x,x.x,g.x,this.tension),ba.initCatmullRom(f.y,y.y,x.y,g.y,this.tension),wa.initCatmullRom(f.z,y.z,x.z,g.z,this.tension));return n.set(Sa.calc(c),ba.calc(c),wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function tf(i,t){const e=1-i;return e*e*t}function ef(i,t){return 2*(1-i)*i*t}function nf(i,t){return i*i*t}function Ea(i,t,e,n){return tf(i,t)+ef(i,e)+nf(i,n)}class hh extends ch{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,s.x,r.x,a.x),Ea(t,s.y,r.y,a.y),Ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tl extends Jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tl(t.radius,t.detail)}}class os extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),f=o+1,g=c+1,y=t/o,x=e/c,M=[],T=[],b=[],h=[];for(let l=0;l<g;l++){const _=l*x-a;for(let E=0;E<f;E++){const u=E*y-r;T.push(u,-_,0),b.push(0,0,1),h.push(E/o),h.push(1-l/c)}}for(let l=0;l<c;l++)for(let _=0;_<o;_++){const E=_+f*l,u=_+f*(l+1),w=_+1+f*(l+1),S=_+1+f*l;M.push(E,u,S),M.push(u,w,S)}this.setIndex(M),this.setAttribute("position",new he(T,3)),this.setAttribute("normal",new he(b,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.widthSegments,t.heightSegments)}}class cs extends se{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],f=[],g=[];let y=t;const x=(e-t)/s,M=new H,T=new Xt;for(let b=0;b<=s;b++){for(let h=0;h<=n;h++){const l=r+h/n*a;M.x=y*Math.cos(l),M.y=y*Math.sin(l),c.push(M.x,M.y,M.z),f.push(0,0,1),T.x=(M.x/e+1)/2,T.y=(M.y/e+1)/2,g.push(T.x,T.y)}y+=x}for(let b=0;b<s;b++){const h=b*(n+1);for(let l=0;l<n;l++){const _=l+h,E=_,u=_+n+1,w=_+n+2,S=_+1;o.push(E,u,S),o.push(u,w,S)}}this.setIndex(o),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ye extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let f=0;const g=[],y=new H,x=new H,M=[],T=[],b=[],h=[];for(let l=0;l<=n;l++){const _=[],E=l/n;let u=0;l===0&&a===0?u=.5/e:l===n&&c===Math.PI&&(u=-.5/e);for(let w=0;w<=e;w++){const S=w/e;y.x=-t*Math.cos(s+S*r)*Math.sin(a+E*o),y.y=t*Math.cos(a+E*o),y.z=t*Math.sin(s+S*r)*Math.sin(a+E*o),T.push(y.x,y.y,y.z),x.copy(y).normalize(),b.push(x.x,x.y,x.z),h.push(S+u,1-E),_.push(f++)}g.push(_)}for(let l=0;l<n;l++)for(let _=0;_<e;_++){const E=g[l][_+1],u=g[l][_],w=g[l+1][_],S=g[l+1][_+1];(l!==0||a>0)&&M.push(E,u,S),(l!==n-1||c<Math.PI)&&M.push(u,w,S)}this.setIndex(M),this.setAttribute("position",new he(T,3)),this.setAttribute("normal",new he(b,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vr extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],f=[],g=new H,y=new H,x=new H;for(let M=0;M<=n;M++)for(let T=0;T<=s;T++){const b=T/s*r,h=M/n*Math.PI*2;y.x=(t+e*Math.cos(h))*Math.cos(b),y.y=(t+e*Math.cos(h))*Math.sin(b),y.z=e*Math.sin(h),o.push(y.x,y.y,y.z),g.x=t*Math.cos(b),g.y=t*Math.sin(b),x.subVectors(y,g).normalize(),c.push(x.x,x.y,x.z),f.push(T/s),f.push(M/n)}for(let M=1;M<=n;M++)for(let T=1;T<=s;T++){const b=(s+1)*M+T-1,h=(s+1)*(M-1)+T-1,l=(s+1)*(M-1)+T,_=(s+1)*M+T;a.push(b,h,_),a.push(h,l,_)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Te extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sf extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rf extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class dh extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fh extends dh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ta=new ve,Gl=new H,Vl=new H;class af{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class uh extends ih{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=g*this.view.offsetY,c=o-g*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class of extends af{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Or extends dh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new of}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Wl=new ve;class el{constructor(t,e,n=0,s=1/0){this.ray=new Gr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(t,e=!0,n=[]){return ko(t,this,n,e),n.sort(Xl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ko(t[s],this,n,e);return n.sort(Xl),n}}function Xl(i,t){return i.distance-t.distance}function ko(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ko(r[a],t,e,!0)}}function $l(i,t,e,n){const s=cf(n);switch(e){case Xc:return i*t;case qc:return i*t/s.components*s.byteLength;case Wo:return i*t/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case $c:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case Ao:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(i){switch(i){case Rn:case Hc:return{byteLength:1,components:1};case As:case Gc:case Us:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Ci:case Ho:case Wn:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bo}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hf(i){const t=new WeakMap;function e(o,c){const f=o.array,g=o.usage,y=f.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,f,g),o.onUploadCallback();let M;if(f instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)M=i.HALF_FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?M=i.HALF_FLOAT:M=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=i.SHORT;else if(f instanceof Uint32Array)M=i.UNSIGNED_INT;else if(f instanceof Int32Array)M=i.INT;else if(f instanceof Int8Array)M=i.BYTE;else if(f instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:y}}function n(o,c,f){const g=c.array,y=c.updateRanges;if(i.bindBuffer(f,o),y.length===0)i.bufferSubData(f,0,g);else{y.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<y.length;M++){const T=y[x],b=y[M];b.start<=T.start+T.count+1?T.count=Math.max(T.count,b.start+b.count-T.start):(++x,y[x]=b)}y.length=x+1;for(let M=0,T=y.length;M<T;M++){const b=y[M];i.bufferSubData(f,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const g=t.get(o);(!g||g.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const f=t.get(o);if(f===void 0)t.set(o,e(o,c));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,o,c),f.version=o.version}}return{get:s,remove:r,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nu=`uniform bool receiveShadow;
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
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,su=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lu=`PhysicalMaterial material;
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
#endif`,cu=`struct PhysicalMaterial {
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
}`,hu=`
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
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
#endif`,fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,Mu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,Au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ru=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iu=`#ifdef USE_NORMALMAP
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
#endif`,Uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ku=`float getShadowMask() {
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
}`,Zu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Op=`#define TOON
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
}`,kp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:uf,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:_f,aomap_pars_fragment:vf,batching_pars_vertex:xf,batching_vertex:yf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:wf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:If,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:kf,emissivemap_fragment:zf,emissivemap_pars_fragment:Bf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:iu,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Kf,fog_fragment:Zf,fog_pars_fragment:jf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tu,lights_lambert_pars_fragment:eu,lights_pars_begin:nu,lights_toon_fragment:su,lights_toon_pars_fragment:ru,lights_phong_fragment:au,lights_phong_pars_fragment:ou,lights_physical_fragment:lu,lights_physical_pars_fragment:cu,lights_fragment_begin:hu,lights_fragment_maps:du,lights_fragment_end:fu,logdepthbuf_fragment:uu,logdepthbuf_pars_fragment:pu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:gu,map_fragment:_u,map_pars_fragment:vu,map_particle_fragment:xu,map_particle_pars_fragment:yu,metalnessmap_fragment:Mu,metalnessmap_pars_fragment:Su,morphinstance_vertex:bu,morphcolor_vertex:wu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Tu,morphtarget_vertex:Au,normal_fragment_begin:Cu,normal_fragment_maps:Ru,normal_pars_fragment:Pu,normal_pars_vertex:Lu,normal_vertex:Du,normalmap_pars_fragment:Iu,clearcoat_normal_fragment_begin:Uu,clearcoat_normal_fragment_maps:Nu,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Ou,opaque_fragment:ku,packing:zu,premultiplied_alpha_fragment:Bu,project_vertex:Hu,dithering_fragment:Gu,dithering_pars_fragment:Vu,roughnessmap_fragment:Wu,roughnessmap_pars_fragment:Xu,shadowmap_pars_fragment:$u,shadowmap_pars_vertex:qu,shadowmap_vertex:Yu,shadowmask_pars_fragment:Ku,skinbase_vertex:Zu,skinning_pars_vertex:ju,skinning_vertex:Ju,skinnormal_vertex:Qu,specularmap_fragment:tp,specularmap_pars_fragment:ep,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:ap,uv_pars_vertex:op,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:up,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:_p,distanceRGBA_vert:vp,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:bp,meshbasic_vert:wp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:Ap,meshmatcap_vert:Cp,meshmatcap_frag:Rp,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Ip,meshphysical_vert:Up,meshphysical_frag:Np,meshtoon_vert:Fp,meshtoon_frag:Op,points_vert:kp,points_frag:zp,shadow_vert:Bp,shadow_frag:Hp,sprite_vert:Gp,sprite_frag:Vp},Mt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},bn={basic:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ge([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ge([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ge([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ge([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ge([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ge([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ge([Mt.common,Mt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ge([Mt.lights,Mt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bn.physical={uniforms:Ge([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const pr={r:0,b:0,g:0},gi=new Pn,Wp=new ve;function Xp(i,t,e,n,s,r,a){const o=new te(0);let c=r===!0?0:1,f,g,y=null,x=0,M=null;function T(E){let u=E.isScene===!0?E.background:null;return u&&u.isTexture&&(u=(E.backgroundBlurriness>0?e:t).get(u)),u}function b(E){let u=!1;const w=T(E);w===null?l(o,c):w&&w.isColor&&(l(w,1),u=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||u)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(E,u){const w=T(u);w&&(w.isCubeTexture||w.mapping===Hr)?(g===void 0&&(g=new mt(new le(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:as(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(S,d,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),gi.copy(u.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),g.material.uniforms.envMap.value=w,g.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(gi)),g.material.toneMapped=ae.getTransfer(w.colorSpace)!==pe,(y!==w||x!==w.version||M!==i.toneMapping)&&(g.material.needsUpdate=!0,y=w,x=w.version,M=i.toneMapping),g.layers.enableAll(),E.unshift(g,g.geometry,g.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new mt(new os(2,2),new li({name:"BackgroundMaterial",uniforms:as(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,f.material.toneMapped=ae.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(y!==w||x!==w.version||M!==i.toneMapping)&&(f.material.needsUpdate=!0,y=w,x=w.version,M=i.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function l(E,u){E.getRGB(pr,nh(i)),n.buffers.color.setClear(pr.r,pr.g,pr.b,u,a)}function _(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,u=1){o.set(E),c=u,l(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,l(o,c)},render:b,addToRenderList:h,dispose:_}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null);let r=s,a=!1;function o(p,A,C,R,P){let U=!1;const N=y(R,C,A);r!==N&&(r=N,f(r.object)),U=M(p,R,C,P),U&&T(p,R,C,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,u(p,A,C,R),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function f(p){return i.bindVertexArray(p)}function g(p){return i.deleteVertexArray(p)}function y(p,A,C){const R=C.wireframe===!0;let P=n[p.id];P===void 0&&(P={},n[p.id]=P);let U=P[A.id];U===void 0&&(U={},P[A.id]=U);let N=U[R];return N===void 0&&(N=x(c()),U[R]=N),N}function x(p){const A=[],C=[],R=[];for(let P=0;P<e;P++)A[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:p,attributes:{},index:null}}function M(p,A,C,R){const P=r.attributes,U=A.attributes;let N=0;const D=C.getAttributes();for(const O in D)if(D[O].location>=0){const V=P[O];let X=U[O];if(X===void 0&&(O==="instanceMatrix"&&p.instanceMatrix&&(X=p.instanceMatrix),O==="instanceColor"&&p.instanceColor&&(X=p.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function T(p,A,C,R){const P={},U=A.attributes;let N=0;const D=C.getAttributes();for(const O in D)if(D[O].location>=0){let V=U[O];V===void 0&&(O==="instanceMatrix"&&p.instanceMatrix&&(V=p.instanceMatrix),O==="instanceColor"&&p.instanceColor&&(V=p.instanceColor));const X={};X.attribute=V,V&&V.data&&(X.data=V.data),P[O]=X,N++}r.attributes=P,r.attributesNum=N,r.index=R}function b(){const p=r.newAttributes;for(let A=0,C=p.length;A<C;A++)p[A]=0}function h(p){l(p,0)}function l(p,A){const C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[p]=1,R[p]===0&&(i.enableVertexAttribArray(p),R[p]=1),P[p]!==A&&(i.vertexAttribDivisor(p,A),P[p]=A)}function _(){const p=r.newAttributes,A=r.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==p[C]&&(i.disableVertexAttribArray(C),A[C]=0)}function E(p,A,C,R,P,U,N){N===!0?i.vertexAttribIPointer(p,A,C,P,U):i.vertexAttribPointer(p,A,C,R,P,U)}function u(p,A,C,R){b();const P=R.attributes,U=C.getAttributes(),N=A.defaultAttributeValues;for(const D in U){const O=U[D];if(O.location>=0){let G=P[D];if(G===void 0&&(D==="instanceMatrix"&&p.instanceMatrix&&(G=p.instanceMatrix),D==="instanceColor"&&p.instanceColor&&(G=p.instanceColor)),G!==void 0){const V=G.normalized,X=G.itemSize,Q=t.get(G);if(Q===void 0)continue;const it=Q.buffer,Z=Q.type,st=Q.bytesPerElement,k=Z===i.INT||Z===i.UNSIGNED_INT||G.gpuType===Ho;if(G.isInterleavedBufferAttribute){const $=G.data,tt=$.stride,ct=G.offset;if($.isInstancedInterleavedBuffer){for(let gt=0;gt<O.locationSize;gt++)l(O.location+gt,$.meshPerAttribute);p.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<O.locationSize;gt++)h(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let gt=0;gt<O.locationSize;gt++)E(O.location+gt,X/O.locationSize,Z,V,tt*st,(ct+X/O.locationSize*gt)*st,k)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)l(O.location+$,G.meshPerAttribute);p.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<O.locationSize;$++)h(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,it);for(let $=0;$<O.locationSize;$++)E(O.location+$,X/O.locationSize,Z,V,X*st,X/O.locationSize*$*st,k)}}else if(N!==void 0){const V=N[D];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}_()}function w(){v();for(const p in n){const A=n[p];for(const C in A){const R=A[C];for(const P in R)g(R[P].object),delete R[P];delete A[C]}delete n[p]}}function S(p){if(n[p.id]===void 0)return;const A=n[p.id];for(const C in A){const R=A[C];for(const P in R)g(R[P].object),delete R[P];delete A[C]}delete n[p.id]}function d(p){for(const A in n){const C=n[A];if(C[p.id]===void 0)continue;const R=C[p.id];for(const P in R)g(R[P].object),delete R[P];delete C[p.id]}}function v(){m(),a=!0,r!==s&&(r=s,f(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:m,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:h,disableUnusedAttributes:_}}function qp(i,t,e){let n;function s(f){n=f}function r(f,g){i.drawArrays(n,f,g),e.update(g,n,1)}function a(f,g,y){y!==0&&(i.drawArraysInstanced(n,f,g,y),e.update(g,n,y))}function o(f,g,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,g,0,y);let M=0;for(let T=0;T<y;T++)M+=g[T];e.update(M,n,1)}function c(f,g,y,x){if(y===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<f.length;T++)a(f[T],g[T],x[T]);else{M.multiDrawArraysInstancedWEBGL(n,f,0,g,0,x,0,y);let T=0;for(let b=0;b<y;b++)T+=g[b]*x[b];e.update(T,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Yp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==gn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const v=d===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Rn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Wn&&!v)}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const g=c(f);g!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const y=e.logarithmicDepthBuffer===!0,x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),u=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=T>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:y,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:T,maxTextureSize:b,maxCubemapSize:h,maxAttributes:l,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:u,vertexTextures:w,maxSamples:S}}function Kp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ni,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(y,x){const M=y.length!==0||x||n!==0||s;return s=x,n=y.length,M},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(y,x){e=g(y,x,0)},this.setState=function(y,x,M){const T=y.clippingPlanes,b=y.clipIntersection,h=y.clipShadows,l=i.get(y);if(!s||T===null||T.length===0||r&&!h)r?g(null):f();else{const _=r?0:n,E=_*4;let u=l.clippingState||null;c.value=u,u=g(T,x,E,M);for(let w=0;w!==E;++w)u[w]=e[w];l.clippingState=u,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function g(y,x,M,T){const b=y!==null?y.length:0;let h=null;if(b!==0){if(h=c.value,T!==!0||h===null){const l=M+b*4,_=x.matrixWorldInverse;o.getNormalMatrix(_),(h===null||h.length<l)&&(h=new Float32Array(l));for(let E=0,u=M;E!==b;++E,u+=4)a.copy(y[E]).applyMatrix4(_,o),a.normal.toArray(h,u),h[u+3]=a.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,h}}function Zp(i){let t=new WeakMap;function e(a,o){return o===to?a.mapping=is:o===eo&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===to||o===eo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new $d(c.height);return f.fromEquirectangularTexture(i,a),t.set(a,f),a.addEventListener("dispose",s),e(f.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Zi=4,ql=[.125,.215,.35,.446,.526,.582],bi=20,Aa=new uh,Yl=new te;let Ca=null,Ra=0,Pa=0,La=!1;const Mi=(1+Math.sqrt(5))/2,Yi=1/Mi,Kl=[new H(-Mi,Yi,0),new H(Mi,Yi,0),new H(-Yi,0,Mi),new H(Yi,0,Mi),new H(0,Mi,-Yi),new H(0,Mi,Yi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],jp=new H;class Zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=jp}=r;Ca=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,Ra,Pa),this._renderer.xr.enabled=La,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Us,format:gn,colorSpace:rs,depthBuffer:!1},s=jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(r)),this._blurMaterial=Qp(r,t,e)}return s}_compileMaterial(t){const e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,Aa)}_sceneToCubeUV(t,e,n,s,r){const c=new ln(90,1,e,n),f=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],y=this._renderer,x=y.autoClear,M=y.toneMapping;y.getClearColor(Yl),y.toneMapping=ri,y.autoClear=!1,y.state.buffers.depth.getReversed()&&(y.setRenderTarget(s),y.clearDepth(),y.setRenderTarget(null));const b=new We({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),h=new mt(new le,b);let l=!1;const _=t.background;_?_.isColor&&(b.color.copy(_),t.background=null,l=!0):(b.color.copy(Yl),l=!0);for(let E=0;E<6;E++){const u=E%3;u===0?(c.up.set(0,f[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+g[E],r.y,r.z)):u===1?(c.up.set(0,0,f[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+g[E],r.z)):(c.up.set(0,f[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+g[E]));const w=this._cubeSize;mr(s,u*w,E>2?w:0,w,w),y.setRenderTarget(s),l&&y.render(h,c),y.render(t,c)}h.geometry.dispose(),h.material.dispose(),y.toneMapping=M,y.autoClear=x,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;mr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kl[(s-r-1)%Kl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,y=new mt(this._lodPlanes[s],f),x=f.uniforms,M=this._sizeLods[n]-1,T=isFinite(r)?Math.PI/(2*M):2*Math.PI/(2*bi-1),b=r/T,h=isFinite(r)?1+Math.floor(g*b):bi;h>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${bi}`);const l=[];let _=0;for(let d=0;d<bi;++d){const v=d/b,m=Math.exp(-v*v/2);l.push(m),d===0?_+=m:d<h&&(_+=2*m)}for(let d=0;d<l.length;d++)l[d]=l[d]/_;x.envMap.value=t.texture,x.samples.value=h,x.weights.value=l,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);const{_lodMax:E}=this;x.dTheta.value=T,x.mipInt.value=E-n;const u=this._sizeLods[s],w=3*u*(s>E-Zi?s-E+Zi:0),S=4*(this._cubeSize-u);mr(e,w,S,3*u,2*u),c.setRenderTarget(e),c.render(y,Aa)}}function Jp(i){const t=[],e=[],n=[];let s=i;const r=i-Zi+1+ql.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Zi?c=ql[a-i+Zi-1]:a===0&&(c=0),n.push(c);const f=1/(o-2),g=-f,y=1+f,x=[g,g,y,g,y,y,g,g,y,y,g,y],M=6,T=6,b=3,h=2,l=1,_=new Float32Array(b*T*M),E=new Float32Array(h*T*M),u=new Float32Array(l*T*M);for(let S=0;S<M;S++){const d=S%3*2/3-1,v=S>2?0:-1,m=[d,v,0,d+2/3,v,0,d+2/3,v+1,0,d,v,0,d+2/3,v+1,0,d,v+1,0];_.set(m,b*T*S),E.set(x,h*T*S);const p=[S,S,S,S,S,S];u.set(p,l*T*S)}const w=new se;w.setAttribute("position",new en(_,b)),w.setAttribute("uv",new en(E,h)),w.setAttribute("faceIndex",new en(u,l)),t.push(w),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jl(i,t,e){const n=new Ri(i,t,e);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qp(i,t,e){const n=new Float32Array(bi),s=new H(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Jl(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ql(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function t0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,f=c===to||c===eo,g=c===is||c===ss;if(f||g){let y=t.get(o);const x=y!==void 0?y.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return e===null&&(e=new Zl(i)),y=f?e.fromEquirectangular(o,y):e.fromCubemap(o,y),y.texture.pmremVersion=o.pmremVersion,t.set(o,y),y.texture;if(y!==void 0)return y.texture;{const M=o.image;return f&&M&&M.height>0||g&&M&&s(M)?(e===null&&(e=new Zl(i)),y=f?e.fromEquirectangular(o):e.fromCubemap(o),y.texture.pmremVersion=o.pmremVersion,t.set(o,y),o.addEventListener("dispose",r),y.texture):null}}}return o}function s(o){let c=0;const f=6;for(let g=0;g<f;g++)o[g]!==void 0&&c++;return c===f}function r(o){const c=o.target;c.removeEventListener("dispose",r);const f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function e0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n0(i,t,e,n){const s={},r=new WeakMap;function a(y){const x=y.target;x.index!==null&&t.remove(x.index);for(const T in x.attributes)t.remove(x.attributes[T]);x.removeEventListener("dispose",a),delete s[x.id];const M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function o(y,x){return s[x.id]===!0||(x.addEventListener("dispose",a),s[x.id]=!0,e.memory.geometries++),x}function c(y){const x=y.attributes;for(const M in x)t.update(x[M],i.ARRAY_BUFFER)}function f(y){const x=[],M=y.index,T=y.attributes.position;let b=0;if(M!==null){const _=M.array;b=M.version;for(let E=0,u=_.length;E<u;E+=3){const w=_[E+0],S=_[E+1],d=_[E+2];x.push(w,S,S,d,d,w)}}else if(T!==void 0){const _=T.array;b=T.version;for(let E=0,u=_.length/3-1;E<u;E+=3){const w=E+0,S=E+1,d=E+2;x.push(w,S,S,d,d,w)}}else return;const h=new(jc(x)?eh:th)(x,1);h.version=b;const l=r.get(y);l&&t.remove(l),r.set(y,h)}function g(y){const x=r.get(y);if(x){const M=y.index;M!==null&&x.version<M.version&&f(y)}else f(y);return r.get(y)}return{get:o,update:c,getWireframeAttribute:g}}function i0(i,t,e){let n;function s(x){n=x}let r,a;function o(x){r=x.type,a=x.bytesPerElement}function c(x,M){i.drawElements(n,M,r,x*a),e.update(M,n,1)}function f(x,M,T){T!==0&&(i.drawElementsInstanced(n,M,r,x*a,T),e.update(M,n,T))}function g(x,M,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,M,0,r,x,0,T);let h=0;for(let l=0;l<T;l++)h+=M[l];e.update(h,n,1)}function y(x,M,T,b){if(T===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let l=0;l<x.length;l++)f(x[l]/a,M[l],b[l]);else{h.multiDrawElementsInstancedWEBGL(n,M,0,r,x,0,b,0,T);let l=0;for(let _=0;_<T;_++)l+=M[_]*b[_];e.update(l,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=f,this.renderMultiDraw=g,this.renderMultiDrawInstances=y}function s0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r0(i,t,e){const n=new WeakMap,s=new Ee;function r(a,o,c){const f=a.morphTargetInfluences,g=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,y=g!==void 0?g.length:0;let x=n.get(o);if(x===void 0||x.count!==y){let p=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",p)};var M=p;x!==void 0&&x.texture.dispose();const T=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,l=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let u=0;T===!0&&(u=1),b===!0&&(u=2),h===!0&&(u=3);let w=o.attributes.position.count*u,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const d=new Float32Array(w*S*4*y),v=new Jc(d,w,S,y);v.type=Wn,v.needsUpdate=!0;const m=u*4;for(let A=0;A<y;A++){const C=l[A],R=_[A],P=E[A],U=w*S*4*A;for(let N=0;N<C.count;N++){const D=N*m;T===!0&&(s.fromBufferAttribute(C,N),d[U+D+0]=s.x,d[U+D+1]=s.y,d[U+D+2]=s.z,d[U+D+3]=0),b===!0&&(s.fromBufferAttribute(R,N),d[U+D+4]=s.x,d[U+D+5]=s.y,d[U+D+6]=s.z,d[U+D+7]=0),h===!0&&(s.fromBufferAttribute(P,N),d[U+D+8]=s.x,d[U+D+9]=s.y,d[U+D+10]=s.z,d[U+D+11]=P.itemSize===4?s.w:1)}}x={count:y,texture:v,size:new Xt(w,S)},n.set(o,x),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let T=0;for(let h=0;h<f.length;h++)T+=f[h];const b=o.morphTargetsRelative?1:1-T;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",f)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function a0(i,t,e,n){let s=new WeakMap;function r(c){const f=n.render.frame,g=c.geometry,y=t.get(c,g);if(s.get(y)!==f&&(t.update(y),s.set(y,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const x=c.skeleton;s.get(x)!==f&&(x.update(),s.set(x,f))}return y}function a(){s=new WeakMap}function o(c){const f=c.target;f.removeEventListener("dispose",o),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:a}}const mh=new $e,tc=new oh(1,1),gh=new Jc,_h=new Rd,vh=new sh,ec=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);function hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ec[s];if(r===void 0&&(r=new Float32Array(s),ec[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wr(i,t){let e=nc[t];e===void 0&&(e=new Int32Array(t),nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function d0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;rc.set(n),i.uniformMatrix2fv(this.addr,!1,rc),Le(e,n)}}function f0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;sc.set(n),i.uniformMatrix3fv(this.addr,!1,sc),Le(e,n)}}function u0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;ic.set(n),i.uniformMatrix4fv(this.addr,!1,ic),Le(e,n)}}function p0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function v0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function S0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tc.compareFunction=Zc,r=tc):r=mh,e.setTexture2D(t||r,s)}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function w0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vh,s)}function E0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function T0(i){switch(i){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return h0;case 35674:return d0;case 35675:return f0;case 35676:return u0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return x0;case 36295:return y0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return E0}}function A0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){const e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function R0(i,t){const e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function P0(i,t){const e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function L0(i,t){const e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D0(i,t){const e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I0(i,t){const e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U0(i,t){i.uniform1iv(this.addr,t)}function N0(i,t){i.uniform2iv(this.addr,t)}function F0(i,t){i.uniform3iv(this.addr,t)}function O0(i,t){i.uniform4iv(this.addr,t)}function k0(i,t){i.uniform1uiv(this.addr,t)}function z0(i,t){i.uniform2uiv(this.addr,t)}function B0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function G0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mh,r[a])}function V0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_h,r[a])}function W0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||vh,r[a])}function X0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gh,r[a])}function $0(i){switch(i){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return k0;case 36294:return z0;case 36295:return B0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}class q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T0(e.type)}}class Y0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}}class K0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function ac(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),a=Da.lastIndex;let o=r[1];const c=r[2]==="]",f=r[3];if(c&&(o=o|0),f===void 0||f==="["&&a+2===s){ac(e,f===void 0?new q0(o,i,t):new Y0(o,i,t));break}else{let y=e.map[o];y===void 0&&(y=new K0(o),ac(e,y)),e=y}}}class Cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function oc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const j0=37297;let J0=0;function Q0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const lc=new Jt;function t1(i){ae._getMatrix(lc,ae.workingColorSpace,i);const t=`mat3( ${lc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q0(i.getShaderSource(t),o)}else return r}function e1(i,t){const e=t1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n1(i,t){let e;switch(t){case id:e="Linear";break;case sd:e="Reinhard";break;case rd:e="Cineon";break;case ad:e="ACESFilmic";break;case ld:e="AgX";break;case cd:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new H;function i1(){ae.getLuminanceCoefficients(gr);const i=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function r1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bs(i){return i!==""}function hc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(i){return i.replace(o1,c1)}const l1=new Map;function c1(i,t){let e=Qt[t];if(e===void 0){const n=l1.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zo(e)}const h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fc(i){return i.replace(h1,d1)}function d1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function f1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function u1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function m1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:t="ENVMAP_BLENDING_MULTIPLY";break;case ed:t="ENVMAP_BLENDING_MIX";break;case nd:t="ENVMAP_BLENDING_ADD";break}return t}function g1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=f1(e),f=u1(e),g=p1(e),y=m1(e),x=g1(e),M=s1(e),T=r1(r),b=s.createProgram();let h,l,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T].filter(bs).join(`
`),h.length>0&&(h+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T].filter(bs).join(`
`),l.length>0&&(l+=`
`)):(h=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),l=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,T,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMap?"#define "+y:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ri?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,e1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),a=zo(a),a=hc(a,e),a=dc(a,e),o=zo(o),o=hc(o,e),o=dc(o,e),a=fc(a),o=fc(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,l=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const E=_+h+a,u=_+l+o,w=oc(s,s.VERTEX_SHADER,E),S=oc(s,s.FRAGMENT_SHADER,u);s.attachShader(b,w),s.attachShader(b,S),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function d(A){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(b)||"",R=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(S)||"",U=C.trim(),N=R.trim(),D=P.trim();let O=!0,G=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,w,S);else{const V=cc(s,w,"vertex"),X=cc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+V+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||D==="")&&(G=!1);G&&(A.diagnostics={runnable:O,programLog:U,vertexShader:{log:N,prefix:h},fragmentShader:{log:D,prefix:l}})}s.deleteShader(w),s.deleteShader(S),v=new Cr(s,b),m=a1(s,b)}let v;this.getUniforms=function(){return v===void 0&&d(this),v};let m;this.getAttributes=function(){return m===void 0&&d(this),m};let p=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(b,j0)),p},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J0++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=S,this}let v1=0;class x1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y1(t),e.set(t,n)),n}}class y1{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}}function M1(i,t,e,n,s,r,a){const o=new Yo,c=new x1,f=new Set,g=[],y=s.logarithmicDepthBuffer,x=s.vertexTextures;let M=s.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(m){return f.add(m),m===0?"uv":`uv${m}`}function h(m,p,A,C,R){const P=C.fog,U=R.geometry,N=m.isMeshStandardMaterial?C.environment:null,D=(m.isMeshStandardMaterial?e:t).get(m.envMap||N),O=D&&D.mapping===Hr?D.image.height:null,G=T[m.type];m.precision!==null&&(M=s.getMaxPrecision(m.precision),M!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",M,"instead."));const V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=V!==void 0?V.length:0;let Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let it,Z,st,k;if(G){const fe=bn[G];it=fe.vertexShader,Z=fe.fragmentShader}else it=m.vertexShader,Z=m.fragmentShader,c.update(m),st=c.getVertexShaderID(m),k=c.getFragmentShaderID(m);const $=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ct=R.isInstancedMesh===!0,gt=R.isBatchedMesh===!0,Et=!!m.map,Tt=!!m.matcap,B=!!D,$t=!!m.aoMap,Rt=!!m.lightMap,ot=!!m.bumpMap,ht=!!m.normalMap,Ft=!!m.displacementMap,vt=!!m.emissiveMap,zt=!!m.metalnessMap,oe=!!m.roughnessMap,de=m.anisotropy>0,z=m.clearcoat>0,L=m.dispersion>0,K=m.iridescence>0,nt=m.sheen>0,lt=m.transmission>0,et=de&&!!m.anisotropyMap,Nt=z&&!!m.clearcoatMap,_t=z&&!!m.clearcoatNormalMap,Dt=z&&!!m.clearcoatRoughnessMap,It=K&&!!m.iridescenceMap,ut=K&&!!m.iridescenceThicknessMap,wt=nt&&!!m.sheenColorMap,Wt=nt&&!!m.sheenRoughnessMap,Ut=!!m.specularMap,St=!!m.specularColorMap,jt=!!m.specularIntensityMap,W=lt&&!!m.transmissionMap,pt=lt&&!!m.thicknessMap,xt=!!m.gradientMap,Ct=!!m.alphaMap,dt=m.alphaTest>0,rt=!!m.alphaHash,Lt=!!m.extensions;let Kt=ri;m.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Kt=i.toneMapping);const _e={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:it,fragmentShader:Z,defines:m.defines,customVertexShaderID:st,customFragmentShaderID:k,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:M,batching:gt,batchingColor:gt&&R._colorsTexture!==null,instancing:ct,instancingColor:ct&&R.instanceColor!==null,instancingMorph:ct&&R.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:rs,alphaToCoverage:!!m.alphaToCoverage,map:Et,matcap:Tt,envMap:B,envMapMode:B&&D.mapping,envMapCubeUVHeight:O,aoMap:$t,lightMap:Rt,bumpMap:ot,normalMap:ht,displacementMap:x&&Ft,emissiveMap:vt,normalMapObjectSpace:ht&&m.normalMapType===ud,normalMapTangentSpace:ht&&m.normalMapType===Kc,metalnessMap:zt,roughnessMap:oe,anisotropy:de,anisotropyMap:et,clearcoat:z,clearcoatMap:Nt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Dt,dispersion:L,iridescence:K,iridescenceMap:It,iridescenceThicknessMap:ut,sheen:nt,sheenColorMap:wt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:St,specularIntensityMap:jt,transmission:lt,transmissionMap:W,thicknessMap:pt,gradientMap:xt,opaque:m.transparent===!1&&m.blending===Qi&&m.alphaToCoverage===!1,alphaMap:Ct,alphaTest:dt,alphaHash:rt,combine:m.combine,mapUv:Et&&b(m.map.channel),aoMapUv:$t&&b(m.aoMap.channel),lightMapUv:Rt&&b(m.lightMap.channel),bumpMapUv:ot&&b(m.bumpMap.channel),normalMapUv:ht&&b(m.normalMap.channel),displacementMapUv:Ft&&b(m.displacementMap.channel),emissiveMapUv:vt&&b(m.emissiveMap.channel),metalnessMapUv:zt&&b(m.metalnessMap.channel),roughnessMapUv:oe&&b(m.roughnessMap.channel),anisotropyMapUv:et&&b(m.anisotropyMap.channel),clearcoatMapUv:Nt&&b(m.clearcoatMap.channel),clearcoatNormalMapUv:_t&&b(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&b(m.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&b(m.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&b(m.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&b(m.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&b(m.sheenRoughnessMap.channel),specularMapUv:Ut&&b(m.specularMap.channel),specularColorMapUv:St&&b(m.specularColorMap.channel),specularIntensityMapUv:jt&&b(m.specularIntensityMap.channel),transmissionMapUv:W&&b(m.transmissionMap.channel),thicknessMapUv:pt&&b(m.thicknessMap.channel),alphaMapUv:Ct&&b(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ht||de),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Et||Ct),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:tt,skinning:R.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Et&&m.map.isVideoTexture===!0&&ae.getTransfer(m.map.colorSpace)===pe,decodeVideoTextureEmissive:vt&&m.emissiveMap.isVideoTexture===!0&&ae.getTransfer(m.emissiveMap.colorSpace)===pe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ke,flipSided:m.side===Xe,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Lt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&m.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return _e.vertexUv1s=f.has(1),_e.vertexUv2s=f.has(2),_e.vertexUv3s=f.has(3),f.clear(),_e}function l(m){const p=[];if(m.shaderID?p.push(m.shaderID):(p.push(m.customVertexShaderID),p.push(m.customFragmentShaderID)),m.defines!==void 0)for(const A in m.defines)p.push(A),p.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(_(p,m),E(p,m),p.push(i.outputColorSpace)),p.push(m.customProgramCacheKey),p.join()}function _(m,p){m.push(p.precision),m.push(p.outputColorSpace),m.push(p.envMapMode),m.push(p.envMapCubeUVHeight),m.push(p.mapUv),m.push(p.alphaMapUv),m.push(p.lightMapUv),m.push(p.aoMapUv),m.push(p.bumpMapUv),m.push(p.normalMapUv),m.push(p.displacementMapUv),m.push(p.emissiveMapUv),m.push(p.metalnessMapUv),m.push(p.roughnessMapUv),m.push(p.anisotropyMapUv),m.push(p.clearcoatMapUv),m.push(p.clearcoatNormalMapUv),m.push(p.clearcoatRoughnessMapUv),m.push(p.iridescenceMapUv),m.push(p.iridescenceThicknessMapUv),m.push(p.sheenColorMapUv),m.push(p.sheenRoughnessMapUv),m.push(p.specularMapUv),m.push(p.specularColorMapUv),m.push(p.specularIntensityMapUv),m.push(p.transmissionMapUv),m.push(p.thicknessMapUv),m.push(p.combine),m.push(p.fogExp2),m.push(p.sizeAttenuation),m.push(p.morphTargetsCount),m.push(p.morphAttributeCount),m.push(p.numDirLights),m.push(p.numPointLights),m.push(p.numSpotLights),m.push(p.numSpotLightMaps),m.push(p.numHemiLights),m.push(p.numRectAreaLights),m.push(p.numDirLightShadows),m.push(p.numPointLightShadows),m.push(p.numSpotLightShadows),m.push(p.numSpotLightShadowsWithMaps),m.push(p.numLightProbes),m.push(p.shadowMapType),m.push(p.toneMapping),m.push(p.numClippingPlanes),m.push(p.numClipIntersection),m.push(p.depthPacking)}function E(m,p){o.disableAll(),p.supportsVertexTextures&&o.enable(0),p.instancing&&o.enable(1),p.instancingColor&&o.enable(2),p.instancingMorph&&o.enable(3),p.matcap&&o.enable(4),p.envMap&&o.enable(5),p.normalMapObjectSpace&&o.enable(6),p.normalMapTangentSpace&&o.enable(7),p.clearcoat&&o.enable(8),p.iridescence&&o.enable(9),p.alphaTest&&o.enable(10),p.vertexColors&&o.enable(11),p.vertexAlphas&&o.enable(12),p.vertexUv1s&&o.enable(13),p.vertexUv2s&&o.enable(14),p.vertexUv3s&&o.enable(15),p.vertexTangents&&o.enable(16),p.anisotropy&&o.enable(17),p.alphaHash&&o.enable(18),p.batching&&o.enable(19),p.dispersion&&o.enable(20),p.batchingColor&&o.enable(21),p.gradientMap&&o.enable(22),m.push(o.mask),o.disableAll(),p.fog&&o.enable(0),p.useFog&&o.enable(1),p.flatShading&&o.enable(2),p.logarithmicDepthBuffer&&o.enable(3),p.reversedDepthBuffer&&o.enable(4),p.skinning&&o.enable(5),p.morphTargets&&o.enable(6),p.morphNormals&&o.enable(7),p.morphColors&&o.enable(8),p.premultipliedAlpha&&o.enable(9),p.shadowMapEnabled&&o.enable(10),p.doubleSided&&o.enable(11),p.flipSided&&o.enable(12),p.useDepthPacking&&o.enable(13),p.dithering&&o.enable(14),p.transmission&&o.enable(15),p.sheen&&o.enable(16),p.opaque&&o.enable(17),p.pointsUvs&&o.enable(18),p.decodeVideoTexture&&o.enable(19),p.decodeVideoTextureEmissive&&o.enable(20),p.alphaToCoverage&&o.enable(21),m.push(o.mask)}function u(m){const p=T[m.type];let A;if(p){const C=bn[p];A=Gd.clone(C.uniforms)}else A=m.uniforms;return A}function w(m,p){let A;for(let C=0,R=g.length;C<R;C++){const P=g[C];if(P.cacheKey===p){A=P,++A.usedTimes;break}}return A===void 0&&(A=new _1(i,p,m,r),g.push(A)),A}function S(m){if(--m.usedTimes===0){const p=g.indexOf(m);g[p]=g[g.length-1],g.pop(),m.destroy()}}function d(m){c.remove(m)}function v(){c.dispose()}return{getParameters:h,getProgramCacheKey:l,getUniforms:u,acquireProgram:w,releaseProgram:S,releaseShaderCache:d,programs:g,dispose:v}}function S1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(y,x,M,T,b,h){let l=i[t];return l===void 0?(l={id:y.id,object:y,geometry:x,material:M,groupOrder:T,renderOrder:y.renderOrder,z:b,group:h},i[t]=l):(l.id=y.id,l.object=y,l.geometry=x,l.material=M,l.groupOrder=T,l.renderOrder=y.renderOrder,l.z=b,l.group=h),t++,l}function o(y,x,M,T,b,h){const l=a(y,x,M,T,b,h);M.transmission>0?n.push(l):M.transparent===!0?s.push(l):e.push(l)}function c(y,x,M,T,b,h){const l=a(y,x,M,T,b,h);M.transmission>0?n.unshift(l):M.transparent===!0?s.unshift(l):e.unshift(l)}function f(y,x){e.length>1&&e.sort(y||b1),n.length>1&&n.sort(x||pc),s.length>1&&s.sort(x||pc)}function g(){for(let y=t,x=i.length;y<x;y++){const M=i[y];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:g,sort:f}}function w1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new mc,i.set(n,[a])):s>=r.length?(a=new mc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function E1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function T1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let A1=0;function C1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R1(i){const t=new E1,e=T1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new H);const s=new H,r=new ve,a=new ve;function o(f){let g=0,y=0,x=0;for(let m=0;m<9;m++)n.probe[m].set(0,0,0);let M=0,T=0,b=0,h=0,l=0,_=0,E=0,u=0,w=0,S=0,d=0;f.sort(C1);for(let m=0,p=f.length;m<p;m++){const A=f[m],C=A.color,R=A.intensity,P=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)g+=C.r*R,y+=C.g*R,x+=C.b*R;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],R);d++}else if(A.isDirectionalLight){const N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const D=A.shadow,O=e.get(A);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,n.directionalShadow[M]=O,n.directionalShadowMap[M]=U,n.directionalShadowMatrix[M]=A.shadow.matrix,_++}n.directional[M]=N,M++}else if(A.isSpotLight){const N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(C).multiplyScalar(R),N.distance=P,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[b]=N;const D=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,D.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[b]=D.matrix,A.castShadow){const O=e.get(A);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,n.spotShadow[b]=O,n.spotShadowMap[b]=U,u++}b++}else if(A.isRectAreaLight){const N=t.get(A);N.color.copy(C).multiplyScalar(R),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[h]=N,h++}else if(A.isPointLight){const N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){const D=A.shadow,O=e.get(A);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,O.shadowCameraNear=D.camera.near,O.shadowCameraFar=D.camera.far,n.pointShadow[T]=O,n.pointShadowMap[T]=U,n.pointShadowMatrix[T]=A.shadow.matrix,E++}n.point[T]=N,T++}else if(A.isHemisphereLight){const N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(R),N.groundColor.copy(A.groundColor).multiplyScalar(R),n.hemi[l]=N,l++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=y,n.ambient[2]=x;const v=n.hash;(v.directionalLength!==M||v.pointLength!==T||v.spotLength!==b||v.rectAreaLength!==h||v.hemiLength!==l||v.numDirectionalShadows!==_||v.numPointShadows!==E||v.numSpotShadows!==u||v.numSpotMaps!==w||v.numLightProbes!==d)&&(n.directional.length=M,n.spot.length=b,n.rectArea.length=h,n.point.length=T,n.hemi.length=l,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=u,n.spotShadowMap.length=u,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=u+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=d,v.directionalLength=M,v.pointLength=T,v.spotLength=b,v.rectAreaLength=h,v.hemiLength=l,v.numDirectionalShadows=_,v.numPointShadows=E,v.numSpotShadows=u,v.numSpotMaps=w,v.numLightProbes=d,n.version=A1++)}function c(f,g){let y=0,x=0,M=0,T=0,b=0;const h=g.matrixWorldInverse;for(let l=0,_=f.length;l<_;l++){const E=f[l];if(E.isDirectionalLight){const u=n.directional[y];u.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),u.direction.sub(s),u.direction.transformDirection(h),y++}else if(E.isSpotLight){const u=n.spot[M];u.position.setFromMatrixPosition(E.matrixWorld),u.position.applyMatrix4(h),u.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),u.direction.sub(s),u.direction.transformDirection(h),M++}else if(E.isRectAreaLight){const u=n.rectArea[T];u.position.setFromMatrixPosition(E.matrixWorld),u.position.applyMatrix4(h),a.identity(),r.copy(E.matrixWorld),r.premultiply(h),a.extractRotation(r),u.halfWidth.set(E.width*.5,0,0),u.halfHeight.set(0,E.height*.5,0),u.halfWidth.applyMatrix4(a),u.halfHeight.applyMatrix4(a),T++}else if(E.isPointLight){const u=n.point[x];u.position.setFromMatrixPosition(E.matrixWorld),u.position.applyMatrix4(h),x++}else if(E.isHemisphereLight){const u=n.hemi[b];u.direction.setFromMatrixPosition(E.matrixWorld),u.direction.transformDirection(h),b++}}}return{setup:o,setupView:c,state:n}}function gc(i){const t=new R1(i),e=[],n=[];function s(g){f.camera=g,e.length=0,n.length=0}function r(g){e.push(g)}function a(g){n.push(g)}function o(){t.setup(e)}function c(g){t.setupView(e,g)}const f={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function P1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new gc(i),t.set(s,[o])):r>=a.length?(o=new gc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function I1(i,t,e){let n=new Zo;const s=new Xt,r=new Xt,a=new Ee,o=new sf({depthPacking:fd}),c=new rf,f={},g=e.maxTextureSize,y={[oi]:Xe,[Xe]:oi,[ke]:ke},x=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new se;T.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new mt(T,x),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let l=this.type;this.render=function(S,d,v){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||S.length===0)return;const m=i.getRenderTarget(),p=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(si),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const R=l!==Bn&&this.type===Bn,P=l===Bn&&this.type!==Bn;for(let U=0,N=S.length;U<N;U++){const D=S[U],O=D.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const G=O.getFrameExtents();if(s.multiply(G),r.copy(O.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/G.x),s.x=r.x*G.x,O.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/G.y),s.y=r.y*G.y,O.mapSize.y=r.y)),O.map===null||R===!0||P===!0){const X=this.type!==Bn?{minFilter:_n,magFilter:_n}:{};O.map!==null&&O.map.dispose(),O.map=new Ri(s.x,s.y,X),O.map.texture.name=D.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const V=O.getViewportCount();for(let X=0;X<V;X++){const Q=O.getViewport(X);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(a),O.updateMatrices(D,X),n=O.getFrustum(),u(d,v,O.camera,D,this.type)}O.isPointLightShadow!==!0&&this.type===Bn&&_(O,v),O.needsUpdate=!1}l=this.type,h.needsUpdate=!1,i.setRenderTarget(m,p,A)};function _(S,d){const v=t.update(b);x.defines.VSM_SAMPLES!==S.blurSamples&&(x.defines.VSM_SAMPLES=S.blurSamples,M.defines.VSM_SAMPLES=S.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ri(s.x,s.y)),x.uniforms.shadow_pass.value=S.map.texture,x.uniforms.resolution.value=S.mapSize,x.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,v,x,b,null),M.uniforms.shadow_pass.value=S.mapPass.texture,M.uniforms.resolution.value=S.mapSize,M.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,v,M,b,null)}function E(S,d,v,m){let p=null;const A=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)p=A;else if(p=v.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const C=p.uuid,R=d.uuid;let P=f[C];P===void 0&&(P={},f[C]=P);let U=P[R];U===void 0&&(U=p.clone(),P[R]=U,d.addEventListener("dispose",w)),p=U}if(p.visible=d.visible,p.wireframe=d.wireframe,m===Bn?p.side=d.shadowSide!==null?d.shadowSide:d.side:p.side=d.shadowSide!==null?d.shadowSide:y[d.side],p.alphaMap=d.alphaMap,p.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,p.map=d.map,p.clipShadows=d.clipShadows,p.clippingPlanes=d.clippingPlanes,p.clipIntersection=d.clipIntersection,p.displacementMap=d.displacementMap,p.displacementScale=d.displacementScale,p.displacementBias=d.displacementBias,p.wireframeLinewidth=d.wireframeLinewidth,p.linewidth=d.linewidth,v.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const C=i.properties.get(p);C.light=v}return p}function u(S,d,v,m,p){if(S.visible===!1)return;if(S.layers.test(d.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&p===Bn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);const R=t.update(S),P=S.material;if(Array.isArray(P)){const U=R.groups;for(let N=0,D=U.length;N<D;N++){const O=U[N],G=P[O.materialIndex];if(G&&G.visible){const V=E(S,G,m,p);S.onBeforeShadow(i,S,d,v,R,V,O),i.renderBufferDirect(v,null,R,V,S,O),S.onAfterShadow(i,S,d,v,R,V,O)}}}else if(P.visible){const U=E(S,P,m,p);S.onBeforeShadow(i,S,d,v,R,U,null),i.renderBufferDirect(v,null,R,U,S,null),S.onAfterShadow(i,S,d,v,R,U,null)}}const C=S.children;for(let R=0,P=C.length;R<P;R++)u(C[R],d,v,m,p)}function w(S){S.target.removeEventListener("dispose",w);for(const v in f){const m=f[v],p=S.target.uuid;p in m&&(m[p].dispose(),delete m[p])}}}const U1={[qa]:Ya,[Ka]:Ja,[Za]:Qa,[ns]:ja,[Ya]:qa,[Ja]:Ka,[Qa]:Za,[ja]:ns};function N1(i,t){function e(){let W=!1;const pt=new Ee;let xt=null;const Ct=new Ee(0,0,0,0);return{setMask:function(dt){xt!==dt&&!W&&(i.colorMask(dt,dt,dt,dt),xt=dt)},setLocked:function(dt){W=dt},setClear:function(dt,rt,Lt,Kt,_e){_e===!0&&(dt*=Kt,rt*=Kt,Lt*=Kt),pt.set(dt,rt,Lt,Kt),Ct.equals(pt)===!1&&(i.clearColor(dt,rt,Lt,Kt),Ct.copy(pt))},reset:function(){W=!1,xt=null,Ct.set(-1,0,0,0)}}}function n(){let W=!1,pt=!1,xt=null,Ct=null,dt=null;return{setReversed:function(rt){if(pt!==rt){const Lt=t.get("EXT_clip_control");rt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),pt=rt;const Kt=dt;dt=null,this.setClear(Kt)}},getReversed:function(){return pt},setTest:function(rt){rt?$(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(rt){xt!==rt&&!W&&(i.depthMask(rt),xt=rt)},setFunc:function(rt){if(pt&&(rt=U1[rt]),Ct!==rt){switch(rt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=rt}},setLocked:function(rt){W=rt},setClear:function(rt){dt!==rt&&(pt&&(rt=1-rt),i.clearDepth(rt),dt=rt)},reset:function(){W=!1,xt=null,Ct=null,dt=null,pt=!1}}}function s(){let W=!1,pt=null,xt=null,Ct=null,dt=null,rt=null,Lt=null,Kt=null,_e=null;return{setTest:function(fe){W||(fe?$(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(fe){pt!==fe&&!W&&(i.stencilMask(fe),pt=fe)},setFunc:function(fe,Dn,Mn){(xt!==fe||Ct!==Dn||dt!==Mn)&&(i.stencilFunc(fe,Dn,Mn),xt=fe,Ct=Dn,dt=Mn)},setOp:function(fe,Dn,Mn){(rt!==fe||Lt!==Dn||Kt!==Mn)&&(i.stencilOp(fe,Dn,Mn),rt=fe,Lt=Dn,Kt=Mn)},setLocked:function(fe){W=fe},setClear:function(fe){_e!==fe&&(i.clearStencil(fe),_e=fe)},reset:function(){W=!1,pt=null,xt=null,Ct=null,dt=null,rt=null,Lt=null,Kt=null,_e=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,f=new WeakMap;let g={},y={},x=new WeakMap,M=[],T=null,b=!1,h=null,l=null,_=null,E=null,u=null,w=null,S=null,d=new te(0,0,0),v=0,m=!1,p=null,A=null,C=null,R=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,D=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=D>=1):O.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=D>=2);let G=null,V={};const X=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),it=new Ee().fromArray(X),Z=new Ee().fromArray(Q);function st(W,pt,xt,Ct){const dt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(W,rt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<xt;Lt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(pt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return rt}const k={};k[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(ns),ot(!1),ht(dl),$(i.CULL_FACE),$t(si);function $(W){g[W]!==!0&&(i.enable(W),g[W]=!0)}function tt(W){g[W]!==!1&&(i.disable(W),g[W]=!1)}function ct(W,pt){return y[W]!==pt?(i.bindFramebuffer(W,pt),y[W]=pt,W===i.DRAW_FRAMEBUFFER&&(y[i.FRAMEBUFFER]=pt),W===i.FRAMEBUFFER&&(y[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function gt(W,pt){let xt=M,Ct=!1;if(W){xt=x.get(pt),xt===void 0&&(xt=[],x.set(pt,xt));const dt=W.textures;if(xt.length!==dt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Lt=dt.length;rt<Lt;rt++)xt[rt]=i.COLOR_ATTACHMENT0+rt;xt.length=dt.length,Ct=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(xt)}function Et(W){return T!==W?(i.useProgram(W),T=W,!0):!1}const Tt={[Si]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};Tt[Bh]=i.MIN,Tt[Hh]=i.MAX;const B={[Gh]:i.ZERO,[Vh]:i.ONE,[Wh]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[$h]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Kh]:i.ONE_MINUS_DST_COLOR,[qh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Qh]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(W,pt,xt,Ct,dt,rt,Lt,Kt,_e,fe){if(W===si){b===!0&&(tt(i.BLEND),b=!1);return}if(b===!1&&($(i.BLEND),b=!0),W!==Oh){if(W!==h||fe!==m){if((l!==Si||u!==Si)&&(i.blendEquation(i.FUNC_ADD),l=Si,u=Si),fe)switch(W){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wa:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,E=null,w=null,S=null,d.set(0,0,0),v=0,h=W,m=fe}return}dt=dt||pt,rt=rt||xt,Lt=Lt||Ct,(pt!==l||dt!==u)&&(i.blendEquationSeparate(Tt[pt],Tt[dt]),l=pt,u=dt),(xt!==_||Ct!==E||rt!==w||Lt!==S)&&(i.blendFuncSeparate(B[xt],B[Ct],B[rt],B[Lt]),_=xt,E=Ct,w=rt,S=Lt),(Kt.equals(d)===!1||_e!==v)&&(i.blendColor(Kt.r,Kt.g,Kt.b,_e),d.copy(Kt),v=_e),h=W,m=!1}function Rt(W,pt){W.side===ke?tt(i.CULL_FACE):$(i.CULL_FACE);let xt=W.side===Xe;pt&&(xt=!xt),ot(xt),W.blending===Qi&&W.transparent===!1?$t(si):$t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);const Ct=W.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),vt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(W){p!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),p=W)}function ht(W){W!==Nh?($(i.CULL_FACE),W!==A&&(W===dl?i.cullFace(i.BACK):W===Fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),A=W}function Ft(W){W!==C&&(N&&i.lineWidth(W),C=W)}function vt(W,pt,xt){W?($(i.POLYGON_OFFSET_FILL),(R!==pt||P!==xt)&&(i.polygonOffset(pt,xt),R=pt,P=xt)):tt(i.POLYGON_OFFSET_FILL)}function zt(W){W?$(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function oe(W){W===void 0&&(W=i.TEXTURE0+U-1),G!==W&&(i.activeTexture(W),G=W)}function de(W,pt,xt){xt===void 0&&(G===null?xt=i.TEXTURE0+U-1:xt=G);let Ct=V[xt];Ct===void 0&&(Ct={type:void 0,texture:void 0},V[xt]=Ct),(Ct.type!==W||Ct.texture!==pt)&&(G!==xt&&(i.activeTexture(xt),G=xt),i.bindTexture(W,pt||k[W]),Ct.type=W,Ct.texture=pt)}function z(){const W=V[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(W){it.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),it.copy(W))}function Wt(W){Z.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function Ut(W,pt){let xt=f.get(pt);xt===void 0&&(xt=new WeakMap,f.set(pt,xt));let Ct=xt.get(W);Ct===void 0&&(Ct=i.getUniformBlockIndex(pt,W.name),xt.set(W,Ct))}function St(W,pt){const Ct=f.get(pt).get(W);c.get(pt)!==Ct&&(i.uniformBlockBinding(pt,Ct,W.__bindingPointIndex),c.set(pt,Ct))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),g={},G=null,V={},y={},x=new WeakMap,M=[],T=null,b=!1,h=null,l=null,_=null,E=null,u=null,w=null,S=null,d=new te(0,0,0),v=0,m=!1,p=null,A=null,C=null,R=null,P=null,it.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:tt,bindFramebuffer:ct,drawBuffers:gt,useProgram:Et,setBlending:$t,setMaterial:Rt,setFlipSided:ot,setCullFace:ht,setLineWidth:Ft,setPolygonOffset:vt,setScissorTest:zt,activeTexture:oe,bindTexture:de,unbindTexture:z,compressedTexImage2D:L,compressedTexImage3D:K,texImage2D:It,texImage3D:ut,updateUBOMapping:Ut,uniformBlockBinding:St,texStorage2D:_t,texStorage3D:Dt,texSubImage2D:nt,texSubImage3D:lt,compressedTexSubImage2D:et,compressedTexSubImage3D:Nt,scissor:wt,viewport:Wt,reset:jt}}function F1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Xt,g=new WeakMap;let y;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(z,L){return M?new OffscreenCanvas(z,L):Dr("canvas")}function b(z,L,K){let nt=1;const lt=de(z);if((lt.width>K||lt.height>K)&&(nt=K/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){const et=Math.floor(nt*lt.width),Nt=Math.floor(nt*lt.height);y===void 0&&(y=T(et,Nt));const _t=L?T(et,Nt):y;return _t.width=et,_t.height=Nt,_t.getContext("2d").drawImage(z,0,0,et,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+et+"x"+Nt+")."),_t}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),z;return z}function h(z){return z.generateMipmaps}function l(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(z,L,K,nt,lt=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let et=L;if(L===i.RED&&(K===i.FLOAT&&(et=i.R32F),K===i.HALF_FLOAT&&(et=i.R16F),K===i.UNSIGNED_BYTE&&(et=i.R8)),L===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.R8UI),K===i.UNSIGNED_SHORT&&(et=i.R16UI),K===i.UNSIGNED_INT&&(et=i.R32UI),K===i.BYTE&&(et=i.R8I),K===i.SHORT&&(et=i.R16I),K===i.INT&&(et=i.R32I)),L===i.RG&&(K===i.FLOAT&&(et=i.RG32F),K===i.HALF_FLOAT&&(et=i.RG16F),K===i.UNSIGNED_BYTE&&(et=i.RG8)),L===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RG8UI),K===i.UNSIGNED_SHORT&&(et=i.RG16UI),K===i.UNSIGNED_INT&&(et=i.RG32UI),K===i.BYTE&&(et=i.RG8I),K===i.SHORT&&(et=i.RG16I),K===i.INT&&(et=i.RG32I)),L===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGB8UI),K===i.UNSIGNED_SHORT&&(et=i.RGB16UI),K===i.UNSIGNED_INT&&(et=i.RGB32UI),K===i.BYTE&&(et=i.RGB8I),K===i.SHORT&&(et=i.RGB16I),K===i.INT&&(et=i.RGB32I)),L===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),K===i.UNSIGNED_INT&&(et=i.RGBA32UI),K===i.BYTE&&(et=i.RGBA8I),K===i.SHORT&&(et=i.RGBA16I),K===i.INT&&(et=i.RGBA32I)),L===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),L===i.RGBA){const Nt=lt?Pr:ae.getTransfer(nt);K===i.FLOAT&&(et=i.RGBA32F),K===i.HALF_FLOAT&&(et=i.RGBA16F),K===i.UNSIGNED_BYTE&&(et=Nt===pe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function u(z,L){let K;return z?L===null||L===Ci||L===Cs?K=i.DEPTH24_STENCIL8:L===Wn?K=i.DEPTH32F_STENCIL8:L===As&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ci||L===Cs?K=i.DEPTH_COMPONENT24:L===Wn?K=i.DEPTH_COMPONENT32F:L===As&&(K=i.DEPTH_COMPONENT16),K}function w(z,L){return h(z)===!0||z.isFramebufferTexture&&z.minFilter!==_n&&z.minFilter!==An?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function S(z){const L=z.target;L.removeEventListener("dispose",S),v(L),L.isVideoTexture&&g.delete(L)}function d(z){const L=z.target;L.removeEventListener("dispose",d),p(L)}function v(z){const L=n.get(z);if(L.__webglInit===void 0)return;const K=z.source,nt=x.get(K);if(nt){const lt=nt[L.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&m(z),Object.keys(nt).length===0&&x.delete(K)}n.remove(z)}function m(z){const L=n.get(z);i.deleteTexture(L.__webglTexture);const K=z.source,nt=x.get(K);delete nt[L.__cacheKey],a.memory.textures--}function p(z){const L=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(L.__webglFramebuffer[nt]))for(let lt=0;lt<L.__webglFramebuffer[nt].length;lt++)i.deleteFramebuffer(L.__webglFramebuffer[nt][lt]);else i.deleteFramebuffer(L.__webglFramebuffer[nt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[nt])}else{if(Array.isArray(L.__webglFramebuffer))for(let nt=0;nt<L.__webglFramebuffer.length;nt++)i.deleteFramebuffer(L.__webglFramebuffer[nt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let nt=0;nt<L.__webglColorRenderbuffer.length;nt++)L.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[nt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const K=z.textures;for(let nt=0,lt=K.length;nt<lt;nt++){const et=n.get(K[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(K[nt])}n.remove(z)}let A=0;function C(){A=0}function R(){const z=A;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),A+=1,z}function P(z){const L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function U(z,L){const K=n.get(z);if(z.isVideoTexture&&zt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){const nt=z.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(K,z,L);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+L)}function N(z,L){const K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){k(K,z,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+L)}function D(z,L){const K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){k(K,z,L);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+L)}function O(z,L){const K=n.get(z);if(z.version>0&&K.__version!==z.version){$(K,z,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+L)}const G={[no]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},V={[_n]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},X={[pd]:i.NEVER,[yd]:i.ALWAYS,[md]:i.LESS,[Zc]:i.LEQUAL,[gd]:i.EQUAL,[xd]:i.GEQUAL,[_d]:i.GREATER,[vd]:i.NOTEQUAL};function Q(z,L){if(L.type===Wn&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===An||L.magFilter===Kr||L.magFilter===Gs||L.magFilter===Ti||L.minFilter===An||L.minFilter===Kr||L.minFilter===Gs||L.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,G[L.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,G[L.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,G[L.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,V[L.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,V[L.minFilter]),L.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,X[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===_n||L.minFilter!==Gs&&L.minFilter!==Ti||L.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function it(z,L){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",S));const nt=L.source;let lt=x.get(nt);lt===void 0&&(lt={},x.set(nt,lt));const et=P(L);if(et!==z.__cacheKey){lt[et]===void 0&&(lt[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),lt[et].usedTimes++;const Nt=lt[z.__cacheKey];Nt!==void 0&&(lt[z.__cacheKey].usedTimes--,Nt.usedTimes===0&&m(L)),z.__cacheKey=et,z.__webglTexture=lt[et].texture}return K}function Z(z,L,K){return Math.floor(Math.floor(z/K)/L)}function st(z,L,K,nt){const et=z.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,K,nt,L.data);else{et.sort((ut,wt)=>ut.start-wt.start);let Nt=0;for(let ut=1;ut<et.length;ut++){const wt=et[Nt],Wt=et[ut],Ut=wt.start+wt.count,St=Z(Wt.start,L.width,4),jt=Z(wt.start,L.width,4);Wt.start<=Ut+1&&St===jt&&Z(Wt.start+Wt.count-1,L.width,4)===St?wt.count=Math.max(wt.count,Wt.start+Wt.count-wt.start):(++Nt,et[Nt]=Wt)}et.length=Nt+1;const _t=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let ut=0,wt=et.length;ut<wt;ut++){const Wt=et[ut],Ut=Math.floor(Wt.start/4),St=Math.ceil(Wt.count/4),jt=Ut%L.width,W=Math.floor(Ut/L.width),pt=St,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,jt,W,pt,xt,K,nt,L.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function k(z,L,K){let nt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(nt=i.TEXTURE_3D);const lt=it(z,L),et=L.source;e.bindTexture(nt,z.__webglTexture,i.TEXTURE0+K);const Nt=n.get(et);if(et.version!==Nt.__version||lt===!0){e.activeTexture(i.TEXTURE0+K);const _t=ae.getPrimaries(ae.workingColorSpace),Dt=L.colorSpace===ii?null:ae.getPrimaries(L.colorSpace),It=L.colorSpace===ii||_t===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ut=b(L.image,!1,s.maxTextureSize);ut=oe(L,ut);const wt=r.convert(L.format,L.colorSpace),Wt=r.convert(L.type);let Ut=E(L.internalFormat,wt,Wt,L.colorSpace,L.isVideoTexture);Q(nt,L);let St;const jt=L.mipmaps,W=L.isVideoTexture!==!0,pt=Nt.__version===void 0||lt===!0,xt=et.dataReady,Ct=w(L,ut);if(L.isDepthTexture)Ut=u(L.format===Ps,L.type),pt&&(W?e.texStorage2D(i.TEXTURE_2D,1,Ut,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ut.width,ut.height,0,wt,Wt,null));else if(L.isDataTexture)if(jt.length>0){W&&pt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ut,jt[0].width,jt[0].height);for(let dt=0,rt=jt.length;dt<rt;dt++)St=jt[dt],W?xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,wt,Wt,St.data):e.texImage2D(i.TEXTURE_2D,dt,Ut,St.width,St.height,0,wt,Wt,St.data);L.generateMipmaps=!1}else W?(pt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ut,ut.width,ut.height),xt&&st(L,ut,wt,Wt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ut.width,ut.height,0,wt,Wt,ut.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){W&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Ut,jt[0].width,jt[0].height,ut.depth);for(let dt=0,rt=jt.length;dt<rt;dt++)if(St=jt[dt],L.format!==gn)if(wt!==null)if(W){if(xt)if(L.layerUpdates.size>0){const Lt=$l(St.width,St.height,L.format,L.type);for(const Kt of L.layerUpdates){const _e=St.data.subarray(Kt*Lt/St.data.BYTES_PER_ELEMENT,(Kt+1)*Lt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Kt,St.width,St.height,1,wt,_e)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,ut.depth,wt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Ut,St.width,St.height,ut.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,ut.depth,wt,Wt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Ut,St.width,St.height,ut.depth,0,wt,Wt,St.data)}else{W&&pt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ut,jt[0].width,jt[0].height);for(let dt=0,rt=jt.length;dt<rt;dt++)St=jt[dt],L.format!==gn?wt!==null?W?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Ut,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,wt,Wt,St.data):e.texImage2D(i.TEXTURE_2D,dt,Ut,St.width,St.height,0,wt,Wt,St.data)}else if(L.isDataArrayTexture)if(W){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Ut,ut.width,ut.height,ut.depth),xt)if(L.layerUpdates.size>0){const dt=$l(ut.width,ut.height,L.format,L.type);for(const rt of L.layerUpdates){const Lt=ut.data.subarray(rt*dt/ut.data.BYTES_PER_ELEMENT,(rt+1)*dt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ut.width,ut.height,1,wt,Wt,Lt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,wt,Wt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ut.width,ut.height,ut.depth,0,wt,Wt,ut.data);else if(L.isData3DTexture)W?(pt&&e.texStorage3D(i.TEXTURE_3D,Ct,Ut,ut.width,ut.height,ut.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,wt,Wt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ut.width,ut.height,ut.depth,0,wt,Wt,ut.data);else if(L.isFramebufferTexture){if(pt)if(W)e.texStorage2D(i.TEXTURE_2D,Ct,Ut,ut.width,ut.height);else{let dt=ut.width,rt=ut.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Ut,dt,rt,0,wt,Wt,null),dt>>=1,rt>>=1}}else if(jt.length>0){if(W&&pt){const dt=de(jt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Ut,dt.width,dt.height)}for(let dt=0,rt=jt.length;dt<rt;dt++)St=jt[dt],W?xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt,Wt,St):e.texImage2D(i.TEXTURE_2D,dt,Ut,wt,Wt,St);L.generateMipmaps=!1}else if(W){if(pt){const dt=de(ut);e.texStorage2D(i.TEXTURE_2D,Ct,Ut,dt.width,dt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Wt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Ut,wt,Wt,ut);h(L)&&l(nt),Nt.__version=et.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function $(z,L,K){if(L.image.length!==6)return;const nt=it(z,L),lt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);const et=n.get(lt);if(lt.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+K);const Nt=ae.getPrimaries(ae.workingColorSpace),_t=L.colorSpace===ii?null:ae.getPrimaries(L.colorSpace),Dt=L.colorSpace===ii||Nt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const It=L.isCompressedTexture||L.image[0].isCompressedTexture,ut=L.image[0]&&L.image[0].isDataTexture,wt=[];for(let rt=0;rt<6;rt++)!It&&!ut?wt[rt]=b(L.image[rt],!0,s.maxCubemapSize):wt[rt]=ut?L.image[rt].image:L.image[rt],wt[rt]=oe(L,wt[rt]);const Wt=wt[0],Ut=r.convert(L.format,L.colorSpace),St=r.convert(L.type),jt=E(L.internalFormat,Ut,St,L.colorSpace),W=L.isVideoTexture!==!0,pt=et.__version===void 0||nt===!0,xt=lt.dataReady;let Ct=w(L,Wt);Q(i.TEXTURE_CUBE_MAP,L);let dt;if(It){W&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,jt,Wt.width,Wt.height);for(let rt=0;rt<6;rt++){dt=wt[rt].mipmaps;for(let Lt=0;Lt<dt.length;Lt++){const Kt=dt[Lt];L.format!==gn?Ut!==null?W?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt,0,0,Kt.width,Kt.height,Ut,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt,jt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt,0,0,Kt.width,Kt.height,Ut,St,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt,jt,Kt.width,Kt.height,0,Ut,St,Kt.data)}}}else{if(dt=L.mipmaps,W&&pt){dt.length>0&&Ct++;const rt=de(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ut){W?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,wt[rt].width,wt[rt].height,Ut,St,wt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,wt[rt].width,wt[rt].height,0,Ut,St,wt[rt].data);for(let Lt=0;Lt<dt.length;Lt++){const _e=dt[Lt].image[rt].image;W?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt+1,0,0,_e.width,_e.height,Ut,St,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt+1,jt,_e.width,_e.height,0,Ut,St,_e.data)}}else{W?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ut,St,wt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,Ut,St,wt[rt]);for(let Lt=0;Lt<dt.length;Lt++){const Kt=dt[Lt];W?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt+1,0,0,Ut,St,Kt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt+1,jt,Ut,St,Kt.image[rt])}}}h(L)&&l(i.TEXTURE_CUBE_MAP),et.__version=lt.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function tt(z,L,K,nt,lt,et){const Nt=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),Dt=E(K.internalFormat,Nt,_t,K.colorSpace),It=n.get(L),ut=n.get(K);if(ut.__renderTarget=L,!It.__hasExternalTextures){const wt=Math.max(1,L.width>>et),Wt=Math.max(1,L.height>>et);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,et,Dt,wt,Wt,L.depth,0,Nt,_t,null):e.texImage2D(lt,et,Dt,wt,Wt,0,Nt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),vt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,lt,ut.__webglTexture,0,Ft(L)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,lt,ut.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(z,L,K){if(i.bindRenderbuffer(i.RENDERBUFFER,z),L.depthBuffer){const nt=L.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,et=u(L.stencilBuffer,lt),Nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Ft(L);vt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,et,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,et,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,z)}else{const nt=L.textures;for(let lt=0;lt<nt.length;lt++){const et=nt[lt],Nt=r.convert(et.format,et.colorSpace),_t=r.convert(et.type),Dt=E(et.internalFormat,Nt,_t,et.colorSpace),It=Ft(L);K&&vt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Dt,L.width,L.height):vt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Dt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(z,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(L.depthTexture);nt.__renderTarget=L,(!nt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),U(L.depthTexture,0);const lt=nt.__webglTexture,et=Ft(L);if(L.depthTexture.format===Rs)vt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(L.depthTexture.format===Ps)vt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Et(z){const L=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){const nt=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),nt){const lt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),L.__depthDisposeCallback=lt}L.__boundDepthTexture=nt}if(z.depthTexture&&!L.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const nt=z.texture.mipmaps;nt&&nt.length>0?gt(L.__webglFramebuffer[0],z):gt(L.__webglFramebuffer,z)}else if(K){L.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[nt]),L.__webglDepthbuffer[nt]===void 0)L.__webglDepthbuffer[nt]=i.createRenderbuffer(),ct(L.__webglDepthbuffer[nt],z,!1);else{const lt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=L.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,et)}}else{const nt=z.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),ct(L.__webglDepthbuffer,z,!1);else{const lt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(z,L,K){const nt=n.get(z);L!==void 0&&tt(nt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Et(z)}function B(z){const L=z.texture,K=n.get(z),nt=n.get(L);z.addEventListener("dispose",d);const lt=z.textures,et=z.isWebGLCubeRenderTarget===!0,Nt=lt.length>1;if(Nt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=L.version,a.memory.textures++),et){K.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer[_t]=[];for(let Dt=0;Dt<L.mipmaps.length;Dt++)K.__webglFramebuffer[_t][Dt]=i.createFramebuffer()}else K.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer=[];for(let _t=0;_t<L.mipmaps.length;_t++)K.__webglFramebuffer[_t]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let _t=0,Dt=lt.length;_t<Dt;_t++){const It=n.get(lt[_t]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&vt(z)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let _t=0;_t<lt.length;_t++){const Dt=lt[_t];K.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[_t]);const It=r.convert(Dt.format,Dt.colorSpace),ut=r.convert(Dt.type),wt=E(Dt.internalFormat,It,ut,Dt.colorSpace,z.isXRRenderTarget===!0),Wt=Ft(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,wt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,K.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(K.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Q(i.TEXTURE_CUBE_MAP,L);for(let _t=0;_t<6;_t++)if(L.mipmaps&&L.mipmaps.length>0)for(let Dt=0;Dt<L.mipmaps.length;Dt++)tt(K.__webglFramebuffer[_t][Dt],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt);else tt(K.__webglFramebuffer[_t],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);h(L)&&l(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let _t=0,Dt=lt.length;_t<Dt;_t++){const It=lt[_t],ut=n.get(It);let wt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(wt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,ut.__webglTexture),Q(wt,It),tt(K.__webglFramebuffer,z,It,i.COLOR_ATTACHMENT0+_t,wt,0),h(It)&&l(wt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(_t=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,nt.__webglTexture),Q(_t,L),L.mipmaps&&L.mipmaps.length>0)for(let Dt=0;Dt<L.mipmaps.length;Dt++)tt(K.__webglFramebuffer[Dt],z,L,i.COLOR_ATTACHMENT0,_t,Dt);else tt(K.__webglFramebuffer,z,L,i.COLOR_ATTACHMENT0,_t,0);h(L)&&l(_t),e.unbindTexture()}z.depthBuffer&&Et(z)}function $t(z){const L=z.textures;for(let K=0,nt=L.length;K<nt;K++){const lt=L[K];if(h(lt)){const et=_(z),Nt=n.get(lt).__webglTexture;e.bindTexture(et,Nt),l(et),e.unbindTexture()}}}const Rt=[],ot=[];function ht(z){if(z.samples>0){if(vt(z)===!1){const L=z.textures,K=z.width,nt=z.height;let lt=i.COLOR_BUFFER_BIT;const et=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(z),_t=L.length>1;if(_t)for(let It=0;It<L.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Dt=z.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<L.length;It++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const ut=n.get(L[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,K,nt,0,0,K,nt,lt,i.NEAREST),c===!0&&(Rt.length=0,ot.length=0,Rt.push(i.COLOR_ATTACHMENT0+It),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Rt.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let It=0;It<L.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const ut=n.get(L[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){const L=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Ft(z){return Math.min(s.maxSamples,z.samples)}function vt(z){const L=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function zt(z){const L=a.render.frame;g.get(z)!==L&&(g.set(z,L),z.update())}function oe(z,L){const K=z.colorSpace,nt=z.format,lt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==rs&&K!==ii&&(ae.getTransfer(K)===pe?(nt!==gn||lt!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),L}function de(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(f.width=z.naturalWidth||z.width,f.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(f.width=z.displayWidth,f.height=z.displayHeight):(f.width=z.width,f.height=z.height),f}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=D,this.setTextureCube=O,this.rebindTextures=Tt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=vt}function O1(i,t){function e(n,s=ii){let r;const a=ae.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===$c)return i.RGB;if(n===gn)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Yc)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===wr||n===Er||n===Tr||n===Ar)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fo||n===uo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Ao||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Po||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class B1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new lh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:k1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends ls{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,f=null,g=null,y=null,x=null,M=null,T=null;const b=typeof XRWebGLBinding!="undefined",h=new B1,l={},_=e.getContextAttributes();let E=null,u=null;const w=[],S=[],d=new Xt;let v=null;const m=new ln;m.viewport=new Ee;const p=new ln;p.viewport=new Ee;const A=[m,p],C=new lf;let R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=w[k];return $===void 0&&($=new va,w[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=w[k];return $===void 0&&($=new va,w[k]=$),$.getGripSpace()},this.getHand=function(k){let $=w[k];return $===void 0&&($=new va,w[k]=$),$.getHandSpace()};function U(k){const $=S.indexOf(k.inputSource);if($===-1)return;const tt=w[$];tt!==void 0&&(tt.update(k.inputSource,k.frame,f||a),tt.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",D);for(let k=0;k<w.length;k++){const $=S[k];$!==null&&(S[k]=null,w[k].disconnect($))}R=null,P=null,h.reset();for(const k in l)delete l[k];t.setRenderTarget(E),M=null,x=null,y=null,s=null,u=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(d.width,d.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(k){f=k},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return y===null&&b&&(y=new XRWebGLBinding(s,e)),y},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ct=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Ps:Rs,ct=_.stencil?Cs:Ci);const Et={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};y=this.getBinding(),x=y.createProjectionLayer(Et),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),u=new Ri(x.textureWidth,x.textureHeight,{format:gn,type:Rn,depthTexture:new oh(x.textureWidth,x.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};M=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),u=new Ri(M.framebufferWidth,M.framebufferHeight,{format:gn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function D(k){for(let $=0;$<k.removed.length;$++){const tt=k.removed[$],ct=S.indexOf(tt);ct>=0&&(S[ct]=null,w[ct].disconnect(tt))}for(let $=0;$<k.added.length;$++){const tt=k.added[$];let ct=S.indexOf(tt);if(ct===-1){for(let Et=0;Et<w.length;Et++)if(Et>=S.length){S.push(tt),ct=Et;break}else if(S[Et]===null){S[Et]=tt,ct=Et;break}if(ct===-1)break}const gt=w[ct];gt&&gt.connect(tt)}}const O=new H,G=new H;function V(k,$,tt){O.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(tt.matrixWorld);const ct=O.distanceTo(G),gt=$.projectionMatrix.elements,Et=tt.projectionMatrix.elements,Tt=gt[14]/(gt[10]-1),B=gt[14]/(gt[10]+1),$t=(gt[9]+1)/gt[5],Rt=(gt[9]-1)/gt[5],ot=(gt[8]-1)/gt[0],ht=(Et[8]+1)/Et[0],Ft=Tt*ot,vt=Tt*ht,zt=ct/(-ot+ht),oe=zt*-ot;if($.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(oe),k.translateZ(zt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),gt[10]===-1)k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const de=Tt+zt,z=B+zt,L=Ft-oe,K=vt+(ct-oe),nt=$t*B/z*de,lt=Rt*B/z*de;k.projectionMatrix.makePerspective(L,K,nt,lt,de,z),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function X(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let $=k.near,tt=k.far;h.texture!==null&&(h.depthNear>0&&($=h.depthNear),h.depthFar>0&&(tt=h.depthFar)),C.near=p.near=m.near=$,C.far=p.far=m.far=tt,(R!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=k.layers.mask|6,m.layers.mask=C.layers.mask&3,p.layers.mask=C.layers.mask&5;const ct=k.parent,gt=C.cameras;X(C,ct);for(let Et=0;Et<gt.length;Et++)X(gt[Et],ct);gt.length===2?V(C,m,p):C.projectionMatrix.copy(m.projectionMatrix),Q(k,C,ct)};function Q(k,$,tt){tt===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(tt.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Uo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&M===null))return c},this.setFoveation=function(k){c=k,x!==null&&(x.fixedFoveation=k),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=k)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(C)},this.getCameraTexture=function(k){return l[k]};let it=null;function Z(k,$){if(g=$.getViewerPose(f||a),T=$,g!==null){const tt=g.views;M!==null&&(t.setRenderTargetFramebuffer(u,M.framebuffer),t.setRenderTarget(u));let ct=!1;tt.length!==C.cameras.length&&(C.cameras.length=0,ct=!0);for(let B=0;B<tt.length;B++){const $t=tt[B];let Rt=null;if(M!==null)Rt=M.getViewport($t);else{const ht=y.getViewSubImage(x,$t);Rt=ht.viewport,B===0&&(t.setRenderTargetTextures(u,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(u))}let ot=A[B];ot===void 0&&(ot=new ln,ot.layers.enable(B),ot.viewport=new Ee,A[B]=ot),ot.matrix.fromArray($t.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray($t.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),B===0&&(C.matrix.copy(ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ct===!0&&C.cameras.push(ot)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){y=n.getBinding();const B=y.getDepthInformation(tt[0]);B&&B.isValid&&B.texture&&h.init(B,s.renderState)}if(gt&&gt.includes("camera-access")&&b){t.state.unbindTexture(),y=n.getBinding();for(let B=0;B<tt.length;B++){const $t=tt[B].camera;if($t){let Rt=l[$t];Rt||(Rt=new lh,l[$t]=Rt);const ot=y.getCameraImage($t);Rt.sourceTexture=ot}}}}for(let tt=0;tt<w.length;tt++){const ct=S[tt],gt=w[tt];ct!==null&&gt!==void 0&&gt.update(ct,$,f||a)}it&&it(k,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),T=null}const st=new ph;st.setAnimationLoop(Z),this.setAnimationLoop=function(k){it=k},this.dispose=function(){}}}const _i=new Pn,G1=new ve;function V1(i,t){function e(h,l){h.matrixAutoUpdate===!0&&h.updateMatrix(),l.value.copy(h.matrix)}function n(h,l){l.color.getRGB(h.fogColor.value,nh(i)),l.isFog?(h.fogNear.value=l.near,h.fogFar.value=l.far):l.isFogExp2&&(h.fogDensity.value=l.density)}function s(h,l,_,E,u){l.isMeshBasicMaterial||l.isMeshLambertMaterial?r(h,l):l.isMeshToonMaterial?(r(h,l),y(h,l)):l.isMeshPhongMaterial?(r(h,l),g(h,l)):l.isMeshStandardMaterial?(r(h,l),x(h,l),l.isMeshPhysicalMaterial&&M(h,l,u)):l.isMeshMatcapMaterial?(r(h,l),T(h,l)):l.isMeshDepthMaterial?r(h,l):l.isMeshDistanceMaterial?(r(h,l),b(h,l)):l.isMeshNormalMaterial?r(h,l):l.isLineBasicMaterial?(a(h,l),l.isLineDashedMaterial&&o(h,l)):l.isPointsMaterial?c(h,l,_,E):l.isSpriteMaterial?f(h,l):l.isShadowMaterial?(h.color.value.copy(l.color),h.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(h,l){h.opacity.value=l.opacity,l.color&&h.diffuse.value.copy(l.color),l.emissive&&h.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(h.map.value=l.map,e(l.map,h.mapTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,e(l.alphaMap,h.alphaMapTransform)),l.bumpMap&&(h.bumpMap.value=l.bumpMap,e(l.bumpMap,h.bumpMapTransform),h.bumpScale.value=l.bumpScale,l.side===Xe&&(h.bumpScale.value*=-1)),l.normalMap&&(h.normalMap.value=l.normalMap,e(l.normalMap,h.normalMapTransform),h.normalScale.value.copy(l.normalScale),l.side===Xe&&h.normalScale.value.negate()),l.displacementMap&&(h.displacementMap.value=l.displacementMap,e(l.displacementMap,h.displacementMapTransform),h.displacementScale.value=l.displacementScale,h.displacementBias.value=l.displacementBias),l.emissiveMap&&(h.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,h.emissiveMapTransform)),l.specularMap&&(h.specularMap.value=l.specularMap,e(l.specularMap,h.specularMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest);const _=t.get(l),E=_.envMap,u=_.envMapRotation;E&&(h.envMap.value=E,_i.copy(u),_i.x*=-1,_i.y*=-1,_i.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(_i)),h.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=l.reflectivity,h.ior.value=l.ior,h.refractionRatio.value=l.refractionRatio),l.lightMap&&(h.lightMap.value=l.lightMap,h.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,h.lightMapTransform)),l.aoMap&&(h.aoMap.value=l.aoMap,h.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,h.aoMapTransform))}function a(h,l){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,l.map&&(h.map.value=l.map,e(l.map,h.mapTransform))}function o(h,l){h.dashSize.value=l.dashSize,h.totalSize.value=l.dashSize+l.gapSize,h.scale.value=l.scale}function c(h,l,_,E){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,h.size.value=l.size*_,h.scale.value=E*.5,l.map&&(h.map.value=l.map,e(l.map,h.uvTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,e(l.alphaMap,h.alphaMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest)}function f(h,l){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,h.rotation.value=l.rotation,l.map&&(h.map.value=l.map,e(l.map,h.mapTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,e(l.alphaMap,h.alphaMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest)}function g(h,l){h.specular.value.copy(l.specular),h.shininess.value=Math.max(l.shininess,1e-4)}function y(h,l){l.gradientMap&&(h.gradientMap.value=l.gradientMap)}function x(h,l){h.metalness.value=l.metalness,l.metalnessMap&&(h.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,h.metalnessMapTransform)),h.roughness.value=l.roughness,l.roughnessMap&&(h.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,h.roughnessMapTransform)),l.envMap&&(h.envMapIntensity.value=l.envMapIntensity)}function M(h,l,_){h.ior.value=l.ior,l.sheen>0&&(h.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),h.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(h.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,h.sheenColorMapTransform)),l.sheenRoughnessMap&&(h.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,h.sheenRoughnessMapTransform))),l.clearcoat>0&&(h.clearcoat.value=l.clearcoat,h.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(h.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,h.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(h.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Xe&&h.clearcoatNormalScale.value.negate())),l.dispersion>0&&(h.dispersion.value=l.dispersion),l.iridescence>0&&(h.iridescence.value=l.iridescence,h.iridescenceIOR.value=l.iridescenceIOR,h.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(h.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,h.iridescenceMapTransform)),l.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),l.transmission>0&&(h.transmission.value=l.transmission,h.transmissionSamplerMap.value=_.texture,h.transmissionSamplerSize.value.set(_.width,_.height),l.transmissionMap&&(h.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,h.transmissionMapTransform)),h.thickness.value=l.thickness,l.thicknessMap&&(h.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=l.attenuationDistance,h.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(h.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(h.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=l.specularIntensity,h.specularColor.value.copy(l.specularColor),l.specularColorMap&&(h.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,h.specularColorMapTransform)),l.specularIntensityMap&&(h.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,h.specularIntensityMapTransform))}function T(h,l){l.matcap&&(h.matcap.value=l.matcap)}function b(h,l){const _=t.get(l).light;h.referencePosition.value.setFromMatrixPosition(_.matrixWorld),h.nearDistance.value=_.shadow.camera.near,h.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,E){const u=E.program;n.uniformBlockBinding(_,u)}function f(_,E){let u=s[_.id];u===void 0&&(T(_),u=g(_),s[_.id]=u,_.addEventListener("dispose",h));const w=E.program;n.updateUBOMapping(_,w);const S=t.render.frame;r[_.id]!==S&&(x(_),r[_.id]=S)}function g(_){const E=y();_.__bindingPointIndex=E;const u=i.createBuffer(),w=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,u),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,u),u}function y(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(_){const E=s[_.id],u=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,d=u.length;S<d;S++){const v=Array.isArray(u[S])?u[S]:[u[S]];for(let m=0,p=v.length;m<p;m++){const A=v[m];if(M(A,S,m,w)===!0){const C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value];let P=0;for(let U=0;U<R.length;U++){const N=R[U],D=b(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,C+P,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function M(_,E,u,w){const S=_.value,d=E+"_"+u;if(w[d]===void 0)return typeof S=="number"||typeof S=="boolean"?w[d]=S:w[d]=S.clone(),!0;{const v=w[d];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return w[d]=S,!0}else if(v.equals(S)===!1)return v.copy(S),!0}return!1}function T(_){const E=_.uniforms;let u=0;const w=16;for(let d=0,v=E.length;d<v;d++){const m=Array.isArray(E[d])?E[d]:[E[d]];for(let p=0,A=m.length;p<A;p++){const C=m[p],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,U=R.length;P<U;P++){const N=R[P],D=b(N),O=u%w,G=O%D.boundary,V=O+G;u+=G,V!==0&&w-V<D.storage&&(u+=w-V),C.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=u,u+=D.storage}}}const S=u%w;return S>0&&(u+=w-S),_.__size=u,_.__cache={},this}function b(_){const E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=48,E.storage=48):_.isMatrix4?(E.boundary=64,E.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),E}function h(_){const E=_.target;E.removeEventListener("dispose",h);const u=a.indexOf(E.__bindingPointIndex);a.splice(u,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function l(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:f,dispose:l}}class X1{constructor(t={}){const{canvas:e=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;const T=new Uint32Array(4),b=new Int32Array(4);let h=null,l=null;const _=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const u=this;let w=!1;this._outputColorSpace=Ue;let S=0,d=0,v=null,m=-1,p=null;const A=new Ee,C=new Ee;let R=null;const P=new te(0);let U=0,N=e.width,D=e.height,O=1,G=null,V=null;const X=new Ee(0,0,N,D),Q=new Ee(0,0,N,D);let it=!1;const Z=new Zo;let st=!1,k=!1;const $=new ve,tt=new H,ct=new Ee,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Tt(){return v===null?O:1}let B=n;function $t(I,q){return e.getContext(I,q)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bo}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){const q="webgl2";if(B=$t(q,I),B===null)throw $t(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Rt,ot,ht,Ft,vt,zt,oe,de,z,L,K,nt,lt,et,Nt,_t,Dt,It,ut,wt,Wt,Ut,St,jt;function W(){Rt=new e0(B),Rt.init(),Ut=new O1(B,Rt),ot=new Yp(B,Rt,t,Ut),ht=new N1(B,Rt),ot.reversedDepthBuffer&&x&&ht.buffers.depth.setReversed(!0),Ft=new s0(B),vt=new S1,zt=new F1(B,Rt,ht,vt,ot,Ut,Ft),oe=new Zp(u),de=new t0(u),z=new hf(B),St=new $p(B,z),L=new n0(B,z,Ft,St),K=new a0(B,L,z,Ft),ut=new r0(B,ot,zt),_t=new Kp(vt),nt=new M1(u,oe,de,Rt,ot,St,_t),lt=new V1(u,vt),et=new w1,Nt=new P1(Rt),It=new Xp(u,oe,de,ht,K,M,c),Dt=new I1(u,K,ot),jt=new W1(B,Ft,ot,ht),wt=new qp(B,Rt,Ft),Wt=new i0(B,Rt,Ft),Ft.programs=nt.programs,u.capabilities=ot,u.extensions=Rt,u.properties=vt,u.renderLists=et,u.shadowMap=Dt,u.state=ht,u.info=Ft}W();const pt=new H1(u,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const I=Rt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Rt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(N,D,!1))},this.getSize=function(I){return I.set(N,D)},this.setSize=function(I,q,j=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,D=q,e.width=Math.floor(I*O),e.height=Math.floor(q*O),j===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(N*O,D*O).floor()},this.setDrawingBufferSize=function(I,q,j){N=I,D=q,O=j,e.width=Math.floor(I*j),e.height=Math.floor(q*j),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(X)},this.setViewport=function(I,q,j,J){I.isVector4?X.set(I.x,I.y,I.z,I.w):X.set(I,q,j,J),ht.viewport(A.copy(X).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(Q)},this.setScissor=function(I,q,j,J){I.isVector4?Q.set(I.x,I.y,I.z,I.w):Q.set(I,q,j,J),ht.scissor(C.copy(Q).multiplyScalar(O).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(I){ht.setScissorTest(it=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){V=I},this.getClearColor=function(I){return I.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,j=!0){let J=0;if(I){let Y=!1;if(v!==null){const ft=v.texture.format;Y=ft===$o||ft===Xo||ft===Wo}if(Y){const ft=v.texture.type,bt=ft===Rn||ft===Ci||ft===As||ft===Cs||ft===Go||ft===Vo,Pt=It.getClearColor(),At=It.getClearAlpha(),Gt=Pt.r,qt=Pt.g,Ot=Pt.b;bt?(T[0]=Gt,T[1]=qt,T[2]=Ot,T[3]=At,B.clearBufferuiv(B.COLOR,0,T)):(b[0]=Gt,b[1]=qt,b[2]=Ot,b[3]=At,B.clearBufferiv(B.COLOR,0,b))}else J|=B.COLOR_BUFFER_BIT}q&&(J|=B.DEPTH_BUFFER_BIT),j&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),It.dispose(),et.dispose(),Nt.dispose(),vt.dispose(),oe.dispose(),de.dispose(),K.dispose(),St.dispose(),jt.dispose(),nt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Mn),pt.removeEventListener("sessionend",rl),hi.stop()};function xt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const I=Ft.autoReset,q=Dt.enabled,j=Dt.autoUpdate,J=Dt.needsUpdate,Y=Dt.type;W(),Ft.autoReset=I,Dt.enabled=q,Dt.autoUpdate=j,Dt.needsUpdate=J,Dt.type=Y}function dt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function rt(I){const q=I.target;q.removeEventListener("dispose",rt),Lt(q)}function Lt(I){Kt(I),vt.remove(I)}function Kt(I){const q=vt.get(I).programs;q!==void 0&&(q.forEach(function(j){nt.releaseProgram(j)}),I.isShaderMaterial&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,j,J,Y,ft){q===null&&(q=gt);const bt=Y.isMesh&&Y.matrixWorld.determinant()<0,Pt=Ah(I,q,j,J,Y);ht.setMaterial(J,bt);let At=j.index,Gt=1;if(J.wireframe===!0){if(At=L.getWireframeAttribute(j),At===void 0)return;Gt=2}const qt=j.drawRange,Ot=j.attributes.position;let ne=qt.start*Gt,ue=(qt.start+qt.count)*Gt;ft!==null&&(ne=Math.max(ne,ft.start*Gt),ue=Math.min(ue,(ft.start+ft.count)*Gt)),At!==null?(ne=Math.max(ne,0),ue=Math.min(ue,At.count)):Ot!=null&&(ne=Math.max(ne,0),ue=Math.min(ue,Ot.count));const we=ue-ne;if(we<0||we===1/0)return;St.setup(Y,J,Pt,j,At);let xe,ge=wt;if(At!==null&&(xe=z.get(At),ge=Wt,ge.setIndex(xe)),Y.isMesh)J.wireframe===!0?(ht.setLineWidth(J.wireframeLinewidth*Tt()),ge.setMode(B.LINES)):ge.setMode(B.TRIANGLES);else if(Y.isLine){let Bt=J.linewidth;Bt===void 0&&(Bt=1),ht.setLineWidth(Bt*Tt()),Y.isLineSegments?ge.setMode(B.LINES):Y.isLineLoop?ge.setMode(B.LINE_LOOP):ge.setMode(B.LINE_STRIP)}else Y.isPoints?ge.setMode(B.POINTS):Y.isSprite&&ge.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))ge.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Bt=Y._multiDrawStarts,Me=Y._multiDrawCounts,re=Y._multiDrawCount,je=At?z.get(At).bytesPerElement:1,Pi=vt.get(J).currentProgram.getUniforms();for(let Je=0;Je<re;Je++)Pi.setValue(B,"_gl_DrawID",Je),ge.render(Bt[Je]/je,Me[Je])}else if(Y.isInstancedMesh)ge.renderInstances(ne,we,Y.count);else if(j.isInstancedBufferGeometry){const Bt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Me=Math.min(j.instanceCount,Bt);ge.renderInstances(ne,we,Me)}else ge.render(ne,we)};function _e(I,q,j){I.transparent===!0&&I.side===ke&&I.forceSinglePass===!1?(I.side=Xe,I.needsUpdate=!0,Hs(I,q,j),I.side=oi,I.needsUpdate=!0,Hs(I,q,j),I.side=ke):Hs(I,q,j)}this.compile=function(I,q,j=null){j===null&&(j=I),l=Nt.get(j),l.init(q),E.push(l),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(l.pushLight(Y),Y.castShadow&&l.pushShadow(Y))}),I!==j&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(l.pushLight(Y),Y.castShadow&&l.pushShadow(Y))}),l.setupLights();const J=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ft=Y.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const Pt=ft[bt];_e(Pt,j,Y),J.add(Pt)}else _e(ft,j,Y),J.add(ft)}),l=E.pop(),J},this.compileAsync=function(I,q,j=null){const J=this.compile(I,q,j);return new Promise(Y=>{function ft(){if(J.forEach(function(bt){vt.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){Y(I);return}setTimeout(ft,10)}Rt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let fe=null;function Dn(I){fe&&fe(I)}function Mn(){hi.stop()}function rl(){hi.start()}const hi=new ph;hi.setAnimationLoop(Dn),typeof self!="undefined"&&hi.setContext(self),this.setAnimationLoop=function(I){fe=I,pt.setAnimationLoop(I),I===null?hi.stop():hi.start()},pt.addEventListener("sessionstart",Mn),pt.addEventListener("sessionend",rl),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(u,I,q,v),l=Nt.get(I,E.length),l.init(q),E.push(l),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z.setFromProjectionMatrix($,Cn,q.reversedDepth),k=this.localClippingEnabled,st=_t.init(this.clippingPlanes,k),h=et.get(I,_.length),h.init(),_.push(h),pt.enabled===!0&&pt.isPresenting===!0){const ft=u.xr.getDepthSensingMesh();ft!==null&&qr(ft,q,-1/0,u.sortObjects)}qr(I,q,0,u.sortObjects),h.finish(),u.sortObjects===!0&&h.sort(G,V),Et=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Et&&It.addToRenderList(h,I),this.info.render.frame++,st===!0&&_t.beginShadows();const j=l.state.shadowsArray;Dt.render(j,I,q),st===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=h.opaque,Y=h.transmissive;if(l.setupLights(),q.isArrayCamera){const ft=q.cameras;if(Y.length>0)for(let bt=0,Pt=ft.length;bt<Pt;bt++){const At=ft[bt];ol(J,Y,I,At)}Et&&It.render(I);for(let bt=0,Pt=ft.length;bt<Pt;bt++){const At=ft[bt];al(h,I,At,At.viewport)}}else Y.length>0&&ol(J,Y,I,q),Et&&It.render(I),al(h,I,q);v!==null&&d===0&&(zt.updateMultisampleRenderTarget(v),zt.updateRenderTargetMipmap(v)),I.isScene===!0&&I.onAfterRender(u,I,q),St.resetDefaultState(),m=-1,p=null,E.pop(),E.length>0?(l=E[E.length-1],st===!0&&_t.setGlobalState(u.clippingPlanes,l.state.camera)):l=null,_.pop(),_.length>0?h=_[_.length-1]:h=null};function qr(I,q,j,J){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)l.pushLight(I),I.castShadow&&l.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Z.intersectsSprite(I)){J&&ct.setFromMatrixPosition(I.matrixWorld).applyMatrix4($);const bt=K.update(I),Pt=I.material;Pt.visible&&h.push(I,bt,Pt,j,ct.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Z.intersectsObject(I))){const bt=K.update(I),Pt=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ct.copy(I.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ct.copy(bt.boundingSphere.center)),ct.applyMatrix4(I.matrixWorld).applyMatrix4($)),Array.isArray(Pt)){const At=bt.groups;for(let Gt=0,qt=At.length;Gt<qt;Gt++){const Ot=At[Gt],ne=Pt[Ot.materialIndex];ne&&ne.visible&&h.push(I,bt,ne,j,ct.z,Ot)}}else Pt.visible&&h.push(I,bt,Pt,j,ct.z,null)}}const ft=I.children;for(let bt=0,Pt=ft.length;bt<Pt;bt++)qr(ft[bt],q,j,J)}function al(I,q,j,J){const Y=I.opaque,ft=I.transmissive,bt=I.transparent;l.setupLightsView(j),st===!0&&_t.setGlobalState(u.clippingPlanes,j),J&&ht.viewport(A.copy(J)),Y.length>0&&Bs(Y,q,j),ft.length>0&&Bs(ft,q,j),bt.length>0&&Bs(bt,q,j),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ol(I,q,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[J.id]===void 0&&(l.state.transmissionRenderTarget[J.id]=new Ri(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?Us:Rn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ft=l.state.transmissionRenderTarget[J.id],bt=J.viewport||A;ft.setSize(bt.z*u.transmissionResolutionScale,bt.w*u.transmissionResolutionScale);const Pt=u.getRenderTarget(),At=u.getActiveCubeFace(),Gt=u.getActiveMipmapLevel();u.setRenderTarget(ft),u.getClearColor(P),U=u.getClearAlpha(),U<1&&u.setClearColor(16777215,.5),u.clear(),Et&&It.render(j);const qt=u.toneMapping;u.toneMapping=ri;const Ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),l.setupLightsView(J),st===!0&&_t.setGlobalState(u.clippingPlanes,J),Bs(I,j,J),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ue=0,we=q.length;ue<we;ue++){const xe=q[ue],ge=xe.object,Bt=xe.geometry,Me=xe.material,re=xe.group;if(Me.side===ke&&ge.layers.test(J.layers)){const je=Me.side;Me.side=Xe,Me.needsUpdate=!0,ll(ge,j,J,Bt,Me,re),Me.side=je,Me.needsUpdate=!0,ne=!0}}ne===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}u.setRenderTarget(Pt,At,Gt),u.setClearColor(P,U),Ot!==void 0&&(J.viewport=Ot),u.toneMapping=qt}function Bs(I,q,j){const J=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ft=I.length;Y<ft;Y++){const bt=I[Y],Pt=bt.object,At=bt.geometry,Gt=bt.group;let qt=bt.material;qt.allowOverride===!0&&J!==null&&(qt=J),Pt.layers.test(j.layers)&&ll(Pt,q,j,At,qt,Gt)}}function ll(I,q,j,J,Y,ft){I.onBeforeRender(u,q,j,J,Y,ft),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(u,q,j,J,I,ft),Y.transparent===!0&&Y.side===ke&&Y.forceSinglePass===!1?(Y.side=Xe,Y.needsUpdate=!0,u.renderBufferDirect(j,q,J,Y,I,ft),Y.side=oi,Y.needsUpdate=!0,u.renderBufferDirect(j,q,J,Y,I,ft),Y.side=ke):u.renderBufferDirect(j,q,J,Y,I,ft),I.onAfterRender(u,q,j,J,Y,ft)}function Hs(I,q,j){q.isScene!==!0&&(q=gt);const J=vt.get(I),Y=l.state.lights,ft=l.state.shadowsArray,bt=Y.state.version,Pt=nt.getParameters(I,Y.state,ft,q,j),At=nt.getProgramCacheKey(Pt);let Gt=J.programs;J.environment=I.isMeshStandardMaterial?q.environment:null,J.fog=q.fog,J.envMap=(I.isMeshStandardMaterial?de:oe).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Gt===void 0&&(I.addEventListener("dispose",rt),Gt=new Map,J.programs=Gt);let qt=Gt.get(At);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===bt)return hl(I,Pt),qt}else Pt.uniforms=nt.getUniforms(I),I.onBeforeCompile(Pt,u),qt=nt.acquireProgram(Pt,At),Gt.set(At,qt),J.uniforms=Pt.uniforms;const Ot=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=_t.uniform),hl(I,Pt),J.needsLights=Rh(I),J.lightsStateVersion=bt,J.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.lightProbe.value=Y.state.probe,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.directionalShadowMap.value=Y.state.directionalShadowMap,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotShadowMap.value=Y.state.spotShadowMap,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMap.value=Y.state.pointShadowMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function cl(I){if(I.uniformsList===null){const q=I.currentProgram.getUniforms();I.uniformsList=Cr.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function hl(I,q){const j=vt.get(I);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function Ah(I,q,j,J,Y){q.isScene!==!0&&(q=gt),zt.resetTextureUnits();const ft=q.fog,bt=J.isMeshStandardMaterial?q.environment:null,Pt=v===null?u.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:rs,At=(J.isMeshStandardMaterial?de:oe).get(J.envMap||bt),Gt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,ue=!!j.morphAttributes.color;let we=ri;J.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(we=u.toneMapping);const xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ge=xe!==void 0?xe.length:0,Bt=vt.get(J),Me=l.state.lights;if(st===!0&&(k===!0||I!==p)){const Be=I===p&&J.id===m;_t.setState(J,I,Be)}let re=!1;J.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Me.state.version||Bt.outputColorSpace!==Pt||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==At||J.fog===!0&&Bt.fog!==ft||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==_t.numPlanes||Bt.numIntersection!==_t.numIntersection)||Bt.vertexAlphas!==Gt||Bt.vertexTangents!==qt||Bt.morphTargets!==Ot||Bt.morphNormals!==ne||Bt.morphColors!==ue||Bt.toneMapping!==we||Bt.morphTargetsCount!==ge)&&(re=!0):(re=!0,Bt.__version=J.version);let je=Bt.currentProgram;re===!0&&(je=Hs(J,q,Y));let Pi=!1,Je=!1,ds=!1;const Se=je.getUniforms(),rn=Bt.uniforms;if(ht.useProgram(je.program)&&(Pi=!0,Je=!0,ds=!0),J.id!==m&&(m=J.id,Je=!0),Pi||p!==I){ht.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Se.setValue(B,"projectionMatrix",I.projectionMatrix),Se.setValue(B,"viewMatrix",I.matrixWorldInverse);const Ye=Se.map.cameraPosition;Ye!==void 0&&Ye.setValue(B,tt.setFromMatrixPosition(I.matrixWorld)),ot.logarithmicDepthBuffer&&Se.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),p!==I&&(p=I,Je=!0,ds=!0)}if(Y.isSkinnedMesh){Se.setOptional(B,Y,"bindMatrix"),Se.setOptional(B,Y,"bindMatrixInverse");const Be=Y.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Se.setValue(B,"boneTexture",Be.boneTexture,zt))}Y.isBatchedMesh&&(Se.setOptional(B,Y,"batchingTexture"),Se.setValue(B,"batchingTexture",Y._matricesTexture,zt),Se.setOptional(B,Y,"batchingIdTexture"),Se.setValue(B,"batchingIdTexture",Y._indirectTexture,zt),Se.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Se.setValue(B,"batchingColorTexture",Y._colorsTexture,zt));const an=j.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ut.update(Y,j,je),(Je||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,Se.setValue(B,"receiveShadow",Y.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(rn.envMap.value=At,rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&q.environment!==null&&(rn.envMapIntensity.value=q.environmentIntensity),Je&&(Se.setValue(B,"toneMappingExposure",u.toneMappingExposure),Bt.needsLights&&Ch(rn,ds),ft&&J.fog===!0&&lt.refreshFogUniforms(rn,ft),lt.refreshMaterialUniforms(rn,J,O,D,l.state.transmissionRenderTarget[I.id]),Cr.upload(B,cl(Bt),rn,zt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Cr.upload(B,cl(Bt),rn,zt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(B,"center",Y.center),Se.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Se.setValue(B,"normalMatrix",Y.normalMatrix),Se.setValue(B,"modelMatrix",Y.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Be=J.uniformsGroups;for(let Ye=0,Yr=Be.length;Ye<Yr;Ye++){const di=Be[Ye];jt.update(di,je),jt.bind(di,je)}}return je}function Ch(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function Rh(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return d},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(I,q,j){const J=vt.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),vt.get(I.texture).__webglTexture=q,vt.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){const j=vt.get(I);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0};const Ph=B.createFramebuffer();this.setRenderTarget=function(I,q=0,j=0){v=I,S=q,d=j;let J=!0,Y=null,ft=!1,bt=!1;if(I){const At=vt.get(I);if(At.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(At.__webglFramebuffer===void 0)zt.setupRenderTarget(I);else if(At.__hasExternalTextures)zt.rebindTextures(I,vt.get(I.texture).__webglTexture,vt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ot=I.depthTexture;if(At.__boundDepthTexture!==Ot){if(Ot!==null&&vt.has(Ot)&&(I.width!==Ot.image.width||I.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(I)}}const Gt=I.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(bt=!0);const qt=vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(qt[q])?Y=qt[q][j]:Y=qt[q],ft=!0):I.samples>0&&zt.useMultisampledRTT(I)===!1?Y=vt.get(I).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[j]:Y=qt,A.copy(I.viewport),C.copy(I.scissor),R=I.scissorTest}else A.copy(X).multiplyScalar(O).floor(),C.copy(Q).multiplyScalar(O).floor(),R=it;if(j!==0&&(Y=Ph),ht.bindFramebuffer(B.FRAMEBUFFER,Y)&&J&&ht.drawBuffers(I,Y),ht.viewport(A),ht.scissor(C),ht.setScissorTest(R),ft){const At=vt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,At.__webglTexture,j)}else if(bt){const At=q;for(let Gt=0;Gt<I.textures.length;Gt++){const qt=vt.get(I.textures[Gt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,j,At)}}else if(I!==null&&j!==0){const At=vt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,j)}m=-1},this.readRenderTargetPixels=function(I,q,j,J,Y,ft,bt,Pt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){ht.bindFramebuffer(B.FRAMEBUFFER,At);try{const Gt=I.textures[Pt],qt=Gt.format,Ot=Gt.type;if(!ot.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-J&&j>=0&&j<=I.height-Y&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt),B.readPixels(q,j,J,Y,Ut.convert(qt),Ut.convert(Ot),ft))}finally{const Gt=v!==null?vt.get(v).__webglFramebuffer:null;ht.bindFramebuffer(B.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(I,q,j,J,Y,ft,bt,Pt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At)if(q>=0&&q<=I.width-J&&j>=0&&j<=I.height-Y){ht.bindFramebuffer(B.FRAMEBUFFER,At);const Gt=I.textures[Pt],qt=Gt.format,Ot=Gt.type;if(!ot.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ne),B.bufferData(B.PIXEL_PACK_BUFFER,ft.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt),B.readPixels(q,j,J,Y,Ut.convert(qt),Ut.convert(Ot),0);const ue=v!==null?vt.get(v).__webglFramebuffer:null;ht.bindFramebuffer(B.FRAMEBUFFER,ue);const we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bd(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ft),B.deleteBuffer(ne),B.deleteSync(we),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,j=0){const J=Math.pow(2,-j),Y=Math.floor(I.image.width*J),ft=Math.floor(I.image.height*J),bt=q!==null?q.x:0,Pt=q!==null?q.y:0;zt.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,bt,Pt,Y,ft),ht.unbindTexture()};const Lh=B.createFramebuffer(),Dh=B.createFramebuffer();this.copyTextureToTexture=function(I,q,j=null,J=null,Y=0,ft=null){ft===null&&(Y!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=Y,Y=0):ft=0);let bt,Pt,At,Gt,qt,Ot,ne,ue,we;const xe=I.isCompressedTexture?I.mipmaps[ft]:I.image;if(j!==null)bt=j.max.x-j.min.x,Pt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,qt=j.min.y,Ot=j.isBox3?j.min.z:0;else{const an=Math.pow(2,-Y);bt=Math.floor(xe.width*an),Pt=Math.floor(xe.height*an),I.isDataArrayTexture?At=xe.depth:I.isData3DTexture?At=Math.floor(xe.depth*an):At=1,Gt=0,qt=0,Ot=0}J!==null?(ne=J.x,ue=J.y,we=J.z):(ne=0,ue=0,we=0);const ge=Ut.convert(q.format),Bt=Ut.convert(q.type);let Me;q.isData3DTexture?(zt.setTexture3D(q,0),Me=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(zt.setTexture2DArray(q,0),Me=B.TEXTURE_2D_ARRAY):(zt.setTexture2D(q,0),Me=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);const re=B.getParameter(B.UNPACK_ROW_LENGTH),je=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Pi=B.getParameter(B.UNPACK_SKIP_PIXELS),Je=B.getParameter(B.UNPACK_SKIP_ROWS),ds=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,xe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ot);const Se=I.isDataArrayTexture||I.isData3DTexture,rn=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){const an=vt.get(I),Be=vt.get(q),Ye=vt.get(an.__renderTarget),Yr=vt.get(Be.__renderTarget);ht.bindFramebuffer(B.READ_FRAMEBUFFER,Ye.__webglFramebuffer),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,Yr.__webglFramebuffer);for(let di=0;di<At;di++)Se&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.get(I).__webglTexture,Y,Ot+di),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.get(q).__webglTexture,ft,we+di)),B.blitFramebuffer(Gt,qt,bt,Pt,ne,ue,bt,Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||vt.has(I)){const an=vt.get(I),Be=vt.get(q);ht.bindFramebuffer(B.READ_FRAMEBUFFER,Lh),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dh);for(let Ye=0;Ye<At;Ye++)Se?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,Y,Ot+Ye):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,Y),rn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.__webglTexture,ft,we+Ye):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,ft),Y!==0?B.blitFramebuffer(Gt,qt,bt,Pt,ne,ue,bt,Pt,B.COLOR_BUFFER_BIT,B.NEAREST):rn?B.copyTexSubImage3D(Me,ft,ne,ue,we+Ye,Gt,qt,bt,Pt):B.copyTexSubImage2D(Me,ft,ne,ue,Gt,qt,bt,Pt);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else rn?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Me,ft,ne,ue,we,bt,Pt,At,ge,Bt,xe.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Me,ft,ne,ue,we,bt,Pt,At,ge,xe.data):B.texSubImage3D(Me,ft,ne,ue,we,bt,Pt,At,ge,Bt,xe):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ft,ne,ue,bt,Pt,ge,Bt,xe.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ft,ne,ue,xe.width,xe.height,ge,xe.data):B.texSubImage2D(B.TEXTURE_2D,ft,ne,ue,bt,Pt,ge,Bt,xe);B.pixelStorei(B.UNPACK_ROW_LENGTH,re),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,je),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pi),B.pixelStorei(B.UNPACK_SKIP_ROWS,Je),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ds),ft===0&&q.generateMipmaps&&B.generateMipmap(Me),ht.unbindTexture()},this.initRenderTarget=function(I){vt.get(I).__webglFramebuffer===void 0&&zt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?zt.setTextureCube(I,0):I.isData3DTexture?zt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?zt.setTexture2DArray(I,0):zt.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){S=0,d=0,v=null,ht.reset(),St.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const ce={teal:"#2f6f6a",sea:"#a9c9c8",land:"#ddd3ae",clay:"#c2714f"},$1={green:9085555};class q1{constructor(t,e){De(this,"yaw",.6);De(this,"pitch",.32);De(this,"dist",7);De(this,"minDist",2.2);De(this,"maxDist",24);De(this,"target",new H(0,0,0));De(this,"autoRotate",0);De(this,"enabled",!0);De(this,"vy",0);De(this,"vp",0);De(this,"pointers",new Map);De(this,"pinchStart",0);De(this,"distStart",0);De(this,"down",t=>{if(this.enabled){if(this.dom.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===2){const[e,n]=[...this.pointers.values()];this.pinchStart=Math.hypot(e.x-n.x,e.y-n.y),this.distStart=this.dist}this.vy=0,this.vp=0}});De(this,"move",t=>{if(!this.pointers.has(t.pointerId))return;const e=this.pointers.get(t.pointerId),n=t.clientX-e.x,s=t.clientY-e.y;if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1&&this.enabled)this.yaw-=n*.006,this.pitch=_r(this.pitch+s*.005,-1.25,1.25),this.vy=-n*.006,this.vp=s*.005;else if(this.pointers.size===2){const[r,a]=[...this.pointers.values()],o=Math.hypot(r.x-a.x,r.y-a.y);this.pinchStart>0&&(this.dist=_r(this.distStart*this.pinchStart/Math.max(o,1),this.minDist,this.maxDist))}});De(this,"up",t=>{this.pointers.delete(t.pointerId),this.pointers.size<2&&(this.pinchStart=0)});De(this,"wheel",t=>{this.enabled&&(t.preventDefault(),this.dist=_r(this.dist*Math.exp(t.deltaY*.0012),this.minDist,this.maxDist))});this.camera=t,this.dom=e,e.style.touchAction="none",e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("pointerup",this.up),e.addEventListener("pointercancel",this.up),e.addEventListener("wheel",this.wheel,{passive:!1})}update(t,e){this.autoRotate&&this.pointers.size===0&&(this.yaw+=this.autoRotate*t),this.pointers.size===0&&(this.yaw+=this.vy,this.pitch=_r(this.pitch+this.vp,-1.25,1.25),this.vy*=.92,this.vp*=.92);const n=this.pitch,s=this.dist;this.camera.position.set(Math.sin(this.yaw)*Math.cos(n)*s+this.target.x,Math.sin(n)*s+this.target.y,Math.cos(this.yaw)*Math.cos(n)*s+this.target.z),this.camera.lookAt(this.target)}dispose(){this.dom.removeEventListener("pointerdown",this.down),this.dom.removeEventListener("pointermove",this.move),this.dom.removeEventListener("pointerup",this.up),this.dom.removeEventListener("pointercancel",this.up),this.dom.removeEventListener("wheel",this.wheel)}}function _r(i,t,e){return Math.min(e,Math.max(t,i))}function Ln(i,t={}){var u,w,S,d,v;const e=new Yd;e.background=null;const n=new ln((u=t.fov)!=null?u:38,1,.1,200),s=new X1({antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.outputColorSpace=Ue,s.shadowMap.enabled=t.shadows!==!1,s.shadowMap.type=kc,s.domElement.className="stage-canvas",i.appendChild(s.domElement);const r=new q1(n,s.domElement);r.dist=(w=t.dist)!=null?w:7,r.minDist=(S=t.minDist)!=null?S:2,r.maxDist=(d=t.maxDist)!=null?d:26,r.autoRotate=(v=t.autoRotate)!=null?v:0;const a=new fh(16774884,10260342,1.25);e.add(a);const o=new Or(16773848,2);o.position.set(5,8,6),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=.5,o.shadow.camera.far=40;const c=12;o.shadow.camera.left=-c,o.shadow.camera.right=c,o.shadow.camera.top=c,o.shadow.camera.bottom=-c,o.shadow.bias=-.0015,o.shadow.radius=3,e.add(o);const f=new Or(14280420,.5);f.position.set(-6,3,-5),e.add(f);const g=new Yt;e.add(g);const y=[];let x=0,M=performance.now(),T=!1;const b=performance.now(),h=()=>{if(T)return;x=requestAnimationFrame(h);const m=performance.now(),p=Math.min(.05,(m-M)/1e3);M=m;const A=(m-b)/1e3;r.update(p,A),Z1(e,n,r.dist);for(const C of y)C(p,A);s.render(e,n)},l=()=>{const m=i.clientWidth||1,p=i.clientHeight||1;s.setSize(m,p,!1),n.aspect=m/p,n.updateProjectionMatrix();const A=i.closest(".page-right")?44:0;A?n.setViewOffset(m,p,0,A,m,p):n.clearViewOffset();const C=m/p;n.zoom=C<1.15?Math.max(.58,C/1.15):1,n.updateProjectionMatrix()},_=new ResizeObserver(l);_.observe(i),l(),x=requestAnimationFrame(h);const E=()=>{document.hidden?cancelAnimationFrame(x):(M=performance.now(),x=requestAnimationFrame(h))};return document.addEventListener("visibilitychange",E),{scene:e,camera:n,renderer:s,root:g,rig:r,canvas:s.domElement,onFrame(m){y.push(m)},invalidate(){},resize:l,dispose(){T=!0,cancelAnimationFrame(x),_.disconnect(),document.removeEventListener("visibilitychange",E),r.dispose(),e.traverse(m=>{const p=m;p.geometry&&p.geometry.dispose();const A=p.material;if(Array.isArray(A))A.forEach(C=>C.dispose());else if(A){const C=A;C.map&&C.map.dispose(),A.dispose()}}),s.dispose(),s.domElement.remove()}}}function kt(i,t={}){var e,n,s,r;return new Te({color:i,roughness:(e=t.rough)!=null?e:.9,metalness:(n=t.metal)!=null?n:.02,flatShading:(s=t.flat)!=null?s:!0,transparent:t.opacity!==void 0,opacity:(r=t.opacity)!=null?r:1})}function Ve(i,t,e,n=new H){const s=(90-i)*(Math.PI/180),r=(t+180)*(Math.PI/180);return n.set(-e*Math.sin(s)*Math.cos(r),e*Math.cos(s),e*Math.sin(s)*Math.sin(r))}function $n(i,t=ce.sea){const e=new ye(i,48,32),n=new Te({color:t,roughness:.95,metalness:0});return new mt(e,n)}function Y1(i,t=9415076,e=.5){const n=new Yt,s=new qe({color:t,transparent:!0,opacity:e}),r=a=>{const o=new se().setFromPoints(a);return new yn(o,s)};for(let a=-180;a<180;a+=30){const o=[];for(let c=-90;c<=90;c+=3)o.push(Ve(c,a,i*1.002));n.add(r(o))}for(let a=-60;a<=60;a+=30){const o=[];for(let c=-180;c<=180;c+=4)o.push(Ve(a,c,i*1.002));n.add(r(o))}return n}function Ia(i,t,e=14263361,n=1,s=1.4){const r=[];for(let o=-180;o<=180;o+=2)r.push(Ve(i,o,t*1.004));const a=new se().setFromPoints(r);return new yn(a,new qe({color:e,transparent:!0,opacity:n,linewidth:s}))}const K1=7.7;let kr=1;function Z1(i,t,e){const n=2*e*Math.tan(t.fov*Math.PI/360),s=Math.max(n,.001)/K1/Math.max(t.zoom,.4);Math.abs(s-kr)<.002||(kr=s,i.traverse(r=>{const a=r.userData.labelBase;a&&r.scale.set(a[0]*s,a[1]*s,1)}))}function xh(i){const t=i.userData.labelBase;t&&i.scale.set(t[0]*kr,t[1]*kr,1)}function be(i,t={}){var M,T;const s=document.createElement("canvas"),r=s.getContext("2d");r.font='600 44px "PingFang SC","Microsoft YaHei",sans-serif';const a=r.measureText(i).width,o=22;s.width=Math.ceil((a+o*2)*2),s.height=Math.ceil(70*2);const c=s.getContext("2d");c.scale(2,2),c.font='600 44px "PingFang SC","Microsoft YaHei",sans-serif',c.textAlign="center",c.textBaseline="middle",t.bg&&(c.fillStyle=t.bg,j1(c,0,0,s.width/2,s.height/2,14),c.fill()),c.fillStyle=(M=t.color)!=null?M:"#2f2b26",c.fillText(i,s.width/2/2,s.height/2/2+2);const f=new ks(s);f.colorSpace=Ue;const g=new Ko({map:f,transparent:!0,depthTest:!1,depthWrite:!1}),y=new ah(g),x=((T=t.size)!=null?T:1)*.0065;return y.userData.labelBase=[s.width/2*x,s.height/2*x],xh(y),y.renderOrder=10,y}function j1(i,t,e,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(t+a,e),i.arcTo(t+n,e,t+n,e+s,a),i.arcTo(t+n,e+s,t,e+s,a),i.arcTo(t,e+s,t,e,a),i.arcTo(t,e,t+n,e,a),i.closePath()}function yh(i=1,t=$1.green){const e=new Yt,n=new mt(new nn(.05*i,.07*i,.3*i,5),kt(9072466));n.position.y=.15*i;const s=new mt(new vn(.28*i,.85*i,6),kt(t));return s.position.y=.7*i,s.castShadow=!0,e.add(n,s),e}const Ds=[[[-180,68.96],[-174.34,66.34],[-174.57,67.06],[-171.86,66.91],[-169.9,65.98],[-172.53,65.44],[-172.95,64.25],[-178.36,65.39],[-178.69,66.11],[-179.88,65.87],[-180,64.98],[179.99,64.97],[177.41,64.61],[179.23,62.3],[173.68,61.65],[170.33,59.88],[168.9,60.57],[163.54,59.87],[162.02,58.24],[163.19,57.62],[162.12,54.85],[160.37,54.35],[160.02,53.2],[158.53,52.96],[156.79,51.01],[155.43,55.38],[155.92,56.77],[163.67,61.14],[164.47,62.55],[160.12,60.55],[159.3,61.77],[156.72,61.43],[154.22,59.76],[155.04,59.15],[151.26,58.78],[151.34,59.5],[149.78,59.66],[142.2,59.04],[135.13,54.73],[138.16,53.75],[139.9,54.19],[141.38,52.24],[140.06,48.45],[138.22,46.31],[134.87,43.4],[132.28,43.28],[127.53,39.76],[129.46,36.78],[129.09,35.08],[126.49,34.39],[126.12,36.73],[126.86,36.89],[124.71,38.11],[125.32,39.55],[121.05,38.9],[122.17,40.42],[121.64,40.95],[118.04,39.2],[117.53,38.74],[118.91,37.45],[122.36,37.46],[119.15,34.91],[121.91,31.69],[121.27,30.68],[122.09,29.83],[121.68,28.23],[118.66,24.55],[115.89,22.78],[110.79,21.4],[110.44,20.34],[108.52,21.72],[105.88,19.75],[109.33,13.43],[109.2,11.67],[105.16,8.6],[105.08,9.92],[100.1,13.41],[99.22,9.24],[102.96,5.53],[104.23,1.29],[101.39,2.76],[100.09,6.46],[98.5,8.38],[98.34,7.79],[98.77,11.44],[97.16,16.93],[95.37,15.71],[94.19,16.04],[94.33,18.21],[91.42,22.77],[90.5,22.8],[90.27,21.84],[86.98,21.5],[86.5,20.15],[80.33,15.9],[79.86,10.36],[77.54,7.97],[73.53,15.99],[72.63,21.36],[70.47,20.88],[66.37,25.42],[57.4,25.74],[56.49,27.14],[54.72,26.48],[51.52,27.87],[50.11,30.15],[47.98,29.98],[50.81,24.75],[51.01,26.01],[51.59,25.8],[51.8,24.02],[54.01,24.12],[56.36,26.4],[56.85,24.24],[59.81,22.31],[57.83,20.24],[57.7,18.95],[55.27,17.23],[48.68,14],[43.48,12.64],[42.65,16.78],[39.14,21.29],[38.49,23.69],[34.63,28.06],[34.92,29.5],[33.92,27.65],[32.42,29.85],[35.53,23.1],[36.87,22],[37.48,18.61],[43.32,12.39],[42.72,11.74],[44.61,10.44],[51.11,12.02],[51.05,10.64],[47.74,4.22],[40.26,-2.57],[39.2,-4.68],[38.8,-6.48],[40.48,-10.77],[40.78,-14.69],[39.45,-16.72],[34.79,-19.78],[35.46,-24.12],[32.57,-25.73],[32.2,-28.75],[28.22,-32.77],[25.78,-33.95],[19.61,-34.82],[18.24,-33.87],[18.22,-31.66],[15.21,-27.09],[14.26,-22.11],[11.8,-18.07],[11.78,-15.79],[13.69,-10.73],[11.91,-5.04],[8.8,-1.11],[9.41,3.73],[8.5,4.77],[5.9,4.26],[4.33,6.27],[-1.96,4.71],[-9.01,4.83],[-12.43,7.26],[-16.61,12.17],[-17.62,14.73],[-16.15,18.11],[-16.97,21.89],[-14.44,26.25],[-9.56,29.93],[-9.3,32.57],[-5.93,35.76],[-2.17,35.17],[1.47,36.61],[9.51,37.35],[11.1,36.9],[10.34,33.79],[19.09,30.27],[20.13,32.24],[21.54,32.84],[28.91,30.87],[30.98,31.56],[33.77,30.97],[36,34.65],[36.16,36.65],[27.64,36.66],[26.17,39.46],[29.24,41.22],[33.51,42.02],[38.35,40.95],[41.7,41.96],[36.68,45.24],[39.12,47.26],[34.96,46.27],[36.33,45.11],[33.88,44.36],[32.45,45.33],[33.3,46.08],[30.75,46.58],[27.68,42.58],[28.81,41.06],[26.36,40.15],[24.92,40.95],[23.72,40.69],[23.9,39.96],[22.63,40.26],[24.04,37.65],[23.11,37.92],[23.15,36.42],[22.49,36.41],[19.41,40.25],[19.54,41.72],[13.14,45.74],[12.33,45.38],[12.59,44.09],[18.48,40.17],[16.87,40.44],[17.05,38.9],[16.1,37.99],[15.41,40.05],[8.89,44.37],[6.53,43.13],[3.1,43.07],[3.04,41.89],[.81,41.01],[.11,38.74],[-2.15,36.67],[-5.38,35.95],[-6.52,36.94],[-8.9,36.87],[-9.39,43.03],[-1.38,44.02],[-1.19,46.01],[-4.59,48.68],[-1.62,48.64],[-1.94,49.78],[1.34,50.13],[4.71,53.09],[8.12,53.53],[8.8,54.02],[8.12,55.52],[8.54,57.11],[10.58,57.73],[10.91,56.46],[9.65,55.47],[10.94,54.01],[19.66,54.43],[21.27,55.19],[21.58,57.41],[24.12,57.03],[24.43,58.38],[23.34,59.19],[29.12,60.03],[22.87,59.85],[21.32,60.72],[21.54,63.19],[25.4,65.11],[23.9,66.01],[22.18,65.72],[21.37,64.41],[17.85,62.75],[17.12,61.34],[18.79,60.08],[16.83,58.72],[15.88,56.1],[12.94,55.36],[10.36,59.47],[8.38,58.31],[5.66,58.59],[4.99,61.97],[5.91,62.62],[10.53,64.49],[14.76,67.81],[19.18,69.82],[24.55,71.03],[28.16,71.19],[31.29,70.45],[30,70.19],[31.1,69.56],[40.29,67.93],[41.13,66.79],[40.02,66.27],[33.18,66.63],[34.81,65.9],[34.94,64.41],[37.01,63.85],[36.52,64.78],[37.18,65.14],[39.59,64.52],[40.44,64.76],[39.76,65.5],[42.09,66.48],[43.95,66.07],[44.53,66.76],[43.45,68.57],[46.25,68.25],[46.82,67.69],[45.56,67.01],[46.35,66.67],[53.72,68.86],[54.47,68.81],[53.49,68.2],[58.8,68.88],[59.94,68.28],[61.08,68.94],[60.03,69.52],[60.55,69.85],[68.51,68.09],[69.18,68.62],[66.93,69.45],[66.7,71.03],[69.19,72.84],[72.59,72.78],[71.85,71.41],[72.79,70.39],[72.56,69.02],[73.67,68.41],[71.28,66.32],[72.42,66.17],[75.05,67.76],[74.94,68.99],[73.6,69.63],[74.4,70.63],[73.1,71.45],[74.89,72.12],[74.66,72.83],[75.68,72.3],[75.29,71.34],[76.36,71.15],[75.9,71.87],[77.58,72.27],[81.5,71.75],[80.51,73.65],[86.82,73.94],[86.01,74.46],[87.17,75.12],[100.76,76.43],[104.35,77.7],[107.24,76.48],[111.08,76.71],[114.13,75.85],[109.4,74.18],[123.2,72.97],[123.26,73.74],[126.98,73.57],[131.29,70.79],[132.25,71.84],[139.87,71.49],[139.15,72.42],[140.47,72.85],[149.5,72.2],[152.97,70.84],[159,70.87],[160.94,69.44],[167.84,69.58],[169.58,68.69],[170.82,69.01],[170.01,69.65],[170.45,70.1],[178.6,69.4]],[[-90.55,69.5],[-90.55,68.47],[-89.21,69.26],[-87.35,67.2],[-85.58,68.78],[-85.52,69.88],[-82.62,69.66],[-81.28,69.16],[-81.96,68.13],[-81.26,67.6],[-83.35,66.41],[-85.77,66.56],[-87.32,64.78],[-93.16,62.02],[-94.68,58.95],[-93.21,58.78],[-92.3,57.09],[-82.27,55.15],[-82.13,53.28],[-79.91,51.21],[-78.6,52.56],[-79.83,54.67],[-76.54,56.53],[-78.52,58.81],[-77.34,59.85],[-78.11,62.32],[-73.84,62.44],[-69.59,61.06],[-69.29,58.96],[-67.65,58.21],[-64.58,60.34],[-61.4,56.97],[-61.8,56.34],[-57.33,54.63],[-55.76,53.27],[-55.68,52.15],[-60.03,50.24],[-66.4,50.23],[-71.11,46.82],[-65.05,49.23],[-64.17,48.74],[-65.12,48.07],[-64.47,46.24],[-61.52,45.88],[-60.52,47.01],[-59.8,45.92],[-65.36,43.55],[-66.16,44.47],[-64.42,45.29],[-67.14,45.14],[-70.69,43.03],[-69.96,41.64],[-73.71,40.93],[-71.94,40.93],[-73.95,40.75],[-74.91,38.94],[-75.53,39.5],[-75.06,38.4],[-75.94,37.22],[-76.35,39.15],[-76.33,38.08],[-76.96,38.23],[-75.73,35.55],[-81.34,31.44],[-80.06,26.88],[-80.38,25.21],[-81.71,25.87],[-84.1,30.09],[-89.18,30.32],[-89.22,29.29],[-90.15,29.12],[-93.85,29.71],[-96.59,28.31],[-97.37,27.38],[-97.87,22.44],[-96.29,19.32],[-94.43,18.14],[-92.04,18.71],[-90.77,19.28],[-90.28,21],[-87.05,21.54],[-88.93,15.89],[-83.41,15.27],[-83.81,11.1],[-81.44,8.79],[-79.57,9.61],[-76.84,8.64],[-74.91,11.08],[-71.75,12.44],[-71.14,12.11],[-71.95,11.42],[-71.7,9.07],[-71.4,10.97],[-69.94,12.16],[-68.19,10.56],[-64.89,10.08],[-61.88,10.72],[-62.39,9.95],[-57.15,5.97],[-53.96,5.76],[-51.32,4.2],[-49.97,1.74],[-50.39,-.08],[-48.62,-.23],[-48.58,-1.24],[-47.82,-.58],[-44.91,-1.55],[-44.58,-2.69],[-39.98,-2.87],[-35.6,-5.15],[-34.73,-7.34],[-35.13,-9],[-38.67,-13.06],[-39.27,-17.87],[-40.95,-21.94],[-47.65,-24.89],[-48.89,-28.67],[-53.81,-34.4],[-56.22,-34.86],[-58.43,-33.91],[-56.79,-36.9],[-59.23,-38.72],[-62.34,-38.83],[-62.75,-41.03],[-65.12,-41.06],[-64.98,-42.06],[-63.46,-42.56],[-65.18,-43.49],[-65.57,-45.04],[-67.29,-45.55],[-67.58,-46.3],[-65.64,-47.24],[-65.99,-48.13],[-69.14,-50.73],[-68.15,-52.35],[-70.84,-52.9],[-71.43,-53.86],[-74.95,-52.26],[-75.61,-48.67],[-74.13,-46.94],[-75.65,-46.65],[-74.35,-44.1],[-73.24,-44.45],[-72.72,-42.38],[-74.33,-43.23],[-73.22,-39.26],[-73.59,-37.16],[-71.44,-32.42],[-70.16,-19.76],[-71.46,-17.36],[-76.01,-14.65],[-79.76,-7.19],[-81.25,-6.14],[-81.41,-4.74],[-79.77,-2.66],[-80.97,-2.25],[-80.93,-1.06],[-77.13,3.85],[-78.18,8.32],[-79.56,8.93],[-80.89,7.22],[-85.66,9.93],[-87.49,13.3],[-91.23,13.93],[-94.69,16.2],[-96.56,15.65],[-103.5,18.29],[-105.49,19.95],[-106.03,22.77],[-113.87,31.57],[-114.78,31.8],[-114.67,30.16],[-109.41,23.36],[-110.03,22.82],[-112.18,24.74],[-112.3,26.01],[-115.06,27.72],[-114.16,28.57],[-117.29,33.05],[-120.62,34.61],[-124.4,40.31],[-123.9,45.52],[-124.69,48.18],[-123.12,48.04],[-122.59,47.1],[-122.84,49],[-127.44,50.83],[-127.85,52.33],[-129.13,52.76],[-134.08,58.12],[-147.11,60.89],[-151.71,59.16],[-150.62,61.28],[-154.02,59.35],[-153.29,58.86],[-154.23,58.15],[-158.43,55.99],[-164.79,54.4],[-157.72,57.57],[-157.04,58.92],[-161.97,58.67],[-161.87,59.63],[-163.82,59.8],[-166.12,61.5],[-164.56,63.15],[-160.77,63.77],[-161.52,64.4],[-160.78,64.79],[-164.96,64.45],[-168.11,65.67],[-164.47,66.58],[-161.68,66.12],[-166.76,68.36],[-156.58,71.36],[-136.5,68.9],[-128.14,70.48],[-125.75,69.48],[-124.43,70.16],[-124.29,69.4],[-121.47,69.8],[-115.25,68.91],[-113.9,68.4],[-115.3,67.9],[-108.88,67.38],[-107.79,67.89],[-108.81,68.31],[-108.17,68.65],[-106.15,68.8],[-101.45,67.65],[-98.44,67.78],[-97.67,68.58],[-96.12,68.24],[-96.13,67.29],[-94.23,69.07],[-96.47,70.09],[-96.39,71.19],[-95.21,71.92],[-92.88,71.32],[-91.52,70.19],[-92.41,69.7]],[[-180,-84.71],[-169.95,-83.88],[-158.07,-85.37],[-143.11,-85.04],[-153.59,-83.69],[-152.86,-82.04],[-156.84,-81.1],[-150.65,-81.34],[-146.42,-80.34],[-155.33,-79.06],[-158.05,-78.03],[-158.36,-76.89],[-151.33,-77.4],[-146.11,-76.48],[-146.2,-75.38],[-144.91,-75.2],[-113.94,-73.72],[-112.3,-74.71],[-100.64,-75.3],[-100.12,-74.87],[-102.55,-74.11],[-103.68,-72.62],[-96.34,-73.62],[-90.09,-73.32],[-89.23,-72.56],[-76.22,-73.97],[-68.94,-73.01],[-67.14,-72.05],[-68.54,-69.72],[-67.25,-66.88],[-63,-64.64],[-57.81,-63.27],[-57.6,-63.86],[-62.02,-64.8],[-62.65,-65.48],[-62.12,-66.19],[-65.67,-67.95],[-61.81,-70.72],[-60.83,-73.7],[-70.6,-76.64],[-77.24,-76.71],[-73.65,-77.91],[-77.92,-78.38],[-78.03,-79.18],[-58.22,-83.22],[-49.76,-81.73],[-42.81,-82.08],[-28.55,-80.34],[-29.68,-79.26],[-35.64,-79.46],[-35.33,-78.12],[-17.52,-75.13],[-15.7,-74.5],[-16.46,-73.87],[-15.45,-73.15],[-10.29,-71.26],[-7.42,-71.7],[-6.87,-70.93],[-.23,-71.64],[7.74,-69.89],[10.82,-70.83],[13.42,-69.97],[27.09,-70.46],[31.99,-69.66],[33.87,-68.5],[38.65,-69.78],[54.54,-65.82],[61.43,-67.95],[68.89,-67.93],[69.67,-69.23],[67.81,-70.3],[69.06,-70.68],[67.95,-71.85],[69.87,-72.26],[73.86,-69.88],[77.64,-69.46],[82.78,-67.21],[86.75,-67.15],[87.99,-66.21],[89.67,-67.15],[95.78,-67.39],[99.72,-67.25],[102.83,-65.56],[106.18,-66.94],[113.6,-65.88],[119.83,-67.27],[134.76,-66.21],[135.07,-65.31],[137.46,-66.96],[145.49,-66.91],[148.84,-68.39],[154.28,-68.56],[161.57,-70.58],[171.21,-71.7],[169.29,-73.66],[166.09,-74.38],[163.57,-76.24],[164.74,-78.18],[167,-78.75],[161.77,-79.16],[159.79,-80.95],[169.41,-83.83],[178.28,-84.47]],[[143.56,-13.76],[145.37,-14.99],[146.39,-18.96],[148.85,-20.39],[149.68,-22.34],[150.73,-22.4],[152.86,-25.27],[153.57,-28.11],[152.89,-31.64],[150,-37.43],[146.32,-39.04],[145.03,-37.9],[143.61,-38.81],[140.64,-38.02],[139.58,-36.14],[138.12,-35.61],[138.21,-34.39],[136.83,-35.26],[137.81,-32.9],[135.99,-34.89],[134.27,-32.62],[131.33,-31.5],[116.62,-35.03],[115.03,-34.2],[115.8,-32.21],[113.34,-26.12],[114.23,-26.3],[113.39,-24.38],[114.15,-21.76],[114.22,-22.52],[116.71,-20.7],[120.86,-19.68],[123.01,-16.41],[123.86,-17.07],[123.5,-16.6],[125.69,-14.23],[127.07,-13.82],[129.62,-14.97],[130.62,-12.54],[132.58,-12.11],[131.82,-11.27],[136.49,-11.86],[136.95,-12.35],[135.5,-15],[140.22,-17.71],[141.7,-15.04],[142.14,-11.04],[143.6,-13.4]],[[-27.1,83.52],[-20.85,82.73],[-31.4,82.02],[-22.9,82.09],[-22.07,81.73],[-23.17,81.15],[-15.77,81.91],[-12.21,81.29],[-20.05,80.18],[-17.73,80.13],[-19.7,78.75],[-19.67,77.64],[-18.47,76.98],[-21.68,76.63],[-19.83,76.1],[-19.6,75.25],[-20.67,75.16],[-19.37,74.3],[-23.57,73.31],[-22.3,72.18],[-24.79,72.33],[-21.75,70.66],[-25.54,71.43],[-25.2,70.75],[-26.36,70.23],[-22.35,70.13],[-39.81,65.46],[-42.82,62.68],[-42.42,61.9],[-43.38,60.1],[-44.79,60.04],[-48.26,60.86],[-51.63,63.63],[-53.97,67.19],[-50.87,69.93],[-54.68,69.61],[-54.36,70.82],[-51.39,70.57],[-55.83,71.66],[-54.72,72.59],[-57.33,74.71],[-61.27,76.1],[-68.5,76.06],[-71.4,77.01],[-66.76,77.38],[-73.16,78.43],[-65.71,79.4],[-68.02,80.12],[-62.24,81.32],[-62.65,81.77],[-50.39,82.44],[-44.52,81.66],[-46.76,82.63],[-35.09,83.65]],[[-86.56,73.16],[-85.77,72.53],[-82.32,73.75],[-80.6,72.72],[-80.75,72.06],[-77.82,72.75],[-67.92,70.12],[-66.97,69.19],[-68.81,68.72],[-61.85,66.86],[-63.92,65],[-68.01,66.26],[-65.32,64.38],[-65.01,62.67],[-68.78,63.75],[-66.17,61.93],[-74.84,64.68],[-78.55,64.57],[-77.9,65.31],[-73.96,65.46],[-72.93,67.73],[-78.96,70.17],[-81.31,69.74],[-89.51,70.76],[-88.47,71.22],[-89.89,71.22],[-89.44,73.13],[-85.83,73.8]],[[-68.5,83.11],[-61.89,82.36],[-67.66,81.5],[-65.48,81.51],[-71.18,79.8],[-76.91,79.32],[-75.39,78.53],[-79.76,77.21],[-77.89,76.78],[-86.11,76.3],[-89.62,76.95],[-87.77,77.18],[-88.26,77.9],[-84.98,77.54],[-87.96,78.37],[-85.1,79.35],[-86.93,80.25],[-81.85,80.46],[-87.6,80.52],[-91.59,81.9],[-70.67,83.17]],[[134.14,-1.15],[134.42,-2.77],[135.46,-3.37],[138.33,-1.7],[144.58,-3.86],[147.65,-6.08],[147.19,-7.39],[148.73,-9.11],[150.8,-10.29],[147.91,-10.13],[144.74,-7.63],[142.63,-9.33],[139.13,-8.1],[137.61,-8.41],[138.67,-7.32],[137.93,-5.39],[133.66,-3.54],[132.98,-4.11],[131.99,-2.82],[133.7,-2.21],[130.52,-.94],[133.98,-.78]],[[117.87,1.83],[119,.9],[117.81,.78],[116.15,-4.01],[114.86,-4.11],[113.26,-3.12],[110.22,-2.93],[109.07,1.34],[113,3.1],[116.73,6.92],[119.18,5.41],[117.31,3.24],[118.05,2.29]],[[-114.17,73.12],[-114.67,72.65],[-111.05,72.45],[-109.92,72.96],[-108.19,71.65],[-107.69,72.06],[-108.4,73.09],[-106.52,73.08],[-104.46,70.99],[-100.98,70.03],[-102.73,69.5],[-102.43,68.75],[-113.31,68.54],[-117.34,69.96],[-112.42,70.37],[-117.91,70.54],[-116.11,71.31],[-119.4,71.56],[-115.19,73.31]],[[50.06,-13.56],[50.38,-15.71],[49.67,-15.71],[47.1,-24.94],[45.41,-25.6],[43.76,-24.46],[43.25,-22.06],[44.38,-20.07],[44.45,-16.22],[47.71,-14.59],[49.2,-12.04],[49.81,-12.9]],[[105.82,-5.85],[102.58,-4.22],[95.29,5.48],[97.48,5.25],[100.64,2.1],[102.5,1.4],[103.84,.1],[103.44,-.71],[106.11,-3.06],[105.86,-4.31]],[[-3,58.63],[-4.07,57.55],[-1.96,57.68],[-3.12,55.97],[1.68,52.74],[1.45,51.29],[-5.24,49.96],[-3.41,51.43],[-5.27,51.99],[-4.22,52.3],[-4.58,53.5],[-2.95,53.98],[-4.84,54.79],[-5.05,55.78],[-5.59,55.31],[-6.15,56.78],[-5.01,58.63],[-4.21,58.55]],[[140.98,37.14],[140.25,35.14],[137.22,34.61],[135.79,33.46],[135.08,34.6],[130.99,33.89],[132,33.15],[130.69,31.03],[129.41,33.3],[132.62,35.43],[135.68,35.53],[136.72,37.3],[137.39,36.83],[139.43,38.22],[140.31,41.2],[141.37,41.38],[141.92,39.99],[140.96,38.17]],[[57.53,70.72],[51.6,71.47],[55.63,75.08],[68.16,76.94],[68.85,76.54],[68.18,76.23],[58.48,74.31],[55.42,72.37],[55.62,71.54]],[[-120.46,71.4],[-123.09,70.9],[-125.93,71.87],[-123.94,73.68],[-124.92,74.29],[-121.54,74.45],[-115.51,73.47],[-120.46,71.82]],[[-14.51,66.46],[-14.74,65.81],[-13.61,65.13],[-18.66,63.5],[-22.76,63.96],[-21.78,64.4],[-23.96,64.89],[-22.23,65.38],[-24.33,65.61],[-23.65,66.26],[-20.58,65.73],[-16.17,66.53]],[[18.25,79.7],[21.54,78.96],[15.91,76.77],[10.45,79.65],[16.99,80.05]],[[-45.15,-78.05],[-43.92,-78.48],[-43.33,-80.03],[-52.85,-80.97],[-53.99,-80.22],[-46.66,-77.83]],[[-87.02,79.66],[-85.82,79.34],[-90.81,78.22],[-96.71,80.16],[-92.41,81.26],[-87.81,80.32]],[[173.02,-40.92],[174.25,-41.35],[173.08,-43.85],[171.45,-44.24],[169.33,-46.64],[166.68,-46.22],[167.05,-45.11],[170.52,-43.03],[172.8,-40.49]],[[-94.68,77.1],[-89.19,75.61],[-80.06,75.34],[-81.95,74.44],[-88.15,74.39],[-92.42,74.84],[-92.89,75.88],[-96.75,77.16]],[[125.24,1.42],[123.68,.24],[120.18,.24],[120.93,-1.41],[123.34,-.62],[121.51,-1.91],[123.16,-5.34],[122.24,-5.28],[122.72,-4.46],[121.49,-4.57],[120.97,-2.63],[120.3,-2.93],[120.43,-5.53],[119.37,-5.38],[119.5,-3.49],[118.77,-2.8],[120.03,.57],[125.07,1.64]],[[-56.13,50.69],[-56.8,49.81],[-53.48,49.25],[-53.79,48.52],[-53.09,48.69],[-52.65,47.54],[-53.07,46.66],[-54.18,46.81],[-54.24,47.75],[-55.4,46.88],[-56.25,47.63],[-59.27,47.6],[-57.36,50.72],[-55.6,51.32]],[[-108.21,76.2],[-105.88,75.97],[-106.31,75],[-113.74,74.39],[-111.79,75.16],[-117.71,75.22],[-115.4,76.48],[-109.07,75.47],[-110.5,76.43],[-108.55,76.68]],[[99.94,78.88],[94.97,79.04],[91.18,80.34],[95.94,81.25],[100.19,79.78]],[[174.61,-36.16],[176.76,-37.88],[178.52,-37.7],[175.24,-41.69],[174.9,-39.91],[173.82,-39.51],[174.7,-37.38],[172.63,-34.53],[174.33,-35.27]],[[121.32,18.5],[122.24,18.48],[122.51,17.09],[121.73,14.33],[123.95,13.78],[124.08,12.54],[120.63,13.86],[119.88,16.36],[120.71,18.51]],[[-180,-16.56],[179.36,-16.8],[-179.92,-16.5]],[[143.65,50.75],[144.65,48.98],[143.18,49.31],[142.56,47.86],[143.51,46.14],[142.75,46.74],[142.09,45.97],[141.68,53.3],[142.65,54.37],[143.24,51.76]],[[143.91,44.17],[145.32,44.38],[145.54,43.26],[143.18,41.99],[141.61,42.68],[141.07,41.59],[139.96,41.57],[139.82,42.56],[141.38,43.39],[141.97,45.55],[143.14,44.51]],[[-68.45,-70.96],[-68.78,-72.17],[-74.95,-72.07],[-72.07,-71.19],[-71.17,-69.04],[-70.25,-68.88],[-68.73,-70.5]],[[-67.75,-53.85],[-65.05,-54.7],[-69.23,-55.5],[-74.66,-52.84],[-71.11,-54.07],[-69.35,-52.52],[-68.25,-53.1]],[[108.62,-6.78],[110.76,-6.46],[115.71,-8.37],[106.45,-7.36],[105.36,-6.85],[106.05,-5.9],[108.49,-6.42]],[[-100.36,73.84],[-97.38,73.76],[-98.05,72.99],[-96.54,72.56],[-96.72,71.66],[-99.32,71.36],[-102.5,72.51],[-100.44,72.71],[-101.54,73.36]],[[145.09,75.56],[144.3,74.82],[138.96,74.61],[136.98,75.26],[137.51,75.95],[141.47,76.09]],[[-6.79,52.26],[-9.98,51.82],[-9.17,52.86],[-9.69,53.88],[-6.73,55.17],[-5.66,54.56],[-6.03,53.15]],[[-79.68,22.77],[-74.18,20.28],[-74.96,19.92],[-77.76,19.86],[-77.09,20.41],[-78.72,21.6],[-81.79,22.64],[-84.97,21.9],[-83.27,22.98],[-80.62,23.11]],[[-85.16,65.66],[-80.1,63.73],[-83.11,64.1],[-85.52,63.05],[-87.22,63.54],[-85.88,65.74]],[[25.45,80.41],[27.41,80.06],[25.93,79.52],[20.08,79.57],[17.37,80.32],[22.92,80.66]],[[126.38,8.41],[125.4,5.58],[124.22,6.16],[123.61,7.83],[121.92,7.19],[123.49,8.69],[125.47,8.99],[125.41,9.76],[126.31,8.78]],[[145.4,-40.79],[148.29,-40.87],[147.91,-43.21],[146.05,-43.55],[144.74,-40.7]],[[-93.2,72.77],[-95.41,72.06],[-96.02,73.44],[-94.5,74.13],[-90.51,73.86],[-92,72.97]],[[-98.5,76.72],[-97.74,76.26],[-98.16,75],[-100.88,75.06],[-100.86,75.64],[-102.5,75.56],[-102.57,76.34],[-98.58,76.59]],[[-72.58,19.87],[-68.32,18.61],[-70.67,18.43],[-71.4,17.6],[-74.46,18.34],[-72.33,18.67],[-73.19,19.92]],[[-116.2,77.65],[-117.11,76.53],[-119.9,76.05],[-122.86,76.12],[-117.57,77.5]],[[-59.57,-80.04],[-60.16,-81],[-65.74,-80.59],[-60.61,-79.63]],[[105.08,78.31],[99.44,77.92],[102.09,79.35],[105.37,78.71]],[[81.22,6.2],[79.87,6.76],[80.15,9.82],[81.79,7.52],[81.64,6.48]],[[-123.51,48.51],[-128.06,50],[-128.36,50.77],[-125.75,50.29],[-123.92,49.06]],[[-100.06,78.33],[-105.18,78.38],[-104.21,78.68],[-105.49,79.3],[-100.82,78.8]],[[151.98,-5.48],[149.71,-6.32],[148.4,-5.44],[150.81,-5.46],[151.54,-4.17],[152.32,-4.87]],[[121.18,22.79],[120.75,21.97],[120.11,23.56],[121.5,25.3],[121.78,24.39]],[[15.52,38.23],[15.1,36.62],[12.43,37.61],[14.76,38.14]],[[-76.34,73.1],[-79.77,72.8],[-80.83,73.69],[-78.06,73.65]],[[-98.98,-71.93],[-96.2,-72.52],[-100.78,-72.5],[-102.33,-71.89],[-100.43,-71.86]],[[51.14,80.55],[47.59,80.01],[44.85,80.59],[51.52,80.7]],[[9.21,41.21],[9.67,39.18],[8.43,39.17],[8.16,40.95],[8.71,40.9]],[[110.34,18.68],[108.65,18.51],[108.63,19.37],[110.79,20.08],[110.57,19.26]],[[128.69,1.13],[128.1,-.9],[127.4,1.01],[127.93,2.17],[128.6,1.54]],[[-95.65,69.11],[-99.8,69.4],[-98.22,70.14],[-96.26,69.49]],[[125.5,12.16],[125.78,11.05],[125.01,11.31],[124.8,10.13],[124.27,12.56],[125.23,12.54]],[[-58.55,-51.1],[-58.05,-51.9],[-60.7,-52.3],[-61.2,-51.85],[-59.15,-51.5]],[[130.47,-3.09],[130.83,-3.86],[127.9,-3.39],[129.37,-2.8]],[[134.64,34.15],[133.02,32.7],[132.37,33.46],[133.91,34.36]],[[124.44,-10.14],[123.46,-10.24],[123.98,-9.29],[127.34,-8.4],[125.09,-9.39]],[[-75.87,67.15],[-76.99,67.1],[-76.81,68.15],[-75.11,68.01],[-75.22,67.44]],[[-95.83,78.06],[-98.12,78.08],[-98.63,78.87],[-95.56,78.42]],[[123.98,10.28],[123,9.02],[122.38,9.71],[124.08,11.23]],[[70.28,-49.71],[68.74,-49.77],[68.94,-48.62],[70.56,-49.25]],[[150.73,75.08],[147.98,74.78],[146.12,75.17],[148.22,75.35]],[[-132.71,54.04],[-131.75,54.12],[-131.58,52.18],[-133.18,54.17]],[[24.72,77.85],[20.73,77.68],[21.41,77.93],[20.81,78.25],[23.28,78.08]],[[167.12,-22.16],[164.83,-21.15],[164.46,-20.12],[166.6,-21.7]],[[12.69,55.61],[12.09,54.8],[11.04,55.36],[12.37,56.11]],[[-153.01,57.12],[-154,56.74],[-154.67,57.46],[-152.14,57.59]],[[-121.21,-73.5],[-118.72,-73.48],[-121.62,-74.01],[-122.41,-73.32]],[[-159.21,-79.5],[-163.71,-78.6],[-159.48,-79.05]],[[-180,71.52],[-177.58,71.27],[-180,70.83]],[[122.9,-8.09],[121.25,-8.93],[119.92,-8.45],[122.01,-8.46]],[[-93.61,74.98],[-96.82,74.93],[-93.98,75.3]],[[-110.19,77.7],[-113.53,77.73],[-109.85,78]],[[143.6,73.21],[139.86,73.37],[143.48,73.47]]],es=[{n:"Canada",zh:"加拿大",c:[-101.6,57.7],r:[[[-122.84,49],[-127.44,50.83],[-130.51,54.29],[-130.01,55.92],[-135.47,59.79],[-141,60.31],[-140.99,69.71],[-128.14,70.48],[-113.5,67.69],[-106.15,68.8],[-96.13,67.29],[-94.23,69.07],[-96.47,70.09],[-95.21,71.92],[-87.35,67.2],[-85.52,69.88],[-81.28,69.16],[-81.39,67.11],[-85.77,66.56],[-94.24,60.9],[-94.69,58.95],[-92.3,57.09],[-82.27,55.15],[-79.91,51.21],[-78.6,52.56],[-79.83,54.67],[-76.54,56.53],[-78.52,58.81],[-78.11,62.32],[-69.59,61.06],[-67.65,58.21],[-64.58,60.34],[-55.68,52.15],[-60.03,50.24],[-66.4,50.23],[-71.11,46.82],[-65.06,49.23],[-64.47,46.24],[-59.8,45.92],[-66.12,43.62],[-64.42,45.29],[-67.14,45.14],[-69.24,47.45],[-71.51,45.01],[-82.69,41.67],[-82.55,45.35],[-88.38,48.3],[-120,49]]]},{n:"China",zh:"中国",c:[103.9,36.6],r:[[[80.26,42.35],[79.97,44.92],[87.75,49.3],[90.95,45.29],[96.35,42.73],[109.24,42.52],[111.87,45.1],[119.66,46.69],[115.48,48.14],[122.24,53.43],[125.95,52.79],[130.99,47.79],[135.02,48.48],[133.77,46.12],[131.03,44.97],[130.64,42.4],[117.53,38.74],[122.36,37.46],[119.15,34.91],[121.91,31.69],[121.68,28.23],[118.66,24.55],[109.89,20.28],[105.33,23.35],[101.8,21.17],[99.24,22.12],[97.61,23.9],[98.68,27.51],[96.12,29.45],[88.81,27.3],[78.74,31.52],[78.91,34.32],[73.68,39.43],[80.12,42.12]]]},{n:"United States of America",zh:"美国",c:[-99.1,39.5],r:[[[-122.84,49],[-88.38,48.3],[-82.55,45.35],[-82.69,41.67],[-67.79,47.07],[-66.97,44.81],[-70.12,43.68],[-69.96,41.64],[-75.53,39.5],[-75.94,37.22],[-76.35,39.15],[-75.73,35.55],[-81.34,31.44],[-80.68,25.08],[-84.1,30.09],[-94.69,29.48],[-97.53,25.84],[-106.51,31.75],[-117.13,32.53],[-120.62,34.61],[-124.4,40.31],[-124.69,48.18],[-122.5,48.18]]]},{n:"Brazil",zh:"巴西",c:[-53.1,-10.8],r:[[[-53.37,-33.77],[-57.62,-30.22],[-53.63,-26.12],[-55.8,-22.36],[-57.94,-22.09],[-58.24,-16.3],[-65.4,-11.57],[-65.34,-9.76],[-70.09,-11.12],[-70.48,-9.49],[-73.23,-9.46],[-72.89,-5.28],[-69.89,-4.3],[-69.82,1.72],[-65.55,.79],[-63.37,2.2],[-64.82,4.06],[-60.73,5.2],[-59.03,1.32],[-52.94,2.12],[-51.32,4.2],[-50.7,.22],[-48.58,-1.24],[-35.24,-5.46],[-35.13,-9],[-38.67,-13.06],[-40.95,-21.94],[-47.65,-24.89],[-52.71,-33.2]]]},{n:"Greenland",zh:"格陵兰（丹）",c:[-41.5,74.8],r:[[[-46.76,82.63],[-27.1,83.52],[-20.85,82.73],[-31.4,82.02],[-12.21,81.29],[-20.05,80.18],[-17.73,80.13],[-19.7,78.75],[-18.47,76.98],[-21.68,76.63],[-19.37,74.3],[-24.79,72.33],[-21.75,70.66],[-25.54,71.43],[-26.36,70.23],[-22.35,70.13],[-39.81,65.46],[-44.79,60.04],[-51.63,63.63],[-53.97,67.19],[-50.87,69.93],[-54.68,69.61],[-51.39,70.57],[-55.83,71.66],[-54.72,72.59],[-58.59,75.52],[-68.5,76.06],[-71.4,77.01],[-66.76,77.38],[-73.3,78.04],[-65.71,79.4],[-68.02,80.12],[-62.65,81.77],[-46.9,82.2]]]},{n:"Kazakhstan",zh:"哈萨克斯坦",c:[67.3,48.2],r:[[[87.36,49.22],[79.97,44.92],[80.26,42.35],[74.21,43.3],[68.63,40.67],[64.9,43.73],[58.5,45.59],[55.93,45],[55.97,41.31],[52.5,41.78],[50.31,44.61],[53.04,45.26],[53.04,46.85],[49.1,46.4],[46.47,48.39],[50.77,51.69],[61.34,50.8],[59.97,51.96],[61.44,54.01],[69.07,55.38],[73.42,53.49],[76.89,54.49],[80.03,50.87],[86.83,49.83]]]},{n:"India",zh:"印度",c:[79.6,22.9],r:[[[97.33,28.26],[92.67,22.04],[91.16,23.5],[92.38,24.98],[88.56,26.45],[88.89,21.69],[80.33,15.9],[79.86,10.36],[77.54,7.97],[72.63,21.36],[70.47,20.88],[68.18,23.69],[71.04,24.36],[69.51,26.94],[75.26,32.27],[73.75,34.32],[77.84,35.49],[78.74,31.52],[81.11,30.18],[80.09,28.79],[85.25,26.73],[88.06,26.41],[88.73,28.09],[92.03,26.84],[94.57,29.28],[96.25,28.41]]]},{n:"Argentina",zh:"阿根廷",c:[-65.1,-35.2],r:[[[-57.62,-30.22],[-58.5,-34.43],[-56.79,-36.9],[-65.12,-41.06],[-63.46,-42.56],[-67.29,-45.55],[-65.64,-47.24],[-69.14,-50.73],[-68.15,-52.35],[-71.92,-52.01],[-73.41,-49.32],[-71.22,-44.78],[-70.53,-31.36],[-66.27,-21.83],[-57.78,-25.16],[-58.62,-27.12],[-55.69,-27.39],[-54.13,-25.55],[-53.65,-26.92],[-56.29,-28.85]]]},{n:"Algeria",zh:"阿尔及利亚",c:[2.6,28.2],r:[[[-8.69,27.4],[-8.67,28.84],[-1.31,32.26],[-1.21,35.72],[8.42,36.95],[7.53,34.1],[9.8,29.42],[9.32,26.09],[12,23.47],[3.16,19.06],[-4.92,24.97]]]},{n:"Dem. Rep. Congo",zh:"",c:[23.6,-2.8],r:[[[29.34,-4.5],[30.74,-8.34],[28.73,-8.53],[28.37,-11.79],[29.7,-13.26],[22.16,-11.08],[21.73,-7.29],[17.47,-8.07],[16.33,-5.88],[12.18,-5.79],[16.01,-3.54],[19.47,5.03],[29.72,4.6],[31.17,2.2],[29.28,-3.29]]]},{n:"Mongolia",zh:"蒙古",c:[102.9,46.8],r:[[[87.75,49.3],[92.23,50.8],[97.26,49.73],[98.86,52.05],[108.47,49.28],[116.68,49.89],[115.74,47.73],[119.77,47.05],[104.96,41.6],[96.35,42.73],[88.02,48.6]]]},{n:"Mexico",zh:"墨西哥",c:[-102.6,23.9],r:[[[-117.13,32.53],[-106.51,31.75],[-103.94,29.27],[-100.96,29.38],[-97.14,25.87],[-97.7,21.9],[-94.43,18.14],[-86.81,21.33],[-87.84,18.26],[-91,17.82],[-90.46,16.07],[-92.23,14.54],[-98.01,16.11],[-104.99,19.32],[-106.03,22.77],[-113.15,31.17],[-114.78,31.8],[-114.67,30.16],[-110.03,22.82],[-116.72,31.64]]]},{n:"Saudi Arabia",zh:"沙特阿拉伯",c:[44.5,24.1],r:[[[34.95,29.36],[40.4,31.89],[48.42,28.55],[52,23],[55.67,22],[55,20],[42.78,16.35],[34.83,28.96]]]},{n:"Sudan",zh:"苏丹",c:[29.9,16],r:[[[24.57,8.23],[21.94,12.59],[25,22],[36.87,22],[38.41,18],[33.98,8.69],[32.74,12.25],[31.35,9.81],[25.79,10.41],[23.89,8.62]]]},{n:"Iran",zh:"伊朗",c:[54.3,32.5],r:[[[48.57,29.93],[45.42,33.97],[44.11,39.43],[48.06,39.58],[52.26,36.7],[57.33,38.03],[61.12,36.49],[60.87,29.83],[63.32,26.76],[61.5,25.08],[57.4,25.74],[48.94,30.32]]]},{n:"Libya",zh:"利比亚",c:[18,27],r:[[[25,22],[23.84,19.58],[15.86,23.41],[14.14,22.49],[9.32,26.09],[11.49,33.14],[19.09,30.27],[20.85,32.71],[24.92,31.9],[25,25.68]]]},{n:"South Africa",zh:"南非",c:[25.1,-29],r:[[[16.35,-28.58],[19.9,-28.46],[19.9,-24.77],[21.61,-26.73],[31.19,-22.25],[30.68,-26.74],[32.83,-26.74],[32.46,-28.3],[27.46,-33.23],[19.61,-34.82],[17.06,-29.88]]]},{n:"Peru",zh:"秘鲁",c:[-74.4,-9.2],r:[[[-69.89,-4.3],[-73.99,-7.52],[-68.67,-12.56],[-69.86,-18.09],[-76.01,-14.65],[-81.1,-4.04],[-79.21,-4.96],[-75.11,-.06],[-70.39,-3.77]]]},{n:"Chad",zh:"乍得",c:[18.6,15.3],r:[[[23.84,19.58],[22.87,11.14],[15.28,7.42],[13.54,14.37],[15.9,20.39],[14.85,22.86],[19.85,21.49]]]},{n:"Niger",zh:"尼日尔",c:[9.3,17.3],r:[[[14.85,22.86],[15.9,20.39],[14.18,12.48],[5.44,13.87],[3.61,11.66],[.3,14.44],[3.64,15.57],[4.27,19.16],[12,23.47],[14.14,22.49]]]},{n:"Mali",zh:"马里",c:[-3.5,17.3],r:[[[-11.51,12.44],[-11.67,15.39],[-5.54,15.5],[-6.45,24.96],[4.27,19.16],[3.64,15.57],[-4.01,13.47],[-5.41,10.37],[-11.46,12.08]]]},{n:"Angola",zh:"安哥拉",c:[17.5,-12.3],r:[[[12.32,-6.1],[16.33,-5.88],[17.47,-8.07],[21.73,-7.29],[22.16,-11.08],[24.02,-11.24],[24.02,-12.91],[21.93,-12.9],[23.21,-17.52],[11.73,-17.3],[13.74,-11.3],[12.23,-6.29]]]},{n:"Mauritania",zh:"毛里塔尼亚",c:[-10.3,20.2],r:[[[-17.06,21],[-12.93,21.33],[-11.97,25.93],[-8.69,25.88],[-8.69,27.4],[-4.92,24.97],[-6.45,24.96],[-5.54,15.5],[-12.17,14.62],[-16.46,16.14],[-16.54,20.57]]]},{n:"Bolivia",zh:"玻利维亚",c:[-64.6,-16.7],r:[[[-69.53,-10.95],[-65.34,-9.76],[-65.4,-11.57],[-58.24,-16.3],[-57.85,-19.97],[-61.79,-19.63],[-62.69,-22.25],[-67.83,-22.87],[-69.59,-17.58],[-68.67,-12.56]]]},{n:"Egypt",zh:"埃及",c:[29.8,26.5],r:[[[36.87,22],[25,22],[25.17,31.57],[34.27,31.22],[34.16,27.82],[32.32,29.76],[36.69,22.21]]]},{n:"Colombia",zh:"哥伦比亚",c:[-73.1,3.9],r:[[[-66.88,1.25],[-69.82,1.72],[-69.89,-4.3],[-70.05,-2.72],[-78.99,1.69],[-77.13,3.85],[-77.47,8.52],[-71.75,12.44],[-73.31,9.15],[-71.96,6.99],[-67.34,6.1],[-67.18,2.25]]]},{n:"Ethiopia",zh:"埃塞俄比亚",c:[39.6,8.7],r:[[[47.79,8],[41.86,3.92],[36.16,4.45],[32.95,7.78],[37.91,14.96],[40.9,14.12],[41.76,11.05],[46.95,8]]]},{n:"Sweden",zh:"瑞典",c:[16.6,62.8],r:[[[11.03,58.86],[11.93,63.13],[16.77,68.01],[20.64,69.11],[23.54,67.94],[23.9,66.01],[17.85,62.75],[17.12,61.34],[18.79,60.08],[15.88,56.1],[12.94,55.36],[11.79,57.44]]]},{n:"Turkey",zh:"土耳其",c:[35.4,39],r:[[[44.77,37.17],[29.7,36.15],[26.32,38.21],[27.28,40.42],[35.17,42.04],[42.62,41.58],[44.79,39.71],[44.22,37.97]]]},{n:"Pakistan",zh:"巴基斯坦",c:[69.4,30],r:[[[77.84,35.49],[73.75,34.32],[75.26,32.27],[69.51,26.94],[71.04,24.36],[61.5,25.08],[63.32,26.76],[60.87,29.83],[66.35,29.89],[71.85,36.51],[76.19,35.9]]]},{n:"Nigeria",zh:"尼日利亚",c:[8,9.5],r:[[[2.69,6.26],[3.68,12.55],[5.44,13.87],[13.32,13.56],[14.58,12.09],[8.5,4.77],[5.9,4.26],[3.57,6.26]]]},{n:"Tanzania",zh:"坦桑尼亚",c:[34.8,-6.3],r:[[[33.9,-.95],[39.2,-4.68],[40.32,-10.32],[36.51,-11.72],[29.62,-6.52],[30.42,-1.14],[31.87,-1.03]]]},{n:"Mozambique",zh:"莫桑比克",c:[35.5,-17.2],r:[[[34.56,-11.52],[40.32,-10.32],[40.78,-14.69],[34.79,-19.78],[35.46,-24.12],[32.07,-26.73],[31.19,-22.25],[32.85,-16.71],[30.18,-14.8],[33.22,-13.97],[35.03,-16.8],[34.28,-12.28]]]},{n:"Venezuela",zh:"委内瑞拉",c:[-66.2,7.2],r:[[[-60.73,5.2],[-64.82,4.06],[-63.37,2.2],[-66.33,.72],[-67.34,6.1],[-72.45,7.42],[-72.91,10.45],[-71.33,11.78],[-71.26,9.14],[-69.94,12.16],[-68.19,10.56],[-61.88,10.72],[-59.76,8.37],[-61.41,5.96]]]},{n:"Namibia",zh:"",c:[17.2,-22.1],r:[[[19.9,-24.77],[19.9,-28.46],[16.35,-28.58],[11.73,-17.3],[24.68,-17.35],[20.91,-18.25],[19.9,-21.85]]]},{n:"Ukraine",zh:"乌克兰",c:[31.2,49.1],r:[[[31.79,52.1],[40.07,49.6],[39.9,48.23],[29.6,45.29],[28.23,45.49],[30.03,46.42],[28.67,48.12],[22.08,48.42],[23.53,51.58],[30.93,52.04]]]},{n:"Afghanistan",zh:"阿富汗",c:[66.1,33.9],r:[[[66.52,37.36],[70.81,38.49],[71.84,36.74],[75.16,37.13],[71.26,36.07],[66.35,29.89],[62.55,29.32],[60.87,29.83],[61.21,35.65],[66.22,37.39]]]},{n:"Zambia",zh:"赞比亚",c:[27.7,-13.4],r:[[[30.74,-8.34],[33.23,-9.68],[33.22,-13.97],[27.05,-17.94],[23.21,-17.52],[21.93,-12.9],[24.02,-12.91],[23.91,-10.93],[29.7,-13.26],[28.45,-9.16],[30.35,-8.24]]]},{n:"Finland",zh:"芬兰",c:[26.2,64.5],r:[[[28.59,69.07],[31.52,62.87],[22.87,59.85],[21.06,62.61],[25.3,65.53],[20.64,69.11],[29.01,69.77]]]},{n:"Myanmar",zh:"缅甸",c:[96.5,21],r:[[[100.12,20.42],[97.38,18.45],[99.59,11.89],[98.55,9.93],[97.16,16.93],[94.19,16.04],[92.37,20.67],[93.33,24.08],[97.91,28.34],[97.61,23.9],[101.15,21.85],[100.33,20.79]]]},{n:"Morocco",zh:"摩洛哥",c:[-8.4,29.9],r:[[[-2.17,35.17],[-1.31,32.26],[-8.67,28.84],[-14.75,21.5],[-17,21.42],[-14.44,26.25],[-9.56,29.93],[-8.66,33.24],[-5.93,35.76],[-2.6,35.18]]]},{n:"Central African Rep.",zh:"",c:[20.4,6.5],r:[[[27.37,5.23],[19.47,5.03],[16.01,2.27],[14.48,4.73],[15.28,7.42],[22.87,11.14],[27.21,5.55]]]},{n:"Kenya",zh:"肯尼亚",c:[37.8,.6],r:[[[39.2,-4.68],[33.9,-.95],[35.3,5.51],[38.12,3.6],[41.86,3.92],[41.59,-1.68],[39.61,-4.35]]]},{n:"Turkmenistan",zh:"土库曼斯坦",c:[59.3,39.1],r:[[[52.5,41.78],[57.09,41.32],[58.63,42.75],[66.54,37.97],[62.23,35.27],[57.33,38.03],[53.92,37.2],[52.7,40.03],[54.74,40.95],[52.81,41.13]]]},{n:"Botswana",zh:"",c:[23.8,-22.1],r:[[[29.43,-22.09],[25.67,-25.49],[20.89,-26.83],[20.91,-18.25],[25.26,-17.74],[28.79,-21.64]]]},{n:"Uzbekistan",zh:"乌兹别克斯坦",c:[63.2,41.7],r:[[[55.97,41.31],[55.93,45],[58.5,45.59],[64.9,43.73],[68.26,40.66],[71.26,42.17],[73.05,40.87],[67.7,39.58],[67.83,37.15],[58.63,42.75],[57.09,41.32]]]},{n:"Madagascar",zh:"马达加斯加",c:[46.7,-19.4],r:[[[49.54,-12.47],[50.48,-15.23],[47.1,-24.94],[44.04,-24.99],[43.96,-17.41],[49.2,-12.04]]]},{n:"Spain",zh:"西班牙",c:[-3.6,40.3],r:[[[-7.45,37.1],[-6.39,41.38],[-9.39,43.03],[-1.9,43.42],[3.04,41.89],[-2.15,36.67],[-6.52,36.94]]]},{n:"Germany",zh:"德国",c:[10.3,51.1],r:[[[14.12,53.76],[15.02,51.11],[12.24,50.27],[12.93,47.47],[7.47,47.62],[8.1,49.02],[6.04,50.13],[7.1,53.69],[8.53,54.96],[13.65,54.08]]]},{n:"S. Sudan",zh:"",c:[30.2,7.3],r:[[[30.83,3.51],[23.89,8.62],[25.07,10.27],[31.35,9.81],[33.21,12.18],[32.95,7.78],[35.3,5.51],[31.25,3.78]]]},{n:"Iraq",zh:"伊拉克",c:[43.8,33],r:[[[39.2,32.16],[41.29,36.36],[44.77,37.17],[48.57,29.93],[44.71,29.18],[40.4,31.89]]]},{n:"Cameroon",zh:"喀麦隆",c:[12.6,5.7],r:[[[14.5,12.86],[15.94,1.73],[9.65,2.28],[8.49,4.5],[11.75,6.98],[14.21,12.8]]]},{n:"Somalia",zh:"索马里",c:[45.7,4.8],r:[[[41.59,-1.68],[40.98,2.78],[47.79,8],[48.95,11.41],[51.11,12.02],[49.45,6.8],[41.81,-1.45]]]},{n:"Thailand",zh:"泰国",c:[101,15],r:[[[105.22,14.27],[102.99,14.23],[102.58,12.19],[100.1,13.41],[99.22,9.24],[101.81,5.81],[98.34,7.79],[99.59,11.89],[98.25,19.71],[100.55,20.11],[101.06,17.51],[103.96,18.24],[105.54,14.72]]]},{n:"Indonesia",zh:"印度尼西亚",c:[114,-.3],r:[[[141,-2.6],[141.03,-9.12],[137.61,-8.41],[137.93,-5.39],[132.98,-4.11],[131.99,-2.82],[133.7,-2.21],[130.52,-.94],[133.98,-.78],[135.46,-3.37],[137.44,-1.7],[139.93,-2.41]]]},{n:"Yemen",zh:"也门",c:[47.5,15.9],r:[[[52,19],[52.17,15.6],[44.17,12.59],[42.6,15.21],[43.38,17.58],[47,16.95],[49.12,18.62]]]},{n:"Poland",zh:"波兰",c:[19.3,52.1],r:[[[23.48,53.91],[22.78,49.03],[15.02,51.11],[14.8,54.05],[23.24,54.22]]]},{n:"Zimbabwe",zh:"津巴布韦",c:[29.8,-18.9],r:[[[31.19,-22.25],[28.02,-21.49],[25.26,-17.74],[29.52,-15.65],[32.33,-16.39],[32.24,-21.12]]]},{n:"Paraguay",zh:"巴拉圭",c:[-58.4,-23.2],r:[[[-58.17,-20.18],[-57.94,-22.09],[-54.29,-24.02],[-55.69,-27.39],[-58.62,-27.12],[-57.78,-25.16],[-62.69,-22.25],[-61.79,-19.63],[-58.18,-19.87]]]},{n:"Belarus",zh:"白俄罗斯",c:[28,53.5],r:[[[28.18,56.17],[32.69,53.35],[30.56,51.32],[23.53,51.58],[23.48,53.91],[27.1,55.78]]]},{n:"Vietnam",zh:"越南",c:[106.3,16.7],r:[[[104.33,10.49],[107.49,12.34],[107.56,15.2],[102.17,22.46],[106.72,22.79],[108.05,21.55],[105.66,19.06],[108.88,15.28],[109.2,11.67],[105.16,8.6],[105.08,9.92]]]},{n:"United Kingdom",zh:"英国",c:[-2.7,53.9],r:[[[-3.09,53.4],[-6.15,56.78],[-3,58.63],[-3.12,55.97],[1.68,52.74],[1.45,51.29],[-5.24,49.96],[-3.41,51.43],[-5.27,51.99],[-4.58,53.5]]]},{n:"Italy",zh:"意大利",c:[12.2,43.5],r:[[[10.44,46.89],[13.81,46.51],[12.59,44.09],[18.48,40.17],[16.87,40.44],[15.68,37.91],[15.41,40.05],[10.2,43.92],[7.44,43.69],[6.84,45.99],[10.36,46.48]]]},{n:"Papua New Guinea",zh:"巴布亚新几内亚",c:[144.3,-6.6],r:[[[141,-2.6],[147.65,-6.08],[147.19,-7.39],[150.8,-10.29],[144.74,-7.63],[141.03,-9.12],[141.02,-5.86]]]},{n:"Côte d'Ivoire",zh:"",c:[-5.6,7.6],r:[[[-8.03,10.21],[-2.83,9.64],[-2.86,5],[-7.71,4.36],[-8.23,10.13]]]},{n:"Oman",zh:"阿曼",c:[56.1,20.6],r:[[[55.21,22.71],[56.4,24.93],[59.81,22.31],[57.7,18.95],[53.11,16.65],[52,19],[55,20],[55.67,22]]]},{n:"Japan",zh:"日本",c:[136.9,36],r:[[[141.88,39.18],[140.25,35.14],[130.99,33.89],[130.69,31.03],[129.41,33.3],[139.43,38.22],[140.31,41.2],[141.92,39.99]]]},{n:"Congo",zh:"",c:[15.1,-.8],r:[[[18.45,3.5],[16.01,-3.54],[11.91,-5.04],[11.48,-2.77],[14.43,-1.33],[13.08,2.27],[15.94,1.73],[17.81,3.56]]]},{n:"Romania",zh:"罗马尼亚",c:[24.9,45.9],r:[[[28.23,45.49],[29.6,45.29],[28.56,43.71],[22.94,43.82],[20.22,46.13],[26.62,48.22],[28.05,45.95]]]},{n:"Laos",zh:"老挝",c:[103.7,18.4],r:[[[107.38,14.2],[105.22,14.27],[103.96,18.24],[101.06,17.51],[100.12,20.42],[102.17,22.46],[107.56,15.2]]]},{n:"Gabon",zh:"",c:[11.7,-.6],r:[[[11.28,2.26],[14.28,1.2],[14.43,-1.33],[11.09,-3.98],[8.8,-1.11],[9.49,1.01],[11.28,1.06]]]},{n:"Guinea",zh:"",c:[-11.1,10.4],r:[[[-13.7,12.59],[-9.13,12.31],[-7.83,8.58],[-9.21,7.31],[-11.12,10.05],[-13.25,8.9],[-15.13,11.04],[-13.72,12.25]]]},{n:"Burkina Faso",zh:"",c:[-1.8,12.3],r:[[[-5.41,10.37],[-4.01,13.47],[.38,14.93],[1.94,11.64],[-4.96,10.15]]]},{n:"Syria",zh:"叙利亚",c:[38.5,35],r:[[[35.72,32.71],[36.74,36.82],[42.35,37.23],[41.01,34.42],[36.83,32.31]]]},{n:"Guyana",zh:"",c:[-59,4.8],r:[[[-56.54,1.9],[-59.65,1.79],[-61.41,5.96],[-59.76,8.37],[-57.15,5.97],[-57.15,2.77]]]},{n:"Kyrgyzstan",zh:"吉尔吉斯斯坦",c:[74.6,41.5],r:[[[70.96,42.27],[79.14,42.86],[80.12,42.12],[73.68,39.43],[69.46,39.53],[73.05,40.87],[71.26,42.17]]]},{n:"Iceland",zh:"冰岛",c:[-18.8,65.1],r:[[[-14.51,66.46],[-13.61,65.13],[-18.66,63.5],[-24.33,65.61],[-16.17,66.53]]]},{n:"Uganda",zh:"乌干达",c:[32.4,1.3],r:[[[33.9,-.95],[29.58,-1.34],[31.25,3.78],[34,4.25],[33.89,.11]]]},{n:"Ghana",zh:"加纳",c:[-1.2,7.9],r:[[[.02,11.02],[1.06,5.93],[-1.96,4.71],[-2.94,10.96],[-.44,11.1]]]},{n:"Ecuador",zh:"",c:[-78.4,-1.5],r:[[[-75.37,-.15],[-78.64,-4.55],[-80.44,-4.43],[-80.09,.77],[-75.8,.09]]]},{n:"Tunisia",zh:"突尼斯",c:[9.5,34.2],r:[[[9.48,30.31],[7.61,33.34],[8.42,36.95],[11.1,36.9],[10.15,34.33],[11.43,32.37],[9.97,30.54]]]},{n:"Norway",zh:"挪威",c:[14.2,64.5],r:[[[15.14,79.67],[21.54,78.96],[15.91,76.77],[10.45,79.65],[13.72,79.66]]]},{n:"Antarctica",zh:"南极洲",c:[31.2,-77.3],r:[[[-48.66,-78.05],[-43.92,-78.48],[-43.33,-80.03],[-54.16,-80.63],[-49.31,-78.46]]]},{n:"Tajikistan",zh:"塔吉克斯坦",c:[71,38.6],r:[[[67.83,37.15],[67.7,39.58],[70.67,40.96],[69.46,39.53],[73.68,39.43],[74.98,37.42],[71.84,36.74],[70.81,38.49],[68.14,37.02]]]},{n:"New Zealand",zh:"新西兰",c:[170.5,-44],r:[[[176.89,-40.07],[174.65,-41.28],[174.7,-37.38],[172.63,-34.53],[178.52,-37.7],[177.03,-39.88]]]},{n:"Bangladesh",zh:"孟加拉国",c:[90.3,23.8],r:[[[92.67,22.04],[92.37,20.67],[91.42,22.77],[89.03,22.06],[88.08,24.5],[88.56,26.45],[92.38,24.98],[92.14,23.63]]]},{n:"Nepal",zh:"尼泊尔",c:[84,28.2],r:[[[88.12,27.88],[88.06,26.41],[83.3,27.36],[80.09,28.79],[81.52,30.42],[86.95,27.97]]]},{n:"Eritrea",zh:"",c:[38.7,15.4],r:[[[36.43,14.42],[38.41,18],[43.08,12.7],[37.59,14.21]]]},{n:"Bulgaria",zh:"保加利亚",c:[25.2,42.8],r:[[[22.66,44.24],[28.56,43.71],[28,42.01],[22.95,41.34],[22.41,44.01]]]},{n:"Cambodia",zh:"柬埔寨",c:[104.9,12.7],r:[[[102.58,12.19],[102.99,14.23],[107.38,14.2],[106.25,10.96],[103.09,11.15]]]},{n:"North Korea",zh:"朝鲜",c:[127.2,40.1],r:[[[130.64,42.4],[127.53,39.76],[128.21,38.37],[124.71,38.11],[124.26,39.93],[130,42.98]]]},{n:"Senegal",zh:"塞内加尔",c:[-14.5,14.4],r:[[[-16.71,13.6],[-17.62,14.73],[-15.14,16.59],[-11.51,12.44],[-16.68,12.39],[-13.84,13.51],[-15.63,13.62]]]},{n:"Azerbaijan",zh:"阿塞拜疆",c:[47.7,40.3],r:[[[46.41,41.86],[50.39,40.26],[48.88,38.32],[46.51,38.77],[44.97,41.25],[46.15,41.72]]]},{n:"Latvia",zh:"拉脱维亚",c:[24.8,56.8],r:[[[27.29,57.47],[28.18,56.17],[26.49,55.61],[21.05,56.03],[22.52,57.75],[26.46,57.48]]]},{n:"Somaliland",zh:"",c:[46.2,9.8],r:[[[48.95,11.41],[47.79,8],[42.56,10.57],[48.38,11.38]]]},{n:"Greece",zh:"希腊",c:[22.6,39.3],r:[[[22.95,41.34],[26.6,41.56],[22.63,40.26],[24.02,38.22],[23.15,36.42],[20.15,39.63],[22.76,41.3]]]},{n:"Suriname",zh:"",c:[-55.9,4.1],r:[[[-54.52,2.31],[-56.54,1.9],[-57.92,4.81],[-53.96,5.76],[-54.27,2.73]]]},{n:"Uruguay",zh:"乌拉圭",c:[-56,-32.8],r:[[[-57.62,-30.22],[-53.37,-33.77],[-57.82,-34.46],[-57.88,-31.02]]]},{n:"Honduras",zh:"",c:[-86.6,14.8],r:[[[-83.15,15],[-87.32,12.98],[-89.35,14.42],[-87.9,15.86],[-83.41,15.27]]]},{n:"Portugal",zh:"葡萄牙",c:[-8.1,39.6],r:[[[-9.03,41.88],[-6.39,41.38],[-7.45,37.1],[-8.9,36.87],[-8.99,41.54]]]},{n:"Malawi",zh:"",c:[34.2,-13.2],r:[[[32.76,-9.23],[35.69,-14.61],[35.03,-16.8],[32.69,-13.71],[33.23,-9.68]]]},{n:"W. Sahara",zh:"西撒哈拉（争议）",c:[-12.1,24.3],r:[[[-8.67,27.66],[-8.69,25.88],[-11.97,25.93],[-12.93,21.33],[-17.06,21],[-8.82,27.66]]]},{n:"United Arab Emirates",zh:"阿联酋",c:[54.2,23.9],r:[[[51.58,24.24],[56.07,26.06],[56.4,24.93],[55.01,22.5],[51.62,24.01]]]},{n:"Nicaragua",zh:"",c:[-85,12.8],r:[[[-83.66,10.94],[-87.67,12.91],[-83.15,15],[-83.81,11.1]]]},{n:"Jordan",zh:"约旦",c:[36.8,31.2],r:[[[35.54,32.39],[38.79,33.38],[39.2,32.16],[36.07,29.2],[35.54,31.78]]]},{n:"Czechia",zh:"捷克",c:[15.3,49.8],r:[[[15.02,51.11],[18.85,49.5],[16.96,48.6],[12.52,49.55],[14.57,51]]]},{n:"Hungary",zh:"匈牙利",c:[19.4,47.2],r:[[[22.08,48.42],[18.46,45.76],[16.2,46.85],[16.98,48.12],[21.87,48.32]]]},{n:"Cuba",zh:"古巴",c:[-79,21.6],r:[[[-82.27,23.19],[-74.3,20.05],[-77.76,19.86],[-81.79,22.64],[-84.97,21.9],[-82.51,23.08]]]},{n:"South Korea",zh:"韩国",c:[127.8,36.4],r:[[[126.18,37.75],[128.35,38.61],[129.09,35.08],[126.49,34.39],[126.86,36.89]]]},{n:"Panama",zh:"",c:[-80.1,8.5],r:[[[-77.35,8.67],[-77.88,7.22],[-79.12,9],[-80.42,7.27],[-82.85,8.07],[-82.55,9.57],[-77.73,8.95]]]},{n:"Liberia",zh:"",c:[-9.4,6.4],r:[[[-8.44,7.69],[-7.98,4.36],[-11.44,6.79],[-10.23,8.41],[-8.72,7.71]]]},{n:"Philippines",zh:"菲律宾",c:[121.5,15.8],r:[[[126.38,8.41],[125.4,5.58],[123.61,7.83],[121.92,7.19],[125.41,9.76],[126.31,8.78]]]},{n:"Guatemala",zh:"",c:[-90.4,15.7],r:[[[-92.23,14.54],[-90.46,16.07],[-91,17.82],[-89.14,17.81],[-88.22,15.73],[-91.69,14.13]]]},{n:"Croatia",zh:"克罗地亚",c:[16.6,45],r:[[[16.57,46.5],[19.39,45.24],[15.75,44.82],[18.45,42.48],[13.66,45.14],[15.77,46.24]]]},{n:"Benin",zh:"",c:[2.3,9.6],r:[[[2.69,6.26],[.77,10.47],[3.61,11.66],[2.75,7.87]]]},{n:"Austria",zh:"奥地利",c:[14.1,47.6],r:[[[16.98,48.12],[14.63,46.43],[9.48,47.1],[16.88,48.47]]]},{n:"Lithuania",zh:"立陶宛",c:[23.9,55.3],r:[[[26.49,55.61],[23.48,53.91],[21.05,56.03],[25.53,56.1]]]},{n:"Ireland",zh:"爱尔兰",c:[-8,53.2],r:[[[-6.2,53.87],[-6.79,52.26],[-9.98,51.82],[-9.69,53.88],[-6.95,54.07]]]},{n:"Chile",zh:"智利",c:[-71.7,-37.3],r:[[[-68.63,-52.64],[-68.63,-54.87],[-66.96,-54.9],[-69.23,-55.5],[-74.66,-52.84],[-71.11,-54.07],[-69.35,-52.52]]]},{n:"Malaysia",zh:"马来西亚",c:[114.7,3.5],r:[[[100.09,6.46],[103.38,4.85],[103.52,1.23],[100.31,6.04]]]},{n:"Sierra Leone",zh:"",c:[-11.8,8.5],r:[[[-13.25,8.9],[-11.12,10.05],[-10.23,8.41],[-11.44,6.79],[-13.12,8.16]]]},{n:"Serbia",zh:"塞尔维亚",c:[20.8,44.2],r:[[[18.83,45.91],[22.71,44.58],[21.58,42.25],[19.07,45.52]]]},{n:"Switzerland",zh:"瑞士",c:[8.1,46.8],r:[[[9.6,47.52],[10.36,46.48],[7.27,45.78],[6.04,46.73],[8.52,47.83]]]},{n:"Netherlands",zh:"荷兰",c:[5.5,52.3],r:[[[6.91,53.48],[6.16,50.8],[3.31,51.35],[6.08,53.51]]]},{n:"Russia",zh:"俄罗斯",c:[202.8,55.7],r:[[[93.78,81.03],[99.94,78.88],[91.18,80.34]]]},{n:"Georgia",zh:"格鲁吉亚",c:[43.5,42.2],r:[[[39.95,43.44],[46.41,41.86],[43.58,41.09],[40.32,43.13]]]},{n:"France",zh:"法国",c:[2.3,46.6],r:[[[-51.66,4.16],[-54.52,2.31],[-53.96,5.76],[-51.82,4.57]]]},{n:"Estonia",zh:"爱沙尼亚",c:[25.8,58.6],r:[[[27.98,59.48],[27.29,57.47],[23.43,58.61],[26.95,59.45]]]},{n:"Costa Rica",zh:"",c:[-84.2,10],r:[[[-82.55,9.57],[-82.96,8.22],[-85.66,9.93],[-85.56,11.22],[-83.02,9.99]]]},{n:"Slovakia",zh:"斯洛伐克",c:[19.5,48.7],r:[[[22.56,49.09],[17.49,47.87],[18.56,49.49],[21.61,49.47]]]},{n:"Bosnia and Herz.",zh:"波黑",c:[17.8,44.2],r:[[[18.56,42.65],[15.75,44.82],[19.37,44.86],[18.71,43.2]]]},{n:"Australia",zh:"澳大利亚",c:[134.4,-25.6],r:[[[147.69,-40.81],[146.87,-43.64],[144.72,-41.16],[146.91,-41]]]},{n:"Dominican Rep.",zh:"",c:[-70.5,18.9],r:[[[-71.71,18.04],[-71.59,19.88],[-68.32,18.61],[-71.66,17.76]]]},{n:"Sri Lanka",zh:"斯里兰卡",c:[80.7,7.7],r:[[[81.79,7.52],[79.87,6.76],[80.15,9.82],[81.31,8.56]]]},{n:"Denmark",zh:"丹麦",c:[9.3,56.2],r:[[[9.92,54.98],[8.09,56.54],[10.58,57.73],[9.65,55.47]]]},{n:"Togo",zh:"",c:[1,8.4],r:[[[.9,11],[1.06,5.93],[.02,11.02]]]},{n:"Fiji",zh:"斐济",c:[11.6,-16.4],r:[]},{n:"Haiti",zh:"",c:[-72.7,18.9],r:[]},{n:"Falkland Is.",zh:"",c:[-59.4,-51.7],r:[]},{n:"Lesotho",zh:"",c:[28.2,-29.6],r:[]},{n:"Guinea-Bissau",zh:"",c:[-15.1,12],r:[]},{n:"Eq. Guinea",zh:"",c:[10.4,1.6],r:[]},{n:"Burundi",zh:"",c:[29.9,-3.4],r:[]},{n:"Israel",zh:"以色列",c:[35,31.5],r:[]},{n:"Bhutan",zh:"不丹",c:[90.5,27.4],r:[]},{n:"Armenia",zh:"亚美尼亚",c:[45,40.2],r:[]},{n:"Moldova",zh:"",c:[28.4,47.2],r:[]},{n:"Albania",zh:"阿尔巴尼亚",c:[20,41.1],r:[]},{n:"Belgium",zh:"比利时",c:[4.6,50.7],r:[]},{n:"New Caledonia",zh:"新喀里多尼亚（法）",c:[165.5,-21.3],r:[]},{n:"Taiwan",zh:"中国台湾",c:[121,23.7],r:[]},{n:"Slovenia",zh:"斯洛文尼亚",c:[14.9,46.1],r:[]},{n:"Macedonia",zh:"",c:[21.7,41.6],r:[]}];function _c(i,t,e,n){i.beginPath();for(let s=0;s<t.length;s++){const r=(t[s][0]+180)/360*e,a=(90-t[s][1])/180*n;s===0?i.moveTo(r,a):i.lineTo(r,a)}i.closePath()}function J1(i=2048){const t=i/2,e=document.createElement("canvas");return e.width=i,e.height=t,{canvas:e,ctx:e.getContext("2d"),w:i,h:t}}function Q1(i={}){var r,a,o;const{canvas:t,ctx:e,w:n,h:s}=J1(2048);if(e.fillStyle=(r=i.sea)!=null?r:ce.sea,e.fillRect(0,0,n,s),i.shade){e.save(),e.beginPath();for(const f of Ds)_c(e,f,n,s);e.clip();const c=2;for(let f=-180;f<180;f+=c)for(let g=-90;g<90;g+=c){const y=i.shade(f+c/2,g+c/2);y&&(e.fillStyle=y,e.fillRect((f+180)/360*n,(90-g)/180*s,c/360*n+1,c/180*s+1))}e.restore()}if(i.glow){const c=(i.glow.lon+180)/360*n,f=(90-i.glow.lat)/180*s,g=i.glow.r/360*n,y=e.createRadialGradient(c,f,0,c,f,g);y.addColorStop(0,i.glow.color),y.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=y,e.beginPath(),e.arc(c,f,g,0,Math.PI*2),e.fill()}e.fillStyle=(a=i.land)!=null?a:ce.land,e.strokeStyle=(o=i.stroke)!=null?o:"rgba(110,95,65,.55)",e.lineWidth=1.6;for(const c of Ds)_c(e,c,n,s),e.fill(),e.stroke();return t}function qn(i={}){const t=Q1(i),e=new ks(t);return e.colorSpace=Ue,e.anisotropy=4,e}function xn(i,t){var a;const e=F("output",{class:"slider-val",text:t.format?t.format(t.value):String(t.value)}),n=F("input",{class:"slider",type:"range",min:String(t.min),max:String(t.max),step:String((a=t.step)!=null?a:1),value:String(t.value),"aria-label":t.label}),s=F("div",{class:`ctl-slider${t.compact?" compact":""}`},F("div",{class:"slider-head"},F("span",{class:"slider-name",text:t.label}),e),n);i.appendChild(s);const r=()=>{const o=Number(n.value);e.textContent=t.format?t.format(o):String(o),t.onInput(o)};return n.addEventListener("input",r),{el:s,input:n,get value(){return Number(n.value)},set(o,c=!0){n.value=String(o),e.textContent=t.format?t.format(o):String(o),c&&t.onInput(o)}}}function Ae(i,t){const e=F("div",{class:"ctl-seg"});t.label&&e.appendChild(F("span",{class:"ctl-label",text:t.label}));const n=F("div",{class:"seg-row"});e.appendChild(n);const s=[];let r=t.value;const a=()=>s.forEach(o=>o.classList.toggle("on",o.dataset.v===r));for(const o of t.options){const c=F("button",{class:"seg-btn",type:"button","data-v":o.v,text:o.label});c.addEventListener("click",()=>{r=o.v,a(),t.onChange(r)}),s.push(c),n.appendChild(c)}return i.appendChild(e),a(),{el:e,set(o,c=!1){r=o,a(),c&&t.onChange(o)}}}function tm(i,t){var n;const e=F("button",{class:`btn ${(n=t.tone)!=null?n:"ghost"}`,type:"button"},t.icon?F("span",{class:"btn-ico",text:t.icon}):null,F("span",{text:t.label}));return e.addEventListener("click",t.onClick),i.appendChild(e),e}function Is(i,t){const e=F("div",{class:"chip-row"}),n=t.map(s=>{const r=F("button",{class:`chip${s.on?" on":""}`,type:"button",text:s.label});return r.addEventListener("click",s.onClick),e.appendChild(r),r});return i.appendChild(e),{el:e,set:(s,r)=>{var a;return(a=n[s])==null?void 0:a.classList.toggle("on",r)}}}function ie(i,t){const e=F("div",{class:"readout-row"}),n=new Map;for(const s of t){const r=F("span",{class:"readout-val",text:s.value});e.appendChild(F("div",{class:"readout","data-key":s.key},F("span",{class:"readout-label",text:s.label}),r)),n.set(s.key,r)}return i.appendChild(e),{row:e,set(s,r){const a=n.get(s);a&&(a.textContent=r)},setTone(s,r){const a=n.get(s);a&&(a.className=`readout-val ${r}`)}}}function Ht(i,t,e=""){const n=F("p",{class:`ctl-note ${e}`,text:t});return i.appendChild(n),n}function Ne(i,t){const e=F("div",{class:"stage-caption",text:t});return e.set=n=>{e.textContent=n},i.appendChild(e),e}function hn(...i){return()=>{for(const t of i)typeof t=="function"&&t()}}function Ke(i,t,e=1600){const n=F("div",{class:"stage-caption",style:{top:"auto",bottom:"50%",left:"50%",transform:"translate(-50%, 50%)",maxWidth:"80%",textAlign:"center",fontSize:"12px"},text:t});i.appendChild(n),window.setTimeout(()=>n.remove(),e)}function zs(i,t,e){const n=i.canvas.getBoundingClientRect(),s=(t.clientX-n.left)/n.width*2-1,r=-((t.clientY-n.top)/n.height)*2+1,a=new el;a.setFromCamera(new Xt(s,r),i.camera);const o=a.intersectObjects(e,!0);for(const c of o){let f=c.object;for(;f;){if(f.userData&&f.userData.pick)return f.userData.pick;f=f.parent}}return null}function em(i,t,e=.6){const n=i.clone().add(t).multiplyScalar(.5),s=i.distanceTo(t);return n.normalize().multiplyScalar(i.length()+s*e),new hh(i.clone(),n,t.clone())}function nm(i,t,e=.8,n=1){const s=i.getPoints(50),r=new se().setFromPoints(s);return new yn(r,new qe({color:t,transparent:!0,opacity:e,linewidth:n}))}function at(i,t,e=500,n=!1){i.font=`${e} ${t}px ${n?'"Songti SC","STSong","SimSun",serif':'"PingFang SC","Microsoft YaHei",sans-serif'}`}const im=[{v:"what",label:"学什么"},{v:"why",label:"为什么学"},{v:"how",label:"怎么学"}],sm={what:"拖动地球：地理既看自然，也看区域、家乡和经济文化。点一点标记，看看它们分别属于哪一类。",why:"看这些联系：一件商品、一次旅行、一场天气，都把不同地方连在一起——这就是全球眼光。",how:"观察、读图、联系生活：把这三件「工具」拖进你的学习里。"},rm={id:"first-class",chapterId:"start",kicker:"地理第一课",title:"与同学们谈地理",page:1,headings:["地理课学习些什么","学习地理有什么用","怎样学好地理"],intro:"地理是一门「看世界」的课。它把地球的自然环境、不同区域、祖国与家乡，以及人们的经济文化活动，放进同一张图里来看。",points:[{h:"学什么",t:"既看地球的自然环境（地形、气候、河湖），也看世界不同区域、祖国和家乡，还看经济、文化现象，并关注人类活动与地理环境的关系。"},{h:"有什么用",t:"认识并尊重自然规律；热爱家乡和祖国；具备全球眼光；学会用综合和区域的方法看问题；练就读图、用数据、观察身边环境的技能。"},{h:"怎么学",t:"善于观察、提出问题；会读图、用图；把知识联系生活实际；不断拓宽视野。"}],figure:{slot:"lesson/first-class",page:1,caption:"地理第一课课文插图（与同学们谈地理）"},extend:["今天的地理不只用纸图：卫星影像、定位导航、气象雷达都在提供新资料。把课本教的方法用在这些新资料上，就是很好的拓展练习。"],hint:"先请学生说说「上学路上看到的一件事」，再回到三个板块，比直接讲定义更容易进入。",build(i,t){const n=window.matchMedia("(max-width: 900px)").matches?1.45:1,s=Ln(i,{fov:36,dist:6.6*n,minDist:4.4,maxDist:14,autoRotate:.12});s.rig.pitch=.24;const r=$n(2.05);r.material=new Te({map:qn(),roughness:.93});const a=new Yt;a.rotation.z=.15,a.add(r),s.root.add(a);const o=Ne(i,""),c=[{p:[39.9,116.4],label:"北京",kind:"祖国 · 城市",color:12742991,fact:"祖国的首都，也是我们身边的地理课堂。"},{p:[29.7,91.1],label:"青藏高原",kind:"自然环境",color:7177817,fact:"高海拔、低气温，是理解地形影响气候的好例子。"},{p:[-3.1,-60],label:"亚马孙雨林",kind:"自然环境",color:5209429,fact:"湿热的气候孕育了世界最大的热带雨林。"},{p:[51.9,4.5],label:"鹿特丹港",kind:"经济 · 交通",color:3829642,fact:"港口把欧洲与世界各地连成一张贸易网。"},{p:[40.7,-74],label:"纽约",kind:"区域 · 城市",color:9075624,fact:"不同区域的人口、产业与景观差异很大。"},{p:[-33.9,18.4],label:"开普敦",kind:"区域 · 家乡",color:14263361,fact:"每个地方都有自己的自然环境与生活方式。"}],f=new Yt,g=[];for(const U of c){const N=Ve(U.p[0],U.p[1],2.09),D=new mt(new ye(.045,12,10),kt(U.color,{flat:!1}));D.position.copy(N),D.userData.pick=U.label;const O=new mt(new cs(.07,.095,20),new We({color:U.color,transparent:!0,opacity:.5,side:ke}));O.position.copy(N.clone().multiplyScalar(1.002)),O.lookAt(new H(0,0,0));const G=be(U.label,{size:.4,bg:"rgba(255,252,243,.9)",color:"#3c352c"});G.position.copy(N.clone().multiplyScalar(1.02)),f.add(D,O,G),g.push(D)}s.root.add(f);const y=new Yt,x=Ve(39.9,116.4,2.06),M=[[51.9,4.5],[40.7,-74],[-33.9,18.4],[-3.1,-60]];for(const U of M){const N=em(x,Ve(U[0],U[1],2.06),.32);y.add(nm(N,12742991,.7))}y.visible=!1,s.root.add(y);const T=new Yt,b=new Yt,h=new mt(new Vr(.16,.035,8,18),kt(14263361)),l=new mt(new nn(.035,.03,.26,8),kt(12159535));l.position.set(0,-.26,0),l.rotation.z=.4,b.add(h,l),b.position.set(-1.25,1.45,.5);const _=new Yt,E=new mt(new le(.52,.02,.38),kt(16051416)),u=new mt(new le(.3,.005,.02),kt(9085555));u.position.set(0,.015,.06);const w=new mt(new le(.2,.005,.02),kt(12742991));w.position.set(-.05,.015,-.06),_.add(E,u,w),_.position.set(0,1.62,.35),_.rotation.y=.4;const S=new Yt,d=new mt(new le(.34,.06,.44),kt(3108714)),v=new mt(new le(.3,.05,.4),kt(16249056));v.position.y=.055,S.add(d,v),S.position.set(1.15,1.5,.55),S.rotation.y=-.35,T.add(b,_,S),T.visible=!1,s.root.add(T);const m={},p=["观察","读图","联系生活"];T.children.forEach((U,N)=>{const D=be(p[N],{size:.4,bg:"rgba(255,252,243,.86)",color:"#5b5040"});D.position.copy(U.position).add(new H(0,.34,0)),s.root.add(D),m[p[N]]=D});let A="what";function C(U){A=U,f.visible=U!=="how",y.visible=U==="why",T.visible=U==="how",Object.values(m).forEach(N=>N.visible=U==="how"),U==="what"?(a.rotation.z=.15,s.rig.autoRotate=.12,s.rig.dist=6.6*n):U==="why"?(a.rotation.z=.05,s.rig.autoRotate=.05,s.rig.dist=7.2*n):(T.rotation.y=0,s.rig.autoRotate=0,s.rig.dist=6.2*n),o.set(sm[U])}Ae(t,{options:im,value:"what",onChange:C});const R=Ht(t,"点按地球上的圆点，读一条与这个地点有关的小知识。");C("what");const P=U=>{const N=zs(s,U,g);if(!N)return;const D=c.find(O=>O.label===N);D&&(Ke(i,`${D.label} · ${D.kind}｜${D.fact}`,2600),R.textContent=`${D.label}：${D.kind}`)};return s.canvas.addEventListener("pointerup",P),s.onFrame((U,N)=>{A==="how"&&T.children.forEach((D,O)=>{D.position.y=[1.45,1.62,1.5][O]+Math.sin(N*1.1+O*1.7)*.05,D.rotation.y+=.004})}),hn(()=>s.canvas.removeEventListener("pointerup",P),()=>s.dispose())}},Ua=[{name:"水星",r:.12,orbit:.95,color:11774362,fact:"离太阳最近，没有大气保温，昼夜温差很大。",ang:.4,speed:.55},{name:"金星",r:.19,orbit:1.28,color:14729354,fact:"浓密的二氧化碳大气造成强烈温室效应，表面很热。",ang:2.1,speed:.42},{name:"地球",r:.21,orbit:1.65,color:8366507,fact:"与太阳距离适中，有适宜的温度、大气和液态水，是目前已知唯一有生命的行星。",ang:4.2,speed:.34},{name:"火星",r:.15,orbit:2,color:12616804,fact:"大气稀薄，表面寒冷干燥，是人类探测的重点。",ang:5.4,speed:.29},{name:"木星",r:.44,orbit:2.7,color:13349004,fact:"太阳系中体积最大的行星，有著名的巨大风暴。",ang:1.2,speed:.2},{name:"土星",r:.36,orbit:3.35,color:14271898,fact:"有明亮的光环，主要由冰和岩石碎块组成。",ang:3.6,speed:.16,ring:!0},{name:"天王星",r:.27,orbit:3.95,color:11127240,fact:"自转轴几乎「躺着」，是一颗远日行星。",ang:5.9,speed:.12},{name:"海王星",r:.25,orbit:4.5,color:8230325,fact:"离太阳最远，表面寒冷，风速很大。",ang:.9,speed:.1}],vc=[{y:"1957",t:"第一颗人造地球卫星",d:"人类第一次把物体送上环绕地球的轨道，太空探索由此开始。",cn:!1},{y:"1961",t:"首次载人航天",d:"加加林乘飞船绕地球飞行，人类第一次进入太空。",cn:!1},{y:"1969",t:"阿波罗 11 号登月",d:"航天员第一次踏上月球，带回了月面岩石和土壤。",cn:!1},{y:"1970",t:"东方红一号",d:"中国第一颗人造地球卫星发射成功，中国进入太空时代。",cn:!0},{y:"2003",t:"神舟五号",d:"杨利伟乘神舟五号进入太空，中国成为第三个独立掌握载人航天技术的国家。",cn:!0},{y:"2007",t:"嫦娥一号",d:"中国首次月球探测，获取了全月面影像。",cn:!0},{y:"2019",t:"嫦娥四号",d:"人类探测器首次在月球背面软着陆，开展巡视探测。",cn:!0},{y:"2021",t:"天和核心舱",d:"中国空间站天和核心舱发射成功，中国人在太空有了自己的「家」。",cn:!0},{y:"2022",t:"中国空间站建成",d:"问天、梦天实验舱先后对接，中国空间站全面建成。",cn:!0},{y:"2024",t:"嫦娥六号",d:"实现月球背面采样返回，带回月背样品。",cn:!0,ext:!0}],am=[{name:"金星",dist:"0.72",temp:"约 464 ℃",air:"浓密，以二氧化碳为主",water:"无液态水"},{name:"地球",dist:"1.00",temp:"平均约 15 ℃",air:"厚度适中，以氮、氧为主",water:"有大量液态水"},{name:"火星",dist:"1.52",temp:"平均约 −65 ℃",air:"稀薄，以二氧化碳为主",water:"无液态水"}],om={id:"ch1-1",chapterId:"ch1",kicker:"第一章 · 第一节",title:"地球的宇宙环境",page:6,headings:["地球在宇宙中","人类的太空探索"],intro:"把地球放回宇宙里看：它只是太阳系中的一颗行星，而太阳系又只是银河系里的一小部分。",points:[{h:"地球在宇宙中",t:"太阳是一颗恒星，地球是太阳系中的一颗行星。太阳系是银河系的一部分，银河系又只是宇宙的一小部分。"},{h:"八颗行星",t:"太阳系有八颗行星，由近及远依次是水星、金星、地球、火星、木星、土星、天王星、海王星。"},{h:"生命的家园",t:"地球与太阳的距离适中，又有适宜的温度、大气和液态水，才成为有生命的家园。"},{h:"太空探索",t:"人类从发射卫星、载人航天到探测月球与行星，不断加深对地球和宇宙的认识，也更能体会保护家园的意义。"}],figure:{slot:"ch1-1/solar-system",page:7,caption:"太阳系示意（八颗行星与太阳的相对位置）"},extend:["截至 2024 年，人类已发现五千多颗太阳系外行星；詹姆斯·韦布空间望远镜等新设备正在观测更远的宇宙（来源：NASA 系外行星档案，更新数据，非课本原文）。","中国「天问一号」于 2021 年成功着陆火星，「祝融号」巡视探测，这是课本之后的新进展，属于拓展。"],hint:"先在黑板上画一个「太阳—地球—月球」的层级，再放大到太阳系，学生更容易建立尺度感。模型中的距离经过压缩，只表示顺序，不表示真实比例。",build(i,t){const e=Ln(i,{fov:40,dist:13.6,minDist:3.2,maxDist:24,autoRotate:.05});e.rig.pitch=.55;const n=Ne(i,"拖动旋转太阳系，滚轮或双指缩放；点一颗行星看它的名字和顺序。"),s=new Yt;e.root.add(s);const r=new mt(new ye(.62,24,18),new Te({color:15775829,emissive:14256939,emissiveIntensity:.9,roughness:.6}));s.add(r);const a=new ah(new Ko({map:lm(),color:15976825,transparent:!0,opacity:.55,blending:Wa,depthWrite:!1}));a.scale.set(3,3,1),s.add(a),s.add(be("太阳",{size:.52,bg:"rgba(255,247,225,.9)",color:"#8a6a22"}).translateY(.68));const o=[],c=[];for(const D of Ua){const O=[];for(let it=0;it<=360;it+=2)O.push(new H(Math.cos(it*Math.PI/180)*D.orbit,0,Math.sin(it*Math.PI/180)*D.orbit));const G=new No(new se().setFromPoints(O),new qe({color:10128763,transparent:!0,opacity:.28}));s.add(G);const V=new Yt,X=new mt(new ye(D.r,20,14),new Te({color:D.color,roughness:.85,flatShading:!1}));if(X.userData.pick=D.name,X.castShadow=!0,V.add(X),D.ring){const it=new mt(new cs(D.r*1.3,D.r*1.75,32),new We({color:15128756,side:ke,transparent:!0,opacity:.75}));it.rotation.x=Math.PI/2.25,V.add(it)}const Q=be(D.name,{size:.42,bg:D.name==="地球"?"rgba(47,111,106,.92)":"rgba(255,252,243,.86)",color:D.name==="地球"?"#fffdf6":"#5b5040"});Q.position.y=D.r+.24,V.add(Q),s.add(V),o.push(X),c.push({p:D,mesh:X,holder:V,label:Q})}const f=new se,g=[];for(let D=0;D<700;D++){const O=Math.random()*Math.PI*2,G=14+Math.random()*18;g.push(Math.cos(O)*G,(Math.random()-.5)*9,Math.sin(O)*G)}f.setAttribute("position",new he(g,3));const y=new Oo(f,new Fr({color:12167305,size:.16,transparent:!0,opacity:.5,sizeAttenuation:!0}));s.add(y);const x=new Yt;x.visible=!1,e.root.add(x);const M=[{name:"金星",color:14729354,r:.62,x:-1.9,tex:null},{name:"地球",color:8366507,r:.68,x:0,tex:qn()},{name:"火星",color:12616804,r:.5,x:1.9,tex:null}],T=[];for(const D of M){const O=new mt(new ye(D.r,32,24),new Te({color:D.color,map:D.tex,roughness:.9}));O.position.set(D.x,.1,0),O.castShadow=!0,x.add(O),T.push(O);const G=be(D.name,{size:.6,bg:"rgba(255,252,243,.9)",color:"#3c352c"});G.position.set(D.x,D.r+.4,0),x.add(G)}const b=new Yt;b.visible=!1,e.root.add(b);const h=$n(1);h.material=new Te({map:qn(),roughness:.9}),h.position.x=-.9;const l=new mt(new ye(.42,24,16),new Te({color:14210508,roughness:1,flatShading:!0}));l.position.x=1.5,l.position.y=.2,b.add(h,l);const _=be("地球",{size:.6,bg:"rgba(255,252,243,.9)",color:"#2f6f6a"});_.position.set(-.9,1.35,0);const E=be("月球",{size:.6,bg:"rgba(255,252,243,.9)",color:"#6b6154"});E.position.set(1.5,.9,0),b.add(_,E);for(let D=0;D<7;D++){const O=new mt(new ye(.06+Math.random()*.06,8,6),kt(12433838)),G=Math.random()*Math.PI,V=Math.random()*Math.PI*2;O.position.set(1.5+.42*Math.sin(G)*Math.cos(V),.2+.42*Math.cos(G),.42*Math.sin(G)*Math.sin(V)),b.add(O)}const u=be("无大气 · 昼夜温差大 · 重力小",{size:.44,color:"#8a7c63"});u.position.set(1.5,-.55,0),b.add(u);const w=F("div",{class:"timeline"}),S=F("div",{class:"tl-head"},F("span",{text:"太空探索时间线"}),F("span",{class:"tl-tip",text:"点年份"}));w.appendChild(S);const d=F("div",{class:"tl-row"});w.appendChild(d);const v=F("div",{class:"tl-card"});w.appendChild(v),w.style.display="none",i.appendChild(w);let m=3;const p=D=>{m=D;const O=vc[D];d.querySelectorAll(".tl-year").forEach((G,V)=>G.classList.toggle("on",V===D)),v.innerHTML="",v.append(F("div",{class:"tl-card-y",text:`${O.y} · ${O.t}`}),F("div",{class:"tl-card-d",text:O.d})),O.ext?v.append(F("span",{class:"tl-ext",text:"拓展"})):O.cn&&v.append(F("span",{class:"tl-cn",text:"中国航天"})),n.set(`${O.y}年：${O.t}。${O.d}`)};vc.forEach((D,O)=>{const G=F("button",{class:`tl-year${D.cn?" cn":""}`,type:"button",text:D.y});G.addEventListener("click",()=>p(O)),d.appendChild(G)});const A=F("div");t.appendChild(A);const C=F("div",{class:"ctl-group"});t.appendChild(C);let R=null,P="solar";const U=D=>{if(P!=="solar")return;const O=zs(e,D,o);if(!O)return;const G=Ua.findIndex(X=>X.name===O),V=Ua[G];R&&(R.set("name",V.name),R.set("order",`第 ${G+1} 颗`),R.set("fact",V.fact),n.set(`${V.name}：距太阳第 ${G+1} 近。${V.fact}`),c.forEach(X=>X.label.material.opacity=X.p.name===O?1:.45))};e.canvas.addEventListener("pointerup",U);function N(D){if(P=D,s.visible=D==="solar",x.visible=D==="life",b.visible=D==="space",e.rig.autoRotate=D==="solar"?.05:.09,w.style.display=D==="space"?"flex":"none",C.innerHTML="",D==="solar")e.rig.dist=13.6,e.rig.pitch=.55,n.set("拖动旋转太阳系，滚轮或双指缩放；点一颗行星看它的名字和顺序。距离已压缩，只表示顺序。"),R=ie(C,[{key:"name",label:"行星",value:"—"},{key:"order",label:"由近及远",value:"第 3 颗"},{key:"fact",label:"要点",value:"点一颗行星"}]),c.forEach(O=>O.label.material.opacity=1);else if(D==="life"){e.rig.dist=6,e.rig.pitch=.12,n.set("同样的太阳，不同的距离与大气：地球恰好留住了液态水。开关下面的条件，比较三颗行星。");const O=[{v:"dist",label:"与太阳的距离"},{v:"temp",label:"表面温度"},{v:"air",label:"大气"},{v:"water",label:"液态水"}],G={dist:!0,temp:!0,air:!0,water:!0},V=F("div",{class:"cond-table"});C.appendChild(V);const X=()=>{V.innerHTML="";const it=F("div",{class:"cond-row head"});it.append(F("span",{text:"行星"}),F("span",{text:"距日（AU）"}),F("span",{text:"平均温度"}),F("span",{text:"大气"}),F("span",{text:"液态水"})),V.appendChild(it);for(const Z of am){const st=F("div",{class:`cond-row${Z.name==="地球"?" earth":""}`});st.append(F("span",{text:Z.name}),F("span",{text:G.dist?Z.dist:"—"}),F("span",{text:G.temp?Z.temp:"—"}),F("span",{text:G.air?Z.air:"—"}),F("span",{text:G.water?Z.water:"—"})),V.appendChild(st)}};X();const Q=F("div",{class:"chip-row"});C.appendChild(Q);for(const it of O){const Z=F("button",{class:"chip on",type:"button",text:it.label});Z.addEventListener("click",()=>{G[it.v]=!G[it.v],Z.classList.toggle("on",G[it.v]),X();const st=Object.values(G).filter(Boolean).length;n.set(st===4?"四个条件同时具备，地球才留住了液态水，也留住了生命。":`已显示 ${st} / 4 个条件：对比看看，哪一颗行星缺了关键的一项？`)}),Q.appendChild(Z)}Ht(C,"数据为课本图表口径的约值，用于比较，不作精确引用。")}else e.rig.dist=5.6,e.rig.pitch=.1,n.set("点下面的年份，看人类怎样一步步走向太空；红色年份是中国航天成就。"),p(m),Ht(C,"课文插图与时间线线索与课本一致；2024 年嫦娥六号为课本之后的新进展，标为拓展。"),Ht(C,"月面没有大气保温，昼夜温差很大；地球有大气和液态水，适合生命生存。","")}return Ae(A,{options:[{v:"solar",label:"太阳系"},{v:"life",label:"生命条件"},{v:"space",label:"太空探索"}],value:"solar",onChange:N}),N("solar"),e.onFrame((D,O)=>{if(P==="solar"){for(const G of c)G.p.ang+=G.p.speed*D*.5,G.holder.position.set(Math.cos(G.p.ang)*G.p.orbit,0,Math.sin(G.p.ang)*G.p.orbit),G.mesh.rotation.y+=D*.6;r.rotation.y+=D*.1,a.material.opacity=.5+Math.sin(O*1.2)*.06}else P==="life"?(T[1].rotation.y+=D*.3,T.forEach((G,V)=>G.position.y=.1+Math.sin(O*.8+V)*.04)):(h.rotation.y+=D*.18,l.rotation.y+=D*.08)}),hn(()=>e.canvas.removeEventListener("pointerup",U),()=>w.remove(),()=>e.dispose())}};function lm(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,244,214,1)"),e.addColorStop(.35,"rgba(250,214,140,.55)"),e.addColorStop(1,"rgba(250,214,140,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new ks(i);return n.colorSpace=Ue,n}const cm=[{name:"北京",lat:39.9,lon:116.4},{name:"新加坡",lat:1.3,lon:103.8},{name:"悉尼",lat:-33.9,lon:151.2},{name:"开罗",lat:30,lon:31.2},{name:"纽约",lat:40.7,lon:-74},{name:"里约",lat:-22.9,lon:-43.2}],Na=[{t:"天圆地方",d:"古人凭直觉认为「天圆如张盖，地方如棋局」，这是对地球形状最早的想象。"},{t:"月食",d:"月食时，地球投在月面上的影子总是圆弧形，说明地球是个球体。"},{t:"环球航行",d:"麦哲伦船队完成环球航行，用实践证明地球是球体。"},{t:"卫星影像",d:"航天器从太空拍摄的照片，让我们直接看到地球是一个球体。"}],hm={id:"ch1-2",chapterId:"ch1",kicker:"第一章 · 第二节",title:"地球与地球仪",page:11,headings:["地球的形状和大小","地球仪","经纬网"],intro:"人类用了很久才确认脚下的大地是个球。今天我们用一个地球仪，把它的形状、地轴、经纬线一次看清楚。",points:[{h:"形状",t:"地球是一个球体。从「天圆地方」到月食、环球航行、卫星影像，人类对地球形状的认识经过了一个漫长的过程。"},{h:"大小",t:"平均半径约 6371 千米，赤道周长约 4 万千米，表面积约 5.1 亿平方千米（约数）。"},{h:"地球仪",t:"地球仪是地球的模型。地轴是穿过地心、连接南北两极的假想轴，地球仪可以绕地轴转动。"},{h:"纬线",t:"纬线是与赤道平行的圆圈，赤道最长、为 0°；赤道以北为北半球，以南为南半球。"},{h:"经线",t:"经线是连接南北两极的半圆，长度都相等。国际上用 20°W 和 160°E 组成的经线圈划分东、西半球。"},{h:"经纬网",t:"用经度和纬度共同确定地面上某一点的位置，就是经纬网的作用。"}],figure:{slot:"ch1-2/globe",page:14,caption:"地球仪上的地轴、两极与经纬线"},extend:["地球并不是一个正球体，而是一个两极稍扁、赤道略鼓的不规则球体；赤道半径约 6378 千米，极半径约 6357 千米。","更精确的测量显示赤道周长约 40075 千米，课本取「约 4 万千米」的约数，便于记忆。"],hint:"先让学生用手指沿地球仪找出赤道和一条经线，再打开经纬网，比先讲定义更直观。",build(i,t){const e=Ln(i,{fov:36,dist:7.6,minDist:4.2,maxDist:13,autoRotate:.08});e.rig.pitch=.22;const n=Ne(i,"先看人类怎样一步步认识地球的形状，再转到地球仪上找经纬线。"),s=new Yt;e.root.add(s);const r=[],a=new Yt,o=new mt(new nn(1.5,1.5,.08,40),kt(14207398));o.position.y=-.9;const c=new mt(new ye(1.5,24,12,0,Math.PI*2,0,Math.PI/2),new Te({color:12375250,transparent:!0,opacity:.32,side:ke,roughness:.6}));c.position.y=-.86;const f=new mt(new vn(.16,.5,6),kt(11036495));f.position.y=-.6,a.add(o,c,f),a.add(vr("天圆地方",0,1.05,0)),r.push(a);const g=new Yt,y=new mt(new ye(.5,24,16),kt(8366507,{flat:!1}));y.position.x=-.55;const x=new mt(new ye(.34,20,14),kt(14933972));x.position.x=1.15;const M=new mt(new jo(.3,24,0,Math.PI*2),new We({color:7169109,transparent:!0,opacity:.55}));M.position.set(.83,0,.03),M.scale.set(1,.86,1),g.add(y,x,M),g.add(vr("地球的影子",1.3,.75,0),vr("月球",1.15,-.6,.3)),r.push(g);const T=new Yt,b=$n(1.05);b.material=new Te({map:qn(),roughness:.9}),T.add(b);const h=[];for(let ot=0;ot<=64;ot++){const ht=-180+ot/64*360;h.push(Ve(Math.sin(ot/64*Math.PI*3)*22,ht,1.08))}const l=new yn(new se().setFromPoints(h),new qe({color:12742991})),_=new mt(new vn(.05,.14,5),kt(12742991));T.add(l,_),r.push(T);const E=new Yt,u=$n(1.05),w=qn();u.material=new Te({map:w,roughness:.95});const S=new mt(new ye(1.07,32,20),new Te({color:16777215,transparent:!0,opacity:.16,roughness:1})),d=new Yt,v=new mt(new le(.16,.16,.3),kt(14263361)),m=new mt(new le(.34,.01,.14),kt(6258586));m.position.x=.26;const p=m.clone();p.position.x=-.26,d.add(v,m,p),d.position.set(.9,.8,1.2),d.rotation.z=.4,E.add(u,S,d),E.add(vr("从太空看地球",0,1.55,0)),r.push(E);for(const ot of r)ot.visible=!1,s.add(ot);r[0].visible=!0;const A=new Yt;A.rotation.z=23.5*Math.PI/180,e.root.add(A);const C=$n(1.6);C.material=new Te({map:qn(),roughness:.92}),A.add(C);const R=new mt(new nn(.012,.012,3.9,8),new We({color:9075811}));A.add(R);const P=new Yt;for(const[ot,ht]of[[90,"北极"],[-90,"南极"]]){const Ft=new mt(new ye(.05,12,8),kt(12742991));Ft.position.copy(Ve(ot,0,1.62));const vt=be(ht,{size:.5,bg:"rgba(255,252,243,.9)",color:"#8a5a3f"});vt.position.copy(Ve(ot,0,1.82)),P.add(Ft,vt)}A.add(P);const U=Ia(0,1.6,14263361,1,2),N=Y1(1.6,7311242,.45),D=new Yt;for(const ot of[23.5,-23.5]){D.add(Ia(ot,1.6,12742991,.85,1.5));const ht=be(ot>0?"北回归线 23.5°N":"南回归线 23.5°S",{size:.36,color:"#8a5a3f"});ht.position.copy(Ve(ot,20,1.95)),D.add(ht)}const O=new Yt;for(const ot of[66.5,-66.5]){O.add(Ia(ot,1.6,6258586,.85,1.5));const ht=be(ot>0?"北极圈 66.5°N":"南极圈 66.5°S",{size:.36,color:"#4b6a84"});ht.position.copy(Ve(ot,-60,1.95)),O.add(ht)}A.add(U,N,D,O),N.visible=!1,D.visible=!1,O.visible=!1;const G=new Yt,V=new mt(new vn(.06,.22,8),kt(12742991)),X=new mt(new ye(.055,12,10),kt(12742991,{flat:!1})),Q=new mt(new cs(.09,.12,20),new We({color:12742991,side:ke,transparent:!0,opacity:.6}));G.add(V,X,Q),A.add(G),G.visible=!1;const it=be("",{size:.45,bg:"rgba(255,252,243,.92)",color:"#8a5a3f"});A.add(it),it.visible=!1;function Z(ot,ht,Ft){const vt=Ve(ot,ht,1.6).normalize();V.position.copy(vt.clone().multiplyScalar(1.72)),V.quaternion.setFromUnitVectors(new H(0,1,0),vt),X.position.copy(vt.clone().multiplyScalar(1.84)),Q.position.copy(vt.clone().multiplyScalar(1.605)),Q.lookAt(new H(0,0,0)),it.position.copy(vt.clone().multiplyScalar(2.02)),it.visible=!0,G.visible=!0,Ft?xc(it,Ft):xc(it,`${Math.abs(ot).toFixed(1)}°${ot>=0?"N":"S"} ${Math.abs(ht).toFixed(1)}°${ht>=0?"E":"W"}`)}const st=F("div");t.appendChild(st);const k=F("div",{class:"ctl-group"});t.appendChild(k);let $="shape",tt=0;function ct(ot){tt=ot,r.forEach((ht,Ft)=>ht.visible=Ft===ot),n.set(`${Na[ot].t}：${Na[ot].d}`),k.querySelectorAll(".chip").forEach((ht,Ft)=>ht.classList.toggle("on",Ft===ot))}function gt(){k.innerHTML="";const ot=F("div",{class:"chip-row"});Na.forEach((ht,Ft)=>{const vt=F("button",{class:`chip${Ft===tt?" on":""}`,type:"button",text:`${Ft+1}. ${ht.t}`});vt.addEventListener("click",()=>ct(Ft)),ot.appendChild(vt)}),k.appendChild(ot),ie(k,[{key:"r",label:"平均半径",value:"6371 km"},{key:"c",label:"赤道周长",value:"约 4 万 km"},{key:"s",label:"表面积",value:"5.1 亿 km²"}]),Ht(k,"三个数字都是约数，用来建立尺度印象：坐飞机绕地球一圈约 4 万千米。")}function Et(){k.innerHTML="";const ot=[{k:"axis",label:"地轴",on:!0},{k:"poles",label:"两极",on:!0},{k:"eq",label:"赤道",on:!0},{k:"grid",label:"经纬网",on:!0},{k:"tropics",label:"回归线",on:!1},{k:"polars",label:"极圈",on:!1}],ht=F("div",{class:"chip-row"});k.appendChild(ht);for(const Ft of ot){const vt=F("button",{class:`chip${Ft.on?" on":""}`,type:"button",text:Ft.label});vt.addEventListener("click",()=>{const zt=!vt.classList.contains("on");vt.classList.toggle("on",zt),Ft.k==="axis"&&(R.visible=zt),Ft.k==="poles"&&(P.visible=zt),Ft.k==="eq"&&(U.visible=zt),Ft.k==="grid"&&(N.visible=zt),Ft.k==="tropics"&&(D.visible=zt),Ft.k==="polars"&&(O.visible=zt)}),ht.appendChild(vt)}ie(k,[{key:"axis",label:"地轴倾角",value:"约 23.5°"},{key:"eq",label:"赤道纬度",value:"0°"},{key:"len",label:"经线长度",value:"都相等"}]),Ht(k,"地球仪是地球的模型：地轴是假想轴，地球仪绕它转动。")}let Tt=null;function B(){k.innerHTML="";const ot=F("div",{class:"coord-form"}),ht=F("input",{class:"num-input",type:"number",step:"0.1",min:"-90",max:"90",value:"39.9","aria-label":"纬度"}),Ft=F("input",{class:"num-input",type:"number",step:"0.1",min:"-180",max:"180",value:"116.4","aria-label":"经度"});ot.append(F("label",{},F("span",{text:"纬度 N/S"}),ht),F("label",{},F("span",{text:"经度 E/W"}),Ft)),k.appendChild(ot);const vt=()=>{const oe=Math.max(-90,Math.min(90,Number(ht.value)||0)),de=Math.max(-180,Math.min(180,Number(Ft.value)||0));Z(oe,de);const z=oe>0?"北半球":oe<0?"南半球":"赤道上",L=de>-20&&de<160?"东半球":"西半球";Tt==null||Tt.set("ns",z),Tt==null||Tt.set("ew",L),Tt==null||Tt.set("ll",`${Math.abs(oe).toFixed(1)}°${oe>=0?"N":"S"} · ${Math.abs(de).toFixed(1)}°${de>=0?"E":"W"}`),n.set(`这一点位于${z}、${L}。用经度和纬度一起，就能准确定位。`)};tm(k,{label:"在地球仪上定位",onClick:vt,tone:"solid"}),Tt=ie(k,[{key:"ll",label:"坐标",value:"39.9°N · 116.4°E"},{key:"ns",label:"南北半球",value:"北半球"},{key:"ew",label:"东西半球",value:"东半球"}]);const zt=F("div",{class:"chip-row"});k.appendChild(zt);for(const oe of cm){const de=F("button",{class:"chip",type:"button",text:oe.name});de.addEventListener("click",()=>{ht.value=String(oe.lat),Ft.value=String(oe.lon),Z(oe.lat,oe.lon,oe.name),vt()}),zt.appendChild(de)}Ht(k,"东西半球看 20°W—160°E 这一圈：在这个范围内是东半球。")}function $t(ot){$=ot,s.visible=ot==="shape",A.visible=ot!=="shape",G.visible=ot==="coord"&&G.visible,it.visible=ot==="coord"&&it.visible,e.rig.autoRotate=ot==="globe"?.16:0,ot==="shape"?(e.rig.dist=7.6,e.rig.pitch=.3,gt(),ct(tt)):ot==="globe"?(e.rig.dist=6.2,e.rig.pitch=.16,n.set("拖动转动地球仪：地轴、两极、赤道和经纬网都可以单独开关。"),Et()):(e.rig.dist=6.4,e.rig.pitch=.12,n.set("输入或点选一组经纬度，看看它落在哪个半球。"),B(),Z(39.9,116.4,"北京"))}Ae(st,{options:[{v:"shape",label:"形状与大小"},{v:"globe",label:"地球仪"},{v:"coord",label:"经纬网定位"}],value:"shape",onChange:$t}),$t("shape");const Rt=new Qd(h);return e.onFrame((ot,ht)=>{if($==="globe")C.rotation.y+=ot*.16;else if($==="shape"&&tt===2){const Ft=Rt.getPointAt(ht*.05%1);_.position.copy(Ft)}else $==="shape"&&tt===3&&(d.position.x=Math.cos(ht*.5)*1.4,d.position.z=Math.sin(ht*.5)*1.4,d.position.y=.9)}),hn(()=>e.dispose())}};function vr(i,t,e,n){const s=be(i,{size:.5,bg:"rgba(255,252,243,.88)",color:"#5b5040"});return s.position.set(t,e,n),s}function xc(i,t){const e=document.createElement("canvas"),n=2,s=40,r=e.getContext("2d");r.font=`600 ${s}px "PingFang SC","Microsoft YaHei",sans-serif`;const a=r.measureText(t).width;e.width=Math.ceil((a+36)*n),e.height=Math.ceil((s+24)*n);const o=e.getContext("2d");o.scale(n,n),o.font=`600 ${s}px "PingFang SC","Microsoft YaHei",sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillStyle="rgba(255,252,243,.92)";const c=e.width/n,f=e.height/n;o.beginPath(),o.roundRect?o.roundRect(0,0,c,f,12):o.rect(0,0,c,f),o.fill(),o.fillStyle="#8a5a3f",o.fillText(t,c/2,f/2+1);const g=new ks(e);g.colorSpace=Ue;const y=i.material.map;i.material.map=g,i.material.needsUpdate=!0,y==null||y.dispose();const x=.0065;i.userData.labelBase=[c*x,f*x],xh(i)}const yc=[{name:"北京",lat:39.9,lon:116.4},{name:"伦敦",lat:51.5,lon:-.1},{name:"纽约",lat:40.7,lon:-74},{name:"悉尼",lat:-33.9,lon:151.2}],ys=[{v:"chunfen",label:"春分",a:270,dec:0,date:"3 月 21 日前后"},{v:"xiazhi",label:"夏至",a:0,dec:23.5,date:"6 月 22 日前后"},{v:"qiufen",label:"秋分",a:90,dec:0,date:"9 月 23 日前后"},{v:"dongzhi",label:"冬至",a:180,dec:-23.5,date:"12 月 22 日前后"}];function dm(i,t){const e=i*Math.PI/180,n=t*Math.PI/180,s=-Math.tan(e)*Math.tan(n);return s<=-1?24:s>=1?0:2*Math.acos(s)*180/Math.PI/15}function Fa(i){const t=Math.floor((i%24+24)%24),e=Math.round((i%1+1)%1*60);return`${String(t).padStart(2,"0")}:${String(e===60?0:e).padStart(2,"0")}`}const fm={id:"ch1-3",chapterId:"ch1",kicker:"第一章 · 第三节",title:"地球的运动",page:21,headings:["地球的自转","地球的公转","四季与五带"],intro:"地球一边绕地轴自转，一边绕太阳公转。它自己转出了昼夜，又把地轴的倾斜带成了四季。",points:[{h:"自转",t:"绕地轴、自西向东，周期约一天，产生昼夜交替。任何时刻太阳只照亮地球的一半，形成昼半球和夜半球；不同经度的地方时不同。"},{h:"公转",t:"绕太阳、自西向东，周期约一年。地轴倾斜且空间指向基本不变，于是有了四季和昼夜长短的变化。"},{h:"二分二至",t:"夏至日北半球太阳高度大、白昼长，冬至日相反；南半球季节与北半球相反。"},{h:"五带",t:"热带、南北温带、南北寒带，以回归线和极圈为界。我国大部分地区位于北温带。"}],figure:{slot:"ch1-3/day-night",page:22,caption:"昼夜交替与晨昏线示意"},extend:["地球自转一周实际约为 23 小时 56 分 4 秒（恒星日），我们日常使用的一天是 24 小时（太阳日）。","由于地轴倾斜，南北极圈内会出现极昼和极夜；我国南极科考站所在的南极圈以南地区，夏季可看到极昼。"],hint:"讲昼夜时，把灯放在教室一侧、让学生转动地球仪，比只看图更容易理解「太阳只照亮一半」。",build(i,t){const e=Ln(i,{fov:38,dist:8.8,minDist:4,maxDist:16});e.rig.pitch=.16;const n=Ne(i,"拖动地球：太阳只能照亮一半，另一半是黑夜。"),s=new Or(16773328,2.4);s.position.set(8,1.5,0),e.scene.add(s);const r=new mt(new ye(.5,20,14),new We({color:15974762}));r.position.set(4.1,0,0),e.root.add(r);const a=be("太阳光",{size:.5,color:"#8a6a22",bg:"rgba(255,247,225,.85)"});a.position.set(3.95,.8,0),e.root.add(a);const o=new Yt;e.root.add(o);const c=new Yt;c.rotation.z=23.5*Math.PI/180,o.add(c);const f=new Yt;c.add(f);const g=$n(1.7);g.material=new Te({map:qn(),roughness:.95}),f.add(g);const y=[];for(const Z of yc){const st=Ve(Z.lat,Z.lon,1.73),k=new mt(new ye(.045,10,8),kt(14263361,{flat:!1}));k.position.copy(st);const $=be(Z.name,{size:.42,bg:"rgba(255,252,243,.9)",color:"#5b5040"});$.position.copy(st.clone().multiplyScalar(1.16)),f.add(k,$),y.push({c:Z,mesh:k,label:$})}const x=[];for(let Z=0;Z<=360;Z+=3)x.push(new H(0,Math.cos(Z*Math.PI/180)*1.72,Math.sin(Z*Math.PI/180)*1.72));const M=new No(new se().setFromPoints(x),new qe({color:12742991,transparent:!0,opacity:.85}));o.add(M);const T=be("晨昏线",{size:.44,color:"#a4602f",bg:"rgba(255,250,240,.8)"});T.position.set(0,2.05,0),o.add(T);const b=new Yt;b.visible=!1,e.root.add(b);const h=4,l=[];for(let Z=0;Z<=360;Z+=2)l.push(new H(Math.cos(Z*Math.PI/180)*h,0,Math.sin(Z*Math.PI/180)*h));b.add(new No(new se().setFromPoints(l),new qe({color:10128763,transparent:!0,opacity:.4})));const _=new mt(new ye(.55,20,14),new We({color:15974762}));b.add(_);const E=be("太阳",{size:.5,color:"#8a6a22",bg:"rgba(255,247,225,.85)"});E.position.set(0,.85,0),b.add(E);const u=new Yt;b.add(u);const w=new Yt;w.rotation.z=23.5*Math.PI/180,u.add(w);const S=$n(.55);S.material=new Te({map:qn(),roughness:.92}),w.add(S);const d=new Yt,v=[{lat:90,h:23.5,color:13624294,name:"北寒带"},{lat:66.5,h:43,color:11126688,name:"北温带"},{lat:23.5,h:47,color:14730380,name:"热带"},{lat:-23.5,h:43,color:11126688,name:"南温带"},{lat:-66.5,h:23.5,color:13624294,name:"南寒带"}];for(const Z of v){const k=(90-Z.lat)*Math.PI/180,$=Z.h*Math.PI/180,tt=new mt(new ye(.558,32,16,0,Math.PI*2,Math.max(0,k),$),new We({color:Z.color,transparent:!0,opacity:.55,side:ke}));d.add(tt)}d.visible=!1,w.add(d);const m=new mt(new cs(.03,.06,16),new We({color:12742991,side:ke}));w.add(m);const p=[];for(let Z=20;Z<=70;Z+=2)p.push(new H(Math.cos(Z*Math.PI/180)*(h+.45),.02,Math.sin(Z*Math.PI/180)*(h+.45)));b.add(new yn(new se().setFromPoints(p),new qe({color:9075811})));const A=be("公转方向：自西向东",{size:.42,color:"#6b6154"});A.position.set(h*.68,.35,h*.68),b.add(A);const C=[];for(const Z of ys){const st=Z.a*Math.PI/180,k=be(Z.label,{size:.46,bg:"rgba(255,252,243,.88)",color:"#5b5040"});k.position.set(Math.cos(st)*(h+.75),.25,Math.sin(st)*(h+.75)),b.add(k),C.push(k)}const R=F("div");t.appendChild(R);const P=F("div",{class:"ctl-group"});t.appendChild(P);let U="day",N=12;ie(P,[]);function D(){P.innerHTML="",xn(P,{label:"北京时间",min:0,max:24,step:.25,value:N,format:st=>Fa(st),onInput:st=>{N=st,G()}}),O=ie(P,yc.map(st=>({key:st.name,label:`${st.name} · 当地时间`,value:"—"}))),Ht(P,"太阳只能照亮地球的一半；不同经度的地方，地方时不同。"),G()}let O=null;function G(){const Z=N-8,st=180-Z*15;f.rotation.y=-st*Math.PI/180;for(const k of y){const $=(Z+k.c.lon/15+24)%24,tt=$>=6&&$<18;k.mesh.material.color.set(tt?14263361:4941184),k.mesh.scale.setScalar(tt?1:1.15),O==null||O.set(k.c.name,`${Fa($)} · ${tt?"昼":"夜"}`),O==null||O.setTone(k.c.name,tt?"day":"night")}n.set(`北京时间 ${Fa(N)}：太阳直射点大约在 ${Math.abs(st).toFixed(0)}°${st>=0?"E":"W"}，晨昏线把地球分成昼、夜两半。`)}let V=null;function X(){P.innerHTML="";const Z=F("div");P.appendChild(Z),Ae(Z,{options:ys.map($=>({v:$.v,label:$.label})),value:"xiazhi",onChange:$=>Q($)}),V=ie(P,[{key:"dec",label:"太阳直射点",value:"23.5°N"},{key:"bj",label:"北京昼长",value:"14 小时 50 分"},{key:"polar",label:"极昼极夜",value:"北极圈内极昼"}]);const st=F("div",{class:"chip-row"}),k=F("button",{class:"chip",type:"button",text:"显示五带"});k.addEventListener("click",()=>{d.visible=!d.visible,k.classList.toggle("on",d.visible),n.set(d.visible?"五带以回归线和极圈为界；我国大部分地区位于北温带。":"切换节气，观察太阳直射点和昼夜长短的变化。")}),st.appendChild(k),P.appendChild(st),Ht(P,"地轴倾斜且指向基本不变，是四季和昼夜长短变化的根本原因。轨道与天体大小均为示意。"),Q("xiazhi")}function Q(Z){var Et;const st=(Et=ys.find(Tt=>Tt.v===Z))!=null?Et:ys[1],k=st.a*Math.PI/180;u.position.set(Math.cos(k)*h,0,Math.sin(k)*h);const $=Ve(st.dec,0,.56);m.position.copy($),m.lookAt($.clone().multiplyScalar(2)),C.forEach((Tt,B)=>Tt.material.opacity=ys[B].v===Z?1:.55);const tt=dm(39.9,st.dec),ct=Math.floor(tt),gt=Math.round((tt-ct)*60);V==null||V.set("dec",`${Math.abs(st.dec)}°${st.dec>=0?"N":"S"}`),V==null||V.set("bj",st.dec===0?"12 小时":`${ct} 小时 ${gt} 分`),V==null||V.set("polar",st.dec>0?"北极圈内极昼":st.dec<0?"北极圈内极夜":"全球昼夜平分"),n.set(`${st.label}（${st.date}）：太阳直射${st.dec===0?"赤道":st.dec>0?"北回归线":"南回归线"}，北京昼长约 ${ct} 小时 ${gt} 分。`)}function it(Z){U=Z,o.visible=Z==="day",b.visible=Z==="rev",r.visible=Z==="day",a.visible=Z==="day",e.rig.dist=Z==="day"?8.8:11.5,e.rig.pitch=Z==="day"?.16:.72,e.rig.autoRotate=0,Z==="day"?(D(),n.set("拖动地球，或滑动时间：阳光从画面右侧照来，只能照亮地球的一半。")):X()}return Ae(R,{options:[{v:"day",label:"昼夜交替"},{v:"rev",label:"公转与四季"}],value:"day",onChange:it}),it("day"),e.onFrame(Z=>{U==="rev"&&(S.rotation.y+=Z*.25,w.rotation.y+=Z*.05)}),hn(()=>e.dispose())}};function ze(i,t={}){const e=document.createElement("canvas");e.className="stage-canvas",i.appendChild(e);const n=e.getContext("2d"),s={canvas:e,ctx:n,w:1,h:1,dpr:Math.min(window.devicePixelRatio||1,2),clear(o){n.save(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.width,e.height),o&&(n.fillStyle=o,n.fillRect(0,0,e.width,e.height)),n.restore()},resize(){const o=i.clientWidth||1,c=i.clientHeight||1;s.w=o,s.h=c,e.width=Math.round(o*s.dpr),e.height=Math.round(c*s.dpr),e.style.width=`${o}px`,e.style.height=`${c}px`,n.setTransform(s.dpr,0,0,s.dpr,0,0),s.onFrame&&s.onFrame(performance.now())},destroy(){a.disconnect(),e.remove()}};let r;Object.defineProperty(s,"onFrame",{configurable:!0,get:()=>r,set:o=>{r=o,requestAnimationFrame(()=>s.resize())}});const a=new ResizeObserver(()=>s.resize());return a.observe(i),s.resize(),requestAnimationFrame(()=>requestAnimationFrame(()=>s.resize())),setTimeout(()=>s.resize(),220),s}function Vt(i,t,e,n){return{x:(i+180)/360*e,y:(90-t)/180*n}}function um(i,t,e,n){i.beginPath();for(let s=0;s<t.length;s++){const r=Vt(t[s][0],t[s][1],e,n);s===0?i.moveTo(r.x,r.y):i.lineTo(r.x,r.y)}i.closePath()}function sn(i,t,e,n={}){var r,a,o,c;const s=(r=n.rings)!=null?r:Ds;i.save(),n.shadow&&(i.shadowColor="rgba(90,70,40,.18)",i.shadowBlur=8,i.shadowOffsetY=3),i.fillStyle=(a=n.fill)!=null?a:ce.land,i.strokeStyle=(o=n.stroke)!=null?o:"rgba(120,105,75,.45)",i.lineWidth=(c=n.line)!=null?c:.8;for(const f of s)um(i,f,t,e),i.fill(),i.stroke();i.restore()}function Ze(i,t,e,n={}){var r,a,o;const s=(r=n.step)!=null?r:30;i.save(),i.strokeStyle=(a=n.color)!=null?a:"rgba(120,135,130,.22)",i.lineWidth=.7,i.setLineDash((o=n.dashes)!=null?o:[]);for(let c=-180;c<=180;c+=s){const f=Vt(c,0,t,e).x;i.beginPath(),i.moveTo(f,0),i.lineTo(f,e),i.stroke()}for(let c=-90;c<=90;c+=s){const f=Vt(0,c,t,e).y;i.beginPath(),i.moveTo(0,f),i.lineTo(t,f),i.stroke()}if(i.restore(),n.emphasis){i.save(),i.strokeStyle="rgba(194,113,79,.55)",i.lineWidth=1.2;for(const c of n.emphasis){const f=Vt(0,c,t,e).y;i.beginPath(),i.moveTo(0,f),i.lineTo(t,f),i.stroke()}i.restore()}}function yt(i,t,e,n,s,r){if(!isFinite(n)||!isFinite(s)||n<=0||s<=0){i.beginPath();return}const a=Math.max(0,Math.min(r,n/2,s/2));i.beginPath(),i.moveTo(t+a,e),i.arcTo(t+n,e,t+n,e+s,a),i.arcTo(t+n,e+s,t,e+s,a),i.arcTo(t,e+s,t,e,a),i.arcTo(t,e,t+n,e,a),i.closePath()}function Mh(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){const a=i[s][0],o=i[s][1],c=i[r][0],f=i[r][1];o>e!=f>e&&t<(c-a)*(e-o)/(f-o+1e-12)+a&&(n=!n)}return n}const Zt={widthM:800,heightM:560,buildings:[{x:.1,y:.12,w:.18,h:.13,label:"教学楼"},{x:.1,y:.31,w:.12,h:.1,label:"实验楼"},{x:.34,y:.1,w:.14,h:.1,label:"图书馆"},{x:.56,y:.12,w:.16,h:.12,label:"体育馆"},{x:.72,y:.55,w:.14,h:.1,label:"食堂"},{x:.38,y:.62,w:.12,h:.08,label:"门卫"}],green:[{x:.3,y:.58,w:.28,h:.16,label:"中心绿地"},{x:.08,y:.6,w:.16,h:.14,label:"东侧草地"},{x:.62,y:.3,w:.22,h:.16,label:"西侧林地"},{x:.1,y:.45,w:.1,h:.1,label:"花坛"}],pond:{x:.78,y:.22,rx:.07,ry:.06,label:"荷塘"},roads:[{x1:0,y1:.5,x2:1,y2:.5,w:.022},{x1:.46,y1:0,x2:.46,y2:1,w:.02},{x1:0,y1:.86,x2:1,y2:.86,w:.018}],track:{x:.58,y:.62,rx:.12,ry:.09}};function wn(i,t,e=.3){const s=t*(1-e)-48-10,r=Zt.widthM/Zt.heightM,a=Math.max(60,s);let o=Math.max(60,i-36),c=o/r;return c>a&&(c=a,o=c*r),{x:Math.max(0,(i-o)/2),y:48+Math.max(0,(a-c)/2),w:o,h:c}}function Sh(i,t,e={}){var r;const n=a=>t.x+a*t.w,s=a=>t.y+a*t.h;if(i.save(),i.globalAlpha=(r=e.alpha)!=null?r:1,i.fillStyle="#f3ead6",yt(i,t.x,t.y,t.w,t.h,8),i.fill(),i.strokeStyle="rgba(140,115,80,.5)",i.lineWidth=1.2,i.stroke(),e.showGreen!==!1)for(const a of Zt.green)i.fillStyle="#cfdcc0",yt(i,n(a.x),s(a.y),a.w*t.w,a.h*t.h,10),i.fill(),i.strokeStyle="rgba(107,134,89,.5)",i.lineWidth=.8,i.stroke();i.fillStyle="#bcd7d9",i.beginPath(),i.ellipse(n(Zt.pond.x),s(Zt.pond.y),Zt.pond.rx*t.w,Zt.pond.ry*t.h,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(90,130,135,.55)",i.stroke(),i.strokeStyle="#d9b98a",i.lineWidth=8,i.beginPath(),i.ellipse(n(Zt.track.x),s(Zt.track.y),Zt.track.rx*t.w,Zt.track.ry*t.h,0,0,Math.PI*2),i.stroke(),i.strokeStyle="#efe5d2",i.lineWidth=5,i.beginPath(),i.ellipse(n(Zt.track.x),s(Zt.track.y),Zt.track.rx*t.w,Zt.track.ry*t.h,0,0,Math.PI*2),i.stroke();for(const a of Zt.roads)i.strokeStyle="#efe4cd",i.lineWidth=a.w*t.w,i.beginPath(),i.moveTo(n(a.x1),s(a.y1)),i.lineTo(n(a.x2),s(a.y2)),i.stroke(),i.strokeStyle="rgba(180,155,115,.45)",i.lineWidth=.8,i.setLineDash([5,5]),i.stroke(),i.setLineDash([]);for(const a of Zt.buildings)i.fillStyle="#e6d3b3",yt(i,n(a.x),s(a.y),a.w*t.w,a.h*t.h,3),i.fill(),i.strokeStyle="rgba(140,110,70,.65)",i.lineWidth=1.1,i.stroke(),i.fillStyle="rgba(160,130,90,.16)",i.beginPath(),i.moveTo(n(a.x),s(a.y+a.h)),i.lineTo(n(a.x+a.w),s(a.y+a.h)),i.lineTo(n(a.x+a.w),s(a.y+a.h)+4),i.lineTo(n(a.x),s(a.y+a.h)+4),i.closePath(),i.fill();if(e.showLabels!==!1){i.fillStyle="#5b5040",i.font='600 10.5px "PingFang SC","Microsoft YaHei",sans-serif',i.textAlign="center",i.textBaseline="middle";for(const a of Zt.buildings)i.fillText(a.label,n(a.x+a.w/2),s(a.y+a.h/2));i.fillStyle="#4f6b4a";for(const a of Zt.green)i.fillText(a.label,n(a.x+a.w/2),s(a.y+a.h/2));i.fillStyle="#4a6b70",i.fillText(Zt.pond.label,n(Zt.pond.x),s(Zt.pond.y)),i.fillStyle="rgba(90,75,50,.55)",i.font='9.5px "PingFang SC","Microsoft YaHei",sans-serif',i.fillText("校园主路",n(.2),s(.5)-7)}i.fillStyle=ce.clay,i.fillRect(n(.44),s(.985)-3,.05*t.w,4),i.fillStyle="#a4602f",i.font='600 9.5px "PingFang SC","Microsoft YaHei",sans-serif',i.fillText("校门",n(.465),s(.985)-10),i.restore()}function Rr(i,t,e,n,s="北"){i.save(),i.translate(t,e),i.rotate(n*Math.PI/180),i.fillStyle="#c2714f",i.beginPath(),i.moveTo(0,-16),i.lineTo(6,6),i.lineTo(0,2),i.lineTo(-6,6),i.closePath(),i.fill(),i.strokeStyle="rgba(120,90,60,.5)",i.lineWidth=.8,i.beginPath(),i.arc(0,0,17,0,Math.PI*2),i.stroke(),i.fillStyle="#8a5a3f",i.font='600 10px "Songti SC","SimSun",serif',i.textAlign="center",i.fillText(s,0,-21),i.restore()}const pm={id:"ch2-1",chapterId:"ch2",kicker:"第二章 · 第一节",title:"地图的阅读",page:28,headings:["地图的语言"],intro:"地图把地面按比例缩小，画在平面上。读懂它，要先学会它的三种「语言」：比例尺、方向、图例和注记。",points:[{h:"比例尺",t:"比例尺 = 图上距离 ÷ 实地距离。比例尺越大，图上一厘米代表的实地距离越短，内容越详细。"},{h:"方向",t:"一般定向是「上北下南、左西右东」；有指向标时按箭头判断；有经纬网时按经纬线判断。"},{h:"图例和注记",t:"图例是地图上符号和颜色的说明，注记是文字与数字，它们共同帮助我们把符号读成地理事物。"},{h:"量算",t:"用直尺量出图上距离，再按比例尺换算实地距离；量折线要分段量、再相加。"}],figure:{slot:"ch2-1/campus-map",page:29,caption:"校园平面图与比例尺、指向标、图例"},extend:["手机地图可以实时缩放：缩小看范围，放大看细节，本质上就是不断更换比例尺。","在图上量曲线距离（如小路）时，可用细线贴合曲线后再拉直量算，误差更小。"],hint:"先让学生在图上找出校门和教学楼，再问「从校门到教学楼怎么走、大约多远」，量算就有了真实目的。",build(i,t){const e=ze(i),n=F("div",{class:"stage-caption",text:"拖动直尺两端的圆点，量一量两点之间的实地距离。"});i.appendChild(n);let s="general",r=!0;const a={x:.18,y:.66},o={x:.66,y:.4};let c=null;const f=(b,h)=>b.x+h*b.w,g=(b,h)=>b.y+h*b.h;function y(){const b=e.w<560?wn(e.w,e.h,.42):wn(e.w,e.h,.3);e.clear("#f6eedd"),e.ctx.save(),e.ctx.strokeStyle="rgba(170,145,105,.12)",e.ctx.lineWidth=.6;for(let V=0;V<e.w;V+=24)e.ctx.beginPath(),e.ctx.moveTo(V,0),e.ctx.lineTo(V,e.h),e.ctx.stroke();e.ctx.restore(),Sh(e.ctx,b,{});const h=e.ctx;if(s==="grid"){h.save(),h.strokeStyle="rgba(47,111,106,.4)",h.lineWidth=.8,h.setLineDash([4,4]);for(let V=1;V<6;V++){const X=b.x+V/6*b.w;h.beginPath(),h.moveTo(X,b.y),h.lineTo(X,b.y+b.h),h.stroke()}for(let V=1;V<5;V++){const X=b.y+V/5*b.h;h.beginPath(),h.moveTo(b.x,X),h.lineTo(b.x+b.w,X),h.stroke()}h.setLineDash([]),at(h,9,500),h.fillStyle="#2f6f6a";for(let V=0;V<6;V++)h.fillText(`${116+V*.002}°E`,b.x+V/6*b.w+3,b.y+10);for(let V=0;V<5;V++)h.fillText(`${39.99-V*.002}°N`,b.x+3,b.y+V/5*b.h+11);h.restore()}s==="arrow"?(Rr(h,b.x+b.w-34,b.y+34,38,"北"),h.save(),h.fillStyle="rgba(138,90,63,.85)",at(h,9.5,500),h.textAlign="center",h.fillText("指向标所指为北",b.x+b.w-40,b.y+60),h.restore()):Rr(h,b.x+b.w-32,b.y+34,0,"北");const E=100*(b.w/Zt.widthM),u=b.x+12,w=b.y+b.h-22;if(h.save(),h.fillStyle="rgba(255,251,241,.88)",yt(h,u-6,w-18,E+42,30,5),h.fill(),h.strokeStyle="rgba(140,115,80,.28)",h.stroke(),h.fillStyle="#3c352c",h.fillRect(u,w-2,E/2,5),h.fillStyle="#fdf9ee",h.fillRect(u+E/2,w-2,E/2,5),h.strokeStyle="#3c352c",h.lineWidth=.8,h.strokeRect(u,w-2,E,5),at(h,9,500),h.fillStyle="#4c4335",h.textAlign="center",h.fillText("0",u,w-7),h.fillText("50",u+E/2,w-7),h.fillText("100 米",u+E,w-7),h.textAlign="left",h.fillText("比例尺 1:2000",u+E+8,w+2),h.restore(),r){const V=[["#e6d3b3","建筑"],["#cfdcc0","绿地"],["#bcd7d9","水域"],["#d9b98a","跑道"],["#efe4cd","道路"]],Q=V.length*52+34,it=20,Z=b.x+b.w-Q-8,st=b.y+b.h-it-6;h.save(),h.fillStyle="rgba(255,251,241,.92)",yt(h,Z,st,Q,it,4),h.fill(),h.strokeStyle="rgba(140,115,80,.3)",h.stroke(),at(h,8.5,600),h.fillStyle="#5b5040",h.fillText("图例",Z+7,st+13),V.forEach(([k,$],tt)=>{const ct=Z+30+tt*52;h.fillStyle=k,h.fillRect(ct,st+6,10,8),h.strokeStyle="rgba(90,75,50,.25)",h.strokeRect(ct,st+6,10,8),at(h,8.5,400),h.fillStyle="#5b5142",h.fillText($,ct+14,st+13)}),h.restore()}const S=f(b,a.x),d=g(b,a.y),v=f(b,o.x),m=g(b,o.y),A=Math.hypot(v-S,m-d)/b.w*Zt.widthM;h.save(),h.strokeStyle="rgba(47,111,106,.25)",h.lineWidth=8,h.lineCap="round",h.beginPath(),h.moveTo(S,d),h.lineTo(v,m),h.stroke(),h.strokeStyle=ce.teal,h.lineWidth=2.4,h.beginPath(),h.moveTo(S,d),h.lineTo(v,m),h.stroke();for(const[V,X,Q]of[[S,d,"A"],[v,m,"B"]])h.beginPath(),h.arc(V,X,9,0,Math.PI*2),h.fillStyle="#fffdf6",h.fill(),h.strokeStyle=ce.teal,h.lineWidth=2,h.stroke(),at(h,10,700),h.fillStyle=ce.teal,h.textAlign="center",h.textBaseline="middle",h.fillText(Q,V,X+.5);const C=(S+v)/2,R=(d+m)/2,P=`${A.toFixed(0)} 米`;at(h,11.5,700);const U=h.measureText(P).width;h.fillStyle="rgba(255,252,243,.95)",yt(h,C-U/2-8,R-24,U+16,20,5),h.fill(),h.strokeStyle="rgba(47,111,106,.45)",h.lineWidth=.9,h.stroke(),h.fillStyle="#1f514d",h.textAlign="center",h.textBaseline="middle",h.fillText(P,C,R-14),h.restore();const N=Math.atan2(-(m-d),v-S)*180/Math.PI,D=["正东","东北","正北","西北","正西","西南","正南","东南"],O=(Math.round(N/45)%8+8)%8,G=D[O];n.textContent=s==="general"?`一般定向：上北下南。A 到 B 的图上距离约 ${A.toFixed(0)} 米，方向大致是${G}。`:s==="arrow"?`指向标定向：箭头指向北方（此图偏转约 38°）。A 到 B 约 ${A.toFixed(0)} 米。`:`经纬网定向：经线指示南北、纬线指示东西。A 到 B 约 ${A.toFixed(0)} 米。`}e.onFrame=y,e.canvas.addEventListener("pointerdown",b=>{const h=e.canvas.getBoundingClientRect(),l=b.clientX-h.left,_=b.clientY-h.top,E=e.w<560?wn(e.w,e.h,.42):wn(e.w,e.h,.3),u=f(E,a.x),w=g(E,a.y),S=f(E,o.x),d=g(E,o.y),v=Math.hypot(l-u,_-w),m=Math.hypot(l-S,_-d);v<24&&v<=m?c="A":m<24?c="B":c=null,c&&e.canvas.setPointerCapture(b.pointerId)}),e.canvas.addEventListener("pointermove",b=>{if(!c)return;const h=e.canvas.getBoundingClientRect(),l=e.w<560?wn(e.w,e.h,.42):wn(e.w,e.h,.3),_=Math.min(.98,Math.max(.02,(b.clientX-h.left-l.x)/l.w)),E=Math.min(.98,Math.max(.02,(b.clientY-h.top-l.y)/l.h));c==="A"?(a.x=_,a.y=E):(o.x=_,o.y=E),y()}),e.canvas.addEventListener("pointerup",()=>c=null),Ae(t,{options:[{v:"general",label:"一般定向"},{v:"arrow",label:"指向标"},{v:"grid",label:"经纬网"}],value:"general",label:"方向判读",onChange:b=>{s=b,y()}});const x=F("div",{class:"chip-row"}),M=F("button",{class:"chip on",type:"button",text:"显示图例"});M.addEventListener("click",()=>{r=!r,M.classList.toggle("on",r),y()}),x.appendChild(M);const T=F("button",{class:"chip",type:"button",text:"复位直尺"});return T.addEventListener("click",()=>{a.x=.18,a.y=.66,o.x=.66,o.y=.4,y()}),x.appendChild(T),t.appendChild(x),Ht(t,"底图为原创校园示意（晨光中学），比例尺 1:2000，图幅宽约 800 米。"),()=>e.destroy()}},Hn=60,Oa=96,En=.021;function Gn(i,t){const e=690*Math.exp(-((i-9.5)**2/62+(t+4)**2/52)),n=560*Math.exp(-((i+10.5)**2/78+(t+2)**2/58)),s=230/(1+Math.exp((i-15.6)*2.4))*Math.exp(-((t+4)**2)/90),r=130*Math.exp(-((t-7)**2)/10)*Math.exp(-((i-1)**2)/700),a=150*Math.exp(-((i-10)**2)/90+0)*Math.exp(-((t-10)**2)/40);return 45+e+n+s-r+a}function Mc(i){const t=[],e=Hn/Oa;for(let n=0;n<Oa;n++)for(let s=0;s<Oa;s++){const r=-Hn/2+n*e,a=-Hn/2+s*e,o=r+e,c=a+e,f=Gn(r,a),g=Gn(o,a),y=Gn(o,c),x=Gn(r,c),M=[],T=(b,h,l,_)=>l+(i-b)/(h-b)*(_-l);(f-i)*(g-i)<0&&M.push([T(f,g,r,o),a]),(g-i)*(y-i)<0&&M.push([o,T(g,y,a,c)]),(x-i)*(y-i)<0&&M.push([T(x,y,r,o),c]),(f-i)*(x-i)<0&&M.push([r,T(f,x,a,c)]),M.length>=2&&(t.push(M[0][0],i*En+.12,M[0][1],M[1][0],i*En+.12,M[1][1]),M.length===4&&t.push(M[2][0],i*En+.12,M[2][1],M[3][0],i*En+.12,M[3][1]))}return t}const Sc=[{name:"山顶甲",x:9.5,z:-4,text:"闭合等高线，数值由外向内增大，中心就是山顶。"},{name:"山顶乙",x:-10.5,z:-2,text:"另一处闭合等高线的高值中心，海拔比甲低。"},{name:"鞍部",x:-.4,z:-3,text:"两个山顶之间的低处，形状像马鞍，是翻山的通道。"},{name:"山脊",x:10,z:10,text:"等高线向低处凸出，连起来就是山脊（分水线）。"},{name:"山谷",x:2,z:7,text:"等高线向高处凸出，谷线是集水线，容易发育河流。"},{name:"陡崖",x:15.2,z:-4,text:"等高线重叠或非常密集处，坡陡，往往形成陡崖。"}],mm={id:"ch2-2",chapterId:"ch2",kicker:"第二章 · 第二节",title:"地形图的判读",page:32,headings:["等高线地形图","分层设色地形图","地形剖面图"],intro:"把一座山「切」成一层一层的水平面，切口落在纸上就是等高线。会读等高线，就能从平面图上看出一座山的高低起伏。",points:[{h:"海拔与相对高度",t:"海拔是某点高出海平面的垂直距离；相对高度是两点海拔之差。"},{h:"等高线",t:"把海拔相同的点连成线就是等高线。等高线越密，坡越陡；越疏，坡越缓。"},{h:"五种部位",t:"闭合且数值向内增大多为山峰；等高线向低处凸为山脊，向高处凸为山谷；重叠处为陡崖；两峰之间的低处为鞍部。"},{h:"分层设色与剖面",t:"用不同颜色表示高度，便于看出地势；沿一条直线切开，可画出地形剖面图。"}],figure:{slot:"ch2-2/contour",page:33,caption:"等高线地形图（山峰、山脊、山谷、鞍部、陡崖）"},extend:["真实地形图常用 1:5 万、1:1 万等比例尺，等高距可能是 10 米或 20 米；等高距越小，图上信息越细。","手机里的等高线图层可以叠加在卫星影像上，登山前查看能帮助判断坡度和路线。"],hint:"先让学生用手指「灌水」：水位每升高一层，水面与山坡的交线就是一条等高线。",build(i,t){const e=Ln(i,{fov:40,dist:86,minDist:46,maxDist:130,autoRotate:0});e.rig.pitch=.62;const n=Ne(i,"拖动地形，滑动水位：水面与山坡的交线，就是一条等高线。"),s=new os(Hn,Hn,140,140);s.rotateX(-Math.PI/2);const r=s.attributes.position,a=[],o=new te(10467724),c=new te(14275494),f=new te(12820857),g=new te(15723744);for(let X=0;X<r.count;X++){const Q=r.getX(X),it=r.getZ(X),Z=Gn(Q,it);r.setY(X,Z*En);const st=Math.min(1,Math.max(0,Z/800)),k=st<.35?o.clone().lerp(c,st/.35):st<.7?c.clone().lerp(f,(st-.35)/.35):f.clone().lerp(g,(st-.7)/.3);a.push(k.r,k.g,k.b)}s.setAttribute("color",new he(a,3)),s.computeVertexNormals();const y=new mt(s,new Te({vertexColors:!0,roughness:.95,flatShading:!0}));y.receiveShadow=!0,y.castShadow=!0,e.root.add(y);const x=new mt(new le(Hn,.6,Hn),kt(15260866));x.position.y=-.55,e.root.add(x);const M=new Yt;for(let X=100;X<=800;X+=100){const Q=Mc(X),it=new se;it.setAttribute("position",new he(Q,3));const Z=X%200===0,st=new zl(it,new qe({color:Z?7032625:9071173,transparent:!0,opacity:Z?.95:.6}));M.add(st)}e.root.add(M);const T=new mt(new os(Hn,Hn),new Te({color:8368309,transparent:!0,opacity:.48,roughness:.25,side:ke}));T.rotation.x=-Math.PI/2,e.root.add(T);let b=null;function h(X){T.position.y=X*En,T.visible=X>5,b&&(e.root.remove(b),b.geometry.dispose());const Q=Mc(X),it=new se;it.setAttribute("position",new he(Q,3)),b=new zl(it,new qe({color:12742991})),e.root.add(b)}const l=new Yt,_=[];for(const X of Sc){const Q=Gn(X.x,X.z),it=new mt(new ye(.6,12,10),kt(12742991,{flat:!1}));it.position.set(X.x,Q*En+.8,X.z),it.userData.pick=X.name;const Z=be(X.name,{size:.5,bg:"rgba(255,252,243,.9)",color:"#8a5a3f"});Z.position.set(X.x,Q*En+(X.name==="陡崖"?-1.9:2.2),X.z),l.add(it,Z),_.push(it)}e.root.add(l);let E=20,u={x:0,z:0};const w=new yn(new se().setFromPoints([new H,new H]),new qe({color:3108714}));e.root.add(w);const S=F("canvas",{class:"profile-canvas"});i.appendChild(S);const d=S.getContext("2d");function v(){const X=E*Math.PI/180,Q=27,it=Math.cos(X)*Q,Z=Math.sin(X)*Q,st=[];for(let k=0;k<=120;k++){const $=k/120,tt=u.x-it+2*it*$,ct=u.z-Z+2*Z*$;st.push({x:tt,z:ct,h:Gn(tt,ct)})}return st}function m(){const X=v(),Q=S.clientWidth||220,it=S.clientHeight||110,Z=Math.min(window.devicePixelRatio||1,2);S.width=Q*Z,S.height=it*Z,d.setTransform(Z,0,0,Z,0,0),d.clearRect(0,0,Q,it),d.fillStyle="rgba(255,251,241,.92)",d.fillRect(0,0,Q,it),d.strokeStyle="rgba(150,125,85,.35)",d.strokeRect(.5,.5,Q-1,it-1);const st=26,k=16,$=18,tt=900,ct=Tt=>st+Tt/120*(Q-st-8),gt=Tt=>it-k-Tt/tt*(it-k-$);d.strokeStyle="rgba(150,125,85,.18)",d.lineWidth=.6;for(let Tt=0;Tt<=800;Tt+=200)d.beginPath(),d.moveTo(st,gt(Tt)),d.lineTo(Q-8,gt(Tt)),d.stroke(),d.fillStyle="#9a8d7b",d.font='8px "PingFang SC",sans-serif',d.fillText(String(Tt),2,gt(Tt)+3);d.beginPath(),X.forEach((Tt,B)=>{const $t=ct(B),Rt=gt(Tt.h);B===0?d.moveTo($t,Rt):d.lineTo($t,Rt)}),d.lineTo(ct(120),it-k),d.lineTo(ct(0),it-k),d.closePath();const Et=d.createLinearGradient(0,$,0,it-k);Et.addColorStop(0,"rgba(195,161,121,.85)"),Et.addColorStop(1,"rgba(159,185,140,.55)"),d.fillStyle=Et,d.fill(),d.strokeStyle="#8a5a3f",d.lineWidth=1.4,d.beginPath(),X.forEach((Tt,B)=>{const $t=ct(B),Rt=gt(Tt.h);B===0?d.moveTo($t,Rt):d.lineTo($t,Rt)}),d.stroke(),d.fillStyle="#5b5040",d.font='600 8.5px "PingFang SC",sans-serif',d.fillText("甲",st+2,it-4),d.fillText("乙",Q-16,it-4),d.fillStyle="#8a7c63",d.font='8px "PingFang SC",sans-serif',d.fillText("海拔/m",2,10),d.fillText("剖面线 甲—乙",Q-74,10)}function p(){v();const X=E*Math.PI/180,Q=27,it=new H(u.x-Math.cos(X)*Q,0,u.z-Math.sin(X)*Q),Z=new H(u.x+Math.cos(X)*Q,0,u.z+Math.sin(X)*Q);it.y=Gn(it.x,it.z)*En+.35,Z.y=Gn(Z.x,Z.z)*En+.35,w.geometry.dispose(),w.geometry=new se().setFromPoints([it,Z]),m()}let A=300;xn(t,{label:"水位 / 高度切面",min:0,max:800,step:10,value:A,format:X=>`${X} m`,onInput:X=>{A=X,h(X),n.set(X<=0?"拖动地形，滑动水位：水面与山坡的交线，就是一条等高线。":`水位 ${X} 米时，水面与山坡的交线就是海拔 ${X} 米的等高线；水下的等高线一层层套在一起。`),m()}}),h(A),xn(t,{label:"剖面线方向",min:0,max:180,step:5,value:E,format:X=>`${X}°`,onInput:X=>{E=X,p()}});const C=ie(t,[{key:"f",label:"点选地形部位",value:"试试点红色标记"}]),R=F("div",{class:"chip-row"}),P=F("button",{class:"chip on",type:"button",text:"显示部位标记"});P.addEventListener("click",()=>{l.visible=!l.visible,P.classList.toggle("on",l.visible)}),R.appendChild(P);const U=F("button",{class:"chip on",type:"button",text:"显示等高线"});U.addEventListener("click",()=>{M.visible=!M.visible,U.classList.toggle("on",M.visible)}),R.appendChild(U),t.appendChild(R),Ht(t,"等高距 100 米；地形与剖面为原创示意，垂直方向略有放大，便于观察。");const N=X=>{const Q=zs(e,X,_);if(!Q)return;const it=Sc.find(Z=>Z.name===Q);it&&(C.set("f",`${it.name}：${it.text}`),n.set(`${it.name}：${it.text}`))};e.canvas.addEventListener("pointerup",N);let D=!1;const O=new ni(new H(0,1,0),0);e.canvas.addEventListener("pointerdown",()=>D=!0),e.canvas.addEventListener("pointerup",()=>D=!1);const G=new el;e.canvas.addEventListener("pointermove",X=>{if(!D)return;const Q=e.canvas.getBoundingClientRect(),it=(X.clientX-Q.left)/Q.width*2-1,Z=-((X.clientY-Q.top)/Q.height)*2+1;G.setFromCamera(new Xt(it,Z),e.camera);const st=new H;G.ray.intersectPlane(O,st)&&(u.x=Math.max(-18,Math.min(18,st.x)),u.z=Math.max(-18,Math.min(18,st.z)),p())}),p();const V=()=>m();return window.addEventListener("resize",V),hn(()=>e.canvas.removeEventListener("pointerup",N),()=>window.removeEventListener("resize",V),()=>S.remove(),()=>e.dispose())}},xr=[{q:"想知道中国各省的位置和轮廓，应该选哪一幅图？",options:["中国政区图","中国水系图","城市交通图"],answer:0,why:"政区图用界线表示省、市、县的管辖范围，最适合看行政区划。"},{q:"想找长江、黄河干流经过哪些地方，应该选哪一幅图？",options:["世界政区图","中国水系图","校园平面图"],answer:1,why:"水系图突出河流、湖泊，能看出干流走向和支流汇入。"},{q:"要从学校去火车站，最实用的是哪一幅图？",options:["中国地形图","城市交通图","世界气候图"],answer:1,why:"交通图表示道路、站点和线路，便于规划出行路线。"},{q:"想知道澳大利亚在世界中的位置，应该选哪一幅图？",options:["世界政区图","本地导游图","中国人口图"],answer:0,why:"世界政区图能同时看到各大洲、大洋和国家的位置关系。"}],vi=[{id:"school",name:"晨光中学",x:.2,y:.24,kind:"school"},{id:"park",name:"河滨公园",x:.72,y:.22,kind:"park"},{id:"hospital",name:"市医院",x:.46,y:.5,kind:"hospital"},{id:"station",name:"火车站",x:.82,y:.76,kind:"station"},{id:"market",name:"菜市场",x:.22,y:.74,kind:"market"}],yr=[.2,.48,.76],bc=[.18,.5,.82],ka=2400,gm={id:"ch2-3",chapterId:"ch2",kicker:"第二章 · 第三节",title:"地图的选择和应用",page:37,headings:["选择适用的地图","数字地图的应用"],intro:"地图不止一种。看行政区划、找河湖、规划出行，要用不同的图；今天还可以用数字地图查站点、规划路线。",points:[{h:"按目的选图",t:"了解行政区划用政区图，了解河湖分布用水系图，规划出行用交通图，了解世界国家和地区位置用世界政区图。"},{h:"比例尺大小",t:"图幅相近时，比例尺越大，表示的范围越小、内容越详细；比例尺越小，表示的范围越大、内容越概略。"},{h:"数字地图",t:"数字地图和卫星导航可以查询站点、规划路线，也用于城市管理、资源调查和灾害监测。"},{h:"读图习惯",t:"先看图名、比例尺、方向和图例，再读内容；需要精确距离时，用比例尺换算。"}],figure:{slot:"ch2-3/map-types",page:38,caption:"不同用途的地图（政区图、水系图、交通图等）"},extend:["数字地图的「图层」可以叠加：道路、卫星影像、实时路况、地形晕渲能自由组合，这比纸图灵活，但也需要判断信息是否可靠。"],hint:"让学生先说出「我要解决什么问题」，再选图；先选图、再看内容，是本节最重要的习惯。",build(i,t){const e=ze(i),n=F("div",{class:"stage-caption",text:"先想清楚要解决什么问题，再选一幅合适的地图。"});i.appendChild(n);let s="quiz",r=0,a=-1,o=0,c="road",f=null,g=null,y=null;const x=(d=e.w<560?.46:.34)=>{const m=e.h*d,p=e.h-46-m;return{x:14,y:46,w:Math.max(180,e.w-28),h:p}};function M(){e.clear("#f6eedd");const d=e.ctx,v=x(.1),m=xr[r];d.save(),at(d,13.5,700),d.fillStyle="#3c352c",d.fillText(m.q,v.x+4,v.y+8),at(d,10,500),d.fillStyle="#8a7c63",d.fillText(`第 ${r+1} / ${xr.length} 题 · 已答对 ${o} 题`,v.x+4,v.y+26);const p=10,A=(v.w-p*2)/3,C=Math.min(v.h-44,380),R=v.y+40;for(let P=0;P<3;P++){const U=v.x+P*(A+p),N=a===P,D=N&&P===m.answer,O=N&&P!==m.answer;d.fillStyle="#fffdf6",yt(d,U,R,A,C,8),d.fill(),d.strokeStyle=D?"#2f6f6a":O?"#c2714f":"rgba(140,115,80,.35)",d.lineWidth=D||O?2:1,d.stroke();const G=U+8,V=R+8,X=A-16,Q=C-42;d.fillStyle="#f1e7d2",yt(d,G,V,X,Q,5),d.fill(),T(d,P,G,V,X,Q),at(d,11.5,600),d.fillStyle=D?"#1f514d":"#4a4236",d.textAlign="center",d.fillText(m.options[P],U+A/2,R+C-12),d.textAlign="left",D?(d.fillStyle="#2f6f6a",at(d,9.5,700),d.fillText("✓ 选对了",U+8,R+18)):O&&(d.fillStyle="#c2714f",at(d,9.5,700),d.fillText("再想想",U+8,R+18))}if(a>=0){const P=R+C+16;d.fillStyle="rgba(47,111,106,.08)",yt(d,v.x,P,v.w,40,6),d.fill(),at(d,10.5,500),d.fillStyle="#3c5f5a",d.fillText(m.why,v.x+10,P+17),at(d,9.5,500),d.fillStyle="#7a6c58",d.fillText("点空白处继续下一题",v.x+10,P+33)}d.restore(),n.textContent=a>=0?m.why:m.q}function T(d,v,m,p,A,C){if(d.save(),d.beginPath(),yt(d,m,p,A,C,5),d.clip(),v===0){const R=["#dcc9a4","#c9d6b4","#e3c3a8","#bfd0d6","#e8d7ae"];for(let P=0;P<5;P++)d.fillStyle=R[P],d.beginPath(),d.moveTo(m+6+P*(A/5),p+8),d.lineTo(m+6+(P+1)*(A/5)-2,p+14+P%2*6),d.lineTo(m+6+(P+1)*(A/5),p+C-10),d.lineTo(m+6+P*(A/5)+2,p+C-16-P%2*5),d.closePath(),d.fill(),d.strokeStyle="rgba(90,75,50,.35)",d.stroke()}else if(v===1)d.strokeStyle="#7fa9ab",d.lineWidth=3,d.beginPath(),d.moveTo(m+8,p+C*.3),d.bezierCurveTo(m+A*.3,p+C*.1,m+A*.5,p+C*.7,m+A-8,p+C*.55),d.stroke(),d.lineWidth=1.6,d.beginPath(),d.moveTo(m+A*.35,p+C*.28),d.bezierCurveTo(m+A*.45,p+C*.4,m+A*.55,p+C*.5,m+A*.62,p+C*.62),d.stroke(),d.fillStyle="#bcd7d9",d.beginPath(),d.ellipse(m+A*.78,p+C*.62,10,6,0,0,Math.PI*2),d.fill();else if(v===2)d.strokeStyle="#e0cba6",d.lineWidth=7,d.beginPath(),d.moveTo(m+4,p+C*.4),d.lineTo(m+A-4,p+C*.6),d.moveTo(m+A*.4,p+4),d.lineTo(m+A*.55,p+C-4),d.stroke(),d.strokeStyle="#c2714f",d.lineWidth=1.6,d.setLineDash([4,3]),d.beginPath(),d.moveTo(m+10,p+C-12),d.lineTo(m+A*.5,p+C*.5),d.lineTo(m+A-10,p+10),d.stroke(),d.setLineDash([]);else{d.strokeStyle="rgba(90,120,125,.35)",d.lineWidth=.8;for(let R=1;R<4;R++)d.beginPath(),d.moveTo(m+R*A/4,p),d.lineTo(m+R*A/4,p+C),d.stroke(),d.beginPath(),d.moveTo(m,p+R*C/4),d.lineTo(m+A,p+R*C/4),d.stroke();d.fillStyle="#d5cba6",d.beginPath(),d.ellipse(m+A*.35,p+C*.45,A*.16,C*.2,.3,0,Math.PI*2),d.fill(),d.beginPath(),d.ellipse(m+A*.68,p+C*.55,A*.12,C*.16,-.2,0,Math.PI*2),d.fill()}d.restore()}function b(){e.clear("#f6eedd");const d=e.ctx,v=x();if(d.save(),d.fillStyle="#f0e7d3",yt(d,v.x,v.y,v.w,v.h,8),d.fill(),d.strokeStyle="rgba(140,115,80,.4)",d.stroke(),c==="terrain"){const m=d.createLinearGradient(v.x,v.y,v.x+v.w,v.y+v.h);m.addColorStop(0,"#d9e2c8"),m.addColorStop(.5,"#e9e0c2"),m.addColorStop(1,"#d6c7a6"),d.fillStyle=m,d.fillRect(v.x+1,v.y+1,v.w-2,v.h-2),d.strokeStyle="rgba(150,120,80,.22)",d.lineWidth=.8;for(let p=0;p<9;p++){d.beginPath();for(let A=0;A<=v.w;A+=6){const C=v.y+v.h*(.12+p*.1)+Math.sin(A/v.w*6+p)*8;A===0?d.moveTo(v.x+A,C):d.lineTo(v.x+A,C)}d.stroke()}}d.strokeStyle=c==="terrain"?"rgba(255,250,238,.9)":"#efe4cd",d.lineWidth=13;for(const m of yr)d.beginPath(),d.moveTo(v.x+4,v.y+m*v.h),d.lineTo(v.x+v.w-4,v.y+m*v.h),d.stroke();for(const m of bc)d.beginPath(),d.moveTo(v.x+m*v.w,v.y+4),d.lineTo(v.x+m*v.w,v.y+v.h-4),d.stroke();d.strokeStyle="rgba(180,155,115,.5)",d.lineWidth=.8,d.setLineDash([6,6]);for(const m of yr)d.beginPath(),d.moveTo(v.x+4,v.y+m*v.h),d.lineTo(v.x+v.w-4,v.y+m*v.h),d.stroke();for(const m of bc)d.beginPath(),d.moveTo(v.x+m*v.w,v.y+4),d.lineTo(v.x+m*v.w,v.y+v.h-4),d.stroke();if(d.setLineDash([]),d.strokeStyle="#a9c9c8",d.lineWidth=5,d.beginPath(),d.moveTo(v.x+2,v.y+v.h*.9),d.bezierCurveTo(v.x+v.w*.3,v.y+v.h*.82,v.x+v.w*.6,v.y+v.h*.95,v.x+v.w-2,v.y+v.h*.86),d.stroke(),c==="monitor"){for(const m of vi.slice(0,4)){const p=v.x+m.x*v.w,A=v.y+m.y*v.h;d.fillStyle="rgba(58,111,138,.6)";for(let C=0;C<3;C++)d.beginPath(),d.arc(p,A,12+C*10,0,Math.PI*2),d.strokeStyle=`rgba(58,111,138,${.5-C*.13})`,d.lineWidth=1.2,d.stroke();d.beginPath(),d.arc(p,A,4,0,Math.PI*2),d.fill()}d.fillStyle="rgba(58,111,138,.1)",d.fillRect(v.x,v.y+v.h*.72,v.w,v.h*.28)}if(f&&g){const m=vi.find(V=>V.id===f),p=vi.find(V=>V.id===g),A=h(m.y,p.y),C=[[v.x+m.x*v.w,v.y+m.y*v.h],[v.x+m.x*v.w,v.y+A*v.h],[v.x+p.x*v.w,v.y+A*v.h],[v.x+p.x*v.w,v.y+p.y*v.h]];d.strokeStyle="rgba(194,113,79,.28)",d.lineWidth=8,d.lineJoin="round",d.beginPath(),C.forEach(([V,X],Q)=>Q===0?d.moveTo(V,X):d.lineTo(V,X)),d.stroke(),d.strokeStyle="#c2714f",d.lineWidth=3,d.beginPath(),C.forEach(([V,X],Q)=>Q===0?d.moveTo(V,X):d.lineTo(V,X)),d.stroke();let R=0;for(let V=1;V<C.length;V++)R+=Math.hypot(C[V][0]-C[V-1][0],C[V][1]-C[V-1][1]);const P=R/v.w*ka,U=(p.x-m.x)*ka,N=(p.y-m.y)*ka*.7,D=Math.atan2(U,N)*180/Math.PI,G=["北","东北","东","东南","南","西南","西","西北"][(Math.round(D/45)%8+8)%8];u==null||u.set("len",`${(P/1e3).toFixed(1)} km`),u==null||u.set("dir",G),u==null||u.set("time",`约 ${Math.max(3,Math.round(P/80))} 分钟`)}for(const m of vi){const p=v.x+m.x*v.w,A=v.y+m.y*v.h,C=m.id===f||m.id===g||m.id===y;d.beginPath(),d.arc(p,A,C?9:7,0,Math.PI*2),d.fillStyle=m.id===f?"#2f6f6a":m.id===g?"#c2714f":"#fffdf6",d.fill(),d.strokeStyle=m.id===f?"#2f6f6a":m.id===g?"#c2714f":"rgba(120,100,70,.5)",d.lineWidth=2,d.stroke(),d.fillStyle="#5b5040",at(d,9.8,600),d.textAlign="center",d.fillText(m.name,p,A-13),m.id===f&&(d.fillStyle="#2f6f6a",at(d,8.5,700),d.fillText("起点",p,A+21)),m.id===g&&(d.fillStyle="#c2714f",at(d,8.5,700),d.fillText("终点",p,A+21))}d.textAlign="left",d.restore(),d.save(),d.fillStyle="#8a7c63",at(d,9,500),d.fillText("数字地图 · 示意",v.x+8,v.y+14),d.fillText("图幅约 2.4 千米",v.x+v.w-96,v.y+v.h-8),d.restore(),n.textContent=c==="monitor"?"监测图层：站点和积水范围可以叠加在地图上，用于城市管理、灾害监测。":c==="terrain"?"地形图层：用晕渲表示高低起伏，便于看地势。":f&&g?"路线沿道路连接两点；读一读距离和方向。":"点两个地点安排路线；也可以切换图层，看数字地图的不同用途。"}function h(d,v){return yr.reduce((m,p)=>Math.abs(p-d)+Math.abs(p-v)<Math.abs(m-d)+Math.abs(m-v)?p:m,yr[0])}function l(){s==="quiz"?M():b()}e.onFrame=l,e.canvas.addEventListener("pointermove",d=>{if(s!=="digital")return;const v=e.canvas.getBoundingClientRect(),m=d.clientX-v.left,p=d.clientY-v.top,A=x();let C=null;for(const R of vi)Math.hypot(m-(A.x+R.x*A.w),p-(A.y+R.y*A.h))<18&&(C=R.id);C!==y&&(y=C,e.canvas.style.cursor=C?"pointer":"default",l())}),e.canvas.addEventListener("pointerup",d=>{const v=e.canvas.getBoundingClientRect(),m=d.clientX-v.left,p=d.clientY-v.top,A=x();if(s==="quiz"){if(a>=0){r=(r+1)%xr.length,a=-1,r===0&&(o=0),M(),w();return}const C=10,R=(A.w-C*2)/3,P=Math.min(A.h-44,380),U=A.y+40;if(p>=U&&p<=U+P){const N=Math.floor((m-A.x)/(R+C));N>=0&&N<3&&(a=N,N===xr[r].answer&&o++,M())}return}for(const C of vi)if(Math.hypot(m-(A.x+C.x*A.w),p-(A.y+C.y*A.h))<18){!f||f&&g?(f=C.id,g=null):C.id!==f&&(g=C.id),b();return}});const _=F("div");t.appendChild(_);const E=F("div",{class:"ctl-group"});t.appendChild(E);let u=null;function w(){E.innerHTML="",Ht(E,"四道题换着练：先判断要解决什么问题，再选图。"),Ht(E,`当前第 ${r+1} 题，已答对 ${o} 题。`)}function S(){E.innerHTML="",u=ie(E,[{key:"len",label:"路线长度",value:"—"},{key:"dir",label:"大致方向",value:"—"},{key:"time",label:"步行时间",value:"—"}]),Is(E,vi.map(m=>({label:m.name,onClick:()=>{!f||f&&g?(f=m.id,g=null):m.id!==f&&(g=m.id),b()}}))),Ae(E,{options:[{v:"road",label:"道路"},{v:"terrain",label:"地形"},{v:"monitor",label:"监测"}],value:c,label:"图层",onChange:m=>{c=m,b()}});const d=F("div",{class:"chip-row"}),v=F("button",{class:"chip",type:"button",text:"清除路线"});v.addEventListener("click",()=>{f=null,g=null,u==null||u.set("len","—"),u==null||u.set("dir","—"),u==null||u.set("time","—"),b()}),d.appendChild(v),E.appendChild(d),Ht(E,"底图为原创数字地图示意，不接入任何商业地图平台。")}return Ae(_,{options:[{v:"quiz",label:"选对地图"},{v:"digital",label:"数字地图"}],value:"quiz",onChange:d=>{s=d,a=-1,s==="quiz"?(w(),M()):(S(),b())}}),w(),M(),()=>e.destroy()}},_m={id:"campus",chapterId:"campus",kicker:"跨学科主题学习",title:"美化校园",page:41,headings:["了解校园绿地","调查校园植物","提出改进方案"],intro:"把地图用在身边：先量一量校园的绿地，再调查植物，最后为校园画一张改进设计图。",points:[{h:"第一步",t:"在校园平面图上找出绿地，按比例尺估算各类绿地的面积，算出绿地率。"},{h:"第二步",t:"调查校园植物：按乔木、灌木、草本分类，记录数量与分布，看看哪里多、哪里少。"},{h:"第三步",t:"提出改进方案：指出绿化偏少或分布不合理的地方，在图上补绿，并写几句设计说明。"},{h:"方法",t:"用比例尺把图上面积换算成实地面积；用图例、方位和距离把设计表达清楚。"}],figure:{slot:"campus/school-plan",page:41,caption:"校园平面图（跨学科主题学习「美化校园」）"},extend:["真实调查可以用手机定位记录每棵乔木的位置，再导入地图软件生成分布图；注意不要采摘或破坏植物。","绿地率只是指标之一，还要考虑遮阴、排水、生物多样性和日常使用是否方便。"],hint:"把「面积」落到比例尺上：图上 1 厘米代表实地 20 米，学生就能算出自己量的小块绿地有多大。",build(i,t){const e=ze(i),n=F("div",{class:"stage-caption",text:"第一步：点一点校园里的绿地，按比例尺估算面积。"});i.appendChild(n);let s=0,r=[],a="乔木",o=[],c=[],f=!1;const g=d=>d.w*d.h*Zt.widthM*Zt.heightM;function y(){const d=e.w<560?wn(e.w,e.h,.44):wn(e.w,e.h,.3);e.clear("#f6eedd");const v=e.ctx;Sh(v,d,{});const m=U=>d.x+U*d.w,p=U=>d.y+U*d.h;s===0&&Zt.green.forEach((U,N)=>{const D=r.includes(N);v.fillStyle=D?"rgba(47,111,106,.22)":"rgba(255,255,255,0)",yt(v,m(U.x),p(U.y),U.w*d.w,U.h*d.h,8),v.fill(),D&&(v.strokeStyle=ce.teal,v.lineWidth=1.8,v.stroke(),at(v,9.5,700),v.fillStyle="#1f514d",v.textAlign="center",v.fillText(`${Math.round(g(U)).toLocaleString()} m²`,m(U.x+U.w/2),p(U.y)-6),v.textAlign="left")});for(const U of c)v.fillStyle="rgba(127,154,106,.55)",yt(v,m(U.x),p(U.y),U.w*d.w,U.h*d.h,6),v.fill(),v.strokeStyle="#5f7a4c",v.lineWidth=1.2,v.stroke();for(const U of o){const N=m(U.x),D=p(U.y);U.kind==="乔木"?(v.fillStyle="#4f7048",v.beginPath(),v.arc(N,D,6,0,Math.PI*2),v.fill(),v.strokeStyle="rgba(40,70,35,.6)",v.lineWidth=1,v.stroke()):U.kind==="灌木"?(v.fillStyle="#7f9a6a",v.beginPath(),v.arc(N,D,4.2,0,Math.PI*2),v.fill()):(v.fillStyle="#b3c39a",v.beginPath(),v.arc(N,D,2.6,0,Math.PI*2),v.fill())}if(s===2){const D=d.x+d.w-128-10,O=d.y+10;v.fillStyle="rgba(255,251,241,.92)",yt(v,D,O,128,74,6),v.fill(),v.strokeStyle="rgba(140,115,80,.35)",v.stroke(),at(v,9.5,700),v.fillStyle="#5b5040",v.fillText("设计图例",D+8,O+14),[["#7f9a6a","新增绿地"],["#4f7048","乔木"],["#c2714f","指北针"]].forEach(([V,X],Q)=>{v.fillStyle=V,v.fillRect(D+8,O+24+Q*15,11,8),at(v,9,400),v.fillStyle="#5b5142",v.fillText(X,D+25,O+32+Q*15)}),at(v,8.5,500),v.fillStyle="#8a7c63",v.fillText("比例尺 1:2000",D+8,O+70)}Rr(v,d.x+d.w-30,d.y+d.h-34,0,"北");const A=Zt.green.reduce((U,N)=>U+g(N),0),C=Zt.widthM*Zt.heightM,R=r.reduce((U,N)=>U+g(Zt.green[N]),0),P=c.reduce((U,N)=>U+N.w*N.h*C,0);s===0?(n.textContent=r.length===0?"第一步：点一点校园里的绿地，按比例尺估算面积（图幅约 800 米 × 560 米）。":`已选 ${r.length} 块绿地，合计约 ${Math.round(R).toLocaleString()} 平方米；全校绿地率约 ${((A+P)/C*100).toFixed(1)}%。`,T==null||T.set("sel",`${r.length} 块`),T==null||T.set("area",`${Math.round(R).toLocaleString()} m²`),T==null||T.set("rate",`${(A/C*100).toFixed(1)}%`)):s===1?n.textContent="第二步：选一种植物类型，在图上点一点，记录它长在哪里。":n.textContent=f?"第三步：在图上点一点，补一块绿地；再写几句设计说明。":"第三步：打开「补绿地」，在需要改善的地方点一点，生成设计图。"}e.onFrame=y,e.canvas.addEventListener("pointerup",d=>{const v=e.canvas.getBoundingClientRect(),m=d.clientX-v.left,p=d.clientY-v.top,A=e.w<560?wn(e.w,e.h,.44):wn(e.w,e.h,.3),C=(m-A.x)/A.w,R=(p-A.y)/A.h;C<0||C>1||R<0||R>1||(s===0?(Zt.green.forEach((P,U)=>{C>=P.x&&C<=P.x+P.w&&R>=P.y&&R<=P.y+P.h&&(r=r.includes(U)?r.filter(N=>N!==U):[...r,U])}),y(),l()):s===1?(o.push({x:C,y:R,kind:a}),y(),_()):f&&(c.push({x:Math.max(.02,Math.min(.9,C-.035)),y:Math.max(.02,Math.min(.9,R-.025)),w:.07,h:.05}),y(),E()))});const x=F("div");t.appendChild(x);const M=F("div",{class:"ctl-group"});t.appendChild(M);let T=null,b=null,h=null;function l(){if(!T)return;const d=Zt.green.reduce((p,A)=>p+g(A),0),v=Zt.widthM*Zt.heightM,m=r.reduce((p,A)=>p+g(Zt.green[A]),0);T.set("sel",`${r.length} 块`),T.set("area",`${Math.round(m).toLocaleString()} m²`),T.set("rate",`${(d/v*100).toFixed(1)}%`)}function _(){if(!b)return;const d=v=>o.filter(m=>m.kind===v).length;b.set("tree",`${d("乔木")} 棵`),b.set("shrub",`${d("灌木")} 丛`),b.set("grass",`${d("草本")} 处`)}function E(){if(!h)return;const d=Zt.widthM*Zt.heightM,v=Zt.green.reduce((p,A)=>p+g(A),0),m=c.reduce((p,A)=>p+A.w*A.h*d,0);h.set("p",`${c.length} 块`),h.set("a",`${Math.round(m).toLocaleString()} m²`),h.set("r",`${((v+m)/d*100).toFixed(1)}%`)}function u(){if(M.innerHTML="",T=null,b=null,h=null,s===0)T=ie(M,[{key:"sel",label:"已选绿地",value:"0 块"},{key:"area",label:"估算面积",value:"0 m²"},{key:"rate",label:"全校绿地率",value:"11.2%"}]),Ht(M,"校园总用地约 800 × 560 米。绿地面积按图上形状估算，属教学演示。"),l();else if(s===1){Is(M,[{label:"乔木",on:a==="乔木",onClick:()=>w("乔木")},{label:"灌木",on:a==="灌木",onClick:()=>w("灌木")},{label:"草本",on:a==="草本",onClick:()=>w("草本")}]),b=ie(M,[{key:"tree",label:"乔木",value:"0 棵"},{key:"shrub",label:"灌木",value:"0 丛"},{key:"grass",label:"草本",value:"0 处"}]);const d=F("button",{class:"chip",type:"button",text:"清空记录"});d.addEventListener("click",()=>{o=[],y(),_()}),M.appendChild(F("div",{class:"chip-row"},d)),Ht(M,"点图记录植物位置：乔木用大圆点、灌木用中圆点、草本用小圆点表示。")}else{const d=F("div",{class:"chip-row"}),v=F("button",{class:`chip${f?" on":""}`,type:"button",text:"补绿地"});v.addEventListener("click",()=>{f=!f,v.classList.toggle("on",f),y()});const m=F("button",{class:"chip",type:"button",text:"清空新增"});m.addEventListener("click",()=>{c=[],y(),E()}),d.append(v,m),M.appendChild(d),h=ie(M,[{key:"p",label:"新增绿地",value:"0 块"},{key:"a",label:"新增面积",value:"0 m²"},{key:"r",label:"绿地率",value:"11.2%"}]);const p=F("button",{class:"btn solid",type:"button",text:"保存设计图（PNG）"});p.addEventListener("click",()=>S()),M.appendChild(p),Ht(M,"设计图含方位、比例尺与图例；导出后可以打印或放进小组汇报。"),E()}}function w(d){a=d,u(),y()}function S(){const d=document.createElement("canvas");d.width=1240,d.height=920;const v=d.getContext("2d");v.fillStyle="#f8f1e1",v.fillRect(0,0,d.width,d.height),v.strokeStyle="rgba(150,125,85,.4)",v.lineWidth=2,v.strokeRect(24,24,d.width-48,d.height-48),at(v,26,700,!0),v.fillStyle="#2f2b26",v.fillText("晨光中学校园绿化设计图",56,82),at(v,12.5,500),v.fillStyle="#7a6c58",v.fillText("七年级地理 · 跨学科主题学习「美化校园」· 教学演示",56,106);const m=820,p=m*(e.canvas.height/e.canvas.width);v.drawImage(e.canvas,56,132,m,p),v.strokeStyle="rgba(150,125,85,.5)",v.lineWidth=1,v.strokeRect(56,132,m,p);const A=900;at(v,15,700,!0),v.fillStyle="#2f2b26",v.fillText("设计说明",A,152),at(v,11.5,500),v.fillStyle="#5b5142",["1. 校园绿地分布不均，西侧林地集中，","   教学区南侧缺少成片绿地。","2. 在中心绿地与教学楼之间补植乔木，","   形成遮阴带，夏季更凉爽。","3. 沿主路补种灌木与草本，丰富层次，","   也减少地表径流。","4. 保留荷塘与原有大树，不随意移栽。"].forEach((O,G)=>v.fillText(O,A,182+G*21)),at(v,10,500),v.fillStyle="#8a7c63",v.fillText(`新增绿地 ${c.length} 块`,A,360);const R=Zt.widthM*Zt.heightM,P=Zt.green.reduce((O,G)=>O+g(G),0),U=c.reduce((O,G)=>O+G.w*G.h*R,0);v.fillText(`绿地率 ${((P+U)/R*100).toFixed(1)}%`,A,380),v.fillText("方位：上北下南",A,400),v.fillText("比例尺：1:2000",A,420),at(v,9.5,400),v.fillStyle="#9a8d7b",v.fillText("本图为教学演示中的练习，不是真实校园规划。",56,d.height-40);const N=d.toDataURL("image/png"),D=document.createElement("a");D.href=N,D.download="晨光中学-校园绿化设计图.png",D.click()}return Ae(x,{options:[{v:"0",label:"① 绿地"},{v:"1",label:"② 植物"},{v:"2",label:"③ 方案"}],value:"0",onChange:d=>{s=Number(d),r=[],f=!1,u(),y()}}),u(),y(),()=>e.destroy()}},ei=[{id:"asia",name:"亚洲",area:4400,rank:1,fact:"面积最大的大洲，跨寒、温、热三带，地形中间高、四周低。",color:14268810,mask:[[26,80],[180,80],[180,8],[150,8],[128,-10],[100,-10],[96,22],[60,25],[44,40],[26,40]]},{id:"africa",name:"非洲",area:3e3,rank:2,fact:"第二大洲，赤道穿过中部，有世界最大的沙漠——撒哈拉沙漠。",color:14202252,mask:[[-20,37],[52,37],[52,10],[40,-5],[40,-36],[-20,-36]]},{id:"namerica",name:"北美洲",area:2400,rank:3,fact:"西部有高大的落基山脉，中部是平原，东部是低缓的山地和高原。",color:13878170,mask:[[-170,75],[-50,75],[-50,8],[-82,8],[-100,15],[-118,30],[-130,55],[-170,60]]},{id:"samerica",name:"南美洲",area:1800,rank:4,fact:"西部有纵贯南北的安第斯山脉，东部平原和高原相间分布。",color:13482381,mask:[[-82,13],[-35,13],[-35,-56],[-70,-56],[-82,-10]]},{id:"antarctica",name:"南极洲",area:1400,rank:5,fact:"纬度最高、平均海拔最高的大洲，终年严寒，被冰雪覆盖。",color:15133156,mask:[[-180,-60],[180,-60],[180,-90],[-180,-90]]},{id:"europe",name:"欧洲",area:1e3,rank:6,fact:"海岸线曲折，平原面积广，温带海洋性气候分布典型。",color:14141088,mask:[[-12,72],[45,72],[45,40],[28,40],[26,36],[-12,36]]},{id:"oceania",name:"大洋洲",area:900,rank:7,fact:"面积最小的大洲，由澳大利亚大陆和众多岛屿组成。",color:13615258,mask:[[110,-8],[180,-8],[180,-48],[110,-48]]}],vm=[{name:"太平洋",fact:"面积最大、最深的大洋，周围火山地震带密集。",rank:1},{name:"大西洋",fact:"第二大洋，呈「S」形，两岸轮廓大致可以拼合。",rank:2},{name:"印度洋",fact:"第三大洋，大部分位于热带。",rank:3},{name:"北冰洋",fact:"面积最小、最浅、最冷的大洋，大部分被海冰覆盖。",rank:4}],xm=[{name:"北冰洋",box:[-180,66,180,90]},{name:"太平洋",box:[-180,-60,-70,66]},{name:"太平洋",box:[120,-60,180,66]},{name:"大西洋",box:[-70,-60,20,66]},{name:"印度洋",box:[20,-60,120,30]}];function ym(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){const[a,o]=i[s],[c,f]=i[r];o>e!=f>e&&t<(c-a)*(e-o)/(f-o+1e-9)+a&&(n=!n)}return n}function wc(i,t){var e;return(e=ei.find(n=>ym(n.mask,i,t)))!=null?e:null}function Ec(i,t){var e,n;return(n=(e=xm.find(s=>i>=s.box[0]&&i<=s.box[2]&&t>=s.box[1]&&t<=s.box[3]))==null?void 0:e.name)!=null?n:null}function Tc(i,t,e){const s=document.createElement("canvas");s.width=1024,s.height=1024/2;const r=s.getContext("2d"),a=s.width,o=s.height,c=e==="land"?"#efe4cd":e==="ocean"?"#6f9fa3":ce.sea,f=e==="ocean"?"#e7dbc2":ce.land;if(r.fillStyle=c,r.fillRect(0,0,a,o),e!=="land"){r.fillStyle="rgba(255,255,255,.06)";for(let y=0;y<40;y++)r.beginPath(),r.ellipse(Math.random()*a,Math.random()*o,30+Math.random()*60,8+Math.random()*10,0,0,Math.PI*2),r.fill()}r.fillStyle=f,r.strokeStyle="rgba(105,90,62,.55)",r.lineWidth=1.4;for(const y of Ds)r.beginPath(),y.forEach(([x,M],T)=>{const b=(x+180)/360*a,h=(90-M)/180*o;T===0?r.moveTo(b,h):r.lineTo(b,h)}),r.closePath(),r.fill(),r.stroke();if(t){r.save(),r.beginPath(),t.mask.forEach(([y,x],M)=>{const T=(y+180)/360*a,b=(90-x)/180*o;M===0?r.moveTo(T,b):r.lineTo(T,b)}),r.closePath(),r.clip(),r.fillStyle="rgba(217,164,65,.55)";for(const y of Ds)r.beginPath(),y.forEach(([x,M],T)=>{const b=(x+180)/360*a,h=(90-M)/180*o;T===0?r.moveTo(b,h):r.lineTo(b,h)}),r.closePath(),r.fill();r.restore(),r.strokeStyle="#b98a2f",r.lineWidth=2,r.beginPath(),t.mask.forEach(([y,x],M)=>{const T=(y+180)/360*a,b=(90-x)/180*o;M===0?r.moveTo(T,b):r.lineTo(T,b)}),r.closePath(),r.stroke()}const g=new ks(s);return g.colorSpace=Ue,g.anisotropy=4,g}const Mm={id:"ch3-1",chapterId:"ch3",kicker:"第三章 · 第一节",title:"大洲和大洋",page:44,headings:["海陆分布","七大洲","四大洋"],intro:"地球表面七分是海洋、三分是陆地。海洋连成一体，陆地被分成几块大的和许多小的。",points:[{h:"海陆分布",t:"海洋约占 71%，陆地约占 29%，常说「七分海洋、三分陆地」（约数）。海洋连成一体，陆地被分成若干大块。"},{h:"七大洲",t:"亚洲、非洲、北美洲、南美洲、南极洲、欧洲、大洋洲；面积由大到小，亚洲最大，大洋洲最小。"},{h:"四大洋",t:"太平洋、大西洋、印度洋、北冰洋；太平洋最大最深，北冰洋最小最浅。"},{h:"海陆概念",t:"大陆是面积广大的陆地，岛屿是四面环水的陆地，半岛是伸入海洋、三面环水的陆地。"}],figure:{slot:"ch3-1/world-ocean-land",page:45,caption:"世界海陆分布（七大洲与四大洋）"},extend:["人们把地球称为「蓝色星球」，因为从太空看，海洋占了大部分面积；海水约占总水量的 96.5%。"],hint:"先让学生在世界地图上用手指「摸」一遍海岸线，再问「哪块陆地最大、哪片海洋最深」，比背名称有效。",build(i,t){const e=F("div",{class:"substage"});i.appendChild(e);const n=Ln(e,{fov:36,dist:9.2,minDist:5,maxDist:14,autoRotate:.1});n.rig.pitch=.2;const s=Ne(i,"拖动地球，点亮一个大洲或一片大洋，看看它在世界上的位置。"),r=$n(1.9),a=new Te({roughness:.95,metalness:0});r.material=a,n.root.add(r);let o="both",c=null,f=Tc(1,null,"both");a.map=f,a.needsUpdate=!0;const g=ie(t,[{key:"name",label:"点选结果",value:"试试点地球"},{key:"type",label:"类型",value:"大洲 / 大洋"},{key:"data",label:"面积",value:"—"}]),y=()=>{const m=a.map;f=Tc(1,c,o),a.map=f,a.needsUpdate=!0,m==null||m.dispose()},x=new el,M=m=>{const p=n.canvas.getBoundingClientRect(),A=(m.clientX-p.left)/p.width*2-1,C=-((m.clientY-p.top)/p.height)*2+1;x.setFromCamera(new Xt(A,C),n.camera);const R=x.intersectObject(r)[0];if(!R)return;const P=r.worldToLocal(R.point.clone()).normalize(),U=Math.asin(P.y)*180/Math.PI;let N=Math.atan2(P.z,-P.x)*180/Math.PI-180;for(;N<-180;)N+=360;for(;N>180;)N-=360;const D=wc(N,U);if(D)c=D,y(),g.set("name",D.name),g.set("type","大洲"),g.set("data",`${D.area} 万 km² · 第 ${D.rank} 大`),s.set(`${D.name}：${D.fact}`);else{const O=Ec(N,U);if(c=null,y(),O){const G=vm.find(V=>V.name===O);g.set("name",G.name),g.set("type","大洋"),g.set("data",`第 ${G.rank} 大`),s.set(`${G.name}：${G.fact}`)}else g.set("name","海洋"),g.set("type","大洋"),g.set("data","—")}};n.canvas.addEventListener("pointerup",M);const T=F("div",{class:"substage",style:{display:"none"}});i.appendChild(T);const b=ze(T),h=ei.map(m=>m.id).sort(()=>Math.random()-.5);let l=null,_={x:0,y:0};const E=new Set;let u=!1;const w=F("div",{class:"stage-caption",text:"把打乱的大洲拖回大致位置；全部归位后，点和海都可以点读。"});T.appendChild(w);function S(){const m=b.h*.52,p=Math.min(b.w-28,m*2),A={x:(b.w-p)/2,y:44,w:p,h:m},C=A.y+A.h+14,R=Math.min(58,b.h-C-96),P=Math.min(76,(b.w-24-6*6)/7);return{map:A,trayY:C,cardW:P,cardH:R}}function d(){const{map:m,trayY:p,cardW:A,cardH:C}=S();b.clear("#f6eedd");const R=b.ctx;R.fillStyle=o==="land"?"#efe4cd":"#cfe0dc",yt(R,m.x,m.y,m.w,m.h,8),R.fill(),R.strokeStyle="rgba(120,100,70,.35)",R.stroke(),R.save(),R.translate(m.x,m.y),R.beginPath(),yt(R,0,0,m.w,m.h,8),R.clip(),R.fillStyle=o==="land"?"#efe4cd":"#cfe0dc",R.fillRect(0,0,m.w,m.h),Ze(R,m.w,m.h,{step:30,color:"rgba(120,135,130,.18)",emphasis:[0,23.5,-23.5,66.5,-66.5]}),sn(R,m.w,m.h,{fill:o==="ocean"?"#e7dbc2":ce.land,stroke:"rgba(105,90,62,.5)"});for(const N of ei){if(!E.has(N.id))continue;R.save(),R.beginPath(),N.mask.forEach(([V,X],Q)=>{const it=Vt(V,X,m.w,m.h);Q===0?R.moveTo(it.x,it.y):R.lineTo(it.x,it.y)}),R.closePath(),R.fillStyle="rgba(217,164,65,.32)",R.fill(),R.strokeStyle="#b98a2f",R.lineWidth=1.2,R.stroke();const D=N.mask.reduce((V,X)=>V+X[0],0)/N.mask.length,O=N.mask.reduce((V,X)=>V+X[1],0)/N.mask.length,G=Vt(D,O,m.w,m.h);R.fillStyle="#7a5a1e",R.font='600 10.5px "PingFang SC","Microsoft YaHei",sans-serif',R.textAlign="center",R.fillText(N.name,G.x,G.y),R.restore()}if(!u)for(const N of ei){if(E.has(N.id))continue;const D=N.mask.reduce((V,X)=>V+X[0],0)/N.mask.length,O=N.mask.reduce((V,X)=>V+X[1],0)/N.mask.length,G=Vt(D,O,m.w,m.h);R.strokeStyle="rgba(150,125,85,.45)",R.setLineDash([4,4]),R.lineWidth=1,R.beginPath(),R.ellipse(G.x,G.y,16,10,0,0,Math.PI*2),R.stroke(),R.setLineDash([])}R.restore();let P=14,U=p;for(const N of h){if(E.has(N)&&!l)continue;const D=ei.find(X=>X.id===N);if(E.has(N))continue;P+A>b.w-12&&(P=14,U+=C+6);const O=l===N,G=O?_.x-A/2:P,V=O?_.y-C/2:U;R.fillStyle=O?"#fffdf6":"rgba(255,253,246,.9)",yt(R,G,V,A,C,6),R.fill(),R.strokeStyle=O?ce.teal:"rgba(140,115,80,.4)",R.lineWidth=O?2:1,R.stroke(),R.fillStyle=`#${D.color.toString(16).padStart(6,"0")}`,yt(R,G+6,V+6,A-12,C*.34,3),R.fill(),R.fillStyle="#4a4236",R.font='600 10.5px "PingFang SC","Microsoft YaHei",sans-serif',R.textAlign="center",R.fillText(D.name,G+A/2,V+C-10),P+=A+6}u&&(R.fillStyle="rgba(47,111,106,.9)",yt(R,m.x+10,m.y+m.h-30,132,22,5),R.fill(),R.fillStyle="#fffdf6",R.font='600 10.5px "PingFang SC","Microsoft YaHei",sans-serif',R.textAlign="center",R.fillText("已全部归位 · 点图读名称",m.x+76,m.y+m.h-15))}b.onFrame=d,b.canvas.addEventListener("pointerdown",m=>{const p=b.canvas.getBoundingClientRect(),A=m.clientX-p.left,C=m.clientY-p.top,{trayY:R,cardW:P,cardH:U}=S();let N=14,D=R;for(const O of h)if(!E.has(O)){if(N+P>b.w-12&&(N=14,D+=U+6),A>=N&&A<=N+P&&C>=D&&C<=D+U){l=O,_={x:A,y:C},b.canvas.setPointerCapture(m.pointerId),d();return}N+=P+6}}),b.canvas.addEventListener("pointermove",m=>{if(!l)return;const p=b.canvas.getBoundingClientRect();_={x:m.clientX-p.left,y:m.clientY-p.top},d()}),b.canvas.addEventListener("pointerup",m=>{if(!l){if(u){const X=b.canvas.getBoundingClientRect(),{map:Q}=S(),it=m.clientX-X.left,Z=m.clientY-X.top;if(it>Q.x&&it<Q.x+Q.w&&Z>Q.y&&Z<Q.y+Q.h){const st=(it-Q.x)/Q.w*360-180,k=90-(Z-Q.y)/Q.h*180,$=wc(st,k);if($)Ke(T,$.name,1400);else{const tt=Ec(st,k);tt&&Ke(T,tt,1400)}}}return}const p=b.canvas.getBoundingClientRect(),{map:A}=S(),C=m.clientX-p.left,R=m.clientY-p.top,P=ei.find(X=>X.id===l),U=P.mask.reduce((X,Q)=>X+Q[0],0)/P.mask.length,N=P.mask.reduce((X,Q)=>X+Q[1],0)/P.mask.length,D=Vt(U,N,A.w,A.h),O=A.x+D.x,G=A.y+D.y;C>A.x&&C<A.x+A.w&&R>A.y&&R<A.y+A.h&&Math.hypot(C-O,R-G)<55&&(E.add(l),E.size===ei.length?(u=!0,w.textContent="七大洲都归位了！现在点图上任意位置，读出大洲或大洋的名称。"):w.textContent=`${P.name} 归位，还剩 ${ei.length-E.size} 个大洲。`),l=null,d()}),Ae(t,{options:[{v:"globe",label:"3D 地球"},{v:"puzzle",label:"拼世界"}],value:"globe",onChange:m=>{const p=m==="globe";e.style.display=p?"":"none",T.style.display=p?"none":"",s.style.display=p?"":"none",p||(b.resize(),d())}});const v=F("div",{class:"chip-row"});for(const[m,p]of[["both","海陆一起"],["land","只看陆地"],["ocean","只看海洋"]]){const A=F("button",{class:`chip${m==="both"?" on":""}`,type:"button",text:p});A.addEventListener("click",()=>{o=m,v.querySelectorAll(".chip").forEach(C=>C.classList.remove("on")),A.classList.add("on"),y(),d()}),v.appendChild(A)}return t.appendChild(v),Ht(t,"海陆比例是约数；大洲范围与面积用于示意，边界不作判定。"),hn(()=>n.canvas.removeEventListener("pointerup",M),()=>n.dispose(),()=>b.destroy())}},Sm=[{key:"山地",h:"海拔较高（多在 500 米以上），峰峦起伏、坡度较陡，相对高度大。",ex:"喜马拉雅山脉、落基山脉"},{key:"高原",h:"海拔较高（多在 500 米以上），顶面较平坦，边缘陡峻，面积广大。",ex:"青藏高原、巴西高原"},{key:"丘陵",h:"海拔较低（一般在 500 米以下），起伏和缓，坡度和缓。",ex:"东南丘陵"},{key:"平原",h:"海拔很低（一般在 200 米以下），地面平坦广阔。",ex:"亚马孙平原、东北平原"},{key:"盆地",h:"四周高、中间低，周围常有山地或高原环绕。",ex:"四川盆地、刚果盆地"}],Ms=[{name:"大陆架",depth:-180,d:"大陆向海洋自然延伸的部分，水深一般不超过 200 米，渔业资源丰富。"},{name:"大陆坡",depth:-1600,d:"大陆架外缘坡度明显变陡的斜坡。"},{name:"海沟",depth:-8800,d:"海底狭长而深凹的凹地，是海洋最深的地方。"},{name:"洋盆",depth:-4600,d:"海洋底部广阔的盆地，地形相对平坦。"},{name:"洋中脊",depth:-2600,d:"大洋中部绵延的海底山脉，板块在这里张裂。"}],bm={id:"ch3-2",chapterId:"ch3",kicker:"第三章 · 第二节",title:"世界的地形",page:52,headings:["陆地地形","海底地形"],intro:"陆地上有高山、高原、丘陵、平原和盆地；海面之下，也有大陆架、大陆坡、海沟、洋盆和洋中脊。",points:[{h:"高低起伏",t:"地球表面高低起伏很大：珠穆朗玛峰海拔 8848.86 米，马里亚纳海沟最深处超过 11000 米。"},{h:"五种陆地地形",t:"山地、高原、丘陵、平原、盆地，形态不同，分布也不同。"},{h:"山脉呈带状",t:"许多高大山脉呈带状延伸，如喜马拉雅山脉、阿尔卑斯山脉、落基山脉、安第斯山脉。"},{h:"世界之最",t:"青藏高原是海拔最高的大高原，巴西高原是面积最大的高原，亚马孙平原是面积最大的平原。"},{h:"海底地形",t:"从海岸到大洋中部，依次出现大陆架、大陆坡、海沟、洋盆、洋中脊等。"}],figure:{slot:"ch3-2/world-relief",page:53,caption:"世界地形图（分层设色）与主要山脉、高原、平原"},extend:["2020 年，中国与尼泊尔共同宣布珠穆朗玛峰最新高程为 8848.86 米（课本多用 8844.43 米或 8848.86 米，以教材版本为准）。","「奋斗者」号载人潜水器 2020 年在马里亚纳海沟坐底 10909 米，这是课本之后的新进展。"],hint:"把「山高」和「海深」放在同一张剖面上：从珠峰顶到海沟底，落差接近 20 千米。",build(i,t){const e=F("div",{class:"substage"});i.appendChild(e);const n=Ln(e,{fov:40,dist:22.5,minDist:12,maxDist:34,autoRotate:.06});n.rig.pitch=.3;const s=Ne(i,"点一座地形模型：看看它的形态特征，再对照课本的五种陆地地形。"),r=[],a=[];[{key:"山地",build:wm},{key:"高原",build:Em},{key:"丘陵",build:Tm},{key:"平原",build:Am},{key:"盆地",build:Cm}].forEach((p,A)=>{const C=new Yt;p.build(C),C.position.x=-6+A*3,n.root.add(C);const R=be(p.key,{size:.52,bg:"rgba(255,252,243,.92)",color:"#4a4236"});R.position.set(-6+A*3,[2.95,2.15,1.35,1.2,1.62][A],0),n.root.add(R),a.push({key:p.key,g:C,label:R}),C.traverse(P=>{P.isMesh&&(P.userData.pick=p.key,r.push(P))})});const c=new mt(new le(17,.25,4.4),kt(15129021));c.position.y=-.12,n.root.add(c);const f=F("div",{class:"substage",style:{display:"none"}});i.appendChild(f);const g=ze(f),y=F("div",{class:"stage-caption",text:"分层设色：绿色低、黄色较高、褐色最高。点一处山脉或平原。"});f.appendChild(y);const x=[{name:"喜马拉雅山脉",lon:84,lat:29,type:"山脉",d:"世界最高的山脉，主峰珠穆朗玛峰 8848.86 米。",color:"#8a5a3f"},{name:"青藏高原",lon:88,lat:33,type:"高原",d:"世界海拔最高的大高原，被称为「世界屋脊」。",color:"#a9714f"},{name:"阿尔卑斯山脉",lon:10,lat:46,type:"山脉",d:"欧洲南部的年轻褶皱山脉，山峰陡峻。",color:"#8a5a3f"},{name:"落基山脉",lon:-113,lat:45,type:"山脉",d:"北美洲西部高大的山脉，呈西北—东南走向。",color:"#8a5a3f"},{name:"安第斯山脉",lon:-70,lat:-20,type:"山脉",d:"世界最长的山脉，纵贯南美洲西部。",color:"#8a5a3f"},{name:"亚马孙平原",lon:-62,lat:-4,type:"平原",d:"世界面积最大的平原，地势低平，热带雨林广布。",color:"#6f8a5e"},{name:"巴西高原",lon:-50,lat:-12,type:"高原",d:"世界面积最大的高原，地势起伏和缓。",color:"#b08a5e"},{name:"东欧平原",lon:40,lat:55,type:"平原",d:"欧洲东部广阔的平原，地势低平。",color:"#6f8a5e"}];function M(){g.clear("#f6eedd");const p=g.ctx,A=Math.max(120,g.w-24),C=Math.min(Math.max(120,g.h-120),A/2),R=12,P=46;p.save(),p.fillStyle="#cfe0dc",yt(p,R,P,A,C,8),p.fill(),p.beginPath(),yt(p,R,P,A,C,8),p.clip(),p.translate(R,P),Ze(p,A,C,{step:30,color:"rgba(120,135,130,.18)"}),sn(p,A,C,{fill:"#cbd6a9",stroke:"rgba(105,90,62,.4)"});for(const O of x){const G=Vt(O.lon,O.lat,A,C),V=p.createRadialGradient(G.x,G.y,0,G.x,G.y,O.type==="山脉"?40:55);V.addColorStop(0,`${O.color}cc`),V.addColorStop(1,`${O.color}00`),p.fillStyle=V,p.beginPath(),p.ellipse(G.x,G.y,O.type==="山脉"?42:55,O.type==="山脉"?16:34,0,0,Math.PI*2),p.fill()}for(const O of x){const G=Vt(O.lon,O.lat,A,C);p.beginPath(),p.arc(G.x,G.y,4,0,Math.PI*2),p.fillStyle="#fffdf6",p.fill(),p.strokeStyle="#8a5a3f",p.lineWidth=1.4,p.stroke(),at(p,9,600),p.fillStyle="#4a3b2c",p.textAlign="center",p.fillText(O.name,G.x,G.y-9)}p.restore();const U=12,N=P+C+10,D=[["#cbd6a9","平原、低地"],["#d9c58e","丘陵、高原"],["#a9714f","高山、高原"],["#cfe0dc","海洋"]];p.fillStyle="rgba(255,251,241,.9)",yt(p,U,N,A,34,6),p.fill(),D.forEach(([O,G],V)=>{const X=U+10+V*(A/4);p.fillStyle=O,p.fillRect(X,N+10,12,9),at(p,9,500),p.fillStyle="#5b5142",p.fillText(G,X+17,N+18)}),p.fillStyle="#8a7c63",at(p,9,500),p.fillText("分层设色为示意，坡度与高度经过夸张",U+4,N+32)}g.onFrame=M;const T=F("div",{class:"substage",style:{display:"none"}});i.appendChild(T);const b=ze(T),h=F("div",{class:"stage-caption",text:"点选海底地形部位，或拖动小潜艇下潜，读出深度。"});T.appendChild(h);let l=.5,_=2;function E(){b.clear("#f6eedd");const p=b.ctx,A=Math.max(120,b.w-24),C=Math.min(Math.max(120,b.h-140),300),R=12,P=54,U=11e3,N=Z=>P+Math.abs(Z)/U*C,D=Z=>R+Z*A,O=p.createLinearGradient(0,P,0,P+C);O.addColorStop(0,"#bcd7d9"),O.addColorStop(.5,"#7fa9ab"),O.addColorStop(1,"#3f6272"),p.fillStyle=O,yt(p,R,P,A,C,6),p.fill();const G=[[0,-80],[.12,-160],[.18,-220],[.24,-1500],[.33,-2600],[.38,-7600],[.43,-9200],[.47,-8600],[.52,-4800],[.62,-4400],[.7,-3e3],[.74,-2300],[.8,-3200],[.88,-4600],[1,-4800]];p.beginPath(),p.moveTo(D(0),N(0)),G.forEach(([Z,st])=>p.lineTo(D(Z),N(st))),p.lineTo(D(1),N(0)),p.closePath(),p.fillStyle="#c9b18c",p.fill(),p.strokeStyle="#8a6a45",p.lineWidth=1.4,p.beginPath(),G.forEach(([Z,st],k)=>k===0?p.moveTo(D(Z),N(st)):p.lineTo(D(Z),N(st))),p.stroke(),p.strokeStyle="rgba(255,255,255,.18)",at(p,8.5,500),p.fillStyle="rgba(255,255,255,.8)";for(let Z=0;Z<=1e4;Z+=2e3)p.beginPath(),p.moveTo(R,N(Z)),p.lineTo(R+A,N(Z)),p.stroke(),p.fillText(`${Z}m`,R+4,N(Z)-3);const V=[{t:.1,d:-120,name:"大陆架"},{t:.26,d:-1800,name:"大陆坡"},{t:.42,d:-8200,name:"海沟"},{t:.56,d:-4300,name:"洋盆"},{t:.74,d:-2500,name:"洋中脊"}];V.forEach((Z,st)=>{const k=D(Z.t),$=N(Z.d);p.beginPath(),p.arc(k,$,st===_?7:5,0,Math.PI*2),p.fillStyle=st===_?"#d9a441":"rgba(255,253,246,.85)",p.fill(),p.strokeStyle="#8a5a3f",p.lineWidth=1.2,p.stroke(),at(p,9.5,600),p.fillStyle="#fffdf6",p.strokeStyle="rgba(40,50,55,.45)",p.lineWidth=3,p.textAlign="center",p.strokeText(Z.name,k,$-12),p.fillText(Z.name,k,$-12)});const X=D(l),Q=N(-l*1e4+300);p.save(),p.translate(X,Q),p.fillStyle="#d9a441",yt(p,-14,-6,28,12,6),p.fill(),p.fillStyle="#8a6a22",p.fillRect(-3,-10,6,5),p.fillStyle="rgba(255,253,246,.85)",p.beginPath(),p.arc(7,0,2.6,0,Math.PI*2),p.fill(),p.restore(),at(p,9,700),p.fillStyle="#fffdf6",p.textAlign="left",p.fillText(`潜深 ${Math.round(l*1e4)} m`,Math.min(X+18,R+A-80),Math.max(Q-10,P+12)),p.fillStyle="rgba(255,253,246,.85)",at(p,9.5,600),p.fillText("← 珠穆朗玛峰 8848.86 m（陆上最高）",R+8,P+C-10),p.textAlign="left",h.textContent=`最深的海沟超过 11000 米，比珠峰的高度还多出约 2 千米。当前：${Math.round(l*1e4)} 米。`;const it=V[_];if(it){const Z=Ms.find(st=>st.name===it.name);Z&&(u==null||u.set("z",`${Z.name}：${Z.d}`))}}b.onFrame=E;let u=null;b.canvas.addEventListener("pointerup",p=>{const A=b.canvas.getBoundingClientRect(),C=p.clientX-A.left,R=p.clientY-A.top,P=Math.max(120,b.w-24),U=Math.min(Math.max(120,b.h-140),300),N=12,D=54;[{t:.1,d:-120,name:"大陆架"},{t:.26,d:-1800,name:"大陆坡"},{t:.42,d:-8200,name:"海沟"},{t:.56,d:-4300,name:"洋盆"},{t:.74,d:-2500,name:"洋中脊"}].forEach((G,V)=>{const X=N+G.t*P,Q=D+Math.abs(G.d)/11e3*U;if(Math.hypot(C-X,R-Q)<22){_=V;const it=Ms.find(Z=>Z.name===G.name);u==null||u.set("z",`${it.name}：${it.d}`),h.textContent=it.d,E()}})});const w=F("div");t.appendChild(w);const S=F("div",{class:"ctl-group"});t.appendChild(S);const d=ie(S,[{key:"f",label:"陆地地形",value:"点一座模型"}]),v=p=>{const A=zs(n,p,r);if(!A)return;const C=Sm.find(R=>R.key===A);C&&(d.set("f",`${C.key}：${C.h} 例：${C.ex}`),s.set(`${C.key}：${C.h}`),a.forEach(R=>R.label.material.opacity=R.key===A?1:.4),Ke(i,C.key,900))};n.canvas.addEventListener("pointerup",v),Ae(w,{options:[{v:"land",label:"陆地地形"},{v:"map",label:"世界地形图"},{v:"sea",label:"海底地形"}],value:"land",onChange:p=>{if(e.style.display=p==="land"?"":"none",f.style.display=p==="map"?"":"none",T.style.display=p==="sea"?"":"none",S.innerHTML="",p==="land")ie(S,[{key:"f",label:"陆地地形",value:"点一座模型"}]),Ht(S,"五种地形按海拔和起伏区分：山地、高原、丘陵、平原、盆地。");else if(p==="map"){ie(S,[{key:"hi",label:"最高",value:"珠峰 8848.86 m"},{key:"lo",label:"最深",value:"马里亚纳海沟 >11000 m"}]);const A=F("div",{class:"chip-row"});for(const C of x.slice(0,6)){const R=F("button",{class:"chip",type:"button",text:C.name});R.addEventListener("click",()=>Ke(f,`${C.name} · ${C.d}`,2600)),A.appendChild(R)}S.appendChild(A),Ht(S,"底图为原创分层设色示意，山脉位置与课本一致；点小圆点读名称。")}else{u=ie(S,[{key:"z",label:"海底部位",value:Ms[0].name}]);const A=F("div",{class:"chip-row"});for(const C of Ms){const R=F("button",{class:"chip",type:"button",text:C.name});R.addEventListener("click",()=>{_=Ms.indexOf(C),u==null||u.set("z",`${C.name}：${C.d} 米`),h.textContent=C.d,E()}),A.appendChild(R)}S.appendChild(A),Ht(S,"拖动小潜艇可以下潜；剖面为示意，不是真实测深数据。")}p==="map"&&M(),p==="sea"&&E()}});let m=!1;return b.canvas.addEventListener("pointerdown",p=>{const A=b.canvas.getBoundingClientRect(),C=p.clientX-A.left,R=p.clientY-A.top,P=Math.max(120,b.w-24),U=Math.min(Math.max(120,b.h-140),300),N=12+l*P,D=54+(l*1e4-300)/11e3*U;Math.hypot(C-N,R-D)<30&&(m=!0)}),b.canvas.addEventListener("pointermove",p=>{if(!m)return;const A=b.canvas.getBoundingClientRect(),C=Math.min(Math.max(120,b.h-140),300),R=p.clientY-A.top-54;l=Math.max(.02,Math.min(1,R/C)),E()}),b.canvas.addEventListener("pointerup",()=>m=!1),hn(()=>n.canvas.removeEventListener("pointerup",v),()=>n.dispose(),()=>g.destroy(),()=>b.destroy())}};function wm(i){const t=[{x:-.7,h:2,r:.85,c:10128758},{x:.15,h:2.5,r:1,c:9273449},{x:.95,h:1.7,r:.8,c:10655102}];for(const e of t){const n=new mt(new vn(e.r,e.h,7),kt(e.c));n.position.set(e.x,e.h/2-.1,0),n.castShadow=!0,i.add(n);const s=new mt(new vn(e.r*.34,e.h*.32,7),kt(15921898));s.position.set(e.x,e.h*.83,0),i.add(s)}}function Em(i){const t=new mt(new nn(1.15,1.35,1.5,7),kt(11569758));t.position.y=.65,t.castShadow=!0;const e=new mt(new nn(1.1,1.1,.12,7),kt(13217919));e.position.y=1.44,i.add(t,e)}function Tm(i){for(let t=0;t<5;t++){const e=.5+Math.random()*.5,n=new mt(new ye(.55+Math.random()*.2,10,7),kt(10203265));n.scale.y=e,n.position.set(-1.1+t*.55,e*.28,Math.sin(t)*.3),n.castShadow=!0,i.add(n)}}function Am(i){const t=new mt(new le(3.2,.16,2.4),kt(11124107));t.position.y=.08,t.receiveShadow=!0,i.add(t);for(let e=0;e<7;e++){const n=new mt(new vn(.1,.26,5),kt(8362602));n.position.set(-1.3+e*.42,.28,e%2?.5:-.4),i.add(n)}}function Cm(i){const t=new mt(new Vr(1.15,.42,6,9),kt(10195064));t.rotation.x=Math.PI/2,t.position.y=.5,t.scale.z=.8;const e=new mt(new nn(.95,.95,.12,16),kt(11124107));e.position.y=.12,i.add(t,e)}const Rm=[{name:"北美洲",color:"#d9c49a",now:[[-168,65],[-150,71],[-110,72],[-80,63],[-55,47],[-72,40],[-82,25],[-100,18],[-115,30],[-130,50]],home:[-28,28]},{name:"南美洲",color:"#cfb483",now:[[-80,10],[-62,12],[-35,5],[-38,-20],[-55,-35],[-70,-52],[-75,-30],[-80,-5]],home:[-30,-12]},{name:"非洲",color:"#d8b98c",now:[[-17,20],[-10,35],[10,37],[35,32],[50,12],[42,-5],[38,-30],[15,-35],[5,-20],[-8,5]],home:[5,2]},{name:"欧洲",color:"#dbc9a3",now:[[-10,36],[-5,58],[10,70],[30,70],[40,55],[40,45],[28,40],[15,38]],home:[22,32]},{name:"亚洲",color:"#d3bd90",now:[[30,45],[60,55],[100,55],[135,50],[150,40],[135,25],[120,20],[105,5],[95,-8],[75,8],[60,25],[45,35]],home:[55,30]},{name:"大洋洲",color:"#cdbb92",now:[[113,-10],[130,-12],[150,-20],[153,-35],[140,-40],[120,-35],[113,-25]],home:[72,-40]},{name:"南极洲",color:"#e6e9e4",now:[[-180,-70],[-120,-72],[-60,-70],[0,-72],[60,-70],[120,-72],[180,-70],[180,-86],[-180,-86]],home:[30,-55]}],Pm=[[[-170,62],[-150,56],[-130,45],[-118,32],[-105,18],[-88,8],[-75,-12],[-72,-35],[-62,-50]],[[165,58],[150,45],[142,35],[130,22],[118,8],[105,-8],[135,-25],[160,-40],[-175,-50]],[[-30,68],[-26,45],[-18,22],[-12,0],[-8,-25],[-15,-48]],[[-10,38],[15,40],[40,36],[65,33],[90,29],[115,26],[135,30]],[[35,16],[35,2],[32,-14],[30,-25]]],Lm=[[-155,20,8],[-122,38,7],[-105,19,8],[-75,-5,8],[-70,-30,8],[-60,-45,7],[140,38,8],[130,32,7],[120,15,8],[105,-6,8],[150,-6,8],[175,-40,7],[25,38,6],[45,35,6],[70,32,7],[95,28,7],[35,5,6],[-20,63,6]],Dm=[{lon:138.7,lat:35.4,name:"富士山"},{lon:-122.2,lat:46.2,name:"圣海伦斯火山"},{lon:14.4,lat:40.8,name:"维苏威火山"},{lon:15,lat:37.7,name:"埃特纳火山"},{lon:120.4,lat:15.1,name:"皮纳图博火山"},{lon:105.4,lat:-6.1,name:"喀拉喀托火山"},{lon:37.3,lat:-3.1,name:"乞力马扎罗山"},{lon:-78.4,lat:-.7,name:"科托帕希火山"},{lon:167.2,lat:-77.5,name:"埃里伯斯火山"},{lon:128.1,lat:42,name:"长白山天池火山"}],Im={id:"ch3-3",chapterId:"ch3",kicker:"第三章 · 第三节",title:"海陆的变迁",page:57,headings:["沧海桑田","板块运动","火山与地震"],intro:"今天的海陆轮廓不是从来就有的。地壳在动，海平面在变，人类活动也在局部改变着海岸。",points:[{h:"沧海桑田",t:"海陆分布不是固定不变的。地壳运动、海平面升降会带来巨大变化，填海造陆等人类活动也会造成局部改变。"},{h:"证据",t:"在喜马拉雅山岩层中发现海洋生物化石，说明这里曾经是海洋；海岸线的变化、地层错动也是证据。"},{h:"板块构造",t:"岩石圈分成若干大板块，板块在不断地运动：张裂处多形成裂谷或新的洋盆，碰撞处多形成山脉、岛弧。"},{h:"火山地震",t:"世界上的火山和地震多分布在板块交界地带，尤其是环太平洋地带和地中海—喜马拉雅地带。"}],figure:{slot:"ch3-3/fossil",page:58,caption:"喜马拉雅山海洋生物化石与海陆变迁的证据"},extend:["板块运动的速度通常只有每年几厘米，和指甲生长的速度差不多；但积累上千万年，就能造出高山和深海。","2022 年汤加海底火山喷发、2023 年土耳其地震都发生在板块交界附近，可作为课堂上的新例子。"],hint:"用两张纸板对推、对拉，学生马上能看懂「碰撞成山、张裂成谷」，再回到地图上找实例。",build(i,t){const e=ze(i),n=Ne(i,"拖动时间滑条，看联合古陆一点点漂成今天的海陆轮廓。");let s="drift",r=0,a="collide",o=!0,c=!0,f=0,g=0;const y=u=>{const w=u.reduce((d,v)=>d+v[0],0)/u.length,S=u.reduce((d,v)=>d+v[1],0)/u.length;return[w,S]};function x(){e.clear("#f6eedd");const u=e.ctx,w=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-120)*2)),S=w/2,d=(e.w-w)/2,v=50+Math.max(0,(e.h-130-S)/2);u.save(),u.fillStyle="#cfe0dc",yt(u,d,v,w,S,8),u.fill(),u.beginPath(),yt(u,d,v,w,S,8),u.clip(),u.translate(d,v),Ze(u,w,S,{step:30,color:"rgba(255,255,255,.22)",emphasis:[0,23.5,-23.5]});for(const m of Rm){const[p,A]=y(m.now),C=m.now.map(([P,U])=>{const N=P+(m.home[0]-p)*.78,D=U+(m.home[1]-A)*.78;return[P+(N-P)*(1-r),U+(D-U)*(1-r)]});u.beginPath(),C.forEach(([P,U],N)=>{const D=Vt(P,U,w,S);N===0?u.moveTo(D.x,D.y):u.lineTo(D.x,D.y)}),u.closePath(),u.fillStyle=m.color,u.globalAlpha=r>.85?.9:.95,u.fill(),u.globalAlpha=1,u.strokeStyle="rgba(105,90,62,.55)",u.lineWidth=1.2,u.stroke();const R=Vt(C[0][0],C[0][1],w,S);r>.55&&(at(u,9,600),u.fillStyle="#4a3b2c",u.textAlign="center",u.fillText(m.name,R.x,R.y-5))}if(r<.4){for(const[m,p]of[[-55,-10],[10,-10],[75,-15],[60,-65]]){const A=Vt(m,p,w,S);u.beginPath(),u.arc(A.x,A.y,3.2,0,Math.PI*2),u.fillStyle="#c2714f",u.fill()}at(u,9,500),u.fillStyle="#fdf9ee",u.textAlign="left",u.fillText("红点：舌羊齿等古生物化石的分布",10,S-12)}u.restore(),at(u,10,600),u.fillStyle="#5b5040",u.textAlign="left",u.fillText(r<.05?"约 2.5 亿年前：联合古陆（示意）":r>.95?"今天：七大洲、四大洋":"大陆在缓慢漂移……",d+2,v-10),n.textContent=r<.05?"约 2.5 亿年前，今天的各大洲连在一起，被称为联合古陆。拖时间滑条，看它慢慢分开。":r>.95?"大陆漂移到现在的位置。海陆轮廓仍在缓慢变化，只是我们一生中很难察觉。":`时间滑条 ${Math.round(r*100)}%：大陆一边分离，一边移动，海洋在中间张开。`}function M(){e.clear("#f6eedd");const u=e.ctx,w=Math.max(180,e.w-28),S=Math.min(e.h-150,300),d=14,v=56;u.save();const m=u.createLinearGradient(0,v,0,v+S);m.addColorStop(0,"#efe2c9"),m.addColorStop(1,"#b08a6a"),u.fillStyle=m,yt(u,d,v,w,S,8),u.fill(),u.clip();const p=d+w/2,A=v+54,C=(Math.sin(f*1.4)*.5+.5)*26;u.fillStyle="rgba(194,113,79,.28)",u.beginPath(),u.moveTo(d,v+S);for(let U=d;U<=d+w;U+=8)u.lineTo(U,A+120+Math.sin(U*.03+f)*8);if(u.lineTo(d+w,v+S),u.closePath(),u.fill(),u.fillStyle="#cbb98f",u.beginPath(),u.moveTo(d,A),u.lineTo(p-(a==="collide"?C:-C),A+(a==="collide"?-C*.5:0)),u.lineTo(p-(a==="collide"?C:-C),v+S),u.lineTo(d,v+S),u.closePath(),u.fill(),u.strokeStyle="#8a6a45",u.lineWidth=1.2,u.stroke(),u.fillStyle="#bfae86",u.beginPath(),u.moveTo(d+w,A),u.lineTo(p+(a==="collide"?C:-C),A+(a==="collide"?-C*.5:0)),u.lineTo(p+(a==="collide"?C:-C),v+S),u.lineTo(d+w,v+S),u.closePath(),u.fill(),u.stroke(),a==="rift"){const U=C*2;u.fillStyle="#c2714f",u.beginPath(),u.ellipse(p,v+S*.62,U*.9+10,S*.32,0,0,Math.PI*2),u.fill(),u.fillStyle="rgba(217,164,65,.55)",u.beginPath(),u.ellipse(p,v+S*.66,U*.55+4,S*.2,0,0,Math.PI*2),u.fill(),u.fillStyle="#8a5a3f",at(u,11,700),u.textAlign="center",u.fillText("裂谷 / 新洋盆",p,A-22),at(u,9.5,500),u.fillText("板块张裂，岩浆上涌",p,A-6)}else u.fillStyle="#a9906c",u.beginPath(),u.moveTo(p-90,A),u.lineTo(p-20,A-40-C*.6),u.lineTo(p+10,A-10),u.lineTo(p+70,A-26-C*.3),u.lineTo(p+100,A),u.closePath(),u.fill(),u.strokeStyle="#7a5a3f",u.stroke(),u.fillStyle="#8a5a3f",at(u,11,700),u.textAlign="center",u.fillText("山脉隆起",p,A-58-C*.5),at(u,9.5,500),u.fillText("板块碰撞，地壳抬升",p,A-42-C*.5);const R=A+26;u.strokeStyle="#3f5b74",u.fillStyle="#3f5b74",u.lineWidth=2.2;const P=a==="collide"?1:-1;for(const U of[-1,1]){const N=p+U*(90+C),D=p+U*(60+C*.4);u.beginPath(),u.moveTo(N,R),u.lineTo(D,R),u.stroke(),u.beginPath(),u.moveTo(D+U*8*P,R),u.lineTo(D,R-6),u.lineTo(D,R+6),u.closePath(),u.fill()}u.restore(),at(u,9.5,500),u.fillStyle="#8a7c63",u.fillText("剖面示意 · 不按真实比例",d,v+S+16),n.textContent=a==="collide"?"板块碰撞：两板块相向挤压，地壳抬升，形成山脉、岛弧，也常伴随地震。":"板块张裂：两板块背向分离，岩浆上涌，形成裂谷或新的洋盆。"}function T(){e.clear("#f6eedd");const u=e.ctx,w=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-120)*2)),S=w/2,d=(e.w-w)/2,v=50+Math.max(0,(e.h-130-S)/2);u.save(),u.fillStyle="#cfe0dc",yt(u,d,v,w,S,8),u.fill(),u.beginPath(),yt(u,d,v,w,S,8),u.clip(),u.translate(d,v),Ze(u,w,S,{step:30,color:"rgba(255,255,255,.2)"}),sn(u,w,S,{fill:"#d5c9a2",stroke:"rgba(105,90,62,.4)"}),u.strokeStyle="rgba(194,113,79,.85)",u.lineWidth=2,u.setLineDash([5,3]);for(const m of Pm)u.beginPath(),m.forEach(([p,A],C)=>{const R=Vt(p,A,w,S);C===0?u.moveTo(R.x,R.y):u.lineTo(R.x,R.y)}),u.stroke();if(u.setLineDash([]),o)for(const[m,p,A]of Lm){const C=Vt(m,p,w,S);u.beginPath(),u.arc(C.x,C.y,2+A*.5,0,Math.PI*2),u.fillStyle="rgba(63,91,116,.75)",u.fill()}if(c)for(const m of Dm){const p=Vt(m.lon,m.lat,w,S);u.beginPath(),u.moveTo(p.x,p.y-5),u.lineTo(p.x+4.4,p.y+3),u.lineTo(p.x-4.4,p.y+3),u.closePath(),u.fillStyle="#c2714f",u.fill()}u.restore(),at(u,9.5,500),u.fillStyle="#8a7c63",u.fillText("▲ 火山　● 地震（震级越大点越大）　虚线：板块边界示意",d,v+S+16),n.textContent="世界上的火山和地震大多沿板块交界分布，尤其是环太平洋地带和地中海—喜马拉雅地带。"}function b(){s==="drift"?x():s==="plate"?M():T()}e.onFrame=b;const h=()=>{s==="plate"&&(f+=.016,M()),g=requestAnimationFrame(h)};g=requestAnimationFrame(h);const l=F("div");t.appendChild(l);const _=F("div",{class:"ctl-group"});t.appendChild(_);function E(){if(_.innerHTML="",s==="drift")xn(_,{label:"时间",min:0,max:100,step:1,value:r*100,format:u=>u<3?"2.5 亿年前":u>97?"今天":`${(2.5*(1-u/100)).toFixed(1)} 亿年前`,onInput:u=>{r=u/100,x()}}),Ht(_,"大陆漂移为示意复原，位置与形状经过简化，不用于地质研究。"),Ht(_,"证据：在喜马拉雅山岩层中发现海洋生物化石，说明这里曾是海洋。");else if(s==="plate")Ae(_,{options:[{v:"collide",label:"板块碰撞"},{v:"rift",label:"板块张裂"}],value:a,onChange:u=>{a=u,M()}}),Ht(_,"碰撞处多形成山脉、岛弧；张裂处多形成裂谷或新的洋盆。动画为示意。");else{const u=F("div",{class:"chip-row"}),w=F("button",{class:`chip${o?" on":""}`,type:"button",text:"地震"});w.addEventListener("click",()=>{o=!o,w.classList.toggle("on",o),T()});const S=F("button",{class:`chip${c?" on":""}`,type:"button",text:"火山"});S.addEventListener("click",()=>{c=!c,S.classList.toggle("on",c),T()}),u.append(w,S),_.appendChild(u),Ht(_,"火山、地震带多沿板块交界分布；点标记可以读名称。")}}return Ae(l,{options:[{v:"drift",label:"大陆漂移"},{v:"plate",label:"板块运动"},{v:"quake",label:"火山地震"}],value:"drift",onChange:u=>{s=u,E(),b()}}),E(),b(),hn(()=>cancelAnimationFrame(g),()=>e.destroy())}},Ac=[{v:"sunny",label:"晴",temp:"26 ℃",wind:"2 级",vis:"20 km"},{v:"cloudy",label:"多云",temp:"24 ℃",wind:"3 级",vis:"15 km"},{v:"overcast",label:"阴",temp:"21 ℃",wind:"3 级",vis:"10 km"},{v:"rain",label:"小雨",temp:"18 ℃",wind:"4 级",vis:"6 km"},{v:"snow",label:"雪",temp:"−3 ℃",wind:"3 级",vis:"4 km"},{v:"wind",label:"大风",temp:"15 ℃",wind:"6 级",vis:"12 km"}],za=[{v:"sunny",label:"晴"},{v:"cloudy",label:"多云"},{v:"overcast",label:"阴"},{v:"rain",label:"小雨"},{v:"snow",label:"雪"},{v:"wind",label:"大风"}],Cc=["北京","上海","广州"],Um={id:"ch4-1",chapterId:"ch4",kicker:"第四章 · 第一节",title:"多变的天气",page:66,headings:["天气及其影响","天气预报","天气与气候的区别"],intro:"天气是短时间里的大气状况，说变就变；气候是一个地方多年的平均状况。看懂天气符号，就能读懂天气预报。",points:[{h:"天气",t:"天气是一个地方短时间里的大气状况，常用气温、风力风向、降水、能见度等要素描述。"},{h:"气候",t:"气候是一个地方多年的天气平均状况，具有相对稳定性。"},{h:"天气预报",t:"天气预报用天气符号表示晴、阴、雨、雪、风等状况，并给出气温和风力。"},{h:"气象灾害",t:"暴雨、台风、干旱、寒潮等气象灾害需要提前防御，关注预警信息。"}],figure:{slot:"ch4-1/weather-symbols",page:67,caption:"常用天气符号与天气预报图"},extend:["天气预警信号分为蓝、黄、橙、红四级，红色最高；收到预警时应减少外出、注意安全。","手机天气 App 的「体感温度」综合了气温、湿度和风速，和温度计读数不完全一样。"],hint:"先让学生说「今天天气怎么样」，再问「我们这里冬天一般什么天气」，天气和气候的区别就出来了。",build(i,t){const e=F("div",{class:"substage"});i.appendChild(e);const n=Ln(e,{fov:38,dist:14,minDist:8,maxDist:24,autoRotate:.04});n.rig.pitch=.42;const s=Ne(i,"拖动看看小镇：换一种天气，景物会跟着变。"),r=new mt(new le(14,.3,10),kt(11124107));r.position.y=-.15,r.receiveShadow=!0,n.root.add(r);const a=new mt(new le(14,.04,1.4),kt(15129021));a.position.set(0,.03,2.2),n.root.add(a);const o=[];[[-4.2,-1.6],[-1.2,-2.2],[2,-1.4],[4.6,-2.4],[-3.2,.6]].forEach(([k,$],tt)=>{const ct=new Yt,gt=new mt(new le(1.3,1,1.1),kt(tt%2?15721161:15127475));gt.position.y=.5,gt.castShadow=!0;const Et=new mt(new vn(1.05,.7,4),kt(tt%3===0?12742991:11036495));Et.position.y=1.33,Et.rotation.y=Math.PI/4,Et.castShadow=!0;const Tt=new mt(new le(.24,.42,.04),kt(9071173));Tt.position.set(0,.21,.56);const B=new mt(new le(.22,.22,.04),kt(9417653));B.position.set(.38,.62,.56),ct.add(gt,Et,Tt,B),ct.position.set(k,0,$),n.root.add(ct),o.push(ct)});for(let k=0;k<7;k++){const $=yh(.9+Math.random()*.5,k%2?7177817:6257228);$.position.set(-5.8+k*1.9,0,1+Math.sin(k)*.4),n.root.add($)}const f=new mt(new ye(.6,20,14),new We({color:15974762}));f.position.set(4.6,5.4,-3.2),n.root.add(f);const g=new Or(16773328,2.2);g.position.set(4,7,3),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.camera.left=-9,g.shadow.camera.right=9,g.shadow.camera.top=9,g.shadow.camera.bottom=-9,n.scene.add(g);const y=new fh(16774884,10260342,1.2);n.scene.add(y);const x=[];for(let k=0;k<4;k++){const $=new Yt;for(let tt=0;tt<3;tt++){const ct=new mt(new tl(.5+tt*.12,1),kt(16513004,{rough:1}));ct.position.set(tt*.55-.5,Math.sin(tt)*.15,0),$.add(ct)}$.position.set(-6+k*3.4,4.2+Math.sin(k)*.4,-1+k%2*1.6),$.scale.setScalar(.9+k%2*.3),n.root.add($),x.push($)}const M=700,T=new Float32Array(M*3);for(let k=0;k<M;k++)T[k*3]=(Math.random()-.5)*15,T[k*3+1]=Math.random()*8,T[k*3+2]=(Math.random()-.5)*11;const b=new se;b.setAttribute("position",new en(T,3));const h=new Oo(b,new Fr({color:8366507,size:.07,transparent:!0,opacity:.85}));h.visible=!1,n.root.add(h);const l=500,_=new Float32Array(l*3);for(let k=0;k<l;k++)_[k*3]=(Math.random()-.5)*15,_[k*3+1]=Math.random()*8,_[k*3+2]=(Math.random()-.5)*11;const E=new se;E.setAttribute("position",new en(_,3));const u=new Oo(E,new Fr({color:16777215,size:.12,transparent:!0,opacity:.95}));u.visible=!1,n.root.add(u);const w=[];for(let k=0;k<8;k++){const $=new se().setFromPoints([new H(-6,1+k*.5,-3+k),new H(-2,1+k*.5,-3+k)]),tt=new yn($,new qe({color:12376025,transparent:!0,opacity:.7}));tt.visible=!1,n.root.add(tt),w.push(tt)}const S=ie(t,[{key:"t",label:"气温",value:"26 ℃"},{key:"w",label:"风力",value:"2 级"},{key:"v",label:"能见度",value:"20 km"}]);function d(k){const $=k==="rain",tt=k==="snow",ct=k==="cloudy",gt=k==="overcast",Et=k==="wind";h.visible=$,u.visible=tt,f.visible=k==="sunny"||ct,x.forEach((B,$t)=>{B.visible=k!=="sunny",B.scale.setScalar(gt||$||tt?1.25:.95+$t%2*.2)}),g.intensity=k==="sunny"?2.4:ct?1.7:gt?1:$?.8:tt?1.2:1.4,y.intensity=k==="sunny"?1.25:.95,r.material.color.set(tt?15659759:$?9414522:11124107),o.forEach(B=>B.rotation.z=0),w.forEach(B=>B.visible=Et);const Tt=Ac.find(B=>B.v===k);S.set("t",Tt.temp),S.set("w",Tt.wind),S.set("v",Tt.vis),s.textContent=`当前：${Tt.label}。${v(k)}`,n.scene.background=new te(k==="sunny"?15984332:$?13490390:tt?15331056:14672604)}function v(k){switch(k){case"sunny":return"天空少云，阳光充足，能见度好。";case"cloudy":return"云量增多，阳光时隐时现。";case"overcast":return"云层布满天空，光线变暗，可能降水。";case"rain":return"云中水滴增大，落到地面形成降雨。";case"snow":return"气温低于 0℃ 时，水汽凝华成雪花。";default:return"空气流动加快，大树和云都被吹动。"}}const m=F("div",{class:"chip-row"});for(const k of Ac){const $=F("button",{class:`chip${k.v==="sunny"?" on":""}`,type:"button",text:k.label});$.addEventListener("click",()=>{m.querySelectorAll(".chip").forEach(tt=>tt.classList.remove("on")),$.classList.add("on"),d(k.v)}),m.appendChild($)}t.appendChild(m),Ht(t,"天气要素：气温、风力风向、降水、能见度。小镇与数值为教学示意。"),d("sunny");const p=F("div",{class:"substage",style:{display:"none"}});i.appendChild(p);const A=ze(p),C=F("div",{class:"stage-caption",text:"把下面的天气符号拖到城市卡片上，组成一句天气预报。"});p.appendChild(C);const R=[[],[],[]];let P=null,U={x:0,y:0};function N(){const k=(A.w-28-16)/3,$=Math.min(120,A.h*.24),tt=A.h-128;return{cardW:k,cardH:$,cardX:ct=>14+ct*(k+8),trayY:tt}}function D(){A.clear("#f6eedd");const k=A.ctx,{cardW:$,cardH:tt,cardX:ct,trayY:gt}=N(),Et=52;Cc.forEach((B,$t)=>{const Rt=ct($t);k.fillStyle="rgba(255,253,246,.92)",yt(k,Rt,Et,$,tt,7),k.fill(),k.strokeStyle="rgba(140,115,80,.35)",k.lineWidth=1,k.stroke(),at(k,11,700),k.fillStyle="#4a4236",k.fillText(B,Rt+8,Et+16),R[$t].slice(0,3).forEach((ot,ht)=>{Ba(k,ot,Rt+8+ht*34,Et+26,28)}),R[$t].length===0&&(k.fillStyle="rgba(150,130,100,.5)",at(k,9,500),k.fillText("把符号拖到这里",Rt+8,Et+tt-12)),R[$t].length&&(at(k,9,500),k.fillStyle="#7a6c58",k.fillText(O(B,R[$t]),Rt+8,Et+tt-12))}),k.fillStyle="rgba(250,243,229,.8)",yt(k,12,gt-8,A.w-24,88,8),k.fill();const Tt=(A.w-24-5*6)/6;if(za.forEach((B,$t)=>{const Rt=12+$t*(Tt+6),ot=gt;P!==B.v&&(k.fillStyle="#fffdf6",yt(k,Rt,ot,Tt,64,6),k.fill(),k.strokeStyle="rgba(140,115,80,.28)",k.stroke(),Ba(k,B.v,Rt+Tt/2-16,ot+8,32),at(k,9,500),k.fillStyle="#5b5142",k.textAlign="center",k.fillText(B.label,Rt+Tt/2,ot+58),k.textAlign="left")}),P&&Ba(k,P,U.x-18,U.y-18,36),P){const B=Cc.findIndex(($t,Rt)=>{const ot=ct(Rt);return U.x>ot&&U.x<ot+$&&U.y>Et&&U.y<Et+tt});B>=0&&(k.strokeStyle=ce.teal,k.lineWidth=2,yt(k,ct(B),Et,$,tt,7),k.stroke())}}A.onFrame=D;function O(k,$){const tt=$.map(gt=>za.find(Et=>Et.v===gt).label),ct=[...new Set(tt)];return`${k}：${ct.join("转")}，风力 3 级`}A.canvas.addEventListener("pointerdown",k=>{const $=A.canvas.getBoundingClientRect(),tt=k.clientX-$.left,ct=k.clientY-$.top,{trayY:gt}=N(),Et=(A.w-24-5*6)/6;if(ct>gt&&ct<gt+64){const Tt=Math.floor((tt-12)/(Et+6));Tt>=0&&Tt<6&&(P=za[Tt].v,U={x:tt,y:ct},A.canvas.setPointerCapture(k.pointerId),D())}}),A.canvas.addEventListener("pointermove",k=>{if(!P)return;const $=A.canvas.getBoundingClientRect();U={x:k.clientX-$.left,y:k.clientY-$.top},D()}),A.canvas.addEventListener("pointerup",k=>{if(!P)return;const $=A.canvas.getBoundingClientRect(),tt=k.clientX-$.left,ct=k.clientY-$.top,{cardW:gt,cardH:Et,cardX:Tt}=N();for(let B=0;B<3;B++){const $t=Tt(B);if(tt>$t&&tt<$t+gt&&ct>52&&ct<52+Et){R[B].length<3&&R[B].push(P);break}}P=null,D()});const G=F("div",{class:"substage concept-host",style:{display:"none"}});i.appendChild(G),G.append(F("div",{class:"flip-row"},Rc("天气","短时间的大气状况","例：今天上午晴，下午转阴有阵雨。","变化快，需要每天看预报"),Rc("气候","一个地方多年的平均状况","例：北京夏季高温多雨，冬季寒冷干燥。","相对稳定，是多年平均的结果")));const V=F("div");t.insertBefore(V,t.firstChild);const X=F("div",{class:"ctl-group"});t.appendChild(X);const Q=m;function it(k){e.style.display=k==="town"?"":"none",p.style.display=k==="symbol"?"":"none",G.style.display=k==="concept"?"":"none",Q.style.display=k==="town"?"":"none",k==="symbol"&&(A.resize(),D(),C.textContent="把下面的天气符号拖到城市卡片上，组成一句天气预报。"),k==="concept"?s.style.display="none":s.style.display=""}const Z=F("div",{class:"seg-row"});return V.appendChild(Z),[["town","天气小镇"],["symbol","天气符号"],["concept","天气≠气候"]].forEach(([k,$],tt)=>{const ct=F("button",{class:`seg-btn${tt===0?" on":""}`,type:"button",text:$});ct.addEventListener("click",()=>{Z.querySelectorAll(".seg-btn").forEach(gt=>gt.classList.remove("on")),ct.classList.add("on"),it(k)}),Z.appendChild(ct)}),hn(()=>n.dispose(),()=>A.destroy())}};function Ba(i,t,e,n,s){i.save(),i.translate(e,n);const r=s/32;i.lineWidth=1.6*r;const a=(o=0,c=0,f="#8a9a9e")=>{i.fillStyle=f,i.beginPath(),i.arc(10*r+o,16*r+c,6*r,0,Math.PI*2),i.arc(17*r+o,14*r+c,7.5*r,0,Math.PI*2),i.arc(24*r+o,17*r+c,5.5*r,0,Math.PI*2),i.fill(),i.fillRect(8*r+o,16*r+c,18*r,7*r)};if(t==="sunny"){i.fillStyle="#e0a83f",i.beginPath(),i.arc(16*r,16*r,6.5*r,0,Math.PI*2),i.fill(),i.strokeStyle="#e0a83f";for(let o=0;o<8;o++){const c=o*Math.PI/4;i.beginPath(),i.moveTo(16*r+Math.cos(c)*9*r,16*r+Math.sin(c)*9*r),i.lineTo(16*r+Math.cos(c)*12.5*r,16*r+Math.sin(c)*12.5*r),i.stroke()}}else if(t==="cloudy")i.fillStyle="#e0a83f",i.beginPath(),i.arc(22*r,11*r,5*r,0,Math.PI*2),i.fill(),a(-2*r,3*r,"#9aa9ab");else if(t==="overcast")a(0,0,"#8a9a9e"),a(-2*r,-6*r,"#a7b4b5");else if(t==="rain"){a(),i.strokeStyle="#5b8a9a";for(let o=0;o<3;o++)i.beginPath(),i.moveTo((10+o*6)*r,25*r),i.lineTo((8+o*6)*r,30*r),i.stroke()}else if(t==="snow"){a(),i.strokeStyle="#7fa9ab";for(let o=0;o<3;o++){const c=(10+o*6)*r,f=27*r;for(let g=0;g<3;g++){const y=g*Math.PI/3;i.beginPath(),i.moveTo(c-Math.cos(y)*2.4*r,f-Math.sin(y)*2.4*r),i.lineTo(c+Math.cos(y)*2.4*r,f+Math.sin(y)*2.4*r),i.stroke()}}}else{i.strokeStyle="#6f8f8a";for(let o=0;o<3;o++)i.beginPath(),i.moveTo(4*r,(10+o*6)*r),i.bezierCurveTo(12*r,(7+o*6)*r,20*r,(13+o*6)*r,28*r,(10+o*6)*r),i.stroke()}i.restore()}function Rc(i,t,e,n){const s=F("div",{class:"flip-card"},F("div",{class:"flip-inner"},F("div",{class:"flip-face front"},F("div",{class:"fc-title",text:i}),F("div",{class:"fc-sub",text:t}),F("div",{class:"fc-hint",text:"点一下翻面"})),F("div",{class:"flip-face back"},F("div",{class:"fc-title",text:i}),F("div",{class:"fc-sub",text:e}),F("div",{class:"fc-hint",text:n}))));return s.addEventListener("click",()=>s.classList.toggle("flipped")),s}const Mr=[{name:"北京",lon:116.4,lat:39.9,t:[-3.1,.3,6.7,14.8,20.8,24.9,26.7,25.5,20.8,13.7,4.9,-1]},{name:"哈尔滨",lon:126.6,lat:45.8,t:[-18.3,-13.2,-3.6,7.1,15,21,23.2,21.6,15.8,6.4,-4.8,-14.5]},{name:"广州",lon:113.3,lat:23.1,t:[13.9,15.2,18.1,22.7,26.2,28,28.9,28.6,27.4,24.3,19.6,15.2]},{name:"新加坡",lon:103.8,lat:1.3,t:[26.6,27.1,27.5,28,28.3,28,27.7,27.6,27.5,27.4,26.8,26.5]},{name:"伦敦",lon:-.1,lat:51.5,t:[5.2,5.3,7.6,9.9,13.3,16.4,18.7,18.5,15.7,12,8,5.5]},{name:"悉尼",lon:151.2,lat:-33.9,t:[23.5,23.4,22.1,19.5,16.6,14.2,13.3,14.4,16.9,18.9,20.6,22.3]}];function Nm(i,t){const e=27-.0043*i*i,n=1.2+.27*Math.abs(i),s=i>=0?7:1;return e+n*Math.cos((t-s)/12*Math.PI*2)}function Pc(i){return i<-20?"#7a6f9a":i<-10?"#6f88a8":i<0?"#86a9bd":i<10?"#a9c9c8":i<18?"#c5d9b0":i<24?"#e6d79a":i<28?"#e8c07a":"#d98f5f"}const Fm={id:"ch4-2",chapterId:"ch4",kicker:"第四章 · 第二节",title:"气温的变化与分布",page:72,headings:["气温的变化","气温的分布"],intro:"气温用温度计测量，用曲线记录。它随一天、一年变化，也随纬度、海陆和海拔而变化。",points:[{h:"气温",t:"气温是空气的温度。常用日平均气温、月平均气温、年平均气温来描述一个地方的气温。"},{h:"日变化",t:"一天中最高气温出现在午后 2 时左右，最低气温出现在日出前后；两者之差是日较差。"},{h:"年变化",t:"一年中月平均气温的最高值与最低值之差是年较差；用气温曲线图表示最直观。"},{h:"分布",t:"世界气温大致由低纬向高纬降低；同纬度地区，夏季陆地气温高、海洋低，冬季相反；海拔升高，气温降低（约每升高 100 米降低 0.6℃）。"}],figure:{slot:"ch4-2/world-temp",page:73,caption:"世界年平均气温分布图"},extend:["城市热岛效应会让城区气温比郊区高 1–3℃；增加绿地和水面可以缓解。","气温垂直递减率约 0.6℃/100 米是平均值，实际会随天气和湿度变化。"],hint:"让学生先读「哪个月最热、哪个月最冷」，再算年较差，比直接讲定义更清楚。",build(i,t){const e=ze(i),n=Ne(i,"拖动月份滑条，看世界气温的分布怎样随季节变化。");let s="map",r=7,a=1500,o=null,c=null,f=null;const g=()=>{const _=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-190)*2)),E=_/2;return{x:(e.w-_)/2,y:50+Math.max(0,(e.h-200-E)/2),w:_,h:E}};function y(){e.clear("#f6eedd");const _=e.ctx,E=g();_.save(),_.fillStyle="#cfe0dc",yt(_,E.x,E.y,E.w,E.h,8),_.fill(),_.beginPath(),yt(_,E.x,E.y,E.w,E.h,8),_.clip(),_.translate(E.x,E.y);const u=3;for(let v=-180;v<180;v+=u)for(let m=-90;m<90;m+=u){const p=Nm(m+u/2,r);_.fillStyle=Pc(p);const A=Vt(v,m+u,E.w,E.h);_.fillRect(A.x,A.y,u/360*E.w+1,u/180*E.h+1)}sn(_,E.w,E.h,{fill:"rgba(255,253,246,0.18)",stroke:"rgba(90,75,50,.35)",line:.8}),Ze(_,E.w,E.h,{step:30,color:"rgba(255,255,255,.25)",emphasis:[0,23.5,-23.5,66.5,-66.5]});for(const v of Mr){const m=Vt(v.lon,v.lat,E.w,E.h);_.beginPath(),_.arc(m.x,m.y,3.4,0,Math.PI*2),_.fillStyle="#fffdf6",_.fill(),_.strokeStyle="#8a5a3f",_.lineWidth=1.2,_.stroke(),at(_,8.5,600),_.fillStyle="#4a3b2c",_.fillText(v.name,m.x+5,m.y-4)}_.restore();const w=E.x+8,S=E.y+E.h-24,d=[-20,-10,0,10,18,24,28,34];_.save(),_.fillStyle="rgba(255,251,241,.9)",yt(_,w-4,S-12,190,26,4),_.fill(),d.forEach((v,m)=>{_.fillStyle=Pc(v),_.fillRect(w+m*21,S-6,21,10),at(_,7,500),_.fillStyle="#4a4236",_.fillText(String(v),w+m*21+3,S+12)}),_.restore(),at(_,10,600),_.fillStyle="#5b5040",_.fillText(`${r} 月 · 气温分布示意（℃）`,E.x+2,E.y-8),n.textContent=`${r} 月：低纬气温高、高纬气温低；同纬度地区海陆气温也有差异。`}function x(){e.clear("#f6eedd");const _=e.ctx,E=Math.max(180,e.w-32),u=Math.min(e.h-200,300),w=16,S=60,d=[Mr[1],Mr[2]],v=38,m=24,p=30,A=-20,C=D=>w+v+D/11*(E-v-10),R=D=>S+(p-D)/(p-A)*(u-m-10);_.save(),_.fillStyle="rgba(255,253,246,.75)",yt(_,w,S,E,u,8),_.fill(),_.strokeStyle="rgba(140,115,80,.25)",_.stroke();for(let D=-20;D<=30;D+=10)_.strokeStyle="rgba(140,115,80,.12)",_.beginPath(),_.moveTo(w+v,R(D)),_.lineTo(w+E-10,R(D)),_.stroke(),at(_,8,500),_.fillStyle="#8a7c63",_.fillText(`${D}`,w+6,R(D)+3);for(let D=0;D<12;D++)at(_,8,500),_.fillStyle="#8a7c63",_.textAlign="center",_.fillText(`${D+1}`,C(D),S+u-8);_.textAlign="left",_.strokeStyle="rgba(47,111,106,.4)",_.setLineDash([4,4]),_.beginPath(),_.moveTo(C(r-1),S+6),_.lineTo(C(r-1),S+u-m),_.stroke(),_.setLineDash([]);const P=[ce.clay,ce.teal];d.forEach((D,O)=>{_.beginPath(),D.t.forEach((G,V)=>V===0?_.moveTo(C(V),R(G)):_.lineTo(C(V),R(G))),_.strokeStyle=P[O],_.lineWidth=2.2,_.stroke(),D.t.forEach((G,V)=>{_.beginPath(),_.arc(C(V),R(G),V===r-1?4.5:2,0,Math.PI*2),_.fillStyle=V===r-1?P[O]:"#fffdf6",_.fill(),_.strokeStyle=P[O],_.lineWidth=1.2,_.stroke()}),at(_,10,600),_.fillStyle=P[O],_.fillText(D.name,C(11)-34,R(D.t[11])+(O?14:-6))}),_.restore();const U=d[0].t[r-1],N=d[1].t[r-1];c==null||c.set("h",`${U.toFixed(1)} ℃`),c==null||c.set("g",`${N.toFixed(1)} ℃`),c==null||c.set("d",`${(N-U).toFixed(1)} ℃`),n.textContent=`${r} 月：哈尔滨 ${U.toFixed(1)}℃，广州 ${N.toFixed(1)}℃。纬度越高，气温越低；两地年较差差别很大。`}function M(){e.clear("#f6eedd");const _=e.ctx,E=Math.max(180,e.w-32),u=Math.min(e.h-200,300),w=16,S=58;_.save();const d=_.createLinearGradient(0,S,0,S+u);d.addColorStop(0,"#dfe9e6"),d.addColorStop(1,"#f2ead8"),_.fillStyle=d,yt(_,w,S,E,u,8),_.fill(),_.beginPath(),_.moveTo(w,S+u),_.lineTo(w+E*.18,S+u*.62),_.lineTo(w+E*.36,S+u*.3),_.lineTo(w+E*.52,S+u*.55),_.lineTo(w+E*.7,S+u*.18),_.lineTo(w+E*.9,S+u*.6),_.lineTo(w+E,S+u),_.closePath(),_.fillStyle="#b7a98e",_.fill(),_.strokeStyle="#8a7c63",_.lineWidth=1,_.stroke();const v=S+u*.28;_.fillStyle="rgba(255,255,255,.85)",_.beginPath(),_.moveTo(w+E*.3,v),_.lineTo(w+E*.36,S+u*.3),_.lineTo(w+E*.42,v),_.lineTo(w+E*.36,v-6),_.closePath(),_.fill(),_.beginPath(),_.moveTo(w+E*.64,v-4),_.lineTo(w+E*.7,S+u*.18),_.lineTo(w+E*.76,v-4),_.closePath(),_.fill();const m=w+18,p=S+u-26,A=u-60;_.strokeStyle="rgba(90,75,50,.5)",_.beginPath(),_.moveTo(m,p),_.lineTo(m,p-A),_.stroke();for(let P=0;P<=5;P++){const U=p-P/5*A;_.beginPath(),_.moveTo(m-4,U),_.lineTo(m+4,U),_.stroke(),at(_,7.5,500),_.fillStyle="#6b6154",_.fillText(`${P}000`,m+7,U+3)}const C=p-a/5e3*A;_.strokeStyle=ce.teal,_.lineWidth=1.4,_.beginPath(),_.moveTo(m-30,C),_.lineTo(w+E-10,C),_.stroke();const R=26-a/100*.6;_.fillStyle="rgba(255,253,246,.92)",yt(_,w+E-150,C-22,140,20,4),_.fill(),_.strokeStyle="rgba(47,111,106,.35)",_.stroke(),at(_,9,600),_.fillStyle=ce.teal,_.fillText(`海拔 ${a} m：约 ${R.toFixed(1)} ℃`,w+E-144,C-8),_.restore(),f==null||f.set("h",`${a} m`),f==null||f.set("t",`${R.toFixed(1)} ℃`),f==null||f.set("d",`${(26-R).toFixed(1)} ℃`),n.textContent="山脚 26℃ 时，每升高 100 米气温约降低 0.6℃；滑动海拔，读出山顶大约多冷。"}function T(){s==="map"?y():s==="curve"?x():M()}e.onFrame=T,e.canvas.addEventListener("pointerup",_=>{if(s!=="map")return;const E=g(),u=e.canvas.getBoundingClientRect(),w=_.clientX-u.left,S=_.clientY-u.top;let d=null;for(const v of Mr){const m=Vt(v.lon,v.lat,E.w,E.h);Math.hypot(w-(E.x+m.x),S-(E.y+m.y))<22&&(d=v)}if(d){const v=d.t[r-1];o==null||o.set("c",d.name),o==null||o.set("t",`${v.toFixed(1)} ℃`),o==null||o.set("m",`${r} 月`),Ke(i,`${d.name}：${r} 月平均气温 ${v.toFixed(1)}℃`,2e3)}});const b=F("div");t.appendChild(b);const h=F("div",{class:"ctl-group"});t.appendChild(h);function l(){h.innerHTML="",(s==="map"||s==="curve")&&xn(h,{label:"月份",min:1,max:12,step:1,value:r,format:_=>`${_} 月`,onInput:_=>{r=_,T()}}),s==="map"?(o=ie(h,[{key:"c",label:"地点",value:"点城市"},{key:"t",label:"月平均气温",value:"—"},{key:"m",label:"月份",value:`${r} 月`}]),Ht(h,"底图为原创气温示意；城市读数为公开气候资料约值（多年平均）。")):s==="curve"?(c=ie(h,[{key:"h",label:"哈尔滨",value:"—"},{key:"g",label:"广州",value:"—"},{key:"d",label:"温差",value:"—"}]),Ht(h,"哈尔滨年较差约 41.5℃，广州约 15℃：纬度越高，年较差越大。")):(xn(h,{label:"海拔",min:0,max:5e3,step:100,value:a,format:_=>`${_} m`,onInput:_=>{a=_,M()}}),f=ie(h,[{key:"h",label:"海拔",value:"1500 m"},{key:"t",label:"气温",value:"17.0 ℃"},{key:"d",label:"比山脚低",value:"9.0 ℃"}]),Ht(h,"采用的递减率是 0.6℃/100 米，属平均值；示意相间，不是某座真实山峰。"))}return Ae(b,{options:[{v:"map",label:"世界气温"},{v:"curve",label:"气温曲线"},{v:"mountain",label:"山地气温"}],value:"map",onChange:_=>{s=_,l(),T()}}),l(),T(),()=>e.destroy()}},Sr=[{name:"新加坡",lon:103.8,lat:1.3,p:[240,160,180,190,170,160,160,170,170,190,250,290]},{name:"北京",lon:116.4,lat:39.9,p:[3,5,10,25,45,90,180,160,60,25,10,3]},{name:"伦敦",lon:-.1,lat:51.5,p:[55,40,42,44,49,45,45,50,49,69,59,55]},{name:"开罗",lon:31.2,lat:30,p:[5,3,3,1,0,0,0,0,0,1,2,4]}];function Om(i){const t=Math.abs(i);return t<10?2100:t<20?1100:t<30?420:t<45?780:t<62?850:t<72?430:200}function Lc(i){return i>2e3?"#2f6f7a":i>1e3?"#4f8f96":i>600?"#7fb0ad":i>300?"#bcd7cf":i>150?"#e3d8a8":"#e8cf9a"}const km={id:"ch4-3",chapterId:"ch4",kicker:"第四章 · 第三节",title:"降水的变化与分布",page:79,headings:["降水的变化","降水的分布"],intro:"雨、雪、冰雹都叫降水，用毫米量。一个地方降水的季节分配和空间分布，都有规律可循。",points:[{h:"降水",t:"从大气中降落的雨、雪、冰雹等统称降水，雨和雪是主要形式；降水量用毫米表示，用雨量器测量。"},{h:"季节变化",t:"有的地方全年多雨，有的全年少雨，有的夏季多雨，有的冬季多雨；用降水柱状图表示。"},{h:"分布",t:"赤道附近降水多，两极地区降水少；南北回归线附近，大陆西岸和内陆降水少，东岸降水多；中纬内陆降水少，沿海降水多。"},{h:"地形影响",t:"湿润气流受山地阻挡，迎风坡降水多，背风坡降水少。"}],figure:{slot:"ch4-3/world-precip",page:80,caption:"世界年降水量分布图"},extend:["「雨极」乞拉朋齐年降水量常超过 11000 毫米，位于喜马拉雅山南麓的迎风坡，是地形影响降水的典型例子。"],hint:"先看柱状图的「雨季在哪几个月」，再和地图上的位置对应，学生就能把季节分配与气候类型联系起来。",build(i,t){const e=ze(i),n=Ne(i,"颜色越深，年降水量越大。点一点城市，读出它的降水数据。");let s="map",r=7,a=70,o=null;const c=()=>{const h=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-190)*2)),l=h/2;return{x:(e.w-h)/2,y:50+Math.max(0,(e.h-200-l)/2),w:h,h:l}};function f(){e.clear("#f6eedd");const h=e.ctx,l=c();h.save(),h.fillStyle="#e8f0ea",yt(h,l.x,l.y,l.w,l.h,8),h.fill(),h.beginPath(),yt(h,l.x,l.y,l.w,l.h,8),h.clip(),h.translate(l.x,l.y);const _=3;for(let S=-180;S<180;S+=_)for(let d=-90;d<90;d+=_){h.fillStyle=Lc(Om(d+_/2));const v=Vt(S,d+_,l.w,l.h);h.fillRect(v.x,v.y,_/360*l.w+1,_/180*l.h+1)}sn(h,l.w,l.h,{fill:"rgba(255,253,246,.12)",stroke:"rgba(90,75,50,.35)",line:.8}),Ze(h,l.w,l.h,{step:30,color:"rgba(255,255,255,.25)",emphasis:[0,23.5,-23.5,66.5,-66.5]});for(const S of Sr){const d=Vt(S.lon,S.lat,l.w,l.h);h.beginPath(),h.arc(d.x,d.y,3.4,0,Math.PI*2),h.fillStyle="#fffdf6",h.fill(),h.strokeStyle="#3f5b74",h.lineWidth=1.2,h.stroke(),at(h,8.5,600),h.fillStyle="#2f3f4a",h.fillText(S.name,d.x+5,d.y-4)}h.restore();const E=l.x+8,u=l.y+l.h-24,w=[2500,1500,800,400,200,50];h.save(),h.fillStyle="rgba(255,251,241,.92)",yt(h,E-4,u-13,190,27,4),h.fill(),w.forEach((S,d)=>{h.fillStyle=Lc(S),h.fillRect(E+d*31,u-7,31,10)}),at(h,7.5,500),h.fillStyle="#4a4236",h.fillText("少 ← 年降水量（mm）→ 多",E,u+13),h.restore(),at(h,10,600),h.fillStyle="#5b5040",h.fillText("世界年降水量分布示意",l.x+2,l.y-8),n.textContent="赤道附近降水多，两极地区少；回归线附近大陆西岸和内陆少，东岸多。"}function g(){e.clear("#f6eedd");const h=e.ctx,l=Math.max(180,e.w-32),_=Math.min(e.h-200,290),E=16,u=60,w=[Sr[0],Sr[1]],S=320,d=30,v=20,m=(l-d-10)/2;h.save(),w.forEach((C,R)=>{const P=E+d+R*m,U=(m-16)/12;h.fillStyle="rgba(255,253,246,.7)",yt(h,P-6,u,m-6,_-v-10,6),h.fill(),C.p.forEach((D,O)=>{const G=Math.max(1,D/S*(_-v-30)),V=P+O*U,X=u+(_-v-10)-G;h.fillStyle=O===r-1?ce.teal:"rgba(111,154,168,.6)",h.fillRect(V+1,X,U-2,G),at(h,6.5,500),h.fillStyle="#8a7c63",h.textAlign="center",h.fillText(String(O+1),V+U/2,u+_-v+2)}),at(h,10.5,700),h.fillStyle="#3c352c",h.textAlign="left",h.fillText(C.name,P,u+14);const N=C.p.reduce((D,O)=>D+O,0);at(h,8.5,500),h.fillStyle="#7a6c58",h.fillText(`年降水约 ${N} mm`,P,u+27)}),at(h,8,500),h.fillStyle="#8a7c63",h.textAlign="left",h.fillText("月降水量（mm）· 最多 320",E+2,u-8),h.restore();const p=w[0].p[r-1],A=w[1].p[r-1];o==null||o.set("a",`${p} mm`),o==null||o.set("b",`${A} mm`),n.textContent=`${r} 月：新加坡 ${p} mm，北京 ${A} mm。新加坡全年多雨，北京夏季多雨、冬季少雨。`}function y(){e.clear("#f6eedd");const h=e.ctx,l=Math.max(180,e.w-32),_=Math.min(e.h-200,300),E=16,u=58;h.save();const w=h.createLinearGradient(0,u,0,u+_);w.addColorStop(0,"#dfe9e6"),w.addColorStop(1,"#f2ead8"),h.fillStyle=w,yt(h,E,u,l,_,8),h.fill(),h.beginPath(),yt(h,E,u,l,_,8),h.clip(),h.beginPath(),h.moveTo(E,u+_),h.lineTo(E+l*.18,u+_*.5),h.lineTo(E+l*.42,u+_*.16),h.lineTo(E+l*.62,u+_*.46),h.lineTo(E+l*.78,u+_*.35),h.lineTo(E+l,u+_),h.closePath(),h.fillStyle="#b7a98e",h.fill(),h.strokeStyle="#8a7c63",h.stroke();const S=E+l*.08,d=u+_*.22;h.fillStyle="rgba(250,250,245,.9)",h.beginPath(),h.arc(S+18,d,12,0,Math.PI*2),h.arc(S+34,d-4,15,0,Math.PI*2),h.arc(S+50,d+2,11,0,Math.PI*2),h.fill();const v=a/100;h.strokeStyle="rgba(79,143,150,.75)",h.lineWidth=1.1;const m=Math.round(14+v*26);for(let C=0;C<m;C++){const R=E+l*.18+C*37%Math.floor(l*.24),P=u+_*.3+C*53%Math.floor(_*.32);R>E+l*.42||(h.beginPath(),h.moveTo(R,P),h.lineTo(R-2,P+8),h.stroke())}h.fillStyle="rgba(217,164,65,.25)",h.beginPath(),h.moveTo(E+l*.42,u+_*.16),h.lineTo(E+l,u+_),h.lineTo(E+l*.62,u+_),h.closePath(),h.fill(),h.strokeStyle="#3f5b74",h.fillStyle="#3f5b74",h.lineWidth=2,h.beginPath(),h.moveTo(E+8,u+_*.36),h.lineTo(E+l*.24,u+_*.36),h.stroke(),h.beginPath(),h.moveTo(E+l*.24,u+_*.36),h.lineTo(E+l*.24-8,u+_*.36-5),h.lineTo(E+l*.24-8,u+_*.36+5),h.closePath(),h.fill(),at(h,9.5,600),h.fillStyle="#2f4a5a",h.fillText("湿润气流",E+8,u+_*.32),h.fillStyle="rgba(47,111,106,.85)",h.fillText("迎风坡：降水多",E+l*.1,u+_*.86),h.fillStyle="rgba(169,115,45,.9)",h.fillText("背风坡：降水少",E+l*.62,u+_*.86),h.restore();const p=Math.round(400+v*1600),A=Math.round(120+(1-v)*260);o==null||o.set("w",`${p} mm`),o==null||o.set("l",`${A} mm`),n.textContent="湿润气流爬坡时冷却凝结，迎风坡多雨；翻过山脊后下沉增温，背风坡少雨。"}function x(){s==="map"?f():s==="bar"?g():y()}e.onFrame=x,e.canvas.addEventListener("pointerup",h=>{if(s!=="map")return;const l=c(),_=e.canvas.getBoundingClientRect(),E=h.clientX-_.left,u=h.clientY-_.top;for(const w of Sr){const S=Vt(w.lon,w.lat,l.w,l.h);if(Math.hypot(E-(l.x+S.x),u-(l.y+S.y))<22){const d=w.p.reduce((v,m)=>v+m,0);o==null||o.set("c",w.name),o==null||o.set("v",`${d} mm`),o==null||o.set("s",`${Math.max(...w.p)} mm（${w.p.indexOf(Math.max(...w.p))+1} 月）`),Ke(i,`${w.name}：年降水量约 ${d} 毫米`,2e3)}}});const M=F("div");t.appendChild(M);const T=F("div",{class:"ctl-group"});t.appendChild(T);function b(){T.innerHTML="",s==="map"?(o=ie(T,[{key:"c",label:"地点",value:"点城市"},{key:"v",label:"年降水量",value:"—"},{key:"s",label:"最多月",value:"—"}]),Ht(T,"底图为原创降水示意；城市数据为公开气候资料约值。")):s==="bar"?(xn(T,{label:"月份",min:1,max:12,step:1,value:r,format:h=>`${h} 月`,onInput:h=>{r=h,g()}}),o=ie(T,[{key:"a",label:"新加坡",value:"—"},{key:"b",label:"北京",value:"—"}]),Ht(T,"新加坡全年多雨；北京夏季多雨、冬季少雨，季风气候显著。")):(xn(T,{label:"气流含水量",min:0,max:100,step:5,value:a,format:h=>`${h}%`,onInput:h=>{a=h,y()}}),o=ie(T,[{key:"w",label:"迎风坡",value:"—"},{key:"l",label:"背风坡",value:"—"}]),Ht(T,"数据为示意，用来说明迎风坡与背风坡的降水差异，不是实测值。"))}return Ae(M,{options:[{v:"map",label:"世界降水"},{v:"bar",label:"降水柱状图"},{v:"mountain",label:"迎风坡"}],value:"map",onChange:h=>{s=h,b(),x()}}),b(),x(),()=>e.destroy()}},pn=i=>i,mn=i=>i,Ss=[{id:"trf",name:"热带雨林气候",color:"#3f7a52",desc:"全年高温多雨，各月平均气温都在 25℃ 以上，年降水量很大。",temp:pn([27,27,28,28,28,27,27,27,27,27,27,27]),prec:mn([260,240,280,300,320,280,240,220,240,260,280,270]),zones:[[-62,-4,16,10],[20,1,14,9],[110,0,14,8]]},{id:"trs",name:"热带草原气候",color:"#a8a24e",desc:"全年高温，有明显的干季和湿季，湿季草木茂盛，干季一片枯黄。",temp:pn([24,25,26,26,25,24,23,24,25,26,26,25]),prec:mn([8,12,40,80,120,160,180,170,120,60,20,8]),zones:[[20,10,18,8],[-60,-10,12,8],[135,-15,10,6]]},{id:"trd",name:"热带沙漠气候",color:"#d9b06a",desc:"全年炎热干燥，降水很少，气温日较差大，昼夜温差明显。",temp:pn([16,18,22,27,31,33,34,33,30,26,21,17]),prec:mn([4,3,3,1,0,0,0,1,0,1,2,4]),zones:[[10,23,22,7],[45,22,10,6],[-70,-24,6,8],[132,-25,10,6]]},{id:"trm",name:"热带季风气候",color:"#6f9a5a",desc:"全年高温，分旱雨两季，雨季降水集中，多对流雨和台风雨。",temp:pn([22,24,27,29,29,28,27,27,27,27,25,22]),prec:mn([8,15,25,60,180,320,340,320,220,90,20,6]),zones:[[78,18,12,10],[102,14,10,8]]},{id:"stm",name:"亚热带季风气候",color:"#7fa96a",desc:"夏季高温多雨，冬季温和少雨，四季分明，雨热同期。",temp:pn([7,9,13,18,23,26,29,29,25,19,13,8]),prec:mn([50,60,90,110,150,200,170,140,100,70,55,45]),zones:[[112,28,12,7],[-82,33,8,3]]},{id:"med",name:"地中海气候",color:"#c9a24e",desc:"夏季炎热干燥，冬季温和多雨，雨热不同期，是它最显著的标志。",temp:pn([10,11,13,16,20,24,27,27,24,19,14,11]),prec:mn([80,70,60,45,30,15,8,12,35,70,95,90]),zones:[[12,38,10,5],[-120,35,5,4],[140,-35,8,4]]},{id:"tm",name:"温带季风气候",color:"#8fae7a",desc:"夏季高温多雨，冬季寒冷干燥，最冷月平均气温在 0℃ 以下。",temp:pn([-4,-1,6,14,20,24,26,25,20,13,4,-2]),prec:mn([3,5,10,25,45,90,180,160,60,25,10,3]),zones:[[122,42,12,8]]},{id:"tem",name:"温带海洋性气候",color:"#6f9aa8",desc:"全年温和湿润，气温年较差小，降水季节分配较均匀。",temp:pn([4,4,6,8,11,14,16,16,14,11,7,5]),prec:mn([80,60,55,50,55,60,65,70,75,85,90,85]),zones:[[-3,52,8,6],[-125,50,5,5]]},{id:"tec",name:"温带大陆性气候",color:"#b0a37e",desc:"冬冷夏热，气温年较差大，降水较少且集中在夏季。",temp:pn([-16,-13,-4,8,16,22,24,22,15,6,-5,-13]),prec:mn([8,7,10,15,30,60,80,70,40,20,12,9]),zones:[[60,55,22,10],[-105,50,12,10]]},{id:"polar",name:"寒带气候",color:"#cfe3e6",desc:"全年严寒，降水很少，多为冰雪，有极昼极夜现象。",temp:pn([-28,-28,-26,-18,-8,0,3,2,-3,-12,-20,-26]),prec:mn([5,5,5,8,10,15,20,20,15,10,8,5]),zones:[[0,78,60,6],[0,-78,60,6]]},{id:"high",name:"高原山地气候",color:"#a89a86",desc:"气温随海拔升高而降低，垂直变化明显，「一山有四季」。",temp:pn([-9,-6,0,4,8,12,13,12,9,3,-3,-8]),prec:mn([8,10,20,35,60,90,110,100,70,35,15,8]),zones:[[88,33,12,6],[-70,-18,4,10]]}];function Dc(i,t,e,n,s,r,a=-1,o={}){const c=o.compact?22:30,f=o.compact?16:20,g=8,y=n-c-6,x=s-f-g,M=40,T=-30,b=400,h=E=>t+c+E/11*y,l=E=>e+g+(M-E)/(M-T)*x,_=E=>e+g+x-E/b*x;i.save(),i.strokeStyle="rgba(140,115,80,.25)",i.lineWidth=.8,i.strokeRect(t,e,n,s),i.strokeStyle="rgba(140,115,80,.12)";for(let E=0;E<12;E++)i.beginPath(),i.moveTo(h(E),e+g),i.lineTo(h(E),e+g+x),i.stroke();for(let E=0;E<12;E++){const u=Math.max(2,y/12-2);i.fillStyle="rgba(111,154,168,.55)",i.fillRect(h(E)-u/2,_(r.prec[E]),u,e+g+x-_(r.prec[E])),E===a&&(i.fillStyle="rgba(47,111,106,.85)",i.fillRect(h(E)-u/2,_(r.prec[E]),u,e+g+x-_(r.prec[E])))}i.beginPath(),r.temp.forEach((E,u)=>{const w=h(u),S=l(E);u===0?i.moveTo(w,S):i.lineTo(w,S)}),i.strokeStyle=ce.clay,i.lineWidth=1.8,i.stroke(),r.temp.forEach((E,u)=>{i.beginPath(),i.arc(h(u),l(E),u===a?4:2.2,0,Math.PI*2),i.fillStyle=u===a?ce.clay:"#fffdf6",i.fill(),i.strokeStyle=ce.clay,i.lineWidth=u===a?2:1,i.stroke()}),at(i,o.compact?7.5:8.5,500),i.fillStyle="#8a7c63",i.textAlign="center";for(let E=0;E<12;E+=1)!o.compact&&E%2===0&&i.fillText(`${E+1}`,h(E),e+s-4);i.textAlign="left",i.fillStyle=ce.clay,i.fillText("气温 ℃",t+2,e+9),i.fillStyle="#5b8a9a",i.fillText("降水 mm",t+2,e+(o.compact?18:22)),i.restore()}function zm(i,t,e,n,s,r,a=6){var T;i.save(),i.beginPath(),yt(i,t,e,n,s,6),i.clip();const o=Math.cos((a-6)/12*Math.PI*2),c={trf:{sky:"#d8ece6",ground:"#5f8a5c",tree:"#2f6b47",accent:"#d9a441"},trs:{sky:"#e6e4c8",ground:o>.2?"#a8a24e":"#c2b47a",tree:"#7f8a45",accent:"#d9a441"},trd:{sky:"#f0dcc0",ground:"#d9b06a",tree:"#9a8a55",accent:"#e8c07a"},trm:{sky:"#d3e7e2",ground:"#5f8a5c",tree:"#356b3f",accent:"#cfe0dc"},stm:{sky:"#dbe9e4",ground:"#7fa96a",tree:"#4f7a45",accent:"#e8c07a"},med:{sky:"#e9e2c8",ground:"#c9a24e",tree:"#6f8a55",accent:"#d9c08a"},tm:{sky:"#dbe6ea",ground:o>.3?"#8fae7a":"#cfd0b8",tree:"#5f7a55",accent:"#e6e9e4"},tem:{sky:"#cfdde3",ground:"#7f9a6a",tree:"#4f7048",accent:"#cfe0dc"},tec:{sky:"#dbe2e6",ground:o>.3?"#b0a37e":"#e2dccb",tree:"#7a7a55",accent:"#d9c08a"},polar:{sky:"#e2eef0",ground:"#eef2ef",tree:"#8a9a8a",accent:"#ffffff"},high:{sky:"#cfe0e8",ground:"#a89a86",tree:"#6f7a6a",accent:"#f2f4f2"}},f=(T=c[r.id])!=null?T:c.stm,g=i.createLinearGradient(0,e,0,e+s);g.addColorStop(0,f.sky),g.addColorStop(.62,f.sky),g.addColorStop(.63,f.ground),g.addColorStop(1,f.ground),i.fillStyle=g,i.fillRect(t,e,n,s);const y=t+n*.78,x=e+s*.2-o*s*.04;i.fillStyle="rgba(240,193,106,.9)",i.beginPath(),i.arc(y,x,s*.07,0,Math.PI*2),i.fill(),i.fillStyle=f.accent,i.globalAlpha=.45,i.beginPath(),i.moveTo(t,e+s*.66),i.lineTo(t+n*.2,e+s*.42),i.lineTo(t+n*.42,e+s*.66),i.closePath(),i.fill(),i.globalAlpha=1;const M=r.id==="trd"||r.id==="polar"||r.id==="high"?1:3;for(let b=0;b<M;b++){const h=t+n*(.18+b*.24),l=e+s*.74,_=s*.28*(1-b*.08);i.fillStyle=f.tree,r.id==="trd"?(i.fillRect(h-2,l-_*.6,4,_*.7),i.fillRect(h-8,l-_*.45,4,_*.22),i.fillRect(h+4,l-_*.55,4,_*.25)):r.id==="polar"?(i.fillStyle="#ffffff",i.beginPath(),i.arc(h,l,_*.3,0,Math.PI*2),i.fill()):(i.beginPath(),i.moveTo(h,l-_),i.lineTo(h+_*.34,l),i.lineTo(h-_*.34,l),i.closePath(),i.fill(),i.fillRect(h-2,l-_*.05,4,_*.2))}if(r.prec[Math.max(0,Math.min(11,a-1))]>150){i.strokeStyle="rgba(255,255,255,.55)",i.lineWidth=1;for(let b=0;b<14;b++){const h=t+b*37%Math.floor(n),l=e+s*.15+b*53%Math.floor(s*.35);i.beginPath(),i.moveTo(h,l),i.lineTo(h-2,l+7),i.stroke()}}if(r.id==="polar"||r.id==="tm"&&o<-.3){i.fillStyle="rgba(255,255,255,.8)";for(let b=0;b<16;b++)i.beginPath(),i.arc(t+b*41%Math.floor(n),e+b*29%Math.floor(s*.7),1.6,0,Math.PI*2),i.fill()}i.fillStyle="rgba(255,253,246,.82)",yt(i,t+6,e+6,Math.min(n-12,96),18,4),i.fill(),at(i,9.5,600),i.fillStyle="#4a4236",i.fillText(r.name,t+11,e+18),i.restore()}const Bm={id:"ch4-4",chapterId:"ch4",kicker:"第四章 · 第四节",title:"世界的气候",page:84,headings:["气候的地区差异","世界气候类型的分布","气候与人类活动"],intro:"一个地方多年的天气平均状况，就是这个地区的气候。气温和降水，是认识气候差异的两把钥匙。",points:[{h:"气候",t:"气候是一个地区多年的天气平均状况，有相对稳定的特征。气温和降水是认识气候差异的两大要素。"},{h:"影响因素",t:"纬度位置、海陆位置、地形等都会影响气候。"},{h:"主要类型",t:"热带雨林、热带草原、热带沙漠、热带季风、亚热带季风、地中海、温带季风、温带海洋性、温带大陆性、寒带、高原山地等。"},{h:"读气候图",t:"看气温曲线的最高、最低月和降水柱的高低，判断气温与降水的季节配合，就能判断气候类型。"}],figure:{slot:"ch4-4/climate-map",page:85,caption:"世界气候类型分布图"},extend:["柯本气候分类是更细的气候分类方法，中学教材使用的是简化后的类型；不同资料对同一边界的划分可能略有差异。"],hint:"判读气候图有顺序：先看最热月、最冷月定温度带，再看降水季节分配定类型。",build(i,t){const e=ze(i),n=Ne(i,"点一个气候区：看看它的气候资料图和景观。");let s="map",r=null,a=7,o=null,c={right:0,total:0};const f=()=>{const S=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-190)*2)),d=S/2;return{x:(e.w-S)/2,y:50+Math.max(0,(e.h-200-d)/2),w:S,h:d}};function g(){e.clear("#f6eedd");const S=e.ctx,d=f();S.save(),S.fillStyle="#cfe0dc",yt(S,d.x,d.y,d.w,d.h,8),S.fill(),S.beginPath(),yt(S,d.x,d.y,d.w,d.h,8),S.clip(),S.translate(d.x,d.y),Ze(S,d.w,d.h,{step:30,color:"rgba(255,255,255,.22)"}),sn(S,d.w,d.h,{fill:"#e9dfc6",stroke:"rgba(105,90,62,.4)"}),S.save(),S.beginPath();for(const v of Ss)for(const m of v.zones){const p=Vt(m[0],m[1],d.w,d.h);S.moveTo(p.x+m[2]/360*d.w,p.y),S.ellipse(p.x,p.y,m[2]/360*d.w,m[3]/180*d.h,0,0,Math.PI*2)}S.clip();for(const v of Ss)for(const m of v.zones){const p=Vt(m[0],m[1],d.w,d.h);S.fillStyle=v.color,S.globalAlpha=r?r.id===v.id?.95:.4:.62,S.beginPath(),S.ellipse(p.x,p.y,m[2]/360*d.w,m[3]/180*d.h,0,0,Math.PI*2),S.fill()}S.globalAlpha=1,S.restore();for(const v of Ss){const m=v.zones[0],p=Vt(m[0],m[1],d.w,d.h);S.fillStyle="rgba(255,253,246,.8)";const A=v.name.replace("气候","");at(S,8,600);const C=S.measureText(A).width;yt(S,p.x-C/2-3,p.y-6,C+6,11,3),S.fill(),S.fillStyle="#3c352c",S.textAlign="center",S.fillText(A,p.x,p.y+2.5)}S.textAlign="left",S.restore(),at(S,10,600),S.fillStyle="#5b5040",S.fillText("世界气候类型分布示意",d.x+2,d.y-8),n.textContent="点一个气候区，右侧会显示它的气候资料图和景观。"}function y(){e.clear("#f6eedd");const S=e.ctx;o||x();const d=o,v=Math.max(160,Math.min(e.w-30,380)),m=Math.min(e.h-220,240),p=(e.w-v)/2,A=58;if(S.fillStyle="rgba(255,253,246,.9)",yt(S,p-10,A-34,v+20,m+60,10),S.fill(),S.strokeStyle="rgba(140,115,80,.3)",S.stroke(),at(S,11,700),S.fillStyle="#4a4236",S.fillText("看图猜气候：这幅图最可能是哪一种？",p,A-14),Dc(S,p,A,v,m,d.answer,-1),at(S,9,500),S.fillStyle="#8a7c63",S.fillText("气温曲线（红）与降水柱（蓝）",p,A+m+14),d.picked){const C=d.picked===d.answer.id;at(S,11,700),S.fillStyle=C?"#2f6f6a":"#c2714f",S.fillText(C?"答对了！":`不对，应该是「${d.answer.name}」`,p,A+m+34)}n.textContent="先看最热月、最冷月，再看降水集中在哪个季节。"}function x(){const S=[...Ss].sort(()=>Math.random()-.5),d=S[0],v=[d,...S.slice(1,4)].sort(()=>Math.random()-.5);o={answer:d,options:v,picked:null}}function M(){s==="map"?g():y(),s==="map"&&r&&_(r,a)}e.onFrame=M,e.canvas.addEventListener("pointerup",S=>{if(s!=="map")return;const d=f(),v=e.canvas.getBoundingClientRect(),m=S.clientX-v.left,p=S.clientY-v.top,A=(m-d.x)/d.w*360-180,C=90-(p-d.y)/d.h*180;let R=null,P=1e9;for(const U of Ss)for(const N of U.zones){const D=(A-N[0])/N[2],O=(C-N[1])/N[3],G=D*D+O*O;G<1&&G<P&&(P=G,R=U)}R&&(r=R,g(),_(R,a),l.textContent=`${R.name}：${R.desc}`,Ke(i,R.name,1400))});const T=F("div");t.appendChild(T);const b=F("div",{class:"ctl-group"});t.appendChild(b);const h=F("canvas",{class:"inline-chart"}),l=F("p",{class:"ctl-note",text:"点地图上的气候区，这里会出现气候资料图和景观。"});function _(S,d){const v=Math.min(window.devicePixelRatio||1,2),m=h.clientWidth||260,p=h.clientHeight||120;h.width=m*v,h.height=p*v;const A=h.getContext("2d");A.setTransform(v,0,0,v,0,0),A.clearRect(0,0,m,p);const C=Math.round(m*.56);Dc(A,0,0,C,p-2,S,d-1,{compact:!0}),zm(A,C+8,0,m-C-8,p-2,S,d)}function E(){if(b.innerHTML="",s==="map")b.appendChild(h),b.appendChild(l),xn(b,{label:"月份（景观与指针）",min:1,max:12,step:1,value:a,format:S=>`${S} 月`,onInput:S=>{a=S,r&&_(r,S)}}),Ht(b,"气候图与景观为原创示意；资料图数据为教材常见口径的约值。");else{const S=F("div",{class:"chip-row"});o==null||o.options.forEach((v,m)=>{const p=F("button",{class:"chip",type:"button",text:v.name});p.addEventListener("click",()=>{!o||o.picked||(o.picked=v.id,c.total++,v.id===o.answer.id&&c.right++,u.textContent=`已答 ${c.total} 题，答对 ${c.right} 题`,y(),w())}),S.appendChild(p)}),b.appendChild(S),u.textContent=`已答 ${c.total} 题，答对 ${c.right} 题`,b.appendChild(u);const d=F("button",{class:"btn solid",type:"button",text:"下一题"});d.addEventListener("click",()=>{x(),y(),w()}),b.appendChild(d),Ht(b,"判断顺序：最热月 / 最冷月 → 温度带；降水季节 → 类型。")}}const u=F("p",{class:"ctl-note",text:""});function w(){if(!o||!b.querySelector(".chip-row"))return;b.innerHTML="";const d=F("div",{class:"chip-row"});o.options.forEach(m=>{const p=F("button",{class:`chip${o.picked===m.id&&m.id===o.answer.id?" on":""}`,type:"button",text:m.name});p.addEventListener("click",()=>{o.picked||(o.picked=m.id,c.total++,m.id===o.answer.id&&c.right++,y(),w())}),d.appendChild(p)}),b.appendChild(d),u.textContent=`已答 ${c.total} 题，答对 ${c.right} 题`,b.appendChild(u);const v=F("button",{class:"btn solid",type:"button",text:"下一题"});v.addEventListener("click",()=>{x(),y(),w()}),b.appendChild(v),Ht(b,"判断顺序：最热月 / 最冷月 → 温度带；降水季节 → 类型。")}return Ae(T,{options:[{v:"map",label:"气候分布"},{v:"quiz",label:"看图猜气候"}],value:"map",onChange:S=>{s=S,s==="quiz"&&!o&&x(),E(),M(),s==="quiz"&&w()}}),E(),M(),()=>e.destroy()}},br=[{name:"东亚",lon:118,lat:34,r:15,level:"稠密",why:"平原广阔、农业历史悠久、工业和城市集中。"},{name:"南亚",lon:80,lat:22,r:14,level:"稠密",why:"人口大国集中，水热条件好，农业发达。"},{name:"欧洲西部",lon:10,lat:50,r:11,level:"稠密",why:"经济发达，城市密集，交通便利。"},{name:"北美东部",lon:-80,lat:40,r:12,level:"稠密",why:"工业和城市带集中，沿海交通便利。"},{name:"东南亚",lon:106,lat:4,r:8,level:"稠密",why:"气候湿热、农业发达，人口集中在沿海和河口。"}],Ha=[{name:"撒哈拉沙漠",lon:12,lat:23,r:12,why:"气候极端干旱，水源缺乏。"},{name:"亚马孙雨林",lon:-62,lat:-4,r:10,why:"气候湿热，开发难度大。"},{name:"西伯利亚",lon:100,lat:64,r:16,why:"气候严寒，冻土广布。"},{name:"青藏高原",lon:88,lat:33,r:8,why:"海拔高、气温低、空气稀薄。"},{name:"澳大利亚中西部",lon:132,lat:-25,r:10,why:"沙漠广布，气候干旱。"}],ti=[[1800,10],[1850,12.6],[1900,16.5],[1950,25.2],[1960,30.2],[1970,36.9],[1980,44.4],[1990,53.2],[2e3,61.4],[2011,70],[2022,80],[2024,82]],Ic=[{name:"黄色人种",color:"#e0c08a",regions:"亚洲东部、东南部，美洲的印第安人等",text:"皮肤呈淡黄色或棕黄色，头发黑直，面部扁平。"},{name:"白色人种",color:"#e8d9c8",regions:"欧洲、北美洲、大洋洲、西亚和北非",text:"皮肤较浅，头发多呈波状，鼻梁较高。"},{name:"黑色人种",color:"#8a6a55",regions:"非洲中部和南部，美洲也有分布",text:"皮肤呈黑色或深棕色，头发卷曲，嘴唇较厚。"}],Hm={id:"ch5-1",chapterId:"ch5",kicker:"第五章 · 第一节",title:"人口与人种",page:92,headings:["世界人口数量的变化","人口分布","人种"],intro:"世界人口在增长，但分布很不均匀；人种之间的差异只是长期适应环境的结果，同属人类，没有优劣。",points:[{h:"人口增长",t:"世界人口数量在历史中总体增长，不同时期快慢不同。人口自然增长率与出生率、死亡率有关。"},{h:"人口密度",t:"人口密度 = 人口数 ÷ 面积。东亚、南亚、欧洲西部、北美东部稠密；干旱、高寒、湿热雨林地区稀疏。"},{h:"人口问题",t:"不同地区面临的问题不同：有的增长过快，有的老龄化严重，都要因地制宜地应对。"},{h:"人种",t:"人种是根据体质特征的大致划分，差异是长期适应环境的结果。同属人类，没有优劣之分。"}],figure:{slot:"ch5-1/population-density",page:93,caption:"世界人口密度分布图"},extend:["联合国《世界人口展望 2024》估计，全球人口在 2024 年约 82 亿，预计 2080 年代达到约 103 亿的峰值（更新数据，非课本原文）。","我国 2022 年起人口出现负增长，老龄化程度加深，这是正在发生的人口变化。"],hint:"讲人种时坚持「差异—适应—平等」三个词：差异来自环境适应，人与人在人格和权利上没有高低。",build(i,t){const e=ze(i),n=Ne(i,"颜色越深人口越稠密。点一点区域，看看稠密或稀疏的原因。");let s="density",r=2024,a=null,o=null;const c=()=>{const l=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-200)*2)),_=l/2;return{x:(e.w-l)/2,y:50+Math.max(0,(e.h-200-_)/2),w:l,h:_}};function f(){e.clear("#f6eedd");const l=e.ctx,_=c();l.save(),l.fillStyle="#cfe0dc",yt(l,_.x,_.y,_.w,_.h,8),l.fill(),l.beginPath(),yt(l,_.x,_.y,_.w,_.h,8),l.clip(),l.translate(_.x,_.y),Ze(l,_.w,_.h,{step:30,color:"rgba(255,255,255,.2)"}),sn(l,_.w,_.h,{fill:"#e3d6b8",stroke:"rgba(105,90,62,.4)"}),l.save(),l.beginPath();for(const S of br){const d=Vt(S.lon,S.lat,_.w,_.h);l.moveTo(d.x,d.y),l.arc(d.x,d.y,S.r/360*_.w,0,Math.PI*2)}l.clip(),l.globalCompositeOperation="multiply";for(const S of br){const d=Vt(S.lon,S.lat,_.w,_.h),v=S.r/360*_.w,m=l.createRadialGradient(d.x,d.y,0,d.x,d.y,v);m.addColorStop(0,"rgba(150,75,45,.85)"),m.addColorStop(.6,"rgba(180,110,70,.5)"),m.addColorStop(1,"rgba(180,110,70,0)"),l.fillStyle=m,l.beginPath(),l.arc(d.x,d.y,v,0,Math.PI*2),l.fill()}l.restore();for(const S of Ha){const d=Vt(S.lon,S.lat,_.w,_.h);l.strokeStyle="rgba(90,110,120,.55)",l.setLineDash([3,3]),l.lineWidth=1,l.beginPath(),l.ellipse(d.x,d.y,S.r/360*_.w,S.r/360*_.w*.55,0,0,Math.PI*2),l.stroke(),l.setLineDash([])}for(const S of br){const d=Vt(S.lon,S.lat,_.w,_.h);at(l,9,700),l.fillStyle="#fffdf6",l.strokeStyle="rgba(90,50,30,.6)",l.lineWidth=2.4,l.textAlign="center",l.strokeText(S.name,d.x,d.y),l.fillText(S.name,d.x,d.y)}for(const S of Ha){const d=Vt(S.lon,S.lat,_.w,_.h);at(l,8,600),l.fillStyle="rgba(60,80,90,.85)",l.textAlign="center",l.fillText(S.name,d.x,d.y-4)}l.textAlign="left",l.restore(),at(l,10,600),l.fillStyle="#5b5040",l.fillText("世界人口密度分布示意（颜色越深越稠密）",_.x+2,_.y-8);const E=_.x+_.w-138,u=_.y+_.h-30,w=l.createLinearGradient(E,0,E+80,0);w.addColorStop(0,"rgba(180,110,70,.15)"),w.addColorStop(1,"rgba(150,75,45,.9)"),l.fillStyle="rgba(255,251,241,.9)",yt(l,E-6,u-14,136,26,4),l.fill(),l.fillStyle=w,l.fillRect(E,u-8,80,9),at(l,7.5,500),l.fillStyle="#4a4236",l.fillText("疏 → 密",E+30,u+9),n.textContent="人口稠密区多分布在平原、沿海和气候适宜的地方；干旱、高寒、湿热地区人口稀疏。"}function g(){e.clear("#f6eedd");const l=e.ctx,_=Math.max(180,e.w-40),E=Math.min(e.h-210,280),u=20,w=62,S=40,d=24,v=C=>u+S+(C-1800)/224*(_-S-10),m=C=>w+(1-C/90)*(E-d-8);l.save(),l.fillStyle="rgba(255,253,246,.72)",yt(l,u,w,_,E,8),l.fill(),l.strokeStyle="rgba(140,115,80,.25)",l.stroke();for(let C=0;C<=80;C+=20)l.strokeStyle="rgba(140,115,80,.12)",l.beginPath(),l.moveTo(u+S,m(C)),l.lineTo(u+_-10,m(C)),l.stroke(),at(l,8,500),l.fillStyle="#8a7c63",l.fillText(`${C} 亿`,u+4,m(C)+3);l.beginPath(),l.moveTo(v(1800),m(0)),ti.forEach(([C,R])=>l.lineTo(v(C),m(R))),l.lineTo(v(2024),m(0)),l.closePath();const p=l.createLinearGradient(0,w,0,w+E);p.addColorStop(0,"rgba(194,113,79,.45)"),p.addColorStop(1,"rgba(194,113,79,.06)"),l.fillStyle=p,l.fill(),l.beginPath(),ti.forEach(([C,R],P)=>P===0?l.moveTo(v(C),m(R)):l.lineTo(v(C),m(R))),l.strokeStyle=ce.clay,l.lineWidth=2.2,l.stroke();const A=y(r);l.strokeStyle="rgba(47,111,106,.5)",l.setLineDash([4,4]),l.beginPath(),l.moveTo(v(r),w+6),l.lineTo(v(r),w+E-d),l.stroke(),l.setLineDash([]),l.beginPath(),l.arc(v(r),m(A),5.5,0,Math.PI*2),l.fillStyle=ce.teal,l.fill(),l.strokeStyle="#fffdf6",l.lineWidth=1.6,l.stroke();for(const C of[1800,1900,1950,2e3,2024])at(l,8,500),l.fillStyle="#8a7c63",l.textAlign="center",l.fillText(String(C),v(C),w+E-8);l.textAlign="left",l.restore(),o==null||o.set("y",`${r} 年`),o==null||o.set("p",`${A.toFixed(1)} 亿`),o==null||o.set("g",r<1950?"较慢":r<2e3?"加快":"放缓"),n.textContent=`${r} 年，世界人口约 ${A.toFixed(1)} 亿。人口增长先慢后快，近几十年速度开始放缓。`}function y(l){for(let _=1;_<ti.length;_++)if(l<=ti[_][0]){const[E,u]=ti[_-1],[w,S]=ti[_];return u+(l-E)/(w-E)*(S-u)}return ti[ti.length-1][1]}function x(){e.clear("#f6eedd");const l=e.ctx,_=c();l.save(),l.fillStyle="#cfe0dc",yt(l,_.x,_.y,_.w,_.h,8),l.fill(),l.beginPath(),yt(l,_.x,_.y,_.w,_.h,8),l.clip(),l.translate(_.x,_.y),Ze(l,_.w,_.h,{step:30,color:"rgba(255,255,255,.2)"}),sn(l,_.w,_.h,{fill:"#eee4cc",stroke:"rgba(105,90,62,.4)"});const E=[[110,30,32,20,"#e0c08a"],[78,20,16,12,"#e0c08a"],[15,50,22,14,"#e8d9c8"],[-100,45,22,16,"#e8d9c8"],[10,0,22,22,"#8a6a55"],[25,-20,14,16,"#8a6a55"]];for(const[u,w,S,d,v]of E){const m=Vt(u,w,_.w,_.h);l.fillStyle=v,l.globalAlpha=.4,l.beginPath(),l.ellipse(m.x,m.y,S/360*_.w,d/180*_.h,0,0,Math.PI*2),l.fill()}l.globalAlpha=1,l.restore(),at(l,10,600),l.fillStyle="#5b5040",l.fillText("三大人种的大致分布（示意）",_.x+2,_.y-8),at(l,9,500),l.fillStyle="#7a6c58",l.fillText("人种差异是长期适应环境形成的外貌差异；同属人类，没有优劣。",_.x,_.y+_.h+18),n.textContent="三大人种只是根据体质特征的大致划分，分布呈交错状态，并不存在「纯血统」的界线。"}function M(){s==="density"?f():s==="growth"?g():x()}e.onFrame=M,e.canvas.addEventListener("pointerup",l=>{if(s!=="density")return;const _=c(),E=e.canvas.getBoundingClientRect(),u=l.clientX-E.left,w=l.clientY-E.top,S=(u-_.x)/_.w*360-180,d=90-(w-_.y)/_.h*180;let v=null,m=1e9;for(const p of br){const A=((S-p.lon)/p.r)**2+((d-p.lat)/p.r)**2;A<1&&A<m&&(m=A,v={name:p.name,level:p.level,why:p.why})}for(const p of Ha){const A=((S-p.lon)/p.r)**2+((d-p.lat)/(p.r*.6))**2;A<1&&A<m&&(m=A,v={name:p.name,level:"稀疏",why:p.why})}v&&(a==null||a.set("r",v.name),a==null||a.set("l",v.level),a==null||a.set("w",v.why),Ke(i,`${v.name}：${v.level}｜${v.why}`,2400))});const T=F("div");t.appendChild(T);const b=F("div",{class:"ctl-group"});t.appendChild(b);function h(){if(b.innerHTML="",s==="density")a=ie(b,[{key:"r",label:"区域",value:"点地图"},{key:"l",label:"疏密",value:"—"},{key:"w",label:"原因",value:"—"}]),Ht(b,"人口密度 = 人口数 ÷ 面积。底图为示意，颜色深浅表示相对疏密。");else if(s==="growth")xn(b,{label:"年份",min:1800,max:2024,step:1,value:r,format:l=>`${l}`,onInput:l=>{r=l,g()}}),o=ie(b,[{key:"y",label:"年份",value:"2024 年"},{key:"p",label:"世界人口",value:"82 亿"},{key:"g",label:"增长速度",value:"放缓"}]),Ht(b,"数据为联合国人口司等公开资料的约值；2024 年约 82 亿属于更新数据。");else{Is(b,Ic.map(l=>({label:l.name,onClick:()=>Ke(i,`${l.name}：${l.regions}`,2600)})));for(const l of Ic)b.appendChild(F("p",{class:"ctl-note",text:`${l.name}：${l.regions}。${l.text}`}));Ht(b,"人种划分只反映体质特征的地区差异，不表示智力或文化的高低。")}}return Ae(T,{options:[{v:"density",label:"人口分布"},{v:"growth",label:"人口增长"},{v:"race",label:"人种"}],value:"density",onChange:l=>{s=l,h(),M()}}),h(),M(),()=>e.destroy()}},Gm={id:"ch5-2",chapterId:"ch5",kicker:"第五章 · 第二节",title:"城镇与乡村",page:98,headings:["乡村景观与城镇景观","城乡的变化与联系"],intro:"同样一块土地，可以是农田环绕的村庄，也可以是高楼林立的城镇。景观的差别，来自人们生产生活方式的不同。",points:[{h:"乡村",t:"人口较少，多与农业生产相关，房屋密度较低，商业和公共服务相对较少，周围常有农田，自然风貌保留较多。"},{h:"城镇",t:"人口较多，多与工业、服务业相关，建筑更高更密，商业和公共服务更集中。"},{h:"选址",t:"聚落的形成常考虑水源、地形、交通、资源等条件；河流沿岸、平原和交通便利处更容易发展。"},{h:"联系",t:"城乡之间有人口、产品、信息的流动；城镇化过程中也会出现交通、住房、环境等问题，需要合理规划。"}],figure:{slot:"ch5-2/village-city",page:99,caption:"乡村景观与城镇景观对比"},extend:["我国常住人口城镇化率 2023 年约 66%，不同地区差异较大（更新数据，非课本原文）。"],hint:"让学生对比两张照片里的「房子高度、道路密度、土地利用」，再归纳乡村与城镇的差别。",build(i,t){const e=Ln(i,{fov:38,dist:19,minDist:12,maxDist:34,autoRotate:.03});e.rig.pitch=.5,e.rig.yaw=.28,e.rig.target.set(-2.2,0,0);const n=Ne(i,"切换乡村与城镇：同一块土地上，房子、道路和用地都变了。"),s=new mt(new le(26,.4,20),kt(11124107));s.position.y=-.2,s.receiveShadow=!0,e.root.add(s);const r=new mt(new le(26,.06,2.2),new Te({color:9418424,roughness:.3}));r.position.set(0,.02,4.4),e.root.add(r);const a=new mt(new le(26,.1,.3),kt(14272934));a.position.set(0,.04,3.2),e.root.add(a);const o=new mt(new le(26,.05,1.1),kt(15129021));o.position.set(0,.03,1.6),e.root.add(o);const c=new Yt;e.root.add(c);const f=[[-6,-2.4],[-4.3,-3.6],[-2.2,-2],[-5.2,-.6]];for(const[P,U]of f){const N=new Yt,D=new mt(new le(1.05,.8,.9),kt(15721161));D.position.y=.4,D.castShadow=!0;const O=new mt(new vn(.86,.6,4),kt(11036495));O.position.y=1.05,O.rotation.y=Math.PI/4,O.castShadow=!0,N.add(D,O),N.position.set(P,0,U),c.add(N)}for(let P=0;P<4;P++){const U=new mt(new le(2.4,.05,1.4),kt(P%2?13225870:11781018));U.position.set(-6.4+P%2*2.7,.03,-6+Math.floor(P/2)*1.7),c.add(U)}for(let P=0;P<6;P++){const U=yh(.75+P%3*.15,7177817);U.position.set(-7.4+P*.9,0,-4.6+Math.sin(P)*.5),c.add(U)}const g=new Yt;e.root.add(g),[[-6.2,-2.6,3],[-4.2,-3.4,2.2],[-2,-2.2,3.6],[-5.6,-.4,1.8],[-.4,-3.4,2.8],[1.4,-2.4,2]].forEach(([P,U,N],D)=>{const O=new mt(new le(1.3,N,1.2),kt(D%3===0?14273972:D%3===1?13352356:14866109));O.position.set(P,N/2,U),O.castShadow=!0,g.add(O);const G=new Te({color:9417653,emissive:2767418,emissiveIntensity:.2});for(let V=0;V<Math.floor(N/.55);V++)for(let X=0;X<2;X++){const Q=new mt(new le(.22,.22,.03),G);Q.position.set(P-.28+X*.56,.5+V*.55,U+.61),g.add(Q)}});const x=new mt(new le(6,.06,3),kt(15129024));x.position.set(.6,.03,-4.6),g.add(x);const M=new mt(new le(2.2,.9,1.4),kt(14263361));M.position.set(3.4,.45,-3.6),M.castShadow=!0,g.add(M);const T=[{name:"甲地",x:-3.2,z:2.5,pros:"靠近河流，取水方便，地形平坦",cons:"离河太近，洪水期有被淹的风险"},{name:"乙地",x:3.8,z:.2,pros:"紧邻道路，交通便利，便于运输",cons:"占用耕地，噪声和尾气影响较大"},{name:"丙地",x:6.2,z:-4.8,pros:"地势较高，排水好，远离洪水",cons:"离水源和道路较远，取水运输不便"}],b=new Yt,h=[];for(const P of T){const U=new mt(new nn(.035,.035,1.2,8),kt(9071173));U.position.set(P.x,.6,P.z);const N=new mt(new le(.5,.3,.04),kt(12742991));N.position.set(P.x+.27,1.05,P.z);const D=new mt(new nn(.62,.62,.06,18),new Te({color:15983812,transparent:!0,opacity:.85}));D.position.set(P.x,.03,P.z),D.userData.pick=P.name,U.userData.pick=P.name,N.userData.pick=P.name;const O=be(P.name,{size:.5,bg:"rgba(255,252,243,.9)",color:"#8a5a3f"});O.position.set(P.x,1.6,P.z),b.add(U,N,D,O),h.push(D,U,N)}b.visible=!1,e.root.add(b);const l=new Yt,_=[{from:new H(-6,1.4,-1),to:new H(-1.5,2.6,-3),label:"农产品",color:8362602},{from:new H(-4.5,1,-2.5),to:new H(1,2.2,-3.6),label:"劳动力",color:12742991},{from:new H(.5,1.8,-3.4),to:new H(-5.4,1.2,-1.8),label:"服务",color:4157322}],E=[];for(const P of _){const U=P.from.clone().add(P.to).multiplyScalar(.5);U.y+=2.4;const N=new hh(P.from,U,P.to),D=new yn(new se().setFromPoints(N.getPoints(40)),new qe({color:P.color,transparent:!0,opacity:.8}));l.add(D);const O=new mt(new ye(.09,8,6),kt(P.color,{flat:!1}));l.add(O),E.push({mesh:O,curve:N,t:Math.random(),speed:.18});const G=be(P.label,{size:.46,bg:"rgba(255,252,243,.86)",color:"#4a4236"});G.position.copy(U).add(new H(0,.4,0)),l.add(G)}l.visible=!1,e.root.add(l);let u="land",w=!1;const S=ie(t,[{key:"a",label:"人口",value:"较少"},{key:"b",label:"主要产业",value:"农业"},{key:"c",label:"建筑",value:"低、稀疏"}]);function d(P){w=P,c.visible=!P,g.visible=P,S.set("a",P?"较多":"较少"),S.set("b",P?"工业、服务业":"农业"),S.set("c",P?"高、密集":"低、稀疏"),n.textContent=P?"城镇：人口多，建筑高而密，商业和公共服务集中，道路网密集。":"乡村：人口少，房屋矮而疏，周围是农田，自然风貌保留较多。",e.rig.dist=P?19:20}const v=P=>{if(u!=="site")return;const U=zs(e,P,h);if(!U)return;const N=T.find(D=>D.name===U);N&&(S.set("a",N.name),S.set("b",N.pros),S.set("c",N.cons),n.textContent=`${N.name}：优点是${N.pros}；不足是${N.cons}。`)};e.canvas.addEventListener("pointerup",v);const m=F("div");t.appendChild(m);const p=F("div",{class:"chip-row"}),A=F("button",{class:"chip on",type:"button",text:"乡村景观"}),C=F("button",{class:"chip",type:"button",text:"城镇景观"});A.addEventListener("click",()=>{A.classList.add("on"),C.classList.remove("on"),d(!1)}),C.addEventListener("click",()=>{C.classList.add("on"),A.classList.remove("on"),d(!0)}),p.append(A,C),t.insertBefore(p,m);const R=()=>{u==="land"?(p.style.display="",S.set("a",w?"较多":"较少"),S.set("b",w?"工业、服务业":"农业"),S.set("c",w?"高、密集":"低、稀疏"),Ht(t,"景观差异来自生产生活方式：农业需要大面积土地，工业和服务业更依赖集聚。")):u==="site"?(p.style.display="none",S.set("a","点一处甲/乙/丙"),S.set("b","—"),S.set("c","—"),Ht(t,"选址要考虑水源、地形、交通和灾害风险；没有十全十美的地点，要权衡利弊。")):(p.style.display="none",S.set("a","农产品"),S.set("b","劳动力"),S.set("c","服务"),Ht(t,"城乡联系：农产品、劳动力流向城镇，服务、资金和信息回流乡村。"))};return Ae(m,{options:[{v:"land",label:"景观对比"},{v:"site",label:"聚落选址"},{v:"flow",label:"城乡联系"}],value:"land",onChange:P=>{u=P,b.visible=P==="site",l.visible=P==="flow",c.visible=P==="flow"?!0:P==="land"?!w:!1,g.visible=P==="flow"?!0:P==="land"?w:!1,P==="site"&&(c.visible=!1,g.visible=!1,n.textContent="点一处标记：把聚落放在哪里更合适？看看它的利与弊。"),P==="flow"&&(n.textContent="两条弧线把乡村和城镇连起来：产品、劳动力和服务在流动。"),P==="land"&&d(w),R()}}),t.insertBefore(S.row,p),R(),d(!1),e.onFrame(P=>{if(u==="flow")for(const U of E)U.t=(U.t+P*U.speed)%1,U.mesh.position.copy(U.curve.getPointAt(U.t))}),hn(()=>e.canvas.removeEventListener("pointerup",v),()=>e.dispose())}},kn=[{name:"汉语",speakers:"使用人数最多",color:"#c2714f",regions:"中国及东南亚的华人社区",fact:"汉语是联合国六种工作语言之一，使用人数居世界首位。",zones:[[110,32,18,14],[103,2,8,6],[-120,38,4,3]]},{name:"英语",speakers:"使用范围最广",color:"#3f6f8a",regions:"英国、美国、加拿大、澳大利亚、新西兰、印度等",fact:"英语是联合国工作语言之一，在国际交往中使用范围最广。",zones:[[-2,54,5,4],[-98,40,16,9],[135,-25,10,7],[78,22,9,7],[-75,45,8,5]]},{name:"西班牙语",speakers:"拉丁美洲广泛使用",color:"#d9a441",regions:"西班牙、墨西哥及南美洲多数国家",fact:"西班牙语是联合国工作语言之一，在拉丁美洲使用广泛。",zones:[[-4,40,5,4],[-100,22,10,7],[-60,-15,12,12]]},{name:"法语",speakers:"非洲多国官方语言",color:"#7f9a6a",regions:"法国、非洲西部和中部、加拿大魁北克等",fact:"法语是联合国工作语言之一，在非洲有大量使用者。",zones:[[2,47,6,4],[15,10,14,10],[-73,47,5,4]]},{name:"俄语",speakers:"东欧和中亚",color:"#8a7ba8",regions:"俄罗斯及周边国家",fact:"俄语是联合国工作语言之一，主要分布在东欧和中亚。",zones:[[90,60,30,10],[60,45,12,6]]},{name:"阿拉伯语",speakers:"西亚和北非",color:"#a8823c",regions:"西亚、北非的阿拉伯国家",fact:"阿拉伯语是联合国工作语言之一，通行于西亚和北非。",zones:[[45,25,14,8],[10,27,16,7]]}],Ga=[{name:"基督教",color:"#8a7ba8",zones:[[10,50,20,10],[-100,38,16,10],[-60,-20,10,12],[140,-28,8,6]]},{name:"伊斯兰教",color:"#4f8f7a",zones:[[45,25,15,9],[10,25,16,8],[70,35,9,6],[110,-5,10,5]]},{name:"佛教",color:"#d9a441",zones:[[105,25,14,10],[100,12,8,7],[80,25,5,4]]},{name:"印度教",color:"#c2714f",zones:[[80,22,7,6]]}],Vm={id:"ch5-3",chapterId:"ch5",kicker:"第五章 · 第三节",title:"多样的文化",page:103,headings:["不同的语言和宗教","文化景观"],intro:"语言、宗教、习俗、建筑和艺术，构成了世界各地不同的文化景观。了解差异，是为了更好地尊重。",points:[{h:"文化的多样性",t:"世界文化是多样的，语言、宗教、习俗、建筑和艺术都是常见的表现。"},{h:"六种工作语言",t:"汉语、英语、法语、俄语、西班牙语、阿拉伯语是联合国的工作语言；汉语使用人数最多，英语使用范围最广。"},{h:"主要宗教",t:"基督教、伊斯兰教、佛教、印度教等是世界主要宗教，分布不同，都应受到尊重。"},{h:"传播与交融",t:"文化会随人口迁移和交往而传播、交融；要用尊重的态度认识不同的文化。"}],figure:{slot:"ch5-3/languages",page:104,caption:"世界主要语言和宗教分布"},extend:["语言会消失：据联合国教科文组织统计，世界上约有 40% 的语言面临消失风险，保护语言多样性也是保护文化。"],hint:"先问学生「你会说几种语言／方言」，再引出语言分布；讲宗教时只作客观介绍，不比较高低。",build(i,t){const e=ze(i),n=Ne(i,"点一种语言，看它主要分布在哪里。");let s="lang",r=0;const a=[!0,!0,!1,!1],o=()=>{const x=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-200)*2)),M=x/2;return{x:(e.w-x)/2,y:50+Math.max(0,(e.h-200-M)/2),w:x,h:M}};function c(){e.clear("#f6eedd");const x=e.ctx,M=o();if(x.save(),x.fillStyle="#cfe0dc",yt(x,M.x,M.y,M.w,M.h,8),x.fill(),x.beginPath(),yt(x,M.x,M.y,M.w,M.h,8),x.clip(),x.translate(M.x,M.y),Ze(x,M.w,M.h,{step:30,color:"rgba(255,255,255,.2)"}),sn(x,M.w,M.h,{fill:"#eee3c9",stroke:"rgba(105,90,62,.4)"}),s==="lang"){const T=kn[r];for(const b of T.zones){const h=Vt(b[0],b[1],M.w,M.h);x.fillStyle=T.color,x.globalAlpha=.55,x.beginPath(),x.ellipse(h.x,h.y,b[2]/360*M.w,b[3]/180*M.h,0,0,Math.PI*2),x.fill()}x.globalAlpha=1}else Ga.forEach((T,b)=>{if(a[b])for(const h of T.zones){const l=Vt(h[0],h[1],M.w,M.h);x.fillStyle=T.color,x.globalAlpha=.5,x.beginPath(),x.ellipse(l.x,l.y,h[2]/360*M.w,h[3]/180*M.h,0,0,Math.PI*2),x.fill()}}),x.globalAlpha=1;x.restore(),at(x,10,600),x.fillStyle="#5b5040",x.fillText(s==="lang"?"世界主要语言分布（示意）":"世界主要宗教分布（示意）",M.x+2,M.y-8),s==="lang"?n.textContent=`${kn[r].name}：${kn[r].regions}。${kn[r].fact}`:n.textContent="不同宗教的分布相互交错；介绍只作客观说明，尊重每一种信仰。"}e.onFrame=c;const f=F("div");t.appendChild(f);const g=F("div",{class:"ctl-group"});t.appendChild(g);function y(){if(g.innerHTML="",s==="lang")Is(g,kn.map((x,M)=>({label:x.name,on:M===r,onClick:()=>{r=M,y(),c(),Ke(i,`${x.name}：${x.speakers}`,1800)}}))),g.appendChild(F("div",{class:"lang-fact"},F("p",{class:"ctl-note",text:`${kn[r].name} · ${kn[r].speakers}`}),F("p",{class:"ctl-note",text:kn[r].regions}),F("p",{class:"ctl-note",text:kn[r].fact}))),Ht(g,"语言分布为示意；汉语使用人数最多，英语使用范围最广，这是课本的结论。");else{Is(g,Ga.map((x,M)=>({label:x.name,on:a[M],onClick:()=>{a[M]=!a[M],y(),c()}})));for(const x of Ga)g.appendChild(F("p",{class:"ctl-note",text:`${x.name}：分布示意见地图图层。`}));Ht(g,"宗教介绍保持中性、尊重，不评判、不戏说；图层可分开显示，避免叠在一起。")}}return Ae(f,{options:[{v:"lang",label:"语言"},{v:"religion",label:"宗教"}],value:"lang",onChange:x=>{s=x,y(),c()}}),y(),c(),()=>e.destroy()}},Uc=new Set(["United States of America","Canada","United Kingdom","France","Germany","Italy","Spain","Portugal","Netherlands","Belgium","Switzerland","Austria","Sweden","Norway","Denmark","Finland","Ireland","Iceland","Japan","South Korea","Australia","New Zealand","Israel","Singapore","Czechia","Poland","Greece","Hungary","Slovakia","Slovenia","Estonia","Latvia","Lithuania","Croatia"]),zn=[{name:"东亚—东南亚—苏伊士—欧洲",color:"#c2714f",points:[[121,31],[110,10],[80,5],[55,15],[43,12],[32,30],[10,37],[4,52]],d:"经马六甲海峡、苏伊士运河，是亚欧之间最繁忙的航线之一，运量大、成本低。"},{name:"东亚—太平洋—巴拿马—北美东岸",color:"#3f6f8a",points:[[121,31],[150,40],[180,45],[-140,40],[-100,20],[-79,9],[-70,30]],d:"跨太平洋航线连接东亚与北美，巴拿马运河缩短了大西洋与太平洋之间的航程。"},{name:"波斯湾—印度洋—马六甲—东亚",color:"#7f9a6a",points:[[50,27],[60,20],[75,8],[95,5],[105,15],[121,31]],d:"石油运输的重要通道，马六甲海峡是必经之地。"}],Va=[{name:"气候变化",d:"减少温室气体排放，需要各国共同承诺与协作。"},{name:"贫困",d:"消除贫困、改善教育医疗，是国际合作的长期目标。"},{name:"传染病",d:"疫情没有国界，信息共享和疫苗合作至关重要。"},{name:"粮食安全",d:"稳定粮食生产和贸易，帮助缺粮地区渡过难关。"}],Wm={id:"ch6",chapterId:"ch6",kicker:"第六章",title:"发展与合作",page:109,headings:["不同国家发展水平差异","交通运输的作用","加强国际合作"],intro:"世界上的国家和地区，自然条件与开发历程不同，发展水平有差异；交通运输把世界连成一张网，合作则让这张网更结实。",points:[{h:"发展差异",t:"发达国家与发展中国家是综合发展程度的概括，不能用来评判民族或文化的优劣。"},{h:"交通运输",t:"海运运量大、成本低，是国际贸易的主要方式；港口、航线和陆路通道把不同地区联系起来。"},{h:"国际合作",t:"联合国是重要的国际组织，推动和平与发展；应对气候、贫困、疫病等问题需要各国合作。"},{h:"合作共赢",t:"合作有助于缩小发展差距、应对全球性问题，实现共同发展。"}],figure:{slot:"ch6/world-development",page:110,caption:"发达国家与发展中国家的分布"},extend:["联合国 2015 年提出 17 个可持续发展目标（SDGs），涵盖消除贫困、优质教育、气候行动等，是当今国际合作的重要框架。"],hint:"避免把国家简单贴标签：说「发展水平」，不说「好国家／坏国家」；用具体指标解释差异。",build(i,t){const e=ze(i),n=Ne(i,"点一个国家，看它的发展水平和位置。");let s="country",r=0,a=null,o=0,c=0;const f=[];let g=null,y={x:0,y:0};const x=()=>{const w=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-200)*2)),S=w/2;return{x:(e.w-w)/2,y:50+Math.max(0,(e.h-200-S)/2),w,h:S}};function M(){e.clear("#f6eedd");const w=e.ctx,S=x();w.save(),w.fillStyle="#cfe0dc",yt(w,S.x,S.y,S.w,S.h,8),w.fill(),w.beginPath(),yt(w,S.x,S.y,S.w,S.h,8),w.clip(),w.translate(S.x,S.y),Ze(w,S.w,S.h,{step:30,color:"rgba(255,255,255,.18)"}),sn(w,S.w,S.h,{fill:"#d9cba8",stroke:"rgba(105,90,62,.25)"});for(const d of es){if(!d.r[0])continue;const v=Uc.has(d.n);w.fillStyle=v?"rgba(47,111,106,.55)":"rgba(217,164,65,.45)",w.beginPath(),d.r[0].forEach(([m,p],A)=>{const C=Vt(m,p,S.w,S.h);A===0?w.moveTo(C.x,C.y):w.lineTo(C.x,C.y)}),w.closePath(),w.fill()}w.restore(),w.fillStyle="rgba(255,251,241,.9)",yt(w,S.x+8,S.y+8,150,44,5),w.fill(),w.fillStyle="rgba(47,111,106,.55)",w.fillRect(S.x+16,S.y+16,12,9),w.fillStyle="rgba(217,164,65,.45)",w.fillRect(S.x+16,S.y+33,12,9),at(w,9,500),w.fillStyle="#4a4236",w.fillText("发达国家（示意）",S.x+34,S.y+24),w.fillText("发展中国家（示意）",S.x+34,S.y+41),at(w,10,600),w.fillStyle="#5b5040",w.fillText("发展水平差异（示意，不作政治边界判定）",S.x+2,S.y-8),n.textContent="发达国家多分布在欧洲、北美和大洋洲；发展中国家数量多，主要分布在亚洲、非洲和拉丁美洲。"}function T(){e.clear("#f6eedd");const w=e.ctx,S=x();w.save(),w.fillStyle="#cfe0dc",yt(w,S.x,S.y,S.w,S.h,8),w.fill(),w.beginPath(),yt(w,S.x,S.y,S.w,S.h,8),w.clip(),w.translate(S.x,S.y),Ze(w,S.w,S.h,{step:30,color:"rgba(255,255,255,.18)"}),sn(w,S.w,S.h,{fill:"#e3d6b8",stroke:"rgba(105,90,62,.4)"}),zn.forEach((v,m)=>{const p=m===r;w.strokeStyle=v.color,w.globalAlpha=p?.95:.35,w.lineWidth=p?2.6:1.4,w.beginPath(),v.points.forEach(([O,G],V)=>{const X=Vt(O,G,S.w,S.h);V===0?w.moveTo(X.x,X.y):w.lineTo(X.x,X.y)}),w.stroke();const A=(o*.06+m*.3)%1,C=Math.min(v.points.length-2,Math.floor(A*(v.points.length-1))),R=Vt(v.points[C][0],v.points[C][1],S.w,S.h),P=Vt(v.points[C+1][0],v.points[C+1][1],S.w,S.h),U=A*(v.points.length-1)-C,N=R.x+(P.x-R.x)*U,D=R.y+(P.y-R.y)*U;w.globalAlpha=1,w.fillStyle=p?v.color:"rgba(120,110,90,.5)",w.beginPath(),w.moveTo(N,D-5),w.lineTo(N+5,D+3),w.lineTo(N-5,D+3),w.closePath(),w.fill()}),w.globalAlpha=1;const d=[[121,31,"上海"],[104,1,"新加坡"],[4,52,"鹿特丹"],[-118,34,"洛杉矶"],[55,25,"迪拜"],[-79,9,"巴拿马"]];for(const[v,m,p]of d){const A=Vt(v,m,S.w,S.h);w.beginPath(),w.arc(A.x,A.y,3,0,Math.PI*2),w.fillStyle="#fffdf6",w.fill(),w.strokeStyle="#3f5b74",w.lineWidth=1.2,w.stroke(),at(w,8,600),w.fillStyle="#2f3f4a",w.fillText(p,A.x+5,A.y-3)}w.restore(),w.fillStyle="rgba(255,251,241,.9)",yt(w,S.x+8,S.y+8,200,26,4),w.fill(),at(w,9,600),w.fillStyle="#4a4236",w.fillText(zn[r].name,S.x+14,S.y+24),at(w,10,600),w.fillStyle="#5b5040",w.fillText("世界主要海运航线（示意）",S.x+2,S.y-8),n.textContent=zn[r].d}function b(){e.clear("#f6eedd");const w=e.ctx,S=Math.max(180,e.w-28),d=Math.min(S*.52,340),v=Math.min(e.h-220,240),m=(e.w-d)/2,p=70;w.fillStyle="rgba(47,111,106,.08)",yt(w,m,p,d,v,16),w.fill(),w.strokeStyle="rgba(47,111,106,.45)",w.lineWidth=1.6,w.setLineDash([6,4]),w.stroke(),w.setLineDash([]),at(w,12,700),w.fillStyle="#2f6f6a",w.textAlign="center",w.fillText("共同解决",m+d/2,p+22),w.textAlign="left",f.forEach((R,P)=>{const U=(d-24)/2,N=m+12+P%2*(U+4),D=p+34+Math.floor(P/2)*46;w.fillStyle="rgba(255,253,246,.92)",yt(w,N,D,U-4,38,6),w.fill(),w.strokeStyle="rgba(47,111,106,.4)",w.stroke(),at(w,9.5,600),w.fillStyle="#2f5f5a",w.fillText(R,N+7,D+15),at(w,7.6,400),w.fillStyle="#7a6c58",w.fillText(Va.find(O=>O.name===R).d.slice(0,16)+"…",N+7,D+29)});const A=Math.min(96,(S-24-12)/4),C=Math.min(e.h-96,p+v+24);Va.forEach((R,P)=>{if(f.includes(R.name))return;const U=14+P*(A+6),N=g===R.name,D=N?y.x-A/2:U,O=N?y.y-22:C;w.fillStyle="#fffdf6",yt(w,D,O,A,44,6),w.fill(),w.strokeStyle=N?ce.teal:"rgba(140,115,80,.35)",w.lineWidth=N?2:1,w.stroke(),at(w,10,600),w.fillStyle="#4a4236",w.textAlign="center",w.fillText(R.name,D+A/2,O+20),at(w,8,400),w.fillStyle="#9a8d7b",w.fillText("拖到盘子里",D+A/2,O+34),w.textAlign="left"}),at(w,9,500),w.fillStyle="#8a7c63",w.fillText(`已放入 ${f.length} / 4 个议题`,14,e.h-18),n.textContent=f.length?`已放入 ${f.length} 个议题：全球性问题需要各国共同应对。`:"把下面的议题卡片拖进「共同解决」盘子里。"}function h(){s==="country"?M():s==="transport"?T():b()}e.onFrame=h,e.canvas.addEventListener("pointerup",w=>{const S=e.canvas.getBoundingClientRect(),d=w.clientX-S.left,v=w.clientY-S.top;if(s==="country"){let m=function(P){return Math.hypot(P.c[0]-A,P.c[1]-C)};const p=x();if(d<p.x||d>p.x+p.w||v<p.y||v>p.y+p.h)return;const A=(d-p.x)/p.w*360-180,C=90-(v-p.y)/p.h*180;let R=es.find(P=>P.r[0]&&Mh(P.r[0],A,C));if(R||(R=es.filter(P=>P.r[0]).sort((P,U)=>m(P)-m(U))[0]),R&&m(R)<30){const P=Uc.has(R.n),U=R.zh||R.n;a==null||a.set("n",U),a==null||a.set("s",P?"发达国家":"发展中国家"),a==null||a.set("p",`${R.c[0].toFixed(0)}°, ${R.c[1].toFixed(0)}°`),Ke(i,`${U}：${P?"发达国家":"发展中国家"}（按综合发展程度概括）`,2400)}return}if(s==="transport"){const m=x(),p=(d-m.x)/m.w*360-180,A=90-(v-m.y)/m.h*180;let C=-1,R=1e9;zn.forEach((P,U)=>{P.points.forEach(([N,D])=>{const O=Math.hypot(N-p,A-D);O<R&&(R=O,C=U)})}),C>=0&&R<20&&(r=C,a==null||a.set("r",zn[C].name),a==null||a.set("d",zn[C].d),h());return}if(s==="coop"){const m=Math.max(180,e.w-28),p=Math.min(m*.52,340),A=Math.min(e.h-220,240),C=(e.w-p)/2,R=70;g&&d>C&&d<C+p&&v>R&&v<R+A&&(f.includes(g)||f.push(g),g=null,b());return}}),e.canvas.addEventListener("pointerdown",w=>{if(s!=="coop")return;const S=e.canvas.getBoundingClientRect(),d=w.clientX-S.left,v=w.clientY-S.top,m=Math.max(180,e.w-28),p=Math.min(96,(m-24-12)/4),A=Math.min(e.h-96,70+Math.min(e.h-220,240)+24);Va.forEach((C,R)=>{if(f.includes(C.name))return;const P=14+R*(p+6);d>P&&d<P+p&&v>A&&v<A+44&&(g=C.name,y={x:d,y:v},e.canvas.setPointerCapture(w.pointerId),b())})}),e.canvas.addEventListener("pointermove",w=>{if(!g)return;const S=e.canvas.getBoundingClientRect();y={x:w.clientX-S.left,y:w.clientY-S.top},b()});const l=F("div");t.appendChild(l);const _=F("div",{class:"ctl-group"});t.appendChild(_);function E(){if(_.innerHTML="",s==="country")a=ie(_,[{key:"n",label:"国家",value:"点地图"},{key:"s",label:"发展水平",value:"—"},{key:"p",label:"大致位置",value:"—"}]),Ht(_,"「发达国家／发展中国家」是对综合发展程度的概括，不是对民族或文化的评价。");else if(s==="transport"){a=ie(_,[{key:"r",label:"当前航线",value:zn[0].name},{key:"d",label:"要点",value:zn[0].d}]);const w=F("div",{class:"chip-row"});zn.forEach((S,d)=>{const v=F("button",{class:`chip${d===r?" on":""}`,type:"button",text:`航线 ${d+1}`});v.addEventListener("click",()=>{r=d,E(),h()}),w.appendChild(v)}),_.appendChild(w),Ht(_,"海运运量大、成本低，是国际贸易的主要运输方式；航线为示意。")}else a=ie(_,[{key:"n",label:"已放入",value:`${f.length} / 4`},{key:"d",label:"提示",value:"拖动卡片"}]),Ht(_,"国际合作有助于应对气候变化、贫困、疫病和粮食安全等全球性问题。")}Ae(l,{options:[{v:"country",label:"发展差异"},{v:"transport",label:"交通运输"},{v:"coop",label:"国际合作"}],value:"country",onChange:w=>{s=w,E(),h()}});const u=()=>{s==="transport"&&(o+=.016,T()),c=requestAnimationFrame(u)};return c=requestAnimationFrame(u),E(),h(),hn(()=>cancelAnimationFrame(c),()=>e.destroy())}},Sn=[{name:"玉米",origin:"美洲（墨西哥一带）",lon:-102,lat:23,year:1550,path:[[-102,23],[-80,15],[-40,5],[-10,10],[20,20],[60,10],[100,5],[118,30]],d:"原产美洲，明代传入中国，先在沿海和山区种植，后来成为重要的粮食和饲料作物。"},{name:"马铃薯",origin:"南美洲安第斯山区",lon:-72,lat:-15,year:1600,path:[[-72,-15],[-60,-30],[-30,-35],[0,-20],[30,0],[60,15],[100,20],[112,32]],d:"原产南美洲安第斯山区，明清之际传入中国，适合高寒山区种植。"},{name:"番茄",origin:"南美洲西部",lon:-75,lat:-10,year:1600,path:[[-75,-10],[-50,0],[-20,15],[10,30],[50,30],[90,30],[118,32]],d:"原产南美洲，最初作为观赏植物，后来成为常见蔬菜。"},{name:"辣椒",origin:"美洲热带地区",lon:-70,lat:5,year:1600,path:[[-70,5],[-40,10],[-10,20],[30,25],[70,25],[105,28],[115,30]],d:"原产美洲，明代传入中国，深刻影响了四川、湖南等地的饮食。"},{name:"甘薯",origin:"美洲热带地区",lon:-85,lat:15,year:1593,path:[[-85,15],[-60,5],[-20,10],[30,15],[80,15],[110,23],[119,26]],d:"原产美洲，明代经东南亚传入福建，耐旱高产，曾是重要的救荒作物。"},{name:"花生",origin:"南美洲",lon:-60,lat:-15,year:1600,path:[[-60,-15],[-30,-10],[0,5],[40,10],[80,15],[110,22]],d:"原产南美洲，明代传入中国，是重要的油料作物。"},{name:"小麦",origin:"西亚（两河流域一带）",lon:44,lat:33,year:0,path:[[44,33],[60,38],[80,40],[100,38],[112,35]],d:"原产西亚，很早就传入中国，是中国北方的主要粮食作物。",early:!0},{name:"水稻",origin:"中国长江流域",lon:112,lat:30,year:0,path:[[112,30],[110,22],[105,15],[100,10],[95,15]],d:"中国是水稻的重要起源地之一，稻作文化历史悠久。",early:!0}],Nc=["番茄","辣椒","玉米","马铃薯","花生","小麦","水稻","甘薯"],Xm={id:"food",chapterId:"food",kicker:"跨学科主题学习",title:"探索外来食料作物传播史",page:117,headings:["认识外来食料作物","画出传播路径","说说历史与影响"],intro:"餐桌上的番茄、辣椒、玉米、马铃薯，很多都不是中国原产。它们沿着航线漂洋过海，改变了一日三餐。",points:[{h:"第一步",t:"认识生活中的外来食料作物，查询至少几种常见作物的原产地。"},{h:"第二步",t:"选择一种作物，在地图上画出它传入中国（或走向世界）的大致路径，并标出时间。"},{h:"第三步",t:"用几句话说明与传播有关的历史背景，以及对饮食、农业的影响。"},{h:"收尾",t:"选几样食材，说一说它们分别来自哪里，今天的餐桌怎样被世界连接。"}],figure:{slot:"food/crop-origin",page:118,caption:"外来食料作物原产地与传播路径"},extend:["「哥伦布大交换」指 1492 年后美洲与欧亚非之间作物、牲畜、人口和疾病的双向流动，玉米、马铃薯、番茄都在这之后传到中国。","今天我国的番茄产量居世界前列，但它的祖先来自南美洲安第斯山，是传播改变农业的典型例子。"],hint:"先让学生看一顿午饭的照片，找一找「哪些食材是外来的」，再回到地图上找原产地。",build(i,t){const e=ze(i),n=Ne(i,"点一种作物：看它从哪里来，沿着什么路线传到中国。");let s="origin",r=0,a=1600;const o=[];let c=null,f=0;const g=()=>{const E=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-200)*2)),u=E/2;return{x:(e.w-E)/2,y:50+Math.max(0,(e.h-200-u)/2),w:E,h:u}};function y(){const E=e.ctx,u=g();return E.save(),E.fillStyle="#cfe0dc",yt(E,u.x,u.y,u.w,u.h,8),E.fill(),E.beginPath(),yt(E,u.x,u.y,u.w,u.h,8),E.clip(),E.translate(u.x,u.y),Ze(E,u.w,u.h,{step:30,color:"rgba(255,255,255,.18)"}),sn(E,u.w,u.h,{fill:"#e6d8bb",stroke:"rgba(105,90,62,.4)"}),u}function x(){e.clear("#f6eedd");const E=y(),u=e.ctx;for(const w of Sn){const S=Vt(w.lon,w.lat,E.w,E.h);u.beginPath(),u.arc(S.x,S.y,4,0,Math.PI*2),u.fillStyle=w.early?"#7f9a6a":ce.clay,u.fill(),u.strokeStyle="#fffdf6",u.lineWidth=1.4,u.stroke(),at(u,8.5,600),u.fillStyle="#4a3b2c",u.fillText(w.name,S.x+6,S.y-3)}u.restore(),at(u,10,600),u.fillStyle="#5b5040",u.fillText("外来食料作物的原产地（示意）",E.x+2,E.y-8),u.fillStyle="rgba(255,251,241,.9)",yt(u,E.x+8,E.y+E.h-34,196,24,4),u.fill(),at(u,8.5,500),u.fillStyle="#4a4236",u.fillText("● 美洲作物　● 早期传入作物",E.x+14,E.y+E.h-18),n.textContent="玉米、马铃薯、番茄、辣椒、甘薯、花生都来自美洲；小麦来自西亚，水稻起源于中国。"}function M(){e.clear("#f6eedd");const E=y(),u=e.ctx,w=Sn[r];u.beginPath(),w.path.forEach(([N,D],O)=>{const G=Vt(N,D,E.w,E.h);O===0?u.moveTo(G.x,G.y):u.lineTo(G.x,G.y)}),u.strokeStyle="rgba(194,113,79,.35)",u.lineWidth=6,u.stroke(),u.strokeStyle=ce.clay,u.lineWidth=2,u.setLineDash([6,4]),u.stroke(),u.setLineDash([]);const S=w.path.length-1,d=w.early?1:Math.max(0,Math.min(1,(a-1500)/Math.max(1,w.year-1500))),v=Math.min(S-1,Math.floor(d*S)),m=d*S-v,p=Vt(w.path[v][0],w.path[v][1],E.w,E.h),A=Vt(w.path[v+1][0],w.path[v+1][1],E.w,E.h),C=p.x+(A.x-p.x)*m,R=p.y+(A.y-p.y)*m;u.beginPath();for(let N=0;N<=v;N++){const D=Vt(w.path[N][0],w.path[N][1],E.w,E.h);N===0?u.moveTo(D.x,D.y):u.lineTo(D.x,D.y)}u.lineTo(C,R),u.strokeStyle="#2f6f6a",u.lineWidth=2.6,u.stroke(),u.beginPath(),u.arc(C,R,6,0,Math.PI*2),u.fillStyle="#fffdf6",u.fill(),u.strokeStyle="#2f6f6a",u.lineWidth=2,u.stroke();const P=Vt(w.lon,w.lat,E.w,E.h);u.beginPath(),u.arc(P.x,P.y,4.5,0,Math.PI*2),u.fillStyle=ce.clay,u.fill(),at(u,9,700),u.fillStyle="#8a5a3f",u.fillText(w.origin,P.x+7,P.y-4);const U=Vt(w.path[w.path.length-1][0],w.path[w.path.length-1][1],E.w,E.h);u.fillStyle="#2f6f6a",u.fillText("中国",U.x+7,U.y+12),u.restore(),at(u,10,600),u.fillStyle="#5b5040",u.fillText(`${w.name}的传播路径（示意）`,E.x+2,E.y-8),w.early?(n.textContent=`${w.name}属于早期传播的作物，无法用 1500 年后的时间轴表示；路线只表示大致方向。`,c==null||c.set("y","早期")):(n.textContent=`${w.name}原产${w.origin}，约在 ${w.year} 年前后传入中国。拖动时间滑条看它一路走来。`,c==null||c.set("y",`${Math.round(a)} 年`)),c==null||c.set("o",w.origin),c==null||c.set("d",w.d)}function T(){e.clear("#f6eedd");const E=e.ctx,u=Math.max(180,e.w-28);E.fillStyle="rgba(255,253,246,.7)",yt(E,14,56,u,96,10),E.fill(),E.strokeStyle="rgba(140,115,80,.3)",E.stroke(),at(E,11,700),E.fillStyle="#4a4236",E.fillText("我的餐桌",28,78),o.forEach((d,v)=>{const m=28+v*86;E.fillStyle="rgba(127,154,106,.2)",yt(E,m,92,78,46,6),E.fill(),E.strokeStyle="rgba(107,134,89,.5)",E.stroke(),at(E,11,600),E.fillStyle="#3f5a35",E.fillText(d,m+10,112);const p=Sn.find(A=>A.name===d);at(E,7.5,500),E.fillStyle="#6b6154",E.fillText(p?p.origin.slice(0,10):"",m+10,128)}),o.length||(at(E,10,500),E.fillStyle="#9a8d7b",E.fillText("从下面选几样食材，看看它们分别来自哪里。",28,112));const w=4,S=(u-24)/w;Nc.forEach((d,v)=>{const m=14+v%w*(S+0),p=176+Math.floor(v/w)*58,A=o.includes(d);E.fillStyle=A?"rgba(47,111,106,.14)":"#fffdf6",yt(E,m+4,p,S-10,44,6),E.fill(),E.strokeStyle=A?ce.teal:"rgba(140,115,80,.3)",E.lineWidth=A?1.8:1,E.stroke(),at(E,11,600),E.fillStyle=A?"#1f514d":"#4a4236",E.textAlign="center",E.fillText(d,m+S/2-2,p+18);const C=Sn.find(R=>R.name===d);at(E,7.5,500),E.fillStyle="#8a7c63",E.fillText(C?C.early?"早期传入":"来自美洲":"",m+S/2-2,p+33),E.textAlign="left"}),at(E,9,500),E.fillStyle="#8a7c63",E.fillText("点食材加入餐桌，再点一次取消。",14,e.h-18),n.textContent=o.length?`这一桌有 ${o.length} 种食材，它们来自不同的大洲——餐桌也是世界联系的缩影。`:"选几样食材，看看它们分别来自哪里。"}function b(){s==="origin"?x():s==="route"?M():T()}e.onFrame=b,e.canvas.addEventListener("pointerup",E=>{const u=e.canvas.getBoundingClientRect(),w=E.clientX-u.left,S=E.clientY-u.top;if(s==="origin"){const d=g();for(const v of Sn){const m=Vt(v.lon,v.lat,d.w,d.h);Math.hypot(w-(d.x+m.x),S-(d.y+m.y))<20&&(r=Sn.indexOf(v),a=v.early?1600:Math.max(1500,v.year-40),Ke(i,`${v.name}：${v.origin}`,2200),c==null||c.set("c",v.name),c==null||c.set("o",v.origin),c==null||c.set("y",v.early?"早期":`约 ${v.year} 年`))}return}if(s==="plate"){const d=Math.max(180,e.w-28),v=4,m=(d-24)/v;Nc.forEach((p,A)=>{const C=14+A%v*m,R=176+Math.floor(A/v)*58;if(w>C&&w<C+m-6&&S>R&&S<R+44){const P=o.indexOf(p);P>=0?o.splice(P,1):o.length<6&&o.push(p),T(),c==null||c.set("n",`${o.length} 种`)}})}});const h=F("div");t.appendChild(h);const l=F("div",{class:"ctl-group"});t.appendChild(l);function _(){if(l.innerHTML="",s==="origin")c=ie(l,[{key:"c",label:"作物",value:"点圆点"},{key:"o",label:"原产地",value:"—"},{key:"y",label:"传入中国",value:"—"}]),Ht(l,"作物原产地为教材例表口径；路径为示意，不代表唯一路线。");else if(s==="route"){c=ie(l,[{key:"o",label:"原产地",value:Sn[r].origin},{key:"y",label:"时间",value:"1600 年"},{key:"d",label:"说明",value:Sn[r].d}]);const E=F("div",{class:"chip-row"});Sn.forEach((u,w)=>{const S=F("button",{class:`chip${w===r?" on":""}`,type:"button",text:u.name});S.addEventListener("click",()=>{r=w,_(),b()}),E.appendChild(S)}),l.appendChild(E),Sn[r].early||xn(l,{label:"时间",min:1500,max:1900,step:5,value:a,format:u=>`${u} 年`,onInput:u=>{a=u,M()}})}else c=ie(l,[{key:"n",label:"已选食材",value:"0 种"},{key:"d",label:"提示",value:"点击加入"}]),Ht(l,"可做课堂收尾：每人说一句「我选了什么，它来自哪里」。")}return Ae(h,{options:[{v:"origin",label:"原产地"},{v:"route",label:"传播路径"},{v:"plate",label:"选食材"}],value:"origin",onChange:E=>{s=E,_(),b()}}),_(),b(),hn(()=>cancelAnimationFrame(f),()=>e.destroy())}},xi=[{name:"首都",d:"国家首都，常用双圈或带星的圆点表示。",draw:(i,t,e,n)=>{i.strokeStyle="#8a5a3f",i.lineWidth=1.2,i.beginPath(),i.arc(t,e,n*.28,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(t,e,n*.12,0,Math.PI*2),i.fillStyle="#8a5a3f",i.fill()}},{name:"城市",d:"一般居民点，用小圆点表示，大小可表示等级。",draw:(i,t,e,n)=>{i.fillStyle="#5b5040",i.beginPath(),i.arc(t,e,n*.12,0,Math.PI*2),i.fill()}},{name:"铁路",d:"黑白相间的线段，表示铁路线。",draw:(i,t,e,n)=>{i.strokeStyle="#4a4236",i.lineWidth=2,i.beginPath(),i.moveTo(t-n*.4,e),i.lineTo(t+n*.4,e),i.stroke(),i.strokeStyle="#fffdf6",i.lineWidth=1;for(let s=-3;s<=3;s++)i.beginPath(),i.moveTo(t+s*n*.11,e-2.4),i.lineTo(t+s*n*.11,e+2.4),i.stroke()}},{name:"公路",d:"双线或粗线表示公路，等级不同线宽不同。",draw:(i,t,e,n)=>{i.strokeStyle="#b98a2f",i.lineWidth=2.4,i.beginPath(),i.moveTo(t-n*.4,e),i.lineTo(t+n*.4,e),i.stroke(),i.strokeStyle="#fffdf6",i.lineWidth=.8,i.stroke()}},{name:"河流",d:"蓝色曲线，由粗到细表示流向。",draw:(i,t,e,n)=>{i.strokeStyle="#4f8f9a",i.lineWidth=2,i.beginPath(),i.moveTo(t-n*.4,e+1),i.bezierCurveTo(t-n*.1,e-6,t+n*.1,e+6,t+n*.4,e),i.stroke()}},{name:"湖泊",d:"蓝色面状符号，表示湖泊、水库。",draw:(i,t,e,n)=>{i.fillStyle="#a9c9c8",i.beginPath(),i.ellipse(t,e,n*.28,n*.18,0,0,Math.PI*2),i.fill(),i.strokeStyle="#4f8f9a",i.stroke()}},{name:"山峰",d:"三角形加高程数字，表示山峰及海拔。",draw:(i,t,e,n)=>{i.fillStyle="#8a6a45",i.beginPath(),i.moveTo(t,e-n*.28),i.lineTo(t+n*.26,e+n*.2),i.lineTo(t-n*.26,e+n*.2),i.closePath(),i.fill()}},{name:"洲界",d:"粗虚线，表示大洲之间的界线。",draw:(i,t,e,n)=>{i.strokeStyle="#8a7ba8",i.lineWidth=2,i.setLineDash([6,3]),i.beginPath(),i.moveTo(t-n*.4,e),i.lineTo(t+n*.4,e),i.stroke(),i.setLineDash([])}},{name:"国界",d:"细实线或点划线，表示国家之间的界线。",draw:(i,t,e,n)=>{i.strokeStyle="#5b5040",i.lineWidth=1,i.setLineDash([8,2,1,2]),i.beginPath(),i.moveTo(t-n*.4,e),i.lineTo(t+n*.4,e),i.stroke(),i.setLineDash([])}},{name:"等高线",d:"闭合曲线，标注海拔，越密坡越陡。",draw:(i,t,e,n)=>{i.strokeStyle="#8a6a45",i.lineWidth=1;for(let s=0;s<3;s++)i.beginPath(),i.ellipse(t,e,n*(.12+s*.1),n*(.08+s*.07),.2,0,Math.PI*2),i.stroke()}},{name:"沙漠",d:"沙丘状符号或黄色底纹，表示沙漠。",draw:(i,t,e,n)=>{i.strokeStyle="#c9a35e",i.lineWidth=1.2;for(let s=-1;s<=1;s++)i.beginPath(),i.arc(t+s*n*.18,e+n*.1,n*.13,Math.PI,0),i.stroke()}},{name:"晴",d:"太阳符号表示晴天。",draw:(i,t,e,n)=>{i.fillStyle="#e0a83f",i.beginPath(),i.arc(t,e,n*.16,0,Math.PI*2),i.fill(),i.strokeStyle="#e0a83f";for(let s=0;s<8;s++){const r=s*Math.PI/4;i.beginPath(),i.moveTo(t+Math.cos(r)*n*.24,e+Math.sin(r)*n*.24),i.lineTo(t+Math.cos(r)*n*.32,e+Math.sin(r)*n*.32),i.stroke()}}},{name:"降雨",d:"云和雨滴，表示降雨。",draw:(i,t,e,n)=>{i.fillStyle="#8a9a9e",i.beginPath(),i.arc(t-n*.1,e-n*.05,n*.14,0,Math.PI*2),i.arc(t+n*.08,e-n*.08,n*.17,0,Math.PI*2),i.fill(),i.strokeStyle="#5b8a9a";for(let s=-1;s<=1;s++)i.beginPath(),i.moveTo(t+s*n*.14,e+n*.1),i.lineTo(t+s*n*.14-2,e+n*.24),i.stroke()}},{name:"港口",d:"锚形符号，表示港口。",draw:(i,t,e,n)=>{i.strokeStyle="#3f5b74",i.lineWidth=1.4,i.beginPath(),i.arc(t,e-n*.18,n*.07,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(t,e-n*.1),i.lineTo(t,e+n*.2),i.moveTo(t-n*.16,e+n*.08),i.lineTo(t+n*.16,e+n*.08),i.stroke(),i.beginPath(),i.arc(t,e+n*.02,n*.18,.2,Math.PI-.2),i.stroke()}}],Fc=[{name:"喜马拉雅山脉",lon:84,lat:29,type:"山脉"},{name:"青藏高原",lon:88,lat:34,type:"高原"},{name:"阿尔卑斯山脉",lon:10,lat:46,type:"山脉"},{name:"落基山脉",lon:-113,lat:45,type:"山脉"},{name:"安第斯山脉",lon:-70,lat:-20,type:"山脉"},{name:"亚马孙平原",lon:-62,lat:-4,type:"平原"},{name:"巴西高原",lon:-50,lat:-12,type:"高原"},{name:"东欧平原",lon:40,lat:55,type:"平原"},{name:"刚果盆地",lon:20,lat:0,type:"盆地"},{name:"大自流盆地",lon:140,lat:-25,type:"盆地"}],$m={id:"appendix",chapterId:"appendix",kicker:"附录",title:"读图工具页",page:120,headings:["本书常用地图图例","世界的国家和地区","世界地形图"],intro:"把全册用到的图例、国家和地区、地形底图集中在这里，随时查、随时用。",points:[{h:"图例",t:"图例是地图符号和颜色的说明，读图第一步就是看图例。"},{h:"国家和地区",t:"世界上有 200 多个国家和地区，名称与位置可以在地图上检索。"},{h:"世界地形图",t:"用分层设色表示高低起伏，是读地形、找山脉和平原的常用工具。"}],figure:{slot:"appendix/world-relief",page:122,caption:"世界地形图（附录）"},extend:["不同地图对同一地区的名称和范围可能有不同处理，课堂使用时应以我国官方地图为准。"],hint:"把附录当作工具页：讲到哪一节，就回来查一次图例或地形，不必单独讲。",build(i,t){const e=ze(i),n=Ne(i,"点一个图例，看看它在地图里表示什么。");let s="legend",r=null,a=0,o="",c=null;const f=()=>{const T=Math.max(160,Math.min(e.w-24,Math.max(200,e.h-200)*2)),b=T/2;return{x:(e.w-T)/2,y:50+Math.max(0,(e.h-200-b)/2),w:T,h:b}};function g(){e.clear("#f6eedd");const T=e.ctx;if(s==="legend"){const h=e.w<560?4:5,l=(e.w-28)/h,_=Math.ceil(xi.length/h),E=Math.max(60,Math.min(150,(e.h-110)/_)),u=54+Math.max(0,(e.h-110-_*E)/2);xi.forEach((w,S)=>{const d=14+S%h*l,v=u+Math.floor(S/h)*E,m=S===a;T.fillStyle=m?"rgba(47,111,106,.10)":"rgba(255,253,246,.85)",yt(T,d+3,v,l-8,E-8,6),T.fill(),T.strokeStyle=m?"#2f6f6a":"rgba(140,115,80,.25)",T.lineWidth=m?1.8:1,T.stroke(),w.draw(T,d+l/2-4,v+(E-8)*.36,Math.max(12,Math.min(56,E*.4))),at(T,9.5,600),T.fillStyle="#4a4236",T.textAlign="center",T.fillText(w.name,d+l/2-4,v+E-20)}),T.textAlign="left",at(T,10,600),T.fillStyle="#5b5040",T.fillText("本书常用图例（与教材附录一致）",14,40),n.textContent="图例是地图的「词典」：先认符号，再读地图。";return}const b=f();if(T.save(),T.fillStyle="#cfe0dc",yt(T,b.x,b.y,b.w,b.h,8),T.fill(),T.beginPath(),yt(T,b.x,b.y,b.w,b.h,8),T.clip(),T.translate(b.x,b.y),Ze(T,b.w,b.h,{step:30,color:"rgba(255,255,255,.18)"}),sn(T,b.w,b.h,{fill:"#e6d8bb",stroke:"rgba(105,90,62,.35)"}),s==="country"){for(const h of es){if(!h.r[0])continue;const l=r&&h.n===r.n;T.fillStyle=l?"rgba(217,164,65,.85)":"rgba(255,253,246,.06)",T.beginPath(),h.r[0].forEach(([_,E],u)=>{const w=Vt(_,E,b.w,b.h);u===0?T.moveTo(w.x,w.y):T.lineTo(w.x,w.y)}),T.closePath(),T.fill(),l&&(T.strokeStyle="#8a5a3f",T.lineWidth=1.4,T.stroke())}if(r){const h=Vt(r.c[0],r.c[1],b.w,b.h);at(T,11,700),T.fillStyle="#4a3b2c",T.textAlign="center",T.fillText(r.zh||r.n,h.x,h.y-8),T.textAlign="left"}}else{for(const h of Fc){const l=Vt(h.lon,h.lat,b.w,b.h),_=T.createRadialGradient(l.x,l.y,0,l.x,l.y,46),E=h.type==="山脉"?"138,90,63":h.type==="高原"?"169,113,79":h.type==="盆地"?"176,138,96":"111,138,94";_.addColorStop(0,`rgba(${E},.8)`),_.addColorStop(1,`rgba(${E},0)`),T.fillStyle=_,T.beginPath(),T.ellipse(l.x,l.y,h.type==="山脉"?42:52,h.type==="山脉"?15:30,0,0,Math.PI*2),T.fill(),T.beginPath(),T.arc(l.x,l.y,2.4,0,Math.PI*2),T.fillStyle="#fffdf6",T.fill(),at(T,8,600),T.fillStyle="#4a3b2c",T.textAlign="center",T.fillText(h.name,l.x,l.y-8)}T.textAlign="left"}T.restore(),at(T,10,600),T.fillStyle="#5b5040",T.fillText(s==="country"?"世界的国家和地区（示意，不作边界判定）":"世界地形图（分层设色示意）",b.x+2,b.y-8),n.textContent=s==="country"?"输入国家名称搜索，或直接点地图；有争议的名称保持中性、简略。":"点一处山脉或高原，读出名称与所在大洲。"}e.onFrame=g,e.canvas.addEventListener("pointerup",T=>{const b=e.canvas.getBoundingClientRect(),h=T.clientX-b.left,l=T.clientY-b.top;if(s==="legend"){const w=e.w<560?4:5,S=(e.w-28)/w,d=Math.ceil(xi.length/w),v=Math.max(60,Math.min(150,(e.h-110)/d)),m=54+Math.max(0,(e.h-110-d*v)/2),p=Math.floor((h-14)/S)+Math.floor((l-m)/v)*w,A=xi[p];A&&h>=14&&l>=m&&p<xi.length&&(a=p,c==null||c.set("s",A.name),c==null||c.set("d",A.d),g(),Ke(i,`${A.name}：${A.d}`,2400));return}const _=f();if(h<_.x||h>_.x+_.w||l<_.y||l>_.y+_.h)return;const E=(h-_.x)/_.w*360-180,u=90-(l-_.y)/_.h*180;if(s==="country"){const w=es.find(S=>S.r[0]&&Mh(S.r[0],E,u));w&&(r=w,c==null||c.set("n",w.zh||w.n),c==null||c.set("e",w.n),c==null||c.set("p",`${w.c[0].toFixed(0)}°, ${w.c[1].toFixed(0)}°`),g())}else{let w=null,S=1e9;for(const d of Fc){const v=Math.hypot(d.lon-E,d.lat-u);v<S&&(S=v,w=d)}w&&S<18&&(c==null||c.set("n",w.name),c==null||c.set("t",w.type),c==null||c.set("p",`${w.lon.toFixed(0)}°, ${w.lat.toFixed(0)}°`),g())}});const y=F("div");t.appendChild(y);const x=F("div",{class:"ctl-group"});t.appendChild(x);function M(){if(x.innerHTML="",s==="legend")c=ie(x,[{key:"s",label:"图例",value:xi[a].name},{key:"d",label:"含义",value:xi[a].d}]),Ht(x,"本页图例与教材附录、正文常见符号对应，供随时查阅。");else if(s==="country"){const T=F("input",{class:"search-input",type:"search",placeholder:"输入国家或地区名称",value:o});x.appendChild(T);const b=F("div",{class:"chip-row"});x.appendChild(b);const h=()=>{if(o=T.value.trim(),b.innerHTML="",!o)return;const l=es.filter(_=>_.zh&&_.zh.includes(o)||_.n.toLowerCase().includes(o.toLowerCase())).slice(0,8);for(const _ of l){const E=F("button",{class:"chip",type:"button",text:_.zh||_.n});E.addEventListener("click",()=>{r=_,c==null||c.set("n",_.zh||_.n),c==null||c.set("e",_.n),c==null||c.set("p",`${_.c[0].toFixed(0)}°, ${_.c[1].toFixed(0)}°`),g()}),b.appendChild(E)}l.length||b.appendChild(F("span",{class:"ctl-note",text:"没有找到，试试更短的关键词。"}))};T.addEventListener("input",h),h(),c=ie(x,[{key:"n",label:"名称",value:"—"},{key:"e",label:"英文名",value:"—"},{key:"p",label:"大致位置",value:"—"}]),Ht(x,"底图仅用于教学示意，不作边界判定；有争议的名称保持中性、简略。")}else c=ie(x,[{key:"n",label:"地形区",value:"点地图"},{key:"t",label:"类型",value:"—"},{key:"p",label:"大致位置",value:"—"}]),Ht(x,"世界地形图为分层设色示意，与第三章读图一致。")}return Ae(y,{options:[{v:"legend",label:"图例"},{v:"country",label:"国家地区"},{v:"relief",label:"世界地形"}],value:"legend",onChange:T=>{s=T,M(),g()}}),M(),g(),()=>e.destroy()}},bh=[rm,om,hm,fm,pm,mm,gm,_m,Mm,bm,Im,Um,Fm,km,Bm,Hm,Gm,Vm,Wm,Xm,$m],wh=new Map(bh.map(i=>[i.id,i]));function qm(i){const t=F("div",{class:"about-view"});t.append(F("h1",{text:"关于这本小册"}),F("p",{class:"about-lead",text:"「课堂地理小册」是一份配套学习的教学演示：把 2024 年秋季人教版《地理》七年级上册的课目结构，做成可以在浏览器里拖、点、滑的互动书页。它的目标不是替代课本，而是让学生在投屏或自己的手机上，把课本里的一句结论亲手试出来。"}));const e=F("div",{class:"about-cols"});return e.appendChild(Ki("课目依据",["依据 2024 年秋季起使用的人教版《地理》七年级上册（根据《义务教育地理课程标准（2022 年版）》修订）编制，不是旧版「第一章 地球和地图」「第四章 居民与聚落」的五章结构。","覆盖：地理第一课；第一章地球（宇宙环境、地球与地球仪、地球的运动）；第二章地图（阅读、地形图判读、选择和应用）；跨学科主题学习「美化校园」；第三章陆地和海洋（大洲和大洋、世界的地形、海陆的变迁）；第四章天气与气候（多变的天气、气温、降水、世界的气候）；第五章居民与文化（人口与人种、城镇与乡村、多样的文化）；第六章发展与合作；跨学科主题学习「探索外来食料作物传播史」；附录（图例、世界的国家和地区、世界地形图）。","各节小标题与教材一致；主线讲解只保留与课本一致的知识点与用语，拓展内容单独标注。"])),e.appendChild(Ki("怎么用",["桌面：左右双页，左页读、右页动。右侧画布可以直接拖动旋转，滚轮或双指缩放；下方控制台是本节的操作。","手机：单栏堆叠，画布在上、讲解在下；控件为触摸放大版，横竖屏都可用。","每一节右上角有「全屏」和「重置」两个按钮；键盘 ← → 可翻到上一节、下一节。"])),e.appendChild(Ki("图件与数据",["课文插图与官方地图的位置，按章、节预留在 assets/textbook/ 下，文件名与各节图注一一对应；图件由教材图件包提供，仅用于本教学演示的配套学习。","未放入图件时，界面显示统一的「对照课本第 X 页插图」占位卡，并注明该图在教材中的位置，方便学生对照纸书。","书中的互动地图、剖面、气候图与 3D 模型为原创示意，海岸线粗轮廓来自 Natural Earth 1:110m（公有领域）。示意数据用于建立分布大势的印象，不作为精确测量依据。","标有「拓展」的区块是补充材料（更新的公开数据、额外例子、更细的交互），与课本主线分开，且不替代主线。"])),e.appendChild(Ki("已知限制",["官方图件需由教材图件包提供；本仓库不打包整本教材 PDF 或连续翻页图，也不提供教材下载链接。","世界气候、人口密度、气温与降水图层为教学示意，采用简化模型绘制，读数用于理解分布规律，不作气象或统计引用。","3D 场景为低多边形简化模型，比例与真实地形、天体尺寸不同（例如太阳系模型压缩了距离），界面中已注明「示意」。","手机端首次进入 3D 场景需要设备支持 WebGL；低端设备会自动降低像素比，不影响交互。"])),e.appendChild(Ki("技术",["Vite + TypeScript + Three.js，纯前端静态站点，无后端、无账号、无第三方地图服务。","npm install 安装依赖，npm run dev 本地预览，npm run build 产出可静态部署的 dist/。","中文字体使用系统字体回退（苹方 / 微软雅黑 / 思源），不依赖 Google Fonts，中国大陆网络下仍可正常显示。"])),e.appendChild(Ki("编写口径",["涉及人种、宗教、文化与国家发展水平时，保持尊重与中性：人种差异是长期适应的外貌差异，同属人类，没有优劣；宗教介绍只作客观说明，不评判、不戏说。","涉及国界与地区名称的底图仅用于教学示意，不作边界判定；有争议的名称保持中性、简略。","全书所有「拓展」内容均与课本主线分开呈现，不改变课本结论。"])),t.appendChild(e),t.appendChild(F("div",{class:"disclaimer",html:"<b>声明</b><br>本产品是教学演示，不是官方教材本身，也不代表人民教育出版社。课文插图与官方地图选自人教版《地理》七年级上册（2024 年秋），仅用于配套学习；产品中不使用人教社、课程教材研究所等官方标识作为本产品标识。"})),t.appendChild(F("div",{style:{marginTop:"18px",display:"flex",gap:"10px",flexWrap:"wrap"}},F("button",{class:"icon-btn",type:"button",onclick:()=>i("#/"),text:"← 返回封面"}),F("button",{class:"icon-btn",type:"button",onclick:()=>i("#/toc"),text:"全书目录"}))),{el:t,dispose(){}}}function Ki(i,t){const e=F("div",{class:"about-block"},F("h2",{text:i}));for(const n of t)e.appendChild(F("p",{text:n}));return e}function Ym(i){const t=F("div",{class:"cover"}),e=F("div",{class:"cover-text"});e.append(F("div",{class:"cover-eyebrow",text:"人教版《地理》七年级上册 · 2024 年秋"}),F("h1",{class:"cover-title"},"课堂地理小册",F("span",{text:"会 动 的 地 理 书"})),F("p",{class:"cover-lead",text:"把课本里的地球、地图、陆地和海洋、天气与气候……变成可以拖、可以点、可以滑的课堂现场。全书二十一个条目，一项一节，一节一处真交互。"}));const n=F("div",{class:"cover-actions"},F("button",{class:"big-btn",type:"button",onclick:()=>i("#/s/first-class")},"从地理第一课开始",F("span",{text:"→"})),F("button",{class:"big-btn ghost",type:"button",onclick:()=>i("#/toc")},"全书目录"));e.appendChild(n),e.appendChild(F("div",{class:"cover-meta"},F("div",{},F("b",{text:"课目"}),F("br"),document.createTextNode("地理第一课 · 六章 15 节 · 2 个跨学科主题 · 附录")),F("div",{},F("b",{text:"交互"}),F("br"),document.createTextNode("3D 地球仪 · 地形剖面 · 气候图 · 校园设计")),F("div",{},F("b",{text:"适配"}),F("br"),document.createTextNode("桌面双页书册 · 手机单栏")))),e.appendChild(F("p",{class:"cover-note",text:"教学演示：依据人教版《地理》七年级上册（2024 年秋，根据 2022 年版课标修订）的课目结构制作，用于帮助学生理解这本课本；不是官方教材本身。课文插图与官方地图选自该教材，用于配套学习；标有「拓展」的内容为补充材料。"}));const s=F("div",{class:"cover-stage"});t.append(e,s);const r=Ln(s,{fov:34,dist:7.8,minDist:5.2,maxDist:11,autoRotate:.16}),a=$n(2.1);a.material=new Te({map:qn(),roughness:.92,metalness:0});const o=new Yt;o.rotation.z=23.5*Math.PI/180,o.add(a),r.root.add(o);const c=new mt(new ye(2.28,32,24),new We({color:14675690,transparent:!0,opacity:.16,side:Xe}));r.root.add(c);const f=new mt(new nn(.012,.012,5.3,8),new We({color:9075811,transparent:!0,opacity:.55}));o.add(f);for(const x of[90,-90]){const M=Ve(x,0,2.12),T=new mt(new ye(.045,10,8),new We({color:ce.clay}));T.position.copy(M),r.root.add(T)}const g=[];for(let x=0;x<=360;x+=3)g.push(new H(Math.cos(x*Math.PI/180)*2.9,0,Math.sin(x*Math.PI/180)*2.9));const y=new yn(new se().setFromPoints(g),new qe({color:12167305,transparent:!0,opacity:.4}));return y.rotation.x=.32,r.root.add(y),r.rig.pitch=.18,{el:t,dispose(){r.dispose()}}}function Km(i,t={}){const e="./",n=F("figure",{class:"figure"}),s=F("img",{class:"figure-img",alt:i.caption,loading:"lazy"});s.src=`${e}assets/textbook/${i.slot}.jpg`,s.addEventListener("error",()=>{s.remove(),n.prepend(Zm(i))});const r=F("figcaption");return r.append(F("b",{text:"课文图件 · "}),document.createTextNode(i.caption)),i.page&&r.append(document.createTextNode(`（教材第 ${i.page} 页）`)),n.append(s,r),t.compact&&n.classList.add("compact"),n}function Zm(i){var t;return F("div",{class:"figure-ph"},F("div",{class:"ph-glyph",text:"图"}),F("div",{class:"ph-body"},F("div",{class:"ph-title",text:`对照课本第 ${(t=i.page)!=null?t:"—"} 页插图`}),F("div",{class:"ph-desc",text:"官方图件位：放入教材图件包中对应图片（assets/textbook）后自动显示，用于课堂对照阅读。"})))}function jm(i,t){const e=F("div",{class:"book"});e.style.setProperty("--tint",t.tint);const n=F("div",{class:"page page-left"}),s=F("div",{class:"page page-right"});n.append(F("div",{class:"kicker"},F("span",{class:"dot"}),F("span",{text:`${t.no} · ${t.title}`}),F("span",{style:{opacity:"0.5"},text:`第 ${i.page} 页`})),F("h1",{class:"sec-title",text:i.title}),F("div",{class:"sec-headings"},...i.headings.map(g=>F("span",{class:"h-chip",text:g}))),F("p",{class:"sec-intro",text:i.intro}));const r=F("ul",{class:"points"});for(const g of i.points){const y=F("li");g.h&&y.append(F("b",{text:`${g.h}：`})),y.append(document.createTextNode(g.t)),r.appendChild(y)}if(n.appendChild(r),i.figure&&n.appendChild(Km(i.figure)),i.extend.length){const g=F("div",{class:"extend"},F("div",{class:"extend-head"},F("span",{class:"tag",text:"拓展"}),F("span",{text:"课堂之外"})));for(const y of i.extend)g.appendChild(F("p",{text:y}));n.appendChild(g)}i.hint&&n.appendChild(F("div",{class:"hint",text:i.hint}));const a=F("div",{class:"stage-mount"}),o=F("div",{class:"stage-tools"},F("button",{class:"round-btn",title:"全屏查看","aria-label":"全屏查看",text:"⛶",onclick:()=>Jm(s)}),F("button",{class:"round-btn",title:"重置这一节","aria-label":"重置",text:"↺",onclick:()=>window.dispatchEvent(new Event("geo:rerender"))}));s.append(a,o);const c=F("div",{class:"deck"});s.appendChild(c),e.append(n,s);let f;try{f=i.build(a,c)}catch(g){console.warn("本节交互初始化失败",g),c.innerHTML="",c.appendChild(F("p",{class:"ctl-note warn",text:"这一节的 3D 场景需要浏览器支持 WebGL。请换用较新的 Chrome / Edge / Safari，或关闭浏览器的省电模式后重试；左侧讲解仍可正常阅读。"})),f=void 0}return{el:e,dispose(){typeof f=="function"&&f(),a.innerHTML=""}}}function Jm(i){const t=i;if(document.fullscreenElement){document.exitFullscreen();return}i.requestFullscreen?i.requestFullscreen().catch(()=>i.classList.toggle("stage-full")):t.webkitRequestFullscreen?t.webkitRequestFullscreen():(i.classList.toggle("stage-full"),document.body.classList.toggle("has-stage-full"))}function Qm(i,t){const e=F("div",{class:"toc-view"});e.append(F("div",{class:"toc-head"},F("div",{},F("h1",{text:"全书目录"}),F("p",{text:"2024 年秋季人教版《地理》七年级上册课目结构 · 二十一 个条目，点任意一行进入"})),F("button",{class:"icon-btn",type:"button",onclick:()=>t("#/"),text:"← 返回封面"})));const n=F("div",{class:"toc-grid"});for(const s of Ts){const r=F("div",{class:"toc-block"});r.style.setProperty("--tint",s.tint),r.appendChild(F("div",{class:"toc-ch"},F("span",{class:"no",text:s.no}),F("span",{class:"t",text:s.title}),F("span",{class:"p",text:`P${s.page}`}))),s.sections.forEach((a,o)=>{const c=i.find(f=>f.id===a);c&&r.appendChild(F("button",{class:"toc-link",type:"button",onclick:()=>t(`#/s/${c.id}`)},F("span",{class:"n",text:s.theme?"◆":String(o+1).padStart(2,"0")}),F("span",{text:c.title}),F("span",{class:"pg",text:`P${c.page}`})))}),n.appendChild(r)}return e.appendChild(n),e.appendChild(F("p",{class:"cover-note",style:{marginTop:"26px"},text:"目录页码对应纸质教材页码，仅用于对照，本产品不是教材翻页扫描件。教学演示，不是官方教材本身。"})),{el:e,dispose(){}}}const t2=document.getElementById("app"),Ai=[];for(const i of Ts)for(const t of i.sections)Ai.push(t);let yi=null,ws="";const e2=F("button",{class:"brand",type:"button",onclick:()=>Vn("#/")},F("span",{class:"brand-mark"}),F("span",{class:"brand-text"},F("span",{class:"brand-title",text:"课堂地理小册"}),F("span",{class:"brand-sub",text:"人教版《地理》七上 · 2024 秋 · 教学演示"}))),Es=F("span",{class:"counter",text:""}),ji=F("button",{class:"icon-btn",type:"button",title:"上一节（←）","aria-label":"上一节"},F("span",{class:"k",text:"←"}),F("span",{class:"label",text:"上一节"})),Ji=F("button",{class:"icon-btn",type:"button",title:"下一节（→）","aria-label":"下一节"},F("span",{class:"label",text:"下一节"}),F("span",{class:"k",text:"→"})),Eh=F("button",{class:"icon-btn",type:"button",title:"全书目录","aria-label":"全书目录"},F("span",{class:"k",text:"☰"}),F("span",{class:"label",text:"目录"})),Th=F("button",{class:"icon-btn",type:"button",title:"关于与声明"},F("span",{class:"k",text:"ⓘ"}),F("span",{class:"label",text:"关于"})),n2=F("header",{class:"topbar"},e2,F("span",{class:"top-spacer"}),Es,Eh,ji,Ji,Th),wi=F("main",{style:{flex:"1",minHeight:"0",display:"flex",flexDirection:"column"}}),zr=F("div",{class:"drawer-body"}),il=F("aside",{class:"toc-drawer","aria-label":"全书目录"},F("div",{class:"drawer-head"},F("span",{class:"t",text:"全书目录"}),F("button",{class:"round-btn",type:"button","aria-label":"关闭目录",text:"✕",onclick:()=>Xr()})),zr),sl=F("div",{class:"scrim",onclick:()=>Xr()});t2.append(n2,wi,il,sl);i2();function i2(){for(const i of Ts){const t=F("div",{class:"drawer-ch"},F("span",{class:"no",text:i.no}),F("span",{class:"t",text:i.title}));t.style.setProperty("--tint",i.tint),zr.appendChild(t),i.sections.forEach(e=>{const n=wh.get(e);n&&zr.appendChild(F("button",{class:"drawer-link",type:"button","data-sid":e,text:n.title,onclick:()=>{Vn(`#/s/${e}`),Xr()}}))})}}function s2(){il.classList.add("open"),sl.classList.add("on")}function Xr(){il.classList.remove("open"),sl.classList.remove("on")}Eh.addEventListener("click",s2);Th.addEventListener("click",()=>Vn("#/about"));ji.addEventListener("click",()=>Br(-1));Ji.addEventListener("click",()=>Br(1));function Br(i){const t=Ai.indexOf(ws);if(t<0)return;const e=Math.max(0,Math.min(Ai.length-1,t+i));e!==t&&Vn(`#/s/${Ai[e]}`)}function Vn(i){location.hash===i?$r():location.hash=i}function $r(){var e;if(yi){try{yi()}catch{}yi=null}wi.innerHTML="";const i=location.hash.replace(/^#/,"")||"/";if(i==="/"||i===""){ws="",Es.textContent="",ji.disabled=!0,Ji.disabled=!1;const n=Ym(Vn);wi.appendChild(n.el),yi=n.dispose,document.title="课堂地理小册 · 人教版地理七年级上册（2024 秋）教学演示";return}if(i==="/toc"){ws="",Es.textContent="目录",ji.disabled=!0,Ji.disabled=!0;const n=Qm(bh,Vn);wi.appendChild(n.el),yi=n.dispose,document.title="全书目录 · 课堂地理小册";return}if(i==="/about"){ws="",Es.textContent="关于",ji.disabled=!0,Ji.disabled=!0;const n=qm(Vn);wi.appendChild(n.el),yi=n.dispose,document.title="关于与声明 · 课堂地理小册";return}const t=i.match(/^\/s\/(.+)$/);if(t){const n=wh.get(t[1]);if(!n){Vn("#/toc");return}const s=Ai.indexOf(n.id);ws=n.id,Es.textContent=`${String(s+1).padStart(2,"0")} / ${Ai.length}`,ji.disabled=s<=0,Ji.disabled=s>=Ai.length-1;const r=(e=Ts.find(o=>o.sections.includes(n.id)))!=null?e:Ts[0],a=jm(n,r);wi.appendChild(a.el),yi=()=>a.dispose(),document.title=`${n.title} · 课堂地理小册`,r2(n.id);return}Vn("#/")}function r2(i){zr.querySelectorAll(".drawer-link").forEach(t=>{t.classList.toggle("active",t.dataset.sid===i)})}window.addEventListener("hashchange",()=>{$r();const i=wi.querySelector(".page-left, .toc-view, .about-view");i&&(i.scrollTop=0)});window.addEventListener("geo:rerender",()=>$r());window.addEventListener("keydown",i=>{i.key==="Escape"&&Xr(),!(i.target instanceof HTMLInputElement)&&(i.key==="ArrowRight"&&Br(1),i.key==="ArrowLeft"&&Br(-1))});$r();
